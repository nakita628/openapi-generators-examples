import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  ConflictExceptionSchema,
  UpdateTrialResponseSchema,
  UpdateTrialRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateTrialHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateTrial',
  describeRoute({
    operationId: 'UpdateTrial',
    description: 'Updates the display name of a trial.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateTrialResponseSchema) } },
      },
      '480': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
      'x-amz-target': v.literal('SageMaker.UpdateTrial'),
    }),
  ),
  validator('json', UpdateTrialRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
