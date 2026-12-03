import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonAthena.ExportNotebook'",
    }),
  ),
  validator('json', ExportNotebookInputSchema),
  (c) => { throw new Error('Not implemented') },
)
