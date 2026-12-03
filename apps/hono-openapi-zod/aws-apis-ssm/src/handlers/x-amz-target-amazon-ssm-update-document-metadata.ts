import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  InvalidDocumentOperationSchema,
  UpdateDocumentMetadataResponseSchema,
  UpdateDocumentMetadataRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmUpdateDocumentMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata',
  describeRoute({
    operationId: 'UpdateDocumentMetadata',
    description:
      'Updates information related to approval reviews for a specific version of a change template in Change Manager.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateDocumentMetadataResponseSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidDocument',
        content: { 'application/json': { schema: resolver(InvalidDocumentSchema) } },
      },
      '482': {
        description: 'InvalidDocumentOperation',
        content: { 'application/json': { schema: resolver(InvalidDocumentOperationSchema) } },
      },
      '483': {
        description: 'InvalidDocumentVersion',
        content: { 'application/json': { schema: resolver(InvalidDocumentVersionSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.UpdateDocumentMetadata'),
    }),
  ),
  validator('json', UpdateDocumentMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
