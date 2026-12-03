import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DataAttributeSchema,
  DataAttributeOptionsSchema,
  PolicySchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const dataAttributesUpdateHandler = new Hono().post(
  '/dataAttributes.update',
  describeRoute({
    tags: ['DataAttributes'],
    summary: 'Update a data attribute',
    description:
      'Update an existing data attribute. Only admins can update data attributes. Note that the dataType cannot be changed after creation.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(v.object({ data: DataAttributeSchema, policies: v.array(PolicySchema) })),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'dataAttributesUpdate',
  }),
  validator(
    'json',
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the data attribute.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the data attribute.'),
        v.metadata({ examples: ['Status'] }),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Description of the data attribute.')),
      ),
      options: v.optional(DataAttributeOptionsSchema),
      pinned: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the data attribute is pinned to the top of document.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
