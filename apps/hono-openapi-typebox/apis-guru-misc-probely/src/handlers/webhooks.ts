import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WebhookSchema,
  IdSchema,
  BadRequestErrorResponse,
  ForbiddenErrorResponse,
  NoContentResponse,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
  WebhookResponse,
  WebhookListResponse,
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

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/',
    describeRoute({
      responses: {
        '200': WebhookListResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'List account webhooks',
      tags: ['Events'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/',
    describeRoute({
      responses: {
        '201': WebhookResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Create new account webhook',
      tags: ['Events'],
    }),
    validator('json', toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id/',
    describeRoute({
      responses: {
        '200': WebhookResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Retrieve account webhook',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:id/',
    describeRoute({
      responses: {
        '200': WebhookResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update account webhook',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: IdSchema }))),
    validator('json', toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id/',
    describeRoute({
      responses: {
        '204': NoContentResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Delete account webhook',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:id/',
    describeRoute({
      responses: {
        '200': WebhookResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Partial update account webhook',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: IdSchema }))),
    validator('json', toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
