import { Hono } from 'hono'
import { getNatrHandler } from '../routes'

export const natrHandler = new Hono().get(
  '/natr',
  getNatrHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
