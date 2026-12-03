import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const issuesHandler = new Hono().get(
  '/issues/:project-id/:alert-key',
  describeRoute({
    description:
      'Fetch the alert information for an issue in [SARIF](https://lgtm.com/help/lgtm/sarif-results-file) format.\n',
    operationId: 'getIssue',
    responses: {
      '200': {
        content: { 'application/sarif+json': { examples: {}, schema: resolver(z.object({})) } },
        description: 'Success. Requested data returned.',
      },
    },
    security: [{ 'access-token': [] }],
    summary: 'Get detailed alert information for an issue',
    tags: ['Issues'],
  }),
  validator(
    'param',
    z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()), 'alert-key': z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
