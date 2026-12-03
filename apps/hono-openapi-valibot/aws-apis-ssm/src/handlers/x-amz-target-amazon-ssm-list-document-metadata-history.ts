import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  InvalidNextTokenSchema,
  ListDocumentMetadataHistoryResponseSchema,
  ListDocumentMetadataHistoryRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmListDocumentMetadataHistoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory',
  describeRoute({
    operationId: 'ListDocumentMetadataHistory',
    description:
      'Information about approval reviews for a version of a change template in Change Manager.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListDocumentMetadataHistoryResponseSchema) },
        },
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
        description: 'InvalidDocumentVersion',
        content: { 'application/json': { schema: resolver(InvalidDocumentVersionSchema) } },
      },
      '483': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.ListDocumentMetadataHistory'),
    }),
  ),
  validator('json', ListDocumentMetadataHistoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
