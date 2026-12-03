import { Hono } from 'hono'
import { getMtermvectorsHandler, postMtermvectorsHandler } from '../routes'

export const mtermvectorsHandler = new Hono()
  .get(
    '/_mtermvectors',
    getMtermvectorsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_mtermvectors',
    postMtermvectorsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
