import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DeleteArtifactResponseSchema,
  DeleteArtifactRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteArtifactHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteArtifact',
  describeRoute({
    operationId: 'DeleteArtifact',
    description:
      'Deletes an artifact. Either <code>ArtifactArn</code> or <code>Source</code> must be specified.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteArtifactResponseSchema) } },
      },
      '480': {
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
      'x-amz-target': "'SageMaker.DeleteArtifact'",
    }),
  ),
  validator('json', DeleteArtifactRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
