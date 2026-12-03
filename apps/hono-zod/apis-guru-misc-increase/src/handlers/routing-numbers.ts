import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const routingNumbersHandler = new Hono().get(
  '/routing_numbers',
  sValidator(
    'query',
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
      routing_number: z
        .string()
        .length(9)
        .meta({ description: 'Filter financial institutions by routing number.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
