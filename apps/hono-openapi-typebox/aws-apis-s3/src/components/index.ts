import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AbortMultipartUploadOutputSchema = Type.Object(
  {},
  { ref: 'AbortMultipartUploadOutput', examples: [{}] },
)

export type AbortMultipartUploadOutput = Static<typeof AbortMultipartUploadOutputSchema>

export const NoSuchUploadSchema = Type.Any({ ref: 'NoSuchUpload' })

export type NoSuchUpload = Static<typeof NoSuchUploadSchema>

export const LocationSchema = Type.String({ ref: 'Location' })

export type Location = Static<typeof LocationSchema>

export const BucketNameSchema = Type.String({ ref: 'BucketName' })

export type BucketName = Static<typeof BucketNameSchema>

export const ObjectKeySchema = Type.String({ ref: 'ObjectKey', minLength: 1 })

export type ObjectKey = Static<typeof ObjectKeySchema>

export const ETagSchema = Type.String({ ref: 'ETag' })

export type ETag = Static<typeof ETagSchema>

export const ChecksumCRC32Schema = Type.String({ ref: 'ChecksumCRC32' })

export type ChecksumCRC32 = Static<typeof ChecksumCRC32Schema>

export const ChecksumCRC32CSchema = Type.String({ ref: 'ChecksumCRC32C' })

export type ChecksumCRC32C = Static<typeof ChecksumCRC32CSchema>

export const ChecksumSHA1Schema = Type.String({ ref: 'ChecksumSHA1' })

export type ChecksumSHA1 = Static<typeof ChecksumSHA1Schema>

export const ChecksumSHA256Schema = Type.String({ ref: 'ChecksumSHA256' })

export type ChecksumSHA256 = Static<typeof ChecksumSHA256Schema>

export const CompleteMultipartUploadOutputSchema = Type.Object(
  {
    Location: Type.Optional(
      Type.Intersect([
        LocationSchema,
        Type.Any({ description: 'The URI that identifies the newly created object.' }),
      ]),
    ),
    Bucket: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({
          description:
            '<p>The name of the bucket that contains the newly created object. Does not return the access point ARN or access point alias if used.</p> <p>When using this action with an access point, you must direct requests to the access point hostname. The access point hostname takes the form <i>AccessPointName</i>-<i>AccountId</i>.s3-accesspoint.<i>Region</i>.amazonaws.com. When using this action with an access point through the Amazon Web Services SDKs, you provide the access point ARN in place of the bucket name. For more information about access point ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-access-points.html">Using access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>When you use this action with Amazon S3 on Outposts, you must direct requests to the S3 on Outposts hostname. The S3 on Outposts hostname takes the form <code> <i>AccessPointName</i>-<i>AccountId</i>.<i>outpostID</i>.s3-outposts.<i>Region</i>.amazonaws.com</code>. When you use this action with S3 on Outposts through the Amazon Web Services SDKs, you provide the Outposts access point ARN in place of the bucket name. For more information about S3 on Outposts ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3onOutposts.html">What is S3 on Outposts?</a> in the <i>Amazon S3 User Guide</i>.</p>',
        }),
      ]),
    ),
    Key: Type.Optional(
      Type.Intersect([
        ObjectKeySchema,
        Type.Any({ description: 'The object key of the newly created object.' }),
      ]),
    ),
    ETag: Type.Optional(
      Type.Intersect([
        ETagSchema,
        Type.Any({
          description:
            'Entity tag that identifies the newly created object\'s data. Objects with different object data will have different entity tags. The entity tag is an opaque string. The entity tag may or may not be an MD5 digest of the object data. If the entity tag is not an MD5 digest of the object data, it will contain one or more nonhexadecimal characters and/or will consist of less than 32 or more than 32 hexadecimal digits. For more information about how the entity tag is calculated, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html">Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumCRC32: Type.Optional(
      Type.Intersect([
        ChecksumCRC32Schema,
        Type.Any({
          description:
            'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumCRC32C: Type.Optional(
      Type.Intersect([
        ChecksumCRC32CSchema,
        Type.Any({
          description:
            'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumSHA1: Type.Optional(
      Type.Intersect([
        ChecksumSHA1Schema,
        Type.Any({
          description:
            'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumSHA256: Type.Optional(
      Type.Intersect([
        ChecksumSHA256Schema,
        Type.Any({
          description:
            'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CompleteMultipartUploadOutput',
    examples: [
      {
        Bucket: 'acexamplebucket',
        ETag: '"4d9031c7644d8081c2829f4ea23c55f7-2"',
        Key: 'bigobject',
        Location: 'https://examplebucket.s3.<Region>.amazonaws.com/bigobject',
      },
    ],
  },
)

export type CompleteMultipartUploadOutput = Static<typeof CompleteMultipartUploadOutputSchema>

export const PartNumberSchema = Type.Integer({ ref: 'PartNumber' })

export type PartNumber = Static<typeof PartNumberSchema>

export const CompletedPartSchema = Type.Object(
  {
    ETag: Type.Optional(
      Type.Intersect([
        ETagSchema,
        Type.Any({ description: 'Entity tag returned when the part was uploaded.' }),
      ]),
    ),
    ChecksumCRC32: Type.Optional(
      Type.Intersect([
        ChecksumCRC32Schema,
        Type.Any({
          description:
            'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumCRC32C: Type.Optional(
      Type.Intersect([
        ChecksumCRC32CSchema,
        Type.Any({
          description:
            'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumSHA1: Type.Optional(
      Type.Intersect([
        ChecksumSHA1Schema,
        Type.Any({
          description:
            'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumSHA256: Type.Optional(
      Type.Intersect([
        ChecksumSHA256Schema,
        Type.Any({
          description:
            'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    PartNumber: Type.Optional(
      Type.Intersect([
        PartNumberSchema,
        Type.Any({
          description:
            'Part number that identifies the part. This is a positive integer between 1 and 10,000.',
        }),
      ]),
    ),
  },
  { ref: 'CompletedPart', description: 'Details of the parts that were uploaded.' },
)

export type CompletedPart = Static<typeof CompletedPartSchema>

export const CompletedPartListSchema = Type.Array(CompletedPartSchema, { ref: 'CompletedPartList' })

export type CompletedPartList = Static<typeof CompletedPartListSchema>

export const LastModifiedSchema = Type.String({ ref: 'LastModified', format: 'date-time' })

export type LastModified = Static<typeof LastModifiedSchema>

export const CopyObjectResultSchema = Type.Object(
  {
    ETag: Type.Optional(
      Type.Intersect([
        ETagSchema,
        Type.Any({
          description:
            'Returns the ETag of the new object. The ETag reflects only changes to the contents of an object, not its metadata.',
        }),
      ]),
    ),
    LastModified: Type.Optional(
      Type.Intersect([
        LastModifiedSchema,
        Type.Any({ description: 'Creation date of the object.' }),
      ]),
    ),
    ChecksumCRC32: Type.Optional(
      Type.Intersect([
        ChecksumCRC32Schema,
        Type.Any({
          description:
            'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumCRC32C: Type.Optional(
      Type.Intersect([
        ChecksumCRC32CSchema,
        Type.Any({
          description:
            'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumSHA1: Type.Optional(
      Type.Intersect([
        ChecksumSHA1Schema,
        Type.Any({
          description:
            'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumSHA256: Type.Optional(
      Type.Intersect([
        ChecksumSHA256Schema,
        Type.Any({
          description:
            'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CopyObjectResult', description: 'Container for all response elements.' },
)

export type CopyObjectResult = Static<typeof CopyObjectResultSchema>

export const CopyObjectOutputSchema = Type.Object(
  {
    CopyObjectResult: Type.Optional(
      Type.Intersect([
        CopyObjectResultSchema,
        Type.Any({ description: 'Container for all response elements.' }),
      ]),
    ),
  },
  {
    ref: 'CopyObjectOutput',
    examples: [
      {
        CopyObjectResult: {
          ETag: '"6805f2cfc46c0f04559748bb039d69ae"',
          LastModified: '2016-12-15T17:38:53.000Z',
        },
      },
    ],
  },
)

export type CopyObjectOutput = Static<typeof CopyObjectOutputSchema>

export const MetadataValueSchema = Type.String({ ref: 'MetadataValue' })

export type MetadataValue = Static<typeof MetadataValueSchema>

export const ObjectNotInActiveTierErrorSchema = Type.Any({ ref: 'ObjectNotInActiveTierError' })

export type ObjectNotInActiveTierError = Static<typeof ObjectNotInActiveTierErrorSchema>

export const CreateBucketOutputSchema = Type.Object(
  {},
  { ref: 'CreateBucketOutput', examples: [{ Location: '/examplebucket' }] },
)

export type CreateBucketOutput = Static<typeof CreateBucketOutputSchema>

export const BucketLocationConstraintSchema = Type.Union(
  [
    Type.Literal('af-south-1'),
    Type.Literal('ap-east-1'),
    Type.Literal('ap-northeast-1'),
    Type.Literal('ap-northeast-2'),
    Type.Literal('ap-northeast-3'),
    Type.Literal('ap-south-1'),
    Type.Literal('ap-southeast-1'),
    Type.Literal('ap-southeast-2'),
    Type.Literal('ap-southeast-3'),
    Type.Literal('ca-central-1'),
    Type.Literal('cn-north-1'),
    Type.Literal('cn-northwest-1'),
    Type.Literal('EU'),
    Type.Literal('eu-central-1'),
    Type.Literal('eu-north-1'),
    Type.Literal('eu-south-1'),
    Type.Literal('eu-west-1'),
    Type.Literal('eu-west-2'),
    Type.Literal('eu-west-3'),
    Type.Literal('me-south-1'),
    Type.Literal('sa-east-1'),
    Type.Literal('us-east-2'),
    Type.Literal('us-gov-east-1'),
    Type.Literal('us-gov-west-1'),
    Type.Literal('us-west-1'),
    Type.Literal('us-west-2'),
    Type.Literal('ap-south-2'),
    Type.Literal('eu-south-2'),
  ],
  { ref: 'BucketLocationConstraint' },
)

export type BucketLocationConstraint = Static<typeof BucketLocationConstraintSchema>

export const BucketAlreadyExistsSchema = Type.Any({ ref: 'BucketAlreadyExists' })

export type BucketAlreadyExists = Static<typeof BucketAlreadyExistsSchema>

export const BucketAlreadyOwnedByYouSchema = Type.Any({ ref: 'BucketAlreadyOwnedByYou' })

export type BucketAlreadyOwnedByYou = Static<typeof BucketAlreadyOwnedByYouSchema>

export const MultipartUploadIdSchema = Type.String({ ref: 'MultipartUploadId' })

export type MultipartUploadId = Static<typeof MultipartUploadIdSchema>

export const CreateMultipartUploadOutputSchema = Type.Object(
  {
    Bucket: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({
          description:
            '<p>The name of the bucket to which the multipart upload was initiated. Does not return the access point ARN or access point alias if used.</p> <p>When using this action with an access point, you must direct requests to the access point hostname. The access point hostname takes the form <i>AccessPointName</i>-<i>AccountId</i>.s3-accesspoint.<i>Region</i>.amazonaws.com. When using this action with an access point through the Amazon Web Services SDKs, you provide the access point ARN in place of the bucket name. For more information about access point ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-access-points.html">Using access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>When you use this action with Amazon S3 on Outposts, you must direct requests to the S3 on Outposts hostname. The S3 on Outposts hostname takes the form <code> <i>AccessPointName</i>-<i>AccountId</i>.<i>outpostID</i>.s3-outposts.<i>Region</i>.amazonaws.com</code>. When you use this action with S3 on Outposts through the Amazon Web Services SDKs, you provide the Outposts access point ARN in place of the bucket name. For more information about S3 on Outposts ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3onOutposts.html">What is S3 on Outposts?</a> in the <i>Amazon S3 User Guide</i>.</p>',
        }),
      ]),
    ),
    Key: Type.Optional(
      Type.Intersect([
        ObjectKeySchema,
        Type.Any({ description: 'Object key for which the multipart upload was initiated.' }),
      ]),
    ),
    UploadId: Type.Optional(
      Type.Intersect([
        MultipartUploadIdSchema,
        Type.Any({ description: 'ID for the initiated multipart upload.' }),
      ]),
    ),
  },
  {
    ref: 'CreateMultipartUploadOutput',
    examples: [
      {
        Bucket: 'examplebucket',
        Key: 'largeobject',
        UploadId:
          'ibZBv_75gd9r8lH_gqXatLdxMVpAlj6ZQjEs.OwyF3953YdwbcQnMA2BLGn8Lx12fQNICtMw5KyteFeHw.Sjng--',
      },
    ],
  },
)

export type CreateMultipartUploadOutput = Static<typeof CreateMultipartUploadOutputSchema>

export const DeleteObjectOutputSchema = Type.Object(
  {},
  { ref: 'DeleteObjectOutput', examples: [{}] },
)

export type DeleteObjectOutput = Static<typeof DeleteObjectOutputSchema>

export const DeleteObjectTaggingOutputSchema = Type.Object(
  {},
  {
    ref: 'DeleteObjectTaggingOutput',
    examples: [{ VersionId: 'ydlaNkwWm0SfKJR.T1b1fIdPRbldTYRI' }],
  },
)

export type DeleteObjectTaggingOutput = Static<typeof DeleteObjectTaggingOutputSchema>

export const ObjectVersionIdSchema = Type.String({ ref: 'ObjectVersionId' })

export type ObjectVersionId = Static<typeof ObjectVersionIdSchema>

export const DeleteMarkerSchema = Type.Boolean({ ref: 'DeleteMarker' })

export type DeleteMarker = Static<typeof DeleteMarkerSchema>

export const DeleteMarkerVersionIdSchema = Type.String({ ref: 'DeleteMarkerVersionId' })

export type DeleteMarkerVersionId = Static<typeof DeleteMarkerVersionIdSchema>

export const DeletedObjectSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        ObjectKeySchema,
        Type.Any({ description: 'The name of the deleted object.' }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        ObjectVersionIdSchema,
        Type.Any({ description: 'The version ID of the deleted object.' }),
      ]),
    ),
    DeleteMarker: Type.Optional(
      Type.Intersect([
        DeleteMarkerSchema,
        Type.Any({
          description:
            'Specifies whether the versioned object that was permanently deleted was (true) or was not (false) a delete marker. In a simple DELETE, this header indicates whether (true) or not (false) a delete marker was created.',
        }),
      ]),
    ),
    DeleteMarkerVersionId: Type.Optional(
      Type.Intersect([
        DeleteMarkerVersionIdSchema,
        Type.Any({
          description:
            'The version ID of the delete marker created as a result of the DELETE operation. If you delete a specific object version, the value returned by this header is the version ID of the object version deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeletedObject', description: 'Information about the deleted object.' },
)

export type DeletedObject = Static<typeof DeletedObjectSchema>

export const DeletedObjectsSchema = Type.Array(DeletedObjectSchema, { ref: 'DeletedObjects' })

export type DeletedObjects = Static<typeof DeletedObjectsSchema>

export const CodeSchema = Type.String({ ref: 'Code' })

export type Code = Static<typeof CodeSchema>

export const MessageSchema = Type.String({ ref: 'Message' })

export type Message = Static<typeof MessageSchema>

export const ErrorSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([ObjectKeySchema, Type.Any({ description: 'The error key.' })]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        ObjectVersionIdSchema,
        Type.Any({ description: 'The version ID of the error.' }),
      ]),
    ),
    Code: Type.Optional(
      Type.Intersect([
        CodeSchema,
        Type.Any({
          description:
            '<p>The error code is a string that uniquely identifies an error condition. It is meant to be read and understood by programs that detect and handle errors by type. The following is a list of Amazon S3 error codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/ErrorResponses.html">Error responses</a>.</p> <ul> <li> <ul> <li> <p> <i>Code:</i> AccessDenied </p> </li> <li> <p> <i>Description:</i> Access Denied</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> AccountProblem</p> </li> <li> <p> <i>Description:</i> There is a problem with your Amazon Web Services account that prevents the action from completing successfully. Contact Amazon Web Services Support for further assistance.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> AllAccessDisabled</p> </li> <li> <p> <i>Description:</i> All access to this Amazon S3 resource has been disabled. Contact Amazon Web Services Support for further assistance.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> AmbiguousGrantByEmailAddress</p> </li> <li> <p> <i>Description:</i> The email address you provided is associated with more than one account.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> AuthorizationHeaderMalformed</p> </li> <li> <p> <i>Description:</i> The authorization header you provided is invalid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>HTTP Status Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> BadDigest</p> </li> <li> <p> <i>Description:</i> The Content-MD5 you specified did not match what we received.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> BucketAlreadyExists</p> </li> <li> <p> <i>Description:</i> The requested bucket name is not available. The bucket namespace is shared by all users of the system. Please select a different name and try again.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> BucketAlreadyOwnedByYou</p> </li> <li> <p> <i>Description:</i> The bucket you tried to create already exists, and you own it. Amazon S3 returns this error in all Amazon Web Services Regions except in the North Virginia Region. For legacy compatibility, if you re-create an existing bucket that you already own in the North Virginia Region, Amazon S3 returns 200 OK and resets the bucket access control lists (ACLs).</p> </li> <li> <p> <i>Code:</i> 409 Conflict (in all Regions except the North Virginia Region) </p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> BucketNotEmpty</p> </li> <li> <p> <i>Description:</i> The bucket you tried to delete is not empty.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> CredentialsNotSupported</p> </li> <li> <p> <i>Description:</i> This request does not support credentials.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> CrossLocationLoggingProhibited</p> </li> <li> <p> <i>Description:</i> Cross-location logging not allowed. Buckets in one geographic location cannot log information to a bucket in another location.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> EntityTooSmall</p> </li> <li> <p> <i>Description:</i> Your proposed upload is smaller than the minimum allowed object size.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> EntityTooLarge</p> </li> <li> <p> <i>Description:</i> Your proposed upload exceeds the maximum allowed object size.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> ExpiredToken</p> </li> <li> <p> <i>Description:</i> The provided token has expired.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> IllegalVersioningConfigurationException </p> </li> <li> <p> <i>Description:</i> Indicates that the versioning configuration specified in the request is invalid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> IncompleteBody</p> </li> <li> <p> <i>Description:</i> You did not provide the number of bytes specified by the Content-Length HTTP header</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> IncorrectNumberOfFilesInPostRequest</p> </li> <li> <p> <i>Description:</i> POST requires exactly one file upload per request.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InlineDataTooLarge</p> </li> <li> <p> <i>Description:</i> Inline data exceeds the maximum allowed size.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InternalError</p> </li> <li> <p> <i>Description:</i> We encountered an internal error. Please try again.</p> </li> <li> <p> <i>HTTP Status Code:</i> 500 Internal Server Error</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Server</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidAccessKeyId</p> </li> <li> <p> <i>Description:</i> The Amazon Web Services access key ID you provided does not exist in our records.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidAddressingHeader</p> </li> <li> <p> <i>Description:</i> You must specify the Anonymous role.</p> </li> <li> <p> <i>HTTP Status Code:</i> N/A</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidArgument</p> </li> <li> <p> <i>Description:</i> Invalid Argument</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidBucketName</p> </li> <li> <p> <i>Description:</i> The specified bucket is not valid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidBucketState</p> </li> <li> <p> <i>Description:</i> The request is not valid with the current state of the bucket.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidDigest</p> </li> <li> <p> <i>Description:</i> The Content-MD5 you specified is not valid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidEncryptionAlgorithmError</p> </li> <li> <p> <i>Description:</i> The encryption request you specified is not valid. The valid value is AES256.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidLocationConstraint</p> </li> <li> <p> <i>Description:</i> The specified location constraint is not valid. For more information about Regions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingBucket.html#access-bucket-intro">How to Select a Region for Your Buckets</a>. </p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidObjectState</p> </li> <li> <p> <i>Description:</i> The action is not valid for the current state of the object.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidPart</p> </li> <li> <p> <i>Description:</i> One or more of the specified parts could not be found. The part might not have been uploaded, or the specified entity tag might not have matched the part\'s entity tag.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidPartOrder</p> </li> <li> <p> <i>Description:</i> The list of parts was not in ascending order. Parts list must be specified in order by part number.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidPayer</p> </li> <li> <p> <i>Description:</i> All access to this object has been disabled. Please contact Amazon Web Services Support for further assistance.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidPolicyDocument</p> </li> <li> <p> <i>Description:</i> The content of the form does not meet the conditions specified in the policy document.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRange</p> </li> <li> <p> <i>Description:</i> The requested range cannot be satisfied.</p> </li> <li> <p> <i>HTTP Status Code:</i> 416 Requested Range Not Satisfiable</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Please use <code>AWS4-HMAC-SHA256</code>.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> SOAP requests must be made over an HTTPS connection.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Acceleration is not supported for buckets with non-DNS compliant names.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Acceleration is not supported for buckets with periods (.) in their names.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Accelerate endpoint only supports virtual style requests.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Accelerate is not configured on this bucket.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Accelerate is disabled on this bucket.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Acceleration is not supported on this bucket. Contact Amazon Web Services Support for more information.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Acceleration cannot be enabled on this bucket. Contact Amazon Web Services Support for more information.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidSecurity</p> </li> <li> <p> <i>Description:</i> The provided security credentials are not valid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidSOAPRequest</p> </li> <li> <p> <i>Description:</i> The SOAP request body is invalid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidStorageClass</p> </li> <li> <p> <i>Description:</i> The storage class you specified is not valid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidTargetBucketForLogging</p> </li> <li> <p> <i>Description:</i> The target bucket for logging does not exist, is not owned by you, or does not have the appropriate grants for the log-delivery group. </p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidToken</p> </li> <li> <p> <i>Description:</i> The provided token is malformed or otherwise invalid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidURI</p> </li> <li> <p> <i>Description:</i> Couldn\'t parse the specified URI.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> KeyTooLongError</p> </li> <li> <p> <i>Description:</i> Your key is too long.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MalformedACLError</p> </li> <li> <p> <i>Description:</i> The XML you provided was not well-formed or did not validate against our published schema.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MalformedPOSTRequest </p> </li> <li> <p> <i>Description:</i> The body of your POST request is not well-formed multipart/form-data.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MalformedXML</p> </li> <li> <p> <i>Description:</i> This happens when the user sends malformed XML (XML that doesn\'t conform to the published XSD) for the configuration. The error message is, "The XML you provided was not well-formed or did not validate against our published schema." </p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MaxMessageLengthExceeded</p> </li> <li> <p> <i>Description:</i> Your request was too big.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MaxPostPreDataLengthExceededError</p> </li> <li> <p> <i>Description:</i> Your POST request fields preceding the upload file were too large.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MetadataTooLarge</p> </li> <li> <p> <i>Description:</i> Your metadata headers exceed the maximum allowed metadata size.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MethodNotAllowed</p> </li> <li> <p> <i>Description:</i> The specified method is not allowed against this resource.</p> </li> <li> <p> <i>HTTP Status Code:</i> 405 Method Not Allowed</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingAttachment</p> </li> <li> <p> <i>Description:</i> A SOAP attachment was expected, but none were found.</p> </li> <li> <p> <i>HTTP Status Code:</i> N/A</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingContentLength</p> </li> <li> <p> <i>Description:</i> You must provide the Content-Length HTTP header.</p> </li> <li> <p> <i>HTTP Status Code:</i> 411 Length Required</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingRequestBodyError</p> </li> <li> <p> <i>Description:</i> This happens when the user sends an empty XML document as a request. The error message is, "Request body is empty." </p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingSecurityElement</p> </li> <li> <p> <i>Description:</i> The SOAP 1.1 request is missing a security element.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingSecurityHeader</p> </li> <li> <p> <i>Description:</i> Your request is missing a required header.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoLoggingStatusForKey</p> </li> <li> <p> <i>Description:</i> There is no such thing as a logging status subresource for a key.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchBucket</p> </li> <li> <p> <i>Description:</i> The specified bucket does not exist.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchBucketPolicy</p> </li> <li> <p> <i>Description:</i> The specified bucket does not have a bucket policy.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchKey</p> </li> <li> <p> <i>Description:</i> The specified key does not exist.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchLifecycleConfiguration</p> </li> <li> <p> <i>Description:</i> The lifecycle configuration does not exist. </p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchUpload</p> </li> <li> <p> <i>Description:</i> The specified multipart upload does not exist. The upload ID might be invalid, or the multipart upload might have been aborted or completed.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchVersion </p> </li> <li> <p> <i>Description:</i> Indicates that the version ID specified in the request does not match an existing version.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NotImplemented</p> </li> <li> <p> <i>Description:</i> A header you provided implies functionality that is not implemented.</p> </li> <li> <p> <i>HTTP Status Code:</i> 501 Not Implemented</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Server</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NotSignedUp</p> </li> <li> <p> <i>Description:</i> Your account is not signed up for the Amazon S3 service. You must sign up before you can use Amazon S3. You can sign up at the following URL: <a href="http://aws.amazon.com/s3">Amazon S3</a> </p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> OperationAborted</p> </li> <li> <p> <i>Description:</i> A conflicting conditional action is currently in progress against this resource. Try again.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> PermanentRedirect</p> </li> <li> <p> <i>Description:</i> The bucket you are attempting to access must be addressed using the specified endpoint. Send all future requests to this endpoint.</p> </li> <li> <p> <i>HTTP Status Code:</i> 301 Moved Permanently</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> PreconditionFailed</p> </li> <li> <p> <i>Description:</i> At least one of the preconditions you specified did not hold.</p> </li> <li> <p> <i>HTTP Status Code:</i> 412 Precondition Failed</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> Redirect</p> </li> <li> <p> <i>Description:</i> Temporary redirect.</p> </li> <li> <p> <i>HTTP Status Code:</i> 307 Moved Temporarily</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RestoreAlreadyInProgress</p> </li> <li> <p> <i>Description:</i> Object restore is already in progress.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RequestIsNotMultiPartContent</p> </li> <li> <p> <i>Description:</i> Bucket POST must be of the enclosure-type multipart/form-data.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RequestTimeout</p> </li> <li> <p> <i>Description:</i> Your socket connection to the server was not read from or written to within the timeout period.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RequestTimeTooSkewed</p> </li> <li> <p> <i>Description:</i> The difference between the request time and the server\'s time is too large.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RequestTorrentOfBucketError</p> </li> <li> <p> <i>Description:</i> Requesting the torrent file of a bucket is not permitted.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> SignatureDoesNotMatch</p> </li> <li> <p> <i>Description:</i> The request signature we calculated does not match the signature you provided. Check your Amazon Web Services secret access key and signing method. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RESTAuthentication.html">REST Authentication</a> and <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/SOAPAuthentication.html">SOAP Authentication</a> for details.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> ServiceUnavailable</p> </li> <li> <p> <i>Description:</i> Service is unable to handle request.</p> </li> <li> <p> <i>HTTP Status Code:</i> 503 Service Unavailable</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Server</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> SlowDown</p> </li> <li> <p> <i>Description:</i> Reduce your request rate.</p> </li> <li> <p> <i>HTTP Status Code:</i> 503 Slow Down</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Server</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> TemporaryRedirect</p> </li> <li> <p> <i>Description:</i> You are being redirected to the bucket while DNS updates.</p> </li> <li> <p> <i>HTTP Status Code:</i> 307 Moved Temporarily</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> TokenRefreshRequired</p> </li> <li> <p> <i>Description:</i> The provided token must be refreshed.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> TooManyBuckets</p> </li> <li> <p> <i>Description:</i> You have attempted to create more buckets than allowed.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> UnexpectedContent</p> </li> <li> <p> <i>Description:</i> This request does not support content.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> UnresolvableGrantByEmailAddress</p> </li> <li> <p> <i>Description:</i> The email address you provided does not match any account on record.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> UserKeyMustBeSpecified</p> </li> <li> <p> <i>Description:</i> The bucket POST must contain the specified field name. If it is specified, check the order of the fields.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> </ul> <p/>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            "The error message contains a generic description of the error condition in English. It is intended for a human audience. Simple programs display the message directly to the end user if they encounter an error condition they don't know how or don't care to handle. Sophisticated programs with more exhaustive error handling and proper internationalization are more likely to ignore the error message.",
        }),
      ]),
    ),
  },
  { ref: 'Error', description: 'Container for all error elements.' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorsSchema = Type.Array(ErrorSchema, { ref: 'Errors' })

export type Errors = Static<typeof ErrorsSchema>

export const DeleteObjectsOutputSchema = Type.Object(
  {
    Deleted: Type.Optional(
      Type.Intersect([
        DeletedObjectsSchema,
        Type.Any({
          description:
            'Container element for a successful delete. It identifies the object that was successfully deleted.',
        }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        ErrorsSchema,
        Type.Any({
          description:
            'Container for a failed delete action that describes the object that Amazon S3 attempted to delete and the error it encountered.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteObjectsOutput',
    examples: [
      {
        Deleted: [
          { Key: 'HappyFace.jpg', VersionId: 'yoz3HB.ZhCS_tKVEmIOr7qYyyAaZSKVd' },
          { Key: 'HappyFace.jpg', VersionId: '2LWg7lQLnY41.maGB5Z6SWW.dcq0vx7b' },
        ],
      },
    ],
  },
)

export type DeleteObjectsOutput = Static<typeof DeleteObjectsOutputSchema>

export const ObjectIdentifierSchema = Type.Object(
  {
    Key: Type.Intersect([
      ObjectKeySchema,
      Type.Any({
        description:
          '<p>Key name of the object.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
      }),
    ]),
    VersionId: Type.Optional(
      Type.Intersect([
        ObjectVersionIdSchema,
        Type.Any({ description: 'VersionId for the specific version of the object to delete.' }),
      ]),
    ),
  },
  {
    ref: 'ObjectIdentifier',
    description: 'Object Identifier is unique value to identify objects.',
  },
)

export type ObjectIdentifier = Static<typeof ObjectIdentifierSchema>

export const ObjectIdentifierListSchema = Type.Array(ObjectIdentifierSchema, {
  ref: 'ObjectIdentifierList',
})

export type ObjectIdentifierList = Static<typeof ObjectIdentifierListSchema>

export const QuietSchema = Type.Boolean({ ref: 'Quiet' })

export type Quiet = Static<typeof QuietSchema>

export const BucketAccelerateStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Suspended')],
  { ref: 'BucketAccelerateStatus' },
)

export type BucketAccelerateStatus = Static<typeof BucketAccelerateStatusSchema>

export const GetBucketAccelerateConfigurationOutputSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        BucketAccelerateStatusSchema,
        Type.Any({ description: 'The accelerate configuration of the bucket.' }),
      ]),
    ),
  },
  { ref: 'GetBucketAccelerateConfigurationOutput' },
)

export type GetBucketAccelerateConfigurationOutput = Static<
  typeof GetBucketAccelerateConfigurationOutputSchema
>

export const DisplayNameSchema = Type.String({ ref: 'DisplayName' })

export type DisplayName = Static<typeof DisplayNameSchema>

export const IDSchema = Type.String({ ref: 'ID' })

export type ID = Static<typeof IDSchema>

export const OwnerSchema = Type.Object(
  {
    DisplayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({
          description:
            '<p>Container for the display name of the owner. This value is only supported in the following Amazon Web Services Regions:</p> <ul> <li> <p>US East (N. Virginia)</p> </li> <li> <p>US West (N. California)</p> </li> <li> <p>US West (Oregon)</p> </li> <li> <p>Asia Pacific (Singapore)</p> </li> <li> <p>Asia Pacific (Sydney)</p> </li> <li> <p>Asia Pacific (Tokyo)</p> </li> <li> <p>Europe (Ireland)</p> </li> <li> <p>South America (São Paulo)</p> </li> </ul>',
        }),
      ]),
    ),
    ID: Type.Optional(
      Type.Intersect([IDSchema, Type.Any({ description: 'Container for the ID of the owner.' })]),
    ),
  },
  { ref: 'Owner', description: "Container for the owner's display name and ID." },
)

export type Owner = Static<typeof OwnerSchema>

export const EmailAddressSchema = Type.String({ ref: 'EmailAddress' })

export type EmailAddress = Static<typeof EmailAddressSchema>

export const TypeSchema = Type.Union(
  [Type.Literal('CanonicalUser'), Type.Literal('AmazonCustomerByEmail'), Type.Literal('Group')],
  { ref: 'Type' },
)

export type TypeType = Static<typeof TypeSchema>

export const URISchema = Type.String({ ref: 'URI' })

export type URI = Static<typeof URISchema>

export const GranteeSchema = Type.Object(
  {
    DisplayName: Type.Optional(
      Type.Intersect([DisplayNameSchema, Type.Any({ description: 'Screen name of the grantee.' })]),
    ),
    EmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            '<p>Email address of the grantee.</p> <note> <p>Using email addresses to specify a grantee is only supported in the following Amazon Web Services Regions: </p> <ul> <li> <p>US East (N. Virginia)</p> </li> <li> <p>US West (N. California)</p> </li> <li> <p> US West (Oregon)</p> </li> <li> <p> Asia Pacific (Singapore)</p> </li> <li> <p>Asia Pacific (Sydney)</p> </li> <li> <p>Asia Pacific (Tokyo)</p> </li> <li> <p>Europe (Ireland)</p> </li> <li> <p>South America (São Paulo)</p> </li> </ul> <p>For a list of all the Amazon S3 supported Regions and endpoints, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#s3_region">Regions and Endpoints</a> in the Amazon Web Services General Reference.</p> </note>',
        }),
      ]),
    ),
    ID: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({ description: 'The canonical user ID of the grantee.' }),
      ]),
    ),
    Type: Type.Intersect([TypeSchema, Type.Any({ description: 'Type of grantee' })]),
    URI: Type.Optional(
      Type.Intersect([URISchema, Type.Any({ description: 'URI of the grantee group.' })]),
    ),
  },
  { ref: 'Grantee', description: 'Container for the person being granted permissions.' },
)

export type Grantee = Static<typeof GranteeSchema>

export const PermissionSchema = Type.Union(
  [
    Type.Literal('FULL_CONTROL'),
    Type.Literal('WRITE'),
    Type.Literal('WRITE_ACP'),
    Type.Literal('READ'),
    Type.Literal('READ_ACP'),
  ],
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const GrantSchema = Type.Object(
  {
    Grantee: Type.Optional(
      Type.Intersect([
        GranteeSchema,
        Type.Any({ description: 'The person being granted permissions.' }),
      ]),
    ),
    Permission: Type.Optional(
      Type.Intersect([
        PermissionSchema,
        Type.Any({ description: 'Specifies the permission given to the grantee.' }),
      ]),
    ),
  },
  { ref: 'Grant', description: 'Container for grant information.' },
)

export type Grant = Static<typeof GrantSchema>

export const GrantsSchema = Type.Array(Type.Intersect([GrantSchema, Type.Any()]), { ref: 'Grants' })

export type Grants = Static<typeof GrantsSchema>

export const GetBucketAclOutputSchema = Type.Object(
  {
    Owner: Type.Optional(
      Type.Intersect([
        OwnerSchema,
        Type.Any({ description: "Container for the bucket owner's display name and ID." }),
      ]),
    ),
    Grants: Type.Optional(
      Type.Intersect([GrantsSchema, Type.Any({ description: 'A list of grants.' })]),
    ),
  },
  { ref: 'GetBucketAclOutput' },
)

export type GetBucketAclOutput = Static<typeof GetBucketAclOutputSchema>

export const AnalyticsIdSchema = Type.String({ ref: 'AnalyticsId' })

export type AnalyticsId = Static<typeof AnalyticsIdSchema>

export const PrefixSchema = Type.String({ ref: 'Prefix' })

export type Prefix = Static<typeof PrefixSchema>

export const ValueSchema = Type.String({ ref: 'Value' })

export type Value = Static<typeof ValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([ObjectKeySchema, Type.Any({ description: 'Name of the object key.' })]),
    Value: Type.Intersect([ValueSchema, Type.Any({ description: 'Value of the tag.' })]),
  },
  { ref: 'Tag', description: 'A container of a key value name pair.' },
)

export type Tag = Static<typeof TagSchema>

export const TagSetSchema = Type.Array(Type.Intersect([TagSchema, Type.Any()]), { ref: 'TagSet' })

export type TagSet = Static<typeof TagSetSchema>

export const AnalyticsAndOperatorSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            'The prefix to use when evaluating an AND predicate: The prefix that an object must have to be included in the metrics results.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagSetSchema,
        Type.Any({ description: 'The list of tags to use when evaluating an AND predicate.' }),
      ]),
    ),
  },
  {
    ref: 'AnalyticsAndOperator',
    description:
      'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates in any combination, and an object must match all of the predicates for the filter to apply.',
  },
)

export type AnalyticsAndOperator = Static<typeof AnalyticsAndOperatorSchema>

export const AnalyticsFilterSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({ description: 'The prefix to use when evaluating an analytics filter.' }),
      ]),
    ),
    Tag: Type.Optional(
      Type.Intersect([
        TagSchema,
        Type.Any({ description: 'The tag to use when evaluating an analytics filter.' }),
      ]),
    ),
    And: Type.Optional(
      Type.Intersect([
        AnalyticsAndOperatorSchema,
        Type.Any({
          description:
            'A conjunction (logical AND) of predicates, which is used in evaluating an analytics filter. The operator must have at least two predicates.',
        }),
      ]),
    ),
  },
  {
    ref: 'AnalyticsFilter',
    description:
      'The filter used to describe a set of objects for analyses. A filter must have exactly one prefix, one tag, or one conjunction (AnalyticsAndOperator). If no filter is provided, all objects will be considered in any analysis.',
  },
)

export type AnalyticsFilter = Static<typeof AnalyticsFilterSchema>

export const StorageClassAnalysisSchemaVersionSchema = Type.Literal('V_1', {
  ref: 'StorageClassAnalysisSchemaVersion',
})

export type StorageClassAnalysisSchemaVersion = Static<
  typeof StorageClassAnalysisSchemaVersionSchema
>

export const AnalyticsS3ExportFileFormatSchema = Type.Literal('CSV', {
  ref: 'AnalyticsS3ExportFileFormat',
})

export type AnalyticsS3ExportFileFormat = Static<typeof AnalyticsS3ExportFileFormatSchema>

export const AccountIdSchema = Type.String({ ref: 'AccountId' })

export type AccountId = Static<typeof AccountIdSchema>

export const AnalyticsS3BucketDestinationSchema = Type.Object(
  {
    Format: Type.Intersect([
      AnalyticsS3ExportFileFormatSchema,
      Type.Any({ description: 'Specifies the file format used when exporting data to Amazon S3.' }),
    ]),
    BucketAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            '<p>The account ID that owns the destination S3 bucket. If no account ID is provided, the owner is not validated before exporting data.</p> <note> <p> Although this value is optional, we strongly recommend that you set it to help prevent problems if the destination bucket ownership changes. </p> </note>',
        }),
      ]),
    ),
    Bucket: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the bucket to which data is exported.',
      }),
    ]),
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            'The prefix to use when exporting data. The prefix is prepended to all results.',
        }),
      ]),
    ),
  },
  {
    ref: 'AnalyticsS3BucketDestination',
    description: 'Contains information about where to publish the analytics results.',
  },
)

export type AnalyticsS3BucketDestination = Static<typeof AnalyticsS3BucketDestinationSchema>

export const AnalyticsExportDestinationSchema = Type.Object(
  {
    S3BucketDestination: Type.Intersect([
      AnalyticsS3BucketDestinationSchema,
      Type.Any({ description: 'A destination signifying output to an S3 bucket.' }),
    ]),
  },
  { ref: 'AnalyticsExportDestination', description: 'Where to publish the analytics results.' },
)

export type AnalyticsExportDestination = Static<typeof AnalyticsExportDestinationSchema>

export const StorageClassAnalysisDataExportSchema = Type.Object(
  {
    OutputSchemaVersion: Type.Intersect([
      StorageClassAnalysisSchemaVersionSchema,
      Type.Any({
        description:
          'The version of the output schema to use when exporting data. Must be <code>V_1</code>.',
      }),
    ]),
    Destination: Type.Intersect([
      AnalyticsExportDestinationSchema,
      Type.Any({ description: 'The place to store the data for an analysis.' }),
    ]),
  },
  {
    ref: 'StorageClassAnalysisDataExport',
    description:
      'Container for data related to the storage class analysis for an Amazon S3 bucket for export.',
  },
)

export type StorageClassAnalysisDataExport = Static<typeof StorageClassAnalysisDataExportSchema>

export const StorageClassAnalysisSchema = Type.Object(
  {
    DataExport: Type.Optional(
      Type.Intersect([
        StorageClassAnalysisDataExportSchema,
        Type.Any({
          description:
            'Specifies how data related to the storage class analysis for an Amazon S3 bucket should be exported.',
        }),
      ]),
    ),
  },
  {
    ref: 'StorageClassAnalysis',
    description:
      'Specifies data related to access patterns to be collected and made available to analyze the tradeoffs between different storage classes for an Amazon S3 bucket.',
  },
)

export type StorageClassAnalysis = Static<typeof StorageClassAnalysisSchema>

export const AnalyticsConfigurationSchema = Type.Object(
  {
    Id: Type.Intersect([
      AnalyticsIdSchema,
      Type.Any({ description: 'The ID that identifies the analytics configuration.' }),
    ]),
    Filter: Type.Optional(
      Type.Intersect([
        AnalyticsFilterSchema,
        Type.Any({
          description:
            'The filter used to describe a set of objects for analyses. A filter must have exactly one prefix, one tag, or one conjunction (AnalyticsAndOperator). If no filter is provided, all objects will be considered in any analysis.',
        }),
      ]),
    ),
    StorageClassAnalysis: Type.Intersect([
      StorageClassAnalysisSchema,
      Type.Any({
        description:
          ' Contains data related to access patterns to be collected and made available to analyze the tradeoffs between different storage classes. ',
      }),
    ]),
  },
  {
    ref: 'AnalyticsConfiguration',
    description:
      'Specifies the configuration and any analyses for the analytics filter of an Amazon S3 bucket.',
  },
)

export type AnalyticsConfiguration = Static<typeof AnalyticsConfigurationSchema>

export const GetBucketAnalyticsConfigurationOutputSchema = Type.Object(
  {
    AnalyticsConfiguration: Type.Optional(
      Type.Intersect([
        AnalyticsConfigurationSchema,
        Type.Any({ description: 'The configuration and any analyses for the analytics filter.' }),
      ]),
    ),
  },
  { ref: 'GetBucketAnalyticsConfigurationOutput' },
)

export type GetBucketAnalyticsConfigurationOutput = Static<
  typeof GetBucketAnalyticsConfigurationOutputSchema
>

export const AllowedHeaderSchema = Type.String({ ref: 'AllowedHeader' })

export type AllowedHeader = Static<typeof AllowedHeaderSchema>

export const AllowedHeadersSchema = Type.Array(AllowedHeaderSchema, { ref: 'AllowedHeaders' })

export type AllowedHeaders = Static<typeof AllowedHeadersSchema>

export const AllowedMethodSchema = Type.String({ ref: 'AllowedMethod' })

export type AllowedMethod = Static<typeof AllowedMethodSchema>

export const AllowedMethodsSchema = Type.Array(AllowedMethodSchema, { ref: 'AllowedMethods' })

export type AllowedMethods = Static<typeof AllowedMethodsSchema>

export const AllowedOriginSchema = Type.String({ ref: 'AllowedOrigin' })

export type AllowedOrigin = Static<typeof AllowedOriginSchema>

export const AllowedOriginsSchema = Type.Array(AllowedOriginSchema, { ref: 'AllowedOrigins' })

export type AllowedOrigins = Static<typeof AllowedOriginsSchema>

export const ExposeHeaderSchema = Type.String({ ref: 'ExposeHeader' })

export type ExposeHeader = Static<typeof ExposeHeaderSchema>

export const ExposeHeadersSchema = Type.Array(ExposeHeaderSchema, { ref: 'ExposeHeaders' })

export type ExposeHeaders = Static<typeof ExposeHeadersSchema>

export const MaxAgeSecondsSchema = Type.Integer({ ref: 'MaxAgeSeconds' })

export type MaxAgeSeconds = Static<typeof MaxAgeSecondsSchema>

export const CORSRuleSchema = Type.Object(
  {
    ID: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({
          description:
            'Unique identifier for the rule. The value cannot be longer than 255 characters.',
        }),
      ]),
    ),
    AllowedHeaders: Type.Optional(
      Type.Intersect([
        AllowedHeadersSchema,
        Type.Any({
          description:
            'Headers that are specified in the <code>Access-Control-Request-Headers</code> header. These headers are allowed in a preflight OPTIONS request. In response to any preflight OPTIONS request, Amazon S3 returns any requested headers that are allowed.',
        }),
      ]),
    ),
    AllowedMethods: Type.Intersect([
      AllowedMethodsSchema,
      Type.Any({
        description:
          'An HTTP method that you allow the origin to execute. Valid values are <code>GET</code>, <code>PUT</code>, <code>HEAD</code>, <code>POST</code>, and <code>DELETE</code>.',
      }),
    ]),
    AllowedOrigins: Type.Intersect([
      AllowedOriginsSchema,
      Type.Any({
        description: 'One or more origins you want customers to be able to access the bucket from.',
      }),
    ]),
    ExposeHeaders: Type.Optional(
      Type.Intersect([
        ExposeHeadersSchema,
        Type.Any({
          description:
            'One or more headers in the response that you want customers to be able to access from their applications (for example, from a JavaScript <code>XMLHttpRequest</code> object).',
        }),
      ]),
    ),
    MaxAgeSeconds: Type.Optional(
      Type.Intersect([
        MaxAgeSecondsSchema,
        Type.Any({
          description:
            'The time in seconds that your browser is to cache the preflight response for the specified resource.',
        }),
      ]),
    ),
  },
  { ref: 'CORSRule', description: 'Specifies a cross-origin access rule for an Amazon S3 bucket.' },
)

export type CORSRule = Static<typeof CORSRuleSchema>

export const CORSRulesSchema = Type.Array(CORSRuleSchema, { ref: 'CORSRules' })

export type CORSRules = Static<typeof CORSRulesSchema>

export const GetBucketCorsOutputSchema = Type.Object(
  {
    CORSRules: Type.Optional(
      Type.Intersect([
        CORSRulesSchema,
        Type.Any({
          description:
            'A set of origins and methods (cross-origin access that you want to allow). You can add up to 100 rules to the configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetBucketCorsOutput',
    examples: [
      {
        CORSRules: [
          {
            AllowedHeaders: ['Authorization'],
            AllowedMethods: ['GET'],
            AllowedOrigins: ['*'],
            MaxAgeSeconds: 3000,
          },
        ],
      },
    ],
  },
)

export type GetBucketCorsOutput = Static<typeof GetBucketCorsOutputSchema>

export const ServerSideEncryptionSchema = Type.Union(
  [Type.Literal('AES256'), Type.Literal('aws:kms'), Type.Literal('aws:kms:dsse')],
  { ref: 'ServerSideEncryption' },
)

export type ServerSideEncryption = Static<typeof ServerSideEncryptionSchema>

export const SSEKMSKeyIdSchema = Type.String({ ref: 'SSEKMSKeyId' })

export type SSEKMSKeyId = Static<typeof SSEKMSKeyIdSchema>

export const ServerSideEncryptionByDefaultSchema = Type.Object(
  {
    SSEAlgorithm: Type.Intersect([
      ServerSideEncryptionSchema,
      Type.Any({
        description: 'Server-side encryption algorithm to use for the default encryption.',
      }),
    ]),
    KMSMasterKeyID: Type.Optional(
      Type.Intersect([
        SSEKMSKeyIdSchema,
        Type.Any({
          description:
            '<p>Amazon Web Services Key Management Service (KMS) customer Amazon Web Services KMS key ID to use for the default encryption. This parameter is allowed if and only if <code>SSEAlgorithm</code> is set to <code>aws:kms</code>.</p> <p>You can specify the key ID or the Amazon Resource Name (ARN) of the KMS key. If you use a key ID, you can run into a LogDestination undeliverable error when creating a VPC flow log. </p> <p>If you are using encryption with cross-account or Amazon Web Services service operations you must use a fully qualified KMS key ARN. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/bucket-encryption.html#bucket-encryption-update-bucket-policy">Using encryption for cross-account operations</a>. </p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul> <important> <p>Amazon S3 only supports symmetric encryption KMS keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Asymmetric keys in Amazon Web Services KMS</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.</p> </important>',
        }),
      ]),
    ),
  },
  {
    ref: 'ServerSideEncryptionByDefault',
    description:
      'Describes the default server-side encryption to apply to new objects in the bucket. If a PUT Object request doesn\'t specify any server-side encryption, this default encryption will be applied. If you don\'t specify a customer managed key at configuration, Amazon S3 automatically creates an Amazon Web Services KMS key in your Amazon Web Services account the first time that you add an object encrypted with SSE-KMS to a bucket. By default, Amazon S3 uses this KMS key for SSE-KMS. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTencryption.html">PUT Bucket encryption</a> in the <i>Amazon S3 API Reference</i>.',
  },
)

export type ServerSideEncryptionByDefault = Static<typeof ServerSideEncryptionByDefaultSchema>

export const BucketKeyEnabledSchema = Type.Boolean({ ref: 'BucketKeyEnabled' })

export type BucketKeyEnabled = Static<typeof BucketKeyEnabledSchema>

export const ServerSideEncryptionRuleSchema = Type.Object(
  {
    ApplyServerSideEncryptionByDefault: Type.Optional(
      Type.Intersect([
        ServerSideEncryptionByDefaultSchema,
        Type.Any({
          description:
            "Specifies the default server-side encryption to apply to new objects in the bucket. If a PUT Object request doesn't specify any server-side encryption, this default encryption will be applied.",
        }),
      ]),
    ),
    BucketKeyEnabled: Type.Optional(
      Type.Intersect([
        BucketKeyEnabledSchema,
        Type.Any({
          description:
            '<p>Specifies whether Amazon S3 should use an S3 Bucket Key with server-side encryption using KMS (SSE-KMS) for new objects in the bucket. Existing objects are not affected. Setting the <code>BucketKeyEnabled</code> element to <code>true</code> causes Amazon S3 to use an S3 Bucket Key. By default, S3 Bucket Key is not enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/bucket-key.html">Amazon S3 Bucket Keys</a> in the <i>Amazon S3 User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ServerSideEncryptionRule',
    description: 'Specifies the default server-side encryption configuration.',
  },
)

export type ServerSideEncryptionRule = Static<typeof ServerSideEncryptionRuleSchema>

export const ServerSideEncryptionRulesSchema = Type.Array(ServerSideEncryptionRuleSchema, {
  ref: 'ServerSideEncryptionRules',
})

export type ServerSideEncryptionRules = Static<typeof ServerSideEncryptionRulesSchema>

export const ServerSideEncryptionConfigurationSchema = Type.Object(
  {
    Rules: Type.Intersect([
      ServerSideEncryptionRulesSchema,
      Type.Any({
        description:
          'Container for information about a particular server-side encryption configuration rule.',
      }),
    ]),
  },
  {
    ref: 'ServerSideEncryptionConfiguration',
    description: 'Specifies the default server-side-encryption configuration.',
  },
)

export type ServerSideEncryptionConfiguration = Static<
  typeof ServerSideEncryptionConfigurationSchema
>

export const GetBucketEncryptionOutputSchema = Type.Object(
  { ServerSideEncryptionConfiguration: Type.Optional(ServerSideEncryptionConfigurationSchema) },
  { ref: 'GetBucketEncryptionOutput' },
)

export type GetBucketEncryptionOutput = Static<typeof GetBucketEncryptionOutputSchema>

export const IntelligentTieringIdSchema = Type.String({ ref: 'IntelligentTieringId' })

export type IntelligentTieringId = Static<typeof IntelligentTieringIdSchema>

export const IntelligentTieringAndOperatorSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            'An object key name prefix that identifies the subset of objects to which the configuration applies.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagSetSchema,
        Type.Any({
          description:
            "All of these tags must exist in the object's tag set in order for the configuration to apply.",
        }),
      ]),
    ),
  },
  {
    ref: 'IntelligentTieringAndOperator',
    description:
      'A container for specifying S3 Intelligent-Tiering filters. The filters determine the subset of objects to which the rule applies.',
  },
)

export type IntelligentTieringAndOperator = Static<typeof IntelligentTieringAndOperatorSchema>

export const IntelligentTieringFilterSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            '<p>An object key name prefix that identifies the subset of objects to which the rule applies.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
        }),
      ]),
    ),
    Tag: Type.Optional(TagSchema),
    And: Type.Optional(
      Type.Intersect([
        IntelligentTieringAndOperatorSchema,
        Type.Any({
          description:
            'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates, and an object must match all of the predicates in order for the filter to apply.',
        }),
      ]),
    ),
  },
  {
    ref: 'IntelligentTieringFilter',
    description:
      'The <code>Filter</code> is used to identify objects that the S3 Intelligent-Tiering configuration applies to.',
  },
)

export type IntelligentTieringFilter = Static<typeof IntelligentTieringFilterSchema>

export const IntelligentTieringStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'IntelligentTieringStatus' },
)

export type IntelligentTieringStatus = Static<typeof IntelligentTieringStatusSchema>

export const IntelligentTieringDaysSchema = Type.Integer({ ref: 'IntelligentTieringDays' })

export type IntelligentTieringDays = Static<typeof IntelligentTieringDaysSchema>

export const IntelligentTieringAccessTierSchema = Type.Union(
  [Type.Literal('ARCHIVE_ACCESS'), Type.Literal('DEEP_ARCHIVE_ACCESS')],
  { ref: 'IntelligentTieringAccessTier' },
)

export type IntelligentTieringAccessTier = Static<typeof IntelligentTieringAccessTierSchema>

export const TieringSchema = Type.Object(
  {
    Days: Type.Intersect([
      IntelligentTieringDaysSchema,
      Type.Any({
        description:
          'The number of consecutive days of no access after which an object will be eligible to be transitioned to the corresponding tier. The minimum number of days specified for Archive Access tier must be at least 90 days and Deep Archive Access tier must be at least 180 days. The maximum can be up to 2 years (730 days).',
      }),
    ]),
    AccessTier: Type.Intersect([
      IntelligentTieringAccessTierSchema,
      Type.Any({
        description:
          'S3 Intelligent-Tiering access tier. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/storage-class-intro.html#sc-dynamic-data-access">Storage class for automatically optimizing frequently and infrequently accessed objects</a> for a list of access tiers in the S3 Intelligent-Tiering storage class.',
      }),
    ]),
  },
  {
    ref: 'Tiering',
    description:
      'The S3 Intelligent-Tiering storage class is designed to optimize storage costs by automatically moving data to the most cost-effective storage access tier, without additional operational overhead.',
  },
)

export type Tiering = Static<typeof TieringSchema>

export const TieringListSchema = Type.Array(TieringSchema, { ref: 'TieringList' })

export type TieringList = Static<typeof TieringListSchema>

export const IntelligentTieringConfigurationSchema = Type.Object(
  {
    Id: Type.Intersect([
      IntelligentTieringIdSchema,
      Type.Any({
        description: 'The ID used to identify the S3 Intelligent-Tiering configuration.',
      }),
    ]),
    Filter: Type.Optional(
      Type.Intersect([
        IntelligentTieringFilterSchema,
        Type.Any({
          description:
            "Specifies a bucket filter. The configuration only includes objects that meet the filter's criteria.",
        }),
      ]),
    ),
    Status: Type.Intersect([
      IntelligentTieringStatusSchema,
      Type.Any({ description: 'Specifies the status of the configuration.' }),
    ]),
    Tierings: Type.Intersect([
      TieringListSchema,
      Type.Any({
        description:
          'Specifies the S3 Intelligent-Tiering storage class tier of the configuration.',
      }),
    ]),
  },
  {
    ref: 'IntelligentTieringConfiguration',
    description:
      '<p>Specifies the S3 Intelligent-Tiering configuration for an Amazon S3 bucket.</p> <p>For information about the S3 Intelligent-Tiering storage class, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/storage-class-intro.html#sc-dynamic-data-access">Storage class for automatically optimizing frequently and infrequently accessed objects</a>.</p>',
  },
)

export type IntelligentTieringConfiguration = Static<typeof IntelligentTieringConfigurationSchema>

export const GetBucketIntelligentTieringConfigurationOutputSchema = Type.Object(
  {
    IntelligentTieringConfiguration: Type.Optional(
      Type.Intersect([
        IntelligentTieringConfigurationSchema,
        Type.Any({ description: 'Container for S3 Intelligent-Tiering configuration.' }),
      ]),
    ),
  },
  { ref: 'GetBucketIntelligentTieringConfigurationOutput' },
)

export type GetBucketIntelligentTieringConfigurationOutput = Static<
  typeof GetBucketIntelligentTieringConfigurationOutputSchema
>

export const InventoryFormatSchema = Type.Union(
  [Type.Literal('CSV'), Type.Literal('ORC'), Type.Literal('Parquet')],
  { ref: 'InventoryFormat' },
)

export type InventoryFormat = Static<typeof InventoryFormatSchema>

export const SSES3Schema = Type.Object(
  {},
  {
    ref: 'SSES3',
    description: 'Specifies the use of SSE-S3 to encrypt delivered inventory reports.',
  },
)

export type SSES3 = Static<typeof SSES3Schema>

export const SSEKMSSchema = Type.Object(
  {
    KeyId: Type.Intersect([
      SSEKMSKeyIdSchema,
      Type.Any({
        description:
          'Specifies the ID of the Key Management Service (KMS) symmetric encryption customer managed key to use for encrypting inventory reports.',
      }),
    ]),
  },
  {
    ref: 'SSEKMS',
    description: 'Specifies the use of SSE-KMS to encrypt delivered inventory reports.',
  },
)

export type SSEKMS = Static<typeof SSEKMSSchema>

export const InventoryEncryptionSchema = Type.Object(
  {
    SSES3: Type.Optional(
      Type.Intersect([
        SSES3Schema,
        Type.Any({
          description: 'Specifies the use of SSE-S3 to encrypt delivered inventory reports.',
        }),
      ]),
    ),
    SSEKMS: Type.Optional(
      Type.Intersect([
        SSEKMSSchema,
        Type.Any({
          description: 'Specifies the use of SSE-KMS to encrypt delivered inventory reports.',
        }),
      ]),
    ),
  },
  {
    ref: 'InventoryEncryption',
    description:
      'Contains the type of server-side encryption used to encrypt the inventory results.',
  },
)

export type InventoryEncryption = Static<typeof InventoryEncryptionSchema>

export const InventoryS3BucketDestinationSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            '<p>The account ID that owns the destination S3 bucket. If no account ID is provided, the owner is not validated before exporting data. </p> <note> <p> Although this value is optional, we strongly recommend that you set it to help prevent problems if the destination bucket ownership changes. </p> </note>',
        }),
      ]),
    ),
    Bucket: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the bucket where inventory results will be published.',
      }),
    ]),
    Format: Type.Intersect([
      InventoryFormatSchema,
      Type.Any({ description: 'Specifies the output format of the inventory results.' }),
    ]),
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({ description: 'The prefix that is prepended to all inventory results.' }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        InventoryEncryptionSchema,
        Type.Any({
          description:
            'Contains the type of server-side encryption used to encrypt the inventory results.',
        }),
      ]),
    ),
  },
  {
    ref: 'InventoryS3BucketDestination',
    description:
      'Contains the bucket name, file format, bucket owner (optional), and prefix (optional) where inventory results are published.',
  },
)

