import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DogSchema, CatSchema } from '../components'

export const embeddedDiscriminatorHandler = new Hono().patch(
  '/embedded-discriminator',
  sValidator('json', v.union([CatSchema, DogSchema])),
  (c) => { throw new Error('Not implemented') },
)
