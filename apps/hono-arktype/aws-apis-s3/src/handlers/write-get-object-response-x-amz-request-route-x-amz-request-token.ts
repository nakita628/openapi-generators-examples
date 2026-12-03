import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const writeGetObjectResponseXAmzRequestRouteXAmzRequestTokenHandler = new Hono().post(
  '/WriteGetObjectResponse#x-amz-request-route&x-amz-request-token',
  sValidator(
    'header',
    type({
      'x-amz-security-token?': 'string',
      'x-amz-request-route': 'string',
      'x-amz-request-token': 'string',
      'x-amz-fwd-status?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-amz-fwd-error-code?': 'string',
      'x-amz-fwd-error-message?': 'string',
      'x-amz-fwd-header-accept-ranges?': 'string',
      'x-amz-fwd-header-cache-control?': 'string',
      'x-amz-fwd-header-content-disposition?': 'string',
      'x-amz-fwd-header-content-encoding?': 'string',
      'x-amz-fwd-header-content-language?': 'string',
      'content-length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-amz-fwd-header-content-range?': 'string',
      'x-amz-fwd-header-content-type?': 'string',
      'x-amz-fwd-header-x-amz-checksum-crc32?': 'string',
      'x-amz-fwd-header-x-amz-checksum-crc32c?': 'string',
      'x-amz-fwd-header-x-amz-checksum-sha1?': 'string',
      'x-amz-fwd-header-x-amz-checksum-sha256?': 'string',
      'x-amz-fwd-header-x-amz-delete-marker?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'x-amz-fwd-header-etag?': 'string',
      'x-amz-fwd-header-expires?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'x-amz-fwd-header-x-amz-expiration?': 'string',
      'x-amz-fwd-header-last-modified?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'x-amz-fwd-header-x-amz-missing-meta?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-amz-fwd-header-x-amz-object-lock-mode?': "'GOVERNANCE' | 'COMPLIANCE'",
      'x-amz-fwd-header-x-amz-object-lock-legal-hold?': "'ON' | 'OFF'",
      'x-amz-fwd-header-x-amz-object-lock-retain-until-date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'x-amz-fwd-header-x-amz-mp-parts-count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-amz-fwd-header-x-amz-replication-status?': "'COMPLETE' | 'PENDING' | 'FAILED' | 'REPLICA'",
      'x-amz-fwd-header-x-amz-request-charged?': type("'requester'").describe(
        'If present, indicates that the requester was successfully charged for the request.',
      ),
      'x-amz-fwd-header-x-amz-restore?': 'string',
      'x-amz-fwd-header-x-amz-server-side-encryption?': "'AES256' | 'aws:kms' | 'aws:kms:dsse'",
      'x-amz-fwd-header-x-amz-server-side-encryption-customer-algorithm?': 'string',
      'x-amz-fwd-header-x-amz-server-side-encryption-aws-kms-key-id?': 'string',
      'x-amz-fwd-header-x-amz-server-side-encryption-customer-key-md5?': 'string',
      'x-amz-fwd-header-x-amz-storage-class?':
        "'STANDARD' | 'REDUCED_REDUNDANCY' | 'STANDARD_IA' | 'ONEZONE_IA' | 'INTELLIGENT_TIERING' | 'GLACIER' | 'DEEP_ARCHIVE' | 'OUTPOSTS' | 'GLACIER_IR' | 'SNOW'",
      'x-amz-fwd-header-x-amz-tagging-count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-amz-fwd-header-x-amz-version-id?': 'string',
      'x-amz-fwd-header-x-amz-server-side-encryption-bucket-key-enabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
