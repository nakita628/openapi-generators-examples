import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionSetSecurityTokenServicePreferencesHandler = new Hono()
  .get(
    '/#Action=SetSecurityTokenServicePreferences',
    sValidator(
      'query',
      v.object({
        GlobalEndpointTokenVersion: v.picklist(['v1Token', 'v2Token']),
        Action: v.literal('SetSecurityTokenServicePreferences'),
        Version: v.literal('2010-05-08'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=SetSecurityTokenServicePreferences',
    sValidator(
      'query',
      v.object({
        Action: v.literal('SetSecurityTokenServicePreferences'),
        Version: v.literal('2010-05-08'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
