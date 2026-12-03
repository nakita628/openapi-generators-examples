import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const emulationOutputHandler = new Hono().post(
  '/emulation-output',
  sValidator('form', type({ file: type('File').describe('file') })),
  (c) => { throw new Error('Not implemented') },
)
