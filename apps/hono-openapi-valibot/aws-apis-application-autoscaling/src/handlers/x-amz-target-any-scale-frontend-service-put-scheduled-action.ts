import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  ObjectNotFoundExceptionSchema,
  ConcurrentUpdateExceptionSchema,
  InternalServiceExceptionSchema,
  LimitExceededExceptionSchema,
  PutScheduledActionResponseSchema,
  PutScheduledActionRequestSchema,
} from '../components'

export const xAmzTargetAnyScaleFrontendServicePutScheduledActionHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction',
  describeRoute({
    operationId: 'PutScheduledAction',
    description:
      '<p>Creates or updates a scheduled action for an Application Auto Scaling scalable target. </p> <p>Each scalable target is identified by a service namespace, resource ID, and scalable dimension. A scheduled action applies to the scalable target identified by those three attributes. You cannot create a scheduled action until you have registered the resource as a scalable target.</p> <p>When you specify start and end times with a recurring schedule using a cron expression or rates, they form the boundaries for when the recurring action starts and stops.</p> <p>To update a scheduled action, specify the parameters that you want to change. If you don\'t specify start and end times, the old values are deleted.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-scheduled-scaling.html">Scheduled scaling</a> in the <i>Application Auto Scaling User Guide</i>.</p> <note> <p>If a scalable target is deregistered, the scalable target is no longer available to run scheduled actions. Any scheduled actions that were specified for the scalable target are deleted.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutScheduledActionResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'ObjectNotFoundException',
        content: { 'application/json': { schema: resolver(ObjectNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ConcurrentUpdateException',
        content: { 'application/json': { schema: resolver(ConcurrentUpdateExceptionSchema) } },
      },
      '484': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AnyScaleFrontendService.PutScheduledAction'),
    }),
  ),
  validator('json', PutScheduledActionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
