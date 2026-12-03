import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GetTerminalDetailsRequestSchema } from '../components'

export const getTerminalDetailsHandler = new Hono().post(
  '/getTerminalDetails',
  tbValidator('json', GetTerminalDetailsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
