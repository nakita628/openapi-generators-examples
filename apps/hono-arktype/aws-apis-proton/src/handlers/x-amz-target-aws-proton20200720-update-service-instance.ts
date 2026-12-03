import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateServiceInstanceInputSchema } from '../components'

export const xAmzTargetAwsProton20200720UpdateServiceInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateServiceInstance',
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
      'x-amz-target': "'AwsProton20200720.UpdateServiceInstance'",
    }),
  ),
  sValidator('json', UpdateServiceInstanceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
