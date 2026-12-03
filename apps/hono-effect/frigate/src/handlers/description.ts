import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EventsDescriptionBodySchema } from '../components'

export const descriptionHandler = new Hono().post(
  '/description/generate',
  sValidator('json', Schema.toStandardSchemaV1(EventsDescriptionBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