export type InventoryS3BucketDestination = Static<typeof InventoryS3BucketDestinationSchema>

export const InventoryDestinationSchema = Type.Object(
  {
    S3BucketDestination: Type.Intersect([
      InventoryS3BucketDestinationSchema,
      Type.Any({
        description:
          'Contains the bucket name, file format, bucket owner (optional), and prefix (optional) where inventory results are published.',
      }),
    ]),
  },
  {
    ref: 'InventoryDestination',
    description: 'Specifies the inventory configuration for an Amazon S3 bucket.',
  },
)

export type InventoryDestination = Static<typeof InventoryDestinationSchema>

export const IsEnabledSchema = Type.Boolean({ ref: 'IsEnabled' })

export type IsEnabled = Static<typeof IsEnabledSchema>

export const InventoryFilterSchema = Type.Object(
  {
    Prefix: Type.Intersect([
      PrefixSchema,
      Type.Any({
        description: 'The prefix that an object must have to be included in the inventory results.',
      }),
    ]),
  },
  {
    ref: 'InventoryFilter',
    description:
      "Specifies an inventory filter. The inventory only includes objects that meet the filter's criteria.",
  },
)

export type InventoryFilter = Static<typeof InventoryFilterSchema>

export const InventoryIdSchema = Type.String({ ref: 'InventoryId' })

export type InventoryId = Static<typeof InventoryIdSchema>

export const InventoryIncludedObjectVersionsSchema = Type.Union(
  [Type.Literal('All'), Type.Literal('Current')],
  { ref: 'InventoryIncludedObjectVersions' },
)

export type InventoryIncludedObjectVersions = Static<typeof InventoryIncludedObjectVersionsSchema>

export const InventoryOptionalFieldSchema = Type.Union(
  [
    Type.Literal('Size'),
    Type.Literal('LastModifiedDate'),
    Type.Literal('StorageClass'),
    Type.Literal('ETag'),
    Type.Literal('IsMultipartUploaded'),
    Type.Literal('ReplicationStatus'),
    Type.Literal('EncryptionStatus'),
    Type.Literal('ObjectLockRetainUntilDate'),
    Type.Literal('ObjectLockMode'),
    Type.Literal('ObjectLockLegalHoldStatus'),
    Type.Literal('IntelligentTieringAccessTier'),
    Type.Literal('BucketKeyStatus'),
    Type.Literal('ChecksumAlgorithm'),
    Type.Literal('ObjectAccessControlList'),
    Type.Literal('ObjectOwner'),
  ],
  { ref: 'InventoryOptionalField' },
)

export type InventoryOptionalField = Static<typeof InventoryOptionalFieldSchema>

export const InventoryOptionalFieldsSchema = Type.Array(
  Type.Intersect([InventoryOptionalFieldSchema, Type.Any()]),
  { ref: 'InventoryOptionalFields' },
)

export type InventoryOptionalFields = Static<typeof InventoryOptionalFieldsSchema>

export const InventoryFrequencySchema = Type.Union(
  [Type.Literal('Daily'), Type.Literal('Weekly')],
  { ref: 'InventoryFrequency' },
)

export type InventoryFrequency = Static<typeof InventoryFrequencySchema>

export const InventoryScheduleSchema = Type.Object(
  {
    Frequency: Type.Intersect([
      InventoryFrequencySchema,
      Type.Any({ description: 'Specifies how frequently inventory results are produced.' }),
    ]),
  },
  {
    ref: 'InventorySchedule',
    description: 'Specifies the schedule for generating inventory results.',
  },
)

export type InventorySchedule = Static<typeof InventoryScheduleSchema>

export const InventoryConfigurationSchema = Type.Object(
  {
    Destination: Type.Intersect([
      InventoryDestinationSchema,
      Type.Any({
        description: 'Contains information about where to publish the inventory results.',
      }),
    ]),
    IsEnabled: Type.Intersect([
      IsEnabledSchema,
      Type.Any({
        description:
          'Specifies whether the inventory is enabled or disabled. If set to <code>True</code>, an inventory list is generated. If set to <code>False</code>, no inventory list is generated.',
      }),
    ]),
    Filter: Type.Optional(
      Type.Intersect([
        InventoryFilterSchema,
        Type.Any({
          description:
            "Specifies an inventory filter. The inventory only includes objects that meet the filter's criteria.",
        }),
      ]),
    ),
    Id: Type.Intersect([
      InventoryIdSchema,
      Type.Any({ description: 'The ID used to identify the inventory configuration.' }),
    ]),
    IncludedObjectVersions: Type.Intersect([
      InventoryIncludedObjectVersionsSchema,
      Type.Any({
        description:
          'Object versions to include in the inventory list. If set to <code>All</code>, the list includes all the object versions, which adds the version-related fields <code>VersionId</code>, <code>IsLatest</code>, and <code>DeleteMarker</code> to the list. If set to <code>Current</code>, the list does not contain these version-related fields.',
      }),
    ]),
    OptionalFields: Type.Optional(
      Type.Intersect([
        InventoryOptionalFieldsSchema,
        Type.Any({
          description: 'Contains the optional fields that are included in the inventory results.',
        }),
      ]),
    ),
    Schedule: Type.Intersect([
      InventoryScheduleSchema,
      Type.Any({ description: 'Specifies the schedule for generating inventory results.' }),
    ]),
  },
  {
    ref: 'InventoryConfiguration',
    description:
      'Specifies the inventory configuration for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketGETInventoryConfig.html">GET Bucket inventory</a> in the <i>Amazon S3 API Reference</i>. ',
  },
)

export type InventoryConfiguration = Static<typeof InventoryConfigurationSchema>

export const GetBucketInventoryConfigurationOutputSchema = Type.Object(
  {
    InventoryConfiguration: Type.Optional(
      Type.Intersect([
        InventoryConfigurationSchema,
        Type.Any({ description: 'Specifies the inventory configuration.' }),
      ]),
    ),
  },
  { ref: 'GetBucketInventoryConfigurationOutput' },
)

export type GetBucketInventoryConfigurationOutput = Static<
  typeof GetBucketInventoryConfigurationOutputSchema
>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const DaysSchema = Type.Integer({ ref: 'Days' })

export type Days = Static<typeof DaysSchema>

export const ExpiredObjectDeleteMarkerSchema = Type.Boolean({ ref: 'ExpiredObjectDeleteMarker' })

export type ExpiredObjectDeleteMarker = Static<typeof ExpiredObjectDeleteMarkerSchema>

