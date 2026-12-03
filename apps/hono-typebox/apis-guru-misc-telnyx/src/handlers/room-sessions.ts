import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const roomSessionsHandler = new Hono()
  .get(
    '/room_sessions',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/room_sessions/:room_session_id',
    tbValidator(
      'param',
      Type.Object({
        room_session_id: Type.String({
          format: 'uuid',
          examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/room_sessions/:room_session_id/participants',
    tbValidator(
      'param',
      Type.Object({
        room_session_id: Type.String({
          format: 'uuid',
          examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
