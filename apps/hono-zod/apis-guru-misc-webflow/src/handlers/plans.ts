import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmptySchema } from '../components'

export const plansHandler = new Hono()
  .get(
    '/plans',
    sValidator(
      'query',
      z.object({
        owner: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/plans', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/plans/:planId', sValidator('param', z.object({ planId: z.string() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/plans/:planId',
    sValidator('param', z.object({ planId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
