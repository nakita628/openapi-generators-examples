import { Hono } from 'hono'
import { getArizePhoenixVersionHandler } from '../routes'

export const arizePhoenixVersionHandler = new Hono().get(
  '/arize_phoenix_version',
  getArizePhoenixVersionHandler(async (c) => { throw new Error('Not implemented') }),
)
