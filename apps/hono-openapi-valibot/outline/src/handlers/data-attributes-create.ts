import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(v.object({ data: DataAttributeSchema, policies: v.array(PolicySchema) })),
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
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the data attribute.'),
        v.metadata({ examples: ['Status'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Description of the data attribute.'),
          v.metadata({ examples: ['The current status of the document.'] }),
        ),
      ),
      dataType: DataAttributeDataTypeSchema,
      options: v.optional(DataAttributeOptionsSchema),
      pinned: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Whether the data attribute is pinned to the top of document.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
