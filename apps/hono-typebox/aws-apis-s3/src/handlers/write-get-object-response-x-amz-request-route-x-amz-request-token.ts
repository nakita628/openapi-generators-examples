import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const writeGetObjectResponseXAmzRequestRouteXAmzRequestTokenHandler = new Hono().post(
  '/WriteGetObjectResponse#x-amz-request-route&x-amz-request-token',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-request-route': Type.String(),
      'x-amz-request-token': Type.String(),
      'x-amz-fwd-status': Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'x-amz-fwd-error-code': Type.Optional(Type.String()),
      'x-amz-fwd-error-message': Type.Optional(Type.String()),
      'x-amz-fwd-header-accept-ranges': Type.Optional(Type.String()),
      'x-amz-fwd-header-cache-control': Type.Optional(Type.String()),
      'x-amz-fwd-header-content-disposition': Type.Optional(Type.String()),
      'x-amz-fwd-header-content-encoding': Type.Optional(Type.String()),
      'x-amz-fwd-header-content-language': Type.Optional(Type.String()),
      'content-length': Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'x-amz-fwd-header-content-range': Type.Optional(Type.String()),
      'x-amz-fwd-header-content-type': Type.Optional(Type.String()),
      'x-amz-fwd-header-x-amz-checksum-crc32': Type.Optional(Type.String()),
      'x-amz-fwd-header-x-amz-checksum-crc32c': Type.Optional(Type.String()),
      'x-amz-fwd-header-x-amz-checksum-sha1': Type.Optional(Type.String()),
      'x-amz-fwd-header-x-amz-checksum-sha256': Type.Optional(Type.String()),
      'x-amz-fwd-header-x-amz-delete-marker': Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      'x-amz-fwd-header-etag': Type.Optional(Type.String()),
      'x-amz-fwd-header-expires': Type.Optional(Type.String({ format: 'date-time' })),
      'x-amz-fwd-header-x-amz-expiration': Type.Optional(Type.String()),
      'x-amz-fwd-header-last-modified': Type.Optional(Type.String({ format: 'date-time' })),
      'x-amz-fwd-header-x-amz-missing-meta': Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'x-amz-fwd-header-x-amz-object-lock-mode': Type.Optional(
        Type.Union([Type.Literal('GOVERNANCE'), Type.Literal('COMPLIANCE')]),
      ),
      'x-amz-fwd-header-x-amz-object-lock-legal-hold': Type.Optional(
        Type.Union([Type.Literal('ON'), Type.Literal('OFF')]),
      ),
      'x-amz-fwd-header-x-amz-object-lock-retain-until-date': Type.Optional(
        Type.String({ format: 'date-time' }),
      ),
      'x-amz-fwd-header-x-amz-mp-parts-count': Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'x-amz-fwd-header-x-amz-replication-status': Type.Optional(
        Type.Union([
          Type.Literal('COMPLETE'),
          Type.Literal('PENDING'),
          Type.Literal('FAILED'),
          Type.Literal('REPLICA'),
        ]),
      ),
      'x-amz-fwd-header-x-amz-request-charged': Type.Optional(
        Type.Literal('requester', {
          description:
            'If present, indicates that the requester was successfully charged for the request.',
        }),
      ),
      'x-amz-fwd-header-x-amz-restore': Type.Optional(Type.String()),
      'x-amz-fwd-header-x-amz-server-side-encryption': Type.Optional(
        Type.Union([Type.Literal('AES256'), Type.Literal('aws:kms'), Type.Literal('aws:kms:dsse')]),
      ),
      'x-amz-fwd-header-x-amz-server-side-encryption-customer-algorithm': Type.Optional(
        Type.String(),
      ),
      'x-amz-fwd-header-x-amz-server-side-encryption-aws-kms-key-id': Type.Optional(Type.String()),
      'x-amz-fwd-header-x-amz-server-side-encryption-customer-key-md5': Type.Optional(
        Type.String(),
      ),
      'x-amz-fwd-header-x-amz-storage-class': Type.Optional(
        Type.Union([
          Type.Literal('STANDARD'),
          Type.Literal('REDUCED_REDUNDANCY'),
          Type.Literal('STANDARD_IA'),
          Type.Literal('ONEZONE_IA'),
          Type.Literal('INTELLIGENT_TIERING'),
          Type.Literal('GLACIER'),
          Type.Literal('DEEP_ARCHIVE'),
          Type.Literal('OUTPOSTS'),
          Type.Literal('GLACIER_IR'),
          Type.Literal('SNOW'),
        ]),
      ),
      'x-amz-fwd-header-x-amz-tagging-count': Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'x-amz-fwd-header-x-amz-version-id': Type.Optional(Type.String()),
      'x-amz-fwd-header-x-amz-server-side-encryption-bucket-key-enabled': Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
