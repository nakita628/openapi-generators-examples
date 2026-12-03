import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DogNoDiscSchema, CatNoDiscSchema } from '../components'

export const oneofAllofTopLevelDiscHandler = new Hono().patch(
  '/oneof-allof-top-level-disc',
  sValidator(
    'json',
    z.xor([
      z.intersection(CatNoDiscSchema, z.object({ pet_type: z.literal('CatNoDisc') })),
      z.intersection(DogNoDiscSchema, z.object({ pet_type: z.literal('DogNoDisc') })),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
