import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateRoomClientTokenRequestSchema,
  CreateRoomRequestSchema,
  RefreshRoomClientTokenRequestSchema,
  CreateRoomClientTokenResponseResponse,
  CreateRoomResponseResponse,
  ForbiddenResponse,
  GetRoomResponseResponse,
  ListRoomSessionsResponseResponse,
  ListRoomsResponseResponse,
  RefreshRoomClientTokenResponseResponse,
  ResourceNotFoundResponse,
  UnprocessableEntityResponse,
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

export const roomsHandler = new Hono()
  .get(
    '/rooms',
    describeRoute({
      description: '',
      operationId: 'ListRooms',
      responses: { '200': ListRoomsResponseResponse },
      summary: 'View a list of rooms.',
      tags: ['Rooms'],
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
          'filter[unique_name]': Type.Optional(Type.String({ examples: ['my_video_room'] })),
          include_sessions: Type.Optional(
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
  .post(
    '/rooms',
    describeRoute({
      description: 'Synchronously create a Room.',
      operationId: 'CreateRoom',
      responses: { '201': CreateRoomResponseResponse, '422': UnprocessableEntityResponse },
      summary: 'Create a room.',
      tags: ['Rooms'],
    }),
    validator('json', toStandardSchemaV1(CreateRoomRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/:room_id',
    describeRoute({
      operationId: 'ViewRoom',
      responses: { '200': GetRoomResponseResponse, '404': ResourceNotFoundResponse },
      summary: 'View a room.',
      tags: ['Rooms'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          room_id: Type.String({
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
          include_sessions: Type.Optional(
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
  .delete(
    '/rooms/:room_id',
    describeRoute({
      description:
        "Synchronously delete a Room. Participants from that room will be kicked out, they won't be able to join that room anymore, and you won't be charged anymore for that room.",
      operationId: 'DeleteRoom',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        '404': ResourceNotFoundResponse,
      },
      summary: 'Delete a room.',
      tags: ['Rooms'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          room_id: Type.String({
            format: 'uuid',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rooms/:room_id/actions/generate_join_client_token',
    describeRoute({
      description:
        'Synchronously create an Client Token to join a Room. Client Token is necessary to join a Telnyx Room. Client Token will expire after `token_ttl_secs`, a Refresh Token is also provided to refresh a Client Token, the Refresh Token expires after `refresh_token_ttl_secs`.',
      operationId: 'CreateRoomClientToken',
      responses: { '201': CreateRoomClientTokenResponseResponse, '403': ForbiddenResponse },
      summary: 'Create Client Token to join a room.',
      tags: ['Rooms Client Tokens'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          room_id: Type.String({
            format: 'uuid',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateRoomClientTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rooms/:room_id/actions/refresh_client_token',
    describeRoute({
      description:
        'Synchronously refresh an Client Token to join a Room. Client Token is necessary to join a Telnyx Room. Client Token will expire after `token_ttl_secs`.',
      operationId: 'RefreshRoomClientToken',
      responses: { '201': RefreshRoomClientTokenResponseResponse, '403': ForbiddenResponse },
      security: [],
      summary: 'Refresh Client Token to join a room.',
      tags: ['Rooms Client Tokens'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          room_id: Type.String({
            format: 'uuid',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RefreshRoomClientTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/:room_id/sessions',
    describeRoute({
      description: '',
      operationId: 'NestedListRoomSessions',
      responses: { '200': ListRoomSessionsResponseResponse },
      summary: 'View a list of room sessions.',
      tags: ['Rooms'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          room_id: Type.String({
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
