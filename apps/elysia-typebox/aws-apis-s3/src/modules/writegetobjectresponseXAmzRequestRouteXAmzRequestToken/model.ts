import { t, type UnwrapSchema } from 'elysia'

export const WritegetobjectresponseXAmzRequestRouteXAmzRequestTokenModel = {
  WriteGetObjectResponseHeaders: t.Object({
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-request-route': t.String(),
    'x-amz-request-token': t.String(),
    'x-amz-fwd-status': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-amz-fwd-error-code': t.Optional(t.String()),
    'x-amz-fwd-error-message': t.Optional(t.String()),
    'x-amz-fwd-header-accept-ranges': t.Optional(t.String()),
    'x-amz-fwd-header-cache-control': t.Optional(t.String()),
    'x-amz-fwd-header-content-disposition': t.Optional(t.String()),
    'x-amz-fwd-header-content-encoding': t.Optional(t.String()),
    'x-amz-fwd-header-content-language': t.Optional(t.String()),
    'content-length': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-amz-fwd-header-content-range': t.Optional(t.String()),
    'x-amz-fwd-header-content-type': t.Optional(t.String()),
    'x-amz-fwd-header-x-amz-checksum-crc32': t.Optional(t.String()),
    'x-amz-fwd-header-x-amz-checksum-crc32c': t.Optional(t.String()),
    'x-amz-fwd-header-x-amz-checksum-sha1': t.Optional(t.String()),
    'x-amz-fwd-header-x-amz-checksum-sha256': t.Optional(t.String()),
    'x-amz-fwd-header-x-amz-delete-marker': t.Optional(t.Boolean()),
    'x-amz-fwd-header-etag': t.Optional(t.String()),
    'x-amz-fwd-header-expires': t.Optional(t.Date()),
    'x-amz-fwd-header-x-amz-expiration': t.Optional(t.String()),
    'x-amz-fwd-header-last-modified': t.Optional(t.Date()),
    'x-amz-fwd-header-x-amz-missing-meta': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-amz-fwd-header-x-amz-object-lock-mode': t.Optional(
      t.UnionEnum(['GOVERNANCE', 'COMPLIANCE'], { default: undefined }),
    ),
    'x-amz-fwd-header-x-amz-object-lock-legal-hold': t.Optional(
      t.UnionEnum(['ON', 'OFF'], { default: undefined }),
    ),
    'x-amz-fwd-header-x-amz-object-lock-retain-until-date': t.Optional(t.Date()),
    'x-amz-fwd-header-x-amz-mp-parts-count': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-amz-fwd-header-x-amz-replication-status': t.Optional(
      t.UnionEnum(['COMPLETE', 'PENDING', 'FAILED', 'REPLICA'], { default: undefined }),
    ),
    'x-amz-fwd-header-x-amz-request-charged': t.Optional(
      t.Literal('requester', {
        description:
          'If present, indicates that the requester was successfully charged for the request.',
      }),
    ),
    'x-amz-fwd-header-x-amz-restore': t.Optional(t.String()),
    'x-amz-fwd-header-x-amz-server-side-encryption': t.Optional(
      t.UnionEnum(['AES256', 'aws:kms', 'aws:kms:dsse'], { default: undefined }),
    ),
    'x-amz-fwd-header-x-amz-server-side-encryption-customer-algorithm': t.Optional(t.String()),
    'x-amz-fwd-header-x-amz-server-side-encryption-aws-kms-key-id': t.Optional(t.String()),
    'x-amz-fwd-header-x-amz-server-side-encryption-customer-key-md5': t.Optional(t.String()),
    'x-amz-fwd-header-x-amz-storage-class': t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    'x-amz-fwd-header-x-amz-tagging-count': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-amz-fwd-header-x-amz-version-id': t.Optional(t.String()),
    'x-amz-fwd-header-x-amz-server-side-encryption-bucket-key-enabled': t.Optional(t.Boolean()),
  }),
} as const

export type WritegetobjectresponseXAmzRequestRouteXAmzRequestTokenModel = {
  [k in keyof typeof WritegetobjectresponseXAmzRequestRouteXAmzRequestTokenModel]: UnwrapSchema<
    (typeof WritegetobjectresponseXAmzRequestRouteXAmzRequestTokenModel)[k]
  >
}
