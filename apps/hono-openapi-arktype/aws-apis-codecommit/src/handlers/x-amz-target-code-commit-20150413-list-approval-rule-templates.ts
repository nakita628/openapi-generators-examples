import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidContinuationTokenExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  ListApprovalRuleTemplatesOutputSchema,
  ListApprovalRuleTemplatesInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413ListApprovalRuleTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates',
  describeRoute({
    operationId: 'ListApprovalRuleTemplates',
    description:
      'Lists all approval rule templates in the specified AWS Region in your AWS account. If an AWS Region is not specified, the AWS Region where you are signed in is used.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListApprovalRuleTemplatesOutputSchema) },
        },
      },
      '480': {
        description: 'InvalidMaxResultsException',
        content: { 'application/json': { schema: resolver(InvalidMaxResultsExceptionSchema) } },
      },
      '481': {
        description: 'InvalidContinuationTokenException',
        content: {
          'application/json': { schema: resolver(InvalidContinuationTokenExceptionSchema) },
        },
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
      'x-amz-target': "'CodeCommit_20150413.ListApprovalRuleTemplates'",
    }),
  ),
  validator('json', ListApprovalRuleTemplatesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
