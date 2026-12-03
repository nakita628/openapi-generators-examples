import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const fileToStringHandler = new Hono().post(
  '/FileToString',
  sValidator('form', type({ file: type('File').describe('Source file (10MB limit)') })),
  (c) => { throw new Error('Not implemented') },
)
