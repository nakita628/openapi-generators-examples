import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ParserequestSchema } from '../components'

export const parseHandler = new Hono().post(
  '/parse',
  tbValidator('json', ParserequestSchema),
  (c) => { throw new Error('Not implemented') },
)
