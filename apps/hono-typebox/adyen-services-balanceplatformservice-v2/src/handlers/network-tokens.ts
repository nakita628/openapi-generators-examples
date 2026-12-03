import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UpdateNetworkTokenRequestSchema } from '../components'

export const networkTokensHandler = new Hono()
  .get(
    '/networkTokens/:networkTokenId',
    tbValidator('param', Type.Object({ networkTokenId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/networkTokens/:networkTokenId',
    tbValidator('param', Type.Object({ networkTokenId: Type.String() })),
    tbValidator('json', UpdateNetworkTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
