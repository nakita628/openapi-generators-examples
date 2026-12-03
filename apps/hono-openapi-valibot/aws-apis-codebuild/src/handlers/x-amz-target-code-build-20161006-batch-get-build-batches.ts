import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  BatchGetBuildBatchesOutputSchema,
  BatchGetBuildBatchesInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006BatchGetBuildBatchesHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.BatchGetBuildBatches',
  describeRoute({
    operationId: 'BatchGetBuildBatches',
    description: 'Retrieves information about one or more batch builds.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchGetBuildBatchesOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeBuild_20161006.BatchGetBuildBatches'),
    }),
  ),
  validator('json', BatchGetBuildBatchesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
