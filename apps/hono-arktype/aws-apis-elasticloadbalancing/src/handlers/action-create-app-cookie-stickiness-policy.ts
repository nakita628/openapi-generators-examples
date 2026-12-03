import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionCreateAppCookieStickinessPolicyHandler = new Hono()
  .get(
    '/#Action=CreateAppCookieStickinessPolicy',
    sValidator(
      'query',
      type({
        LoadBalancerName: 'string',
        PolicyName: 'string',
        CookieName: 'string',
        Action: "'CreateAppCookieStickinessPolicy'",
        Version: "'2012-06-01'",
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateAppCookieStickinessPolicy',
    sValidator(
      'query',
      type({ Action: "'CreateAppCookieStickinessPolicy'", Version: "'2012-06-01'" }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
