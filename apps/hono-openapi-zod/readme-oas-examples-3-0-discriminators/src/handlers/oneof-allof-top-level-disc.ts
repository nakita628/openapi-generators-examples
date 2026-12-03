import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { DogNoDiscSchema, CatNoDiscSchema } from '../components'

export const oneofAllofTopLevelDiscHandler = new Hono().patch(
  '/oneof-allof-top-level-disc',
  describeRoute({
    summary: 'oneOf request with a nested allOf and top level discriminator',
    description:
      'This operation has a `oneOf`, with a discriminator, but its `oneOf` contents contain an `allOf` where that discriminator `propertyName` is in reference to.',
    responses: { '200': { description: 'Updated' } },
  }),
  validator(
    'json',
    z.xor([
      z.intersection(CatNoDiscSchema, z.object({ pet_type: z.literal('CatNoDisc') })),
      z.intersection(DogNoDiscSchema, z.object({ pet_type: z.literal('DogNoDisc') })),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
