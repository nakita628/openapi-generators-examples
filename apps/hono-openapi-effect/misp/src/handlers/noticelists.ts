import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ noticelistId: NoticelistIdSchema })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ noticelistId: NoticelistIdSchema })),
    ),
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
