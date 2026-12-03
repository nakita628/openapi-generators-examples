import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateNetworkTokenRequestSchema } from '../components'

export const networkTokensHandler = new Hono()
  .get(
    '/networkTokens/:networkTokenId',
    sValidator('param', v.object({ networkTokenId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/networkTokens/:networkTokenId',
    sValidator('param', v.object({ networkTokenId: v.string() })),
    sValidator('json', UpdateNetworkTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
