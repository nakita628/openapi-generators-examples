import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const roomParticipantsHandler = new Hono()
  .get(
    '/room_participants',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/room_participants/:room_participant_id',
    tbValidator(
      'param',
      Type.Object({
        room_participant_id: Type.String({
          format: 'uuid',
          examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
