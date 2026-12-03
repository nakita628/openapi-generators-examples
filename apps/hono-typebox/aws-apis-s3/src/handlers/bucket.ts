import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ObjectAttributesSchema, OptionalObjectAttributesSchema } from '../components'

export const bucketHandler = new Hono()
  .get(
    '/:Bucket/:Key#uploadId',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'max-parts': Type.Optional(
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
        'part-number-marker': Type.Optional(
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
        uploadId: Type.String(),
        MaxParts: Type.Optional(Type.String()),
        PartNumberMarker: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-algorithm': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key-md5': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Bucket/:Key#uploadId',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator('query', Type.Object({ uploadId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-checksum-crc32': Type.Optional(Type.String()),
        'x-amz-checksum-crc32c': Type.Optional(Type.String()),
        'x-amz-checksum-sha1': Type.Optional(Type.String()),
        'x-amz-checksum-sha256': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-algorithm': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key-md5': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket/:Key#uploadId',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator('query', Type.Object({ uploadId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#x-amz-copy-source',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-acl': Type.Optional(
          Type.Union([
            Type.Literal('private'),
            Type.Literal('public-read'),
            Type.Literal('public-read-write'),
            Type.Literal('authenticated-read'),
            Type.Literal('aws-exec-read'),
            Type.Literal('bucket-owner-read'),
            Type.Literal('bucket-owner-full-control'),
          ]),
        ),
        'cache-control': Type.Optional(Type.String()),
        'x-amz-checksum-algorithm': Type.Optional(
          Type.Union([
            Type.Literal('CRC32'),
            Type.Literal('CRC32C'),
            Type.Literal('SHA1'),
            Type.Literal('SHA256'),
          ]),
        ),
        'content-disposition': Type.Optional(Type.String()),
        'content-encoding': Type.Optional(Type.String()),
        'content-language': Type.Optional(Type.String()),
        'content-type': Type.Optional(Type.String()),
        'x-amz-copy-source': Type.String({ pattern: '\\/.+\\/.+' }),
        'x-amz-copy-source-if-match': Type.Optional(Type.String()),
        'x-amz-copy-source-if-modified-since': Type.Optional(Type.String({ format: 'date-time' })),
        'x-amz-copy-source-if-none-match': Type.Optional(Type.String()),
        'x-amz-copy-source-if-unmodified-since': Type.Optional(
          Type.String({ format: 'date-time' }),
        ),
        expires: Type.Optional(Type.String({ format: 'date-time' })),
        'x-amz-grant-full-control': Type.Optional(Type.String()),
        'x-amz-grant-read': Type.Optional(Type.String()),
        'x-amz-grant-read-acp': Type.Optional(Type.String()),
        'x-amz-grant-write-acp': Type.Optional(Type.String()),
        'x-amz-metadata-directive': Type.Optional(
          Type.Union([Type.Literal('COPY'), Type.Literal('REPLACE')]),
        ),
        'x-amz-tagging-directive': Type.Optional(
          Type.Union([Type.Literal('COPY'), Type.Literal('REPLACE')]),
        ),
        'x-amz-server-side-encryption': Type.Optional(
          Type.Union([
            Type.Literal('AES256'),
            Type.Literal('aws:kms'),
            Type.Literal('aws:kms:dsse'),
          ]),
        ),
        'x-amz-storage-class': Type.Optional(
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
        'x-amz-website-redirect-location': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-algorithm': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key-md5': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-aws-kms-key-id': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-context': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-bucket-key-enabled': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'x-amz-copy-source-server-side-encryption-customer-algorithm': Type.Optional(Type.String()),
        'x-amz-copy-source-server-side-encryption-customer-key': Type.Optional(Type.String()),
        'x-amz-copy-source-server-side-encryption-customer-key-md5': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-tagging': Type.Optional(Type.String()),
        'x-amz-object-lock-mode': Type.Optional(
          Type.Union([Type.Literal('GOVERNANCE'), Type.Literal('COMPLIANCE')]),
        ),
        'x-amz-object-lock-retain-until-date': Type.Optional(Type.String({ format: 'date-time' })),
        'x-amz-object-lock-legal-hold': Type.Optional(
          Type.Union([Type.Literal('ON'), Type.Literal('OFF')]),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
        'x-amz-source-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket',
    tbValidator('param', Type.Object({ Bucket: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        delimiter: Type.Optional(Type.String()),
        'encoding-type': Type.Optional(
          Type.Literal('url', {
            description:
              'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
          }),
        ),
        marker: Type.Optional(Type.String()),
        'max-keys': Type.Optional(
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
        prefix: Type.Optional(Type.String()),
        MaxKeys: Type.Optional(Type.String()),
        Marker: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
        'x-amz-optional-object-attributes': Type.Optional(
          Type.Array(OptionalObjectAttributesSchema),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket',
    tbValidator('param', Type.Object({ Bucket: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-acl': Type.Optional(
          Type.Union([
            Type.Literal('private'),
            Type.Literal('public-read'),
            Type.Literal('public-read-write'),
            Type.Literal('authenticated-read'),
          ]),
        ),
        'x-amz-grant-full-control': Type.Optional(Type.String()),
        'x-amz-grant-read': Type.Optional(Type.String()),
        'x-amz-grant-read-acp': Type.Optional(Type.String()),
        'x-amz-grant-write': Type.Optional(Type.String()),
        'x-amz-grant-write-acp': Type.Optional(Type.String()),
        'x-amz-bucket-object-lock-enabled': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'x-amz-object-ownership': Type.Optional(
          Type.Union(
            [
              Type.Literal('BucketOwnerPreferred'),
              Type.Literal('ObjectWriter'),
              Type.Literal('BucketOwnerEnforced'),
            ],
            {
              description:
                "<p>The container element for object ownership for a bucket's ownership controls.</p> <p>BucketOwnerPreferred - Objects uploaded to the bucket change ownership to the bucket owner if the objects are uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>ObjectWriter - The uploading account will own the object if the object is uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>BucketOwnerEnforced - Access control lists (ACLs) are disabled and no longer affect permissions. The bucket owner automatically owns and has full control over every object in the bucket. The bucket only accepts PUT requests that don't specify an ACL or bucket owner full control ACLs, such as the <code>bucket-owner-full-control</code> canned ACL or an equivalent form of this ACL expressed in the XML format.</p>",
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket',
    tbValidator('param', Type.Object({ Bucket: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:Bucket',
    tbValidator('param', Type.Object({ Bucket: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Bucket/:Key#uploads',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator('query', Type.Object({ uploads: Type.Literal(true) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-acl': Type.Optional(
          Type.Union([
            Type.Literal('private'),
            Type.Literal('public-read'),
            Type.Literal('public-read-write'),
            Type.Literal('authenticated-read'),
            Type.Literal('aws-exec-read'),
            Type.Literal('bucket-owner-read'),
            Type.Literal('bucket-owner-full-control'),
          ]),
        ),
        'cache-control': Type.Optional(Type.String()),
        'content-disposition': Type.Optional(Type.String()),
        'content-encoding': Type.Optional(Type.String()),
        'content-language': Type.Optional(Type.String()),
        'content-type': Type.Optional(Type.String()),
        expires: Type.Optional(Type.String({ format: 'date-time' })),
        'x-amz-grant-full-control': Type.Optional(Type.String()),
        'x-amz-grant-read': Type.Optional(Type.String()),
        'x-amz-grant-read-acp': Type.Optional(Type.String()),
        'x-amz-grant-write-acp': Type.Optional(Type.String()),
        'x-amz-server-side-encryption': Type.Optional(
          Type.Union([
            Type.Literal('AES256'),
            Type.Literal('aws:kms'),
            Type.Literal('aws:kms:dsse'),
          ]),
        ),
        'x-amz-storage-class': Type.Optional(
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
        'x-amz-website-redirect-location': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-algorithm': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key-md5': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-aws-kms-key-id': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-context': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-bucket-key-enabled': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-tagging': Type.Optional(Type.String()),
        'x-amz-object-lock-mode': Type.Optional(
          Type.Union([Type.Literal('GOVERNANCE'), Type.Literal('COMPLIANCE')]),
        ),
        'x-amz-object-lock-retain-until-date': Type.Optional(Type.String({ format: 'date-time' })),
        'x-amz-object-lock-legal-hold': Type.Optional(
          Type.Union([Type.Literal('ON'), Type.Literal('OFF')]),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
        'x-amz-checksum-algorithm': Type.Optional(
          Type.Union([
            Type.Literal('CRC32'),
            Type.Literal('CRC32C'),
            Type.Literal('SHA1'),
            Type.Literal('SHA256'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'response-cache-control': Type.Optional(Type.String()),
        'response-content-disposition': Type.Optional(Type.String()),
        'response-content-encoding': Type.Optional(Type.String()),
        'response-content-language': Type.Optional(Type.String()),
        'response-content-type': Type.Optional(Type.String()),
        'response-expires': Type.Optional(Type.String({ format: 'date-time' })),
        versionId: Type.Optional(Type.String()),
        partNumber: Type.Optional(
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
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'if-match': Type.Optional(Type.String()),
        'if-modified-since': Type.Optional(Type.String({ format: 'date-time' })),
        'if-none-match': Type.Optional(Type.String()),
        'if-unmodified-since': Type.Optional(Type.String({ format: 'date-time' })),
        range: Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-algorithm': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key-md5': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
        'x-amz-checksum-mode': Type.Optional(Type.Literal('ENABLED')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-acl': Type.Optional(
          Type.Union([
            Type.Literal('private'),
            Type.Literal('public-read'),
            Type.Literal('public-read-write'),
            Type.Literal('authenticated-read'),
            Type.Literal('aws-exec-read'),
            Type.Literal('bucket-owner-read'),
            Type.Literal('bucket-owner-full-control'),
          ]),
        ),
        'cache-control': Type.Optional(Type.String()),
        'content-disposition': Type.Optional(Type.String()),
        'content-encoding': Type.Optional(Type.String()),
        'content-language': Type.Optional(Type.String()),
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
        'content-md5': Type.Optional(Type.String()),
        'content-type': Type.Optional(Type.String()),
        'x-amz-sdk-checksum-algorithm': Type.Optional(
          Type.Union([
            Type.Literal('CRC32'),
            Type.Literal('CRC32C'),
            Type.Literal('SHA1'),
            Type.Literal('SHA256'),
          ]),
        ),
        'x-amz-checksum-crc32': Type.Optional(Type.String()),
        'x-amz-checksum-crc32c': Type.Optional(Type.String()),
        'x-amz-checksum-sha1': Type.Optional(Type.String()),
        'x-amz-checksum-sha256': Type.Optional(Type.String()),
        expires: Type.Optional(Type.String({ format: 'date-time' })),
        'x-amz-grant-full-control': Type.Optional(Type.String()),
        'x-amz-grant-read': Type.Optional(Type.String()),
        'x-amz-grant-read-acp': Type.Optional(Type.String()),
        'x-amz-grant-write-acp': Type.Optional(Type.String()),
        'x-amz-server-side-encryption': Type.Optional(
          Type.Union([
            Type.Literal('AES256'),
            Type.Literal('aws:kms'),
            Type.Literal('aws:kms:dsse'),
          ]),
        ),
        'x-amz-storage-class': Type.Optional(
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
        'x-amz-website-redirect-location': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-algorithm': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key-md5': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-aws-kms-key-id': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-context': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-bucket-key-enabled': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-tagging': Type.Optional(Type.String()),
        'x-amz-object-lock-mode': Type.Optional(
          Type.Union([Type.Literal('GOVERNANCE'), Type.Literal('COMPLIANCE')]),
        ),
        'x-amz-object-lock-retain-until-date': Type.Optional(Type.String({ format: 'date-time' })),
        'x-amz-object-lock-legal-hold': Type.Optional(
          Type.Union([Type.Literal('ON'), Type.Literal('OFF')]),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket/:Key',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator('query', Type.Object({ versionId: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-mfa': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-bypass-governance-retention': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:Bucket/:Key',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        versionId: Type.Optional(Type.String()),
        partNumber: Type.Optional(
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
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'if-match': Type.Optional(Type.String()),
        'if-modified-since': Type.Optional(Type.String({ format: 'date-time' })),
        'if-none-match': Type.Optional(Type.String()),
        'if-unmodified-since': Type.Optional(Type.String({ format: 'date-time' })),
        range: Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-algorithm': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key-md5': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
        'x-amz-checksum-mode': Type.Optional(Type.Literal('ENABLED')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#tagging',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ versionId: Type.Optional(Type.String()), tagging: Type.Literal(true) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#tagging',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ versionId: Type.Optional(Type.String()), tagging: Type.Literal(true) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'content-md5': Type.Optional(Type.String()),
        'x-amz-sdk-checksum-algorithm': Type.Optional(
          Type.Union([
            Type.Literal('CRC32'),
            Type.Literal('CRC32C'),
            Type.Literal('SHA1'),
            Type.Literal('SHA256'),
          ]),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket/:Key#tagging',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ versionId: Type.Optional(Type.String()), tagging: Type.Literal(true) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#acl',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ versionId: Type.Optional(Type.String()), acl: Type.Literal(true) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#acl',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ versionId: Type.Optional(Type.String()), acl: Type.Literal(true) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-acl': Type.Optional(
          Type.Union([
            Type.Literal('private'),
            Type.Literal('public-read'),
            Type.Literal('public-read-write'),
            Type.Literal('authenticated-read'),
            Type.Literal('aws-exec-read'),
            Type.Literal('bucket-owner-read'),
            Type.Literal('bucket-owner-full-control'),
          ]),
        ),
        'content-md5': Type.Optional(Type.String()),
        'x-amz-sdk-checksum-algorithm': Type.Optional(
          Type.Union([
            Type.Literal('CRC32'),
            Type.Literal('CRC32C'),
            Type.Literal('SHA1'),
            Type.Literal('SHA256'),
          ]),
        ),
        'x-amz-grant-full-control': Type.Optional(Type.String()),
        'x-amz-grant-read': Type.Optional(Type.String()),
        'x-amz-grant-read-acp': Type.Optional(Type.String()),
        'x-amz-grant-write': Type.Optional(Type.String()),
        'x-amz-grant-write-acp': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#attributes&x-amz-object-attributes',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ versionId: Type.Optional(Type.String()), attributes: Type.Literal(true) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-max-parts': Type.Optional(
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
        'x-amz-part-number-marker': Type.Optional(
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
        'x-amz-server-side-encryption-customer-algorithm': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key-md5': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
        'x-amz-object-attributes': Type.Array(ObjectAttributesSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#legal-hold',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ versionId: Type.Optional(Type.String()), 'legal-hold': Type.Literal(true) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#legal-hold',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ versionId: Type.Optional(Type.String()), 'legal-hold': Type.Literal(true) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'content-md5': Type.Optional(Type.String()),
        'x-amz-sdk-checksum-algorithm': Type.Optional(
          Type.Union([
            Type.Literal('CRC32'),
            Type.Literal('CRC32C'),
            Type.Literal('SHA1'),
            Type.Literal('SHA256'),
          ]),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#retention',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ versionId: Type.Optional(Type.String()), retention: Type.Literal(true) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#retention',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ versionId: Type.Optional(Type.String()), retention: Type.Literal(true) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-bypass-governance-retention': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'content-md5': Type.Optional(Type.String()),
        'x-amz-sdk-checksum-algorithm': Type.Optional(
          Type.Union([
            Type.Literal('CRC32'),
            Type.Literal('CRC32C'),
            Type.Literal('SHA1'),
            Type.Literal('SHA256'),
          ]),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Bucket/:Key#torrent',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator('query', Type.Object({ torrent: Type.Literal(true) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Bucket/:Key#restore',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ versionId: Type.Optional(Type.String()), restore: Type.Literal(true) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-sdk-checksum-algorithm': Type.Optional(
          Type.Union([
            Type.Literal('CRC32'),
            Type.Literal('CRC32C'),
            Type.Literal('SHA1'),
            Type.Literal('SHA256'),
          ]),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Bucket/:Key#select&select-type=2',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ select: Type.Literal(true), 'select-type': Type.Literal('2') }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-algorithm': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key-md5': Type.Optional(Type.String()),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#partNumber&uploadId',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        partNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        uploadId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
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
        'content-md5': Type.Optional(Type.String()),
        'x-amz-sdk-checksum-algorithm': Type.Optional(
          Type.Union([
            Type.Literal('CRC32'),
            Type.Literal('CRC32C'),
            Type.Literal('SHA1'),
            Type.Literal('SHA256'),
          ]),
        ),
        'x-amz-checksum-crc32': Type.Optional(Type.String()),
        'x-amz-checksum-crc32c': Type.Optional(Type.String()),
        'x-amz-checksum-sha1': Type.Optional(Type.String()),
        'x-amz-checksum-sha256': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-algorithm': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key-md5': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket/:Key#x-amz-copy-source&partNumber&uploadId',
    tbValidator(
      'param',
      Type.Object({ Bucket: Type.String(), Key: Type.String({ minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        partNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        uploadId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-copy-source': Type.String({ pattern: '\\/.+\\/.+' }),
        'x-amz-copy-source-if-match': Type.Optional(Type.String()),
        'x-amz-copy-source-if-modified-since': Type.Optional(Type.String({ format: 'date-time' })),
        'x-amz-copy-source-if-none-match': Type.Optional(Type.String()),
        'x-amz-copy-source-if-unmodified-since': Type.Optional(
          Type.String({ format: 'date-time' }),
        ),
        'x-amz-copy-source-range': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-algorithm': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key': Type.Optional(Type.String()),
        'x-amz-server-side-encryption-customer-key-md5': Type.Optional(Type.String()),
        'x-amz-copy-source-server-side-encryption-customer-algorithm': Type.Optional(Type.String()),
        'x-amz-copy-source-server-side-encryption-customer-key': Type.Optional(Type.String()),
        'x-amz-copy-source-server-side-encryption-customer-key-md5': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
        'x-amz-source-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
