import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const emulationOutputHandler = new Hono().post(
  '/emulation-output',
  sValidator('form', v.object({ file: v.pipe(v.file(), v.description('file')) })),
  (c) => { throw new Error('Not implemented') },
)
