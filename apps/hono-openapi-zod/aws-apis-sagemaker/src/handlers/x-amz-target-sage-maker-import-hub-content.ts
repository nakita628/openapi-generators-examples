import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  ResourceLimitExceededSchema,
  ResourceInUseSchema,
  ImportHubContentResponseSchema,
  ImportHubContentRequestSchema,
} from '../components'

export const xAmzTargetSageMakerImportHubContentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ImportHubContent',
  describeRoute({
    operationId: 'ImportHubContent',
    description:
      '<p>Import hub content.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ImportHubContentResponseSchema) } },
      },
      '480': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
      },
      '481': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
      '482': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': z.literal('SageMaker.ImportHubContent'),
    }),
  ),
  validator('json', ImportHubContentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
