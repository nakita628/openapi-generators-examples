import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  ResourceQuotaExceededFaultSchema,
  RefreshSchemasResponseSchema,
  RefreshSchemasMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101RefreshSchemasHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas',
  describeRoute({
    operationId: 'RefreshSchemas',
    description:
      'Populates the schema for the specified endpoint. This is an asynchronous operation and can take several minutes. You can check the status of this operation by calling the DescribeRefreshSchemasStatus operation.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RefreshSchemasResponseSchema) } },
      },
      '480': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '482': {
        description: 'KMSKeyNotAccessibleFault',
        content: { 'application/json': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
      },
      '483': {
        description: 'ResourceQuotaExceededFault',
        content: { 'application/json': { schema: resolver(ResourceQuotaExceededFaultSchema) } },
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
      'x-amz-target': v.literal('AmazonDMSv20160101.RefreshSchemas'),
    }),
  ),
  validator('json', RefreshSchemasMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