export const LifecycleExpirationSchema = Type.Object(
  {
    Date: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Indicates at what date the object is to be moved or deleted. The date value must conform to the ISO 8601 format. The time is always midnight UTC.',
        }),
      ]),
    ),
    Days: Type.Optional(
      Type.Intersect([
        DaysSchema,
        Type.Any({
          description:
            'Indicates the lifetime, in days, of the objects that are subject to the rule. The value must be a non-zero positive integer.',
        }),
      ]),
    ),
    ExpiredObjectDeleteMarker: Type.Optional(
      Type.Intersect([
        ExpiredObjectDeleteMarkerSchema,
        Type.Any({
          description:
            'Indicates whether Amazon S3 will remove a delete marker with no noncurrent versions. If set to true, the delete marker will be expired; if set to false the policy takes no action. This cannot be specified with Days or Date in a Lifecycle Expiration Policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'LifecycleExpiration',
    description:
      '<p>Container for the expiration for the lifecycle of the object.</p> <p>For more information see, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Managing your storage lifecycle</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export type LifecycleExpiration = Static<typeof LifecycleExpirationSchema>

export const ExpirationStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'ExpirationStatus' },
)

export type ExpirationStatus = Static<typeof ExpirationStatusSchema>

export const TransitionStorageClassSchema = Type.Union(
  [
    Type.Literal('GLACIER'),
    Type.Literal('STANDARD_IA'),
    Type.Literal('ONEZONE_IA'),
    Type.Literal('INTELLIGENT_TIERING'),
    Type.Literal('DEEP_ARCHIVE'),
    Type.Literal('GLACIER_IR'),
  ],
  { ref: 'TransitionStorageClass' },
)

export type TransitionStorageClass = Static<typeof TransitionStorageClassSchema>

export const TransitionSchema = Type.Object(
  {
    Date: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Indicates when objects are transitioned to the specified storage class. The date value must be in ISO 8601 format. The time is always midnight UTC.',
        }),
      ]),
    ),
    Days: Type.Optional(
      Type.Intersect([
        DaysSchema,
        Type.Any({
          description:
            'Indicates the number of days after creation when objects are transitioned to the specified storage class. The value must be a positive integer.',
        }),
      ]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        TransitionStorageClassSchema,
        Type.Any({ description: 'The storage class to which you want the object to transition.' }),
      ]),
    ),
  },
  {
    ref: 'Transition',
    description:
      'Specifies when an object transitions to a specified storage class. For more information about Amazon S3 lifecycle configuration rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/lifecycle-transition-general-considerations.html">Transitioning Objects Using Amazon S3 Lifecycle</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export type Transition = Static<typeof TransitionSchema>

export const VersionCountSchema = Type.Integer({ ref: 'VersionCount' })

export type VersionCount = Static<typeof VersionCountSchema>

export const NoncurrentVersionTransitionSchema = Type.Object(
  {
    NoncurrentDays: Type.Optional(
      Type.Intersect([
        DaysSchema,
        Type.Any({
          description:
            'Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. For information about the noncurrent days calculations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations">How Amazon S3 Calculates How Long an Object Has Been Noncurrent</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        TransitionStorageClassSchema,
        Type.Any({ description: 'The class of storage used to store the object.' }),
      ]),
    ),
    NewerNoncurrentVersions: Type.Optional(
      Type.Intersect([
        VersionCountSchema,
        Type.Any({
          description:
            'Specifies how many noncurrent versions Amazon S3 will retain. If there are this many more recent noncurrent versions, Amazon S3 will take the associated action. For more information about noncurrent versions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html">Lifecycle configuration elements</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'NoncurrentVersionTransition',
    description:
      "Container for the transition rule that describes when noncurrent objects transition to the <code>STANDARD_IA</code>, <code>ONEZONE_IA</code>, <code>INTELLIGENT_TIERING</code>, <code>GLACIER_IR</code>, <code>GLACIER</code>, or <code>DEEP_ARCHIVE</code> storage class. If your bucket is versioning-enabled (or versioning is suspended), you can set this action to request that Amazon S3 transition noncurrent object versions to the <code>STANDARD_IA</code>, <code>ONEZONE_IA</code>, <code>INTELLIGENT_TIERING</code>, <code>GLACIER_IR</code>, <code>GLACIER</code>, or <code>DEEP_ARCHIVE</code> storage class at a specific period in the object's lifetime.",
  },
)

export type NoncurrentVersionTransition = Static<typeof NoncurrentVersionTransitionSchema>

export const NoncurrentVersionExpirationSchema = Type.Object(
  {
    NoncurrentDays: Type.Optional(
      Type.Intersect([
        DaysSchema,
        Type.Any({
          description:
            'Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. The value must be a non-zero positive integer. For information about the noncurrent days calculations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations">How Amazon S3 Calculates When an Object Became Noncurrent</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    NewerNoncurrentVersions: Type.Optional(
      Type.Intersect([
        VersionCountSchema,
        Type.Any({
          description:
            'Specifies how many noncurrent versions Amazon S3 will retain. If there are this many more recent noncurrent versions, Amazon S3 will take the associated action. For more information about noncurrent versions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html">Lifecycle configuration elements</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'NoncurrentVersionExpiration',
    description:
      "Specifies when noncurrent object versions expire. Upon expiration, Amazon S3 permanently deletes the noncurrent object versions. You set this lifecycle configuration action on a bucket that has versioning enabled (or suspended) to request that Amazon S3 delete noncurrent object versions at a specific period in the object's lifetime.",
  },
)

export type NoncurrentVersionExpiration = Static<typeof NoncurrentVersionExpirationSchema>

export const DaysAfterInitiationSchema = Type.Integer({ ref: 'DaysAfterInitiation' })

export type DaysAfterInitiation = Static<typeof DaysAfterInitiationSchema>

export const AbortIncompleteMultipartUploadSchema = Type.Object(
  {
    DaysAfterInitiation: Type.Optional(
      Type.Intersect([
        DaysAfterInitiationSchema,
        Type.Any({
          description:
            'Specifies the number of days after which Amazon S3 aborts an incomplete multipart upload.',
        }),
      ]),
    ),
  },
  {
    ref: 'AbortIncompleteMultipartUpload',
    description:
      'Specifies the days since the initiation of an incomplete multipart upload that Amazon S3 will wait before permanently removing all parts of the upload. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/mpuoverview.html#mpu-abort-incomplete-mpu-lifecycle-config"> Aborting Incomplete Multipart Uploads Using a Bucket Lifecycle Configuration</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export type AbortIncompleteMultipartUpload = Static<typeof AbortIncompleteMultipartUploadSchema>

export const RuleSchema = Type.Object(
  {
    Expiration: Type.Optional(
      Type.Intersect([
        LifecycleExpirationSchema,
        Type.Any({ description: 'Specifies the expiration for the lifecycle of the object.' }),
      ]),
    ),
    ID: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({
          description:
            "Unique identifier for the rule. The value can't be longer than 255 characters.",
        }),
      ]),
    ),
    Prefix: Type.Intersect([
      PrefixSchema,
      Type.Any({
        description:
          '<p>Object key prefix that identifies one or more objects to which this rule applies.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
      }),
    ]),
    Status: Type.Intersect([
      ExpirationStatusSchema,
      Type.Any({
        description:
          'If <code>Enabled</code>, the rule is currently being applied. If <code>Disabled</code>, the rule is not currently being applied.',
      }),
    ]),
    Transition: Type.Optional(
      Type.Intersect([
        TransitionSchema,
        Type.Any({
          description:
            'Specifies when an object transitions to a specified storage class. For more information about Amazon S3 lifecycle configuration rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/lifecycle-transition-general-considerations.html">Transitioning Objects Using Amazon S3 Lifecycle</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    NoncurrentVersionTransition: Type.Optional(NoncurrentVersionTransitionSchema),
    NoncurrentVersionExpiration: Type.Optional(NoncurrentVersionExpirationSchema),
    AbortIncompleteMultipartUpload: Type.Optional(AbortIncompleteMultipartUploadSchema),
  },
  {
    ref: 'Rule',
    description:
      'Specifies lifecycle rules for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTlifecycle.html">Put Bucket Lifecycle Configuration</a> in the <i>Amazon S3 API Reference</i>. For examples, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketLifecycleConfiguration.html#API_PutBucketLifecycleConfiguration_Examples">Put Bucket Lifecycle Configuration Examples</a>.',
  },
)

export type Rule = Static<typeof RuleSchema>

export const RulesSchema = Type.Array(RuleSchema, { ref: 'Rules' })

export type Rules = Static<typeof RulesSchema>

export const GetBucketLifecycleOutputSchema = Type.Object(
  {
    Rules: Type.Optional(
      Type.Intersect([RulesSchema, Type.Any({ description: 'Container for a lifecycle rule.' })]),
    ),
  },
  {
    ref: 'GetBucketLifecycleOutput',
    examples: [
      {
        Rules: [{ Expiration: { Days: 1 }, ID: 'delete logs', Prefix: '123/', Status: 'Enabled' }],
      },
    ],
  },
)

export type GetBucketLifecycleOutput = Static<typeof GetBucketLifecycleOutputSchema>

export const ObjectSizeGreaterThanBytesSchema = Type.Integer({ ref: 'ObjectSizeGreaterThanBytes' })

export type ObjectSizeGreaterThanBytes = Static<typeof ObjectSizeGreaterThanBytesSchema>

export const ObjectSizeLessThanBytesSchema = Type.Integer({ ref: 'ObjectSizeLessThanBytes' })

export type ObjectSizeLessThanBytes = Static<typeof ObjectSizeLessThanBytesSchema>

export const LifecycleRuleAndOperatorSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description: 'Prefix identifying one or more objects to which the rule applies.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagSetSchema,
        Type.Any({
          description:
            "All of these tags must exist in the object's tag set in order for the rule to apply.",
        }),
      ]),
    ),
    ObjectSizeGreaterThan: Type.Optional(
      Type.Intersect([
        ObjectSizeGreaterThanBytesSchema,
        Type.Any({ description: 'Minimum object size to which the rule applies.' }),
      ]),
    ),
    ObjectSizeLessThan: Type.Optional(
      Type.Intersect([
        ObjectSizeLessThanBytesSchema,
        Type.Any({ description: 'Maximum object size to which the rule applies.' }),
      ]),
    ),
  },
  {
    ref: 'LifecycleRuleAndOperator',
    description:
      'This is used in a Lifecycle Rule Filter to apply a logical AND to two or more predicates. The Lifecycle Rule will apply to any object matching all of the predicates configured inside the And operator.',
  },
)

export type LifecycleRuleAndOperator = Static<typeof LifecycleRuleAndOperatorSchema>

export const LifecycleRuleFilterSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            '<p>Prefix identifying one or more objects to which the rule applies.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
        }),
      ]),
    ),
    Tag: Type.Optional(
      Type.Intersect([
        TagSchema,
        Type.Any({
          description:
            "This tag must exist in the object's tag set in order for the rule to apply.",
        }),
      ]),
    ),
    ObjectSizeGreaterThan: Type.Optional(
      Type.Intersect([
        ObjectSizeGreaterThanBytesSchema,
        Type.Any({ description: 'Minimum object size to which the rule applies.' }),
      ]),
    ),
    ObjectSizeLessThan: Type.Optional(
      Type.Intersect([
        ObjectSizeLessThanBytesSchema,
        Type.Any({ description: 'Maximum object size to which the rule applies.' }),
      ]),
    ),
    And: Type.Optional(LifecycleRuleAndOperatorSchema),
  },
  {
    ref: 'LifecycleRuleFilter',
    description:
      'The <code>Filter</code> is used to identify objects that a Lifecycle Rule applies to. A <code>Filter</code> must have exactly one of <code>Prefix</code>, <code>Tag</code>, or <code>And</code> specified.',
  },
)

export type LifecycleRuleFilter = Static<typeof LifecycleRuleFilterSchema>

export const TransitionListSchema = Type.Array(TransitionSchema, { ref: 'TransitionList' })

export type TransitionList = Static<typeof TransitionListSchema>

export const NoncurrentVersionTransitionListSchema = Type.Array(NoncurrentVersionTransitionSchema, {
  ref: 'NoncurrentVersionTransitionList',
})

export type NoncurrentVersionTransitionList = Static<typeof NoncurrentVersionTransitionListSchema>

export const LifecycleRuleSchema = Type.Object(
  {
    Expiration: Type.Optional(
      Type.Intersect([
        LifecycleExpirationSchema,
        Type.Any({
          description:
            'Specifies the expiration for the lifecycle of the object in the form of date, days and, whether the object has a delete marker.',
        }),
      ]),
    ),
    ID: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({
          description:
            'Unique identifier for the rule. The value cannot be longer than 255 characters.',
        }),
      ]),
    ),
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            '<p>Prefix identifying one or more objects to which the rule applies. This is no longer used; use <code>Filter</code> instead.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
          deprecated: true,
        }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        LifecycleRuleFilterSchema,
        Type.Any({
          description:
            'The <code>Filter</code> is used to identify objects that a Lifecycle Rule applies to. A <code>Filter</code> must have exactly one of <code>Prefix</code>, <code>Tag</code>, or <code>And</code> specified. <code>Filter</code> is required if the <code>LifecycleRule</code> does not contain a <code>Prefix</code> element.',
        }),
      ]),
    ),
    Status: Type.Intersect([
      ExpirationStatusSchema,
      Type.Any({
        description:
          "If 'Enabled', the rule is currently being applied. If 'Disabled', the rule is not currently being applied.",
      }),
    ]),
    Transitions: Type.Optional(
      Type.Intersect([
        TransitionListSchema,
        Type.Any({
          description:
            'Specifies when an Amazon S3 object transitions to a specified storage class.',
        }),
      ]),
    ),
    NoncurrentVersionTransitions: Type.Optional(
      Type.Intersect([
        NoncurrentVersionTransitionListSchema,
        Type.Any({
          description:
            " Specifies the transition rule for the lifecycle rule that describes when noncurrent objects transition to a specific storage class. If your bucket is versioning-enabled (or versioning is suspended), you can set this action to request that Amazon S3 transition noncurrent object versions to a specific storage class at a set period in the object's lifetime. ",
        }),
      ]),
    ),
    NoncurrentVersionExpiration: Type.Optional(NoncurrentVersionExpirationSchema),
    AbortIncompleteMultipartUpload: Type.Optional(AbortIncompleteMultipartUploadSchema),
  },
  {
    ref: 'LifecycleRule',
    description:
      '<p>A lifecycle rule for individual objects in an Amazon S3 bucket.</p> <p>For more information see, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Managing your storage lifecycle</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export type LifecycleRule = Static<typeof LifecycleRuleSchema>

export const LifecycleRulesSchema = Type.Array(LifecycleRuleSchema, { ref: 'LifecycleRules' })

export type LifecycleRules = Static<typeof LifecycleRulesSchema>

export const GetBucketLifecycleConfigurationOutputSchema = Type.Object(
  {
    Rules: Type.Optional(
      Type.Intersect([
        LifecycleRulesSchema,
        Type.Any({ description: 'Container for a lifecycle rule.' }),
      ]),
    ),
  },
  {
    ref: 'GetBucketLifecycleConfigurationOutput',
    examples: [
      {
        Rules: [
          {
            ID: 'Rule for TaxDocs/',
            Prefix: 'TaxDocs',
            Status: 'Enabled',
            Transitions: [{ Days: 365, StorageClass: 'STANDARD_IA' }],
          },
        ],
      },
    ],
  },
)

export type GetBucketLifecycleConfigurationOutput = Static<
  typeof GetBucketLifecycleConfigurationOutputSchema
>

export const GetBucketLocationOutputSchema = Type.Object(
  {
    LocationConstraint: Type.Optional(
      Type.Intersect([
        BucketLocationConstraintSchema,
        Type.Any({
          description:
            'Specifies the Region where the bucket resides. For a list of all the Amazon S3 supported location constraints by Region, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#s3_region">Regions and Endpoints</a>. Buckets in Region <code>us-east-1</code> have a LocationConstraint of <code>null</code>.',
        }),
      ]),
    ),
  },
  { ref: 'GetBucketLocationOutput', examples: [{ LocationConstraint: 'us-west-2' }] },
)

export type GetBucketLocationOutput = Static<typeof GetBucketLocationOutputSchema>

export const TargetBucketSchema = Type.String({ ref: 'TargetBucket' })

export type TargetBucket = Static<typeof TargetBucketSchema>

export const BucketLogsPermissionSchema = Type.Union(
  [Type.Literal('FULL_CONTROL'), Type.Literal('READ'), Type.Literal('WRITE')],
  { ref: 'BucketLogsPermission' },
)

export type BucketLogsPermission = Static<typeof BucketLogsPermissionSchema>

export const TargetGrantSchema = Type.Object(
  {
    Grantee: Type.Optional(
      Type.Intersect([
        GranteeSchema,
        Type.Any({ description: 'Container for the person being granted permissions.' }),
      ]),
    ),
    Permission: Type.Optional(
      Type.Intersect([
        BucketLogsPermissionSchema,
        Type.Any({ description: 'Logging permissions assigned to the grantee for the bucket.' }),
      ]),
    ),
  },
  {
    ref: 'TargetGrant',
    description:
      '<p>Container for granting information.</p> <p>Buckets that use the bucket owner enforced setting for Object Ownership don\'t support target grants. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-server-access-logging.html#grant-log-delivery-permissions-general">Permissions server access log delivery</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export type TargetGrant = Static<typeof TargetGrantSchema>

export const TargetGrantsSchema = Type.Array(Type.Intersect([TargetGrantSchema, Type.Any()]), {
  ref: 'TargetGrants',
})

export type TargetGrants = Static<typeof TargetGrantsSchema>

export const TargetPrefixSchema = Type.String({ ref: 'TargetPrefix' })

export type TargetPrefix = Static<typeof TargetPrefixSchema>

export const LoggingEnabledSchema = Type.Object(
  {
    TargetBucket: Type.Intersect([
      TargetBucketSchema,
      Type.Any({
        description:
          'Specifies the bucket where you want Amazon S3 to store server access logs. You can have your logs delivered to any bucket that you own, including the same bucket that is being logged. You can also configure multiple buckets to deliver their logs to the same target bucket. In this case, you should choose a different <code>TargetPrefix</code> for each source bucket so that the delivered log files can be distinguished by key.',
      }),
    ]),
    TargetGrants: Type.Optional(
      Type.Intersect([
        TargetGrantsSchema,
        Type.Any({
          description:
            '<p>Container for granting information.</p> <p>Buckets that use the bucket owner enforced setting for Object Ownership don\'t support target grants. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-server-access-logging.html#grant-log-delivery-permissions-general">Permissions for server access log delivery</a> in the <i>Amazon S3 User Guide</i>.</p>',
        }),
      ]),
    ),
    TargetPrefix: Type.Intersect([
      TargetPrefixSchema,
      Type.Any({
        description:
          'A prefix for all log object keys. If you store log files from multiple Amazon S3 buckets in a single bucket, you can use a prefix to distinguish which log files came from which bucket.',
      }),
    ]),
  },
  {
    ref: 'LoggingEnabled',
    description:
      'Describes where logs are stored and the prefix that Amazon S3 assigns to all log object keys for a bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTlogging.html">PUT Bucket logging</a> in the <i>Amazon S3 API Reference</i>.',
  },
)

export type LoggingEnabled = Static<typeof LoggingEnabledSchema>

export const GetBucketLoggingOutputSchema = Type.Object(
  { LoggingEnabled: Type.Optional(LoggingEnabledSchema) },
  { ref: 'GetBucketLoggingOutput' },
)

export type GetBucketLoggingOutput = Static<typeof GetBucketLoggingOutputSchema>

export const MetricsIdSchema = Type.String({ ref: 'MetricsId' })

export type MetricsId = Static<typeof MetricsIdSchema>

export const AccessPointArnSchema = Type.String({ ref: 'AccessPointArn' })

export type AccessPointArn = Static<typeof AccessPointArnSchema>

export const MetricsAndOperatorSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({ description: 'The prefix used when evaluating an AND predicate.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagSetSchema,
        Type.Any({ description: 'The list of tags used when evaluating an AND predicate.' }),
      ]),
    ),
    AccessPointArn: Type.Optional(
      Type.Intersect([
        AccessPointArnSchema,
        Type.Any({
          description: 'The access point ARN used when evaluating an <code>AND</code> predicate.',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricsAndOperator',
    description:
      'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates, and an object must match all of the predicates in order for the filter to apply.',
  },
)

export type MetricsAndOperator = Static<typeof MetricsAndOperatorSchema>

export const MetricsFilterSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({ description: 'The prefix used when evaluating a metrics filter.' }),
      ]),
    ),
    Tag: Type.Optional(
      Type.Intersect([
        TagSchema,
        Type.Any({ description: 'The tag used when evaluating a metrics filter.' }),
      ]),
    ),
    AccessPointArn: Type.Optional(
      Type.Intersect([
        AccessPointArnSchema,
        Type.Any({ description: 'The access point ARN used when evaluating a metrics filter.' }),
      ]),
    ),
    And: Type.Optional(
      Type.Intersect([
        MetricsAndOperatorSchema,
        Type.Any({
          description:
            'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates, and an object must match all of the predicates in order for the filter to apply.',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricsFilter',
    description:
      'Specifies a metrics configuration filter. The metrics configuration only includes objects that meet the filter\'s criteria. A filter must be a prefix, an object tag, an access point ARN, or a conjunction (MetricsAndOperator). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketMetricsConfiguration.html">PutBucketMetricsConfiguration</a>.',
  },
)

export type MetricsFilter = Static<typeof MetricsFilterSchema>

export const MetricsConfigurationSchema = Type.Object(
  {
    Id: Type.Intersect([
      MetricsIdSchema,
      Type.Any({
        description:
          'The ID used to identify the metrics configuration. The ID has a 64 character limit and can only contain letters, numbers, periods, dashes, and underscores.',
      }),
    ]),
    Filter: Type.Optional(
      Type.Intersect([
        MetricsFilterSchema,
        Type.Any({
          description:
            "Specifies a metrics configuration filter. The metrics configuration will only include objects that meet the filter's criteria. A filter must be a prefix, an object tag, an access point ARN, or a conjunction (MetricsAndOperator).",
        }),
      ]),
    ),
  },
  {
    ref: 'MetricsConfiguration',
    description:
      'Specifies a metrics configuration for the CloudWatch request metrics (specified by the metrics configuration ID) from an Amazon S3 bucket. If you\'re updating an existing metrics configuration, note that this is a full replacement of the existing metrics configuration. If you don\'t include the elements you want to keep, they are erased. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTMetricConfiguration.html">PutBucketMetricsConfiguration</a>.',
  },
)

export type MetricsConfiguration = Static<typeof MetricsConfigurationSchema>

export const GetBucketMetricsConfigurationOutputSchema = Type.Object(
  {
    MetricsConfiguration: Type.Optional(
      Type.Intersect([
        MetricsConfigurationSchema,
        Type.Any({ description: 'Specifies the metrics configuration.' }),
      ]),
    ),
  },
  { ref: 'GetBucketMetricsConfigurationOutput' },
)

export type GetBucketMetricsConfigurationOutput = Static<
  typeof GetBucketMetricsConfigurationOutputSchema
>

export const NotificationIdSchema = Type.String({
  ref: 'NotificationId',
  description:
    "An optional unique identifier for configurations in a notification configuration. If you don't provide one, Amazon S3 will assign an ID.",
})

export type NotificationId = Static<typeof NotificationIdSchema>

export const EventSchema = Type.Union(
  [
    Type.Literal('s3:ReducedRedundancyLostObject'),
    Type.Literal('s3:ObjectCreated:*'),
    Type.Literal('s3:ObjectCreated:Put'),
    Type.Literal('s3:ObjectCreated:Post'),
    Type.Literal('s3:ObjectCreated:Copy'),
    Type.Literal('s3:ObjectCreated:CompleteMultipartUpload'),
    Type.Literal('s3:ObjectRemoved:*'),
    Type.Literal('s3:ObjectRemoved:Delete'),
    Type.Literal('s3:ObjectRemoved:DeleteMarkerCreated'),
    Type.Literal('s3:ObjectRestore:*'),
    Type.Literal('s3:ObjectRestore:Post'),
    Type.Literal('s3:ObjectRestore:Completed'),
    Type.Literal('s3:Replication:*'),
    Type.Literal('s3:Replication:OperationFailedReplication'),
    Type.Literal('s3:Replication:OperationNotTracked'),
    Type.Literal('s3:Replication:OperationMissedThreshold'),
    Type.Literal('s3:Replication:OperationReplicatedAfterThreshold'),
    Type.Literal('s3:ObjectRestore:Delete'),
    Type.Literal('s3:LifecycleTransition'),
    Type.Literal('s3:IntelligentTiering'),
    Type.Literal('s3:ObjectAcl:Put'),
    Type.Literal('s3:LifecycleExpiration:*'),
    Type.Literal('s3:LifecycleExpiration:Delete'),
    Type.Literal('s3:LifecycleExpiration:DeleteMarkerCreated'),
    Type.Literal('s3:ObjectTagging:*'),
    Type.Literal('s3:ObjectTagging:Put'),
    Type.Literal('s3:ObjectTagging:Delete'),
  ],
  { ref: 'Event', description: 'The bucket event for which to send notifications.' },
)

export type Event = Static<typeof EventSchema>

export const EventListSchema = Type.Array(EventSchema, { ref: 'EventList' })

export type EventList = Static<typeof EventListSchema>

export const TopicArnSchema = Type.String({ ref: 'TopicArn' })

export type TopicArn = Static<typeof TopicArnSchema>

export const TopicConfigurationDeprecatedSchema = Type.Object(
  {
    Id: Type.Optional(NotificationIdSchema),
    Events: Type.Optional(
      Type.Intersect([
        EventListSchema,
        Type.Any({ description: 'A collection of events related to objects' }),
      ]),
    ),
    Event: Type.Optional(
      Type.Intersect([
        EventSchema,
        Type.Any({
          description: 'Bucket event for which to send notifications.',
          deprecated: true,
        }),
      ]),
    ),
    Topic: Type.Optional(
      Type.Intersect([
        TopicArnSchema,
        Type.Any({
          description:
            'Amazon SNS topic to which Amazon S3 will publish a message to report the specified events for the bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'TopicConfigurationDeprecated',
    description:
      'A container for specifying the configuration for publication of messages to an Amazon Simple Notification Service (Amazon SNS) topic when Amazon S3 detects specified events. This data type is deprecated. Use <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_TopicConfiguration.html">TopicConfiguration</a> instead.',
  },
)

export type TopicConfigurationDeprecated = Static<typeof TopicConfigurationDeprecatedSchema>

export const QueueArnSchema = Type.String({ ref: 'QueueArn' })

export type QueueArn = Static<typeof QueueArnSchema>

export const QueueConfigurationDeprecatedSchema = Type.Object(
  {
    Id: Type.Optional(NotificationIdSchema),
    Event: Type.Optional(Type.Intersect([EventSchema, Type.Any({ deprecated: true })])),
    Events: Type.Optional(
      Type.Intersect([
        EventListSchema,
        Type.Any({ description: 'A collection of bucket events for which to send notifications.' }),
      ]),
    ),
    Queue: Type.Optional(
      Type.Intersect([
        QueueArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SQS queue to which Amazon S3 publishes a message when it detects events of the specified type. ',
        }),
      ]),
    ),
  },
  {
    ref: 'QueueConfigurationDeprecated',
    description:
      'This data type is deprecated. Use <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_QueueConfiguration.html">QueueConfiguration</a> for the same purposes. This data type specifies the configuration for publishing messages to an Amazon Simple Queue Service (Amazon SQS) queue when Amazon S3 detects specified events. ',
  },
)

export type QueueConfigurationDeprecated = Static<typeof QueueConfigurationDeprecatedSchema>

export const CloudFunctionSchema = Type.String({ ref: 'CloudFunction' })

export type CloudFunction = Static<typeof CloudFunctionSchema>

export const CloudFunctionInvocationRoleSchema = Type.String({ ref: 'CloudFunctionInvocationRole' })

export type CloudFunctionInvocationRole = Static<typeof CloudFunctionInvocationRoleSchema>

export const CloudFunctionConfigurationSchema = Type.Object(
  {
    Id: Type.Optional(NotificationIdSchema),
    Event: Type.Optional(Type.Intersect([EventSchema, Type.Any({ deprecated: true })])),
    Events: Type.Optional(
      Type.Intersect([
        EventListSchema,
        Type.Any({ description: 'Bucket events for which to send notifications.' }),
      ]),
    ),
    CloudFunction: Type.Optional(
      Type.Intersect([
        CloudFunctionSchema,
        Type.Any({
          description:
            'Lambda cloud function ARN that Amazon S3 can invoke when it detects events of the specified type.',
        }),
      ]),
    ),
    InvocationRole: Type.Optional(
      Type.Intersect([
        CloudFunctionInvocationRoleSchema,
        Type.Any({ description: 'The role supporting the invocation of the Lambda function' }),
      ]),
    ),
  },
  {
    ref: 'CloudFunctionConfiguration',
    description: 'Container for specifying the Lambda notification configuration.',
  },
)

export type CloudFunctionConfiguration = Static<typeof CloudFunctionConfigurationSchema>

export const NotificationConfigurationDeprecatedSchema = Type.Object(
  {
    TopicConfiguration: Type.Optional(
      Type.Intersect([
        TopicConfigurationDeprecatedSchema,
        Type.Any({
          description:
            'This data type is deprecated. A container for specifying the configuration for publication of messages to an Amazon Simple Notification Service (Amazon SNS) topic when Amazon S3 detects specified events. ',
        }),
      ]),
    ),
    QueueConfiguration: Type.Optional(
      Type.Intersect([
        QueueConfigurationDeprecatedSchema,
        Type.Any({
          description:
            'This data type is deprecated. This data type specifies the configuration for publishing messages to an Amazon Simple Queue Service (Amazon SQS) queue when Amazon S3 detects specified events. ',
        }),
      ]),
    ),
    CloudFunctionConfiguration: Type.Optional(
      Type.Intersect([
        CloudFunctionConfigurationSchema,
        Type.Any({
          description: 'Container for specifying the Lambda notification configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'NotificationConfigurationDeprecated',
    examples: [
      {
        QueueConfiguration: {
          Event: 's3:ObjectCreated:Put',
          Events: ['s3:ObjectCreated:Put'],
          Id: 'MDQ2OGQ4NDEtOTBmNi00YTM4LTk0NzYtZDIwN2I3NWQ1NjIx',
          Queue: 'arn:aws:sqs:us-east-1:acct-id:S3ObjectCreatedEventQueue',
        },
        TopicConfiguration: {
          Event: 's3:ObjectCreated:Copy',
          Events: ['s3:ObjectCreated:Copy'],
          Id: 'YTVkMWEzZGUtNTY1NS00ZmE2LWJjYjktMmRlY2QwODFkNTJi',
          Topic: 'arn:aws:sns:us-east-1:acct-id:S3ObjectCreatedEventTopic',
        },
      },
    ],
  },
)

export type NotificationConfigurationDeprecated = Static<
  typeof NotificationConfigurationDeprecatedSchema
>

export const FilterRuleNameSchema = Type.Union([Type.Literal('prefix'), Type.Literal('suffix')], {
  ref: 'FilterRuleName',
})

export type FilterRuleName = Static<typeof FilterRuleNameSchema>

export const FilterRuleValueSchema = Type.String({ ref: 'FilterRuleValue' })

export type FilterRuleValue = Static<typeof FilterRuleValueSchema>

export const FilterRuleSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        FilterRuleNameSchema,
        Type.Any({
          description:
            'The object key name prefix or suffix identifying one or more objects to which the filtering rule applies. The maximum length is 1,024 characters. Overlapping prefixes and suffixes are not supported. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html">Configuring Event Notifications</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        FilterRuleValueSchema,
        Type.Any({ description: 'The value that the filter searches for in object key names.' }),
      ]),
    ),
  },
  {
    ref: 'FilterRule',
    description:
      'Specifies the Amazon S3 object key name to filter on and whether to filter on the suffix or prefix of the key name.',
  },
)

export type FilterRule = Static<typeof FilterRuleSchema>

export const FilterRuleListSchema = Type.Array(FilterRuleSchema, {
  ref: 'FilterRuleList',
  description:
    'A list of containers for the key-value pair that defines the criteria for the filter rule.',
})

export type FilterRuleList = Static<typeof FilterRuleListSchema>

export const S3KeyFilterSchema = Type.Object(
  { FilterRules: Type.Optional(Type.Intersect([FilterRuleListSchema, Type.Any()])) },
  {
    ref: 'S3KeyFilter',
    description: 'A container for object key name prefix and suffix filtering rules.',
  },
)

export type S3KeyFilter = Static<typeof S3KeyFilterSchema>

export const NotificationConfigurationFilterSchema = Type.Object(
  { Key: Type.Optional(Type.Intersect([S3KeyFilterSchema, Type.Any()])) },
  {
    ref: 'NotificationConfigurationFilter',
    description:
      'Specifies object key name filtering rules. For information about key name filtering, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-filtering.html">Configuring event notifications using object key name filtering</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export type NotificationConfigurationFilter = Static<typeof NotificationConfigurationFilterSchema>

export const TopicConfigurationSchema = Type.Object(
  {
    Id: Type.Optional(NotificationIdSchema),
    TopicArn: Type.Intersect([
      TopicArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon SNS topic to which Amazon S3 publishes a message when it detects events of the specified type.',
      }),
    ]),
    Events: Type.Intersect([
      EventListSchema,
      Type.Any({
        description:
          'The Amazon S3 bucket event about which to send notifications. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html">Supported Event Types</a> in the <i>Amazon S3 User Guide</i>.',
      }),
    ]),
    Filter: Type.Optional(NotificationConfigurationFilterSchema),
  },
  {
    ref: 'TopicConfiguration',
    description:
      'A container for specifying the configuration for publication of messages to an Amazon Simple Notification Service (Amazon SNS) topic when Amazon S3 detects specified events.',
  },
)

export type TopicConfiguration = Static<typeof TopicConfigurationSchema>

export const TopicConfigurationListSchema = Type.Array(TopicConfigurationSchema, {
  ref: 'TopicConfigurationList',
})

export type TopicConfigurationList = Static<typeof TopicConfigurationListSchema>

export const QueueConfigurationSchema = Type.Object(
  {
    Id: Type.Optional(NotificationIdSchema),
    QueueArn: Type.Intersect([
      QueueArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon SQS queue to which Amazon S3 publishes a message when it detects events of the specified type.',
      }),
    ]),
    Events: Type.Intersect([
      EventListSchema,
      Type.Any({ description: 'A collection of bucket events for which to send notifications' }),
    ]),
    Filter: Type.Optional(NotificationConfigurationFilterSchema),
  },
  {
    ref: 'QueueConfiguration',
    description:
      'Specifies the configuration for publishing messages to an Amazon Simple Queue Service (Amazon SQS) queue when Amazon S3 detects specified events.',
  },
)

export type QueueConfiguration = Static<typeof QueueConfigurationSchema>

export const QueueConfigurationListSchema = Type.Array(QueueConfigurationSchema, {
  ref: 'QueueConfigurationList',
})

export type QueueConfigurationList = Static<typeof QueueConfigurationListSchema>

export const LambdaFunctionArnSchema = Type.String({ ref: 'LambdaFunctionArn' })

export type LambdaFunctionArn = Static<typeof LambdaFunctionArnSchema>

export const LambdaFunctionConfigurationSchema = Type.Object(
  {
    Id: Type.Optional(NotificationIdSchema),
    LambdaFunctionArn: Type.Intersect([
      LambdaFunctionArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Lambda function that Amazon S3 invokes when the specified event type occurs.',
      }),
    ]),
    Events: Type.Intersect([
      EventListSchema,
      Type.Any({
        description:
          'The Amazon S3 bucket event for which to invoke the Lambda function. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html">Supported Event Types</a> in the <i>Amazon S3 User Guide</i>.',
      }),
    ]),
    Filter: Type.Optional(NotificationConfigurationFilterSchema),
  },
  {
    ref: 'LambdaFunctionConfiguration',
    description: 'A container for specifying the configuration for Lambda notifications.',
  },
)

export type LambdaFunctionConfiguration = Static<typeof LambdaFunctionConfigurationSchema>

export const LambdaFunctionConfigurationListSchema = Type.Array(LambdaFunctionConfigurationSchema, {
  ref: 'LambdaFunctionConfigurationList',
})

export type LambdaFunctionConfigurationList = Static<typeof LambdaFunctionConfigurationListSchema>

export const EventBridgeConfigurationSchema = Type.Object(
  {},
  {
    ref: 'EventBridgeConfiguration',
    description: 'A container for specifying the configuration for Amazon EventBridge.',
  },
)

export type EventBridgeConfiguration = Static<typeof EventBridgeConfigurationSchema>

export const NotificationConfigurationSchema = Type.Object(
  {
    TopicConfigurations: Type.Optional(
      Type.Intersect([
        TopicConfigurationListSchema,
        Type.Any({
          description:
            'The topic to which notifications are sent and the events for which notifications are generated.',
        }),
      ]),
    ),
    QueueConfigurations: Type.Optional(
      Type.Intersect([
        QueueConfigurationListSchema,
        Type.Any({
          description:
            'The Amazon Simple Queue Service queues to publish messages to and the events for which to publish messages.',
        }),
      ]),
    ),
    LambdaFunctionConfigurations: Type.Optional(
      Type.Intersect([
        LambdaFunctionConfigurationListSchema,
        Type.Any({
          description:
            'Describes the Lambda functions to invoke and the events for which to invoke them.',
        }),
      ]),
    ),
    EventBridgeConfiguration: Type.Optional(
      Type.Intersect([
        EventBridgeConfigurationSchema,
        Type.Any({ description: 'Enables delivery of events to Amazon EventBridge.' }),
      ]),
    ),
  },
  {
    ref: 'NotificationConfiguration',
    description:
      'A container for specifying the notification configuration of the bucket. If this element is empty, notifications are turned off for the bucket.',
  },
)

export type NotificationConfiguration = Static<typeof NotificationConfigurationSchema>

export const ObjectOwnershipSchema = Type.Union(
  [
    Type.Literal('BucketOwnerPreferred'),
    Type.Literal('ObjectWriter'),
    Type.Literal('BucketOwnerEnforced'),
  ],
  {
    ref: 'ObjectOwnership',
    description:
      "<p>The container element for object ownership for a bucket's ownership controls.</p> <p>BucketOwnerPreferred - Objects uploaded to the bucket change ownership to the bucket owner if the objects are uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>ObjectWriter - The uploading account will own the object if the object is uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>BucketOwnerEnforced - Access control lists (ACLs) are disabled and no longer affect permissions. The bucket owner automatically owns and has full control over every object in the bucket. The bucket only accepts PUT requests that don't specify an ACL or bucket owner full control ACLs, such as the <code>bucket-owner-full-control</code> canned ACL or an equivalent form of this ACL expressed in the XML format.</p>",
  },
)

export type ObjectOwnership = Static<typeof ObjectOwnershipSchema>

export const OwnershipControlsRuleSchema = Type.Object(
  { ObjectOwnership: ObjectOwnershipSchema },
  {
    ref: 'OwnershipControlsRule',
    description: 'The container element for an ownership control rule.',
  },
)

export type OwnershipControlsRule = Static<typeof OwnershipControlsRuleSchema>

export const OwnershipControlsRulesSchema = Type.Array(OwnershipControlsRuleSchema, {
  ref: 'OwnershipControlsRules',
})

export type OwnershipControlsRules = Static<typeof OwnershipControlsRulesSchema>

export const OwnershipControlsSchema = Type.Object(
  {
    Rules: Type.Intersect([
      OwnershipControlsRulesSchema,
      Type.Any({ description: 'The container element for an ownership control rule.' }),
    ]),
  },
  {
    ref: 'OwnershipControls',
    description: "The container element for a bucket's ownership controls.",
  },
)

export type OwnershipControls = Static<typeof OwnershipControlsSchema>

export const GetBucketOwnershipControlsOutputSchema = Type.Object(
  {
    OwnershipControls: Type.Optional(
      Type.Intersect([
        OwnershipControlsSchema,
        Type.Any({
          description:
            'The <code>OwnershipControls</code> (BucketOwnerEnforced, BucketOwnerPreferred, or ObjectWriter) currently in effect for this Amazon S3 bucket.',
        }),
      ]),
    ),
  },
  { ref: 'GetBucketOwnershipControlsOutput' },
)

export type GetBucketOwnershipControlsOutput = Static<typeof GetBucketOwnershipControlsOutputSchema>

export const PolicySchema = Type.String({ ref: 'Policy' })

export type Policy = Static<typeof PolicySchema>

export const GetBucketPolicyOutputSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({ description: 'The bucket policy as a JSON document.' }),
      ]),
    ),
  },
  {
    ref: 'GetBucketPolicyOutput',
    examples: [
      {
        Policy:
          '{"Version":"2008-10-17","Id":"LogPolicy","Statement":[{"Sid":"Enables the log delivery group to publish logs to your bucket ","Effect":"Allow","Principal":{"AWS":"111122223333"},"Action":["s3:GetBucketAcl","s3:GetObjectAcl","s3:PutObject"],"Resource":["arn:aws:s3:::policytest1/*","arn:aws:s3:::policytest1"]}]}',
      },
    ],
  },
)

export type GetBucketPolicyOutput = Static<typeof GetBucketPolicyOutputSchema>

export const IsPublicSchema = Type.Boolean({ ref: 'IsPublic' })

export type IsPublic = Static<typeof IsPublicSchema>

export const PolicyStatusSchema = Type.Object(
  {
    IsPublic: Type.Optional(
      Type.Intersect([
        IsPublicSchema,
        Type.Any({
          description:
            'The policy status for this bucket. <code>TRUE</code> indicates that this bucket is public. <code>FALSE</code> indicates that the bucket is not public.',
        }),
      ]),
    ),
  },
  { ref: 'PolicyStatus', description: "The container element for a bucket's policy status." },
)

export type PolicyStatus = Static<typeof PolicyStatusSchema>

export const GetBucketPolicyStatusOutputSchema = Type.Object(
  {
    PolicyStatus: Type.Optional(
      Type.Intersect([
        PolicyStatusSchema,
        Type.Any({ description: 'The policy status for the specified bucket.' }),
      ]),
    ),
  },
  { ref: 'GetBucketPolicyStatusOutput' },
)

export type GetBucketPolicyStatusOutput = Static<typeof GetBucketPolicyStatusOutputSchema>

export const RoleSchema = Type.String({ ref: 'Role' })

export type Role = Static<typeof RoleSchema>

export const PrioritySchema = Type.Integer({ ref: 'Priority' })

export type Priority = Static<typeof PrioritySchema>

export const ReplicationRuleAndOperatorSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            'An object key name prefix that identifies the subset of objects to which the rule applies.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagSetSchema,
        Type.Any({ description: 'An array of tags containing key and value pairs.' }),
      ]),
    ),
  },
  {
    ref: 'ReplicationRuleAndOperator',
    description:
      '<p>A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter. </p> <p>For example:</p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> tag. </p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> tag.</p> </li> </ul>',
  },
)

