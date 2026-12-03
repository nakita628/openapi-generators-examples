import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  DeleteNotebookOutputSchema,
  DeleteNotebookInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaDeleteNotebookHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.DeleteNotebook',
  describeRoute({
    operationId: 'DeleteNotebook',
    description: 'Deletes the specified notebook.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteNotebookOutputSchema) } },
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
      'x-amz-target': z.literal('AmazonAthena.DeleteNotebook'),
    }),
  ),
  validator('json', DeleteNotebookInputSchema),
  (c) => { throw new Error('Not implemented') },
)
