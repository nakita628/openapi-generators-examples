import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ParserequestSchema } from '../components'

export const parseHandler = new Hono().post(
  '/parse',
  sValidator('json', ParserequestSchema),
  (c) => { throw new Error('Not implemented') },
)
