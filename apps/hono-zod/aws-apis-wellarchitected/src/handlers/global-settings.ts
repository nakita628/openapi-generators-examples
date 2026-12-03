import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const globalSettingsHandler = new Hono().patch(
  '/global-settings',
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
      OrganizationSharingStatus: z
        .enum(['ENABLED', 'DISABLED'])
        .meta({ description: 'The status of organization sharing settings.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
