import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  OpsMetadataInvalidArgumentExceptionSchema,
  DeleteOpsMetadataResultSchema,
  DeleteOpsMetadataRequestSchema,
  OpsMetadataNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeleteOpsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteOpsMetadata',
  describeRoute({
    operationId: 'DeleteOpsMetadata',
    description: 'Delete OpsMetadata related to an application.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteOpsMetadataResultSchema) } },
      },
      '480': {
        description: 'OpsMetadataNotFoundException',
        content: { 'application/json': { schema: resolver(OpsMetadataNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'OpsMetadataInvalidArgumentException',
        content: {
          'application/json': { schema: resolver(OpsMetadataInvalidArgumentExceptionSchema) },
        },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.DeleteOpsMetadata'),
    }),
  ),
  validator('json', DeleteOpsMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
