import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OperationSchema } from '../components'

export const operationsHandler = new Hono().get(
  '/operations/:operation-id',
  describeRoute({
    description:
      'Track progress of a long-running operation using the operations identifier returned when you  created the operation. For example, by triggering the analysis of a commit, or the code review of a patch. For both LGTM.com and LGTM Enterprise, you must include an access token with the `operations:read` scope.\n',
    operationId: 'getOperation',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              analysisOperationExample: { $ref: '#/components/examples/analysisOperationExample' },
            },
            schema: resolver(OperationSchema),
          },
        },
        description: 'Success. Requested data returned.',
      },
    },
    security: [{ 'access-token': [] }],
    summary: 'Get operation status',
    tags: ['Operations'],
  }),
  validator(
    'param',
    type({
      'operation-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
