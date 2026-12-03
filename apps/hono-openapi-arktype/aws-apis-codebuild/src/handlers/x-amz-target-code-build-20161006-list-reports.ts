import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ListReportsOutputSchema,
  ListReportsInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006ListReportsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListReports',
  describeRoute({
    operationId: 'ListReports',
    description:
      ' Returns a list of ARNs for the reports in the current Amazon Web Services account. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListReportsOutputSchema) } },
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
      'x-amz-target': "'CodeBuild_20161006.ListReports'",
    }),
  ),
  validator('json', ListReportsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
