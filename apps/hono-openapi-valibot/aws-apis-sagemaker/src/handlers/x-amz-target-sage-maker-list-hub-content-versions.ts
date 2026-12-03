import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  ListHubContentVersionsResponseSchema,
  ListHubContentVersionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListHubContentVersionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListHubContentVersions',
  describeRoute({
    operationId: 'ListHubContentVersions',
    description:
      '<p>List hub content versions.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListHubContentVersionsResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
    },
  }),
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
      'x-amz-target': v.literal('SageMaker.ListHubContentVersions'),
    }),
  ),
  validator('json', ListHubContentVersionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
