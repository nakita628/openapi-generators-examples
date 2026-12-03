import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                data: DataAttributeSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
              }),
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
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }),
      name: z.string().meta({ description: 'Name of the data attribute.', examples: ['Status'] }),
      description: z
        .string()
        .meta({ description: 'Description of the data attribute.' })
        .exactOptional(),
      options: DataAttributeOptionsSchema.exactOptional(),
      pinned: z
        .boolean()
        .meta({ description: 'Whether the data attribute is pinned to the top of document.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
