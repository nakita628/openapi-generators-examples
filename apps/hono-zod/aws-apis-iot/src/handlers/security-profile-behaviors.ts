import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BehaviorSchema } from '../components'

export const securityProfileBehaviorsHandler = new Hono().post(
  '/security-profile-behaviors/validate',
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
    }),
  ),
  sValidator(
    'json',
    z.object({
      behaviors: z
        .array(BehaviorSchema)
        .max(100)
        .meta({
          description:
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
