import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ConcurrentUpdateExceptionSchema,
  InternalServiceExceptionSchema,
  DescribeScalableTargetsResponseSchema,
  DescribeScalableTargetsRequestSchema,
  InvalidNextTokenExceptionSchema,
} from '../components'

export const xAmzTargetAnyScaleFrontendServiceDescribeScalableTargetsHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets',
  describeRoute({
    operationId: 'DescribeScalableTargets',
    description:
      '<p>Gets information about the scalable targets in the specified namespace.</p> <p>You can filter the results using <code>ResourceIds</code> and <code>ScalableDimension</code>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeScalableTargetsResponseSchema) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '482': {
        description: 'ConcurrentUpdateException',
        content: { 'application/json': { schema: resolver(ConcurrentUpdateExceptionSchema) } },
      },
      '483': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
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
      'x-amz-target': "'AnyScaleFrontendService.DescribeScalableTargets'",
    }),
  ),
  validator('json', DescribeScalableTargetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
