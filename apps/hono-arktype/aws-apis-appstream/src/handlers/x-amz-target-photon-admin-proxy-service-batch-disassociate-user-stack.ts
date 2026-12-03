import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BatchDisassociateUserStackRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack',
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
      'x-amz-target': "'PhotonAdminProxyService.BatchDisassociateUserStack'",
    }),
  ),
  sValidator('json', BatchDisassociateUserStackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
