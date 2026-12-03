import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const callEventsHandler = new Hono().get(
  '/call_events',
  tbValidator(
    'query',
    Type.Object({
      'filter[call_leg_id]': Type.Optional(Type.String({ format: 'uuid' })),
      'filter[call_session_id]': Type.Optional(Type.String({ format: 'uuid' })),
      'filter[status]': Type.Optional(
        Type.Union([Type.Literal('delivered'), Type.Literal('failed')], {
          examples: ['delivered'],
        }),
      ),
      'filter[type]': Type.Optional(
        Type.Union([Type.Literal('command'), Type.Literal('webhook')], { examples: ['webhook'] }),
      ),
      'filter[event_timestamp][gt]': Type.Optional(
        Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
      ),
      'filter[event_timestamp][gte]': Type.Optional(
        Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
      ),
      'filter[event_timestamp][lt]': Type.Optional(
        Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
      ),
      'filter[event_timestamp][lte]': Type.Optional(
        Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
      ),
      'filter[event_timestamp][eq]': Type.Optional(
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
  (c) => { throw new Error('Not implemented') },
)
