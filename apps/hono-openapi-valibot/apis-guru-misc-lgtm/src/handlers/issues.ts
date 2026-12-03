import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const issuesHandler = new Hono().get(
  '/issues/:project-id/:alert-key',
  describeRoute({
    description:
      'Fetch the alert information for an issue in [SARIF](https://lgtm.com/help/lgtm/sarif-results-file) format.\n',
    operationId: 'getIssue',
    responses: {
      '200': {
        content: { 'application/sarif+json': { examples: {}, schema: resolver(v.object({})) } },
        description: 'Success. Requested data returned.',
      },
    },
    security: [{ 'access-token': [] }],
    summary: 'Get detailed alert information for an issue',
    tags: ['Issues'],
  }),
  validator(
    'param',
    v.object({
      'project-id': v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      'alert-key': v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
