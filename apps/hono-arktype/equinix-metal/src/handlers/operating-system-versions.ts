import { Hono } from 'hono'

export const operatingSystemVersionsHandler = new Hono().get(
  '/operating-system-versions',
  (c) => { throw new Error('Not implemented') },
)
