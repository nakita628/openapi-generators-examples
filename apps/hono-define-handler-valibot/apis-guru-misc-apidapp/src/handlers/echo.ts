import { Hono } from 'hono'
import { optionsEchoHandler } from '../routes'

export const echoHandler = new Hono().options(
  '/echo',
  optionsEchoHandler(async (c) => { throw new Error('Not implemented') }),
)
