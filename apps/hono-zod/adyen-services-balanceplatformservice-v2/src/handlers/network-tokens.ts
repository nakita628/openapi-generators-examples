import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateNetworkTokenRequestSchema } from '../components'

export const networkTokensHandler = new Hono()
  .get(
    '/networkTokens/:networkTokenId',
    sValidator('param', z.object({ networkTokenId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/networkTokens/:networkTokenId',
    sValidator('param', z.object({ networkTokenId: z.string() })),
    sValidator('json', UpdateNetworkTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
