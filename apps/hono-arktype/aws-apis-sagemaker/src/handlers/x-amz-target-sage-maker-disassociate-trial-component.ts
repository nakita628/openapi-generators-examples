import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisassociateTrialComponentRequestSchema } from '../components'

export const xAmzTargetSageMakerDisassociateTrialComponentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DisassociateTrialComponent',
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
      'x-amz-target': "'SageMaker.DisassociateTrialComponent'",
    }),
  ),
  sValidator('json', DisassociateTrialComponentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
