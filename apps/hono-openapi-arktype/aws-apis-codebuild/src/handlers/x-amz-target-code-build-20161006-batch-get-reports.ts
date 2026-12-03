import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.BatchGetReports'",
    }),
  ),
  validator('json', BatchGetReportsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
