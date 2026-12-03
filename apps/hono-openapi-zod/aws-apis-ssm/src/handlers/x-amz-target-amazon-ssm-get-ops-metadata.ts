import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  OpsMetadataInvalidArgumentExceptionSchema,
  OpsMetadataNotFoundExceptionSchema,
  GetOpsMetadataResultSchema,
  GetOpsMetadataRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetOpsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetOpsMetadata',
  describeRoute({
    operationId: 'GetOpsMetadata',
    description: 'View operational metadata related to an application in Application Manager.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetOpsMetadataResultSchema) } },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.GetOpsMetadata'),
    }),
  ),
  validator('json', GetOpsMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
