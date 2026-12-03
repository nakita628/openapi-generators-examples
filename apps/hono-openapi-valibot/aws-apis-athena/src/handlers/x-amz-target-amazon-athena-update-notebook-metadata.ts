import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonAthena.UpdateNotebookMetadata'),
    }),
  ),
  validator('json', UpdateNotebookMetadataInputSchema),
  (c) => { throw new Error('Not implemented') },
)
