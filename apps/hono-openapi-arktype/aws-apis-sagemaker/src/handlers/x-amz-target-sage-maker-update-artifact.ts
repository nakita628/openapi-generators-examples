import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ConflictExceptionSchema,
  UpdateArtifactResponseSchema,
  UpdateArtifactRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateArtifactHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateArtifact',
  describeRoute({
    operationId: 'UpdateArtifact',
    description: 'Updates an artifact.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateArtifactResponseSchema) } },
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
      'x-amz-target': "'SageMaker.UpdateArtifact'",
    }),
  ),
  validator('json', UpdateArtifactRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
