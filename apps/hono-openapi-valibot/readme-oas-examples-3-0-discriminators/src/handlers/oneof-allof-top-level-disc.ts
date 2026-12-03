import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.union([
      v.intersect([CatNoDiscSchema, v.object({ pet_type: v.literal('CatNoDisc') })]),
      v.intersect([DogNoDiscSchema, v.object({ pet_type: v.literal('DogNoDisc') })]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
