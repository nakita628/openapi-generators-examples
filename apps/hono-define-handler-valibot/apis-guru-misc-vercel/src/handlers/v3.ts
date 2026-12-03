import { Hono } from 'hono'
import {
  getV3EventsHandler,
  getV3SecretsHandler,
  getV3SecretsIdOrNameHandler,
  postV3UserTokensHandler,
  deleteV3UserTokensTokenIdHandler,
} from '../routes'

export const v3Handler = new Hono()
  .get(
    '/v3/events',
    getV3EventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/secrets',
    getV3SecretsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/secrets/:idOrName',
    getV3SecretsIdOrNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/user/tokens',
    postV3UserTokensHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/user/tokens/:tokenId',
    deleteV3UserTokensTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
