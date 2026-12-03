import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  UpdateNotebookMetadataOutputSchema,
  UpdateNotebookMetadataInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaUpdateNotebookMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata',
  describeRoute({
    operationId: 'UpdateNotebookMetadata',
    description: 'Updates the metadata for a notebook.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateNotebookMetadataOutputSchema) } },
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
      'x-amz-target': "'AmazonAthena.UpdateNotebookMetadata'",
    }),
  ),
  validator('json', UpdateNotebookMetadataInputSchema),
  (c) => { throw new Error('Not implemented') },
)
