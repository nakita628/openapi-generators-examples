import { Hono } from 'hono'
import { getChecksumJsonHandler } from '../routes'

export const checksumJsonHandler = new Hono().get(
  '/checksum.json',
  getChecksumJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
