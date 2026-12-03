import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      '429': RateLimitedResponse,
    },
    operationId: 'dataAttributesCreate',
  }),
  validator(
    'json',
    z.object({
      name: z.string().meta({ description: 'Name of the data attribute.', examples: ['Status'] }),
      description: z
        .string()
        .meta({
          description: 'Description of the data attribute.',
          examples: ['The current status of the document.'],
        })
        .exactOptional(),
      dataType: DataAttributeDataTypeSchema,
      options: DataAttributeOptionsSchema.exactOptional(),
      pinned: z
        .boolean()
        .default(false)
        .meta({ description: 'Whether the data attribute is pinned to the top of document.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
