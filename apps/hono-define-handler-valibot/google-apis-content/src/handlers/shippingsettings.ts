import { Hono } from 'hono'
import { postShippingsettingsBatchHandler } from '../routes'

export const shippingsettingsHandler = new Hono().post(
  '/shippingsettings/batch',
  postShippingsettingsBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
