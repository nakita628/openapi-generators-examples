import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PetSchema } from '../components'

export const anythingHandler = new Hono().post(
  '/anything',
  describeRoute({
    description:
      'https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operationObject',
    deprecated: true,
    responses: {
      '200': {
        description: 'successful operation',
        content: { 'application/json': { schema: resolver(type(PetSchema).array()) } },
      },
      '400': { description: 'Invalid status value' },
    },
  }),
  validator(
    'query',
    type({
      'filter?': "'active' | 'inactive'",
      'filterLegacy?': "'active' | 'inactive'",
      status: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'available' | 'pending' | 'sold'").array(),
      ),
    }),
  ),
  validator('json', PetSchema),
  (c) => { throw new Error('Not implemented') },
)
