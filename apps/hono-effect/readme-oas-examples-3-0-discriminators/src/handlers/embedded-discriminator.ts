import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DogSchema, CatSchema } from '../components'

export const embeddedDiscriminatorHandler = new Hono().patch(
  '/embedded-discriminator',
  sValidator('json', Schema.toStandardSchemaV1(Schema.Union([CatSchema, DogSchema]))),
  (c) => { throw new Error('Not implemented') },
)
