import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DogSchema, CatSchema } from '../components'

export const petsHandler = new Hono().patch(
  '/pets',
  sValidator(
    'json',
    z.xor([
      z.intersection(CatSchema, z.object({ pet_type: z.literal('Cat') })),
      z.intersection(DogSchema, z.object({ pet_type: z.literal('Dog') })),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
