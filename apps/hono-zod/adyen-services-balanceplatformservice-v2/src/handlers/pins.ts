import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PinChangeRequestSchema, RevealPinRequestSchema } from '../components'

export const pinsHandler = new Hono()
  .post('/pins/change', sValidator('json', PinChangeRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/pins/reveal', sValidator('json', RevealPinRequestSchema), (c) => { throw new Error('Not implemented') })
