import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  DescribeDocumentResultSchema,
  DescribeDocumentRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeDocument',
  describeRoute({
    operationId: 'DescribeDocument',
    description:
      'Describes the specified Amazon Web Services Systems Manager document (SSM document).',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeDocumentResultSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.DescribeDocument'),
    }),
  ),
  validator('json', DescribeDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
