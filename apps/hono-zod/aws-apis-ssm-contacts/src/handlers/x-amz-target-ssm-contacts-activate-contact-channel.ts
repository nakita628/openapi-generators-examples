import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ActivateContactChannelRequestSchema } from '../components'

export const xAmzTargetSsmContactsActivateContactChannelHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ActivateContactChannel',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SSMContacts.ActivateContactChannel'),
    }),
  ),
  sValidator('json', ActivateContactChannelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
