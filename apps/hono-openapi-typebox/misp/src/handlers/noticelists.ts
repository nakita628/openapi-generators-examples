import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NoticelistIdSchema,
  NoticelistListResponseResponse,
  NoticelistResponseResponse,
  NoticelistToggleEnableResponseResponse,
  UpdateNoticelistsResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const noticelistsHandler = new Hono()
  .get(
    '/noticelists',
    describeRoute({
      summary: 'Get a list of noticelists',
      operationId: 'getNoticelists',
      tags: ['Noticelists'],
      responses: {
        '200': NoticelistListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/noticelists/view/:noticelistId',
    describeRoute({
      summary: 'Get a noticelist by ID',
      operationId: 'getNoticelistById',
      tags: ['Noticelists'],
      responses: {
        '200': NoticelistResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ noticelistId: NoticelistIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/noticelists/toggleEnable/:noticelistId',
    describeRoute({
      summary: 'Enable/disable noticelist',
      operationId: 'toggleEnableNoticelist',
      tags: ['Noticelists'],
      responses: {
        '200': NoticelistToggleEnableResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ noticelistId: NoticelistIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/noticelists/update',
    describeRoute({
      summary: 'Update noticelists',
      operationId: 'updateNoticelists',
      tags: ['Noticelists'],
      responses: {
        '200': UpdateNoticelistsResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
