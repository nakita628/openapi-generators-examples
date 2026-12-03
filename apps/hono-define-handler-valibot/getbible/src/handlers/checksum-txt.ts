import { Hono } from 'hono'
import { getChecksumTxtHandler } from '../routes'

export const checksumTxtHandler = new Hono().get(
  '/checksum.txt',
  getChecksumTxtHandler(async (c) => { throw new Error('Not implemented') }),
)
