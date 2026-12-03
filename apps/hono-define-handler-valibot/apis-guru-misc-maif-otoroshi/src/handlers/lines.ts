import { Hono } from 'hono'
import { getLinesHandler, getLinesLineServicesHandler } from '../routes'

export const linesHandler = new Hono()
  .get(
    '/lines',
    getLinesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lines/:line/services',
    getLinesLineServicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
