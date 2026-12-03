import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ObjectAttributesSchema, OptionalObjectAttributesSchema } from '../components'

export const bucketHandler = new Hono()
  .get(
    '/:Bucket/:Key#uploadId',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        'max-parts': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'part-number-marker': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        uploadId: z.string(),
        MaxParts: z.string().exactOptional(),
        PartNumberMarker: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-algorithm': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key-md5': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Bucket/:Key#uploadId',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator('query', z.object({ uploadId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-checksum-crc32': z.string().exactOptional(),
        'x-amz-checksum-crc32c': z.string().exactOptional(),
        'x-amz-checksum-sha1': z.string().exactOptional(),
        'x-amz-checksum-sha256': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-algorithm': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key-md5': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket/:Key#uploadId',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator('query', z.object({ uploadId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#x-amz-copy-source',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-acl': z
          .enum([
            'private',
            'public-read',
            'public-read-write',
            'authenticated-read',
            'aws-exec-read',
            'bucket-owner-read',
            'bucket-owner-full-control',
          ])
          .exactOptional(),
        'cache-control': z.string().exactOptional(),
        'x-amz-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
        'content-disposition': z.string().exactOptional(),
        'content-encoding': z.string().exactOptional(),
        'content-language': z.string().exactOptional(),
        'content-type': z.string().exactOptional(),
        'x-amz-copy-source': z.string().regex(/\/.+\/.+/),
        'x-amz-copy-source-if-match': z.string().exactOptional(),
        'x-amz-copy-source-if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
        'x-amz-copy-source-if-none-match': z.string().exactOptional(),
        'x-amz-copy-source-if-unmodified-since': z.iso.datetime({ offset: true }).exactOptional(),
        expires: z.iso.datetime({ offset: true }).exactOptional(),
        'x-amz-grant-full-control': z.string().exactOptional(),
        'x-amz-grant-read': z.string().exactOptional(),
        'x-amz-grant-read-acp': z.string().exactOptional(),
        'x-amz-grant-write-acp': z.string().exactOptional(),
        'x-amz-metadata-directive': z.enum(['COPY', 'REPLACE']).exactOptional(),
        'x-amz-tagging-directive': z.enum(['COPY', 'REPLACE']).exactOptional(),
        'x-amz-server-side-encryption': z
          .enum(['AES256', 'aws:kms', 'aws:kms:dsse'])
          .exactOptional(),
        'x-amz-storage-class': z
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
        'x-amz-website-redirect-location': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-algorithm': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key-md5': z.string().exactOptional(),
        'x-amz-server-side-encryption-aws-kms-key-id': z.string().exactOptional(),
        'x-amz-server-side-encryption-context': z.string().exactOptional(),
        'x-amz-server-side-encryption-bucket-key-enabled': z.stringbool().exactOptional(),
        'x-amz-copy-source-server-side-encryption-customer-algorithm': z.string().exactOptional(),
        'x-amz-copy-source-server-side-encryption-customer-key': z.string().exactOptional(),
        'x-amz-copy-source-server-side-encryption-customer-key-md5': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-tagging': z.string().exactOptional(),
        'x-amz-object-lock-mode': z.enum(['GOVERNANCE', 'COMPLIANCE']).exactOptional(),
        'x-amz-object-lock-retain-until-date': z.iso.datetime({ offset: true }).exactOptional(),
        'x-amz-object-lock-legal-hold': z.enum(['ON', 'OFF']).exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
        'x-amz-source-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator(
      'query',
      z.object({
        delimiter: z.string().exactOptional(),
        'encoding-type': z
          .literal('url')
          .meta({
            description:
              'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
          })
          .exactOptional(),
        marker: z.string().exactOptional(),
        'max-keys': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        prefix: z.string().exactOptional(),
        MaxKeys: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
        'x-amz-optional-object-attributes': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(OptionalObjectAttributesSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-acl': z
          .enum(['private', 'public-read', 'public-read-write', 'authenticated-read'])
          .exactOptional(),
        'x-amz-grant-full-control': z.string().exactOptional(),
        'x-amz-grant-read': z.string().exactOptional(),
        'x-amz-grant-read-acp': z.string().exactOptional(),
        'x-amz-grant-write': z.string().exactOptional(),
        'x-amz-grant-write-acp': z.string().exactOptional(),
        'x-amz-bucket-object-lock-enabled': z.stringbool().exactOptional(),
        'x-amz-object-ownership': z
          .enum(['BucketOwnerPreferred', 'ObjectWriter', 'BucketOwnerEnforced'])
          .meta({
            description:
              "<p>The container element for object ownership for a bucket's ownership controls.</p> <p>BucketOwnerPreferred - Objects uploaded to the bucket change ownership to the bucket owner if the objects are uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>ObjectWriter - The uploading account will own the object if the object is uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>BucketOwnerEnforced - Access control lists (ACLs) are disabled and no longer affect permissions. The bucket owner automatically owns and has full control over every object in the bucket. The bucket only accepts PUT requests that don't specify an ACL or bucket owner full control ACLs, such as the <code>bucket-owner-full-control</code> canned ACL or an equivalent form of this ACL expressed in the XML format.</p>",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:Bucket',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Bucket/:Key#uploads',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator('query', z.object({ uploads: z.stringbool().pipe(z.literal(true)) })),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-acl': z
          .enum([
            'private',
            'public-read',
            'public-read-write',
            'authenticated-read',
            'aws-exec-read',
            'bucket-owner-read',
            'bucket-owner-full-control',
          ])
          .exactOptional(),
        'cache-control': z.string().exactOptional(),
        'content-disposition': z.string().exactOptional(),
        'content-encoding': z.string().exactOptional(),
        'content-language': z.string().exactOptional(),
        'content-type': z.string().exactOptional(),
        expires: z.iso.datetime({ offset: true }).exactOptional(),
        'x-amz-grant-full-control': z.string().exactOptional(),
        'x-amz-grant-read': z.string().exactOptional(),
        'x-amz-grant-read-acp': z.string().exactOptional(),
        'x-amz-grant-write-acp': z.string().exactOptional(),
        'x-amz-server-side-encryption': z
          .enum(['AES256', 'aws:kms', 'aws:kms:dsse'])
          .exactOptional(),
        'x-amz-storage-class': z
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
        'x-amz-website-redirect-location': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-algorithm': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key-md5': z.string().exactOptional(),
        'x-amz-server-side-encryption-aws-kms-key-id': z.string().exactOptional(),
        'x-amz-server-side-encryption-context': z.string().exactOptional(),
        'x-amz-server-side-encryption-bucket-key-enabled': z.stringbool().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-tagging': z.string().exactOptional(),
        'x-amz-object-lock-mode': z.enum(['GOVERNANCE', 'COMPLIANCE']).exactOptional(),
        'x-amz-object-lock-retain-until-date': z.iso.datetime({ offset: true }).exactOptional(),
        'x-amz-object-lock-legal-hold': z.enum(['ON', 'OFF']).exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
        'x-amz-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        'response-cache-control': z.string().exactOptional(),
        'response-content-disposition': z.string().exactOptional(),
        'response-content-encoding': z.string().exactOptional(),
        'response-content-language': z.string().exactOptional(),
        'response-content-type': z.string().exactOptional(),
        'response-expires': z.iso.datetime({ offset: true }).exactOptional(),
        versionId: z.string().exactOptional(),
        partNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'if-match': z.string().exactOptional(),
        'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
        'if-none-match': z.string().exactOptional(),
        'if-unmodified-since': z.iso.datetime({ offset: true }).exactOptional(),
        range: z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-algorithm': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key-md5': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
        'x-amz-checksum-mode': z.literal('ENABLED').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-acl': z
          .enum([
            'private',
            'public-read',
            'public-read-write',
            'authenticated-read',
            'aws-exec-read',
            'bucket-owner-read',
            'bucket-owner-full-control',
          ])
          .exactOptional(),
        'cache-control': z.string().exactOptional(),
        'content-disposition': z.string().exactOptional(),
        'content-encoding': z.string().exactOptional(),
        'content-language': z.string().exactOptional(),
        'content-length': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'content-md5': z.string().exactOptional(),
        'content-type': z.string().exactOptional(),
        'x-amz-sdk-checksum-algorithm': z
          .enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])
          .exactOptional(),
        'x-amz-checksum-crc32': z.string().exactOptional(),
        'x-amz-checksum-crc32c': z.string().exactOptional(),
        'x-amz-checksum-sha1': z.string().exactOptional(),
        'x-amz-checksum-sha256': z.string().exactOptional(),
        expires: z.iso.datetime({ offset: true }).exactOptional(),
        'x-amz-grant-full-control': z.string().exactOptional(),
        'x-amz-grant-read': z.string().exactOptional(),
        'x-amz-grant-read-acp': z.string().exactOptional(),
        'x-amz-grant-write-acp': z.string().exactOptional(),
        'x-amz-server-side-encryption': z
          .enum(['AES256', 'aws:kms', 'aws:kms:dsse'])
          .exactOptional(),
        'x-amz-storage-class': z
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
        'x-amz-website-redirect-location': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-algorithm': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key-md5': z.string().exactOptional(),
        'x-amz-server-side-encryption-aws-kms-key-id': z.string().exactOptional(),
        'x-amz-server-side-encryption-context': z.string().exactOptional(),
        'x-amz-server-side-encryption-bucket-key-enabled': z.stringbool().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-tagging': z.string().exactOptional(),
        'x-amz-object-lock-mode': z.enum(['GOVERNANCE', 'COMPLIANCE']).exactOptional(),
        'x-amz-object-lock-retain-until-date': z.iso.datetime({ offset: true }).exactOptional(),
        'x-amz-object-lock-legal-hold': z.enum(['ON', 'OFF']).exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket/:Key',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator('query', z.object({ versionId: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-mfa': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-bypass-governance-retention': z.stringbool().exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:Bucket/:Key',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        versionId: z.string().exactOptional(),
        partNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'if-match': z.string().exactOptional(),
        'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
        'if-none-match': z.string().exactOptional(),
        'if-unmodified-since': z.iso.datetime({ offset: true }).exactOptional(),
        range: z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-algorithm': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key-md5': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
        'x-amz-checksum-mode': z.literal('ENABLED').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#tagging',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        versionId: z.string().exactOptional(),
        tagging: z.stringbool().pipe(z.literal(true)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#tagging',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        versionId: z.string().exactOptional(),
        tagging: z.stringbool().pipe(z.literal(true)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'content-md5': z.string().exactOptional(),
        'x-amz-sdk-checksum-algorithm': z
          .enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket/:Key#tagging',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        versionId: z.string().exactOptional(),
        tagging: z.stringbool().pipe(z.literal(true)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#acl',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        versionId: z.string().exactOptional(),
        acl: z.stringbool().pipe(z.literal(true)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#acl',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        versionId: z.string().exactOptional(),
        acl: z.stringbool().pipe(z.literal(true)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-acl': z
          .enum([
            'private',
            'public-read',
            'public-read-write',
            'authenticated-read',
            'aws-exec-read',
            'bucket-owner-read',
            'bucket-owner-full-control',
          ])
          .exactOptional(),
        'content-md5': z.string().exactOptional(),
        'x-amz-sdk-checksum-algorithm': z
          .enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])
          .exactOptional(),
        'x-amz-grant-full-control': z.string().exactOptional(),
        'x-amz-grant-read': z.string().exactOptional(),
        'x-amz-grant-read-acp': z.string().exactOptional(),
        'x-amz-grant-write': z.string().exactOptional(),
        'x-amz-grant-write-acp': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#attributes&x-amz-object-attributes',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        versionId: z.string().exactOptional(),
        attributes: z.stringbool().pipe(z.literal(true)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-max-parts': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'x-amz-part-number-marker': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'x-amz-server-side-encryption-customer-algorithm': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key-md5': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
        'x-amz-object-attributes': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ObjectAttributesSchema),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#legal-hold',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        versionId: z.string().exactOptional(),
        'legal-hold': z.stringbool().pipe(z.literal(true)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#legal-hold',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        versionId: z.string().exactOptional(),
        'legal-hold': z.stringbool().pipe(z.literal(true)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'content-md5': z.string().exactOptional(),
        'x-amz-sdk-checksum-algorithm': z
          .enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#retention',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        versionId: z.string().exactOptional(),
        retention: z.stringbool().pipe(z.literal(true)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#retention',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        versionId: z.string().exactOptional(),
        retention: z.stringbool().pipe(z.literal(true)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-bypass-governance-retention': z.stringbool().exactOptional(),
        'content-md5': z.string().exactOptional(),
        'x-amz-sdk-checksum-algorithm': z
          .enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#torrent',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator('query', z.object({ torrent: z.stringbool().pipe(z.literal(true)) })),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Bucket/:Key#restore',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        versionId: z.string().exactOptional(),
        restore: z.stringbool().pipe(z.literal(true)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-sdk-checksum-algorithm': z
          .enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Bucket/:Key#select&select-type=2',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({ select: z.stringbool().pipe(z.literal(true)), 'select-type': z.literal('2') }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-algorithm': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key-md5': z.string().exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#partNumber&uploadId',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        partNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        uploadId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'content-length': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'content-md5': z.string().exactOptional(),
        'x-amz-sdk-checksum-algorithm': z
          .enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])
          .exactOptional(),
        'x-amz-checksum-crc32': z.string().exactOptional(),
        'x-amz-checksum-crc32c': z.string().exactOptional(),
        'x-amz-checksum-sha1': z.string().exactOptional(),
        'x-amz-checksum-sha256': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-algorithm': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key-md5': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#x-amz-copy-source&partNumber&uploadId',
    sValidator('param', z.object({ Bucket: z.string(), Key: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        partNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        uploadId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-copy-source': z.string().regex(/\/.+\/.+/),
        'x-amz-copy-source-if-match': z.string().exactOptional(),
        'x-amz-copy-source-if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
        'x-amz-copy-source-if-none-match': z.string().exactOptional(),
        'x-amz-copy-source-if-unmodified-since': z.iso.datetime({ offset: true }).exactOptional(),
        'x-amz-copy-source-range': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-algorithm': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key': z.string().exactOptional(),
        'x-amz-server-side-encryption-customer-key-md5': z.string().exactOptional(),
        'x-amz-copy-source-server-side-encryption-customer-algorithm': z.string().exactOptional(),
        'x-amz-copy-source-server-side-encryption-customer-key': z.string().exactOptional(),
        'x-amz-copy-source-server-side-encryption-customer-key-md5': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
        'x-amz-source-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
