import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateRoomClientTokenRequestSchema,
  CreateRoomRequestSchema,
  RefreshRoomClientTokenRequestSchema,
} from '../components'

export const roomsHandler = new Hono()
  .get(
    '/rooms',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rooms', tbValidator('json', CreateRoomRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rooms/:room_id',
    tbValidator(
      'param',
      Type.Object({
        room_id: Type.String({
          format: 'uuid',
          examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rooms/:room_id',
    tbValidator(
      'param',
      Type.Object({
        room_id: Type.String({
          format: 'uuid',
          examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rooms/:room_id/actions/generate_join_client_token',
    tbValidator(
      'param',
      Type.Object({
        room_id: Type.String({
          format: 'uuid',
          examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
        }),
      }),
    ),
    tbValidator('json', CreateRoomClientTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rooms/:room_id/actions/refresh_client_token',
    tbValidator(
      'param',
      Type.Object({
        room_id: Type.String({
          format: 'uuid',
          examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
        }),
      }),
    ),
    tbValidator('json', RefreshRoomClientTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/:room_id/sessions',
    tbValidator(
      'param',
      Type.Object({
        room_id: Type.String({
          format: 'uuid',
          examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
