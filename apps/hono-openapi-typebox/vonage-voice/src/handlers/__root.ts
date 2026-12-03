import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateCallRequestAnswerUrlSchema,
  CreateCallRequestNccoSchema,
  CreateCallResponseSchema,
  GetCallsResponseSchema,
  ConversationUuidSchema,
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

export const rootHandler = new Hono()
  .get(
    '/',
    describeRoute({
      description: 'Get details of your calls',
      operationId: 'getCalls',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetCallsResponseSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get details of your calls',
      tags: ['Calls'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('started'),
                Type.Literal('ringing'),
                Type.Literal('answered'),
                Type.Literal('machine'),
                Type.Literal('completed'),
                Type.Literal('busy'),
                Type.Literal('cancelled'),
                Type.Literal('failed'),
                Type.Literal('rejected'),
                Type.Literal('timeout'),
                Type.Literal('unanswered'),
              ],
              { examples: ['started'] },
            ),
          ),
          date_start: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2016-11-14T07:45:14Z'] }),
          ),
          date_end: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2016-11-14T07:45:14Z'] }),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          record_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
          ),
          conversation_uuid: Type.Optional(ConversationUuidSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/',
    describeRoute({
      description: 'Create an outbound Call',
      operationId: 'createCall',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateCallResponseSchema)) },
          },
          description: 'Created',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create an outbound call',
      tags: ['Calls'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([CreateCallRequestNccoSchema, CreateCallRequestAnswerUrlSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
