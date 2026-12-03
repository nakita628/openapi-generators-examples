import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const regulationMarksHandler = new Hono()
  .get('/regulation-marks', (c) => { throw new Error('Not implemented') })
  .get(
    '/regulation-marks/:regulation-mark',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'regulation-mark': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
