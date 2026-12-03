import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ConcurrentUpdateExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeScalingActivitiesResponseSchema,
  DescribeScalingActivitiesRequestSchema,
} from '../components'

export const xAmzTargetAnyScaleFrontendServiceDescribeScalingActivitiesHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities',
  describeRoute({
    operationId: 'DescribeScalingActivities',
    description:
      '<p>Provides descriptive information about the scaling activities in the specified namespace from the previous six weeks.</p> <p>You can filter the results using <code>ResourceId</code> and <code>ScalableDimension</code>.</p> <p>For information about viewing scaling activities using the Amazon Web Services CLI, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-scaling-activities.html">Scaling activities for Application Auto Scaling</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeScalingActivitiesResponseSchema) },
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
      'x-amz-target': "'AnyScaleFrontendService.DescribeScalingActivities'",
    }),
  ),
  validator('json', DescribeScalingActivitiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