export type ReplicationRuleAndOperator = Static<typeof ReplicationRuleAndOperatorSchema>

export const ReplicationRuleFilterSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            '<p>An object key name prefix that identifies the subset of objects to which the rule applies.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
        }),
      ]),
    ),
    Tag: Type.Optional(
      Type.Intersect([
        TagSchema,
        Type.Any({
          description:
            '<p>A container for specifying a tag key and value. </p> <p>The rule applies only to objects that have the tag in their tag set.</p>',
        }),
      ]),
    ),
    And: Type.Optional(
      Type.Intersect([
        ReplicationRuleAndOperatorSchema,
        Type.Any({
          description:
            '<p>A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter. For example: </p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> tag.</p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> tag.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationRuleFilter',
    description:
      'A filter that identifies the subset of objects to which the replication rule applies. A <code>Filter</code> must specify exactly one <code>Prefix</code>, <code>Tag</code>, or an <code>And</code> child element.',
  },
)

export type ReplicationRuleFilter = Static<typeof ReplicationRuleFilterSchema>

export const ReplicationRuleStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'ReplicationRuleStatus' },
)

export type ReplicationRuleStatus = Static<typeof ReplicationRuleStatusSchema>

export const SseKmsEncryptedObjectsStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'SseKmsEncryptedObjectsStatus' },
)

export type SseKmsEncryptedObjectsStatus = Static<typeof SseKmsEncryptedObjectsStatusSchema>

export const SseKmsEncryptedObjectsSchema = Type.Object(
  {
    Status: Type.Intersect([
      SseKmsEncryptedObjectsStatusSchema,
      Type.Any({
        description:
          'Specifies whether Amazon S3 replicates objects created with server-side encryption using an Amazon Web Services KMS key stored in Amazon Web Services Key Management Service.',
      }),
    ]),
  },
  {
    ref: 'SseKmsEncryptedObjects',
    description:
      'A container for filter information for the selection of S3 objects encrypted with Amazon Web Services KMS.',
  },
)

export type SseKmsEncryptedObjects = Static<typeof SseKmsEncryptedObjectsSchema>

export const ReplicaModificationsStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'ReplicaModificationsStatus' },
)

export type ReplicaModificationsStatus = Static<typeof ReplicaModificationsStatusSchema>

export const ReplicaModificationsSchema = Type.Object(
  {
    Status: Type.Intersect([
      ReplicaModificationsStatusSchema,
      Type.Any({
        description: 'Specifies whether Amazon S3 replicates modifications on replicas.',
      }),
    ]),
  },
  {
    ref: 'ReplicaModifications',
    description:
      "<p>A filter that you can specify for selection for modifications on replicas. Amazon S3 doesn't replicate replica modifications by default. In the latest version of replication configuration (when <code>Filter</code> is specified), you can specify this element and set the status to <code>Enabled</code> to replicate modifications on replicas. </p> <note> <p> If you don't specify the <code>Filter</code> element, Amazon S3 assumes that the replication configuration is the earlier version, V1. In the earlier version, this element is not allowed.</p> </note>",
  },
)

export type ReplicaModifications = Static<typeof ReplicaModificationsSchema>

export const SourceSelectionCriteriaSchema = Type.Object(
  {
    SseKmsEncryptedObjects: Type.Optional(
      Type.Intersect([
        SseKmsEncryptedObjectsSchema,
        Type.Any({
          description:
            ' A container for filter information for the selection of Amazon S3 objects encrypted with Amazon Web Services KMS. If you include <code>SourceSelectionCriteria</code> in the replication configuration, this element is required. ',
        }),
      ]),
    ),
    ReplicaModifications: Type.Optional(
      Type.Intersect([
        ReplicaModificationsSchema,
        Type.Any({
          description:
            "<p>A filter that you can specify for selections for modifications on replicas. Amazon S3 doesn't replicate replica modifications by default. In the latest version of replication configuration (when <code>Filter</code> is specified), you can specify this element and set the status to <code>Enabled</code> to replicate modifications on replicas. </p> <note> <p> If you don't specify the <code>Filter</code> element, Amazon S3 assumes that the replication configuration is the earlier version, V1. In the earlier version, this element is not allowed</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'SourceSelectionCriteria',
    description:
      'A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects. Currently, Amazon S3 supports only the filter that you can specify for objects created with server-side encryption using a customer managed key stored in Amazon Web Services Key Management Service (SSE-KMS).',
  },
)

export type SourceSelectionCriteria = Static<typeof SourceSelectionCriteriaSchema>

export const ExistingObjectReplicationStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'ExistingObjectReplicationStatus' },
)

export type ExistingObjectReplicationStatus = Static<typeof ExistingObjectReplicationStatusSchema>

export const ExistingObjectReplicationSchema = Type.Object(
  {
    Status: Type.Intersect([
      ExistingObjectReplicationStatusSchema,
      Type.Any({
        description: 'Specifies whether Amazon S3 replicates existing source bucket objects. ',
      }),
    ]),
  },
  {
    ref: 'ExistingObjectReplication',
    description:
      'Optional configuration to replicate existing source bucket objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-what-is-isnot-replicated.html#existing-object-replication">Replicating Existing Objects</a> in the <i>Amazon S3 User Guide</i>. ',
  },
)

export type ExistingObjectReplication = Static<typeof ExistingObjectReplicationSchema>

export const StorageClassSchema = Type.Union(
  [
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
  ],
  { ref: 'StorageClass' },
)

export type StorageClass = Static<typeof StorageClassSchema>

export const OwnerOverrideSchema = Type.Literal('Destination', { ref: 'OwnerOverride' })

export type OwnerOverride = Static<typeof OwnerOverrideSchema>

export const AccessControlTranslationSchema = Type.Object(
  {
    Owner: Type.Intersect([
      OwnerOverrideSchema,
      Type.Any({
        description:
          'Specifies the replica ownership. For default and valid values, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTreplication.html">PUT bucket replication</a> in the <i>Amazon S3 API Reference</i>.',
      }),
    ]),
  },
  {
    ref: 'AccessControlTranslation',
    description: 'A container for information about access control for replicas.',
  },
)

export type AccessControlTranslation = Static<typeof AccessControlTranslationSchema>

export const ReplicaKmsKeyIDSchema = Type.String({ ref: 'ReplicaKmsKeyID' })

export type ReplicaKmsKeyID = Static<typeof ReplicaKmsKeyIDSchema>

export const EncryptionConfigurationSchema = Type.Object(
  {
    ReplicaKmsKeyID: Type.Optional(
      Type.Intersect([
        ReplicaKmsKeyIDSchema,
        Type.Any({
          description:
            'Specifies the ID (Key ARN or Alias ARN) of the customer managed Amazon Web Services KMS key stored in Amazon Web Services Key Management Service (KMS) for the destination bucket. Amazon S3 uses this key to encrypt replica objects. Amazon S3 only supports symmetric encryption KMS keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Asymmetric keys in Amazon Web Services KMS</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'EncryptionConfiguration',
    description:
      'Specifies encryption-related information for an Amazon S3 bucket that is a destination for replicated objects.',
  },
)

export type EncryptionConfiguration = Static<typeof EncryptionConfigurationSchema>

export const ReplicationTimeStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'ReplicationTimeStatus' },
)

export type ReplicationTimeStatus = Static<typeof ReplicationTimeStatusSchema>

export const MinutesSchema = Type.Integer({ ref: 'Minutes' })

export type Minutes = Static<typeof MinutesSchema>

export const ReplicationTimeValueSchema = Type.Object(
  {
    Minutes: Type.Optional(
      Type.Intersect([
        MinutesSchema,
        Type.Any({
          description:
            '<p> Contains an integer specifying time in minutes. </p> <p> Valid value: 15</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationTimeValue',
    description:
      ' A container specifying the time value for S3 Replication Time Control (S3 RTC) and replication metrics <code>EventThreshold</code>. ',
  },
)

export type ReplicationTimeValue = Static<typeof ReplicationTimeValueSchema>

export const ReplicationTimeSchema = Type.Object(
  {
    Status: Type.Intersect([
      ReplicationTimeStatusSchema,
      Type.Any({ description: ' Specifies whether the replication time is enabled. ' }),
    ]),
    Time: Type.Intersect([
      ReplicationTimeValueSchema,
      Type.Any({
        description:
          ' A container specifying the time by which replication should be complete for all objects and operations on objects. ',
      }),
    ]),
  },
  {
    ref: 'ReplicationTime',
    description:
      ' A container specifying S3 Replication Time Control (S3 RTC) related information, including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a <code>Metrics</code> block. ',
  },
)

export type ReplicationTime = Static<typeof ReplicationTimeSchema>

export const MetricsStatusSchema = Type.Union([Type.Literal('Enabled'), Type.Literal('Disabled')], {
  ref: 'MetricsStatus',
})

export type MetricsStatus = Static<typeof MetricsStatusSchema>

export const MetricsSchema = Type.Object(
  {
    Status: Type.Intersect([
      MetricsStatusSchema,
      Type.Any({ description: ' Specifies whether the replication metrics are enabled. ' }),
    ]),
    EventThreshold: Type.Optional(
      Type.Intersect([
        ReplicationTimeValueSchema,
        Type.Any({
          description:
            ' A container specifying the time threshold for emitting the <code>s3:Replication:OperationMissedThreshold</code> event. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Metrics',
    description:
      ' A container specifying replication metrics-related settings enabling replication metrics and events.',
  },
)

export type Metrics = Static<typeof MetricsSchema>

export const DestinationSchema = Type.Object(
  {
    Bucket: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) of the bucket where you want Amazon S3 to store the results.',
      }),
    ]),
    Account: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'Destination bucket owner account ID. In a cross-account scenario, if you direct Amazon S3 to change replica ownership to the Amazon Web Services account that owns the destination bucket by specifying the <code>AccessControlTranslation</code> property, this is the account ID of the destination bucket owner. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-change-owner.html">Replication Additional Configuration: Changing the Replica Owner</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        StorageClassSchema,
        Type.Any({
          description:
            '<p> The storage class to use when replicating objects, such as S3 Standard or reduced redundancy. By default, Amazon S3 uses the storage class of the source object to create the object replica. </p> <p>For valid values, see the <code>StorageClass</code> element of the <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTreplication.html">PUT Bucket replication</a> action in the <i>Amazon S3 API Reference</i>.</p>',
        }),
      ]),
    ),
    AccessControlTranslation: Type.Optional(
      Type.Intersect([
        AccessControlTranslationSchema,
        Type.Any({
          description:
            'Specify this only in a cross-account scenario (where source and destination bucket owners are not the same), and you want to change replica ownership to the Amazon Web Services account that owns the destination bucket. If this is not specified in the replication configuration, the replicas are owned by same Amazon Web Services account that owns the source object.',
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'A container that provides information about encryption. If <code>SourceSelectionCriteria</code> is specified, you must specify this element.',
        }),
      ]),
    ),
    ReplicationTime: Type.Optional(
      Type.Intersect([
        ReplicationTimeSchema,
        Type.Any({
          description:
            ' A container specifying S3 Replication Time Control (S3 RTC), including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a <code>Metrics</code> block. ',
        }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        MetricsSchema,
        Type.Any({
          description:
            ' A container specifying replication metrics-related settings enabling replication metrics and events. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Destination',
    description:
      'Specifies information about where to publish analysis or configuration results for an Amazon S3 bucket and S3 Replication Time Control (S3 RTC).',
  },
)

export type Destination = Static<typeof DestinationSchema>

export const DeleteMarkerReplicationStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'DeleteMarkerReplicationStatus' },
)

export type DeleteMarkerReplicationStatus = Static<typeof DeleteMarkerReplicationStatusSchema>

export const DeleteMarkerReplicationSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        DeleteMarkerReplicationStatusSchema,
        Type.Any({
          description:
            '<p>Indicates whether to replicate delete markers.</p> <note> <p>Indicates whether to replicate delete markers.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteMarkerReplication',
    description:
      '<p>Specifies whether Amazon S3 replicates delete markers. If you specify a <code>Filter</code> in your replication configuration, you must also include a <code>DeleteMarkerReplication</code> element. If your <code>Filter</code> includes a <code>Tag</code> element, the <code>DeleteMarkerReplication</code> <code>Status</code> must be set to Disabled, because Amazon S3 does not support replicating delete markers for tag-based rules. For an example configuration, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-config-min-rule-config">Basic Rule Configuration</a>. </p> <p>For more information about delete marker replication, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/delete-marker-replication.html">Basic Rule Configuration</a>. </p> <note> <p>If you are using an earlier version of the replication configuration, Amazon S3 handles replication of delete markers differently. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-backward-compat-considerations">Backward Compatibility</a>.</p> </note>',
  },
)

export type DeleteMarkerReplication = Static<typeof DeleteMarkerReplicationSchema>

export const ReplicationRuleSchema = Type.Object(
  {
    ID: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({
          description: 'A unique identifier for the rule. The maximum value is 255 characters.',
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        PrioritySchema,
        Type.Any({
          description:
            '<p>The priority indicates which rule has precedence whenever two or more replication rules conflict. Amazon S3 will attempt to replicate objects according to all replication rules. However, if there are two or more rules with the same destination bucket, then objects will be replicated according to the rule with the highest priority. The higher the number, the higher the priority. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication.html">Replication</a> in the <i>Amazon S3 User Guide</i>.</p>',
        }),
      ]),
    ),
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            '<p>An object key name prefix that identifies the object or objects to which the rule applies. The maximum prefix length is 1,024 characters. To include all objects in a bucket, specify an empty string. </p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
          deprecated: true,
        }),
      ]),
    ),
    Filter: Type.Optional(ReplicationRuleFilterSchema),
    Status: Type.Intersect([
      ReplicationRuleStatusSchema,
      Type.Any({ description: 'Specifies whether the rule is enabled.' }),
    ]),
    SourceSelectionCriteria: Type.Optional(
      Type.Intersect([
        SourceSelectionCriteriaSchema,
        Type.Any({
          description:
            'A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects. Currently, Amazon S3 supports only the filter that you can specify for objects created with server-side encryption using a customer managed key stored in Amazon Web Services Key Management Service (SSE-KMS).',
        }),
      ]),
    ),
    ExistingObjectReplication: Type.Optional(
      Type.Intersect([
        ExistingObjectReplicationSchema,
        Type.Any({
          description:
            'Optional configuration to replicate existing source bucket objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-what-is-isnot-replicated.html#existing-object-replication">Replicating Existing Objects</a> in the <i>Amazon S3 User Guide</i>. ',
        }),
      ]),
    ),
    Destination: Type.Intersect([
      DestinationSchema,
      Type.Any({
        description:
          'A container for information about the replication destination and its configurations including enabling the S3 Replication Time Control (S3 RTC).',
      }),
    ]),
    DeleteMarkerReplication: Type.Optional(DeleteMarkerReplicationSchema),
  },
  {
    ref: 'ReplicationRule',
    description: 'Specifies which Amazon S3 objects to replicate and where to store the replicas.',
  },
)

export type ReplicationRule = Static<typeof ReplicationRuleSchema>

export const ReplicationRulesSchema = Type.Array(ReplicationRuleSchema, { ref: 'ReplicationRules' })

export type ReplicationRules = Static<typeof ReplicationRulesSchema>

export const ReplicationConfigurationSchema = Type.Object(
  {
    Role: Type.Intersect([
      RoleSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that Amazon S3 assumes when replicating objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-how-setup.html">How to Set Up Replication</a> in the <i>Amazon S3 User Guide</i>.',
      }),
    ]),
    Rules: Type.Intersect([
      ReplicationRulesSchema,
      Type.Any({
        description:
          'A container for one or more replication rules. A replication configuration must have at least one rule and can contain a maximum of 1,000 rules. ',
      }),
    ]),
  },
  {
    ref: 'ReplicationConfiguration',
    description:
      'A container for replication rules. You can add up to 1,000 rules. The maximum size of a replication configuration is 2 MB.',
  },
)

export type ReplicationConfiguration = Static<typeof ReplicationConfigurationSchema>

export const GetBucketReplicationOutputSchema = Type.Object(
  { ReplicationConfiguration: Type.Optional(ReplicationConfigurationSchema) },
  {
    ref: 'GetBucketReplicationOutput',
    examples: [
      {
        ReplicationConfiguration: {
          Role: 'arn:aws:iam::acct-id:role/example-role',
          Rules: [
            {
              Destination: { Bucket: 'arn:aws:s3:::destination-bucket' },
              ID: 'MWIwNTkwZmItMTE3MS00ZTc3LWJkZDEtNzRmODQwYzc1OTQy',
              Prefix: 'Tax',
              Status: 'Enabled',
            },
          ],
        },
      },
    ],
  },
)

export type GetBucketReplicationOutput = Static<typeof GetBucketReplicationOutputSchema>

export const PayerSchema = Type.Union([Type.Literal('Requester'), Type.Literal('BucketOwner')], {
  ref: 'Payer',
})

export type Payer = Static<typeof PayerSchema>

export const GetBucketRequestPaymentOutputSchema = Type.Object(
  {
    Payer: Type.Optional(
      Type.Intersect([
        PayerSchema,
        Type.Any({ description: 'Specifies who pays for the download and request fees.' }),
      ]),
    ),
  },
  { ref: 'GetBucketRequestPaymentOutput', examples: [{ Payer: 'BucketOwner' }] },
)

export type GetBucketRequestPaymentOutput = Static<typeof GetBucketRequestPaymentOutputSchema>

export const GetBucketTaggingOutputSchema = Type.Object(
  { TagSet: Type.Intersect([TagSetSchema, Type.Any({ description: 'Contains the tag set.' })]) },
  {
    ref: 'GetBucketTaggingOutput',
    examples: [
      {
        TagSet: [
          { Key: 'key1', Value: 'value1' },
          { Key: 'key2', Value: 'value2' },
        ],
      },
    ],
  },
)

export type GetBucketTaggingOutput = Static<typeof GetBucketTaggingOutputSchema>

export const BucketVersioningStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Suspended')],
  { ref: 'BucketVersioningStatus' },
)

export type BucketVersioningStatus = Static<typeof BucketVersioningStatusSchema>

export const MFADeleteStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'MFADeleteStatus' },
)

export type MFADeleteStatus = Static<typeof MFADeleteStatusSchema>

export const GetBucketVersioningOutputSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        BucketVersioningStatusSchema,
        Type.Any({ description: 'The versioning state of the bucket.' }),
      ]),
    ),
    MFADelete: Type.Optional(
      Type.Intersect([
        MFADeleteStatusSchema,
        Type.Any({
          description:
            'Specifies whether MFA delete is enabled in the bucket versioning configuration. This element is only returned if the bucket has been configured with MFA delete. If the bucket has never been so configured, this element is not returned.',
        }),
      ]),
    ),
  },
  { ref: 'GetBucketVersioningOutput', examples: [{ MFADelete: 'Disabled', Status: 'Enabled' }] },
)

export type GetBucketVersioningOutput = Static<typeof GetBucketVersioningOutputSchema>

export const HostNameSchema = Type.String({ ref: 'HostName' })

export type HostName = Static<typeof HostNameSchema>

export const ProtocolSchema = Type.Union([Type.Literal('http'), Type.Literal('https')], {
  ref: 'Protocol',
})

export type Protocol = Static<typeof ProtocolSchema>

export const RedirectAllRequestsToSchema = Type.Object(
  {
    HostName: Type.Intersect([
      HostNameSchema,
      Type.Any({ description: 'Name of the host where requests are redirected.' }),
    ]),
    Protocol: Type.Optional(
      Type.Intersect([
        ProtocolSchema,
        Type.Any({
          description:
            'Protocol to use when redirecting requests. The default is the protocol that is used in the original request.',
        }),
      ]),
    ),
  },
  {
    ref: 'RedirectAllRequestsTo',
    description:
      'Specifies the redirect behavior of all requests to a website endpoint of an Amazon S3 bucket.',
  },
)

export type RedirectAllRequestsTo = Static<typeof RedirectAllRequestsToSchema>

export const SuffixSchema = Type.String({ ref: 'Suffix' })

export type Suffix = Static<typeof SuffixSchema>

export const IndexDocumentSchema = Type.Object(
  {
    Suffix: Type.Intersect([
      SuffixSchema,
      Type.Any({
        description:
          '<p>A suffix that is appended to a request that is for a directory on the website endpoint (for example,if the suffix is index.html and you make a request to samplebucket/images/ the data that is returned will be for the object with the key name images/index.html) The suffix must not be empty and must not include a slash character.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
      }),
    ]),
  },
  { ref: 'IndexDocument', description: 'Container for the <code>Suffix</code> element.' },
)

export type IndexDocument = Static<typeof IndexDocumentSchema>

export const ErrorDocumentSchema = Type.Object(
  {
    Key: Type.Intersect([
      ObjectKeySchema,
      Type.Any({
        description:
          '<p>The object key name to use when a 4XX class error occurs.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
      }),
    ]),
  },
  { ref: 'ErrorDocument', description: 'The error information.' },
)

export type ErrorDocument = Static<typeof ErrorDocumentSchema>

export const HttpErrorCodeReturnedEqualsSchema = Type.String({ ref: 'HttpErrorCodeReturnedEquals' })

export type HttpErrorCodeReturnedEquals = Static<typeof HttpErrorCodeReturnedEqualsSchema>

export const KeyPrefixEqualsSchema = Type.String({ ref: 'KeyPrefixEquals' })

export type KeyPrefixEquals = Static<typeof KeyPrefixEqualsSchema>

export const ConditionSchema = Type.Object(
  {
    HttpErrorCodeReturnedEquals: Type.Optional(
      Type.Intersect([
        HttpErrorCodeReturnedEqualsSchema,
        Type.Any({
          description:
            'The HTTP error code when the redirect is applied. In the event of an error, if the error code equals this value, then the specified redirect is applied. Required when parent element <code>Condition</code> is specified and sibling <code>KeyPrefixEquals</code> is not specified. If both are specified, then both must be true for the redirect to be applied.',
        }),
      ]),
    ),
    KeyPrefixEquals: Type.Optional(
      Type.Intersect([
        KeyPrefixEqualsSchema,
        Type.Any({
          description:
            '<p>The object key name prefix when the redirect is applied. For example, to redirect requests for <code>ExamplePage.html</code>, the key prefix will be <code>ExamplePage.html</code>. To redirect request for all pages with the prefix <code>docs/</code>, the key prefix will be <code>/docs</code>, which identifies all objects in the <code>docs/</code> folder. Required when the parent element <code>Condition</code> is specified and sibling <code>HttpErrorCodeReturnedEquals</code> is not specified. If both conditions are specified, both must be true for the redirect to be applied.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
        }),
      ]),
    ),
  },
  {
    ref: 'Condition',
    description:
      'A container for describing a condition that must be met for the specified redirect to apply. For example, 1. If request is for pages in the <code>/docs</code> folder, redirect to the <code>/documents</code> folder. 2. If request results in HTTP error 4xx, redirect request to another host where you might process the error.',
  },
)

export type Condition = Static<typeof ConditionSchema>

export const HttpRedirectCodeSchema = Type.String({ ref: 'HttpRedirectCode' })

export type HttpRedirectCode = Static<typeof HttpRedirectCodeSchema>

export const ReplaceKeyPrefixWithSchema = Type.String({ ref: 'ReplaceKeyPrefixWith' })

export type ReplaceKeyPrefixWith = Static<typeof ReplaceKeyPrefixWithSchema>

export const ReplaceKeyWithSchema = Type.String({ ref: 'ReplaceKeyWith' })

export type ReplaceKeyWith = Static<typeof ReplaceKeyWithSchema>

