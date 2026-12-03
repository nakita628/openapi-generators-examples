import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateContactChannelRequestSchema } from '../components'

export const xAmzTargetSsmContactsUpdateContactChannelHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.UpdateContactChannel',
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
      'x-amz-target': "'SSMContacts.UpdateContactChannel'",
    }),
  ),
  sValidator('json', UpdateContactChannelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
