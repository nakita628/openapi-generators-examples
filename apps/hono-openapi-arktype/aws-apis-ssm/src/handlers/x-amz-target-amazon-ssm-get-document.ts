import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetDocument'",
    }),
  ),
  validator('json', GetDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
