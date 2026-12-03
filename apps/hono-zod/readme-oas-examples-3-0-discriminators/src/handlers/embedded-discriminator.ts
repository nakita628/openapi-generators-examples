import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DogSchema, CatSchema } from '../components'

export const embeddedDiscriminatorHandler = new Hono().patch(
  '/embedded-discriminator',
  sValidator('json', z.xor([CatSchema, DogSchema])),
  (c) => { throw new Error('Not implemented') },
)
