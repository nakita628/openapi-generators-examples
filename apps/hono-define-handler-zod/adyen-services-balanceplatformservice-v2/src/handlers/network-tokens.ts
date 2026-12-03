import { Hono } from 'hono'
import {
  getNetworkTokensNetworkTokenIdHandler,
  patchNetworkTokensNetworkTokenIdHandler,
} from '../routes'

export const networkTokensHandler = new Hono()
  .get(
    '/networkTokens/:networkTokenId',
    getNetworkTokensNetworkTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/networkTokens/:networkTokenId',
    patchNetworkTokensNetworkTokenIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
