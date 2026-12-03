import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DogSchema, CatSchema } from '../components'

export const embeddedDiscriminatorHandler = new Hono().patch(
  '/embedded-discriminator',
  tbValidator('json', Type.Union([CatSchema, DogSchema])),
  (c) => { throw new Error('Not implemented') },
)
