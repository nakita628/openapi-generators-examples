import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(v.array(PetSchema)) } },
      },
      '400': { description: 'Invalid status value' },
    },
  }),
  validator(
    'query',
    v.object({
      filter: v.optional(v.picklist(['active', 'inactive'])),
      filterLegacy: v.optional(v.picklist(['active', 'inactive'])),
      status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.optional(v.picklist(['available', 'pending', 'sold']), 'available'),
            v.metadata({ deprecated: true }),
          ),
        ),
      ),
    }),
  ),
  validator('json', PetSchema),
  (c) => { throw new Error('Not implemented') },
)
