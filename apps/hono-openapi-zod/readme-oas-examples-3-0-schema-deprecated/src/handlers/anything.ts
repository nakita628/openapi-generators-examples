import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(z.array(PetSchema)) } },
      },
      '400': { description: 'Invalid status value' },
    },
  }),
  validator(
    'query',
    z.object({
      filter: z.enum(['active', 'inactive']).exactOptional(),
      filterLegacy: z.enum(['active', 'inactive']).exactOptional(),
      status: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['available', 'pending', 'sold']).default('available').meta({ deprecated: true }),
        ),
      ),
    }),
  ),
  validator('json', PetSchema),
  (c) => { throw new Error('Not implemented') },
)
