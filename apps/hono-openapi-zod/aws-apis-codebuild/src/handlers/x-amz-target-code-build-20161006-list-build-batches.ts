import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  ListBuildBatchesOutputSchema,
  ListBuildBatchesInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006ListBuildBatchesHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListBuildBatches',
  describeRoute({
    operationId: 'ListBuildBatches',
    description: 'Retrieves the identifiers of your build batches in the current region.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListBuildBatchesOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('CodeBuild_20161006.ListBuildBatches'),
    }),
  ),
  validator('json', ListBuildBatchesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
