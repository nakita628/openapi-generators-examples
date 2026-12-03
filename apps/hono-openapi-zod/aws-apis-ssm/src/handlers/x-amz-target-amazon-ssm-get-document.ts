import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  GetDocumentResultSchema,
  GetDocumentRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetDocument',
  describeRoute({
    operationId: 'GetDocument',
    description:
      'Gets the contents of the specified Amazon Web Services Systems Manager document (SSM document).',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDocumentResultSchema) } },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.GetDocument'),
    }),
  ),
  validator('json', GetDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
