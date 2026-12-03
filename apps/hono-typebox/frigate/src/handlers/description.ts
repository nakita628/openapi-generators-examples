import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { EventsDescriptionBodySchema } from '../components'

export const descriptionHandler = new Hono().post(
  '/description/generate',
  tbValidator('json', EventsDescriptionBodySchema),
  (c) => { throw new Error('Not implemented') },
)
