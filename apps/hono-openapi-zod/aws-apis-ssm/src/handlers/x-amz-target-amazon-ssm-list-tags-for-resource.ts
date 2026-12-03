import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidResourceTypeSchema,
  InvalidResourceIdSchema,
  InternalServerErrorSchema,
  ListTagsForResourceResultSchema,
  ListTagsForResourceRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListTagsForResource',
  describeRoute({
    operationId: 'ListTagsForResource',
    description:
      '<p>Returns a list of the tags assigned to the specified resource.</p> <p>For information about the ID format for each supported resource type, see <a>AddTagsToResource</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsForResourceResultSchema) } },
      },
      '480': {
        description: 'InvalidResourceType',
        content: { 'application/json': { schema: resolver(InvalidResourceTypeSchema) } },
      },
      '481': {
        description: 'InvalidResourceId',
        content: { 'application/json': { schema: resolver(InvalidResourceIdSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.ListTagsForResource'),
    }),
  ),
  validator('json', ListTagsForResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
