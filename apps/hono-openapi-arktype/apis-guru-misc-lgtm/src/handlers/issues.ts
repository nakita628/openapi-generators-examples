import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const issuesHandler = new Hono().get(
  '/issues/:project-id/:alert-key',
  describeRoute({
    description:
      'Fetch the alert information for an issue in [SARIF](https://lgtm.com/help/lgtm/sarif-results-file) format.\n',
    operationId: 'getIssue',
    responses: {
      '200': {
        content: { 'application/sarif+json': { examples: {}, schema: resolver(type({})) } },
        description: 'Success. Requested data returned.',
      },
    },
    security: [{ 'access-token': [] }],
    summary: 'Get detailed alert information for an issue',
    tags: ['Issues'],
  }),
  validator(
    'param',
    type({
      'project-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'alert-key': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
