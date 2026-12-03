import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  GetNotebookMetadataOutputSchema,
  GetNotebookMetadataInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaGetNotebookMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetNotebookMetadata',
  describeRoute({
    operationId: 'GetNotebookMetadata',
    description: 'Retrieves notebook metadata for the specified notebook ID.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetNotebookMetadataOutputSchema) } },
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
      'x-amz-target': "'AmazonAthena.GetNotebookMetadata'",
    }),
  ),
  validator('json', GetNotebookMetadataInputSchema),
  (c) => { throw new Error('Not implemented') },
)
