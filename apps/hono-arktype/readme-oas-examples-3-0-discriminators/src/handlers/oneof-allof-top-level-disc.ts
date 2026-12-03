import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DogNoDiscSchema, CatNoDiscSchema } from '../components'

export const oneofAllofTopLevelDiscHandler = new Hono().patch(
  '/oneof-allof-top-level-disc',
  sValidator(
    'json',
    type(type(CatNoDiscSchema).and({ pet_type: "'CatNoDisc'" })).or(
      type(DogNoDiscSchema).and({ pet_type: "'DogNoDisc'" }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
