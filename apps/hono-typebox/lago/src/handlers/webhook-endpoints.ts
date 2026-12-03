import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WebhookEndpointCreateInputSchema, WebhookEndpointUpdateInputSchema } from '../components'

export const webhookEndpointsHandler = new Hono()
  .get(
    '/webhook_endpoints',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhook_endpoints', tbValidator('json', WebhookEndpointCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/webhook_endpoints/:lago_id',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhook_endpoints/:lago_id',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator('json', WebhookEndpointUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook_endpoints/:lago_id',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
