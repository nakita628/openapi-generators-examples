import { Hono } from 'hono'
import { getTimezonesHandler } from '../routes'

export const timezonesHandler = new Hono().get(
  '/timezones',
  getTimezonesHandler(async (c) => { throw new Error('Not implemented') }),
)
