import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const writeGetObjectResponseXAmzRequestRouteXAmzRequestTokenHandler = new Hono().post(
  '/WriteGetObjectResponse#x-amz-request-route&x-amz-request-token',
  sValidator(
    'header',
    z.object({
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-request-route': z.string(),
      'x-amz-request-token': z.string(),
      'x-amz-fwd-status': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'x-amz-fwd-error-code': z.string().exactOptional(),
      'x-amz-fwd-error-message': z.string().exactOptional(),
      'x-amz-fwd-header-accept-ranges': z.string().exactOptional(),
      'x-amz-fwd-header-cache-control': z.string().exactOptional(),
      'x-amz-fwd-header-content-disposition': z.string().exactOptional(),
      'x-amz-fwd-header-content-encoding': z.string().exactOptional(),
      'x-amz-fwd-header-content-language': z.string().exactOptional(),
      'content-length': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'x-amz-fwd-header-content-range': z.string().exactOptional(),
      'x-amz-fwd-header-content-type': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-checksum-crc32': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-checksum-crc32c': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-checksum-sha1': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-checksum-sha256': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-delete-marker': z.stringbool().exactOptional(),
      'x-amz-fwd-header-etag': z.string().exactOptional(),
      'x-amz-fwd-header-expires': z.iso.datetime({ offset: true }).exactOptional(),
      'x-amz-fwd-header-x-amz-expiration': z.string().exactOptional(),
      'x-amz-fwd-header-last-modified': z.iso.datetime({ offset: true }).exactOptional(),
      'x-amz-fwd-header-x-amz-missing-meta': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'x-amz-fwd-header-x-amz-object-lock-mode': z
        .enum(['GOVERNANCE', 'COMPLIANCE'])
        .exactOptional(),
      'x-amz-fwd-header-x-amz-object-lock-legal-hold': z.enum(['ON', 'OFF']).exactOptional(),
      'x-amz-fwd-header-x-amz-object-lock-retain-until-date': z.iso
        .datetime({ offset: true })
        .exactOptional(),
      'x-amz-fwd-header-x-amz-mp-parts-count': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'x-amz-fwd-header-x-amz-replication-status': z
        .enum(['COMPLETE', 'PENDING', 'FAILED', 'REPLICA'])
        .exactOptional(),
      'x-amz-fwd-header-x-amz-request-charged': z
        .literal('requester')
        .meta({
          description:
            'If present, indicates that the requester was successfully charged for the request.',
        })
        .exactOptional(),
      'x-amz-fwd-header-x-amz-restore': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-server-side-encryption': z
        .enum(['AES256', 'aws:kms', 'aws:kms:dsse'])
        .exactOptional(),
      'x-amz-fwd-header-x-amz-server-side-encryption-customer-algorithm': z
        .string()
        .exactOptional(),
      'x-amz-fwd-header-x-amz-server-side-encryption-aws-kms-key-id': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-server-side-encryption-customer-key-md5': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-storage-class': z
        .enum([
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
        ])
        .exactOptional(),
      'x-amz-fwd-header-x-amz-tagging-count': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'x-amz-fwd-header-x-amz-version-id': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-server-side-encryption-bucket-key-enabled': z
        .stringbool()
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
