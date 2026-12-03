import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  ConflictExceptionSchema,
  UpdateTrialComponentResponseSchema,
  UpdateTrialComponentRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateTrialComponentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateTrialComponent',
  describeRoute({
    operationId: 'UpdateTrialComponent',
    description: 'Updates one or more properties of a trial component.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateTrialComponentResponseSchema) } },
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
      'x-amz-target': v.literal('SageMaker.UpdateTrialComponent'),
    }),
  ),
  validator('json', UpdateTrialComponentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
