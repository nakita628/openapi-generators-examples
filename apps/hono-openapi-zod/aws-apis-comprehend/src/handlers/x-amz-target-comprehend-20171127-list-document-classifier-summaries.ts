import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  TooManyRequestsExceptionSchema,
  ListDocumentClassifierSummariesResponseSchema,
  ListDocumentClassifierSummariesRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127ListDocumentClassifierSummariesHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListDocumentClassifierSummaries',
  describeRoute({
    operationId: 'ListDocumentClassifierSummaries',
    description: 'Gets a list of summaries of the document classifiers that you have created',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListDocumentClassifierSummariesResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('Comprehend_20171127.ListDocumentClassifierSummaries'),
    }),
  ),
  validator('json', ListDocumentClassifierSummariesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
