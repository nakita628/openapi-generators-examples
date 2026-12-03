import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  BatchGetReportGroupsOutputSchema,
  BatchGetReportGroupsInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006BatchGetReportGroupsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.BatchGetReportGroups',
  describeRoute({
    operationId: 'BatchGetReportGroups',
    description: ' Returns an array of report groups. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchGetReportGroupsOutputSchema) } },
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
      'x-amz-target': "'CodeBuild_20161006.BatchGetReportGroups'",
    }),
  ),
  validator('json', BatchGetReportGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
