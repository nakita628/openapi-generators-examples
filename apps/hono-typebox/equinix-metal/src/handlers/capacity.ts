import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CapacityInputSchema } from '../components'

export const capacityHandler = new Hono()
  .get('/capacity', (c) => { throw new Error('Not implemented') })
  .post('/capacity', tbValidator('json', CapacityInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/capacity/metros', (c) => { throw new Error('Not implemented') })
  .post('/capacity/metros', tbValidator('json', CapacityInputSchema), (c) => { throw new Error('Not implemented') })
