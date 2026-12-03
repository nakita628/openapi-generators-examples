import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(Schema.toStandardSchemaV1(OperationSchema)),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'operation-id': Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
