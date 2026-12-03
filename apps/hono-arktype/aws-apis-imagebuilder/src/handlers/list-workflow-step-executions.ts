import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listWorkflowStepExecutionsHandler = new Hono().post(
  '/ListWorkflowStepExecutions',
  sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      workflowExecutionId: type('string')
        .and(/^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
        .describe(
          'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
