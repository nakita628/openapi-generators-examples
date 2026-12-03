import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypeaheadResponseSchema,
  BadRequestResponse,
  ServerErrorResponse,
  TooManyRequestsResponse,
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

export const typeaheadHandler = new Hono().get(
  '/typeahead',
  describeRoute({
    description: 'Suggest search terms, podcast genres, and podcasts.',
    operationId: 'typeahead',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TypeaheadResponseSchema)) },
        },
        description: 'OK',
        headers: {
          'X-ListenAPI-FreeQuota': { $ref: '#/components/headers/X-ListenAPI-FreeQuota' },
          'X-ListenAPI-NextBillingDate': {
            $ref: '#/components/headers/X-ListenAPI-NextBillingDate',
          },
          'X-ListenAPI-Usage': { $ref: '#/components/headers/X-ListenAPI-Usage' },
          'X-listenAPI-Latency-Seconds': {
            $ref: '#/components/headers/X-listenAPI-Latency-Seconds',
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '429': TooManyRequestsResponse,
      '5XX': ServerErrorResponse,
    },
    summary: 'Typeahead search',
    tags: ['Search API'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        q: Type.String({ examples: ['star wars'] }),
        show_podcasts: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [1], default: 0 }),
        ),
        show_genres: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [1], default: 0 }),
        ),
        safe_mode: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [0], default: 0 }),
        ),
      }),
    ),
  ),
  validator('header', toStandardSchemaV1(Type.Object({ 'x-listenapi-key': Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
