import { Hono } from 'hono'
import { postParseHandler, getParseFormatsHandler } from '../routes'

export const parseHandler = new Hono()
  .post(
    '/parse',
    postParseHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/parse/formats',
    getParseFormatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
