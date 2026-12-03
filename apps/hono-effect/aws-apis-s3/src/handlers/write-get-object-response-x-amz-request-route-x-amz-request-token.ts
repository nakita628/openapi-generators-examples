import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const writeGetObjectResponseXAmzRequestRouteXAmzRequestTokenHandler = new Hono().post(
  '/WriteGetObjectResponse#x-amz-request-route&x-amz-request-token',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-request-route': Schema.String,
        'x-amz-request-token': Schema.String,
        'x-amz-fwd-status': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'x-amz-fwd-error-code': Schema.optionalKey(Schema.String),
        'x-amz-fwd-error-message': Schema.optionalKey(Schema.String),
        'x-amz-fwd-header-accept-ranges': Schema.optionalKey(Schema.String),
        'x-amz-fwd-header-cache-control': Schema.optionalKey(Schema.String),
        'x-amz-fwd-header-content-disposition': Schema.optionalKey(Schema.String),
        'x-amz-fwd-header-content-encoding': Schema.optionalKey(Schema.String),
        'x-amz-fwd-header-content-language': Schema.optionalKey(Schema.String),
        'content-length': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'x-amz-fwd-header-content-range': Schema.optionalKey(Schema.String),
        'x-amz-fwd-header-content-type': Schema.optionalKey(Schema.String),
        'x-amz-fwd-header-x-amz-checksum-crc32': Schema.optionalKey(Schema.String),
        'x-amz-fwd-header-x-amz-checksum-crc32c': Schema.optionalKey(Schema.String),
        'x-amz-fwd-header-x-amz-checksum-sha1': Schema.optionalKey(Schema.String),
        'x-amz-fwd-header-x-amz-checksum-sha256': Schema.optionalKey(Schema.String),
        'x-amz-fwd-header-x-amz-delete-marker': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        'x-amz-fwd-header-etag': Schema.optionalKey(Schema.String),
        'x-amz-fwd-header-expires': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'x-amz-fwd-header-x-amz-expiration': Schema.optionalKey(Schema.String),
        'x-amz-fwd-header-last-modified': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'x-amz-fwd-header-x-amz-missing-meta': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'x-amz-fwd-header-x-amz-object-lock-mode': Schema.optionalKey(
          Schema.Literals(['GOVERNANCE', 'COMPLIANCE']),
        ),
        'x-amz-fwd-header-x-amz-object-lock-legal-hold': Schema.optionalKey(
          Schema.Literals(['ON', 'OFF']),
        ),
        'x-amz-fwd-header-x-amz-object-lock-retain-until-date': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'x-amz-fwd-header-x-amz-mp-parts-count': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'x-amz-fwd-header-x-amz-replication-status': Schema.optionalKey(
          Schema.Literals(['COMPLETE', 'PENDING', 'FAILED', 'REPLICA']),
        ),
        'x-amz-fwd-header-x-amz-request-charged': Schema.optionalKey(
          Schema.Literal('requester').annotate({
            description:
              'If present, indicates that the requester was successfully charged for the request.',
          }),
        ),
        'x-amz-fwd-header-x-amz-restore': Schema.optionalKey(Schema.String),
        'x-amz-fwd-header-x-amz-server-side-encryption': Schema.optionalKey(
          Schema.Literals(['AES256', 'aws:kms', 'aws:kms:dsse']),
        ),
        'x-amz-fwd-header-x-amz-server-side-encryption-customer-algorithm': Schema.optionalKey(
          Schema.String,
        ),
        'x-amz-fwd-header-x-amz-server-side-encryption-aws-kms-key-id': Schema.optionalKey(
          Schema.String,
        ),
        'x-amz-fwd-header-x-amz-server-side-encryption-customer-key-md5': Schema.optionalKey(
          Schema.String,
        ),
        'x-amz-fwd-header-x-amz-storage-class': Schema.optionalKey(
          Schema.Literals([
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
        'x-amz-fwd-header-x-amz-tagging-count': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'x-amz-fwd-header-x-amz-version-id': Schema.optionalKey(Schema.String),
        'x-amz-fwd-header-x-amz-server-side-encryption-bucket-key-enabled': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
