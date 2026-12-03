import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BulkCheckRequestSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/assetlinks:bulkCheck',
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
      }),
    ),
    sValidator('json', BulkCheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assetlinks:check',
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
        'relation?': 'string',
        'source.androidApp.certificate.sha256Fingerprint?': 'string',
        'source.androidApp.packageName?': 'string',
        'source.web.site?': 'string',
        'target.androidApp.certificate.sha256Fingerprint?': 'string',
        'target.androidApp.packageName?': 'string',
        'target.web.site?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/statements:list',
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
        'relation?': 'string',
        'source.androidApp.certificate.sha256Fingerprint?': 'string',
        'source.androidApp.packageName?': 'string',
        'source.web.site?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
