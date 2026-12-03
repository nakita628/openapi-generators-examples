import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ObjectAttributesSchema, OptionalObjectAttributesSchema } from '../components'

export const bucketHandler = new Hono()
  .get(
    '/:Bucket/:Key#uploadId',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        'max-parts': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'part-number-marker': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        uploadId: v.string(),
        MaxParts: v.optional(v.string()),
        PartNumberMarker: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-expected-bucket-owner': v.string(),
          'x-amz-server-side-encryption-customer-algorithm': v.string(),
          'x-amz-server-side-encryption-customer-key': v.string(),
          'x-amz-server-side-encryption-customer-key-md5': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Bucket/:Key#uploadId',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator('query', v.object({ uploadId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-checksum-crc32': v.string(),
          'x-amz-checksum-crc32c': v.string(),
          'x-amz-checksum-sha1': v.string(),
          'x-amz-checksum-sha256': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-expected-bucket-owner': v.string(),
          'x-amz-server-side-encryption-customer-algorithm': v.string(),
          'x-amz-server-side-encryption-customer-key': v.string(),
          'x-amz-server-side-encryption-customer-key-md5': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket/:Key#uploadId',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator('query', v.object({ uploadId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-expected-bucket-owner': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#x-amz-copy-source',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-acl': v.optional(
          v.picklist([
            'private',
            'public-read',
            'public-read-write',
            'authenticated-read',
            'aws-exec-read',
            'bucket-owner-read',
            'bucket-owner-full-control',
          ]),
        ),
        'cache-control': v.optional(v.string()),
        'x-amz-checksum-algorithm': v.optional(v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])),
        'content-disposition': v.optional(v.string()),
        'content-encoding': v.optional(v.string()),
        'content-language': v.optional(v.string()),
        'content-type': v.optional(v.string()),
        'x-amz-copy-source': v.pipe(v.string(), v.regex(/\/.+\/.+/)),
        'x-amz-copy-source-if-match': v.optional(v.string()),
        'x-amz-copy-source-if-modified-since': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'x-amz-copy-source-if-none-match': v.optional(v.string()),
        'x-amz-copy-source-if-unmodified-since': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        expires: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'x-amz-grant-full-control': v.optional(v.string()),
        'x-amz-grant-read': v.optional(v.string()),
        'x-amz-grant-read-acp': v.optional(v.string()),
        'x-amz-grant-write-acp': v.optional(v.string()),
        'x-amz-metadata-directive': v.optional(v.picklist(['COPY', 'REPLACE'])),
        'x-amz-tagging-directive': v.optional(v.picklist(['COPY', 'REPLACE'])),
        'x-amz-server-side-encryption': v.optional(
          v.picklist(['AES256', 'aws:kms', 'aws:kms:dsse']),
        ),
        'x-amz-storage-class': v.optional(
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
        'x-amz-website-redirect-location': v.optional(v.string()),
        'x-amz-server-side-encryption-customer-algorithm': v.optional(v.string()),
        'x-amz-server-side-encryption-customer-key': v.optional(v.string()),
        'x-amz-server-side-encryption-customer-key-md5': v.optional(v.string()),
        'x-amz-server-side-encryption-aws-kms-key-id': v.optional(v.string()),
        'x-amz-server-side-encryption-context': v.optional(v.string()),
        'x-amz-server-side-encryption-bucket-key-enabled': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'x-amz-copy-source-server-side-encryption-customer-algorithm': v.optional(v.string()),
        'x-amz-copy-source-server-side-encryption-customer-key': v.optional(v.string()),
        'x-amz-copy-source-server-side-encryption-customer-key-md5': v.optional(v.string()),
        'x-amz-request-payer': v.optional(
          v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
        ),
        'x-amz-tagging': v.optional(v.string()),
        'x-amz-object-lock-mode': v.optional(v.picklist(['GOVERNANCE', 'COMPLIANCE'])),
        'x-amz-object-lock-retain-until-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'x-amz-object-lock-legal-hold': v.optional(v.picklist(['ON', 'OFF'])),
        'x-amz-expected-bucket-owner': v.optional(v.string()),
        'x-amz-source-expected-bucket-owner': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket',
    sValidator('param', v.object({ Bucket: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          delimiter: v.string(),
          'encoding-type': v.pipe(
            v.literal('url'),
            v.description(
              'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
            ),
          ),
          marker: v.string(),
          'max-keys': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          prefix: v.string(),
          MaxKeys: v.string(),
          Marker: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-expected-bucket-owner': v.string(),
          'x-amz-optional-object-attributes': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(OptionalObjectAttributesSchema),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket',
    sValidator('param', v.object({ Bucket: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-acl': v.picklist([
            'private',
            'public-read',
            'public-read-write',
            'authenticated-read',
          ]),
          'x-amz-grant-full-control': v.string(),
          'x-amz-grant-read': v.string(),
          'x-amz-grant-read-acp': v.string(),
          'x-amz-grant-write': v.string(),
          'x-amz-grant-write-acp': v.string(),
          'x-amz-bucket-object-lock-enabled': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'x-amz-object-ownership': v.pipe(
            v.picklist(['BucketOwnerPreferred', 'ObjectWriter', 'BucketOwnerEnforced']),
            v.description(
              "<p>The container element for object ownership for a bucket's ownership controls.</p> <p>BucketOwnerPreferred - Objects uploaded to the bucket change ownership to the bucket owner if the objects are uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>ObjectWriter - The uploading account will own the object if the object is uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>BucketOwnerEnforced - Access control lists (ACLs) are disabled and no longer affect permissions. The bucket owner automatically owns and has full control over every object in the bucket. The bucket only accepts PUT requests that don't specify an ACL or bucket owner full control ACLs, such as the <code>bucket-owner-full-control</code> canned ACL or an equivalent form of this ACL expressed in the XML format.</p>",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket',
    sValidator('param', v.object({ Bucket: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:Bucket',
    sValidator('param', v.object({ Bucket: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Bucket/:Key#uploads',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        uploads: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-acl': v.picklist([
            'private',
            'public-read',
            'public-read-write',
            'authenticated-read',
            'aws-exec-read',
            'bucket-owner-read',
            'bucket-owner-full-control',
          ]),
          'cache-control': v.string(),
          'content-disposition': v.string(),
          'content-encoding': v.string(),
          'content-language': v.string(),
          'content-type': v.string(),
          expires: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'x-amz-grant-full-control': v.string(),
          'x-amz-grant-read': v.string(),
          'x-amz-grant-read-acp': v.string(),
          'x-amz-grant-write-acp': v.string(),
          'x-amz-server-side-encryption': v.picklist(['AES256', 'aws:kms', 'aws:kms:dsse']),
          'x-amz-storage-class': v.picklist([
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
          'x-amz-website-redirect-location': v.string(),
          'x-amz-server-side-encryption-customer-algorithm': v.string(),
          'x-amz-server-side-encryption-customer-key': v.string(),
          'x-amz-server-side-encryption-customer-key-md5': v.string(),
          'x-amz-server-side-encryption-aws-kms-key-id': v.string(),
          'x-amz-server-side-encryption-context': v.string(),
          'x-amz-server-side-encryption-bucket-key-enabled': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-tagging': v.string(),
          'x-amz-object-lock-mode': v.picklist(['GOVERNANCE', 'COMPLIANCE']),
          'x-amz-object-lock-retain-until-date': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'x-amz-object-lock-legal-hold': v.picklist(['ON', 'OFF']),
          'x-amz-expected-bucket-owner': v.string(),
          'x-amz-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'response-cache-control': v.string(),
          'response-content-disposition': v.string(),
          'response-content-encoding': v.string(),
          'response-content-language': v.string(),
          'response-content-type': v.string(),
          'response-expires': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          versionId: v.string(),
          partNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'if-match': v.string(),
          'if-modified-since': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'if-none-match': v.string(),
          'if-unmodified-since': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          range: v.string(),
          'x-amz-server-side-encryption-customer-algorithm': v.string(),
          'x-amz-server-side-encryption-customer-key': v.string(),
          'x-amz-server-side-encryption-customer-key-md5': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-expected-bucket-owner': v.string(),
          'x-amz-checksum-mode': v.literal('ENABLED'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-acl': v.picklist([
            'private',
            'public-read',
            'public-read-write',
            'authenticated-read',
            'aws-exec-read',
            'bucket-owner-read',
            'bucket-owner-full-control',
          ]),
          'cache-control': v.string(),
          'content-disposition': v.string(),
          'content-encoding': v.string(),
          'content-language': v.string(),
          'content-length': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'content-md5': v.string(),
          'content-type': v.string(),
          'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
          'x-amz-checksum-crc32': v.string(),
          'x-amz-checksum-crc32c': v.string(),
          'x-amz-checksum-sha1': v.string(),
          'x-amz-checksum-sha256': v.string(),
          expires: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'x-amz-grant-full-control': v.string(),
          'x-amz-grant-read': v.string(),
          'x-amz-grant-read-acp': v.string(),
          'x-amz-grant-write-acp': v.string(),
          'x-amz-server-side-encryption': v.picklist(['AES256', 'aws:kms', 'aws:kms:dsse']),
          'x-amz-storage-class': v.picklist([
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
          'x-amz-website-redirect-location': v.string(),
          'x-amz-server-side-encryption-customer-algorithm': v.string(),
          'x-amz-server-side-encryption-customer-key': v.string(),
          'x-amz-server-side-encryption-customer-key-md5': v.string(),
          'x-amz-server-side-encryption-aws-kms-key-id': v.string(),
          'x-amz-server-side-encryption-context': v.string(),
          'x-amz-server-side-encryption-bucket-key-enabled': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-tagging': v.string(),
          'x-amz-object-lock-mode': v.picklist(['GOVERNANCE', 'COMPLIANCE']),
          'x-amz-object-lock-retain-until-date': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'x-amz-object-lock-legal-hold': v.picklist(['ON', 'OFF']),
          'x-amz-expected-bucket-owner': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket/:Key',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator('query', v.partial(v.object({ versionId: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-mfa': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-bypass-governance-retention': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'x-amz-expected-bucket-owner': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:Bucket/:Key',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          versionId: v.string(),
          partNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'if-match': v.string(),
          'if-modified-since': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'if-none-match': v.string(),
          'if-unmodified-since': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          range: v.string(),
          'x-amz-server-side-encryption-customer-algorithm': v.string(),
          'x-amz-server-side-encryption-customer-key': v.string(),
          'x-amz-server-side-encryption-customer-key-md5': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-expected-bucket-owner': v.string(),
          'x-amz-checksum-mode': v.literal('ENABLED'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#tagging',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        versionId: v.optional(v.string()),
        tagging: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-expected-bucket-owner': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#tagging',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        versionId: v.optional(v.string()),
        tagging: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'content-md5': v.string(),
          'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
          'x-amz-expected-bucket-owner': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket/:Key#tagging',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        versionId: v.optional(v.string()),
        tagging: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#acl',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        versionId: v.optional(v.string()),
        acl: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-expected-bucket-owner': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#acl',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        versionId: v.optional(v.string()),
        acl: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-acl': v.picklist([
            'private',
            'public-read',
            'public-read-write',
            'authenticated-read',
            'aws-exec-read',
            'bucket-owner-read',
            'bucket-owner-full-control',
          ]),
          'content-md5': v.string(),
          'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
          'x-amz-grant-full-control': v.string(),
          'x-amz-grant-read': v.string(),
          'x-amz-grant-read-acp': v.string(),
          'x-amz-grant-write': v.string(),
          'x-amz-grant-write-acp': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-expected-bucket-owner': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#attributes&x-amz-object-attributes',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        versionId: v.optional(v.string()),
        attributes: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-max-parts': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'x-amz-part-number-marker': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'x-amz-server-side-encryption-customer-algorithm': v.optional(v.string()),
        'x-amz-server-side-encryption-customer-key': v.optional(v.string()),
        'x-amz-server-side-encryption-customer-key-md5': v.optional(v.string()),
        'x-amz-request-payer': v.optional(
          v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
        ),
        'x-amz-expected-bucket-owner': v.optional(v.string()),
        'x-amz-object-attributes': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ObjectAttributesSchema),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#legal-hold',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        versionId: v.optional(v.string()),
        'legal-hold': v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-expected-bucket-owner': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#legal-hold',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        versionId: v.optional(v.string()),
        'legal-hold': v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'content-md5': v.string(),
          'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
          'x-amz-expected-bucket-owner': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#retention',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        versionId: v.optional(v.string()),
        retention: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-expected-bucket-owner': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#retention',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        versionId: v.optional(v.string()),
        retention: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-bypass-governance-retention': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'content-md5': v.string(),
          'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
          'x-amz-expected-bucket-owner': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#torrent',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        torrent: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-expected-bucket-owner': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Bucket/:Key#restore',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        versionId: v.optional(v.string()),
        restore: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
          'x-amz-expected-bucket-owner': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Bucket/:Key#select&select-type=2',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        select: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
        'select-type': v.literal('2'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'x-amz-server-side-encryption-customer-algorithm': v.string(),
          'x-amz-server-side-encryption-customer-key': v.string(),
          'x-amz-server-side-encryption-customer-key-md5': v.string(),
          'x-amz-expected-bucket-owner': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#partNumber&uploadId',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        partNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        uploadId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'content-length': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'content-md5': v.string(),
          'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
          'x-amz-checksum-crc32': v.string(),
          'x-amz-checksum-crc32c': v.string(),
          'x-amz-checksum-sha1': v.string(),
          'x-amz-checksum-sha256': v.string(),
          'x-amz-server-side-encryption-customer-algorithm': v.string(),
          'x-amz-server-side-encryption-customer-key': v.string(),
          'x-amz-server-side-encryption-customer-key-md5': v.string(),
          'x-amz-request-payer': v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
          'x-amz-expected-bucket-owner': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#x-amz-copy-source&partNumber&uploadId',
    sValidator(
      'param',
      v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
    ),
    sValidator(
      'query',
      v.object({
        partNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        uploadId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-copy-source': v.pipe(v.string(), v.regex(/\/.+\/.+/)),
        'x-amz-copy-source-if-match': v.optional(v.string()),
        'x-amz-copy-source-if-modified-since': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'x-amz-copy-source-if-none-match': v.optional(v.string()),
        'x-amz-copy-source-if-unmodified-since': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'x-amz-copy-source-range': v.optional(v.string()),
        'x-amz-server-side-encryption-customer-algorithm': v.optional(v.string()),
        'x-amz-server-side-encryption-customer-key': v.optional(v.string()),
        'x-amz-server-side-encryption-customer-key-md5': v.optional(v.string()),
        'x-amz-copy-source-server-side-encryption-customer-algorithm': v.optional(v.string()),
        'x-amz-copy-source-server-side-encryption-customer-key': v.optional(v.string()),
        'x-amz-copy-source-server-side-encryption-customer-key-md5': v.optional(v.string()),
        'x-amz-request-payer': v.optional(
          v.pipe(
            v.literal('requester'),
            v.description(
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
            ),
          ),
        ),
        'x-amz-expected-bucket-owner': v.optional(v.string()),
        'x-amz-source-expected-bucket-owner': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
