import { Hono } from 'hono'
import { getV2LoggingLevelHandler, postV2LoggingLevelHandler } from '../routes'

export const v2LoggingLevelHandler = new Hono()
  .get(
    '/v2LoggingLevel',
    getV2LoggingLevelHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2LoggingLevel',
    postV2LoggingLevelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
