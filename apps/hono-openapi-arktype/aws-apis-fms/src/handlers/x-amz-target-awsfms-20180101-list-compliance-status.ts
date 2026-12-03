import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  ListComplianceStatusResponseSchema,
  ListComplianceStatusRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101ListComplianceStatusHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus',
  describeRoute({
    operationId: 'ListComplianceStatus',
    description:
      'Returns an array of <code>PolicyComplianceStatus</code> objects. Use <code>PolicyComplianceStatus</code> to get a summary of which member accounts are protected by the specified policy. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListComplianceStatusResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AWSFMS_20180101.ListComplianceStatus'",
    }),
  ),
  validator('json', ListComplianceStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
