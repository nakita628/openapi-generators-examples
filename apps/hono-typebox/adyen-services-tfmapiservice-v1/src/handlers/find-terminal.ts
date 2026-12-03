import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { FindTerminalRequestSchema } from '../components'

export const findTerminalHandler = new Hono().post(
  '/findTerminal',
  tbValidator('json', FindTerminalRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
