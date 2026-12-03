import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const unpackHandler = new Hono().post(
  '/unpack',
  sValidator('form', type({ file: type('File').describe('file') })),
  (c) => { throw new Error('Not implemented') },
)
