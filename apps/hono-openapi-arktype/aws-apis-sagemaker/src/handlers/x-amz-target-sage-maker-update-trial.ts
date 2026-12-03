import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.UpdateTrial'",
    }),
  ),
  validator('json', UpdateTrialRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
