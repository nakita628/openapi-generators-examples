import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const issuesHandler = new Hono().get(
  '/issues/:project-id/:alert-key',
  describeRoute({
    description:
      'Fetch the alert information for an issue in [SARIF](https://lgtm.com/help/lgtm/sarif-results-file) format.\n',
    operationId: 'getIssue',
    responses: {
      '200': {
        content: {
          'application/sarif+json': {
            examples: {},
            schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
          },
        },
        description: 'Success. Requested data returned.',
      },
    },
    security: [{ 'access-token': [] }],
    summary: 'Get detailed alert information for an issue',
    tags: ['Issues'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'project-id': Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        'alert-key': Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
