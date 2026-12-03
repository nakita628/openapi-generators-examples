import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  BatchGetReportsOutputSchema,
  BatchGetReportsInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006BatchGetReportsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.BatchGetReports',
  describeRoute({
    operationId: 'BatchGetReports',
    description: ' Returns an array of reports. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchGetReportsOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
      'x-amz-target': z.literal('CodeBuild_20161006.BatchGetReports'),
    }),
  ),
  validator('json', BatchGetReportsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
