import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const globalSettingsHandler = new Hono().patch(
  '/global-settings',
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
    }),
  ),
  sValidator(
    'json',
    type({
      'OrganizationSharingStatus?': type("'ENABLED' | 'DISABLED'").describe(
        'The status of organization sharing settings.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
