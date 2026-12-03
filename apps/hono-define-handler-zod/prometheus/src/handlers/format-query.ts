import { Hono } from 'hono'
import { getFormatQueryHandler, postFormatQueryHandler } from '../routes'

export const formatQueryHandler = new Hono()
  .get(
    '/format_query',
    getFormatQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/format_query',
    postFormatQueryHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
