import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DogSchema, CatSchema } from '../components'

export const petsHandler = new Hono().patch(
  '/pets',
  describeRoute({
    summary: 'oneOf request with a nested allOf',
    responses: { '200': { description: 'Updated' } },
  }),
  validator(
    'json',
    type(type(CatSchema).and({ pet_type: "'Cat'" })).or(type(DogSchema).and({ pet_type: "'Dog'" })),
  ),
  (c) => { throw new Error('Not implemented') },
)
