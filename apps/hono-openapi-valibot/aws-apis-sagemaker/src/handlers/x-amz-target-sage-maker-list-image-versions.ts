import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  ListImageVersionsResponseSchema,
  ListImageVersionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListImageVersionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListImageVersions',
  describeRoute({
    operationId: 'ListImageVersions',
    description:
      'Lists the versions of a specified image and their properties. The list can be filtered by creation time or modified time.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListImageVersionsResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.ListImageVersions'),
    }),
  ),
  validator('json', ListImageVersionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
