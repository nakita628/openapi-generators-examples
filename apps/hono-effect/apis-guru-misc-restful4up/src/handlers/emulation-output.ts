import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const emulationOutputHandler = new Hono().post(
  '/emulation-output',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({ file: Schema.instanceOf(File).annotate({ description: 'file' }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
