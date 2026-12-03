import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateNetworkTokenRequestSchema } from '../components'

export const networkTokensHandler = new Hono()
  .get(
    '/networkTokens/:networkTokenId',
    sValidator('param', type({ networkTokenId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/networkTokens/:networkTokenId',
    sValidator('param', type({ networkTokenId: 'string' })),
    sValidator('json', UpdateNetworkTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
