import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({ 'data?': DataAttributeSchema, 'policies?': type(PolicySchema).array() }),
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
    type({
      id: type('string.uuid').describe('Unique identifier for the data attribute.'),
      name: type('string').describe('Name of the data attribute.'),
      'description?': type('string').describe('Description of the data attribute.'),
      'options?': DataAttributeOptionsSchema,
      'pinned?': type('boolean').describe(
        'Whether the data attribute is pinned to the top of document.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
