import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  ResourceLimitExceededSchema,
  UpdateMonitoringAlertResponseSchema,
  UpdateMonitoringAlertRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateMonitoringAlertHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateMonitoringAlert',
  describeRoute({
    operationId: 'UpdateMonitoringAlert',
    description: 'Update the parameters of a model monitor alert.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateMonitoringAlertResponseSchema) } },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
      '481': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': v.literal('SageMaker.UpdateMonitoringAlert'),
    }),
  ),
  validator('json', UpdateMonitoringAlertRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
