import { Hono } from 'hono'
import { getV2LoggingOptionsHandler, postV2LoggingOptionsHandler } from '../routes'

export const v2LoggingOptionsHandler = new Hono()
  .get(
    '/v2LoggingOptions',
    getV2LoggingOptionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2LoggingOptions',
    postV2LoggingOptionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
