import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const globalSettingsHandler = new Hono().patch(
  '/global-settings',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.partial(
      v.object({
        OrganizationSharingStatus: v.pipe(
          v.picklist(['ENABLED', 'DISABLED']),
          v.description('The status of organization sharing settings.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
