import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ObjectAttributesSchema, OptionalObjectAttributesSchema } from '../components'

export const bucketHandler = new Hono()
  .get(
    '/:Bucket/:Key#uploadId',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'max-parts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'part-number-marker?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        uploadId: 'string',
        'MaxParts?': 'string',
        'PartNumberMarker?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-expected-bucket-owner?': 'string',
        'x-amz-server-side-encryption-customer-algorithm?': 'string',
        'x-amz-server-side-encryption-customer-key?': 'string',
        'x-amz-server-side-encryption-customer-key-md5?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Bucket/:Key#uploadId',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator('query', type({ uploadId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-checksum-crc32?': 'string',
        'x-amz-checksum-crc32c?': 'string',
        'x-amz-checksum-sha1?': 'string',
        'x-amz-checksum-sha256?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-expected-bucket-owner?': 'string',
        'x-amz-server-side-encryption-customer-algorithm?': 'string',
        'x-amz-server-side-encryption-customer-key?': 'string',
        'x-amz-server-side-encryption-customer-key-md5?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket/:Key#uploadId',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator('query', type({ uploadId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#x-amz-copy-source',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-acl?':
          "'private' | 'public-read' | 'public-read-write' | 'authenticated-read' | 'aws-exec-read' | 'bucket-owner-read' | 'bucket-owner-full-control'",
        'cache-control?': 'string',
        'x-amz-checksum-algorithm?': "'CRC32' | 'CRC32C' | 'SHA1' | 'SHA256'",
        'content-disposition?': 'string',
        'content-encoding?': 'string',
        'content-language?': 'string',
        'content-type?': 'string',
        'x-amz-copy-source': type('string').and(/\/.+\/.+/),
        'x-amz-copy-source-if-match?': 'string',
        'x-amz-copy-source-if-modified-since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'x-amz-copy-source-if-none-match?': 'string',
        'x-amz-copy-source-if-unmodified-since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'x-amz-grant-full-control?': 'string',
        'x-amz-grant-read?': 'string',
        'x-amz-grant-read-acp?': 'string',
        'x-amz-grant-write-acp?': 'string',
        'x-amz-metadata-directive?': "'COPY' | 'REPLACE'",
        'x-amz-tagging-directive?': "'COPY' | 'REPLACE'",
        'x-amz-server-side-encryption?': "'AES256' | 'aws:kms' | 'aws:kms:dsse'",
        'x-amz-storage-class?':
          "'STANDARD' | 'REDUCED_REDUNDANCY' | 'STANDARD_IA' | 'ONEZONE_IA' | 'INTELLIGENT_TIERING' | 'GLACIER' | 'DEEP_ARCHIVE' | 'OUTPOSTS' | 'GLACIER_IR' | 'SNOW'",
        'x-amz-website-redirect-location?': 'string',
        'x-amz-server-side-encryption-customer-algorithm?': 'string',
        'x-amz-server-side-encryption-customer-key?': 'string',
        'x-amz-server-side-encryption-customer-key-md5?': 'string',
        'x-amz-server-side-encryption-aws-kms-key-id?': 'string',
        'x-amz-server-side-encryption-context?': 'string',
        'x-amz-server-side-encryption-bucket-key-enabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'x-amz-copy-source-server-side-encryption-customer-algorithm?': 'string',
        'x-amz-copy-source-server-side-encryption-customer-key?': 'string',
        'x-amz-copy-source-server-side-encryption-customer-key-md5?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-tagging?': 'string',
        'x-amz-object-lock-mode?': "'GOVERNANCE' | 'COMPLIANCE'",
        'x-amz-object-lock-retain-until-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'x-amz-object-lock-legal-hold?': "'ON' | 'OFF'",
        'x-amz-expected-bucket-owner?': 'string',
        'x-amz-source-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket',
    sValidator('param', type({ Bucket: 'string' })),
    sValidator(
      'query',
      type({
        'delimiter?': 'string',
        'encoding-type?': type("'url'").describe(
          'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
        ),
        'marker?': 'string',
        'max-keys?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'prefix?': 'string',
        'MaxKeys?': 'string',
        'Marker?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-expected-bucket-owner?': 'string',
        'x-amz-optional-object-attributes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(OptionalObjectAttributesSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket',
    sValidator('param', type({ Bucket: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-acl?': "'private' | 'public-read' | 'public-read-write' | 'authenticated-read'",
        'x-amz-grant-full-control?': 'string',
        'x-amz-grant-read?': 'string',
        'x-amz-grant-read-acp?': 'string',
        'x-amz-grant-write?': 'string',
        'x-amz-grant-write-acp?': 'string',
        'x-amz-bucket-object-lock-enabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'x-amz-object-ownership?': type(
          "'BucketOwnerPreferred' | 'ObjectWriter' | 'BucketOwnerEnforced'",
        ).describe(
          "<p>The container element for object ownership for a bucket's ownership controls.</p> <p>BucketOwnerPreferred - Objects uploaded to the bucket change ownership to the bucket owner if the objects are uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>ObjectWriter - The uploading account will own the object if the object is uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>BucketOwnerEnforced - Access control lists (ACLs) are disabled and no longer affect permissions. The bucket owner automatically owns and has full control over every object in the bucket. The bucket only accepts PUT requests that don't specify an ACL or bucket owner full control ACLs, such as the <code>bucket-owner-full-control</code> canned ACL or an equivalent form of this ACL expressed in the XML format.</p>",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket',
    sValidator('param', type({ Bucket: 'string' })),
    sValidator(
      'header',
      type({ 'x-amz-security-token?': 'string', 'x-amz-expected-bucket-owner?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:Bucket',
    sValidator('param', type({ Bucket: 'string' })),
    sValidator(
      'header',
      type({ 'x-amz-security-token?': 'string', 'x-amz-expected-bucket-owner?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Bucket/:Key#uploads',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        uploads: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-acl?':
          "'private' | 'public-read' | 'public-read-write' | 'authenticated-read' | 'aws-exec-read' | 'bucket-owner-read' | 'bucket-owner-full-control'",
        'cache-control?': 'string',
        'content-disposition?': 'string',
        'content-encoding?': 'string',
        'content-language?': 'string',
        'content-type?': 'string',
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'x-amz-grant-full-control?': 'string',
        'x-amz-grant-read?': 'string',
        'x-amz-grant-read-acp?': 'string',
        'x-amz-grant-write-acp?': 'string',
        'x-amz-server-side-encryption?': "'AES256' | 'aws:kms' | 'aws:kms:dsse'",
        'x-amz-storage-class?':
          "'STANDARD' | 'REDUCED_REDUNDANCY' | 'STANDARD_IA' | 'ONEZONE_IA' | 'INTELLIGENT_TIERING' | 'GLACIER' | 'DEEP_ARCHIVE' | 'OUTPOSTS' | 'GLACIER_IR' | 'SNOW'",
        'x-amz-website-redirect-location?': 'string',
        'x-amz-server-side-encryption-customer-algorithm?': 'string',
        'x-amz-server-side-encryption-customer-key?': 'string',
        'x-amz-server-side-encryption-customer-key-md5?': 'string',
        'x-amz-server-side-encryption-aws-kms-key-id?': 'string',
        'x-amz-server-side-encryption-context?': 'string',
        'x-amz-server-side-encryption-bucket-key-enabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-tagging?': 'string',
        'x-amz-object-lock-mode?': "'GOVERNANCE' | 'COMPLIANCE'",
        'x-amz-object-lock-retain-until-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'x-amz-object-lock-legal-hold?': "'ON' | 'OFF'",
        'x-amz-expected-bucket-owner?': 'string',
        'x-amz-checksum-algorithm?': "'CRC32' | 'CRC32C' | 'SHA1' | 'SHA256'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'response-cache-control?': 'string',
        'response-content-disposition?': 'string',
        'response-content-encoding?': 'string',
        'response-content-language?': 'string',
        'response-content-type?': 'string',
        'response-expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'versionId?': 'string',
        'partNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'if-match?': 'string',
        'if-modified-since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'if-none-match?': 'string',
        'if-unmodified-since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'range?': 'string',
        'x-amz-server-side-encryption-customer-algorithm?': 'string',
        'x-amz-server-side-encryption-customer-key?': 'string',
        'x-amz-server-side-encryption-customer-key-md5?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-expected-bucket-owner?': 'string',
        'x-amz-checksum-mode?': "'ENABLED'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-acl?':
          "'private' | 'public-read' | 'public-read-write' | 'authenticated-read' | 'aws-exec-read' | 'bucket-owner-read' | 'bucket-owner-full-control'",
        'cache-control?': 'string',
        'content-disposition?': 'string',
        'content-encoding?': 'string',
        'content-language?': 'string',
        'content-length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content-md5?': 'string',
        'content-type?': 'string',
        'x-amz-sdk-checksum-algorithm?': "'CRC32' | 'CRC32C' | 'SHA1' | 'SHA256'",
        'x-amz-checksum-crc32?': 'string',
        'x-amz-checksum-crc32c?': 'string',
        'x-amz-checksum-sha1?': 'string',
        'x-amz-checksum-sha256?': 'string',
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'x-amz-grant-full-control?': 'string',
        'x-amz-grant-read?': 'string',
        'x-amz-grant-read-acp?': 'string',
        'x-amz-grant-write-acp?': 'string',
        'x-amz-server-side-encryption?': "'AES256' | 'aws:kms' | 'aws:kms:dsse'",
        'x-amz-storage-class?':
          "'STANDARD' | 'REDUCED_REDUNDANCY' | 'STANDARD_IA' | 'ONEZONE_IA' | 'INTELLIGENT_TIERING' | 'GLACIER' | 'DEEP_ARCHIVE' | 'OUTPOSTS' | 'GLACIER_IR' | 'SNOW'",
        'x-amz-website-redirect-location?': 'string',
        'x-amz-server-side-encryption-customer-algorithm?': 'string',
        'x-amz-server-side-encryption-customer-key?': 'string',
        'x-amz-server-side-encryption-customer-key-md5?': 'string',
        'x-amz-server-side-encryption-aws-kms-key-id?': 'string',
        'x-amz-server-side-encryption-context?': 'string',
        'x-amz-server-side-encryption-bucket-key-enabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-tagging?': 'string',
        'x-amz-object-lock-mode?': "'GOVERNANCE' | 'COMPLIANCE'",
        'x-amz-object-lock-retain-until-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'x-amz-object-lock-legal-hold?': "'ON' | 'OFF'",
        'x-amz-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket/:Key',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator('query', type({ 'versionId?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-mfa?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-bypass-governance-retention?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'x-amz-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:Bucket/:Key',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'versionId?': 'string',
        'partNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'if-match?': 'string',
        'if-modified-since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'if-none-match?': 'string',
        'if-unmodified-since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'range?': 'string',
        'x-amz-server-side-encryption-customer-algorithm?': 'string',
        'x-amz-server-side-encryption-customer-key?': 'string',
        'x-amz-server-side-encryption-customer-key-md5?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-expected-bucket-owner?': 'string',
        'x-amz-checksum-mode?': "'ENABLED'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#tagging',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'versionId?': 'string',
        tagging: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-expected-bucket-owner?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#tagging',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'versionId?': 'string',
        tagging: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'content-md5?': 'string',
        'x-amz-sdk-checksum-algorithm?': "'CRC32' | 'CRC32C' | 'SHA1' | 'SHA256'",
        'x-amz-expected-bucket-owner?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket/:Key#tagging',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'versionId?': 'string',
        tagging: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator(
      'header',
      type({ 'x-amz-security-token?': 'string', 'x-amz-expected-bucket-owner?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#acl',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'versionId?': 'string',
        acl: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#acl',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'versionId?': 'string',
        acl: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-acl?':
          "'private' | 'public-read' | 'public-read-write' | 'authenticated-read' | 'aws-exec-read' | 'bucket-owner-read' | 'bucket-owner-full-control'",
        'content-md5?': 'string',
        'x-amz-sdk-checksum-algorithm?': "'CRC32' | 'CRC32C' | 'SHA1' | 'SHA256'",
        'x-amz-grant-full-control?': 'string',
        'x-amz-grant-read?': 'string',
        'x-amz-grant-read-acp?': 'string',
        'x-amz-grant-write?': 'string',
        'x-amz-grant-write-acp?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#attributes&x-amz-object-attributes',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'versionId?': 'string',
        attributes: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-max-parts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'x-amz-part-number-marker?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'x-amz-server-side-encryption-customer-algorithm?': 'string',
        'x-amz-server-side-encryption-customer-key?': 'string',
        'x-amz-server-side-encryption-customer-key-md5?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-expected-bucket-owner?': 'string',
        'x-amz-object-attributes': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ObjectAttributesSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#legal-hold',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'versionId?': 'string',
        'legal-hold': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#legal-hold',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'versionId?': 'string',
        'legal-hold': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'content-md5?': 'string',
        'x-amz-sdk-checksum-algorithm?': "'CRC32' | 'CRC32C' | 'SHA1' | 'SHA256'",
        'x-amz-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#retention',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'versionId?': 'string',
        retention: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#retention',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'versionId?': 'string',
        retention: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-bypass-governance-retention?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'content-md5?': 'string',
        'x-amz-sdk-checksum-algorithm?': "'CRC32' | 'CRC32C' | 'SHA1' | 'SHA256'",
        'x-amz-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#torrent',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        torrent: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Bucket/:Key#restore',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'versionId?': 'string',
        restore: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-sdk-checksum-algorithm?': "'CRC32' | 'CRC32C' | 'SHA1' | 'SHA256'",
        'x-amz-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Bucket/:Key#select&select-type=2',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        select: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
        'select-type': "'2'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-server-side-encryption-customer-algorithm?': 'string',
        'x-amz-server-side-encryption-customer-key?': 'string',
        'x-amz-server-side-encryption-customer-key-md5?': 'string',
        'x-amz-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#partNumber&uploadId',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        partNumber: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        uploadId: 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'content-length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content-md5?': 'string',
        'x-amz-sdk-checksum-algorithm?': "'CRC32' | 'CRC32C' | 'SHA1' | 'SHA256'",
        'x-amz-checksum-crc32?': 'string',
        'x-amz-checksum-crc32c?': 'string',
        'x-amz-checksum-sha1?': 'string',
        'x-amz-checksum-sha256?': 'string',
        'x-amz-server-side-encryption-customer-algorithm?': 'string',
        'x-amz-server-side-encryption-customer-key?': 'string',
        'x-amz-server-side-encryption-customer-key-md5?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#x-amz-copy-source&partNumber&uploadId',
    sValidator(
      'param',
      type({
        Bucket: 'string',
        Key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        partNumber: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        uploadId: 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-security-token?': 'string',
        'x-amz-copy-source': type('string').and(/\/.+\/.+/),
        'x-amz-copy-source-if-match?': 'string',
        'x-amz-copy-source-if-modified-since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'x-amz-copy-source-if-none-match?': 'string',
        'x-amz-copy-source-if-unmodified-since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'x-amz-copy-source-range?': 'string',
        'x-amz-server-side-encryption-customer-algorithm?': 'string',
        'x-amz-server-side-encryption-customer-key?': 'string',
        'x-amz-server-side-encryption-customer-key-md5?': 'string',
        'x-amz-copy-source-server-side-encryption-customer-algorithm?': 'string',
        'x-amz-copy-source-server-side-encryption-customer-key?': 'string',
        'x-amz-copy-source-server-side-encryption-customer-key-md5?': 'string',
        'x-amz-request-payer?': type("'requester'").describe(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
        'x-amz-expected-bucket-owner?': 'string',
        'x-amz-source-expected-bucket-owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
