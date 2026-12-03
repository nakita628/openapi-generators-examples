import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  ListObjectsParams: t.Object({ Bucket: t.String() }),
  ListObjectsQuery: t.Object({
    delimiter: t.Optional(t.String()),
    'encoding-type': t.Optional(
      t.Literal('url', {
        description:
          'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
      }),
    ),
    marker: t.Optional(t.String()),
    'max-keys': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    prefix: t.Optional(t.String()),
    MaxKeys: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
  }),
  ListObjectsHeaders: t.Object({
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-request-payer': t.Optional(
      t.Literal('requester', {
        description:
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
      }),
    ),
    'x-amz-expected-bucket-owner': t.Optional(t.String()),
    'x-amz-optional-object-attributes': t.Optional(t.ArrayQuery(t.Literal('RestoreStatus'))),
  }),
  CreateBucketParams: t.Object({ Bucket: t.String() }),
  CreateBucketHeaders: t.Object({
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-acl': t.Optional(
      t.UnionEnum(['private', 'public-read', 'public-read-write', 'authenticated-read'], {
        default: undefined,
      }),
    ),
    'x-amz-grant-full-control': t.Optional(t.String()),
    'x-amz-grant-read': t.Optional(t.String()),
    'x-amz-grant-read-acp': t.Optional(t.String()),
    'x-amz-grant-write': t.Optional(t.String()),
    'x-amz-grant-write-acp': t.Optional(t.String()),
    'x-amz-bucket-object-lock-enabled': t.Optional(t.Boolean()),
    'x-amz-object-ownership': t.Optional(
      t.UnionEnum(['BucketOwnerPreferred', 'ObjectWriter', 'BucketOwnerEnforced'], {
        description:
          "<p>The container element for object ownership for a bucket's ownership controls.</p> <p>BucketOwnerPreferred - Objects uploaded to the bucket change ownership to the bucket owner if the objects are uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>ObjectWriter - The uploading account will own the object if the object is uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>BucketOwnerEnforced - Access control lists (ACLs) are disabled and no longer affect permissions. The bucket owner automatically owns and has full control over every object in the bucket. The bucket only accepts PUT requests that don't specify an ACL or bucket owner full control ACLs, such as the <code>bucket-owner-full-control</code> canned ACL or an equivalent form of this ACL expressed in the XML format.</p>",
        default: undefined,
      }),
    ),
  }),
  DeleteBucketParams: t.Object({ Bucket: t.String() }),
  DeleteBucketHeaders: t.Object({
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-expected-bucket-owner': t.Optional(t.String()),
  }),
  HeadBucketParams: t.Object({ Bucket: t.String() }),
  HeadBucketHeaders: t.Object({
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-expected-bucket-owner': t.Optional(t.String()),
  }),
  GetObjectParams: t.Object({ Bucket: t.String(), Key: t.String({ minLength: 1 }) }),
  GetObjectQuery: t.Object({
    'response-cache-control': t.Optional(t.String()),
    'response-content-disposition': t.Optional(t.String()),
    'response-content-encoding': t.Optional(t.String()),
    'response-content-language': t.Optional(t.String()),
    'response-content-type': t.Optional(t.String()),
    'response-expires': t.Optional(t.Date()),
    versionId: t.Optional(t.String()),
    partNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetObjectHeaders: t.Object({
    'x-amz-security-token': t.Optional(t.String()),
    'if-match': t.Optional(t.String()),
    'if-modified-since': t.Optional(t.Date()),
    'if-none-match': t.Optional(t.String()),
    'if-unmodified-since': t.Optional(t.Date()),
    range: t.Optional(t.String()),
    'x-amz-server-side-encryption-customer-algorithm': t.Optional(t.String()),
    'x-amz-server-side-encryption-customer-key': t.Optional(t.String()),
    'x-amz-server-side-encryption-customer-key-md5': t.Optional(t.String()),
    'x-amz-request-payer': t.Optional(
      t.Literal('requester', {
        description:
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
      }),
    ),
    'x-amz-expected-bucket-owner': t.Optional(t.String()),
    'x-amz-checksum-mode': t.Optional(t.Literal('ENABLED')),
  }),
  PutObjectParams: t.Object({ Bucket: t.String(), Key: t.String({ minLength: 1 }) }),
  PutObjectHeaders: t.Object({
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-acl': t.Optional(
      t.UnionEnum(
        [
          'private',
          'public-read',
          'public-read-write',
          'authenticated-read',
          'aws-exec-read',
          'bucket-owner-read',
          'bucket-owner-full-control',
        ],
        { default: undefined },
      ),
    ),
    'cache-control': t.Optional(t.String()),
    'content-disposition': t.Optional(t.String()),
    'content-encoding': t.Optional(t.String()),
    'content-language': t.Optional(t.String()),
    'content-length': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'content-md5': t.Optional(t.String()),
    'content-type': t.Optional(t.String()),
    'x-amz-sdk-checksum-algorithm': t.Optional(
      t.UnionEnum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'], { default: undefined }),
    ),
    'x-amz-checksum-crc32': t.Optional(t.String()),
    'x-amz-checksum-crc32c': t.Optional(t.String()),
    'x-amz-checksum-sha1': t.Optional(t.String()),
    'x-amz-checksum-sha256': t.Optional(t.String()),
    expires: t.Optional(t.Date()),
    'x-amz-grant-full-control': t.Optional(t.String()),
    'x-amz-grant-read': t.Optional(t.String()),
    'x-amz-grant-read-acp': t.Optional(t.String()),
    'x-amz-grant-write-acp': t.Optional(t.String()),
    'x-amz-server-side-encryption': t.Optional(
      t.UnionEnum(['AES256', 'aws:kms', 'aws:kms:dsse'], { default: undefined }),
    ),
    'x-amz-storage-class': t.Optional(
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
    'x-amz-website-redirect-location': t.Optional(t.String()),
    'x-amz-server-side-encryption-customer-algorithm': t.Optional(t.String()),
    'x-amz-server-side-encryption-customer-key': t.Optional(t.String()),
    'x-amz-server-side-encryption-customer-key-md5': t.Optional(t.String()),
    'x-amz-server-side-encryption-aws-kms-key-id': t.Optional(t.String()),
    'x-amz-server-side-encryption-context': t.Optional(t.String()),
    'x-amz-server-side-encryption-bucket-key-enabled': t.Optional(t.Boolean()),
    'x-amz-request-payer': t.Optional(
      t.Literal('requester', {
        description:
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
      }),
    ),
    'x-amz-tagging': t.Optional(t.String()),
    'x-amz-object-lock-mode': t.Optional(
      t.UnionEnum(['GOVERNANCE', 'COMPLIANCE'], { default: undefined }),
    ),
    'x-amz-object-lock-retain-until-date': t.Optional(t.Date()),
    'x-amz-object-lock-legal-hold': t.Optional(t.UnionEnum(['ON', 'OFF'], { default: undefined })),
    'x-amz-expected-bucket-owner': t.Optional(t.String()),
  }),
  DeleteObjectParams: t.Object({ Bucket: t.String(), Key: t.String({ minLength: 1 }) }),
  DeleteObjectQuery: t.Object({ versionId: t.Optional(t.String()) }),
  DeleteObjectHeaders: t.Object({
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-mfa': t.Optional(t.String()),
    'x-amz-request-payer': t.Optional(
      t.Literal('requester', {
        description:
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
      }),
    ),
    'x-amz-bypass-governance-retention': t.Optional(t.Boolean()),
    'x-amz-expected-bucket-owner': t.Optional(t.String()),
  }),
  HeadObjectParams: t.Object({ Bucket: t.String(), Key: t.String({ minLength: 1 }) }),
  HeadObjectQuery: t.Object({
    versionId: t.Optional(t.String()),
    partNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  HeadObjectHeaders: t.Object({
    'x-amz-security-token': t.Optional(t.String()),
    'if-match': t.Optional(t.String()),
    'if-modified-since': t.Optional(t.Date()),
    'if-none-match': t.Optional(t.String()),
    'if-unmodified-since': t.Optional(t.Date()),
    range: t.Optional(t.String()),
    'x-amz-server-side-encryption-customer-algorithm': t.Optional(t.String()),
    'x-amz-server-side-encryption-customer-key': t.Optional(t.String()),
    'x-amz-server-side-encryption-customer-key-md5': t.Optional(t.String()),
    'x-amz-request-payer': t.Optional(
      t.Literal('requester', {
        description:
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
      }),
    ),
    'x-amz-expected-bucket-owner': t.Optional(t.String()),
    'x-amz-checksum-mode': t.Optional(t.Literal('ENABLED')),
  }),
  ListBucketsHeaders: t.Object({ 'x-amz-security-token': t.Optional(t.String()) }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
