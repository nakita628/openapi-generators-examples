import { Hono } from 'hono'
import {
  getRacConnectionTokensIndexHandler,
  getRacConnectionTokensConnectionTokenUuidIndexHandler,
  putRacConnectionTokensConnectionTokenUuidIndexHandler,
  deleteRacConnectionTokensConnectionTokenUuidIndexHandler,
  patchRacConnectionTokensConnectionTokenUuidIndexHandler,
  getRacConnectionTokensConnectionTokenUuidUsedByIndexHandler,
  getRacDevicesIndexHandler,
} from '../routes'

export const racHandler = new Hono()
  .get(
    '/rac/connection_tokens/',
    getRacConnectionTokensIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rac/connection_tokens/:connection_token_uuid/',
    getRacConnectionTokensConnectionTokenUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rac/connection_tokens/:connection_token_uuid/',
    putRacConnectionTokensConnectionTokenUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rac/connection_tokens/:connection_token_uuid/',
    deleteRacConnectionTokensConnectionTokenUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rac/connection_tokens/:connection_token_uuid/',
    patchRacConnectionTokensConnectionTokenUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rac/connection_tokens/:connection_token_uuid/used_by/',
    getRacConnectionTokensConnectionTokenUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rac/devices/',
    getRacDevicesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
