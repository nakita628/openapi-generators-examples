import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetRoomParticipantResponseResponse,
  ListRoomParticipantsResponseResponse,
  ResourceNotFoundResponse,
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

export const roomParticipantsHandler = new Hono()
  .get(
    '/room_participants',
    describeRoute({
      description: '',
      operationId: 'ListRoomParticipants',
      responses: { '200': ListRoomParticipantsResponseResponse },
      summary: 'View a list of room participants.',
      tags: ['Room Participants'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[date_joined_at][eq]': Type.Optional(
            Type.String({ format: 'date', examples: ['2021-04-25'] }),
          ),
          'filter[date_joined_at][gte]': Type.Optional(
            Type.String({ format: 'date', examples: ['2021-04-25'] }),
          ),
          'filter[date_joined_at][lte]': Type.Optional(
            Type.String({ format: 'date', examples: ['2021-04-25'] }),
          ),
          'filter[date_updated_at][eq]': Type.Optional(
            Type.String({ format: 'date', examples: ['2021-04-25'] }),
          ),
          'filter[date_updated_at][gte]': Type.Optional(
            Type.String({ format: 'date', examples: ['2021-04-25'] }),
          ),
          'filter[date_updated_at][lte]': Type.Optional(
            Type.String({ format: 'date', examples: ['2021-04-25'] }),
          ),
          'filter[date_left_at][eq]': Type.Optional(
            Type.String({ format: 'date', examples: ['2021-04-25'] }),
          ),
          'filter[date_left_at][gte]': Type.Optional(
            Type.String({ format: 'date', examples: ['2021-04-25'] }),
          ),
          'filter[date_left_at][lte]': Type.Optional(
            Type.String({ format: 'date', examples: ['2021-04-25'] }),
          ),
          'filter[context]': Type.Optional(Type.String({ examples: ['Alice'] })),
          'filter[session_id]': Type.Optional(
            Type.String({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/room_participants/:room_participant_id',
    describeRoute({
      operationId: 'ViewRoomParticipant',
      responses: { '200': GetRoomParticipantResponseResponse, '404': ResourceNotFoundResponse },
      summary: 'View a room participant.',
      tags: ['Room Participants'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          room_participant_id: Type.String({
            format: 'uuid',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
