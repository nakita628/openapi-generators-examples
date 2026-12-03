import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { EventsDescriptionBodySchema } from '../components'

export const descriptionHandler = new Hono().post(
  '/description/generate',
  sValidator('json', EventsDescriptionBodySchema),
  (c) => { throw new Error('Not implemented') },
)
