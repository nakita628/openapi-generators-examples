import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ObjectNotFoundExceptionSchema,
  ConcurrentUpdateExceptionSchema,
  InternalServiceExceptionSchema,
  DeregisterScalableTargetResponseSchema,
  DeregisterScalableTargetRequestSchema,
} from '../components'

export const xAmzTargetAnyScaleFrontendServiceDeregisterScalableTargetHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget',
  describeRoute({
    operationId: 'DeregisterScalableTarget',
    description:
      '<p>Deregisters an Application Auto Scaling scalable target when you have finished using it. To see which resources have been registered, use <a href="https://docs.aws.amazon.com/autoscaling/application/APIReference/API_DescribeScalableTargets.html">DescribeScalableTargets</a>. </p> <note> <p>Deregistering a scalable target deletes the scaling policies and the scheduled actions that are associated with it.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeregisterScalableTargetResponseSchema) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ObjectNotFoundException',
        content: { 'application/json': { schema: resolver(ObjectNotFoundExceptionSchema) } },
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
      'x-amz-target': "'AnyScaleFrontendService.DeregisterScalableTarget'",
    }),
  ),
  validator('json', DeregisterScalableTargetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
