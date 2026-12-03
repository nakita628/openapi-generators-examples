import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetRoomSessionResponseResponse,
  ListRoomParticipantsResponseResponse,
  ListRoomSessionsResponseResponse,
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

export const roomSessionsHandler = new Hono()
  .get(
    '/room_sessions',
    describeRoute({
      description: '',
      operationId: 'ListRoomSessions',
      responses: { '200': ListRoomSessionsResponseResponse },
      summary: 'View a list of room sessions.',
      tags: ['Room Sessions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[date_created_at][eq]': Type.Optional(
            Type.String({ format: 'date', examples: ['2021-04-25'] }),
          ),
          'filter[date_created_at][gte]': Type.Optional(
            Type.String({ format: 'date', examples: ['2021-04-25'] }),
          ),
          'filter[date_created_at][lte]': Type.Optional(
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
          'filter[date_ended_at][eq]': Type.Optional(
            Type.String({ format: 'date', examples: ['2021-04-25'] }),
          ),
          'filter[date_ended_at][gte]': Type.Optional(
            Type.String({ format: 'date', examples: ['2021-04-25'] }),
          ),
          'filter[date_ended_at][lte]': Type.Optional(
            Type.String({ format: 'date', examples: ['2021-04-25'] }),
          ),
          'filter[room_id]': Type.Optional(
            Type.String({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
          ),
          'filter[active]': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_participants: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
    '/room_sessions/:room_session_id',
    describeRoute({
      operationId: 'ViewRoomSession',
      responses: { '200': GetRoomSessionResponseResponse, '404': ResourceNotFoundResponse },
      summary: 'View a room session.',
      tags: ['Room Sessions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          room_session_id: Type.String({
            format: 'uuid',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_participants: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/room_sessions/:room_session_id/participants',
    describeRoute({
      description: '',
      operationId: 'NestedListRoomParticipants',
      responses: { '200': ListRoomParticipantsResponseResponse },
      summary: 'View a list of room participants.',
      tags: ['Room Sessions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          room_session_id: Type.String({
            format: 'uuid',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          }),
        }),
      ),
    ),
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
