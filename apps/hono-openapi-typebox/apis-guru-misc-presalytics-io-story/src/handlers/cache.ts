import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CachePostRequestSchema,
  BadrequestResponse,
  ForbiddenResponse,
  NotfoundResponse,
  SuccessResponseNoContentResponse,
  UnauthorizedResponse,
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

export const cacheHandler = new Hono()
  .post(
    '/cache',
    describeRoute({
      description:
        'An endpoint for Presalytics Renderers to cache html subdocuments for subsequent retrieval by the browser.  Documents Are retrieved via token expire after 1 minute.',
      operationId: 'cache_post',
      responses: {
        '204': SuccessResponseNoContentResponse,
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Cache: Store Subdocument',
      tags: ['Cache'],
    }),
    validator('json', toStandardSchemaV1(CachePostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cache/:nonce',
    describeRoute({
      description:
        'An endpoint for broswer retreive html documents that were cached durin the rendering process via a nonce (token)',
      operationId: 'cache_nonce_get',
      responses: {
        '200': {
          content: {
            'text/html': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({ description: 'html document with a link to the login page' }),
                ),
              ),
            },
          },
          description: 'A cached html subdocument (typically loaded via iframe)',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotfoundResponse,
      },
      summary: 'Cache: Get Subdocument',
      tags: ['Cache'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ nonce: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
