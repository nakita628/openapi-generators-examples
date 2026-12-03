import { Hono } from 'hono'
import { getSupportedTimezonesHandler } from '../routes'

export const supportedTimezonesHandler = new Hono().get(
  '/supported_timezones',
  getSupportedTimezonesHandler(async (c) => { throw new Error('Not implemented') }),
)
