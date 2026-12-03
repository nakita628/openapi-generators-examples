import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeactivateContactChannelRequestSchema } from '../components'

export const xAmzTargetSsmContactsDeactivateContactChannelHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.DeactivateContactChannel',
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
      'x-amz-target': "'SSMContacts.DeactivateContactChannel'",
    }),
  ),
  sValidator('json', DeactivateContactChannelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
