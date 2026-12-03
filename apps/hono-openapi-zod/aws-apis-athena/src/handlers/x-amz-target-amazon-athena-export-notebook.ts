import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonAthena.ExportNotebook'),
    }),
  ),
  validator('json', ExportNotebookInputSchema),
  (c) => { throw new Error('Not implemented') },
)
