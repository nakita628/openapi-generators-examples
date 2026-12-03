import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { FindTerminalRequestSchema } from '../components'

export const findTerminalHandler = new Hono().post(
  '/findTerminal',
  sValidator('json', FindTerminalRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
