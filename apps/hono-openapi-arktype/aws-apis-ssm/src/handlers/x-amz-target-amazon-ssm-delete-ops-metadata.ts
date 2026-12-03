import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeleteOpsMetadata'",
    }),
  ),
  validator('json', DeleteOpsMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
