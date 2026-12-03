import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssociateHostedConnectionRequestSchema } from '../components'

export const xAmzTargetOvertureServiceAssociateHostedConnectionHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AssociateHostedConnection',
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
      'x-amz-target': "'OvertureService.AssociateHostedConnection'",
    }),
  ),
  sValidator('json', AssociateHostedConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
