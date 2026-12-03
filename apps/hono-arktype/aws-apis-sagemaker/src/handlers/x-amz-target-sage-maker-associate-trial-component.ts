import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssociateTrialComponentRequestSchema } from '../components'

export const xAmzTargetSageMakerAssociateTrialComponentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.AssociateTrialComponent',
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
      'x-amz-target': "'SageMaker.AssociateTrialComponent'",
    }),
  ),
  sValidator('json', AssociateTrialComponentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
