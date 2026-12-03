import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CapacityInputSchema } from '../components'

export const capacityHandler = new Hono()
  .get('/capacity', (c) => { throw new Error('Not implemented') })
  .post('/capacity', sValidator('json', Schema.toStandardSchemaV1(CapacityInputSchema)), (c) => { throw new Error('Not implemented') })
  .get('/capacity/metros', (c) => { throw new Error('Not implemented') })
  .post(
    '/capacity/metros',
    sValidator('json', Schema.toStandardSchemaV1(CapacityInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
