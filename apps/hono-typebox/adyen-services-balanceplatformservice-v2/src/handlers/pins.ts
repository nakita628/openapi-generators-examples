import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PinChangeRequestSchema, RevealPinRequestSchema } from '../components'

export const pinsHandler = new Hono()
  .post('/pins/change', tbValidator('json', PinChangeRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/pins/reveal', tbValidator('json', RevealPinRequestSchema), (c) => { throw new Error('Not implemented') })
