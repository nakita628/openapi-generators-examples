import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const energyTypesHandler = new Hono()
  .get('/energy-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/energy-types/:energy-type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'energy-type': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
