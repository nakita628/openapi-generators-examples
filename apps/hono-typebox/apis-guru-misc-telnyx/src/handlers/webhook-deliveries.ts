import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const webhookDeliveriesHandler = new Hono()
  .get(
    '/webhook_deliveries',
    tbValidator(
      'query',
      Type.Object({
        'filter[status][eq]': Type.Optional(
          Type.Union([Type.Literal('delivered'), Type.Literal('failed')], {
            examples: ['delivered'],
          }),
        ),
        'filter[webhook][contains]': Type.Optional(Type.String({ examples: ['call.initiated'] })),
        'filter[attempts][contains]': Type.Optional(
          Type.String({ examples: ['https://fallback.example.com/webhooks'] }),
        ),
        'filter[started_at][gte]': Type.Optional(
          Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
        ),
        'filter[started_at][lte]': Type.Optional(
          Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
        ),
        'filter[finished_at][gte]': Type.Optional(
          Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
        ),
        'filter[finished_at][lte]': Type.Optional(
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
  .get(
    '/webhook_deliveries/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', examples: ['C9C0797E-901D-4349-A33C-C2C8F31A92C2'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
