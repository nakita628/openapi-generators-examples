import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GetTerminalDetailsRequestSchema } from '../components'

export const getTerminalDetailsHandler = new Hono().post(
  '/getTerminalDetails',
  sValidator('json', GetTerminalDetailsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
