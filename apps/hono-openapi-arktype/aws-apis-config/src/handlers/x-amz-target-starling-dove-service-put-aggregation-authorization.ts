import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterValueExceptionSchema,
  PutAggregationAuthorizationResponseSchema,
  PutAggregationAuthorizationRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServicePutAggregationAuthorizationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization',
  describeRoute({
    operationId: 'PutAggregationAuthorization',
    description:
      '<p>Authorizes the aggregator account and region to collect data from the source account and region. </p> <note> <p> <code>PutAggregationAuthorization</code> is an idempotent API. Subsequent requests won’t create a duplicate resource if one was already created. If a following request has different <code>tags</code> values, Config will ignore these differences and treat it as an idempotent request of the previous. In this case, <code>tags</code> will not be updated, even if they are different.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(PutAggregationAuthorizationResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'StarlingDoveService.PutAggregationAuthorization'",
    }),
  ),
  validator('json', PutAggregationAuthorizationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
