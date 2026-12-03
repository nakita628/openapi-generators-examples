import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  ExportNotebookOutputSchema,
  ExportNotebookInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaExportNotebookHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ExportNotebook',
  describeRoute({
    operationId: 'ExportNotebook',
    description: 'Exports the specified notebook and its metadata.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ExportNotebookOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '482': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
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
      'x-amz-target': v.literal('AmazonAthena.ExportNotebook'),
    }),
  ),
  validator('json', ExportNotebookInputSchema),
  (c) => { throw new Error('Not implemented') },
)
