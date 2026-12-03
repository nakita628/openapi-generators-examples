import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ListRecordingsResponseResponse,
  NotFoundResponseResponse,
  RecordingResponseResponse,
  UnauthorizedResponseResponse,
  UnprocessableEntityResponseResponse,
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

export const recordingsHandler = new Hono()
  .get(
    '/recordings',
    describeRoute({
      description: 'Lists recordings for the authenticated user',
      operationId: 'listRecordings',
      responses: {
        '200': ListRecordingsResponseResponse,
        '401': UnauthorizedResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'List recordings',
      tags: ['Recordings Commands'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[conference_id]': Type.Optional(
            Type.String({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          'filter[created_at][gte]': Type.Optional(
            Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
          ),
          'filter[created_at][lte]': Type.Optional(
            Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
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
    '/recordings/:id',
    describeRoute({
      description: "Retrieve a recording from the authenticated user's recordings",
      operationId: 'retrieveRecording',
      responses: {
        '200': RecordingResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': NotFoundResponseResponse,
      },
      summary: 'Retrieve a recording',
      tags: ['Recordings Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