export const RedirectSchema = Type.Object(
  {
    HostName: Type.Optional(
      Type.Intersect([
        HostNameSchema,
        Type.Any({ description: 'The host name to use in the redirect request.' }),
      ]),
    ),
    HttpRedirectCode: Type.Optional(
      Type.Intersect([
        HttpRedirectCodeSchema,
        Type.Any({
          description:
            'The HTTP redirect code to use on the response. Not required if one of the siblings is present.',
        }),
      ]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([
        ProtocolSchema,
        Type.Any({
          description:
            'Protocol to use when redirecting requests. The default is the protocol that is used in the original request.',
        }),
      ]),
    ),
    ReplaceKeyPrefixWith: Type.Optional(
      Type.Intersect([
        ReplaceKeyPrefixWithSchema,
        Type.Any({
          description:
            '<p>The object key prefix to use in the redirect request. For example, to redirect requests for all pages with prefix <code>docs/</code> (objects in the <code>docs/</code> folder) to <code>documents/</code>, you can set a condition block with <code>KeyPrefixEquals</code> set to <code>docs/</code> and in the Redirect set <code>ReplaceKeyPrefixWith</code> to <code>/documents</code>. Not required if one of the siblings is present. Can be present only if <code>ReplaceKeyWith</code> is not provided.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
        }),
      ]),
    ),
    ReplaceKeyWith: Type.Optional(
      Type.Intersect([
        ReplaceKeyWithSchema,
        Type.Any({
          description:
            '<p>The specific object key to use in the redirect request. For example, redirect request to <code>error.html</code>. Not required if one of the siblings is present. Can be present only if <code>ReplaceKeyPrefixWith</code> is not provided.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
        }),
      ]),
    ),
  },
  {
    ref: 'Redirect',
    description:
      'Specifies how requests are redirected. In the event of an error, you can specify a different error code to return.',
  },
)

export type Redirect = Static<typeof RedirectSchema>

export const RoutingRuleSchema = Type.Object(
  {
    Condition: Type.Optional(
      Type.Intersect([
        ConditionSchema,
        Type.Any({
          description:
            'A container for describing a condition that must be met for the specified redirect to apply. For example, 1. If request is for pages in the <code>/docs</code> folder, redirect to the <code>/documents</code> folder. 2. If request results in HTTP error 4xx, redirect request to another host where you might process the error.',
        }),
      ]),
    ),
    Redirect: Type.Intersect([
      RedirectSchema,
      Type.Any({
        description:
          'Container for redirect information. You can redirect requests to another host, to another page, or with another protocol. In the event of an error, you can specify a different error code to return.',
      }),
    ]),
  },
  {
    ref: 'RoutingRule',
    description:
      'Specifies the redirect behavior and when a redirect is applied. For more information about routing rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/how-to-page-redirect.html#advanced-conditional-redirects">Configuring advanced conditional redirects</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export type RoutingRule = Static<typeof RoutingRuleSchema>

export const RoutingRulesSchema = Type.Array(Type.Intersect([RoutingRuleSchema, Type.Any()]), {
  ref: 'RoutingRules',
})

export type RoutingRules = Static<typeof RoutingRulesSchema>

export const GetBucketWebsiteOutputSchema = Type.Object(
  {
    RedirectAllRequestsTo: Type.Optional(
      Type.Intersect([
        RedirectAllRequestsToSchema,
        Type.Any({
          description:
            'Specifies the redirect behavior of all requests to a website endpoint of an Amazon S3 bucket.',
        }),
      ]),
    ),
    IndexDocument: Type.Optional(
      Type.Intersect([
        IndexDocumentSchema,
        Type.Any({
          description:
            'The name of the index document for the website (for example <code>index.html</code>).',
        }),
      ]),
    ),
    ErrorDocument: Type.Optional(
      Type.Intersect([
        ErrorDocumentSchema,
        Type.Any({
          description:
            'The object key name of the website error document to use for 4XX class errors.',
        }),
      ]),
    ),
    RoutingRules: Type.Optional(
      Type.Intersect([
        RoutingRulesSchema,
        Type.Any({
          description: 'Rules that define when a redirect is applied and the redirect behavior.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetBucketWebsiteOutput',
    examples: [{ ErrorDocument: { Key: 'error.html' }, IndexDocument: { Suffix: 'index.html' } }],
  },
)

export type GetBucketWebsiteOutput = Static<typeof GetBucketWebsiteOutputSchema>

export const BodySchema = Type.String({ ref: 'Body' })

export type Body = Static<typeof BodySchema>

export const MetadataSchema = Type.Record(Type.String(), MetadataValueSchema, { ref: 'Metadata' })

export type Metadata = Static<typeof MetadataSchema>

export const GetObjectOutputSchema = Type.Object(
  {
    Body: Type.Optional(Type.Intersect([BodySchema, Type.Any({ description: 'Object data.' })])),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'A map of metadata to store with the object in S3.' }),
      ]),
    ),
  },
  {
    ref: 'GetObjectOutput',
    examples: [
      {
        AcceptRanges: 'bytes',
        ContentLength: '3191',
        ContentType: 'image/jpeg',
        ETag: '"6805f2cfc46c0f04559748bb039d69ae"',
        LastModified: 'Thu, 15 Dec 2016 01:19:41 GMT',
        Metadata: {},
        TagCount: 2,
        VersionId: 'null',
      },
    ],
  },
)

export type GetObjectOutput = Static<typeof GetObjectOutputSchema>

export const NoSuchKeySchema = Type.Any({ ref: 'NoSuchKey' })

export type NoSuchKey = Static<typeof NoSuchKeySchema>

export const InvalidObjectStateSchema = Type.Any({ ref: 'InvalidObjectState' })

export type InvalidObjectState = Static<typeof InvalidObjectStateSchema>

export const GetObjectAclOutputSchema = Type.Object(
  {
    Owner: Type.Optional(
      Type.Intersect([
        OwnerSchema,
        Type.Any({ description: " Container for the bucket owner's display name and ID." }),
      ]),
    ),
    Grants: Type.Optional(
      Type.Intersect([GrantsSchema, Type.Any({ description: 'A list of grants.' })]),
    ),
  },
  {
    ref: 'GetObjectAclOutput',
    examples: [
      {
        Grants: [
          {
            Grantee: {
              DisplayName: 'owner-display-name',
              ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
              Type: 'CanonicalUser',
            },
            Permission: 'WRITE',
          },
          {
            Grantee: {
              DisplayName: 'owner-display-name',
              ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
              Type: 'CanonicalUser',
            },
            Permission: 'WRITE_ACP',
          },
          {
            Grantee: {
              DisplayName: 'owner-display-name',
              ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
              Type: 'CanonicalUser',
            },
            Permission: 'READ',
          },
          {
            Grantee: {
              DisplayName: 'owner-display-name',
              ID: '852b113eexamplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
              Type: 'CanonicalUser',
            },
            Permission: 'READ_ACP',
          },
        ],
        Owner: {
          DisplayName: 'owner-display-name',
          ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
        },
      },
    ],
  },
)

export type GetObjectAclOutput = Static<typeof GetObjectAclOutputSchema>

export const ChecksumSchema = Type.Object(
  {
    ChecksumCRC32: Type.Optional(
      Type.Intersect([
        ChecksumCRC32Schema,
        Type.Any({
          description:
            'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumCRC32C: Type.Optional(
      Type.Intersect([
        ChecksumCRC32CSchema,
        Type.Any({
          description:
            'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumSHA1: Type.Optional(
      Type.Intersect([
        ChecksumSHA1Schema,
        Type.Any({
          description:
            'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumSHA256: Type.Optional(
      Type.Intersect([
        ChecksumSHA256Schema,
        Type.Any({
          description:
            'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Checksum',
    description: 'Contains all the possible checksum or digest values for an object.',
  },
)

export type Checksum = Static<typeof ChecksumSchema>

export const PartsCountSchema = Type.Integer({ ref: 'PartsCount' })

export type PartsCount = Static<typeof PartsCountSchema>

export const PartNumberMarkerSchema = Type.Integer({ ref: 'PartNumberMarker' })

export type PartNumberMarker = Static<typeof PartNumberMarkerSchema>

export const NextPartNumberMarkerSchema = Type.Integer({ ref: 'NextPartNumberMarker' })

export type NextPartNumberMarker = Static<typeof NextPartNumberMarkerSchema>

export const MaxPartsSchema = Type.Integer({ ref: 'MaxParts' })

export type MaxParts = Static<typeof MaxPartsSchema>

export const IsTruncatedSchema = Type.Boolean({ ref: 'IsTruncated' })

export type IsTruncated = Static<typeof IsTruncatedSchema>

export const SizeSchema = Type.Integer({ ref: 'Size' })

export type Size = Static<typeof SizeSchema>

export const ObjectPartSchema = Type.Object(
  {
    PartNumber: Type.Optional(
      Type.Intersect([
        PartNumberSchema,
        Type.Any({
          description:
            'The part number identifying the part. This value is a positive integer between 1 and 10,000.',
        }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([
        SizeSchema,
        Type.Any({ description: 'The size of the uploaded part in bytes.' }),
      ]),
    ),
    ChecksumCRC32: Type.Optional(
      Type.Intersect([
        ChecksumCRC32Schema,
        Type.Any({
          description:
            'This header can be used as a data integrity check to verify that the data received is the same data that was originally sent. This header specifies the base64-encoded, 32-bit CRC32 checksum of the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html">Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumCRC32C: Type.Optional(
      Type.Intersect([
        ChecksumCRC32CSchema,
        Type.Any({
          description:
            'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumSHA1: Type.Optional(
      Type.Intersect([
        ChecksumSHA1Schema,
        Type.Any({
          description:
            'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumSHA256: Type.Optional(
      Type.Intersect([
        ChecksumSHA256Schema,
        Type.Any({
          description:
            'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'ObjectPart', description: 'A container for elements related to an individual part.' },
)

export type ObjectPart = Static<typeof ObjectPartSchema>

export const PartsListSchema = Type.Array(ObjectPartSchema, { ref: 'PartsList' })

export type PartsList = Static<typeof PartsListSchema>

export const GetObjectAttributesPartsSchema = Type.Object(
  {
    TotalPartsCount: Type.Optional(
      Type.Intersect([PartsCountSchema, Type.Any({ description: 'The total number of parts.' })]),
    ),
    PartNumberMarker: Type.Optional(
      Type.Intersect([
        PartNumberMarkerSchema,
        Type.Any({ description: 'The marker for the current part.' }),
      ]),
    ),
    NextPartNumberMarker: Type.Optional(
      Type.Intersect([
        NextPartNumberMarkerSchema,
        Type.Any({
          description:
            'When a list is truncated, this element specifies the last part in the list, as well as the value to use for the <code>PartNumberMarker</code> request parameter in a subsequent request.',
        }),
      ]),
    ),
    MaxParts: Type.Optional(
      Type.Intersect([
        MaxPartsSchema,
        Type.Any({ description: 'The maximum number of parts allowed in the response.' }),
      ]),
    ),
    IsTruncated: Type.Optional(
      Type.Intersect([
        IsTruncatedSchema,
        Type.Any({
          description:
            'Indicates whether the returned list of parts is truncated. A value of <code>true</code> indicates that the list was truncated. A list can be truncated if the number of parts exceeds the limit returned in the <code>MaxParts</code> element.',
        }),
      ]),
    ),
    Parts: Type.Optional(
      Type.Intersect([
        PartsListSchema,
        Type.Any({
          description:
            'A container for elements related to a particular part. A response can contain zero or more <code>Parts</code> elements.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetObjectAttributesParts',
    description: 'A collection of parts associated with a multipart upload.',
  },
)

export type GetObjectAttributesParts = Static<typeof GetObjectAttributesPartsSchema>

export const ObjectSizeSchema = Type.Integer({ ref: 'ObjectSize' })

export type ObjectSize = Static<typeof ObjectSizeSchema>

export const GetObjectAttributesOutputSchema = Type.Object(
  {
    ETag: Type.Optional(
      Type.Intersect([
        ETagSchema,
        Type.Any({
          description:
            'An ETag is an opaque identifier assigned by a web server to a specific version of a resource found at a URL.',
        }),
      ]),
    ),
    Checksum: Type.Optional(
      Type.Intersect([
        ChecksumSchema,
        Type.Any({ description: 'The checksum or digest of the object.' }),
      ]),
    ),
    ObjectParts: Type.Optional(
      Type.Intersect([
        GetObjectAttributesPartsSchema,
        Type.Any({ description: 'A collection of parts associated with a multipart upload.' }),
      ]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        StorageClassSchema,
        Type.Any({
          description:
            '<p>Provides the storage class information of the object. Amazon S3 returns this header for all objects except for S3 Standard storage class objects.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/storage-class-intro.html">Storage Classes</a>.</p>',
        }),
      ]),
    ),
    ObjectSize: Type.Optional(
      Type.Intersect([
        ObjectSizeSchema,
        Type.Any({ description: 'The size of the object in bytes.' }),
      ]),
    ),
  },
  { ref: 'GetObjectAttributesOutput' },
)

export type GetObjectAttributesOutput = Static<typeof GetObjectAttributesOutputSchema>

export const ObjectAttributesSchema = Type.Union(
  [
    Type.Literal('ETag'),
    Type.Literal('Checksum'),
    Type.Literal('ObjectParts'),
    Type.Literal('StorageClass'),
    Type.Literal('ObjectSize'),
  ],
  { ref: 'ObjectAttributes' },
)

export type ObjectAttributes = Static<typeof ObjectAttributesSchema>

export const ObjectLockLegalHoldStatusSchema = Type.Union(
  [Type.Literal('ON'), Type.Literal('OFF')],
  { ref: 'ObjectLockLegalHoldStatus' },
)

export type ObjectLockLegalHoldStatus = Static<typeof ObjectLockLegalHoldStatusSchema>

export const ObjectLockLegalHoldSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        ObjectLockLegalHoldStatusSchema,
        Type.Any({
          description: 'Indicates whether the specified object has a legal hold in place.',
        }),
      ]),
    ),
  },
  { ref: 'ObjectLockLegalHold', description: 'A legal hold configuration for an object.' },
)

export type ObjectLockLegalHold = Static<typeof ObjectLockLegalHoldSchema>

export const GetObjectLegalHoldOutputSchema = Type.Object(
  {
    LegalHold: Type.Optional(
      Type.Intersect([
        ObjectLockLegalHoldSchema,
        Type.Any({ description: 'The current legal hold status for the specified object.' }),
      ]),
    ),
  },
  { ref: 'GetObjectLegalHoldOutput' },
)

export type GetObjectLegalHoldOutput = Static<typeof GetObjectLegalHoldOutputSchema>

export const ObjectLockEnabledSchema = Type.Literal('Enabled', { ref: 'ObjectLockEnabled' })

export type ObjectLockEnabled = Static<typeof ObjectLockEnabledSchema>

export const ObjectLockRetentionModeSchema = Type.Union(
  [Type.Literal('GOVERNANCE'), Type.Literal('COMPLIANCE')],
  { ref: 'ObjectLockRetentionMode' },
)

export type ObjectLockRetentionMode = Static<typeof ObjectLockRetentionModeSchema>

export const YearsSchema = Type.Integer({ ref: 'Years' })

export type Years = Static<typeof YearsSchema>

export const DefaultRetentionSchema = Type.Object(
  {
    Mode: Type.Optional(
      Type.Intersect([
        ObjectLockRetentionModeSchema,
        Type.Any({
          description:
            'The default Object Lock retention mode you want to apply to new objects placed in the specified bucket. Must be used with either <code>Days</code> or <code>Years</code>.',
        }),
      ]),
    ),
    Days: Type.Optional(
      Type.Intersect([
        DaysSchema,
        Type.Any({
          description:
            'The number of days that you want to specify for the default retention period. Must be used with <code>Mode</code>.',
        }),
      ]),
    ),
    Years: Type.Optional(
      Type.Intersect([
        YearsSchema,
        Type.Any({
          description:
            'The number of years that you want to specify for the default retention period. Must be used with <code>Mode</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DefaultRetention',
    description:
      '<p>The container element for specifying the default Object Lock retention settings for new objects placed in the specified bucket.</p> <note> <ul> <li> <p>The <code>DefaultRetention</code> settings require both a mode and a period.</p> </li> <li> <p>The <code>DefaultRetention</code> period can be either <code>Days</code> or <code>Years</code> but you must select one. You cannot specify <code>Days</code> and <code>Years</code> at the same time.</p> </li> </ul> </note>',
  },
)

export type DefaultRetention = Static<typeof DefaultRetentionSchema>

export const ObjectLockRuleSchema = Type.Object(
  {
    DefaultRetention: Type.Optional(
      Type.Intersect([
        DefaultRetentionSchema,
        Type.Any({
          description:
            'The default Object Lock retention mode and period that you want to apply to new objects placed in the specified bucket. Bucket settings require both a mode and a period. The period can be either <code>Days</code> or <code>Years</code> but you must select one. You cannot specify <code>Days</code> and <code>Years</code> at the same time.',
        }),
      ]),
    ),
  },
  { ref: 'ObjectLockRule', description: 'The container element for an Object Lock rule.' },
)

export type ObjectLockRule = Static<typeof ObjectLockRuleSchema>

export const ObjectLockConfigurationSchema = Type.Object(
  {
    ObjectLockEnabled: Type.Optional(
      Type.Intersect([
        ObjectLockEnabledSchema,
        Type.Any({
          description:
            'Indicates whether this bucket has an Object Lock configuration enabled. Enable <code>ObjectLockEnabled</code> when you apply <code>ObjectLockConfiguration</code> to a bucket. ',
        }),
      ]),
    ),
    Rule: Type.Optional(
      Type.Intersect([
        ObjectLockRuleSchema,
        Type.Any({
          description:
            'Specifies the Object Lock rule for the specified object. Enable the this rule when you apply <code>ObjectLockConfiguration</code> to a bucket. Bucket settings require both a mode and a period. The period can be either <code>Days</code> or <code>Years</code> but you must select one. You cannot specify <code>Days</code> and <code>Years</code> at the same time.',
        }),
      ]),
    ),
  },
  {
    ref: 'ObjectLockConfiguration',
    description: 'The container element for Object Lock configuration parameters.',
  },
)

export type ObjectLockConfiguration = Static<typeof ObjectLockConfigurationSchema>

export const GetObjectLockConfigurationOutputSchema = Type.Object(
  {
    ObjectLockConfiguration: Type.Optional(
      Type.Intersect([
        ObjectLockConfigurationSchema,
        Type.Any({ description: "The specified bucket's Object Lock configuration." }),
      ]),
    ),
  },
  { ref: 'GetObjectLockConfigurationOutput' },
)

export type GetObjectLockConfigurationOutput = Static<typeof GetObjectLockConfigurationOutputSchema>

export const ObjectLockRetentionSchema = Type.Object(
  {
    Mode: Type.Optional(
      Type.Intersect([
        ObjectLockRetentionModeSchema,
        Type.Any({ description: 'Indicates the Retention mode for the specified object.' }),
      ]),
    ),
    RetainUntilDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date on which this Object Lock Retention will expire.' }),
      ]),
    ),
  },
  { ref: 'ObjectLockRetention', description: 'A Retention configuration for an object.' },
)

export type ObjectLockRetention = Static<typeof ObjectLockRetentionSchema>

export const GetObjectRetentionOutputSchema = Type.Object(
  {
    Retention: Type.Optional(
      Type.Intersect([
        ObjectLockRetentionSchema,
        Type.Any({ description: "The container element for an object's retention settings." }),
      ]),
    ),
  },
  { ref: 'GetObjectRetentionOutput' },
)

export type GetObjectRetentionOutput = Static<typeof GetObjectRetentionOutputSchema>

export const GetObjectTaggingOutputSchema = Type.Object(
  { TagSet: Type.Intersect([TagSetSchema, Type.Any({ description: 'Contains the tag set.' })]) },
  {
    ref: 'GetObjectTaggingOutput',
    examples: [
      {
        TagSet: [
          { Key: 'Key4', Value: 'Value4' },
          { Key: 'Key3', Value: 'Value3' },
        ],
        VersionId: 'null',
      },
    ],
  },
)

export type GetObjectTaggingOutput = Static<typeof GetObjectTaggingOutputSchema>

export const GetObjectTorrentOutputSchema = Type.Object(
  {
    Body: Type.Optional(
      Type.Intersect([
        BodySchema,
        Type.Any({
          description: 'A Bencoded dictionary as defined by the BitTorrent specification',
        }),
      ]),
    ),
  },
  { ref: 'GetObjectTorrentOutput', examples: [{}] },
)

export type GetObjectTorrentOutput = Static<typeof GetObjectTorrentOutputSchema>

export const SettingSchema = Type.Boolean({ ref: 'Setting' })

export type Setting = Static<typeof SettingSchema>

export const PublicAccessBlockConfigurationSchema = Type.Object(
  {
    BlockPublicAcls: Type.Optional(
      Type.Intersect([
        SettingSchema,
        Type.Any({
          description:
            "<p>Specifies whether Amazon S3 should block public access control lists (ACLs) for this bucket and objects in this bucket. Setting this element to <code>TRUE</code> causes the following behavior:</p> <ul> <li> <p>PUT Bucket ACL and PUT Object ACL calls fail if the specified ACL is public.</p> </li> <li> <p>PUT Object calls fail if the request includes a public ACL.</p> </li> <li> <p>PUT Bucket calls fail if the request includes a public ACL.</p> </li> </ul> <p>Enabling this setting doesn't affect existing policies or ACLs.</p>",
        }),
      ]),
    ),
    IgnorePublicAcls: Type.Optional(
      Type.Intersect([
        SettingSchema,
        Type.Any({
          description:
            "<p>Specifies whether Amazon S3 should ignore public ACLs for this bucket and objects in this bucket. Setting this element to <code>TRUE</code> causes Amazon S3 to ignore all public ACLs on this bucket and objects in this bucket.</p> <p>Enabling this setting doesn't affect the persistence of any existing ACLs and doesn't prevent new public ACLs from being set.</p>",
        }),
      ]),
    ),
    BlockPublicPolicy: Type.Optional(
      Type.Intersect([
        SettingSchema,
        Type.Any({
          description:
            "<p>Specifies whether Amazon S3 should block public bucket policies for this bucket. Setting this element to <code>TRUE</code> causes Amazon S3 to reject calls to PUT Bucket policy if the specified bucket policy allows public access. </p> <p>Enabling this setting doesn't affect existing bucket policies.</p>",
        }),
      ]),
    ),
    RestrictPublicBuckets: Type.Optional(
      Type.Intersect([
        SettingSchema,
        Type.Any({
          description:
            "<p>Specifies whether Amazon S3 should restrict public bucket policies for this bucket. Setting this element to <code>TRUE</code> restricts access to this bucket to only Amazon Web Service principals and authorized users within this account if the bucket has a public policy.</p> <p>Enabling this setting doesn't affect previously stored bucket policies, except that public and cross-account access within any public bucket policy, including non-public delegation to specific accounts, is blocked.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'PublicAccessBlockConfiguration',
    description:
      'The PublicAccessBlock configuration that you want to apply to this Amazon S3 bucket. You can enable the configuration options in any combination. For more information about when Amazon S3 considers a bucket or object public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>. ',
  },
)

export type PublicAccessBlockConfiguration = Static<typeof PublicAccessBlockConfigurationSchema>

export const GetPublicAccessBlockOutputSchema = Type.Object(
  {
    PublicAccessBlockConfiguration: Type.Optional(
      Type.Intersect([
        PublicAccessBlockConfigurationSchema,
        Type.Any({
          description:
            'The <code>PublicAccessBlock</code> configuration currently in effect for this Amazon S3 bucket.',
        }),
      ]),
    ),
  },
  { ref: 'GetPublicAccessBlockOutput' },
)

export type GetPublicAccessBlockOutput = Static<typeof GetPublicAccessBlockOutputSchema>

export const NoSuchBucketSchema = Type.Any({ ref: 'NoSuchBucket' })

export type NoSuchBucket = Static<typeof NoSuchBucketSchema>

export const HeadObjectOutputSchema = Type.Object(
  {
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'A map of metadata to store with the object in S3.' }),
      ]),
    ),
  },
  {
    ref: 'HeadObjectOutput',
    examples: [
      {
        AcceptRanges: 'bytes',
        ContentLength: '3191',
        ContentType: 'image/jpeg',
        ETag: '"6805f2cfc46c0f04559748bb039d69ae"',
        LastModified: 'Thu, 15 Dec 2016 01:19:41 GMT',
        Metadata: {},
        VersionId: 'null',
      },
    ],
  },
)

export type HeadObjectOutput = Static<typeof HeadObjectOutputSchema>

export const TokenSchema = Type.String({ ref: 'Token' })

export type Token = Static<typeof TokenSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const AnalyticsConfigurationListSchema = Type.Array(AnalyticsConfigurationSchema, {
  ref: 'AnalyticsConfigurationList',
})

export type AnalyticsConfigurationList = Static<typeof AnalyticsConfigurationListSchema>

export const ListBucketAnalyticsConfigurationsOutputSchema = Type.Object(
  {
    IsTruncated: Type.Optional(
      Type.Intersect([
        IsTruncatedSchema,
        Type.Any({
          description:
            'Indicates whether the returned list of analytics configurations is complete. A value of true indicates that the list is not complete and the NextContinuationToken will be provided for a subsequent request.',
        }),
      ]),
    ),
    ContinuationToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'The marker that is used as a starting point for this analytics configuration list response. This value is present if it was sent in the request.',
        }),
      ]),
    ),
    NextContinuationToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' <code>NextContinuationToken</code> is sent when <code>isTruncated</code> is true, which indicates that there are more analytics configurations to list. The next request must include this <code>NextContinuationToken</code>. The token is obfuscated and is not a usable value.',
        }),
      ]),
    ),
    AnalyticsConfigurationList: Type.Optional(
      Type.Intersect([
        AnalyticsConfigurationListSchema,
        Type.Any({ description: 'The list of analytics configurations for a bucket.' }),
      ]),
    ),
  },
  { ref: 'ListBucketAnalyticsConfigurationsOutput' },
)

export type ListBucketAnalyticsConfigurationsOutput = Static<
  typeof ListBucketAnalyticsConfigurationsOutputSchema
>

export const IntelligentTieringConfigurationListSchema = Type.Array(
  IntelligentTieringConfigurationSchema,
  { ref: 'IntelligentTieringConfigurationList' },
)

export type IntelligentTieringConfigurationList = Static<
  typeof IntelligentTieringConfigurationListSchema
>

export const ListBucketIntelligentTieringConfigurationsOutputSchema = Type.Object(
  {
    IsTruncated: Type.Optional(
      Type.Intersect([
        IsTruncatedSchema,
        Type.Any({
          description:
            'Indicates whether the returned list of analytics configurations is complete. A value of <code>true</code> indicates that the list is not complete and the <code>NextContinuationToken</code> will be provided for a subsequent request.',
        }),
      ]),
    ),
    ContinuationToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'The <code>ContinuationToken</code> that represents a placeholder from where this request should begin.',
        }),
      ]),
    ),
    NextContinuationToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The marker used to continue this inventory configuration listing. Use the <code>NextContinuationToken</code> from this response to continue the listing in a subsequent request. The continuation token is an opaque value that Amazon S3 understands.',
        }),
      ]),
    ),
    IntelligentTieringConfigurationList: Type.Optional(
      Type.Intersect([
        IntelligentTieringConfigurationListSchema,
        Type.Any({
          description: 'The list of S3 Intelligent-Tiering configurations for a bucket.',
        }),
      ]),
    ),
  },
  { ref: 'ListBucketIntelligentTieringConfigurationsOutput' },
)

export type ListBucketIntelligentTieringConfigurationsOutput = Static<
  typeof ListBucketIntelligentTieringConfigurationsOutputSchema
>

export const InventoryConfigurationListSchema = Type.Array(InventoryConfigurationSchema, {
  ref: 'InventoryConfigurationList',
})

export type InventoryConfigurationList = Static<typeof InventoryConfigurationListSchema>

export const ListBucketInventoryConfigurationsOutputSchema = Type.Object(
  {
    ContinuationToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If sent in the request, the marker that is used as a starting point for this inventory configuration list response.',
        }),
      ]),
    ),
    InventoryConfigurationList: Type.Optional(
      Type.Intersect([
        InventoryConfigurationListSchema,
        Type.Any({ description: 'The list of inventory configurations for a bucket.' }),
      ]),
    ),
    IsTruncated: Type.Optional(
      Type.Intersect([
        IsTruncatedSchema,
        Type.Any({
          description:
            'Tells whether the returned list of inventory configurations is complete. A value of true indicates that the list is not complete and the NextContinuationToken is provided for a subsequent request.',
        }),
      ]),
    ),
    NextContinuationToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The marker used to continue this inventory configuration listing. Use the <code>NextContinuationToken</code> from this response to continue the listing in a subsequent request. The continuation token is an opaque value that Amazon S3 understands.',
        }),
      ]),
    ),
  },
  { ref: 'ListBucketInventoryConfigurationsOutput' },
)

export type ListBucketInventoryConfigurationsOutput = Static<
  typeof ListBucketInventoryConfigurationsOutputSchema
>

export const MetricsConfigurationListSchema = Type.Array(MetricsConfigurationSchema, {
  ref: 'MetricsConfigurationList',
})

export type MetricsConfigurationList = Static<typeof MetricsConfigurationListSchema>

export const ListBucketMetricsConfigurationsOutputSchema = Type.Object(
  {
    IsTruncated: Type.Optional(
      Type.Intersect([
        IsTruncatedSchema,
        Type.Any({
          description:
            'Indicates whether the returned list of metrics configurations is complete. A value of true indicates that the list is not complete and the NextContinuationToken will be provided for a subsequent request.',
        }),
      ]),
    ),
    ContinuationToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'The marker that is used as a starting point for this metrics configuration list response. This value is present if it was sent in the request.',
        }),
      ]),
    ),
    NextContinuationToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The marker used to continue a metrics configuration listing that has been truncated. Use the <code>NextContinuationToken</code> from a previously truncated list response to continue the listing. The continuation token is an opaque value that Amazon S3 understands.',
        }),
      ]),
    ),
    MetricsConfigurationList: Type.Optional(
      Type.Intersect([
        MetricsConfigurationListSchema,
        Type.Any({ description: 'The list of metrics configurations for a bucket.' }),
      ]),
    ),
  },
  { ref: 'ListBucketMetricsConfigurationsOutput' },
)

export type ListBucketMetricsConfigurationsOutput = Static<
  typeof ListBucketMetricsConfigurationsOutputSchema
>

export const CreationDateSchema = Type.String({ ref: 'CreationDate', format: 'date-time' })

export type CreationDate = Static<typeof CreationDateSchema>

export const BucketSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([BucketNameSchema, Type.Any({ description: 'The name of the bucket.' })]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({
          description:
            'Date the bucket was created. This date can change when making changes to your bucket, such as editing its bucket policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'Bucket',
    description:
      ' In terms of implementation, a Bucket is a resource. An Amazon S3 bucket name is globally unique, and the namespace is shared by all Amazon Web Services accounts. ',
  },
)

export type Bucket = Static<typeof BucketSchema>

export const BucketsSchema = Type.Array(Type.Intersect([BucketSchema, Type.Any()]), {
  ref: 'Buckets',
})

export type Buckets = Static<typeof BucketsSchema>

export const ListBucketsOutputSchema = Type.Object(
  {
    Buckets: Type.Optional(
      Type.Intersect([
        BucketsSchema,
        Type.Any({ description: 'The list of buckets owned by the requester.' }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([OwnerSchema, Type.Any({ description: 'The owner of the buckets listed.' })]),
    ),
  },
  {
    ref: 'ListBucketsOutput',
    examples: [
      {
        Buckets: [
          { CreationDate: '2012-02-15T21:03:02.000Z', Name: 'examplebucket' },
          { CreationDate: '2011-07-24T19:33:50.000Z', Name: 'examplebucket2' },
          { CreationDate: '2010-12-17T00:56:49.000Z', Name: 'examplebucket3' },
        ],
        Owner: {
          DisplayName: 'own-display-name',
          ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31',
        },
      },
    ],
  },
)

export type ListBucketsOutput = Static<typeof ListBucketsOutputSchema>

export const KeyMarkerSchema = Type.String({ ref: 'KeyMarker' })

export type KeyMarker = Static<typeof KeyMarkerSchema>

export const UploadIdMarkerSchema = Type.String({ ref: 'UploadIdMarker' })

export type UploadIdMarker = Static<typeof UploadIdMarkerSchema>

export const NextKeyMarkerSchema = Type.String({ ref: 'NextKeyMarker' })

export type NextKeyMarker = Static<typeof NextKeyMarkerSchema>

export const DelimiterSchema = Type.String({ ref: 'Delimiter' })

export type Delimiter = Static<typeof DelimiterSchema>

export const NextUploadIdMarkerSchema = Type.String({ ref: 'NextUploadIdMarker' })

export type NextUploadIdMarker = Static<typeof NextUploadIdMarkerSchema>

export const MaxUploadsSchema = Type.Integer({ ref: 'MaxUploads' })

export type MaxUploads = Static<typeof MaxUploadsSchema>

export const InitiatedSchema = Type.String({ ref: 'Initiated', format: 'date-time' })

export type Initiated = Static<typeof InitiatedSchema>

export const InitiatorSchema = Type.Object(
  {
    ID: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({
          description:
            'If the principal is an Amazon Web Services account, it provides the Canonical User ID. If the principal is an IAM User, it provides a user ARN value.',
        }),
      ]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([DisplayNameSchema, Type.Any({ description: 'Name of the Principal.' })]),
    ),
  },
  {
    ref: 'Initiator',
    description: 'Container element that identifies who initiated the multipart upload. ',
  },
)

export type Initiator = Static<typeof InitiatorSchema>

export const ChecksumAlgorithmSchema = Type.Union(
  [Type.Literal('CRC32'), Type.Literal('CRC32C'), Type.Literal('SHA1'), Type.Literal('SHA256')],
  { ref: 'ChecksumAlgorithm' },
)

export type ChecksumAlgorithm = Static<typeof ChecksumAlgorithmSchema>

export const MultipartUploadSchema = Type.Object(
  {
    UploadId: Type.Optional(
      Type.Intersect([
        MultipartUploadIdSchema,
        Type.Any({ description: 'Upload ID that identifies the multipart upload.' }),
      ]),
    ),
    Key: Type.Optional(
      Type.Intersect([
        ObjectKeySchema,
        Type.Any({
          description: 'Key of the object for which the multipart upload was initiated.',
        }),
      ]),
    ),
    Initiated: Type.Optional(
      Type.Intersect([
        InitiatedSchema,
        Type.Any({ description: 'Date and time at which the multipart upload was initiated.' }),
      ]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        StorageClassSchema,
        Type.Any({ description: 'The class of storage used to store the object.' }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        OwnerSchema,
        Type.Any({
          description: 'Specifies the owner of the object that is part of the multipart upload. ',
        }),
      ]),
    ),
    Initiator: Type.Optional(
      Type.Intersect([
        InitiatorSchema,
        Type.Any({ description: 'Identifies who initiated the multipart upload.' }),
      ]),
    ),
    ChecksumAlgorithm: Type.Optional(
      Type.Intersect([
        ChecksumAlgorithmSchema,
        Type.Any({
          description: 'The algorithm that was used to create a checksum of the object.',
        }),
      ]),
    ),
  },
  {
    ref: 'MultipartUpload',
    description: 'Container for the <code>MultipartUpload</code> for the Amazon S3 object.',
  },
)

export type MultipartUpload = Static<typeof MultipartUploadSchema>

export const MultipartUploadListSchema = Type.Array(MultipartUploadSchema, {
  ref: 'MultipartUploadList',
})

export type MultipartUploadList = Static<typeof MultipartUploadListSchema>

export const CommonPrefixSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({ description: 'Container for the specified common prefix.' }),
      ]),
    ),
  },
  {
    ref: 'CommonPrefix',
    description:
      'Container for all (if there are any) keys between Prefix and the next occurrence of the string specified by a delimiter. CommonPrefixes lists keys that act like subdirectories in the directory specified by Prefix. For example, if the prefix is notes/ and the delimiter is a slash (/) as in notes/summer/july, the common prefix is notes/summer/. ',
  },
)

export type CommonPrefix = Static<typeof CommonPrefixSchema>

export const CommonPrefixListSchema = Type.Array(CommonPrefixSchema, { ref: 'CommonPrefixList' })

export type CommonPrefixList = Static<typeof CommonPrefixListSchema>

export const EncodingTypeSchema = Type.Literal('url', {
  ref: 'EncodingType',
  description:
    'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
})

export type EncodingType = Static<typeof EncodingTypeSchema>

