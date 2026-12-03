import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DogSchema, CatSchema } from '../components'

export const petsHandler = new Hono().patch(
  '/pets',
  sValidator(
    'json',
    type(type(CatSchema).and({ pet_type: "'Cat'" })).or(type(DogSchema).and({ pet_type: "'Dog'" })),
  ),
  (c) => { throw new Error('Not implemented') },
)
