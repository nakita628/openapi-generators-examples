import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ListPortoutCommentsResponse,
  ListPortoutResponseResponse,
  PortoutCommentResponseResponse,
  PortoutResponseResponse,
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

export const portoutsHandler = new Hono()
  .get(
    '/portouts',
    describeRoute({
      description: 'Returns the portout requests according to filters',
      operationId: 'listPortoutRequest',
      responses: {
        '200': ListPortoutResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Retrieve a list of portout requests',
      tags: ['Number Portout'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[carrier_name]': Type.Optional(Type.String()),
          'filter[spid]': Type.Optional(Type.String()),
          'filter[status]': Type.Optional(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('authorized'),
              Type.Literal('ported'),
              Type.Literal('rejected'),
              Type.Literal('rejected-pending'),
              Type.Literal('canceled'),
            ]),
          ),
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portouts/:id',
    describeRoute({
      description: 'Returns the portout request based on the ID provided',
      operationId: 'findPortoutRequest',
      responses: {
        '200': PortoutResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Retrieve a portout request',
      tags: ['Number Portout'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portouts/:id/comments',
    describeRoute({
      description: 'Returns a list of comments for a portout request.',
      operationId: 'findPortoutComments',
      responses: {
        '200': ListPortoutCommentsResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'List all comments for a portout request',
      tags: ['Number Portout'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portouts/:id/comments',
    describeRoute({
      description: 'Creates a comment on a portout request.',
      operationId: 'postPortRequestComment',
      responses: {
        '201': PortoutCommentResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Create a comment on a portout request',
      tags: ['Number Portout'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          body: Type.Optional(
            Type.String({ description: 'Comment to post on this portout request' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/portouts/:id/:status',
    describeRoute({
      description: 'Authorize or reject portout request',
      operationId: 'updatePortoutRequest',
      responses: {
        '200': PortoutResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Update Status',
      tags: ['Number Portout'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          status: Type.Union([Type.Literal('authorized'), Type.Literal('rejected')]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
