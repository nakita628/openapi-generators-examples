import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CapacityInputSchema } from '../components'

export const capacityHandler = new Hono()
  .get('/capacity', (c) => { throw new Error('Not implemented') })
  .post('/capacity', sValidator('json', CapacityInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/capacity/metros', (c) => { throw new Error('Not implemented') })
  .post('/capacity/metros', sValidator('json', CapacityInputSchema), (c) => { throw new Error('Not implemented') })
