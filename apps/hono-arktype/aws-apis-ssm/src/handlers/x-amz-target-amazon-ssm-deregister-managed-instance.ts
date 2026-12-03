import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeregisterManagedInstanceRequestSchema } from '../components'

export const xAmzTargetAmazonSsmDeregisterManagedInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeregisterManagedInstance',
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
      'x-amz-target': "'AmazonSSM.DeregisterManagedInstance'",
    }),
  ),
  sValidator('json', DeregisterManagedInstanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
