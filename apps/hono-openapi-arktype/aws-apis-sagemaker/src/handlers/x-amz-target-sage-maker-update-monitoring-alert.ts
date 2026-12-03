import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.UpdateMonitoringAlert'",
    }),
  ),
  validator('json', UpdateMonitoringAlertRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
