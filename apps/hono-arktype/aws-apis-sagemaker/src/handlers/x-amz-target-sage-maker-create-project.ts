import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateProjectInputSchema } from '../components'

export const xAmzTargetSageMakerCreateProjectHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateProject',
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
      'x-amz-target': "'SageMaker.CreateProject'",
    }),
  ),
  sValidator('json', CreateProjectInputSchema),
  (c) => { throw new Error('Not implemented') },
)
