import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const inboundWireDrawdownRequestsHandler = new Hono()
  .get(
    '/inbound_wire_drawdown_requests',
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inbound_wire_drawdown_requests/:inbound_wire_drawdown_request_id',
    sValidator(
      'param',
      z.object({
        inbound_wire_drawdown_request_id: z
          .string()
          .meta({
            description: 'The identifier of the Inbound Wire Drawdown Request to retrieve.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
