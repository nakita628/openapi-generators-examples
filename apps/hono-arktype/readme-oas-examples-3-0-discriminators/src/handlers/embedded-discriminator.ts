import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DogSchema, CatSchema } from '../components'

export const embeddedDiscriminatorHandler = new Hono().patch(
  '/embedded-discriminator',
  sValidator('json', type(CatSchema).or(DogSchema)),
  (c) => { throw new Error('Not implemented') },
)
