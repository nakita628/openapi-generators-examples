import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DataAttributeSchema,
  DataAttributeDataTypeSchema,
  DataAttributeOptionsSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const dataAttributesCreateHandler = new Hono().post(
  '/dataAttributes.create',
  describeRoute({
    tags: ['DataAttributes'],
    summary: 'Create a data attribute',
    description: 'Create a new data attribute. Only admins can create data attributes.',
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
      '429': RateLimitedResponse,
    },
    operationId: 'dataAttributesCreate',
  }),
  validator(
    'json',
    type({
      name: type('string').describe('Name of the data attribute.'),
      'description?': type('string').describe('Description of the data attribute.'),
      dataType: DataAttributeDataTypeSchema,
      'options?': DataAttributeOptionsSchema,
      'pinned?': type('boolean').describe(
        'Whether the data attribute is pinned to the top of document.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
