import { Hono } from 'hono'
import { postLiasettingsBatchHandler, getLiasettingsPosdataprovidersHandler } from '../routes'

export const liasettingsHandler = new Hono()
  .post(
    '/liasettings/batch',
    postLiasettingsBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/liasettings/posdataproviders',
    getLiasettingsPosdataprovidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
