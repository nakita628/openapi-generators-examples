import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorResponseSchema,
  RedirectResponseSchema,
  RenderRequestSchema,
  RenderResponseSchema,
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

export const v1Handler = new Hono().post(
  '/v1/render/sync',
  describeRoute({
    operationId: 'renderSync',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(RenderResponseSchema)) },
        },
        description: 'Successful operation',
        headers: {
          'x-renders-allowed': {
            description: 'The number of renders allowed',
            schema: { type: 'integer' },
          },
          'x-renders-reset': {
            description: 'The date and time when the render count will reset',
            schema: { type: 'string' },
          },
          'x-renders-used': {
            description: 'The number of renders used',
            schema: { type: 'integer' },
          },
          'x-urlbox-acceptedby': {
            description: 'The server that accepted the request',
            schema: { type: 'string' },
          },
          'x-urlbox-cache-status': {
            description: 'The cache status of the response',
            schema: { type: 'string' },
          },
          'x-urlbox-cachekey': {
            description: 'The cache key used by URLBox',
            schema: { type: 'string' },
          },
          'x-urlbox-renderedby': {
            description: 'The server that rendered the response',
            schema: { type: 'string' },
          },
          'x-urlbox-requestid': {
            description: 'The request ID assigned by URLBox',
            schema: { type: 'string' },
          },
        },
      },
      '307': {
        content: {
          'application/json': {
            example: {
              location:
                'https://api.urlbox.io/v1/redirect/BQxxwO98uwkSsuJf/1dca9bae-c49d-42d3-8282-89450afb7e73/1',
              message: 'Please follow the redirect to continue your long running request',
            },
            schema: resolver(toStandardSchemaV1(RedirectResponseSchema)),
          },
        },
        description: 'Temporary Redirect',
        headers: {
          Location: {
            schema: {
              description: 'The URL to follow for the long running request',
              format: 'uri',
              type: 'string',
            },
          },
        },
      },
      '400': {
        content: {
          'application/json': {
            example: { error: { code: 'ApiKeyNotFound', message: 'Api Key does not exist' } },
            schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
          },
        },
        description: 'Bad request',
        headers: {
          'x-urlbox-error-message': {
            description: 'An error message describing the reason the request failed',
            schema: { type: 'string' },
          },
        },
      },
      '401': {
        content: {
          'application/json': {
            example: { error: { code: 'ApiKeyNotFound', message: 'Api Key does not exist' } },
            schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
          },
        },
        description: 'Unauthorized',
        headers: {
          'x-urlbox-error-message': {
            description: 'An error message describing the reason the request failed',
            schema: { type: 'string' },
          },
        },
      },
      '500': {
        content: {
          'application/json': {
            example: {
              error: { code: 'ApiKeyNotFound', message: 'Something went wrong rendering that' },
            },
            schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
          },
        },
        description: 'Internal server error',
        headers: {
          'x-urlbox-error-message': {
            description: 'An error message describing the reason the request failed',
            schema: { type: 'string' },
          },
        },
      },
    },
    security: [{ SecretKey: [] }],
    summary: 'Render a URL as an image or video',
  }),
  validator('json', toStandardSchemaV1(RenderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
