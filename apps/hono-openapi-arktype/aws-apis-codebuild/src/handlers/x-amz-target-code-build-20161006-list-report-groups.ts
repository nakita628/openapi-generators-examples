import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ListReportGroupsOutputSchema,
  ListReportGroupsInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006ListReportGroupsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListReportGroups',
  describeRoute({
    operationId: 'ListReportGroups',
    description:
      ' Gets a list ARNs for the report groups in the current Amazon Web Services account. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListReportGroupsOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'CodeBuild_20161006.ListReportGroups'",
    }),
  ),
  validator('json', ListReportGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
