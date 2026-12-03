import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceLimitExceededSchema,
  ResourceInUseSchema,
  CreateSpaceResponseSchema,
  CreateSpaceRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreateSpaceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateSpace',
  describeRoute({
    operationId: 'CreateSpace',
    description: 'Creates a space used for real time collaboration in a Domain.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateSpaceResponseSchema) } },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
      '481': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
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
      'x-amz-target': z.literal('SageMaker.CreateSpace'),
    }),
  ),
  validator('json', CreateSpaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