export const ListMultipartUploadsOutputSchema = Type.Object(
  {
    Bucket: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({
          description:
            'The name of the bucket to which the multipart upload was initiated. Does not return the access point ARN or access point alias if used.',
        }),
      ]),
    ),
    KeyMarker: Type.Optional(
      Type.Intersect([
        KeyMarkerSchema,
        Type.Any({ description: 'The key at or after which the listing began.' }),
      ]),
    ),
    UploadIdMarker: Type.Optional(
      Type.Intersect([
        UploadIdMarkerSchema,
        Type.Any({ description: 'Upload ID after which listing began.' }),
      ]),
    ),
    NextKeyMarker: Type.Optional(
      Type.Intersect([
        NextKeyMarkerSchema,
        Type.Any({
          description:
            'When a list is truncated, this element specifies the value that should be used for the key-marker request parameter in a subsequent request.',
        }),
      ]),
    ),
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            'When a prefix is provided in the request, this field contains the specified prefix. The result contains only keys starting with the specified prefix.',
        }),
      ]),
    ),
    Delimiter: Type.Optional(
      Type.Intersect([
        DelimiterSchema,
        Type.Any({
          description:
            "Contains the delimiter you specified in the request. If you don't specify a delimiter in your request, this element is absent from the response.",
        }),
      ]),
    ),
    NextUploadIdMarker: Type.Optional(
      Type.Intersect([
        NextUploadIdMarkerSchema,
        Type.Any({
          description:
            'When a list is truncated, this element specifies the value that should be used for the <code>upload-id-marker</code> request parameter in a subsequent request.',
        }),
      ]),
    ),
    MaxUploads: Type.Optional(
      Type.Intersect([
        MaxUploadsSchema,
        Type.Any({
          description:
            'Maximum number of multipart uploads that could have been included in the response.',
        }),
      ]),
    ),
    IsTruncated: Type.Optional(
      Type.Intersect([
        IsTruncatedSchema,
        Type.Any({
          description:
            'Indicates whether the returned list of multipart uploads is truncated. A value of true indicates that the list was truncated. The list can be truncated if the number of multipart uploads exceeds the limit allowed or specified by max uploads.',
        }),
      ]),
    ),
    Uploads: Type.Optional(
      Type.Intersect([
        MultipartUploadListSchema,
        Type.Any({
          description:
            'Container for elements related to a particular multipart upload. A response can contain zero or more <code>Upload</code> elements.',
        }),
      ]),
    ),
    CommonPrefixes: Type.Optional(
      Type.Intersect([
        CommonPrefixListSchema,
        Type.Any({
          description:
            'If you specify a delimiter in the request, then the result returns each distinct key prefix containing the delimiter in a <code>CommonPrefixes</code> element. The distinct key prefixes are returned in the <code>Prefix</code> child element.',
        }),
      ]),
    ),
    EncodingType: Type.Optional(
      Type.Intersect([
        EncodingTypeSchema,
        Type.Any({
          description:
            '<p>Encoding type used by Amazon S3 to encode object keys in the response.</p> <p>If you specify the <code>encoding-type</code> request parameter, Amazon S3 includes this element in the response, and returns encoded key name values in the following response elements:</p> <p> <code>Delimiter</code>, <code>KeyMarker</code>, <code>Prefix</code>, <code>NextKeyMarker</code>, <code>Key</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ListMultipartUploadsOutput',
    examples: [
      {
        Bucket: 'acl1',
        IsTruncated: true,
        KeyMarker: '',
        MaxUploads: '2',
        NextKeyMarker: 'someobjectkey',
        NextUploadIdMarker:
          'examplelo91lv1iwvWpvCiJWugw2xXLPAD7Z8cJyX9.WiIRgNrdG6Ldsn.9FtS63TCl1Uf5faTB.1U5Ckcbmdw--',
        UploadIdMarker: '',
        Uploads: [
          {
            Initiated: '2014-05-01T05:40:58.000Z',
            Initiator: {
              DisplayName: 'ownder-display-name',
              ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
            },
            Key: 'JavaFile',
            Owner: {
              DisplayName: 'mohanataws',
              ID: '852b113e7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
            },
            StorageClass: 'STANDARD',
            UploadId:
              'gZ30jIqlUa.CInXklLQtSMJITdUnoZ1Y5GACB5UckOtspm5zbDMCkPF_qkfZzMiFZ6dksmcnqxJyIBvQMG9X9Q--',
          },
          {
            Initiated: '2014-05-01T05:41:27.000Z',
            Initiator: {
              DisplayName: 'ownder-display-name',
              ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
            },
            Key: 'JavaFile',
            Owner: {
              DisplayName: 'ownder-display-name',
              ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
            },
            StorageClass: 'STANDARD',
            UploadId:
              'b7tZSqIlo91lv1iwvWpvCiJWugw2xXLPAD7Z8cJyX9.WiIRgNrdG6Ldsn.9FtS63TCl1Uf5faTB.1U5Ckcbmdw--',
          },
        ],
      },
    ],
  },
)

export type ListMultipartUploadsOutput = Static<typeof ListMultipartUploadsOutputSchema>

export const VersionIdMarkerSchema = Type.String({ ref: 'VersionIdMarker' })

export type VersionIdMarker = Static<typeof VersionIdMarkerSchema>

export const NextVersionIdMarkerSchema = Type.String({ ref: 'NextVersionIdMarker' })

export type NextVersionIdMarker = Static<typeof NextVersionIdMarkerSchema>

export const ChecksumAlgorithmListSchema = Type.Array(ChecksumAlgorithmSchema, {
  ref: 'ChecksumAlgorithmList',
})

export type ChecksumAlgorithmList = Static<typeof ChecksumAlgorithmListSchema>

export const ObjectVersionStorageClassSchema = Type.Literal('STANDARD', {
  ref: 'ObjectVersionStorageClass',
})

export type ObjectVersionStorageClass = Static<typeof ObjectVersionStorageClassSchema>

export const IsLatestSchema = Type.Boolean({ ref: 'IsLatest' })

export type IsLatest = Static<typeof IsLatestSchema>

export const IsRestoreInProgressSchema = Type.Boolean({ ref: 'IsRestoreInProgress' })

export type IsRestoreInProgress = Static<typeof IsRestoreInProgressSchema>

export const RestoreExpiryDateSchema = Type.String({
  ref: 'RestoreExpiryDate',
  format: 'date-time',
})

export type RestoreExpiryDate = Static<typeof RestoreExpiryDateSchema>

export const RestoreStatusSchema = Type.Object(
  {
    IsRestoreInProgress: Type.Optional(
      Type.Intersect([
        IsRestoreInProgressSchema,
        Type.Any({
          description:
            '<p>Specifies whether the object is currently being restored. If the object restoration is in progress, the header returns the value <code>TRUE</code>. For example:</p> <p> <code>x-amz-optional-object-attributes: IsRestoreInProgress="true"</code> </p> <p>If the object restoration has completed, the header returns the value <code>FALSE</code>. For example:</p> <p> <code>x-amz-optional-object-attributes: IsRestoreInProgress="false", RestoreExpiryDate="2012-12-21T00:00:00.000Z"</code> </p> <p>If the object hasn\'t been restored, there is no header response.</p>',
        }),
      ]),
    ),
    RestoreExpiryDate: Type.Optional(
      Type.Intersect([
        RestoreExpiryDateSchema,
        Type.Any({
          description:
            '<p>Indicates when the restored copy will expire. This value is populated only if the object has already been restored. For example:</p> <p> <code>x-amz-optional-object-attributes: IsRestoreInProgress="false", RestoreExpiryDate="2012-12-21T00:00:00.000Z"</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'RestoreStatus',
    description:
      'Specifies the restoration status of an object. Objects in certain storage classes must be restored before they can be retrieved. For more information about these storage classes and how to work with archived objects, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/archived-objects.html"> Working with archived objects</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export type RestoreStatus = Static<typeof RestoreStatusSchema>

export const ObjectVersionSchema = Type.Object(
  {
    ETag: Type.Optional(
      Type.Intersect([
        ETagSchema,
        Type.Any({ description: 'The entity tag is an MD5 hash of that version of the object.' }),
      ]),
    ),
    ChecksumAlgorithm: Type.Optional(
      Type.Intersect([
        ChecksumAlgorithmListSchema,
        Type.Any({
          description: 'The algorithm that was used to create a checksum of the object.',
        }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([SizeSchema, Type.Any({ description: 'Size in bytes of the object.' })]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        ObjectVersionStorageClassSchema,
        Type.Any({ description: 'The class of storage used to store the object.' }),
      ]),
    ),
    Key: Type.Optional(
      Type.Intersect([ObjectKeySchema, Type.Any({ description: 'The object key.' })]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        ObjectVersionIdSchema,
        Type.Any({ description: 'Version ID of an object.' }),
      ]),
    ),
    IsLatest: Type.Optional(
      Type.Intersect([
        IsLatestSchema,
        Type.Any({
          description:
            'Specifies whether the object is (true) or is not (false) the latest version of an object.',
        }),
      ]),
    ),
    LastModified: Type.Optional(
      Type.Intersect([
        LastModifiedSchema,
        Type.Any({ description: 'Date and time the object was last modified.' }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        OwnerSchema,
        Type.Any({ description: 'Specifies the owner of the object.' }),
      ]),
    ),
    RestoreStatus: Type.Optional(
      Type.Intersect([
        RestoreStatusSchema,
        Type.Any({
          description:
            'Specifies the restoration status of an object. Objects in certain storage classes must be restored before they can be retrieved. For more information about these storage classes and how to work with archived objects, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/archived-objects.html"> Working with archived objects</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'ObjectVersion', description: 'The version of an object.' },
)

export type ObjectVersion = Static<typeof ObjectVersionSchema>

export const ObjectVersionListSchema = Type.Array(ObjectVersionSchema, { ref: 'ObjectVersionList' })

export type ObjectVersionList = Static<typeof ObjectVersionListSchema>

export const DeleteMarkerEntrySchema = Type.Object(
  {
    Owner: Type.Optional(
      Type.Intersect([
        OwnerSchema,
        Type.Any({ description: 'The account that created the delete marker.&gt;' }),
      ]),
    ),
    Key: Type.Optional(
      Type.Intersect([ObjectKeySchema, Type.Any({ description: 'The object key.' })]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        ObjectVersionIdSchema,
        Type.Any({ description: 'Version ID of an object.' }),
      ]),
    ),
    IsLatest: Type.Optional(
      Type.Intersect([
        IsLatestSchema,
        Type.Any({
          description:
            'Specifies whether the object is (true) or is not (false) the latest version of an object.',
        }),
      ]),
    ),
    LastModified: Type.Optional(
      Type.Intersect([
        LastModifiedSchema,
        Type.Any({ description: 'Date and time the object was last modified.' }),
      ]),
    ),
  },
  { ref: 'DeleteMarkerEntry', description: 'Information about the delete marker.' },
)

export type DeleteMarkerEntry = Static<typeof DeleteMarkerEntrySchema>

export const DeleteMarkersSchema = Type.Array(DeleteMarkerEntrySchema, { ref: 'DeleteMarkers' })

export type DeleteMarkers = Static<typeof DeleteMarkersSchema>

export const MaxKeysSchema = Type.Integer({ ref: 'MaxKeys' })

export type MaxKeys = Static<typeof MaxKeysSchema>

export const ListObjectVersionsOutputSchema = Type.Object(
  {
    IsTruncated: Type.Optional(
      Type.Intersect([
        IsTruncatedSchema,
        Type.Any({
          description:
            'A flag that indicates whether Amazon S3 returned all of the results that satisfied the search criteria. If your results were truncated, you can make a follow-up paginated request by using the <code>NextKeyMarker</code> and <code>NextVersionIdMarker</code> response parameters as a starting place in another request to return the rest of the results.',
        }),
      ]),
    ),
    KeyMarker: Type.Optional(
      Type.Intersect([
        KeyMarkerSchema,
        Type.Any({ description: 'Marks the last key returned in a truncated response.' }),
      ]),
    ),
    VersionIdMarker: Type.Optional(
      Type.Intersect([
        VersionIdMarkerSchema,
        Type.Any({
          description: 'Marks the last version of the key returned in a truncated response.',
        }),
      ]),
    ),
    NextKeyMarker: Type.Optional(
      Type.Intersect([
        NextKeyMarkerSchema,
        Type.Any({
          description:
            'When the number of responses exceeds the value of <code>MaxKeys</code>, <code>NextKeyMarker</code> specifies the first key not returned that satisfies the search criteria. Use this value for the key-marker request parameter in a subsequent request.',
        }),
      ]),
    ),
    NextVersionIdMarker: Type.Optional(
      Type.Intersect([
        NextVersionIdMarkerSchema,
        Type.Any({
          description:
            'When the number of responses exceeds the value of <code>MaxKeys</code>, <code>NextVersionIdMarker</code> specifies the first object version not returned that satisfies the search criteria. Use this value for the <code>version-id-marker</code> request parameter in a subsequent request.',
        }),
      ]),
    ),
    Versions: Type.Optional(
      Type.Intersect([
        ObjectVersionListSchema,
        Type.Any({ description: 'Container for version information.' }),
      ]),
    ),
    DeleteMarkers: Type.Optional(
      Type.Intersect([
        DeleteMarkersSchema,
        Type.Any({ description: 'Container for an object that is a delete marker.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([BucketNameSchema, Type.Any({ description: 'The bucket name.' })]),
    ),
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description: 'Selects objects that start with the value supplied by this parameter.',
        }),
      ]),
    ),
    Delimiter: Type.Optional(
      Type.Intersect([
        DelimiterSchema,
        Type.Any({
          description:
            'The delimiter grouping the included keys. A delimiter is a character that you specify to group keys. All keys that contain the same string between the prefix and the first occurrence of the delimiter are grouped under a single result element in <code>CommonPrefixes</code>. These groups are counted as one result against the <code>max-keys</code> limitation. These keys are not returned elsewhere in the response.',
        }),
      ]),
    ),
    MaxKeys: Type.Optional(
      Type.Intersect([
        MaxKeysSchema,
        Type.Any({ description: 'Specifies the maximum number of objects to return.' }),
      ]),
    ),
    CommonPrefixes: Type.Optional(
      Type.Intersect([
        CommonPrefixListSchema,
        Type.Any({
          description:
            'All of the keys rolled up into a common prefix count as a single return when calculating the number of returns.',
        }),
      ]),
    ),
    EncodingType: Type.Optional(
      Type.Intersect([
        EncodingTypeSchema,
        Type.Any({
          description:
            '<p> Encoding type used by Amazon S3 to encode object key names in the XML response.</p> <p>If you specify the <code>encoding-type</code> request parameter, Amazon S3 includes this element in the response, and returns encoded key name values in the following response elements:</p> <p> <code>KeyMarker, NextKeyMarker, Prefix, Key</code>, and <code>Delimiter</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ListObjectVersionsOutput',
    examples: [
      {
        Versions: [
          {
            ETag: '"6805f2cfc46c0f04559748bb039d69ae"',
            IsLatest: true,
            Key: 'HappyFace.jpg',
            LastModified: '2016-12-15T01:19:41.000Z',
            Owner: {
              DisplayName: 'owner-display-name',
              ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
            },
            Size: 3191,
            StorageClass: 'STANDARD',
            VersionId: 'null',
          },
          {
            ETag: '"6805f2cfc46c0f04559748bb039d69ae"',
            IsLatest: false,
            Key: 'HappyFace.jpg',
            LastModified: '2016-12-13T00:58:26.000Z',
            Owner: {
              DisplayName: 'owner-display-name',
              ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
            },
            Size: 3191,
            StorageClass: 'STANDARD',
            VersionId: 'PHtexPGjH2y.zBgT8LmB7wwLI2mpbz.k',
          },
        ],
      },
    ],
  },
)

export type ListObjectVersionsOutput = Static<typeof ListObjectVersionsOutputSchema>

export const OptionalObjectAttributesSchema = Type.Literal('RestoreStatus', {
  ref: 'OptionalObjectAttributes',
})

export type OptionalObjectAttributes = Static<typeof OptionalObjectAttributesSchema>

export const MarkerSchema = Type.String({ ref: 'Marker' })

export type Marker = Static<typeof MarkerSchema>

export const NextMarkerSchema = Type.String({ ref: 'NextMarker' })

export type NextMarker = Static<typeof NextMarkerSchema>

export const ObjectStorageClassSchema = Type.Union(
  [
    Type.Literal('STANDARD'),
    Type.Literal('REDUCED_REDUNDANCY'),
    Type.Literal('GLACIER'),
    Type.Literal('STANDARD_IA'),
    Type.Literal('ONEZONE_IA'),
    Type.Literal('INTELLIGENT_TIERING'),
    Type.Literal('DEEP_ARCHIVE'),
    Type.Literal('OUTPOSTS'),
    Type.Literal('GLACIER_IR'),
    Type.Literal('SNOW'),
  ],
  { ref: 'ObjectStorageClass' },
)

export type ObjectStorageClass = Static<typeof ObjectStorageClassSchema>

export const ObjectSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        ObjectKeySchema,
        Type.Any({
          description:
            'The name that you assign to an object. You use the object key to retrieve the object.',
        }),
      ]),
    ),
    LastModified: Type.Optional(
      Type.Intersect([
        LastModifiedSchema,
        Type.Any({ description: 'Creation date of the object.' }),
      ]),
    ),
    ETag: Type.Optional(
      Type.Intersect([
        ETagSchema,
        Type.Any({
          description:
            '<p>The entity tag is a hash of the object. The ETag reflects changes only to the contents of an object, not its metadata. The ETag may or may not be an MD5 digest of the object data. Whether or not it is depends on how the object was created and how it is encrypted as described below:</p> <ul> <li> <p>Objects created by the PUT Object, POST Object, or Copy operation, or through the Amazon Web Services Management Console, and are encrypted by SSE-S3 or plaintext, have ETags that are an MD5 digest of their object data.</p> </li> <li> <p>Objects created by the PUT Object, POST Object, or Copy operation, or through the Amazon Web Services Management Console, and are encrypted by SSE-C or SSE-KMS, have ETags that are not an MD5 digest of their object data.</p> </li> <li> <p>If an object is created by either the Multipart Upload or Part Copy operation, the ETag is not an MD5 digest, regardless of the method of encryption. If an object is larger than 16 MB, the Amazon Web Services Management Console will upload or copy that object as a Multipart Upload, and therefore the ETag will not be an MD5 digest.</p> </li> </ul>',
        }),
      ]),
    ),
    ChecksumAlgorithm: Type.Optional(
      Type.Intersect([
        ChecksumAlgorithmListSchema,
        Type.Any({
          description: 'The algorithm that was used to create a checksum of the object.',
        }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([SizeSchema, Type.Any({ description: 'Size in bytes of the object' })]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        ObjectStorageClassSchema,
        Type.Any({ description: 'The class of storage used to store the object.' }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([OwnerSchema, Type.Any({ description: 'The owner of the object' })]),
    ),
    RestoreStatus: Type.Optional(
      Type.Intersect([
        RestoreStatusSchema,
        Type.Any({
          description:
            'Specifies the restoration status of an object. Objects in certain storage classes must be restored before they can be retrieved. For more information about these storage classes and how to work with archived objects, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/archived-objects.html"> Working with archived objects</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'Object', description: 'An object consists of data and its descriptive metadata.' },
)

export type Object = Static<typeof ObjectSchema>

export const ObjectListSchema = Type.Array(ObjectSchema, { ref: 'ObjectList' })

export type ObjectList = Static<typeof ObjectListSchema>

export const ListObjectsOutputSchema = Type.Object(
  {
    IsTruncated: Type.Optional(
      Type.Intersect([
        IsTruncatedSchema,
        Type.Any({
          description:
            'A flag that indicates whether Amazon S3 returned all of the results that satisfied the search criteria.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'Indicates where in the bucket listing begins. Marker is included in the response if it was sent with the request.',
        }),
      ]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            '<p>When the response is truncated (the <code>IsTruncated</code> element value in the response is <code>true</code>), you can use the key name in this field as the <code>marker</code> parameter in the subsequent request to get the next set of objects. Amazon S3 lists objects in alphabetical order. </p> <note> <p>This element is returned only if you have the <code>delimiter</code> request parameter specified. If the response does not include the <code>NextMarker</code> element and it is truncated, you can use the value of the last <code>Key</code> element in the response as the <code>marker</code> parameter in the subsequent request to get the next set of object keys.</p> </note>',
        }),
      ]),
    ),
    Contents: Type.Optional(
      Type.Intersect([
        ObjectListSchema,
        Type.Any({ description: 'Metadata about each object returned.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([BucketNameSchema, Type.Any({ description: 'The bucket name.' })]),
    ),
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({ description: 'Keys that begin with the indicated prefix.' }),
      ]),
    ),
    Delimiter: Type.Optional(
      Type.Intersect([
        DelimiterSchema,
        Type.Any({
          description:
            'Causes keys that contain the same string between the prefix and the first occurrence of the delimiter to be rolled up into a single result element in the <code>CommonPrefixes</code> collection. These rolled-up keys are not returned elsewhere in the response. Each rolled-up result counts as only one return against the <code>MaxKeys</code> value.',
        }),
      ]),
    ),
    MaxKeys: Type.Optional(
      Type.Intersect([
        MaxKeysSchema,
        Type.Any({ description: 'The maximum number of keys returned in the response body.' }),
      ]),
    ),
    CommonPrefixes: Type.Optional(
      Type.Intersect([
        CommonPrefixListSchema,
        Type.Any({
          description:
            '<p>All of the keys (up to 1,000) rolled up in a common prefix count as a single return when calculating the number of returns. </p> <p>A response can contain <code>CommonPrefixes</code> only if you specify a delimiter.</p> <p> <code>CommonPrefixes</code> contains all (if there are any) keys between <code>Prefix</code> and the next occurrence of the string specified by the delimiter.</p> <p> <code>CommonPrefixes</code> lists keys that act like subdirectories in the directory specified by <code>Prefix</code>.</p> <p>For example, if the prefix is <code>notes/</code> and the delimiter is a slash (<code>/</code>), as in <code>notes/summer/july</code>, the common prefix is <code>notes/summer/</code>. All of the keys that roll up into a common prefix count as a single return when calculating the number of returns.</p>',
        }),
      ]),
    ),
    EncodingType: Type.Optional(
      Type.Intersect([
        EncodingTypeSchema,
        Type.Any({
          description: 'Encoding type used by Amazon S3 to encode object keys in the response.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListObjectsOutput',
    examples: [
      {
        Contents: [
          {
            ETag: '"70ee1738b6b21e2c8a43f3a5ab0eee71"',
            Key: 'example1.jpg',
            LastModified: '2014-11-21T19:40:05.000Z',
            Owner: {
              DisplayName: 'myname',
              ID: '12345example25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
            },
            Size: 11,
            StorageClass: 'STANDARD',
          },
          {
            ETag: '"9c8af9a76df052144598c115ef33e511"',
            Key: 'example2.jpg',
            LastModified: '2013-11-15T01:10:49.000Z',
            Owner: {
              DisplayName: 'myname',
              ID: '12345example25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
            },
            Size: 713193,
            StorageClass: 'STANDARD',
          },
        ],
        NextMarker: 'eyJNYXJrZXIiOiBudWxsLCAiYm90b190cnVuY2F0ZV9hbW91bnQiOiAyfQ==',
      },
    ],
  },
)

export type ListObjectsOutput = Static<typeof ListObjectsOutputSchema>

export const KeyCountSchema = Type.Integer({ ref: 'KeyCount' })

export type KeyCount = Static<typeof KeyCountSchema>

export const StartAfterSchema = Type.String({ ref: 'StartAfter' })

export type StartAfter = Static<typeof StartAfterSchema>

export const ListObjectsV2OutputSchema = Type.Object(
  {
    IsTruncated: Type.Optional(
      Type.Intersect([
        IsTruncatedSchema,
        Type.Any({
          description:
            'Set to <code>false</code> if all of the results were returned. Set to <code>true</code> if more keys are available to return. If the number of results exceeds that specified by <code>MaxKeys</code>, all of the results might not be returned.',
        }),
      ]),
    ),
    Contents: Type.Optional(
      Type.Intersect([
        ObjectListSchema,
        Type.Any({ description: 'Metadata about each object returned.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({
          description:
            '<p>The bucket name.</p> <p>When using this action with an access point, you must direct requests to the access point hostname. The access point hostname takes the form <i>AccessPointName</i>-<i>AccountId</i>.s3-accesspoint.<i>Region</i>.amazonaws.com. When using this action with an access point through the Amazon Web Services SDKs, you provide the access point ARN in place of the bucket name. For more information about access point ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-access-points.html">Using access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>When you use this action with Amazon S3 on Outposts, you must direct requests to the S3 on Outposts hostname. The S3 on Outposts hostname takes the form <code> <i>AccessPointName</i>-<i>AccountId</i>.<i>outpostID</i>.s3-outposts.<i>Region</i>.amazonaws.com</code>. When you use this action with S3 on Outposts through the Amazon Web Services SDKs, you provide the Outposts access point ARN in place of the bucket name. For more information about S3 on Outposts ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3onOutposts.html">What is S3 on Outposts?</a> in the <i>Amazon S3 User Guide</i>.</p>',
        }),
      ]),
    ),
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({ description: ' Keys that begin with the indicated prefix.' }),
      ]),
    ),
    Delimiter: Type.Optional(
      Type.Intersect([
        DelimiterSchema,
        Type.Any({
          description:
            'Causes keys that contain the same string between the <code>prefix</code> and the first occurrence of the delimiter to be rolled up into a single result element in the <code>CommonPrefixes</code> collection. These rolled-up keys are not returned elsewhere in the response. Each rolled-up result counts as only one return against the <code>MaxKeys</code> value.',
        }),
      ]),
    ),
    MaxKeys: Type.Optional(
      Type.Intersect([
        MaxKeysSchema,
        Type.Any({
          description:
            'Sets the maximum number of keys returned in the response. By default, the action returns up to 1,000 key names. The response might contain fewer keys but will never contain more.',
        }),
      ]),
    ),
    CommonPrefixes: Type.Optional(
      Type.Intersect([
        CommonPrefixListSchema,
        Type.Any({
          description:
            '<p>All of the keys (up to 1,000) rolled up into a common prefix count as a single return when calculating the number of returns.</p> <p>A response can contain <code>CommonPrefixes</code> only if you specify a delimiter.</p> <p> <code>CommonPrefixes</code> contains all (if there are any) keys between <code>Prefix</code> and the next occurrence of the string specified by a delimiter.</p> <p> <code>CommonPrefixes</code> lists keys that act like subdirectories in the directory specified by <code>Prefix</code>.</p> <p>For example, if the prefix is <code>notes/</code> and the delimiter is a slash (<code>/</code>) as in <code>notes/summer/july</code>, the common prefix is <code>notes/summer/</code>. All of the keys that roll up into a common prefix count as a single return when calculating the number of returns. </p>',
        }),
      ]),
    ),
    EncodingType: Type.Optional(
      Type.Intersect([
        EncodingTypeSchema,
        Type.Any({
          description:
            '<p>Encoding type used by Amazon S3 to encode object key names in the XML response.</p> <p>If you specify the <code>encoding-type</code> request parameter, Amazon S3 includes this element in the response, and returns encoded key name values in the following response elements:</p> <p> <code>Delimiter, Prefix, Key,</code> and <code>StartAfter</code>.</p>',
        }),
      ]),
    ),
    KeyCount: Type.Optional(
      Type.Intersect([
        KeyCountSchema,
        Type.Any({
          description:
            ' <code>KeyCount</code> is the number of keys returned with this request. <code>KeyCount</code> will always be less than or equal to the <code>MaxKeys</code> field. For example, if you ask for 50 keys, your result will include 50 keys or fewer.',
        }),
      ]),
    ),
    ContinuationToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            ' If <code>ContinuationToken</code> was sent with the request, it is included in the response.',
        }),
      ]),
    ),
    NextContinuationToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' <code>NextContinuationToken</code> is sent when <code>isTruncated</code> is true, which means there are more keys in the bucket that can be listed. The next list requests to Amazon S3 can be continued with this <code>NextContinuationToken</code>. <code>NextContinuationToken</code> is obfuscated and is not a real key',
        }),
      ]),
    ),
    StartAfter: Type.Optional(
      Type.Intersect([
        StartAfterSchema,
        Type.Any({
          description: 'If StartAfter was sent with the request, it is included in the response.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListObjectsV2Output',
    examples: [
      {
        Contents: [
          {
            ETag: '"70ee1738b6b21e2c8a43f3a5ab0eee71"',
            Key: 'happyface.jpg',
            LastModified: '2014-11-21T19:40:05.000Z',
            Size: 11,
            StorageClass: 'STANDARD',
          },
          {
            ETag: '"becf17f89c30367a9a44495d62ed521a-1"',
            Key: 'test.jpg',
            LastModified: '2014-05-02T04:51:50.000Z',
            Size: 4192256,
            StorageClass: 'STANDARD',
          },
        ],
        IsTruncated: true,
        KeyCount: '2',
        MaxKeys: '2',
        Name: 'DOC-EXAMPLE-BUCKET',
        NextContinuationToken: '1w41l63U0xa8q7smH50vCxyTQqdxo69O3EmK28Bi5PcROI4wI/EyIJg==',
        Prefix: '',
      },
    ],
  },
)

export type ListObjectsV2Output = Static<typeof ListObjectsV2OutputSchema>

export const PartSchema = Type.Object(
  {
    PartNumber: Type.Optional(
      Type.Intersect([
        PartNumberSchema,
        Type.Any({
          description:
            'Part number identifying the part. This is a positive integer between 1 and 10,000.',
        }),
      ]),
    ),
    LastModified: Type.Optional(
      Type.Intersect([
        LastModifiedSchema,
        Type.Any({ description: 'Date and time at which the part was uploaded.' }),
      ]),
    ),
    ETag: Type.Optional(
      Type.Intersect([
        ETagSchema,
        Type.Any({ description: 'Entity tag returned when the part was uploaded.' }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([
        SizeSchema,
        Type.Any({ description: 'Size in bytes of the uploaded part data.' }),
      ]),
    ),
    ChecksumCRC32: Type.Optional(
      Type.Intersect([
        ChecksumCRC32Schema,
        Type.Any({
          description:
            'This header can be used as a data integrity check to verify that the data received is the same data that was originally sent. This header specifies the base64-encoded, 32-bit CRC32 checksum of the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html">Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumCRC32C: Type.Optional(
      Type.Intersect([
        ChecksumCRC32CSchema,
        Type.Any({
          description:
            'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumSHA1: Type.Optional(
      Type.Intersect([
        ChecksumSHA1Schema,
        Type.Any({
          description:
            'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumSHA256: Type.Optional(
      Type.Intersect([
        ChecksumSHA256Schema,
        Type.Any({
          description:
            'This header can be used as a data integrity check to verify that the data received is the same data that was originally sent. This header specifies the base64-encoded, 256-bit SHA-256 digest of the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html">Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'Part', description: 'Container for elements related to a part.' },
)

export type Part = Static<typeof PartSchema>

export const PartsSchema = Type.Array(PartSchema, { ref: 'Parts' })

export type Parts = Static<typeof PartsSchema>

export const ListPartsOutputSchema = Type.Object(
  {
    Bucket: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({
          description:
            'The name of the bucket to which the multipart upload was initiated. Does not return the access point ARN or access point alias if used.',
        }),
      ]),
    ),
    Key: Type.Optional(
      Type.Intersect([
        ObjectKeySchema,
        Type.Any({ description: 'Object key for which the multipart upload was initiated.' }),
      ]),
    ),
    UploadId: Type.Optional(
      Type.Intersect([
        MultipartUploadIdSchema,
        Type.Any({
          description: 'Upload ID identifying the multipart upload whose parts are being listed.',
        }),
      ]),
    ),
    PartNumberMarker: Type.Optional(
      Type.Intersect([
        PartNumberMarkerSchema,
        Type.Any({
          description:
            'When a list is truncated, this element specifies the last part in the list, as well as the value to use for the part-number-marker request parameter in a subsequent request.',
        }),
      ]),
    ),
    NextPartNumberMarker: Type.Optional(
      Type.Intersect([
        NextPartNumberMarkerSchema,
        Type.Any({
          description:
            'When a list is truncated, this element specifies the last part in the list, as well as the value to use for the <code>part-number-marker</code> request parameter in a subsequent request.',
        }),
      ]),
    ),
    MaxParts: Type.Optional(
      Type.Intersect([
        MaxPartsSchema,
        Type.Any({ description: 'Maximum number of parts that were allowed in the response.' }),
      ]),
    ),
    IsTruncated: Type.Optional(
      Type.Intersect([
        IsTruncatedSchema,
        Type.Any({
          description:
            ' Indicates whether the returned list of parts is truncated. A true value indicates that the list was truncated. A list can be truncated if the number of parts exceeds the limit returned in the MaxParts element.',
        }),
      ]),
    ),
    Parts: Type.Optional(
      Type.Intersect([
        PartsSchema,
        Type.Any({
          description:
            ' Container for elements related to a particular part. A response can contain zero or more <code>Part</code> elements.',
        }),
      ]),
    ),
    Initiator: Type.Optional(
      Type.Intersect([
        InitiatorSchema,
        Type.Any({
          description:
            'Container element that identifies who initiated the multipart upload. If the initiator is an Amazon Web Services account, this element provides the same information as the <code>Owner</code> element. If the initiator is an IAM User, this element provides the user ARN and display name.',
        }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        OwnerSchema,
        Type.Any({
          description:
            ' Container element that identifies the object owner, after the object is created. If multipart upload is initiated by an IAM user, this element provides the parent account ID and display name.',
        }),
      ]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        StorageClassSchema,
        Type.Any({
          description:
            'Class of storage (STANDARD or REDUCED_REDUNDANCY) used to store the uploaded object.',
        }),
      ]),
    ),
    ChecksumAlgorithm: Type.Optional(
      Type.Intersect([
        ChecksumAlgorithmSchema,
        Type.Any({
          description: 'The algorithm that was used to create a checksum of the object.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPartsOutput',
    examples: [
      {
        Initiator: {
          DisplayName: 'owner-display-name',
          ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
        },
        Owner: {
          DisplayName: 'owner-display-name',
          ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
        },
        Parts: [
          {
            ETag: '"d8c2eafd90c266e19ab9dcacc479f8af"',
            LastModified: '2016-12-16T00:11:42.000Z',
            PartNumber: '1',
            Size: 26246026,
          },
          {
            ETag: '"d8c2eafd90c266e19ab9dcacc479f8af"',
            LastModified: '2016-12-16T00:15:01.000Z',
            PartNumber: '2',
            Size: 26246026,
          },
        ],
        StorageClass: 'STANDARD',
      },
    ],
  },
)

export type ListPartsOutput = Static<typeof ListPartsOutputSchema>

export const MFADeleteSchema = Type.Union([Type.Literal('Enabled'), Type.Literal('Disabled')], {
  ref: 'MFADelete',
})

export type MFADelete = Static<typeof MFADeleteSchema>

export const PutObjectOutputSchema = Type.Object(
  {},
  {
    ref: 'PutObjectOutput',
    examples: [
      { ETag: '"6805f2cfc46c0f04559748bb039d69ae"', VersionId: 'Kirh.unyZwjQ69YxcQLA8z4F5j3kJJKr' },
    ],
  },
)

export type PutObjectOutput = Static<typeof PutObjectOutputSchema>

export const PutObjectAclOutputSchema = Type.Object(
  {},
  { ref: 'PutObjectAclOutput', examples: [{}] },
)

export type PutObjectAclOutput = Static<typeof PutObjectAclOutputSchema>

export const PutObjectLegalHoldOutputSchema = Type.Object({}, { ref: 'PutObjectLegalHoldOutput' })

export type PutObjectLegalHoldOutput = Static<typeof PutObjectLegalHoldOutputSchema>

export const PutObjectLockConfigurationOutputSchema = Type.Object(
  {},
  { ref: 'PutObjectLockConfigurationOutput' },
)

export type PutObjectLockConfigurationOutput = Static<typeof PutObjectLockConfigurationOutputSchema>

export const PutObjectRetentionOutputSchema = Type.Object({}, { ref: 'PutObjectRetentionOutput' })

export type PutObjectRetentionOutput = Static<typeof PutObjectRetentionOutputSchema>

export const PutObjectTaggingOutputSchema = Type.Object(
  {},
  { ref: 'PutObjectTaggingOutput', examples: [{ VersionId: 'null' }] },
)

export type PutObjectTaggingOutput = Static<typeof PutObjectTaggingOutputSchema>

export const RestoreObjectOutputSchema = Type.Object(
  {},
  { ref: 'RestoreObjectOutput', examples: [{}] },
)

export type RestoreObjectOutput = Static<typeof RestoreObjectOutputSchema>

export const TierSchema = Type.Union(
  [Type.Literal('Standard'), Type.Literal('Bulk'), Type.Literal('Expedited')],
  { ref: 'Tier' },
)

export type Tier = Static<typeof TierSchema>

export const GlacierJobParametersSchema = Type.Object(
  {
    Tier: Type.Intersect([
      TierSchema,
      Type.Any({ description: 'Retrieval tier at which the restore will be processed.' }),
    ]),
  },
  { ref: 'GlacierJobParameters', description: 'Container for S3 Glacier job parameters.' },
)

export type GlacierJobParameters = Static<typeof GlacierJobParametersSchema>

export const RestoreRequestTypeSchema = Type.Literal('SELECT', { ref: 'RestoreRequestType' })

export type RestoreRequestType = Static<typeof RestoreRequestTypeSchema>

export const DescriptionSchema = Type.String({ ref: 'Description' })

export type Description = Static<typeof DescriptionSchema>

export const FileHeaderInfoSchema = Type.Union(
  [Type.Literal('USE'), Type.Literal('IGNORE'), Type.Literal('NONE')],
  { ref: 'FileHeaderInfo' },
)

export type FileHeaderInfo = Static<typeof FileHeaderInfoSchema>

export const CommentsSchema = Type.String({ ref: 'Comments' })

export type Comments = Static<typeof CommentsSchema>

export const QuoteEscapeCharacterSchema = Type.String({ ref: 'QuoteEscapeCharacter' })

export type QuoteEscapeCharacter = Static<typeof QuoteEscapeCharacterSchema>

export const RecordDelimiterSchema = Type.String({ ref: 'RecordDelimiter' })

export type RecordDelimiter = Static<typeof RecordDelimiterSchema>

export const FieldDelimiterSchema = Type.String({ ref: 'FieldDelimiter' })

export type FieldDelimiter = Static<typeof FieldDelimiterSchema>

export const QuoteCharacterSchema = Type.String({ ref: 'QuoteCharacter' })

export type QuoteCharacter = Static<typeof QuoteCharacterSchema>

export const AllowQuotedRecordDelimiterSchema = Type.Boolean({ ref: 'AllowQuotedRecordDelimiter' })

export type AllowQuotedRecordDelimiter = Static<typeof AllowQuotedRecordDelimiterSchema>

export const CSVInputSchema = Type.Object(
  {
    FileHeaderInfo: Type.Optional(
      Type.Intersect([
        FileHeaderInfoSchema,
        Type.Any({
          description:
            '<p>Describes the first line of input. Valid values are:</p> <ul> <li> <p> <code>NONE</code>: First line is not a header.</p> </li> <li> <p> <code>IGNORE</code>: First line is a header, but you can\'t use the header values to indicate the column in an expression. You can use column position (such as _1, _2, …) to indicate the column (<code>SELECT s._1 FROM OBJECT s</code>).</p> </li> <li> <p> <code>Use</code>: First line is a header, and you can use the header value to identify a column in an expression (<code>SELECT "name" FROM OBJECT</code>). </p> </li> </ul>',
        }),
      ]),
    ),
    Comments: Type.Optional(
      Type.Intersect([
        CommentsSchema,
        Type.Any({
          description:
            '<p>A single character used to indicate that a row should be ignored when the character is present at the start of that row. You can specify any character to indicate a comment line. The default character is <code>#</code>.</p> <p>Default: <code>#</code> </p>',
        }),
      ]),
    ),
    QuoteEscapeCharacter: Type.Optional(
      Type.Intersect([
        QuoteEscapeCharacterSchema,
        Type.Any({
          description:
            'A single character used for escaping the quotation mark character inside an already escaped value. For example, the value <code>""" a , b """</code> is parsed as <code>" a , b "</code>.',
        }),
      ]),
    ),
    RecordDelimiter: Type.Optional(
      Type.Intersect([
        RecordDelimiterSchema,
        Type.Any({
          description:
            'A single character used to separate individual records in the input. Instead of the default value, you can specify an arbitrary delimiter.',
        }),
      ]),
    ),
    FieldDelimiter: Type.Optional(
      Type.Intersect([
        FieldDelimiterSchema,
        Type.Any({
          description:
            'A single character used to separate individual fields in a record. You can specify an arbitrary delimiter.',
        }),
      ]),
    ),
    QuoteCharacter: Type.Optional(
      Type.Intersect([
        QuoteCharacterSchema,
        Type.Any({
          description:
            '<p>A single character used for escaping when the field delimiter is part of the value. For example, if the value is <code>a, b</code>, Amazon S3 wraps this field value in quotation marks, as follows: <code>" a , b "</code>.</p> <p>Type: String</p> <p>Default: <code>"</code> </p> <p>Ancestors: <code>CSV</code> </p>',
        }),
      ]),
    ),
    AllowQuotedRecordDelimiter: Type.Optional(
      Type.Intersect([
        AllowQuotedRecordDelimiterSchema,
        Type.Any({
          description:
            'Specifies that CSV field values may contain quoted record delimiters and such records should be allowed. Default value is FALSE. Setting this value to TRUE may lower performance.',
        }),
      ]),
    ),
  },
  {
    ref: 'CSVInput',
    description:
      'Describes how an uncompressed comma-separated values (CSV)-formatted input object is formatted.',
  },
)

export type CSVInput = Static<typeof CSVInputSchema>

export const CompressionTypeSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('GZIP'), Type.Literal('BZIP2')],
  { ref: 'CompressionType' },
)

export type CompressionType = Static<typeof CompressionTypeSchema>

export const JSONTypeSchema = Type.Union([Type.Literal('DOCUMENT'), Type.Literal('LINES')], {
  ref: 'JSONType',
})

export type JSONType = Static<typeof JSONTypeSchema>

export const JSONInputSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        JSONTypeSchema,
        Type.Any({ description: 'The type of JSON. Valid values: Document, Lines.' }),
      ]),
    ),
  },
  { ref: 'JSONInput', description: "Specifies JSON as object's input serialization format." },
)

export type JSONInput = Static<typeof JSONInputSchema>

export const ParquetInputSchema = Type.Object(
  {},
  { ref: 'ParquetInput', description: 'Container for Parquet.' },
)

export type ParquetInput = Static<typeof ParquetInputSchema>

export const InputSerializationSchema = Type.Object(
  {
    CSV: Type.Optional(
      Type.Intersect([
        CSVInputSchema,
        Type.Any({ description: 'Describes the serialization of a CSV-encoded object.' }),
      ]),
    ),
    CompressionType: Type.Optional(
      Type.Intersect([
        CompressionTypeSchema,
        Type.Any({
          description:
            "Specifies object's compression format. Valid values: NONE, GZIP, BZIP2. Default Value: NONE.",
        }),
      ]),
    ),
    JSON: Type.Optional(
      Type.Intersect([
        JSONInputSchema,
        Type.Any({ description: "Specifies JSON as object's input serialization format." }),
      ]),
    ),
    Parquet: Type.Optional(
      Type.Intersect([
        ParquetInputSchema,
        Type.Any({ description: "Specifies Parquet as object's input serialization format." }),
      ]),
    ),
  },
  { ref: 'InputSerialization', description: 'Describes the serialization format of the object.' },
)

export type InputSerialization = Static<typeof InputSerializationSchema>

export const ExpressionTypeSchema = Type.Literal('SQL', { ref: 'ExpressionType' })

export type ExpressionType = Static<typeof ExpressionTypeSchema>

export const ExpressionSchema = Type.String({ ref: 'Expression' })

export type Expression = Static<typeof ExpressionSchema>

export const QuoteFieldsSchema = Type.Union([Type.Literal('ALWAYS'), Type.Literal('ASNEEDED')], {
  ref: 'QuoteFields',
})

export type QuoteFields = Static<typeof QuoteFieldsSchema>

export const CSVOutputSchema = Type.Object(
  {
    QuoteFields: Type.Optional(
      Type.Intersect([
        QuoteFieldsSchema,
        Type.Any({
          description:
            '<p>Indicates whether to use quotation marks around output fields. </p> <ul> <li> <p> <code>ALWAYS</code>: Always use quotation marks for output fields.</p> </li> <li> <p> <code>ASNEEDED</code>: Use quotation marks for output fields when needed.</p> </li> </ul>',
        }),
      ]),
    ),
    QuoteEscapeCharacter: Type.Optional(
      Type.Intersect([
        QuoteEscapeCharacterSchema,
        Type.Any({
          description:
            'The single character used for escaping the quote character inside an already escaped value.',
        }),
      ]),
    ),
    RecordDelimiter: Type.Optional(
      Type.Intersect([
        RecordDelimiterSchema,
        Type.Any({
          description:
            'A single character used to separate individual records in the output. Instead of the default value, you can specify an arbitrary delimiter.',
        }),
      ]),
    ),
    FieldDelimiter: Type.Optional(
      Type.Intersect([
        FieldDelimiterSchema,
        Type.Any({
          description:
            'The value used to separate individual fields in a record. You can specify an arbitrary delimiter.',
        }),
      ]),
    ),
    QuoteCharacter: Type.Optional(
      Type.Intersect([
        QuoteCharacterSchema,
        Type.Any({
          description:
            'A single character used for escaping when the field delimiter is part of the value. For example, if the value is <code>a, b</code>, Amazon S3 wraps this field value in quotation marks, as follows: <code>" a , b "</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CSVOutput',
    description:
      'Describes how uncompressed comma-separated values (CSV)-formatted results are formatted.',
  },
)

export type CSVOutput = Static<typeof CSVOutputSchema>

export const JSONOutputSchema = Type.Object(
  {
    RecordDelimiter: Type.Optional(
      Type.Intersect([
        RecordDelimiterSchema,
        Type.Any({
          description:
            "The value used to separate individual records in the output. If no value is specified, Amazon S3 uses a newline character ('\\n').",
        }),
      ]),
    ),
  },
  { ref: 'JSONOutput', description: "Specifies JSON as request's output serialization format." },
)

export type JSONOutput = Static<typeof JSONOutputSchema>

export const OutputSerializationSchema = Type.Object(
  {
    CSV: Type.Optional(
      Type.Intersect([
        CSVOutputSchema,
        Type.Any({ description: 'Describes the serialization of CSV-encoded Select results.' }),
      ]),
    ),
    JSON: Type.Optional(
      Type.Intersect([
        JSONOutputSchema,
        Type.Any({ description: "Specifies JSON as request's output serialization format." }),
      ]),
    ),
  },
  {
    ref: 'OutputSerialization',
    description: 'Describes how results of the Select job are serialized.',
  },
)

export type OutputSerialization = Static<typeof OutputSerializationSchema>

export const SelectParametersSchema = Type.Object(
  {
    InputSerialization: Type.Intersect([
      InputSerializationSchema,
      Type.Any({ description: 'Describes the serialization format of the object.' }),
    ]),
    ExpressionType: Type.Intersect([
      ExpressionTypeSchema,
      Type.Any({ description: 'The type of the provided expression (for example, SQL).' }),
    ]),
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({ description: 'The expression that is used to query the object.' }),
    ]),
    OutputSerialization: Type.Intersect([
      OutputSerializationSchema,
      Type.Any({ description: 'Describes how the results of the Select job are serialized.' }),
    ]),
  },
  { ref: 'SelectParameters', description: 'Describes the parameters for Select job types.' },
)

export type SelectParameters = Static<typeof SelectParametersSchema>

export const LocationPrefixSchema = Type.String({ ref: 'LocationPrefix' })

export type LocationPrefix = Static<typeof LocationPrefixSchema>

export const KMSContextSchema = Type.String({ ref: 'KMSContext' })

export type KMSContext = Static<typeof KMSContextSchema>

export const EncryptionSchema = Type.Object(
  {
    EncryptionType: Type.Intersect([
      ServerSideEncryptionSchema,
      Type.Any({
        description:
          'The server-side encryption algorithm used when storing job results in Amazon S3 (for example, AES256, <code>aws:kms</code>).',
      }),
    ]),
    KMSKeyId: Type.Optional(
      Type.Intersect([
        SSEKMSKeyIdSchema,
        Type.Any({
          description:
            'If the encryption type is <code>aws:kms</code>, this optional value specifies the ID of the symmetric encryption customer managed key to use for encryption of job results. Amazon S3 only supports symmetric encryption KMS keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Asymmetric keys in KMS</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.',
        }),
      ]),
    ),
    KMSContext: Type.Optional(
      Type.Intersect([
        KMSContextSchema,
        Type.Any({
          description:
            'If the encryption type is <code>aws:kms</code>, this optional value can be used to specify the encryption context for the restore results.',
        }),
      ]),
    ),
  },
  { ref: 'Encryption', description: 'Contains the type of server-side encryption used.' },
)

export type Encryption = Static<typeof EncryptionSchema>

export const ObjectCannedACLSchema = Type.Union(
  [
    Type.Literal('private'),
    Type.Literal('public-read'),
    Type.Literal('public-read-write'),
    Type.Literal('authenticated-read'),
    Type.Literal('aws-exec-read'),
    Type.Literal('bucket-owner-read'),
    Type.Literal('bucket-owner-full-control'),
  ],
  { ref: 'ObjectCannedACL' },
)

export type ObjectCannedACL = Static<typeof ObjectCannedACLSchema>

export const TaggingSchema = Type.Object(
  {
    TagSet: Type.Intersect([
      TagSetSchema,
      Type.Any({ description: 'A collection for a set of tags' }),
    ]),
  },
  { ref: 'Tagging', description: 'Container for <code>TagSet</code> elements.' },
)

export type Tagging = Static<typeof TaggingSchema>

export const MetadataKeySchema = Type.String({ ref: 'MetadataKey' })

export type MetadataKey = Static<typeof MetadataKeySchema>

export const MetadataEntrySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([MetadataKeySchema, Type.Any({ description: 'Name of the object.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([MetadataValueSchema, Type.Any({ description: 'Value of the object.' })]),
    ),
  },
  { ref: 'MetadataEntry', description: 'A metadata key-value pair to store with an object.' },
)

export type MetadataEntry = Static<typeof MetadataEntrySchema>

export const UserMetadataSchema = Type.Array(Type.Intersect([MetadataEntrySchema, Type.Any()]), {
  ref: 'UserMetadata',
})

export type UserMetadata = Static<typeof UserMetadataSchema>

export const S3LocationSchema = Type.Object(
  {
    BucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: 'The name of the bucket where the restore results will be placed.' }),
    ]),
    Prefix: Type.Intersect([
      LocationPrefixSchema,
      Type.Any({
        description: 'The prefix that is prepended to the restore results for this request.',
      }),
    ]),
    Encryption: Type.Optional(EncryptionSchema),
    CannedACL: Type.Optional(
      Type.Intersect([
        ObjectCannedACLSchema,
        Type.Any({ description: 'The canned ACL to apply to the restore results.' }),
      ]),
    ),
    AccessControlList: Type.Optional(
      Type.Intersect([
        GrantsSchema,
        Type.Any({ description: 'A list of grants that control access to the staged results.' }),
      ]),
    ),
    Tagging: Type.Optional(
      Type.Intersect([
        TaggingSchema,
        Type.Any({ description: 'The tag-set that is applied to the restore results.' }),
      ]),
    ),
    UserMetadata: Type.Optional(
      Type.Intersect([
        UserMetadataSchema,
        Type.Any({ description: 'A list of metadata to store with the restore results in S3.' }),
      ]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        StorageClassSchema,
        Type.Any({ description: 'The class of storage used to store the restore results.' }),
      ]),
    ),
  },
  {
    ref: 'S3Location',
    description:
      'Describes an Amazon S3 location that will receive the results of the restore request.',
  },
)

export type S3Location = Static<typeof S3LocationSchema>

export const OutputLocationSchema = Type.Object(
  {
    S3: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description:
            'Describes an S3 location that will receive the results of the restore request.',
        }),
      ]),
    ),
  },
  {
    ref: 'OutputLocation',
    description: "Describes the location where the restore job's output is stored.",
  },
)

export type OutputLocation = Static<typeof OutputLocationSchema>

export const ObjectAlreadyInActiveTierErrorSchema = Type.Any({
  ref: 'ObjectAlreadyInActiveTierError',
})

export type ObjectAlreadyInActiveTierError = Static<typeof ObjectAlreadyInActiveTierErrorSchema>

export const RecordsEventSchema = Type.Object(
  {
    Payload: Type.Optional(
      Type.Intersect([
        BodySchema,
        Type.Any({ description: 'The byte array of partial, one or more result records.' }),
      ]),
    ),
  },
  { ref: 'RecordsEvent', description: 'The container for the records event.' },
)

export type RecordsEvent = Static<typeof RecordsEventSchema>

export const BytesScannedSchema = Type.Integer({ ref: 'BytesScanned' })

export type BytesScanned = Static<typeof BytesScannedSchema>

export const BytesProcessedSchema = Type.Integer({ ref: 'BytesProcessed' })

export type BytesProcessed = Static<typeof BytesProcessedSchema>

export const BytesReturnedSchema = Type.Integer({ ref: 'BytesReturned' })

export type BytesReturned = Static<typeof BytesReturnedSchema>

export const StatsSchema = Type.Object(
  {
    BytesScanned: Type.Optional(
      Type.Intersect([
        BytesScannedSchema,
        Type.Any({ description: 'The total number of object bytes scanned.' }),
      ]),
    ),
    BytesProcessed: Type.Optional(
      Type.Intersect([
        BytesProcessedSchema,
        Type.Any({ description: 'The total number of uncompressed object bytes processed.' }),
      ]),
    ),
    BytesReturned: Type.Optional(
      Type.Intersect([
        BytesReturnedSchema,
        Type.Any({ description: 'The total number of bytes of records payload data returned.' }),
      ]),
    ),
  },
  { ref: 'Stats', description: 'Container for the stats details.' },
)

export type Stats = Static<typeof StatsSchema>

export const StatsEventSchema = Type.Object(
  {
    Details: Type.Optional(
      Type.Intersect([StatsSchema, Type.Any({ description: 'The Stats event details.' })]),
    ),
  },
  { ref: 'StatsEvent', description: 'Container for the Stats Event.' },
)

export type StatsEvent = Static<typeof StatsEventSchema>

export const ProgressSchema = Type.Object(
  {
    BytesScanned: Type.Optional(
      Type.Intersect([
        BytesScannedSchema,
        Type.Any({ description: 'The current number of object bytes scanned.' }),
      ]),
    ),
    BytesProcessed: Type.Optional(
      Type.Intersect([
        BytesProcessedSchema,
        Type.Any({ description: 'The current number of uncompressed object bytes processed.' }),
      ]),
    ),
    BytesReturned: Type.Optional(
      Type.Intersect([
        BytesReturnedSchema,
        Type.Any({ description: 'The current number of bytes of records payload data returned.' }),
      ]),
    ),
  },
  {
    ref: 'Progress',
    description: 'This data type contains information about progress of an operation.',
  },
)

export type Progress = Static<typeof ProgressSchema>

export const ProgressEventSchema = Type.Object(
  {
    Details: Type.Optional(
      Type.Intersect([ProgressSchema, Type.Any({ description: 'The Progress event details.' })]),
    ),
  },
  {
    ref: 'ProgressEvent',
    description: 'This data type contains information about the progress event of an operation.',
  },
)

export type ProgressEvent = Static<typeof ProgressEventSchema>

export const ContinuationEventSchema = Type.Object(
  {},
  { ref: 'ContinuationEvent', description: '<p/>' },
)

export type ContinuationEvent = Static<typeof ContinuationEventSchema>

export const EndEventSchema = Type.Object(
  {},
  {
    ref: 'EndEvent',
    description:
      'A message that indicates the request is complete and no more messages will be sent. You should not assume that the request is complete until the client receives an <code>EndEvent</code>.',
  },
)

export type EndEvent = Static<typeof EndEventSchema>

export const SelectObjectContentEventStreamSchema = Type.Object(
  {
    Records: Type.Optional(
      Type.Intersect([RecordsEventSchema, Type.Any({ description: 'The Records Event.' })]),
    ),
    Stats: Type.Optional(
      Type.Intersect([StatsEventSchema, Type.Any({ description: 'The Stats Event.' })]),
    ),
    Progress: Type.Optional(
      Type.Intersect([ProgressEventSchema, Type.Any({ description: 'The Progress Event.' })]),
    ),
    Cont: Type.Optional(
      Type.Intersect([
        ContinuationEventSchema,
        Type.Any({ description: 'The Continuation Event.' }),
      ]),
    ),
    End: Type.Optional(
      Type.Intersect([EndEventSchema, Type.Any({ description: 'The End Event.' })]),
    ),
  },
  {
    ref: 'SelectObjectContentEventStream',
    description: 'The container for selecting objects from a content event stream.',
  },
)

export type SelectObjectContentEventStream = Static<typeof SelectObjectContentEventStreamSchema>

export const SelectObjectContentOutputSchema = Type.Object(
  {
    Payload: Type.Optional(
      Type.Intersect([
        SelectObjectContentEventStreamSchema,
        Type.Any({ description: 'The array of results.' }),
      ]),
    ),
  },
  { ref: 'SelectObjectContentOutput' },
)

export type SelectObjectContentOutput = Static<typeof SelectObjectContentOutputSchema>

export const EnableRequestProgressSchema = Type.Boolean({ ref: 'EnableRequestProgress' })

export type EnableRequestProgress = Static<typeof EnableRequestProgressSchema>

export const StartSchema = Type.Integer({ ref: 'Start' })

export type Start = Static<typeof StartSchema>

export const EndSchema = Type.Integer({ ref: 'End' })

export type End = Static<typeof EndSchema>

export const UploadPartOutputSchema = Type.Object(
  {},
  { ref: 'UploadPartOutput', examples: [{ ETag: '"d8c2eafd90c266e19ab9dcacc479f8af"' }] },
)

export type UploadPartOutput = Static<typeof UploadPartOutputSchema>

export const CopyPartResultSchema = Type.Object(
  {
    ETag: Type.Optional(
      Type.Intersect([ETagSchema, Type.Any({ description: 'Entity tag of the object.' })]),
    ),
    LastModified: Type.Optional(
      Type.Intersect([
        LastModifiedSchema,
        Type.Any({ description: 'Date and time at which the object was uploaded.' }),
      ]),
    ),
    ChecksumCRC32: Type.Optional(
      Type.Intersect([
        ChecksumCRC32Schema,
        Type.Any({
          description:
            'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumCRC32C: Type.Optional(
      Type.Intersect([
        ChecksumCRC32CSchema,
        Type.Any({
          description:
            'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumSHA1: Type.Optional(
      Type.Intersect([
        ChecksumSHA1Schema,
        Type.Any({
          description:
            'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    ChecksumSHA256: Type.Optional(
      Type.Intersect([
        ChecksumSHA256Schema,
        Type.Any({
          description:
            'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CopyPartResult', description: 'Container for all response elements.' },
)

export type CopyPartResult = Static<typeof CopyPartResultSchema>

export const UploadPartCopyOutputSchema = Type.Object(
  {
    CopyPartResult: Type.Optional(
      Type.Intersect([
        CopyPartResultSchema,
        Type.Any({ description: 'Container for all response elements.' }),
      ]),
    ),
  },
  {
    ref: 'UploadPartCopyOutput',
    examples: [
      {
        CopyPartResult: {
          ETag: '"b0c6f0e7e054ab8fa2536a2677f8734d"',
          LastModified: '2016-12-29T21:24:43.000Z',
        },
      },
    ],
  },
)

export type UploadPartCopyOutput = Static<typeof UploadPartCopyOutputSchema>

export const AbortDateSchema = Type.String({ ref: 'AbortDate', format: 'date-time' })

export type AbortDate = Static<typeof AbortDateSchema>

export const RequestChargedSchema = Type.Literal('requester', {
  ref: 'RequestCharged',
  description: 'If present, indicates that the requester was successfully charged for the request.',
})

export type RequestCharged = Static<typeof RequestChargedSchema>

export const RequestPayerSchema = Type.Literal('requester', {
  ref: 'RequestPayer',
  description:
    'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
})

export type RequestPayer = Static<typeof RequestPayerSchema>

export const AbortMultipartUploadRequestSchema = Type.Object(
  {},
  { ref: 'AbortMultipartUploadRequest' },
)

export type AbortMultipartUploadRequest = Static<typeof AbortMultipartUploadRequestSchema>

export const AbortRuleIdSchema = Type.String({ ref: 'AbortRuleId' })

export type AbortRuleId = Static<typeof AbortRuleIdSchema>

export const AccelerateConfigurationSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        BucketAccelerateStatusSchema,
        Type.Any({ description: 'Specifies the transfer acceleration status of the bucket.' }),
      ]),
    ),
  },
  {
    ref: 'AccelerateConfiguration',
    description:
      'Configures the transfer acceleration state for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/transfer-acceleration.html">Amazon S3 Transfer Acceleration</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export type AccelerateConfiguration = Static<typeof AccelerateConfigurationSchema>

export const AcceptRangesSchema = Type.String({ ref: 'AcceptRanges' })

export type AcceptRanges = Static<typeof AcceptRangesSchema>

export const AccessControlPolicySchema = Type.Object(
  {
    Grants: Type.Optional(
      Type.Intersect([GrantsSchema, Type.Any({ description: 'A list of grants.' })]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        OwnerSchema,
        Type.Any({ description: "Container for the bucket owner's display name and ID." }),
      ]),
    ),
  },
  {
    ref: 'AccessControlPolicy',
    description: 'Contains the elements that set the ACL permissions for an object per grantee.',
  },
)

export type AccessControlPolicy = Static<typeof AccessControlPolicySchema>

export const ArchiveStatusSchema = Type.Union(
  [Type.Literal('ARCHIVE_ACCESS'), Type.Literal('DEEP_ARCHIVE_ACCESS')],
  { ref: 'ArchiveStatus' },
)

export type ArchiveStatus = Static<typeof ArchiveStatusSchema>

export const BucketCannedACLSchema = Type.Union(
  [
    Type.Literal('private'),
    Type.Literal('public-read'),
    Type.Literal('public-read-write'),
    Type.Literal('authenticated-read'),
  ],
  { ref: 'BucketCannedACL' },
)

export type BucketCannedACL = Static<typeof BucketCannedACLSchema>

export const BucketLifecycleConfigurationSchema = Type.Object(
  {
    Rules: Type.Intersect([
      LifecycleRulesSchema,
      Type.Any({ description: 'A lifecycle rule for individual objects in an Amazon S3 bucket.' }),
    ]),
  },
  {
    ref: 'BucketLifecycleConfiguration',
    description:
      'Specifies the lifecycle configuration for objects in an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lifecycle-mgmt.html">Object Lifecycle Management</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export type BucketLifecycleConfiguration = Static<typeof BucketLifecycleConfigurationSchema>

export const BucketLoggingStatusSchema = Type.Object(
  { LoggingEnabled: Type.Optional(LoggingEnabledSchema) },
  { ref: 'BucketLoggingStatus', description: 'Container for logging status information.' },
)

export type BucketLoggingStatus = Static<typeof BucketLoggingStatusSchema>

export const BypassGovernanceRetentionSchema = Type.Boolean({ ref: 'BypassGovernanceRetention' })

export type BypassGovernanceRetention = Static<typeof BypassGovernanceRetentionSchema>

export const CORSConfigurationSchema = Type.Object(
  {
    CORSRules: Type.Intersect([
      CORSRulesSchema,
      Type.Any({
        description:
          'A set of origins and methods (cross-origin access that you want to allow). You can add up to 100 rules to the configuration.',
      }),
    ]),
  },
  {
    ref: 'CORSConfiguration',
    description:
      'Describes the cross-origin access configuration for objects in an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/cors.html">Enabling Cross-Origin Resource Sharing</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export type CORSConfiguration = Static<typeof CORSConfigurationSchema>

export const CacheControlSchema = Type.String({ ref: 'CacheControl' })

export type CacheControl = Static<typeof CacheControlSchema>

export const ChecksumModeSchema = Type.Literal('ENABLED', { ref: 'ChecksumMode' })

export type ChecksumMode = Static<typeof ChecksumModeSchema>

export const ExpirationSchema = Type.String({ ref: 'Expiration' })

export type Expiration = Static<typeof ExpirationSchema>

export const CompletedMultipartUploadSchema = Type.Object(
  {
    Parts: Type.Optional(
      Type.Intersect([
        CompletedPartListSchema,
        Type.Any({
          description:
            '<p>Array of CompletedPart data types.</p> <p>If you do not supply a valid <code>Part</code> with your request, the service sends back an HTTP 400 response.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CompletedMultipartUpload',
    description: 'The container for the completed multipart upload details.',
  },
)

export type CompletedMultipartUpload = Static<typeof CompletedMultipartUploadSchema>

export const SSECustomerAlgorithmSchema = Type.String({ ref: 'SSECustomerAlgorithm' })

export type SSECustomerAlgorithm = Static<typeof SSECustomerAlgorithmSchema>

export const SSECustomerKeySchema = Type.String({ ref: 'SSECustomerKey' })

export type SSECustomerKey = Static<typeof SSECustomerKeySchema>

export const SSECustomerKeyMD5Schema = Type.String({ ref: 'SSECustomerKeyMD5' })

export type SSECustomerKeyMD5 = Static<typeof SSECustomerKeyMD5Schema>

export const CompleteMultipartUploadRequestSchema = Type.Object(
  {
    MultipartUpload: Type.Optional(
      Type.Intersect([
        CompletedMultipartUploadSchema,
        Type.Any({ description: 'The container for the multipart upload request information.' }),
      ]),
    ),
  },
  { ref: 'CompleteMultipartUploadRequest' },
)

export type CompleteMultipartUploadRequest = Static<typeof CompleteMultipartUploadRequestSchema>

export const ConfirmRemoveSelfBucketAccessSchema = Type.Boolean({
  ref: 'ConfirmRemoveSelfBucketAccess',
})

export type ConfirmRemoveSelfBucketAccess = Static<typeof ConfirmRemoveSelfBucketAccessSchema>

export const ContentDispositionSchema = Type.String({ ref: 'ContentDisposition' })

export type ContentDisposition = Static<typeof ContentDispositionSchema>

export const ContentEncodingSchema = Type.String({ ref: 'ContentEncoding' })

export type ContentEncoding = Static<typeof ContentEncodingSchema>

export const ContentLanguageSchema = Type.String({ ref: 'ContentLanguage' })

export type ContentLanguage = Static<typeof ContentLanguageSchema>

export const ContentLengthSchema = Type.Integer({ ref: 'ContentLength' })

export type ContentLength = Static<typeof ContentLengthSchema>

export const ContentMD5Schema = Type.String({ ref: 'ContentMD5' })

export type ContentMD5 = Static<typeof ContentMD5Schema>

export const ContentRangeSchema = Type.String({ ref: 'ContentRange' })

export type ContentRange = Static<typeof ContentRangeSchema>

export const ContentTypeSchema = Type.String({ ref: 'ContentType' })

export type ContentType = Static<typeof ContentTypeSchema>

export const CopySourceVersionIdSchema = Type.String({ ref: 'CopySourceVersionId' })

export type CopySourceVersionId = Static<typeof CopySourceVersionIdSchema>

export const SSEKMSEncryptionContextSchema = Type.String({ ref: 'SSEKMSEncryptionContext' })

export type SSEKMSEncryptionContext = Static<typeof SSEKMSEncryptionContextSchema>

export const CopySourceSchema = Type.String({ ref: 'CopySource', pattern: '\\/.+\\/.+' })

export type CopySource = Static<typeof CopySourceSchema>

export const CopySourceIfMatchSchema = Type.String({ ref: 'CopySourceIfMatch' })

export type CopySourceIfMatch = Static<typeof CopySourceIfMatchSchema>

export const CopySourceIfModifiedSinceSchema = Type.String({
  ref: 'CopySourceIfModifiedSince',
  format: 'date-time',
})

export type CopySourceIfModifiedSince = Static<typeof CopySourceIfModifiedSinceSchema>

export const CopySourceIfNoneMatchSchema = Type.String({ ref: 'CopySourceIfNoneMatch' })

export type CopySourceIfNoneMatch = Static<typeof CopySourceIfNoneMatchSchema>

export const CopySourceIfUnmodifiedSinceSchema = Type.String({
  ref: 'CopySourceIfUnmodifiedSince',
  format: 'date-time',
})

export type CopySourceIfUnmodifiedSince = Static<typeof CopySourceIfUnmodifiedSinceSchema>

export const ExpiresSchema = Type.String({ ref: 'Expires', format: 'date-time' })

export type Expires = Static<typeof ExpiresSchema>

export const GrantFullControlSchema = Type.String({ ref: 'GrantFullControl' })

export type GrantFullControl = Static<typeof GrantFullControlSchema>

export const GrantReadSchema = Type.String({ ref: 'GrantRead' })

export type GrantRead = Static<typeof GrantReadSchema>

export const GrantReadACPSchema = Type.String({ ref: 'GrantReadACP' })

export type GrantReadACP = Static<typeof GrantReadACPSchema>

export const GrantWriteACPSchema = Type.String({ ref: 'GrantWriteACP' })

export type GrantWriteACP = Static<typeof GrantWriteACPSchema>

export const MetadataDirectiveSchema = Type.Union([Type.Literal('COPY'), Type.Literal('REPLACE')], {
  ref: 'MetadataDirective',
})

export type MetadataDirective = Static<typeof MetadataDirectiveSchema>

export const TaggingDirectiveSchema = Type.Union([Type.Literal('COPY'), Type.Literal('REPLACE')], {
  ref: 'TaggingDirective',
})

export type TaggingDirective = Static<typeof TaggingDirectiveSchema>

export const WebsiteRedirectLocationSchema = Type.String({ ref: 'WebsiteRedirectLocation' })

export type WebsiteRedirectLocation = Static<typeof WebsiteRedirectLocationSchema>

export const CopySourceSSECustomerAlgorithmSchema = Type.String({
  ref: 'CopySourceSSECustomerAlgorithm',
})

export type CopySourceSSECustomerAlgorithm = Static<typeof CopySourceSSECustomerAlgorithmSchema>

export const CopySourceSSECustomerKeySchema = Type.String({ ref: 'CopySourceSSECustomerKey' })

export type CopySourceSSECustomerKey = Static<typeof CopySourceSSECustomerKeySchema>

export const CopySourceSSECustomerKeyMD5Schema = Type.String({ ref: 'CopySourceSSECustomerKeyMD5' })

export type CopySourceSSECustomerKeyMD5 = Static<typeof CopySourceSSECustomerKeyMD5Schema>

export const TaggingHeaderSchema = Type.String({ ref: 'TaggingHeader' })

export type TaggingHeader = Static<typeof TaggingHeaderSchema>

export const ObjectLockModeSchema = Type.Union(
  [Type.Literal('GOVERNANCE'), Type.Literal('COMPLIANCE')],
  { ref: 'ObjectLockMode' },
)

export type ObjectLockMode = Static<typeof ObjectLockModeSchema>

export const ObjectLockRetainUntilDateSchema = Type.String({
  ref: 'ObjectLockRetainUntilDate',
  format: 'date-time',
})

export type ObjectLockRetainUntilDate = Static<typeof ObjectLockRetainUntilDateSchema>

export const CopyObjectRequestSchema = Type.Object(
  {
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'A map of metadata to store with the object in S3.' }),
      ]),
    ),
  },
  { ref: 'CopyObjectRequest' },
)

export type CopyObjectRequest = Static<typeof CopyObjectRequestSchema>

export const CopySourceRangeSchema = Type.String({ ref: 'CopySourceRange' })

export type CopySourceRange = Static<typeof CopySourceRangeSchema>

export const CreateBucketConfigurationSchema = Type.Object(
  {
    LocationConstraint: Type.Optional(
      Type.Intersect([
        BucketLocationConstraintSchema,
        Type.Any({
          description:
            "Specifies the Region where the bucket will be created. If you don't specify a Region, the bucket is created in the US East (N. Virginia) Region (us-east-1).",
        }),
      ]),
    ),
  },
  {
    ref: 'CreateBucketConfiguration',
    description: 'The configuration information for the bucket.',
  },
)

export type CreateBucketConfiguration = Static<typeof CreateBucketConfigurationSchema>

export const GrantWriteSchema = Type.String({ ref: 'GrantWrite' })

export type GrantWrite = Static<typeof GrantWriteSchema>

export const ObjectLockEnabledForBucketSchema = Type.Boolean({ ref: 'ObjectLockEnabledForBucket' })

export type ObjectLockEnabledForBucket = Static<typeof ObjectLockEnabledForBucketSchema>

export const CreateBucketRequestSchema = Type.Object(
  {
    CreateBucketConfiguration: Type.Optional(
      Type.Intersect([
        CreateBucketConfigurationSchema,
        Type.Any({ description: 'The configuration information for the bucket.' }),
      ]),
    ),
  },
  { ref: 'CreateBucketRequest' },
)

export type CreateBucketRequest = Static<typeof CreateBucketRequestSchema>

export const CreateMultipartUploadRequestSchema = Type.Object(
  {
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'A map of metadata to store with the object in S3.' }),
      ]),
    ),
  },
  { ref: 'CreateMultipartUploadRequest' },
)

export type CreateMultipartUploadRequest = Static<typeof CreateMultipartUploadRequestSchema>

export const DeleteSchema = Type.Object(
  {
    Objects: Type.Intersect([
      ObjectIdentifierListSchema,
      Type.Any({ description: 'The object to delete.' }),
    ]),
    Quiet: Type.Optional(
      Type.Intersect([
        QuietSchema,
        Type.Any({
          description:
            'Element to enable quiet mode for the request. When you add this element, you must set its value to true.',
        }),
      ]),
    ),
  },
  { ref: 'Delete', description: 'Container for the objects to delete.' },
)

export type Delete = Static<typeof DeleteSchema>

export const DeleteBucketAnalyticsConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteBucketAnalyticsConfigurationRequest' },
)

export type DeleteBucketAnalyticsConfigurationRequest = Static<
  typeof DeleteBucketAnalyticsConfigurationRequestSchema
>

export const DeleteBucketCorsRequestSchema = Type.Object({}, { ref: 'DeleteBucketCorsRequest' })

export type DeleteBucketCorsRequest = Static<typeof DeleteBucketCorsRequestSchema>

export const DeleteBucketEncryptionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteBucketEncryptionRequest' },
)

export type DeleteBucketEncryptionRequest = Static<typeof DeleteBucketEncryptionRequestSchema>

export const DeleteBucketIntelligentTieringConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteBucketIntelligentTieringConfigurationRequest' },
)

export type DeleteBucketIntelligentTieringConfigurationRequest = Static<
  typeof DeleteBucketIntelligentTieringConfigurationRequestSchema
>

export const DeleteBucketInventoryConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteBucketInventoryConfigurationRequest' },
)

export type DeleteBucketInventoryConfigurationRequest = Static<
  typeof DeleteBucketInventoryConfigurationRequestSchema
>

export const DeleteBucketLifecycleRequestSchema = Type.Object(
  {},
  { ref: 'DeleteBucketLifecycleRequest' },
)

export type DeleteBucketLifecycleRequest = Static<typeof DeleteBucketLifecycleRequestSchema>

export const DeleteBucketMetricsConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteBucketMetricsConfigurationRequest' },
)

export type DeleteBucketMetricsConfigurationRequest = Static<
  typeof DeleteBucketMetricsConfigurationRequestSchema
>

export const DeleteBucketOwnershipControlsRequestSchema = Type.Object(
  {},
  { ref: 'DeleteBucketOwnershipControlsRequest' },
)

export type DeleteBucketOwnershipControlsRequest = Static<
  typeof DeleteBucketOwnershipControlsRequestSchema
>

export const DeleteBucketPolicyRequestSchema = Type.Object({}, { ref: 'DeleteBucketPolicyRequest' })

export type DeleteBucketPolicyRequest = Static<typeof DeleteBucketPolicyRequestSchema>

export const DeleteBucketReplicationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteBucketReplicationRequest' },
)

export type DeleteBucketReplicationRequest = Static<typeof DeleteBucketReplicationRequestSchema>

export const DeleteBucketRequestSchema = Type.Object({}, { ref: 'DeleteBucketRequest' })

export type DeleteBucketRequest = Static<typeof DeleteBucketRequestSchema>

export const DeleteBucketTaggingRequestSchema = Type.Object(
  {},
  { ref: 'DeleteBucketTaggingRequest' },
)

export type DeleteBucketTaggingRequest = Static<typeof DeleteBucketTaggingRequestSchema>

export const DeleteBucketWebsiteRequestSchema = Type.Object(
  {},
  { ref: 'DeleteBucketWebsiteRequest' },
)

export type DeleteBucketWebsiteRequest = Static<typeof DeleteBucketWebsiteRequestSchema>

export const MFASchema = Type.String({ ref: 'MFA' })

export type MFA = Static<typeof MFASchema>

export const DeleteObjectRequestSchema = Type.Object({}, { ref: 'DeleteObjectRequest' })

export type DeleteObjectRequest = Static<typeof DeleteObjectRequestSchema>

export const DeleteObjectTaggingRequestSchema = Type.Object(
  {},
  { ref: 'DeleteObjectTaggingRequest' },
)

export type DeleteObjectTaggingRequest = Static<typeof DeleteObjectTaggingRequestSchema>

export const DeleteObjectsRequestSchema = Type.Object(
  {
    Delete: Type.Intersect([DeleteSchema, Type.Any({ description: 'Container for the request.' })]),
  },
  { ref: 'DeleteObjectsRequest' },
)

export type DeleteObjectsRequest = Static<typeof DeleteObjectsRequestSchema>

export const DeletePublicAccessBlockRequestSchema = Type.Object(
  {},
  { ref: 'DeletePublicAccessBlockRequest' },
)

export type DeletePublicAccessBlockRequest = Static<typeof DeletePublicAccessBlockRequestSchema>

export const ErrorCodeSchema = Type.String({ ref: 'ErrorCode' })

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const FetchOwnerSchema = Type.Boolean({ ref: 'FetchOwner' })

export type FetchOwner = Static<typeof FetchOwnerSchema>

export const GetBucketAccelerateConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetBucketAccelerateConfigurationRequest' },
)

export type GetBucketAccelerateConfigurationRequest = Static<
  typeof GetBucketAccelerateConfigurationRequestSchema
>

export const GetBucketAclRequestSchema = Type.Object({}, { ref: 'GetBucketAclRequest' })

export type GetBucketAclRequest = Static<typeof GetBucketAclRequestSchema>

export const GetBucketAnalyticsConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetBucketAnalyticsConfigurationRequest' },
)

export type GetBucketAnalyticsConfigurationRequest = Static<
  typeof GetBucketAnalyticsConfigurationRequestSchema
>

export const GetBucketCorsRequestSchema = Type.Object({}, { ref: 'GetBucketCorsRequest' })

export type GetBucketCorsRequest = Static<typeof GetBucketCorsRequestSchema>

export const GetBucketEncryptionRequestSchema = Type.Object(
  {},
  { ref: 'GetBucketEncryptionRequest' },
)

export type GetBucketEncryptionRequest = Static<typeof GetBucketEncryptionRequestSchema>

export const GetBucketIntelligentTieringConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetBucketIntelligentTieringConfigurationRequest' },
)

export type GetBucketIntelligentTieringConfigurationRequest = Static<
  typeof GetBucketIntelligentTieringConfigurationRequestSchema
>

export const GetBucketInventoryConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetBucketInventoryConfigurationRequest' },
)

export type GetBucketInventoryConfigurationRequest = Static<
  typeof GetBucketInventoryConfigurationRequestSchema
>

export const GetBucketLifecycleConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetBucketLifecycleConfigurationRequest' },
)

export type GetBucketLifecycleConfigurationRequest = Static<
  typeof GetBucketLifecycleConfigurationRequestSchema
>

export const GetBucketLifecycleRequestSchema = Type.Object({}, { ref: 'GetBucketLifecycleRequest' })

export type GetBucketLifecycleRequest = Static<typeof GetBucketLifecycleRequestSchema>

export const GetBucketLocationRequestSchema = Type.Object({}, { ref: 'GetBucketLocationRequest' })

export type GetBucketLocationRequest = Static<typeof GetBucketLocationRequestSchema>

export const GetBucketLoggingRequestSchema = Type.Object({}, { ref: 'GetBucketLoggingRequest' })

export type GetBucketLoggingRequest = Static<typeof GetBucketLoggingRequestSchema>

export const GetBucketMetricsConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetBucketMetricsConfigurationRequest' },
)

export type GetBucketMetricsConfigurationRequest = Static<
  typeof GetBucketMetricsConfigurationRequestSchema
>

export const GetBucketNotificationConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetBucketNotificationConfigurationRequest' },
)

export type GetBucketNotificationConfigurationRequest = Static<
  typeof GetBucketNotificationConfigurationRequestSchema
>

export const GetBucketOwnershipControlsRequestSchema = Type.Object(
  {},
  { ref: 'GetBucketOwnershipControlsRequest' },
)

export type GetBucketOwnershipControlsRequest = Static<
  typeof GetBucketOwnershipControlsRequestSchema
>

export const GetBucketPolicyRequestSchema = Type.Object({}, { ref: 'GetBucketPolicyRequest' })

export type GetBucketPolicyRequest = Static<typeof GetBucketPolicyRequestSchema>

export const GetBucketPolicyStatusRequestSchema = Type.Object(
  {},
  { ref: 'GetBucketPolicyStatusRequest' },
)

export type GetBucketPolicyStatusRequest = Static<typeof GetBucketPolicyStatusRequestSchema>

export const GetBucketReplicationRequestSchema = Type.Object(
  {},
  { ref: 'GetBucketReplicationRequest' },
)

export type GetBucketReplicationRequest = Static<typeof GetBucketReplicationRequestSchema>

export const GetBucketRequestPaymentRequestSchema = Type.Object(
  {},
  { ref: 'GetBucketRequestPaymentRequest' },
)

export type GetBucketRequestPaymentRequest = Static<typeof GetBucketRequestPaymentRequestSchema>

export const GetBucketTaggingRequestSchema = Type.Object({}, { ref: 'GetBucketTaggingRequest' })

export type GetBucketTaggingRequest = Static<typeof GetBucketTaggingRequestSchema>

export const GetBucketVersioningRequestSchema = Type.Object(
  {},
  { ref: 'GetBucketVersioningRequest' },
)

export type GetBucketVersioningRequest = Static<typeof GetBucketVersioningRequestSchema>

export const GetBucketWebsiteRequestSchema = Type.Object({}, { ref: 'GetBucketWebsiteRequest' })

export type GetBucketWebsiteRequest = Static<typeof GetBucketWebsiteRequestSchema>

export const GetObjectAclRequestSchema = Type.Object({}, { ref: 'GetObjectAclRequest' })

export type GetObjectAclRequest = Static<typeof GetObjectAclRequestSchema>

export const ObjectAttributesListSchema = Type.Array(ObjectAttributesSchema, {
  ref: 'ObjectAttributesList',
})

export type ObjectAttributesList = Static<typeof ObjectAttributesListSchema>

export const GetObjectAttributesRequestSchema = Type.Object(
  {},
  { ref: 'GetObjectAttributesRequest' },
)

export type GetObjectAttributesRequest = Static<typeof GetObjectAttributesRequestSchema>

export const GetObjectLegalHoldRequestSchema = Type.Object({}, { ref: 'GetObjectLegalHoldRequest' })

export type GetObjectLegalHoldRequest = Static<typeof GetObjectLegalHoldRequestSchema>

export const GetObjectLockConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetObjectLockConfigurationRequest' },
)

export type GetObjectLockConfigurationRequest = Static<
  typeof GetObjectLockConfigurationRequestSchema
>

export const RestoreSchema = Type.String({ ref: 'Restore' })

export type Restore = Static<typeof RestoreSchema>

export const MissingMetaSchema = Type.Integer({ ref: 'MissingMeta' })

export type MissingMeta = Static<typeof MissingMetaSchema>

export const ReplicationStatusSchema = Type.Union(
  [
    Type.Literal('COMPLETE'),
    Type.Literal('PENDING'),
    Type.Literal('FAILED'),
    Type.Literal('REPLICA'),
  ],
  { ref: 'ReplicationStatus' },
)

export type ReplicationStatus = Static<typeof ReplicationStatusSchema>

export const TagCountSchema = Type.Integer({ ref: 'TagCount' })

export type TagCount = Static<typeof TagCountSchema>

export const IfMatchSchema = Type.String({ ref: 'IfMatch' })

export type IfMatch = Static<typeof IfMatchSchema>

export const IfModifiedSinceSchema = Type.String({ ref: 'IfModifiedSince', format: 'date-time' })

export type IfModifiedSince = Static<typeof IfModifiedSinceSchema>

export const IfNoneMatchSchema = Type.String({ ref: 'IfNoneMatch' })

export type IfNoneMatch = Static<typeof IfNoneMatchSchema>

export const IfUnmodifiedSinceSchema = Type.String({
  ref: 'IfUnmodifiedSince',
  format: 'date-time',
})

export type IfUnmodifiedSince = Static<typeof IfUnmodifiedSinceSchema>

export const RangeSchema = Type.String({ ref: 'Range' })

export type Range = Static<typeof RangeSchema>

export const ResponseCacheControlSchema = Type.String({ ref: 'ResponseCacheControl' })

export type ResponseCacheControl = Static<typeof ResponseCacheControlSchema>

export const ResponseContentDispositionSchema = Type.String({ ref: 'ResponseContentDisposition' })

export type ResponseContentDisposition = Static<typeof ResponseContentDispositionSchema>

export const ResponseContentEncodingSchema = Type.String({ ref: 'ResponseContentEncoding' })

export type ResponseContentEncoding = Static<typeof ResponseContentEncodingSchema>

export const ResponseContentLanguageSchema = Type.String({ ref: 'ResponseContentLanguage' })

export type ResponseContentLanguage = Static<typeof ResponseContentLanguageSchema>

export const ResponseContentTypeSchema = Type.String({ ref: 'ResponseContentType' })

export type ResponseContentType = Static<typeof ResponseContentTypeSchema>

export const ResponseExpiresSchema = Type.String({ ref: 'ResponseExpires', format: 'date-time' })

export type ResponseExpires = Static<typeof ResponseExpiresSchema>

export const GetObjectRequestSchema = Type.Object({}, { ref: 'GetObjectRequest' })

export type GetObjectRequest = Static<typeof GetObjectRequestSchema>

export const GetObjectResponseStatusCodeSchema = Type.Integer({
  ref: 'GetObjectResponseStatusCode',
})

export type GetObjectResponseStatusCode = Static<typeof GetObjectResponseStatusCodeSchema>

export const GetObjectRetentionRequestSchema = Type.Object({}, { ref: 'GetObjectRetentionRequest' })

export type GetObjectRetentionRequest = Static<typeof GetObjectRetentionRequestSchema>

export const GetObjectTaggingRequestSchema = Type.Object({}, { ref: 'GetObjectTaggingRequest' })

export type GetObjectTaggingRequest = Static<typeof GetObjectTaggingRequestSchema>

export const GetObjectTorrentRequestSchema = Type.Object({}, { ref: 'GetObjectTorrentRequest' })

export type GetObjectTorrentRequest = Static<typeof GetObjectTorrentRequestSchema>

export const GetPublicAccessBlockRequestSchema = Type.Object(
  {},
  { ref: 'GetPublicAccessBlockRequest' },
)

export type GetPublicAccessBlockRequest = Static<typeof GetPublicAccessBlockRequestSchema>

export const HeadBucketRequestSchema = Type.Object({}, { ref: 'HeadBucketRequest' })

export type HeadBucketRequest = Static<typeof HeadBucketRequestSchema>

export const HeadObjectRequestSchema = Type.Object({}, { ref: 'HeadObjectRequest' })

export type HeadObjectRequest = Static<typeof HeadObjectRequestSchema>

export const LifecycleConfigurationSchema = Type.Object(
  {
    Rules: Type.Intersect([
      RulesSchema,
      Type.Any({
        description: 'Specifies lifecycle configuration rules for an Amazon S3 bucket. ',
      }),
    ]),
  },
  {
    ref: 'LifecycleConfiguration',
    description:
      '<p>Container for lifecycle rules. You can add as many as 1000 rules.</p> <p>For more information see, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Managing your storage lifecycle</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export type LifecycleConfiguration = Static<typeof LifecycleConfigurationSchema>

export const ListBucketAnalyticsConfigurationsRequestSchema = Type.Object(
  {},
  { ref: 'ListBucketAnalyticsConfigurationsRequest' },
)

export type ListBucketAnalyticsConfigurationsRequest = Static<
  typeof ListBucketAnalyticsConfigurationsRequestSchema
>

export const ListBucketIntelligentTieringConfigurationsRequestSchema = Type.Object(
  {},
  { ref: 'ListBucketIntelligentTieringConfigurationsRequest' },
)

export type ListBucketIntelligentTieringConfigurationsRequest = Static<
  typeof ListBucketIntelligentTieringConfigurationsRequestSchema
>

export const ListBucketInventoryConfigurationsRequestSchema = Type.Object(
  {},
  { ref: 'ListBucketInventoryConfigurationsRequest' },
)

export type ListBucketInventoryConfigurationsRequest = Static<
  typeof ListBucketInventoryConfigurationsRequestSchema
>

export const ListBucketMetricsConfigurationsRequestSchema = Type.Object(
  {},
  { ref: 'ListBucketMetricsConfigurationsRequest' },
)

export type ListBucketMetricsConfigurationsRequest = Static<
  typeof ListBucketMetricsConfigurationsRequestSchema
>

export const ListMultipartUploadsRequestSchema = Type.Object(
  {},
  { ref: 'ListMultipartUploadsRequest' },
)

export type ListMultipartUploadsRequest = Static<typeof ListMultipartUploadsRequestSchema>

export const OptionalObjectAttributesListSchema = Type.Array(OptionalObjectAttributesSchema, {
  ref: 'OptionalObjectAttributesList',
})

export type OptionalObjectAttributesList = Static<typeof OptionalObjectAttributesListSchema>

export const ListObjectVersionsRequestSchema = Type.Object({}, { ref: 'ListObjectVersionsRequest' })

export type ListObjectVersionsRequest = Static<typeof ListObjectVersionsRequestSchema>

export const ListObjectsRequestSchema = Type.Object({}, { ref: 'ListObjectsRequest' })

export type ListObjectsRequest = Static<typeof ListObjectsRequestSchema>

export const ListObjectsV2RequestSchema = Type.Object({}, { ref: 'ListObjectsV2Request' })

export type ListObjectsV2Request = Static<typeof ListObjectsV2RequestSchema>

export const ListPartsRequestSchema = Type.Object({}, { ref: 'ListPartsRequest' })

export type ListPartsRequest = Static<typeof ListPartsRequestSchema>

export const ObjectLockTokenSchema = Type.String({ ref: 'ObjectLockToken' })

export type ObjectLockToken = Static<typeof ObjectLockTokenSchema>

export const PutBucketAccelerateConfigurationRequestSchema = Type.Object(
  {
    AccelerateConfiguration: Type.Intersect([
      AccelerateConfigurationSchema,
      Type.Any({ description: 'Container for setting the transfer acceleration state.' }),
    ]),
  },
  { ref: 'PutBucketAccelerateConfigurationRequest' },
)

export type PutBucketAccelerateConfigurationRequest = Static<
  typeof PutBucketAccelerateConfigurationRequestSchema
>

export const PutBucketAclRequestSchema = Type.Object(
  {
    AccessControlPolicy: Type.Optional(
      Type.Intersect([
        AccessControlPolicySchema,
        Type.Any({
          description:
            'Contains the elements that set the ACL permissions for an object per grantee.',
        }),
      ]),
    ),
  },
  { ref: 'PutBucketAclRequest' },
)

export type PutBucketAclRequest = Static<typeof PutBucketAclRequestSchema>

export const PutBucketAnalyticsConfigurationRequestSchema = Type.Object(
  {
    AnalyticsConfiguration: Type.Intersect([
      AnalyticsConfigurationSchema,
      Type.Any({ description: 'The configuration and any analyses for the analytics filter.' }),
    ]),
  },
  { ref: 'PutBucketAnalyticsConfigurationRequest' },
)

export type PutBucketAnalyticsConfigurationRequest = Static<
  typeof PutBucketAnalyticsConfigurationRequestSchema
>

export const PutBucketCorsRequestSchema = Type.Object(
  {
    CORSConfiguration: Type.Intersect([
      CORSConfigurationSchema,
      Type.Any({
        description:
          'Describes the cross-origin access configuration for objects in an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/cors.html">Enabling Cross-Origin Resource Sharing</a> in the <i>Amazon S3 User Guide</i>.',
      }),
    ]),
  },
  { ref: 'PutBucketCorsRequest' },
)

export type PutBucketCorsRequest = Static<typeof PutBucketCorsRequestSchema>

export const PutBucketEncryptionRequestSchema = Type.Object(
  { ServerSideEncryptionConfiguration: ServerSideEncryptionConfigurationSchema },
  { ref: 'PutBucketEncryptionRequest' },
)

export type PutBucketEncryptionRequest = Static<typeof PutBucketEncryptionRequestSchema>

export const PutBucketIntelligentTieringConfigurationRequestSchema = Type.Object(
  {
    IntelligentTieringConfiguration: Type.Intersect([
      IntelligentTieringConfigurationSchema,
      Type.Any({ description: 'Container for S3 Intelligent-Tiering configuration.' }),
    ]),
  },
  { ref: 'PutBucketIntelligentTieringConfigurationRequest' },
)

export type PutBucketIntelligentTieringConfigurationRequest = Static<
  typeof PutBucketIntelligentTieringConfigurationRequestSchema
>

export const PutBucketInventoryConfigurationRequestSchema = Type.Object(
  {
    InventoryConfiguration: Type.Intersect([
      InventoryConfigurationSchema,
      Type.Any({ description: 'Specifies the inventory configuration.' }),
    ]),
  },
  { ref: 'PutBucketInventoryConfigurationRequest' },
)

export type PutBucketInventoryConfigurationRequest = Static<
  typeof PutBucketInventoryConfigurationRequestSchema
>

export const PutBucketLifecycleConfigurationRequestSchema = Type.Object(
  {
    LifecycleConfiguration: Type.Optional(
      Type.Intersect([
        BucketLifecycleConfigurationSchema,
        Type.Any({
          description: 'Container for lifecycle rules. You can add as many as 1,000 rules.',
        }),
      ]),
    ),
  },
  { ref: 'PutBucketLifecycleConfigurationRequest' },
)

export type PutBucketLifecycleConfigurationRequest = Static<
  typeof PutBucketLifecycleConfigurationRequestSchema
>

export const PutBucketLifecycleRequestSchema = Type.Object(
  {
    LifecycleConfiguration: Type.Optional(
      Type.Intersect([LifecycleConfigurationSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'PutBucketLifecycleRequest' },
)

export type PutBucketLifecycleRequest = Static<typeof PutBucketLifecycleRequestSchema>

export const PutBucketLoggingRequestSchema = Type.Object(
  {
    BucketLoggingStatus: Type.Intersect([
      BucketLoggingStatusSchema,
      Type.Any({ description: 'Container for logging status information.' }),
    ]),
  },
  { ref: 'PutBucketLoggingRequest' },
)

export type PutBucketLoggingRequest = Static<typeof PutBucketLoggingRequestSchema>

export const PutBucketMetricsConfigurationRequestSchema = Type.Object(
  {
    MetricsConfiguration: Type.Intersect([
      MetricsConfigurationSchema,
      Type.Any({ description: 'Specifies the metrics configuration.' }),
    ]),
  },
  { ref: 'PutBucketMetricsConfigurationRequest' },
)

export type PutBucketMetricsConfigurationRequest = Static<
  typeof PutBucketMetricsConfigurationRequestSchema
>

export const SkipValidationSchema = Type.Boolean({ ref: 'SkipValidation' })

export type SkipValidation = Static<typeof SkipValidationSchema>

export const PutBucketNotificationConfigurationRequestSchema = Type.Object(
  { NotificationConfiguration: NotificationConfigurationSchema },
  { ref: 'PutBucketNotificationConfigurationRequest' },
)

export type PutBucketNotificationConfigurationRequest = Static<
  typeof PutBucketNotificationConfigurationRequestSchema
>

export const PutBucketNotificationRequestSchema = Type.Object(
  {
    NotificationConfiguration: Type.Intersect([
      NotificationConfigurationDeprecatedSchema,
      Type.Any({ description: 'The container for the configuration.' }),
    ]),
  },
  { ref: 'PutBucketNotificationRequest' },
)

export type PutBucketNotificationRequest = Static<typeof PutBucketNotificationRequestSchema>

export const PutBucketOwnershipControlsRequestSchema = Type.Object(
  {
    OwnershipControls: Type.Intersect([
      OwnershipControlsSchema,
      Type.Any({
        description:
          'The <code>OwnershipControls</code> (BucketOwnerEnforced, BucketOwnerPreferred, or ObjectWriter) that you want to apply to this Amazon S3 bucket.',
      }),
    ]),
  },
  { ref: 'PutBucketOwnershipControlsRequest' },
)

export type PutBucketOwnershipControlsRequest = Static<
  typeof PutBucketOwnershipControlsRequestSchema
>

export const PutBucketPolicyRequestSchema = Type.Object(
  {
    Policy: Type.Intersect([
      PolicySchema,
      Type.Any({ description: 'The bucket policy as a JSON document.' }),
    ]),
  },
  { ref: 'PutBucketPolicyRequest' },
)

export type PutBucketPolicyRequest = Static<typeof PutBucketPolicyRequestSchema>

export const PutBucketReplicationRequestSchema = Type.Object(
  { ReplicationConfiguration: ReplicationConfigurationSchema },
  { ref: 'PutBucketReplicationRequest' },
)

export type PutBucketReplicationRequest = Static<typeof PutBucketReplicationRequestSchema>

export const RequestPaymentConfigurationSchema = Type.Object(
  {
    Payer: Type.Intersect([
      PayerSchema,
      Type.Any({ description: 'Specifies who pays for the download and request fees.' }),
    ]),
  },
  { ref: 'RequestPaymentConfiguration', description: 'Container for Payer.' },
)

export type RequestPaymentConfiguration = Static<typeof RequestPaymentConfigurationSchema>

export const PutBucketRequestPaymentRequestSchema = Type.Object(
  {
    RequestPaymentConfiguration: Type.Intersect([
      RequestPaymentConfigurationSchema,
      Type.Any({ description: 'Container for Payer.' }),
    ]),
  },
  { ref: 'PutBucketRequestPaymentRequest' },
)

export type PutBucketRequestPaymentRequest = Static<typeof PutBucketRequestPaymentRequestSchema>

export const PutBucketTaggingRequestSchema = Type.Object(
  {
    Tagging: Type.Intersect([
      TaggingSchema,
      Type.Any({
        description: 'Container for the <code>TagSet</code> and <code>Tag</code> elements.',
      }),
    ]),
  },
  { ref: 'PutBucketTaggingRequest' },
)

export type PutBucketTaggingRequest = Static<typeof PutBucketTaggingRequestSchema>

export const VersioningConfigurationSchema = Type.Object(
  {
    MFADelete: Type.Optional(
      Type.Intersect([
        MFADeleteSchema,
        Type.Any({
          description:
            'Specifies whether MFA delete is enabled in the bucket versioning configuration. This element is only returned if the bucket has been configured with MFA delete. If the bucket has never been so configured, this element is not returned.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        BucketVersioningStatusSchema,
        Type.Any({ description: 'The versioning state of the bucket.' }),
      ]),
    ),
  },
  {
    ref: 'VersioningConfiguration',
    description:
      'Describes the versioning state of an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTVersioningStatus.html">PUT Bucket versioning</a> in the <i>Amazon S3 API Reference</i>.',
  },
)

export type VersioningConfiguration = Static<typeof VersioningConfigurationSchema>

export const PutBucketVersioningRequestSchema = Type.Object(
  {
    VersioningConfiguration: Type.Intersect([
      VersioningConfigurationSchema,
      Type.Any({ description: 'Container for setting the versioning state.' }),
    ]),
  },
  { ref: 'PutBucketVersioningRequest' },
)

export type PutBucketVersioningRequest = Static<typeof PutBucketVersioningRequestSchema>

export const WebsiteConfigurationSchema = Type.Object(
  {
    ErrorDocument: Type.Optional(
      Type.Intersect([
        ErrorDocumentSchema,
        Type.Any({ description: 'The name of the error document for the website.' }),
      ]),
    ),
    IndexDocument: Type.Optional(
      Type.Intersect([
        IndexDocumentSchema,
        Type.Any({ description: 'The name of the index document for the website.' }),
      ]),
    ),
    RedirectAllRequestsTo: Type.Optional(
      Type.Intersect([
        RedirectAllRequestsToSchema,
        Type.Any({
          description:
            "<p>The redirect behavior for every request to this bucket's website endpoint.</p> <important> <p>If you specify this property, you can't specify any other property.</p> </important>",
        }),
      ]),
    ),
    RoutingRules: Type.Optional(
      Type.Intersect([
        RoutingRulesSchema,
        Type.Any({
          description: 'Rules that define when a redirect is applied and the redirect behavior.',
        }),
      ]),
    ),
  },
  {
    ref: 'WebsiteConfiguration',
    description: 'Specifies website configuration parameters for an Amazon S3 bucket.',
  },
)

export type WebsiteConfiguration = Static<typeof WebsiteConfigurationSchema>

export const PutBucketWebsiteRequestSchema = Type.Object(
  {
    WebsiteConfiguration: Type.Intersect([
      WebsiteConfigurationSchema,
      Type.Any({ description: 'Container for the request.' }),
    ]),
  },
  { ref: 'PutBucketWebsiteRequest' },
)

export type PutBucketWebsiteRequest = Static<typeof PutBucketWebsiteRequestSchema>

export const PutObjectAclRequestSchema = Type.Object(
  {
    AccessControlPolicy: Type.Optional(
      Type.Intersect([
        AccessControlPolicySchema,
        Type.Any({
          description:
            'Contains the elements that set the ACL permissions for an object per grantee.',
        }),
      ]),
    ),
  },
  { ref: 'PutObjectAclRequest' },
)

export type PutObjectAclRequest = Static<typeof PutObjectAclRequestSchema>

export const PutObjectLegalHoldRequestSchema = Type.Object(
  {
    LegalHold: Type.Optional(
      Type.Intersect([
        ObjectLockLegalHoldSchema,
        Type.Any({
          description:
            'Container element for the legal hold configuration you want to apply to the specified object.',
        }),
      ]),
    ),
  },
  { ref: 'PutObjectLegalHoldRequest' },
)

export type PutObjectLegalHoldRequest = Static<typeof PutObjectLegalHoldRequestSchema>

export const PutObjectLockConfigurationRequestSchema = Type.Object(
  {
    ObjectLockConfiguration: Type.Optional(
      Type.Intersect([
        ObjectLockConfigurationSchema,
        Type.Any({
          description:
            'The Object Lock configuration that you want to apply to the specified bucket.',
        }),
      ]),
    ),
  },
  { ref: 'PutObjectLockConfigurationRequest' },
)

export type PutObjectLockConfigurationRequest = Static<
  typeof PutObjectLockConfigurationRequestSchema
>

export const PutObjectRequestSchema = Type.Object(
  {
    Body: Type.Optional(Type.Intersect([BodySchema, Type.Any({ description: 'Object data.' })])),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'A map of metadata to store with the object in S3.' }),
      ]),
    ),
  },
  { ref: 'PutObjectRequest' },
)

export type PutObjectRequest = Static<typeof PutObjectRequestSchema>

export const PutObjectRetentionRequestSchema = Type.Object(
  {
    Retention: Type.Optional(
      Type.Intersect([
        ObjectLockRetentionSchema,
        Type.Any({ description: 'The container element for the Object Retention configuration.' }),
      ]),
    ),
  },
  { ref: 'PutObjectRetentionRequest' },
)

export type PutObjectRetentionRequest = Static<typeof PutObjectRetentionRequestSchema>

export const PutObjectTaggingRequestSchema = Type.Object(
  {
    Tagging: Type.Intersect([
      TaggingSchema,
      Type.Any({
        description: 'Container for the <code>TagSet</code> and <code>Tag</code> elements',
      }),
    ]),
  },
  { ref: 'PutObjectTaggingRequest' },
)

export type PutObjectTaggingRequest = Static<typeof PutObjectTaggingRequestSchema>

export const PutPublicAccessBlockRequestSchema = Type.Object(
  {
    PublicAccessBlockConfiguration: Type.Intersect([
      PublicAccessBlockConfigurationSchema,
      Type.Any({
        description:
          'The <code>PublicAccessBlock</code> configuration that you want to apply to this Amazon S3 bucket. You can enable the configuration options in any combination. For more information about when Amazon S3 considers a bucket or object public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>.',
      }),
    ]),
  },
  { ref: 'PutPublicAccessBlockRequest' },
)

export type PutPublicAccessBlockRequest = Static<typeof PutPublicAccessBlockRequestSchema>

export const RequestProgressSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        EnableRequestProgressSchema,
        Type.Any({
          description:
            'Specifies whether periodic QueryProgress frames should be sent. Valid values: TRUE, FALSE. Default value: FALSE.',
        }),
      ]),
    ),
  },
  {
    ref: 'RequestProgress',
    description:
      'Container for specifying if periodic <code>QueryProgress</code> messages should be sent.',
  },
)

export type RequestProgress = Static<typeof RequestProgressSchema>

export const RequestRouteSchema = Type.String({ ref: 'RequestRoute' })

export type RequestRoute = Static<typeof RequestRouteSchema>

export const RequestTokenSchema = Type.String({ ref: 'RequestToken' })

export type RequestToken = Static<typeof RequestTokenSchema>

export const RestoreOutputPathSchema = Type.String({ ref: 'RestoreOutputPath' })

export type RestoreOutputPath = Static<typeof RestoreOutputPathSchema>

export const RestoreRequestSchema = Type.Object(
  {
    Days: Type.Optional(
      Type.Intersect([
        DaysSchema,
        Type.Any({
          description:
            '<p>Lifetime of the active copy in days. Do not use with restores that specify <code>OutputLocation</code>.</p> <p>The Days element is required for regular restores, and must not be provided for select requests.</p>',
        }),
      ]),
    ),
    GlacierJobParameters: Type.Optional(
      Type.Intersect([
        GlacierJobParametersSchema,
        Type.Any({
          description:
            'S3 Glacier related parameters pertaining to this job. Do not use with restores that specify <code>OutputLocation</code>.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RestoreRequestTypeSchema,
        Type.Any({ description: 'Type of restore request.' }),
      ]),
    ),
    Tier: Type.Optional(
      Type.Intersect([
        TierSchema,
        Type.Any({ description: 'Retrieval tier at which the restore will be processed.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The optional description for the job.' }),
      ]),
    ),
    SelectParameters: Type.Optional(
      Type.Intersect([
        SelectParametersSchema,
        Type.Any({ description: 'Describes the parameters for Select job types.' }),
      ]),
    ),
    OutputLocation: Type.Optional(
      Type.Intersect([
        OutputLocationSchema,
        Type.Any({
          description: "Describes the location where the restore job's output is stored.",
        }),
      ]),
    ),
  },
  { ref: 'RestoreRequest', description: 'Container for restore job parameters.' },
)

export type RestoreRequest = Static<typeof RestoreRequestSchema>

export const RestoreObjectRequestSchema = Type.Object(
  { RestoreRequest: Type.Optional(RestoreRequestSchema) },
  { ref: 'RestoreObjectRequest' },
)

export type RestoreObjectRequest = Static<typeof RestoreObjectRequestSchema>

export const ScanRangeSchema = Type.Object(
  {
    Start: Type.Optional(
      Type.Intersect([
        StartSchema,
        Type.Any({
          description:
            'Specifies the start of the byte range. This parameter is optional. Valid values: non-negative integers. The default value is 0. If only <code>start</code> is supplied, it means scan from that point to the end of the file. For example, <code>&lt;scanrange&gt;&lt;start&gt;50&lt;/start&gt;&lt;/scanrange&gt;</code> means scan from byte 50 until the end of the file.',
        }),
      ]),
    ),
    End: Type.Optional(
      Type.Intersect([
        EndSchema,
        Type.Any({
          description:
            'Specifies the end of the byte range. This parameter is optional. Valid values: non-negative integers. The default value is one less than the size of the object being queried. If only the End parameter is supplied, it is interpreted to mean scan the last N bytes of the file. For example, <code>&lt;scanrange&gt;&lt;end&gt;50&lt;/end&gt;&lt;/scanrange&gt;</code> means scan the last 50 bytes.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScanRange',
    description:
      'Specifies the byte range of the object to get the records from. A record is processed when its first byte is contained by the range. This parameter is optional, but when specified, it must not be empty. See RFC 2616, Section 14.35.1 about how to specify the start and end of the range.',
  },
)

export type ScanRange = Static<typeof ScanRangeSchema>

export const SelectObjectContentRequestSchema = Type.Object(
  {
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({ description: 'The expression that is used to query the object.' }),
    ]),
    ExpressionType: Type.Intersect([
      ExpressionTypeSchema,
      Type.Any({ description: 'The type of the provided expression (for example, SQL).' }),
    ]),
    RequestProgress: Type.Optional(
      Type.Intersect([
        RequestProgressSchema,
        Type.Any({
          description: 'Specifies if periodic request progress information should be enabled.',
        }),
      ]),
    ),
    InputSerialization: Type.Intersect([
      InputSerializationSchema,
      Type.Any({
        description: 'Describes the format of the data in the object that is being queried.',
      }),
    ]),
    OutputSerialization: Type.Intersect([
      OutputSerializationSchema,
      Type.Any({
        description:
          'Describes the format of the data that you want Amazon S3 to return in response.',
      }),
    ]),
    ScanRange: Type.Optional(
      Type.Intersect([
        ScanRangeSchema,
        Type.Any({
          description:
            '<p>Specifies the byte range of the object to get the records from. A record is processed when its first byte is contained by the range. This parameter is optional, but when specified, it must not be empty. See RFC 2616, Section 14.35.1 about how to specify the start and end of the range.</p> <p> <code>ScanRange</code>may be used in the following ways:</p> <ul> <li> <p> <code>&lt;scanrange&gt;&lt;start&gt;50&lt;/start&gt;&lt;end&gt;100&lt;/end&gt;&lt;/scanrange&gt;</code> - process only the records starting between the bytes 50 and 100 (inclusive, counting from zero)</p> </li> <li> <p> <code>&lt;scanrange&gt;&lt;start&gt;50&lt;/start&gt;&lt;/scanrange&gt;</code> - process only the records starting after the byte 50</p> </li> <li> <p> <code>&lt;scanrange&gt;&lt;end&gt;50&lt;/end&gt;&lt;/scanrange&gt;</code> - process only the records within the last 50 bytes of the file.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'SelectObjectContentRequest',
    description:
      'Request to filter the contents of an Amazon S3 object based on a simple Structured Query Language (SQL) statement. In the request, along with the SQL expression, you must specify a data serialization format (JSON or CSV) of the object. Amazon S3 uses this to parse object data into records. It returns only records that match the specified SQL expression. You must also specify the data serialization format for the response. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectSELECTContent.html">S3Select API Documentation</a>.',
  },
)

export type SelectObjectContentRequest = Static<typeof SelectObjectContentRequestSchema>

export const UploadPartCopyRequestSchema = Type.Object({}, { ref: 'UploadPartCopyRequest' })

export type UploadPartCopyRequest = Static<typeof UploadPartCopyRequestSchema>

export const UploadPartRequestSchema = Type.Object(
  { Body: Type.Optional(Type.Intersect([BodySchema, Type.Any({ description: 'Object data.' })])) },
  { ref: 'UploadPartRequest' },
)

export type UploadPartRequest = Static<typeof UploadPartRequestSchema>

export const WriteGetObjectResponseRequestSchema = Type.Object(
  {
    Body: Type.Optional(
      Type.Intersect([BodySchema, Type.Any({ description: 'The object data.' })]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'A map of metadata to store with the object in S3.' }),
      ]),
    ),
  },
  { ref: 'WriteGetObjectResponseRequest' },
)

export type WriteGetObjectResponseRequest = Static<typeof WriteGetObjectResponseRequestSchema>

export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon S3 signature',
  'x-amazon-apigateway-authtype': 'awsS3',
}
