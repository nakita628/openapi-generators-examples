import { Hono } from 'hono'
import { getChecksumShaHandler } from '../routes'

export const checksumShaHandler = new Hono().get(
  '/checksum.sha',
  getChecksumShaHandler(async (c) => { throw new Error('Not implemented') }),
)
