import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateRotationOverrideRequestSchema } from '../components'

export const xAmzTargetSsmContactsCreateRotationOverrideHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.CreateRotationOverride',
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
      'x-amz-target': z.literal('SSMContacts.CreateRotationOverride'),
    }),
  ),
  sValidator('json', CreateRotationOverrideRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
