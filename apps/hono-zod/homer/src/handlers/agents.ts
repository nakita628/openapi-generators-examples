import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AgentSubSchema, AgentSearchRequestSchema } from '../components'

export const agentsHandler = new Hono()
  .get(
    '/agents/subscriptions',
    sValidator(
      'query',
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[type]': z.string().exactOptional(),
        'filter[node]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/agents/subscriptions', sValidator('json', AgentSubSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/agents/subscriptions/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/agents/subscriptions/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    sValidator('json', AgentSubSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agents/subscriptions/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agents/types',
    sValidator(
      'query',
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agents/types/:type',
    sValidator('param', z.object({ type: z.string() })),
    sValidator(
      'query',
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/agents/search', sValidator('json', AgentSearchRequestSchema), (c) => { throw new Error('Not implemented') })
