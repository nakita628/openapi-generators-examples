import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const emulationOutputHandler = new Hono().post(
  '/emulation-output',
  sValidator('form', z.object({ file: z.file().meta({ description: 'file' }) })),
  (c) => { throw new Error('Not implemented') },
)
