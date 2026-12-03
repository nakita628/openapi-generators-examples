import { Hono } from 'hono'
import { postAliasRolloverHandler, postAliasRolloverNewIndexHandler } from '../routes'

export const aliasHandler2 = new Hono()
  .post(
    '/:alias/_rollover',
    postAliasRolloverHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:alias/_rollover/:new_index',
    postAliasRolloverNewIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
