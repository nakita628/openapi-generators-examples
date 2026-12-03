import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const writeGetObjectResponseXAmzRequestRouteXAmzRequestTokenHandler = new Hono().post(
  '/WriteGetObjectResponse#x-amz-request-route&x-amz-request-token',
  sValidator(
    'header',
    v.object({
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-request-route': v.string(),
      'x-amz-request-token': v.string(),
      'x-amz-fwd-status': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'x-amz-fwd-error-code': v.optional(v.string()),
      'x-amz-fwd-error-message': v.optional(v.string()),
      'x-amz-fwd-header-accept-ranges': v.optional(v.string()),
      'x-amz-fwd-header-cache-control': v.optional(v.string()),
      'x-amz-fwd-header-content-disposition': v.optional(v.string()),
      'x-amz-fwd-header-content-encoding': v.optional(v.string()),
      'x-amz-fwd-header-content-language': v.optional(v.string()),
      'content-length': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'x-amz-fwd-header-content-range': v.optional(v.string()),
      'x-amz-fwd-header-content-type': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-checksum-crc32': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-checksum-crc32c': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-checksum-sha1': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-checksum-sha256': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-delete-marker': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'x-amz-fwd-header-etag': v.optional(v.string()),
      'x-amz-fwd-header-expires': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'x-amz-fwd-header-x-amz-expiration': v.optional(v.string()),
      'x-amz-fwd-header-last-modified': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'x-amz-fwd-header-x-amz-missing-meta': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'x-amz-fwd-header-x-amz-object-lock-mode': v.optional(
        v.picklist(['GOVERNANCE', 'COMPLIANCE']),
      ),
      'x-amz-fwd-header-x-amz-object-lock-legal-hold': v.optional(v.picklist(['ON', 'OFF'])),
      'x-amz-fwd-header-x-amz-object-lock-retain-until-date': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'x-amz-fwd-header-x-amz-mp-parts-count': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'x-amz-fwd-header-x-amz-replication-status': v.optional(
        v.picklist(['COMPLETE', 'PENDING', 'FAILED', 'REPLICA']),
      ),
      'x-amz-fwd-header-x-amz-request-charged': v.optional(
        v.pipe(
          v.literal('requester'),
          v.description(
            'If present, indicates that the requester was successfully charged for the request.',
          ),
        ),
      ),
      'x-amz-fwd-header-x-amz-restore': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-server-side-encryption': v.optional(
        v.picklist(['AES256', 'aws:kms', 'aws:kms:dsse']),
      ),
      'x-amz-fwd-header-x-amz-server-side-encryption-customer-algorithm': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-server-side-encryption-aws-kms-key-id': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-server-side-encryption-customer-key-md5': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-storage-class': v.optional(
        v.picklist([
          'STANDARD',
          'REDUCED_REDUNDANCY',
          'STANDARD_IA',
          'ONEZONE_IA',
          'INTELLIGENT_TIERING',
          'GLACIER',
          'DEEP_ARCHIVE',
          'OUTPOSTS',
          'GLACIER_IR',
          'SNOW',
        ]),
      ),
      'x-amz-fwd-header-x-amz-tagging-count': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'x-amz-fwd-header-x-amz-version-id': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-server-side-encryption-bucket-key-enabled': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
