import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteArtifactRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteArtifactHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteArtifact',
  sValidator(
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
  sValidator('json', DeleteArtifactRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
