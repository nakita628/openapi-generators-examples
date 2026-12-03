import { Hono } from 'hono'
import { getSourceIdsHandler, getSourceIdsZXYHandler } from '../routes'

export const sourceIdsHandler = new Hono()
  .get(
    '/:source_ids',
    getSourceIdsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:source_ids/:z/:x/:y',
    getSourceIdsZXYHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
