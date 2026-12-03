import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono().get(
  '/v1/webfonts',
  sValidator(
    'query',
    type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'capability?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'CAPABILITY_UNSPECIFIED' | 'WOFF2' | 'VF'").array(),
      ),
      'family?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': "'SORT_UNDEFINED' | 'ALPHA' | 'DATE' | 'POPULARITY' | 'STYLE' | 'TRENDING'",
      'subset?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
