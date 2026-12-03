import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AbortMultipartUploadOutputSchema = z.object({}).meta({ examples: [{}] })

export type AbortMultipartUploadOutput = z.infer<typeof AbortMultipartUploadOutputSchema>

export const NoSuchUploadSchema = z.any()

export type NoSuchUpload = z.infer<typeof NoSuchUploadSchema>

export const LocationSchema = z.string()

export type Location = z.infer<typeof LocationSchema>

export const BucketNameSchema = z.string()

export type BucketName = z.infer<typeof BucketNameSchema>

export const ObjectKeySchema = z.string().min(1)

export type ObjectKey = z.infer<typeof ObjectKeySchema>

export const ETagSchema = z.string()

export type ETag = z.infer<typeof ETagSchema>

export const ChecksumCRC32Schema = z.string()

export type ChecksumCRC32 = z.infer<typeof ChecksumCRC32Schema>

export const ChecksumCRC32CSchema = z.string()

export type ChecksumCRC32C = z.infer<typeof ChecksumCRC32CSchema>

export const ChecksumSHA1Schema = z.string()

export type ChecksumSHA1 = z.infer<typeof ChecksumSHA1Schema>

export const ChecksumSHA256Schema = z.string()

export type ChecksumSHA256 = z.infer<typeof ChecksumSHA256Schema>

export const CompleteMultipartUploadOutputSchema = z
  .object({
    Location: z
      .intersection(
        LocationSchema,
        z.any().meta({ description: 'The URI that identifies the newly created object.' }),
      )
      .exactOptional(),
    Bucket: z
      .intersection(
        BucketNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the bucket that contains the newly created object. Does not return the access point ARN or access point alias if used.</p> <p>When using this action with an access point, you must direct requests to the access point hostname. The access point hostname takes the form <i>AccessPointName</i>-<i>AccountId</i>.s3-accesspoint.<i>Region</i>.amazonaws.com. When using this action with an access point through the Amazon Web Services SDKs, you provide the access point ARN in place of the bucket name. For more information about access point ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-access-points.html">Using access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>When you use this action with Amazon S3 on Outposts, you must direct requests to the S3 on Outposts hostname. The S3 on Outposts hostname takes the form <code> <i>AccessPointName</i>-<i>AccountId</i>.<i>outpostID</i>.s3-outposts.<i>Region</i>.amazonaws.com</code>. When you use this action with S3 on Outposts through the Amazon Web Services SDKs, you provide the Outposts access point ARN in place of the bucket name. For more information about S3 on Outposts ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3onOutposts.html">What is S3 on Outposts?</a> in the <i>Amazon S3 User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Key: z
      .intersection(
        ObjectKeySchema,
        z.any().meta({ description: 'The object key of the newly created object.' }),
      )
      .exactOptional(),
    ETag: z
      .intersection(
        ETagSchema,
        z
          .any()
          .meta({
            description:
              'Entity tag that identifies the newly created object\'s data. Objects with different object data will have different entity tags. The entity tag is an opaque string. The entity tag may or may not be an MD5 digest of the object data. If the entity tag is not an MD5 digest of the object data, it will contain one or more nonhexadecimal characters and/or will consist of less than 32 or more than 32 hexadecimal digits. For more information about how the entity tag is calculated, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html">Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumCRC32: z
      .intersection(
        ChecksumCRC32Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumCRC32C: z
      .intersection(
        ChecksumCRC32CSchema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumSHA1: z
      .intersection(
        ChecksumSHA1Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumSHA256: z
      .intersection(
        ChecksumSHA256Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Bucket: 'acexamplebucket',
        ETag: '"4d9031c7644d8081c2829f4ea23c55f7-2"',
        Key: 'bigobject',
        Location: 'https://examplebucket.s3.<Region>.amazonaws.com/bigobject',
      },
    ],
  })

export type CompleteMultipartUploadOutput = z.infer<typeof CompleteMultipartUploadOutputSchema>

export const PartNumberSchema = z.int()

export type PartNumber = z.infer<typeof PartNumberSchema>

export const CompletedPartSchema = z
  .object({
    ETag: z
      .intersection(
        ETagSchema,
        z.any().meta({ description: 'Entity tag returned when the part was uploaded.' }),
      )
      .exactOptional(),
    ChecksumCRC32: z
      .intersection(
        ChecksumCRC32Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumCRC32C: z
      .intersection(
        ChecksumCRC32CSchema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumSHA1: z
      .intersection(
        ChecksumSHA1Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumSHA256: z
      .intersection(
        ChecksumSHA256Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    PartNumber: z
      .intersection(
        PartNumberSchema,
        z
          .any()
          .meta({
            description:
              'Part number that identifies the part. This is a positive integer between 1 and 10,000.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of the parts that were uploaded.' })

export type CompletedPart = z.infer<typeof CompletedPartSchema>

export const CompletedPartListSchema = z.array(CompletedPartSchema)

export type CompletedPartList = z.infer<typeof CompletedPartListSchema>

export const LastModifiedSchema = z.iso.datetime({ offset: true })

export type LastModified = z.infer<typeof LastModifiedSchema>

export const CopyObjectResultSchema = z
  .object({
    ETag: z
      .intersection(
        ETagSchema,
        z
          .any()
          .meta({
            description:
              'Returns the ETag of the new object. The ETag reflects only changes to the contents of an object, not its metadata.',
          }),
      )
      .exactOptional(),
    LastModified: z
      .intersection(
        LastModifiedSchema,
        z.any().meta({ description: 'Creation date of the object.' }),
      )
      .exactOptional(),
    ChecksumCRC32: z
      .intersection(
        ChecksumCRC32Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumCRC32C: z
      .intersection(
        ChecksumCRC32CSchema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumSHA1: z
      .intersection(
        ChecksumSHA1Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumSHA256: z
      .intersection(
        ChecksumSHA256Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Container for all response elements.' })

export type CopyObjectResult = z.infer<typeof CopyObjectResultSchema>

export const CopyObjectOutputSchema = z
  .object({
    CopyObjectResult: z
      .intersection(
        CopyObjectResultSchema,
        z.any().meta({ description: 'Container for all response elements.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        CopyObjectResult: {
          ETag: '"6805f2cfc46c0f04559748bb039d69ae"',
          LastModified: '2016-12-15T17:38:53.000Z',
        },
      },
    ],
  })

export type CopyObjectOutput = z.infer<typeof CopyObjectOutputSchema>

export const MetadataValueSchema = z.string()

export type MetadataValue = z.infer<typeof MetadataValueSchema>

export const ObjectNotInActiveTierErrorSchema = z.any()

export type ObjectNotInActiveTierError = z.infer<typeof ObjectNotInActiveTierErrorSchema>

export const CreateBucketOutputSchema = z
  .object({})
  .meta({ examples: [{ Location: '/examplebucket' }] })

export type CreateBucketOutput = z.infer<typeof CreateBucketOutputSchema>

export const BucketLocationConstraintSchema = z.enum([
  'af-south-1',
  'ap-east-1',
  'ap-northeast-1',
  'ap-northeast-2',
  'ap-northeast-3',
  'ap-south-1',
  'ap-southeast-1',
  'ap-southeast-2',
  'ap-southeast-3',
  'ca-central-1',
  'cn-north-1',
  'cn-northwest-1',
  'EU',
  'eu-central-1',
  'eu-north-1',
  'eu-south-1',
  'eu-west-1',
  'eu-west-2',
  'eu-west-3',
  'me-south-1',
  'sa-east-1',
  'us-east-2',
  'us-gov-east-1',
  'us-gov-west-1',
  'us-west-1',
  'us-west-2',
  'ap-south-2',
  'eu-south-2',
])

export type BucketLocationConstraint = z.infer<typeof BucketLocationConstraintSchema>

export const BucketAlreadyExistsSchema = z.any()

export type BucketAlreadyExists = z.infer<typeof BucketAlreadyExistsSchema>

export const BucketAlreadyOwnedByYouSchema = z.any()

export type BucketAlreadyOwnedByYou = z.infer<typeof BucketAlreadyOwnedByYouSchema>

export const MultipartUploadIdSchema = z.string()

export type MultipartUploadId = z.infer<typeof MultipartUploadIdSchema>

export const CreateMultipartUploadOutputSchema = z
  .object({
    Bucket: z
      .intersection(
        BucketNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the bucket to which the multipart upload was initiated. Does not return the access point ARN or access point alias if used.</p> <p>When using this action with an access point, you must direct requests to the access point hostname. The access point hostname takes the form <i>AccessPointName</i>-<i>AccountId</i>.s3-accesspoint.<i>Region</i>.amazonaws.com. When using this action with an access point through the Amazon Web Services SDKs, you provide the access point ARN in place of the bucket name. For more information about access point ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-access-points.html">Using access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>When you use this action with Amazon S3 on Outposts, you must direct requests to the S3 on Outposts hostname. The S3 on Outposts hostname takes the form <code> <i>AccessPointName</i>-<i>AccountId</i>.<i>outpostID</i>.s3-outposts.<i>Region</i>.amazonaws.com</code>. When you use this action with S3 on Outposts through the Amazon Web Services SDKs, you provide the Outposts access point ARN in place of the bucket name. For more information about S3 on Outposts ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3onOutposts.html">What is S3 on Outposts?</a> in the <i>Amazon S3 User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Key: z
      .intersection(
        ObjectKeySchema,
        z.any().meta({ description: 'Object key for which the multipart upload was initiated.' }),
      )
      .exactOptional(),
    UploadId: z
      .intersection(
        MultipartUploadIdSchema,
        z.any().meta({ description: 'ID for the initiated multipart upload.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Bucket: 'examplebucket',
        Key: 'largeobject',
        UploadId:
          'ibZBv_75gd9r8lH_gqXatLdxMVpAlj6ZQjEs.OwyF3953YdwbcQnMA2BLGn8Lx12fQNICtMw5KyteFeHw.Sjng--',
      },
    ],
  })

export type CreateMultipartUploadOutput = z.infer<typeof CreateMultipartUploadOutputSchema>

export const DeleteObjectOutputSchema = z.object({}).meta({ examples: [{}] })

export type DeleteObjectOutput = z.infer<typeof DeleteObjectOutputSchema>

export const DeleteObjectTaggingOutputSchema = z
  .object({})
  .meta({ examples: [{ VersionId: 'ydlaNkwWm0SfKJR.T1b1fIdPRbldTYRI' }] })

export type DeleteObjectTaggingOutput = z.infer<typeof DeleteObjectTaggingOutputSchema>

export const ObjectVersionIdSchema = z.string()

export type ObjectVersionId = z.infer<typeof ObjectVersionIdSchema>

export const DeleteMarkerSchema = z.boolean()

export type DeleteMarker = z.infer<typeof DeleteMarkerSchema>

export const DeleteMarkerVersionIdSchema = z.string()

export type DeleteMarkerVersionId = z.infer<typeof DeleteMarkerVersionIdSchema>

export const DeletedObjectSchema = z
  .object({
    Key: z
      .intersection(
        ObjectKeySchema,
        z.any().meta({ description: 'The name of the deleted object.' }),
      )
      .exactOptional(),
    VersionId: z
      .intersection(
        ObjectVersionIdSchema,
        z.any().meta({ description: 'The version ID of the deleted object.' }),
      )
      .exactOptional(),
    DeleteMarker: z
      .intersection(
        DeleteMarkerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the versioned object that was permanently deleted was (true) or was not (false) a delete marker. In a simple DELETE, this header indicates whether (true) or not (false) a delete marker was created.',
          }),
      )
      .exactOptional(),
    DeleteMarkerVersionId: z
      .intersection(
        DeleteMarkerVersionIdSchema,
        z
          .any()
          .meta({
            description:
              'The version ID of the delete marker created as a result of the DELETE operation. If you delete a specific object version, the value returned by this header is the version ID of the object version deleted.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the deleted object.' })

export type DeletedObject = z.infer<typeof DeletedObjectSchema>

export const DeletedObjectsSchema = z.array(DeletedObjectSchema)

export type DeletedObjects = z.infer<typeof DeletedObjectsSchema>

export const CodeSchema = z.string()

export type Code = z.infer<typeof CodeSchema>

export const MessageSchema = z.string()

export type Message = z.infer<typeof MessageSchema>

export const ErrorSchema = z
  .object({
    Key: z
      .intersection(ObjectKeySchema, z.any().meta({ description: 'The error key.' }))
      .exactOptional(),
    VersionId: z
      .intersection(
        ObjectVersionIdSchema,
        z.any().meta({ description: 'The version ID of the error.' }),
      )
      .exactOptional(),
    Code: z
      .intersection(
        CodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The error code is a string that uniquely identifies an error condition. It is meant to be read and understood by programs that detect and handle errors by type. The following is a list of Amazon S3 error codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/ErrorResponses.html">Error responses</a>.</p> <ul> <li> <ul> <li> <p> <i>Code:</i> AccessDenied </p> </li> <li> <p> <i>Description:</i> Access Denied</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> AccountProblem</p> </li> <li> <p> <i>Description:</i> There is a problem with your Amazon Web Services account that prevents the action from completing successfully. Contact Amazon Web Services Support for further assistance.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> AllAccessDisabled</p> </li> <li> <p> <i>Description:</i> All access to this Amazon S3 resource has been disabled. Contact Amazon Web Services Support for further assistance.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> AmbiguousGrantByEmailAddress</p> </li> <li> <p> <i>Description:</i> The email address you provided is associated with more than one account.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> AuthorizationHeaderMalformed</p> </li> <li> <p> <i>Description:</i> The authorization header you provided is invalid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>HTTP Status Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> BadDigest</p> </li> <li> <p> <i>Description:</i> The Content-MD5 you specified did not match what we received.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> BucketAlreadyExists</p> </li> <li> <p> <i>Description:</i> The requested bucket name is not available. The bucket namespace is shared by all users of the system. Please select a different name and try again.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> BucketAlreadyOwnedByYou</p> </li> <li> <p> <i>Description:</i> The bucket you tried to create already exists, and you own it. Amazon S3 returns this error in all Amazon Web Services Regions except in the North Virginia Region. For legacy compatibility, if you re-create an existing bucket that you already own in the North Virginia Region, Amazon S3 returns 200 OK and resets the bucket access control lists (ACLs).</p> </li> <li> <p> <i>Code:</i> 409 Conflict (in all Regions except the North Virginia Region) </p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> BucketNotEmpty</p> </li> <li> <p> <i>Description:</i> The bucket you tried to delete is not empty.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> CredentialsNotSupported</p> </li> <li> <p> <i>Description:</i> This request does not support credentials.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> CrossLocationLoggingProhibited</p> </li> <li> <p> <i>Description:</i> Cross-location logging not allowed. Buckets in one geographic location cannot log information to a bucket in another location.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> EntityTooSmall</p> </li> <li> <p> <i>Description:</i> Your proposed upload is smaller than the minimum allowed object size.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> EntityTooLarge</p> </li> <li> <p> <i>Description:</i> Your proposed upload exceeds the maximum allowed object size.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> ExpiredToken</p> </li> <li> <p> <i>Description:</i> The provided token has expired.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> IllegalVersioningConfigurationException </p> </li> <li> <p> <i>Description:</i> Indicates that the versioning configuration specified in the request is invalid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> IncompleteBody</p> </li> <li> <p> <i>Description:</i> You did not provide the number of bytes specified by the Content-Length HTTP header</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> IncorrectNumberOfFilesInPostRequest</p> </li> <li> <p> <i>Description:</i> POST requires exactly one file upload per request.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InlineDataTooLarge</p> </li> <li> <p> <i>Description:</i> Inline data exceeds the maximum allowed size.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InternalError</p> </li> <li> <p> <i>Description:</i> We encountered an internal error. Please try again.</p> </li> <li> <p> <i>HTTP Status Code:</i> 500 Internal Server Error</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Server</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidAccessKeyId</p> </li> <li> <p> <i>Description:</i> The Amazon Web Services access key ID you provided does not exist in our records.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidAddressingHeader</p> </li> <li> <p> <i>Description:</i> You must specify the Anonymous role.</p> </li> <li> <p> <i>HTTP Status Code:</i> N/A</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidArgument</p> </li> <li> <p> <i>Description:</i> Invalid Argument</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidBucketName</p> </li> <li> <p> <i>Description:</i> The specified bucket is not valid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidBucketState</p> </li> <li> <p> <i>Description:</i> The request is not valid with the current state of the bucket.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidDigest</p> </li> <li> <p> <i>Description:</i> The Content-MD5 you specified is not valid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidEncryptionAlgorithmError</p> </li> <li> <p> <i>Description:</i> The encryption request you specified is not valid. The valid value is AES256.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidLocationConstraint</p> </li> <li> <p> <i>Description:</i> The specified location constraint is not valid. For more information about Regions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingBucket.html#access-bucket-intro">How to Select a Region for Your Buckets</a>. </p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidObjectState</p> </li> <li> <p> <i>Description:</i> The action is not valid for the current state of the object.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidPart</p> </li> <li> <p> <i>Description:</i> One or more of the specified parts could not be found. The part might not have been uploaded, or the specified entity tag might not have matched the part\'s entity tag.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidPartOrder</p> </li> <li> <p> <i>Description:</i> The list of parts was not in ascending order. Parts list must be specified in order by part number.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidPayer</p> </li> <li> <p> <i>Description:</i> All access to this object has been disabled. Please contact Amazon Web Services Support for further assistance.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidPolicyDocument</p> </li> <li> <p> <i>Description:</i> The content of the form does not meet the conditions specified in the policy document.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRange</p> </li> <li> <p> <i>Description:</i> The requested range cannot be satisfied.</p> </li> <li> <p> <i>HTTP Status Code:</i> 416 Requested Range Not Satisfiable</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Please use <code>AWS4-HMAC-SHA256</code>.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> SOAP requests must be made over an HTTPS connection.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Acceleration is not supported for buckets with non-DNS compliant names.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Acceleration is not supported for buckets with periods (.) in their names.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Accelerate endpoint only supports virtual style requests.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Accelerate is not configured on this bucket.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Accelerate is disabled on this bucket.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Acceleration is not supported on this bucket. Contact Amazon Web Services Support for more information.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Acceleration cannot be enabled on this bucket. Contact Amazon Web Services Support for more information.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidSecurity</p> </li> <li> <p> <i>Description:</i> The provided security credentials are not valid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidSOAPRequest</p> </li> <li> <p> <i>Description:</i> The SOAP request body is invalid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidStorageClass</p> </li> <li> <p> <i>Description:</i> The storage class you specified is not valid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidTargetBucketForLogging</p> </li> <li> <p> <i>Description:</i> The target bucket for logging does not exist, is not owned by you, or does not have the appropriate grants for the log-delivery group. </p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidToken</p> </li> <li> <p> <i>Description:</i> The provided token is malformed or otherwise invalid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidURI</p> </li> <li> <p> <i>Description:</i> Couldn\'t parse the specified URI.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> KeyTooLongError</p> </li> <li> <p> <i>Description:</i> Your key is too long.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MalformedACLError</p> </li> <li> <p> <i>Description:</i> The XML you provided was not well-formed or did not validate against our published schema.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MalformedPOSTRequest </p> </li> <li> <p> <i>Description:</i> The body of your POST request is not well-formed multipart/form-data.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MalformedXML</p> </li> <li> <p> <i>Description:</i> This happens when the user sends malformed XML (XML that doesn\'t conform to the published XSD) for the configuration. The error message is, "The XML you provided was not well-formed or did not validate against our published schema." </p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MaxMessageLengthExceeded</p> </li> <li> <p> <i>Description:</i> Your request was too big.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MaxPostPreDataLengthExceededError</p> </li> <li> <p> <i>Description:</i> Your POST request fields preceding the upload file were too large.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MetadataTooLarge</p> </li> <li> <p> <i>Description:</i> Your metadata headers exceed the maximum allowed metadata size.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MethodNotAllowed</p> </li> <li> <p> <i>Description:</i> The specified method is not allowed against this resource.</p> </li> <li> <p> <i>HTTP Status Code:</i> 405 Method Not Allowed</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingAttachment</p> </li> <li> <p> <i>Description:</i> A SOAP attachment was expected, but none were found.</p> </li> <li> <p> <i>HTTP Status Code:</i> N/A</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingContentLength</p> </li> <li> <p> <i>Description:</i> You must provide the Content-Length HTTP header.</p> </li> <li> <p> <i>HTTP Status Code:</i> 411 Length Required</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingRequestBodyError</p> </li> <li> <p> <i>Description:</i> This happens when the user sends an empty XML document as a request. The error message is, "Request body is empty." </p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingSecurityElement</p> </li> <li> <p> <i>Description:</i> The SOAP 1.1 request is missing a security element.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingSecurityHeader</p> </li> <li> <p> <i>Description:</i> Your request is missing a required header.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoLoggingStatusForKey</p> </li> <li> <p> <i>Description:</i> There is no such thing as a logging status subresource for a key.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchBucket</p> </li> <li> <p> <i>Description:</i> The specified bucket does not exist.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchBucketPolicy</p> </li> <li> <p> <i>Description:</i> The specified bucket does not have a bucket policy.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchKey</p> </li> <li> <p> <i>Description:</i> The specified key does not exist.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchLifecycleConfiguration</p> </li> <li> <p> <i>Description:</i> The lifecycle configuration does not exist. </p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchUpload</p> </li> <li> <p> <i>Description:</i> The specified multipart upload does not exist. The upload ID might be invalid, or the multipart upload might have been aborted or completed.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchVersion </p> </li> <li> <p> <i>Description:</i> Indicates that the version ID specified in the request does not match an existing version.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NotImplemented</p> </li> <li> <p> <i>Description:</i> A header you provided implies functionality that is not implemented.</p> </li> <li> <p> <i>HTTP Status Code:</i> 501 Not Implemented</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Server</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NotSignedUp</p> </li> <li> <p> <i>Description:</i> Your account is not signed up for the Amazon S3 service. You must sign up before you can use Amazon S3. You can sign up at the following URL: <a href="http://aws.amazon.com/s3">Amazon S3</a> </p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> OperationAborted</p> </li> <li> <p> <i>Description:</i> A conflicting conditional action is currently in progress against this resource. Try again.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> PermanentRedirect</p> </li> <li> <p> <i>Description:</i> The bucket you are attempting to access must be addressed using the specified endpoint. Send all future requests to this endpoint.</p> </li> <li> <p> <i>HTTP Status Code:</i> 301 Moved Permanently</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> PreconditionFailed</p> </li> <li> <p> <i>Description:</i> At least one of the preconditions you specified did not hold.</p> </li> <li> <p> <i>HTTP Status Code:</i> 412 Precondition Failed</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> Redirect</p> </li> <li> <p> <i>Description:</i> Temporary redirect.</p> </li> <li> <p> <i>HTTP Status Code:</i> 307 Moved Temporarily</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RestoreAlreadyInProgress</p> </li> <li> <p> <i>Description:</i> Object restore is already in progress.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RequestIsNotMultiPartContent</p> </li> <li> <p> <i>Description:</i> Bucket POST must be of the enclosure-type multipart/form-data.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RequestTimeout</p> </li> <li> <p> <i>Description:</i> Your socket connection to the server was not read from or written to within the timeout period.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RequestTimeTooSkewed</p> </li> <li> <p> <i>Description:</i> The difference between the request time and the server\'s time is too large.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RequestTorrentOfBucketError</p> </li> <li> <p> <i>Description:</i> Requesting the torrent file of a bucket is not permitted.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> SignatureDoesNotMatch</p> </li> <li> <p> <i>Description:</i> The request signature we calculated does not match the signature you provided. Check your Amazon Web Services secret access key and signing method. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RESTAuthentication.html">REST Authentication</a> and <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/SOAPAuthentication.html">SOAP Authentication</a> for details.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> ServiceUnavailable</p> </li> <li> <p> <i>Description:</i> Service is unable to handle request.</p> </li> <li> <p> <i>HTTP Status Code:</i> 503 Service Unavailable</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Server</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> SlowDown</p> </li> <li> <p> <i>Description:</i> Reduce your request rate.</p> </li> <li> <p> <i>HTTP Status Code:</i> 503 Slow Down</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Server</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> TemporaryRedirect</p> </li> <li> <p> <i>Description:</i> You are being redirected to the bucket while DNS updates.</p> </li> <li> <p> <i>HTTP Status Code:</i> 307 Moved Temporarily</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> TokenRefreshRequired</p> </li> <li> <p> <i>Description:</i> The provided token must be refreshed.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> TooManyBuckets</p> </li> <li> <p> <i>Description:</i> You have attempted to create more buckets than allowed.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> UnexpectedContent</p> </li> <li> <p> <i>Description:</i> This request does not support content.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> UnresolvableGrantByEmailAddress</p> </li> <li> <p> <i>Description:</i> The email address you provided does not match any account on record.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> UserKeyMustBeSpecified</p> </li> <li> <p> <i>Description:</i> The bucket POST must contain the specified field name. If it is specified, check the order of the fields.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> </ul> <p/>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              "The error message contains a generic description of the error condition in English. It is intended for a human audience. Simple programs display the message directly to the end user if they encounter an error condition they don't know how or don't care to handle. Sophisticated programs with more exhaustive error handling and proper internationalization are more likely to ignore the error message.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Container for all error elements.' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorsSchema = z.array(ErrorSchema)

export type Errors = z.infer<typeof ErrorsSchema>

export const DeleteObjectsOutputSchema = z
  .object({
    Deleted: z
      .intersection(
        DeletedObjectsSchema,
        z
          .any()
          .meta({
            description:
              'Container element for a successful delete. It identifies the object that was successfully deleted.',
          }),
      )
      .exactOptional(),
    Errors: z
      .intersection(
        ErrorsSchema,
        z
          .any()
          .meta({
            description:
              'Container for a failed delete action that describes the object that Amazon S3 attempted to delete and the error it encountered.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Deleted: [
          { Key: 'HappyFace.jpg', VersionId: 'yoz3HB.ZhCS_tKVEmIOr7qYyyAaZSKVd' },
          { Key: 'HappyFace.jpg', VersionId: '2LWg7lQLnY41.maGB5Z6SWW.dcq0vx7b' },
        ],
      },
    ],
  })

export type DeleteObjectsOutput = z.infer<typeof DeleteObjectsOutputSchema>

export const ObjectIdentifierSchema = z
  .object({
    Key: z.intersection(
      ObjectKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>Key name of the object.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
        }),
    ),
    VersionId: z
      .intersection(
        ObjectVersionIdSchema,
        z
          .any()
          .meta({ description: 'VersionId for the specific version of the object to delete.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Object Identifier is unique value to identify objects.' })

export type ObjectIdentifier = z.infer<typeof ObjectIdentifierSchema>

export const ObjectIdentifierListSchema = z.array(ObjectIdentifierSchema)

export type ObjectIdentifierList = z.infer<typeof ObjectIdentifierListSchema>

export const QuietSchema = z.boolean()

export type Quiet = z.infer<typeof QuietSchema>

export const BucketAccelerateStatusSchema = z.enum(['Enabled', 'Suspended'])

export type BucketAccelerateStatus = z.infer<typeof BucketAccelerateStatusSchema>

export const GetBucketAccelerateConfigurationOutputSchema = z.object({
  Status: z
    .intersection(
      BucketAccelerateStatusSchema,
      z.any().meta({ description: 'The accelerate configuration of the bucket.' }),
    )
    .exactOptional(),
})

export type GetBucketAccelerateConfigurationOutput = z.infer<
  typeof GetBucketAccelerateConfigurationOutputSchema
>

export const DisplayNameSchema = z.string()

export type DisplayName = z.infer<typeof DisplayNameSchema>

export const IDSchema = z.string()

export type ID = z.infer<typeof IDSchema>

export const OwnerSchema = z
  .object({
    DisplayName: z
      .intersection(
        DisplayNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>Container for the display name of the owner. This value is only supported in the following Amazon Web Services Regions:</p> <ul> <li> <p>US East (N. Virginia)</p> </li> <li> <p>US West (N. California)</p> </li> <li> <p>US West (Oregon)</p> </li> <li> <p>Asia Pacific (Singapore)</p> </li> <li> <p>Asia Pacific (Sydney)</p> </li> <li> <p>Asia Pacific (Tokyo)</p> </li> <li> <p>Europe (Ireland)</p> </li> <li> <p>South America (São Paulo)</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ID: z
      .intersection(IDSchema, z.any().meta({ description: 'Container for the ID of the owner.' }))
      .exactOptional(),
  })
  .meta({ description: "Container for the owner's display name and ID." })

export type Owner = z.infer<typeof OwnerSchema>

export const EmailAddressSchema = z.string()

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const TypeSchema = z.enum(['CanonicalUser', 'AmazonCustomerByEmail', 'Group'])

export type Type = z.infer<typeof TypeSchema>

export const URISchema = z.string()

export type URI = z.infer<typeof URISchema>

export const GranteeSchema = z
  .object({
    DisplayName: z
      .intersection(DisplayNameSchema, z.any().meta({ description: 'Screen name of the grantee.' }))
      .exactOptional(),
    EmailAddress: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              '<p>Email address of the grantee.</p> <note> <p>Using email addresses to specify a grantee is only supported in the following Amazon Web Services Regions: </p> <ul> <li> <p>US East (N. Virginia)</p> </li> <li> <p>US West (N. California)</p> </li> <li> <p> US West (Oregon)</p> </li> <li> <p> Asia Pacific (Singapore)</p> </li> <li> <p>Asia Pacific (Sydney)</p> </li> <li> <p>Asia Pacific (Tokyo)</p> </li> <li> <p>Europe (Ireland)</p> </li> <li> <p>South America (São Paulo)</p> </li> </ul> <p>For a list of all the Amazon S3 supported Regions and endpoints, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#s3_region">Regions and Endpoints</a> in the Amazon Web Services General Reference.</p> </note>',
          }),
      )
      .exactOptional(),
    ID: z
      .intersection(
        IDSchema,
        z.any().meta({ description: 'The canonical user ID of the grantee.' }),
      )
      .exactOptional(),
    Type: z.intersection(TypeSchema, z.any().meta({ description: 'Type of grantee' })),
    URI: z
      .intersection(URISchema, z.any().meta({ description: 'URI of the grantee group.' }))
      .exactOptional(),
  })
  .meta({ description: 'Container for the person being granted permissions.' })

export type Grantee = z.infer<typeof GranteeSchema>

export const PermissionSchema = z.enum(['FULL_CONTROL', 'WRITE', 'WRITE_ACP', 'READ', 'READ_ACP'])

export type Permission = z.infer<typeof PermissionSchema>

export const GrantSchema = z
  .object({
    Grantee: z
      .intersection(
        GranteeSchema,
        z.any().meta({ description: 'The person being granted permissions.' }),
      )
      .exactOptional(),
    Permission: z
      .intersection(
        PermissionSchema,
        z.any().meta({ description: 'Specifies the permission given to the grantee.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Container for grant information.' })

export type Grant = z.infer<typeof GrantSchema>

export const GrantsSchema = z.array(z.intersection(GrantSchema, z.any()))

export type Grants = z.infer<typeof GrantsSchema>

export const GetBucketAclOutputSchema = z.object({
  Owner: z
    .intersection(
      OwnerSchema,
      z.any().meta({ description: "Container for the bucket owner's display name and ID." }),
    )
    .exactOptional(),
  Grants: z
    .intersection(GrantsSchema, z.any().meta({ description: 'A list of grants.' }))
    .exactOptional(),
})

export type GetBucketAclOutput = z.infer<typeof GetBucketAclOutputSchema>

export const AnalyticsIdSchema = z.string()

export type AnalyticsId = z.infer<typeof AnalyticsIdSchema>

export const PrefixSchema = z.string()

export type Prefix = z.infer<typeof PrefixSchema>

export const ValueSchema = z.string()

export type Value = z.infer<typeof ValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(ObjectKeySchema, z.any().meta({ description: 'Name of the object key.' })),
    Value: z.intersection(ValueSchema, z.any().meta({ description: 'Value of the tag.' })),
  })
  .meta({ description: 'A container of a key value name pair.' })

export type Tag = z.infer<typeof TagSchema>

export const TagSetSchema = z.array(z.intersection(TagSchema, z.any()))

export type TagSet = z.infer<typeof TagSetSchema>

export const AnalyticsAndOperatorSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              'The prefix to use when evaluating an AND predicate: The prefix that an object must have to be included in the metrics results.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagSetSchema,
        z.any().meta({ description: 'The list of tags to use when evaluating an AND predicate.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates in any combination, and an object must match all of the predicates for the filter to apply.',
  })

export type AnalyticsAndOperator = z.infer<typeof AnalyticsAndOperatorSchema>

export const AnalyticsFilterSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z.any().meta({ description: 'The prefix to use when evaluating an analytics filter.' }),
      )
      .exactOptional(),
    Tag: z
      .intersection(
        TagSchema,
        z.any().meta({ description: 'The tag to use when evaluating an analytics filter.' }),
      )
      .exactOptional(),
    And: z
      .intersection(
        AnalyticsAndOperatorSchema,
        z
          .any()
          .meta({
            description:
              'A conjunction (logical AND) of predicates, which is used in evaluating an analytics filter. The operator must have at least two predicates.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The filter used to describe a set of objects for analyses. A filter must have exactly one prefix, one tag, or one conjunction (AnalyticsAndOperator). If no filter is provided, all objects will be considered in any analysis.',
  })

export type AnalyticsFilter = z.infer<typeof AnalyticsFilterSchema>

export const StorageClassAnalysisSchemaVersionSchema = z.literal('V_1')

export type StorageClassAnalysisSchemaVersion = z.infer<
  typeof StorageClassAnalysisSchemaVersionSchema
>

export const AnalyticsS3ExportFileFormatSchema = z.literal('CSV')

export type AnalyticsS3ExportFileFormat = z.infer<typeof AnalyticsS3ExportFileFormatSchema>

export const AccountIdSchema = z.string()

export type AccountId = z.infer<typeof AccountIdSchema>

export const AnalyticsS3BucketDestinationSchema = z
  .object({
    Format: z.intersection(
      AnalyticsS3ExportFileFormatSchema,
      z
        .any()
        .meta({ description: 'Specifies the file format used when exporting data to Amazon S3.' }),
    ),
    BucketAccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The account ID that owns the destination S3 bucket. If no account ID is provided, the owner is not validated before exporting data.</p> <note> <p> Although this value is optional, we strongly recommend that you set it to help prevent problems if the destination bucket ownership changes. </p> </note>',
          }),
      )
      .exactOptional(),
    Bucket: z.intersection(
      BucketNameSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the bucket to which data is exported.',
        }),
    ),
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              'The prefix to use when exporting data. The prefix is prepended to all results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about where to publish the analytics results.' })

export type AnalyticsS3BucketDestination = z.infer<typeof AnalyticsS3BucketDestinationSchema>

export const AnalyticsExportDestinationSchema = z
  .object({
    S3BucketDestination: z.intersection(
      AnalyticsS3BucketDestinationSchema,
      z.any().meta({ description: 'A destination signifying output to an S3 bucket.' }),
    ),
  })
  .meta({ description: 'Where to publish the analytics results.' })

export type AnalyticsExportDestination = z.infer<typeof AnalyticsExportDestinationSchema>

export const StorageClassAnalysisDataExportSchema = z
  .object({
    OutputSchemaVersion: z.intersection(
      StorageClassAnalysisSchemaVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the output schema to use when exporting data. Must be <code>V_1</code>.',
        }),
    ),
    Destination: z.intersection(
      AnalyticsExportDestinationSchema,
      z.any().meta({ description: 'The place to store the data for an analysis.' }),
    ),
  })
  .meta({
    description:
      'Container for data related to the storage class analysis for an Amazon S3 bucket for export.',
  })

export type StorageClassAnalysisDataExport = z.infer<typeof StorageClassAnalysisDataExportSchema>

export const StorageClassAnalysisSchema = z
  .object({
    DataExport: z
      .intersection(
        StorageClassAnalysisDataExportSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how data related to the storage class analysis for an Amazon S3 bucket should be exported.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies data related to access patterns to be collected and made available to analyze the tradeoffs between different storage classes for an Amazon S3 bucket.',
  })

export type StorageClassAnalysis = z.infer<typeof StorageClassAnalysisSchema>

export const AnalyticsConfigurationSchema = z
  .object({
    Id: z.intersection(
      AnalyticsIdSchema,
      z.any().meta({ description: 'The ID that identifies the analytics configuration.' }),
    ),
    Filter: z
      .intersection(
        AnalyticsFilterSchema,
        z
          .any()
          .meta({
            description:
              'The filter used to describe a set of objects for analyses. A filter must have exactly one prefix, one tag, or one conjunction (AnalyticsAndOperator). If no filter is provided, all objects will be considered in any analysis.',
          }),
      )
      .exactOptional(),
    StorageClassAnalysis: z.intersection(
      StorageClassAnalysisSchema,
      z
        .any()
        .meta({
          description:
            ' Contains data related to access patterns to be collected and made available to analyze the tradeoffs between different storage classes. ',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the configuration and any analyses for the analytics filter of an Amazon S3 bucket.',
  })

export type AnalyticsConfiguration = z.infer<typeof AnalyticsConfigurationSchema>

export const GetBucketAnalyticsConfigurationOutputSchema = z.object({
  AnalyticsConfiguration: z
    .intersection(
      AnalyticsConfigurationSchema,
      z.any().meta({ description: 'The configuration and any analyses for the analytics filter.' }),
    )
    .exactOptional(),
})

export type GetBucketAnalyticsConfigurationOutput = z.infer<
  typeof GetBucketAnalyticsConfigurationOutputSchema
>

export const AllowedHeaderSchema = z.string()

export type AllowedHeader = z.infer<typeof AllowedHeaderSchema>

export const AllowedHeadersSchema = z.array(AllowedHeaderSchema)

export type AllowedHeaders = z.infer<typeof AllowedHeadersSchema>

export const AllowedMethodSchema = z.string()

export type AllowedMethod = z.infer<typeof AllowedMethodSchema>

export const AllowedMethodsSchema = z.array(AllowedMethodSchema)

export type AllowedMethods = z.infer<typeof AllowedMethodsSchema>

export const AllowedOriginSchema = z.string()

export type AllowedOrigin = z.infer<typeof AllowedOriginSchema>

export const AllowedOriginsSchema = z.array(AllowedOriginSchema)

export type AllowedOrigins = z.infer<typeof AllowedOriginsSchema>

export const ExposeHeaderSchema = z.string()

export type ExposeHeader = z.infer<typeof ExposeHeaderSchema>

export const ExposeHeadersSchema = z.array(ExposeHeaderSchema)

export type ExposeHeaders = z.infer<typeof ExposeHeadersSchema>

export const MaxAgeSecondsSchema = z.int()

export type MaxAgeSeconds = z.infer<typeof MaxAgeSecondsSchema>

export const CORSRuleSchema = z
  .object({
    ID: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({
            description:
              'Unique identifier for the rule. The value cannot be longer than 255 characters.',
          }),
      )
      .exactOptional(),
    AllowedHeaders: z
      .intersection(
        AllowedHeadersSchema,
        z
          .any()
          .meta({
            description:
              'Headers that are specified in the <code>Access-Control-Request-Headers</code> header. These headers are allowed in a preflight OPTIONS request. In response to any preflight OPTIONS request, Amazon S3 returns any requested headers that are allowed.',
          }),
      )
      .exactOptional(),
    AllowedMethods: z.intersection(
      AllowedMethodsSchema,
      z
        .any()
        .meta({
          description:
            'An HTTP method that you allow the origin to execute. Valid values are <code>GET</code>, <code>PUT</code>, <code>HEAD</code>, <code>POST</code>, and <code>DELETE</code>.',
        }),
    ),
    AllowedOrigins: z.intersection(
      AllowedOriginsSchema,
      z
        .any()
        .meta({
          description:
            'One or more origins you want customers to be able to access the bucket from.',
        }),
    ),
    ExposeHeaders: z
      .intersection(
        ExposeHeadersSchema,
        z
          .any()
          .meta({
            description:
              'One or more headers in the response that you want customers to be able to access from their applications (for example, from a JavaScript <code>XMLHttpRequest</code> object).',
          }),
      )
      .exactOptional(),
    MaxAgeSeconds: z
      .intersection(
        MaxAgeSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The time in seconds that your browser is to cache the preflight response for the specified resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a cross-origin access rule for an Amazon S3 bucket.' })

export type CORSRule = z.infer<typeof CORSRuleSchema>

export const CORSRulesSchema = z.array(CORSRuleSchema)

export type CORSRules = z.infer<typeof CORSRulesSchema>

export const GetBucketCorsOutputSchema = z
  .object({
    CORSRules: z
      .intersection(
        CORSRulesSchema,
        z
          .any()
          .meta({
            description:
              'A set of origins and methods (cross-origin access that you want to allow). You can add up to 100 rules to the configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type GetBucketCorsOutput = z.infer<typeof GetBucketCorsOutputSchema>

export const ServerSideEncryptionSchema = z.enum(['AES256', 'aws:kms', 'aws:kms:dsse'])

export type ServerSideEncryption = z.infer<typeof ServerSideEncryptionSchema>

export const SSEKMSKeyIdSchema = z.string()

export type SSEKMSKeyId = z.infer<typeof SSEKMSKeyIdSchema>

export const ServerSideEncryptionByDefaultSchema = z
  .object({
    SSEAlgorithm: z.intersection(
      ServerSideEncryptionSchema,
      z
        .any()
        .meta({
          description: 'Server-side encryption algorithm to use for the default encryption.',
        }),
    ),
    KMSMasterKeyID: z
      .intersection(
        SSEKMSKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>Amazon Web Services Key Management Service (KMS) customer Amazon Web Services KMS key ID to use for the default encryption. This parameter is allowed if and only if <code>SSEAlgorithm</code> is set to <code>aws:kms</code>.</p> <p>You can specify the key ID or the Amazon Resource Name (ARN) of the KMS key. If you use a key ID, you can run into a LogDestination undeliverable error when creating a VPC flow log. </p> <p>If you are using encryption with cross-account or Amazon Web Services service operations you must use a fully qualified KMS key ARN. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/bucket-encryption.html#bucket-encryption-update-bucket-policy">Using encryption for cross-account operations</a>. </p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul> <important> <p>Amazon S3 only supports symmetric encryption KMS keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Asymmetric keys in Amazon Web Services KMS</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the default server-side encryption to apply to new objects in the bucket. If a PUT Object request doesn\'t specify any server-side encryption, this default encryption will be applied. If you don\'t specify a customer managed key at configuration, Amazon S3 automatically creates an Amazon Web Services KMS key in your Amazon Web Services account the first time that you add an object encrypted with SSE-KMS to a bucket. By default, Amazon S3 uses this KMS key for SSE-KMS. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTencryption.html">PUT Bucket encryption</a> in the <i>Amazon S3 API Reference</i>.',
  })

export type ServerSideEncryptionByDefault = z.infer<typeof ServerSideEncryptionByDefaultSchema>

export const BucketKeyEnabledSchema = z.boolean()

export type BucketKeyEnabled = z.infer<typeof BucketKeyEnabledSchema>

export const ServerSideEncryptionRuleSchema = z
  .object({
    ApplyServerSideEncryptionByDefault: z
      .intersection(
        ServerSideEncryptionByDefaultSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the default server-side encryption to apply to new objects in the bucket. If a PUT Object request doesn't specify any server-side encryption, this default encryption will be applied.",
          }),
      )
      .exactOptional(),
    BucketKeyEnabled: z
      .intersection(
        BucketKeyEnabledSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether Amazon S3 should use an S3 Bucket Key with server-side encryption using KMS (SSE-KMS) for new objects in the bucket. Existing objects are not affected. Setting the <code>BucketKeyEnabled</code> element to <code>true</code> causes Amazon S3 to use an S3 Bucket Key. By default, S3 Bucket Key is not enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/bucket-key.html">Amazon S3 Bucket Keys</a> in the <i>Amazon S3 User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the default server-side encryption configuration.' })

export type ServerSideEncryptionRule = z.infer<typeof ServerSideEncryptionRuleSchema>

export const ServerSideEncryptionRulesSchema = z.array(ServerSideEncryptionRuleSchema)

export type ServerSideEncryptionRules = z.infer<typeof ServerSideEncryptionRulesSchema>

export const ServerSideEncryptionConfigurationSchema = z
  .object({
    Rules: z.intersection(
      ServerSideEncryptionRulesSchema,
      z
        .any()
        .meta({
          description:
            'Container for information about a particular server-side encryption configuration rule.',
        }),
    ),
  })
  .meta({ description: 'Specifies the default server-side-encryption configuration.' })

export type ServerSideEncryptionConfiguration = z.infer<
  typeof ServerSideEncryptionConfigurationSchema
>

export const GetBucketEncryptionOutputSchema = z.object({
  ServerSideEncryptionConfiguration: ServerSideEncryptionConfigurationSchema.exactOptional(),
})

export type GetBucketEncryptionOutput = z.infer<typeof GetBucketEncryptionOutputSchema>

export const IntelligentTieringIdSchema = z.string()

export type IntelligentTieringId = z.infer<typeof IntelligentTieringIdSchema>

export const IntelligentTieringAndOperatorSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              'An object key name prefix that identifies the subset of objects to which the configuration applies.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagSetSchema,
        z
          .any()
          .meta({
            description:
              "All of these tags must exist in the object's tag set in order for the configuration to apply.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A container for specifying S3 Intelligent-Tiering filters. The filters determine the subset of objects to which the rule applies.',
  })

export type IntelligentTieringAndOperator = z.infer<typeof IntelligentTieringAndOperatorSchema>

export const IntelligentTieringFilterSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object key name prefix that identifies the subset of objects to which the rule applies.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
          }),
      )
      .exactOptional(),
    Tag: TagSchema.exactOptional(),
    And: z
      .intersection(
        IntelligentTieringAndOperatorSchema,
        z
          .any()
          .meta({
            description:
              'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates, and an object must match all of the predicates in order for the filter to apply.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The <code>Filter</code> is used to identify objects that the S3 Intelligent-Tiering configuration applies to.',
  })

export type IntelligentTieringFilter = z.infer<typeof IntelligentTieringFilterSchema>

export const IntelligentTieringStatusSchema = z.enum(['Enabled', 'Disabled'])

export type IntelligentTieringStatus = z.infer<typeof IntelligentTieringStatusSchema>

export const IntelligentTieringDaysSchema = z.int()

export type IntelligentTieringDays = z.infer<typeof IntelligentTieringDaysSchema>

export const IntelligentTieringAccessTierSchema = z.enum(['ARCHIVE_ACCESS', 'DEEP_ARCHIVE_ACCESS'])

export type IntelligentTieringAccessTier = z.infer<typeof IntelligentTieringAccessTierSchema>

export const TieringSchema = z
  .object({
    Days: z.intersection(
      IntelligentTieringDaysSchema,
      z
        .any()
        .meta({
          description:
            'The number of consecutive days of no access after which an object will be eligible to be transitioned to the corresponding tier. The minimum number of days specified for Archive Access tier must be at least 90 days and Deep Archive Access tier must be at least 180 days. The maximum can be up to 2 years (730 days).',
        }),
    ),
    AccessTier: z.intersection(
      IntelligentTieringAccessTierSchema,
      z
        .any()
        .meta({
          description:
            'S3 Intelligent-Tiering access tier. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/storage-class-intro.html#sc-dynamic-data-access">Storage class for automatically optimizing frequently and infrequently accessed objects</a> for a list of access tiers in the S3 Intelligent-Tiering storage class.',
        }),
    ),
  })
  .meta({
    description:
      'The S3 Intelligent-Tiering storage class is designed to optimize storage costs by automatically moving data to the most cost-effective storage access tier, without additional operational overhead.',
  })

export type Tiering = z.infer<typeof TieringSchema>

export const TieringListSchema = z.array(TieringSchema)

export type TieringList = z.infer<typeof TieringListSchema>

export const IntelligentTieringConfigurationSchema = z
  .object({
    Id: z.intersection(
      IntelligentTieringIdSchema,
      z
        .any()
        .meta({ description: 'The ID used to identify the S3 Intelligent-Tiering configuration.' }),
    ),
    Filter: z
      .intersection(
        IntelligentTieringFilterSchema,
        z
          .any()
          .meta({
            description:
              "Specifies a bucket filter. The configuration only includes objects that meet the filter's criteria.",
          }),
      )
      .exactOptional(),
    Status: z.intersection(
      IntelligentTieringStatusSchema,
      z.any().meta({ description: 'Specifies the status of the configuration.' }),
    ),
    Tierings: z.intersection(
      TieringListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the S3 Intelligent-Tiering storage class tier of the configuration.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Specifies the S3 Intelligent-Tiering configuration for an Amazon S3 bucket.</p> <p>For information about the S3 Intelligent-Tiering storage class, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/storage-class-intro.html#sc-dynamic-data-access">Storage class for automatically optimizing frequently and infrequently accessed objects</a>.</p>',
  })

export type IntelligentTieringConfiguration = z.infer<typeof IntelligentTieringConfigurationSchema>

export const GetBucketIntelligentTieringConfigurationOutputSchema = z.object({
  IntelligentTieringConfiguration: z
    .intersection(
      IntelligentTieringConfigurationSchema,
      z.any().meta({ description: 'Container for S3 Intelligent-Tiering configuration.' }),
    )
    .exactOptional(),
})

export type GetBucketIntelligentTieringConfigurationOutput = z.infer<
  typeof GetBucketIntelligentTieringConfigurationOutputSchema
>

export const InventoryFormatSchema = z.enum(['CSV', 'ORC', 'Parquet'])

export type InventoryFormat = z.infer<typeof InventoryFormatSchema>

export const SSES3Schema = z
  .object({})
  .meta({ description: 'Specifies the use of SSE-S3 to encrypt delivered inventory reports.' })

export type SSES3 = z.infer<typeof SSES3Schema>

export const SSEKMSSchema = z
  .object({
    KeyId: z.intersection(
      SSEKMSKeyIdSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the ID of the Key Management Service (KMS) symmetric encryption customer managed key to use for encrypting inventory reports.',
        }),
    ),
  })
  .meta({ description: 'Specifies the use of SSE-KMS to encrypt delivered inventory reports.' })

export type SSEKMS = z.infer<typeof SSEKMSSchema>

export const InventoryEncryptionSchema = z
  .object({
    SSES3: z
      .intersection(
        SSES3Schema,
        z
          .any()
          .meta({
            description: 'Specifies the use of SSE-S3 to encrypt delivered inventory reports.',
          }),
      )
      .exactOptional(),
    SSEKMS: z
      .intersection(
        SSEKMSSchema,
        z
          .any()
          .meta({
            description: 'Specifies the use of SSE-KMS to encrypt delivered inventory reports.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the type of server-side encryption used to encrypt the inventory results.',
  })

export type InventoryEncryption = z.infer<typeof InventoryEncryptionSchema>

export const InventoryS3BucketDestinationSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The account ID that owns the destination S3 bucket. If no account ID is provided, the owner is not validated before exporting data. </p> <note> <p> Although this value is optional, we strongly recommend that you set it to help prevent problems if the destination bucket ownership changes. </p> </note>',
          }),
      )
      .exactOptional(),
    Bucket: z.intersection(
      BucketNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the bucket where inventory results will be published.',
        }),
    ),
    Format: z.intersection(
      InventoryFormatSchema,
      z.any().meta({ description: 'Specifies the output format of the inventory results.' }),
    ),
    Prefix: z
      .intersection(
        PrefixSchema,
        z.any().meta({ description: 'The prefix that is prepended to all inventory results.' }),
      )
      .exactOptional(),
    Encryption: z
      .intersection(
        InventoryEncryptionSchema,
        z
          .any()
          .meta({
            description:
              'Contains the type of server-side encryption used to encrypt the inventory results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the bucket name, file format, bucket owner (optional), and prefix (optional) where inventory results are published.',
  })

export type InventoryS3BucketDestination = z.infer<typeof InventoryS3BucketDestinationSchema>

export const InventoryDestinationSchema = z
  .object({
    S3BucketDestination: z.intersection(
      InventoryS3BucketDestinationSchema,
      z
        .any()
        .meta({
          description:
            'Contains the bucket name, file format, bucket owner (optional), and prefix (optional) where inventory results are published.',
        }),
    ),
  })
  .meta({ description: 'Specifies the inventory configuration for an Amazon S3 bucket.' })

export type InventoryDestination = z.infer<typeof InventoryDestinationSchema>

export const IsEnabledSchema = z.boolean()

export type IsEnabled = z.infer<typeof IsEnabledSchema>

export const InventoryFilterSchema = z
  .object({
    Prefix: z.intersection(
      PrefixSchema,
      z
        .any()
        .meta({
          description:
            'The prefix that an object must have to be included in the inventory results.',
        }),
    ),
  })
  .meta({
    description:
      "Specifies an inventory filter. The inventory only includes objects that meet the filter's criteria.",
  })

export type InventoryFilter = z.infer<typeof InventoryFilterSchema>

export const InventoryIdSchema = z.string()

export type InventoryId = z.infer<typeof InventoryIdSchema>

export const InventoryIncludedObjectVersionsSchema = z.enum(['All', 'Current'])

export type InventoryIncludedObjectVersions = z.infer<typeof InventoryIncludedObjectVersionsSchema>

export const InventoryOptionalFieldSchema = z.enum([
  'Size',
  'LastModifiedDate',
  'StorageClass',
  'ETag',
  'IsMultipartUploaded',
  'ReplicationStatus',
  'EncryptionStatus',
  'ObjectLockRetainUntilDate',
  'ObjectLockMode',
  'ObjectLockLegalHoldStatus',
  'IntelligentTieringAccessTier',
  'BucketKeyStatus',
  'ChecksumAlgorithm',
  'ObjectAccessControlList',
  'ObjectOwner',
])

export type InventoryOptionalField = z.infer<typeof InventoryOptionalFieldSchema>

export const InventoryOptionalFieldsSchema = z.array(
  z.intersection(InventoryOptionalFieldSchema, z.any()),
)

export type InventoryOptionalFields = z.infer<typeof InventoryOptionalFieldsSchema>

export const InventoryFrequencySchema = z.enum(['Daily', 'Weekly'])

export type InventoryFrequency = z.infer<typeof InventoryFrequencySchema>

export const InventoryScheduleSchema = z
  .object({
    Frequency: z.intersection(
      InventoryFrequencySchema,
      z.any().meta({ description: 'Specifies how frequently inventory results are produced.' }),
    ),
  })
  .meta({ description: 'Specifies the schedule for generating inventory results.' })

export type InventorySchedule = z.infer<typeof InventoryScheduleSchema>

export const InventoryConfigurationSchema = z
  .object({
    Destination: z.intersection(
      InventoryDestinationSchema,
      z
        .any()
        .meta({
          description: 'Contains information about where to publish the inventory results.',
        }),
    ),
    IsEnabled: z.intersection(
      IsEnabledSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the inventory is enabled or disabled. If set to <code>True</code>, an inventory list is generated. If set to <code>False</code>, no inventory list is generated.',
        }),
    ),
    Filter: z
      .intersection(
        InventoryFilterSchema,
        z
          .any()
          .meta({
            description:
              "Specifies an inventory filter. The inventory only includes objects that meet the filter's criteria.",
          }),
      )
      .exactOptional(),
    Id: z.intersection(
      InventoryIdSchema,
      z.any().meta({ description: 'The ID used to identify the inventory configuration.' }),
    ),
    IncludedObjectVersions: z.intersection(
      InventoryIncludedObjectVersionsSchema,
      z
        .any()
        .meta({
          description:
            'Object versions to include in the inventory list. If set to <code>All</code>, the list includes all the object versions, which adds the version-related fields <code>VersionId</code>, <code>IsLatest</code>, and <code>DeleteMarker</code> to the list. If set to <code>Current</code>, the list does not contain these version-related fields.',
        }),
    ),
    OptionalFields: z
      .intersection(
        InventoryOptionalFieldsSchema,
        z
          .any()
          .meta({
            description: 'Contains the optional fields that are included in the inventory results.',
          }),
      )
      .exactOptional(),
    Schedule: z.intersection(
      InventoryScheduleSchema,
      z.any().meta({ description: 'Specifies the schedule for generating inventory results.' }),
    ),
  })
  .meta({
    description:
      'Specifies the inventory configuration for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketGETInventoryConfig.html">GET Bucket inventory</a> in the <i>Amazon S3 API Reference</i>. ',
  })

export type InventoryConfiguration = z.infer<typeof InventoryConfigurationSchema>

export const GetBucketInventoryConfigurationOutputSchema = z.object({
  InventoryConfiguration: z
    .intersection(
      InventoryConfigurationSchema,
      z.any().meta({ description: 'Specifies the inventory configuration.' }),
    )
    .exactOptional(),
})

export type GetBucketInventoryConfigurationOutput = z.infer<
  typeof GetBucketInventoryConfigurationOutputSchema
>

export const DateSchema = z.iso.datetime({ offset: true })

export type Date = z.infer<typeof DateSchema>

export const DaysSchema = z.int()

export type Days = z.infer<typeof DaysSchema>

export const ExpiredObjectDeleteMarkerSchema = z.boolean()

export type ExpiredObjectDeleteMarker = z.infer<typeof ExpiredObjectDeleteMarkerSchema>

export const LifecycleExpirationSchema = z
  .object({
    Date: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'Indicates at what date the object is to be moved or deleted. The date value must conform to the ISO 8601 format. The time is always midnight UTC.',
          }),
      )
      .exactOptional(),
    Days: z
      .intersection(
        DaysSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the lifetime, in days, of the objects that are subject to the rule. The value must be a non-zero positive integer.',
          }),
      )
      .exactOptional(),
    ExpiredObjectDeleteMarker: z
      .intersection(
        ExpiredObjectDeleteMarkerSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether Amazon S3 will remove a delete marker with no noncurrent versions. If set to true, the delete marker will be expired; if set to false the policy takes no action. This cannot be specified with Days or Date in a Lifecycle Expiration Policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Container for the expiration for the lifecycle of the object.</p> <p>For more information see, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Managing your storage lifecycle</a> in the <i>Amazon S3 User Guide</i>.</p>',
  })

export type LifecycleExpiration = z.infer<typeof LifecycleExpirationSchema>

export const ExpirationStatusSchema = z.enum(['Enabled', 'Disabled'])

export type ExpirationStatus = z.infer<typeof ExpirationStatusSchema>

export const TransitionStorageClassSchema = z.enum([
  'GLACIER',
  'STANDARD_IA',
  'ONEZONE_IA',
  'INTELLIGENT_TIERING',
  'DEEP_ARCHIVE',
  'GLACIER_IR',
])

export type TransitionStorageClass = z.infer<typeof TransitionStorageClassSchema>

export const TransitionSchema = z
  .object({
    Date: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'Indicates when objects are transitioned to the specified storage class. The date value must be in ISO 8601 format. The time is always midnight UTC.',
          }),
      )
      .exactOptional(),
    Days: z
      .intersection(
        DaysSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the number of days after creation when objects are transitioned to the specified storage class. The value must be a positive integer.',
          }),
      )
      .exactOptional(),
    StorageClass: z
      .intersection(
        TransitionStorageClassSchema,
        z
          .any()
          .meta({ description: 'The storage class to which you want the object to transition.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies when an object transitions to a specified storage class. For more information about Amazon S3 lifecycle configuration rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/lifecycle-transition-general-considerations.html">Transitioning Objects Using Amazon S3 Lifecycle</a> in the <i>Amazon S3 User Guide</i>.',
  })

export type Transition = z.infer<typeof TransitionSchema>

export const VersionCountSchema = z.int()

export type VersionCount = z.infer<typeof VersionCountSchema>

export const NoncurrentVersionTransitionSchema = z
  .object({
    NoncurrentDays: z
      .intersection(
        DaysSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. For information about the noncurrent days calculations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations">How Amazon S3 Calculates How Long an Object Has Been Noncurrent</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    StorageClass: z
      .intersection(
        TransitionStorageClassSchema,
        z.any().meta({ description: 'The class of storage used to store the object.' }),
      )
      .exactOptional(),
    NewerNoncurrentVersions: z
      .intersection(
        VersionCountSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how many noncurrent versions Amazon S3 will retain. If there are this many more recent noncurrent versions, Amazon S3 will take the associated action. For more information about noncurrent versions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html">Lifecycle configuration elements</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Container for the transition rule that describes when noncurrent objects transition to the <code>STANDARD_IA</code>, <code>ONEZONE_IA</code>, <code>INTELLIGENT_TIERING</code>, <code>GLACIER_IR</code>, <code>GLACIER</code>, or <code>DEEP_ARCHIVE</code> storage class. If your bucket is versioning-enabled (or versioning is suspended), you can set this action to request that Amazon S3 transition noncurrent object versions to the <code>STANDARD_IA</code>, <code>ONEZONE_IA</code>, <code>INTELLIGENT_TIERING</code>, <code>GLACIER_IR</code>, <code>GLACIER</code>, or <code>DEEP_ARCHIVE</code> storage class at a specific period in the object's lifetime.",
  })

export type NoncurrentVersionTransition = z.infer<typeof NoncurrentVersionTransitionSchema>

export const NoncurrentVersionExpirationSchema = z
  .object({
    NoncurrentDays: z
      .intersection(
        DaysSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. The value must be a non-zero positive integer. For information about the noncurrent days calculations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations">How Amazon S3 Calculates When an Object Became Noncurrent</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    NewerNoncurrentVersions: z
      .intersection(
        VersionCountSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how many noncurrent versions Amazon S3 will retain. If there are this many more recent noncurrent versions, Amazon S3 will take the associated action. For more information about noncurrent versions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html">Lifecycle configuration elements</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies when noncurrent object versions expire. Upon expiration, Amazon S3 permanently deletes the noncurrent object versions. You set this lifecycle configuration action on a bucket that has versioning enabled (or suspended) to request that Amazon S3 delete noncurrent object versions at a specific period in the object's lifetime.",
  })

export type NoncurrentVersionExpiration = z.infer<typeof NoncurrentVersionExpirationSchema>

export const DaysAfterInitiationSchema = z.int()

export type DaysAfterInitiation = z.infer<typeof DaysAfterInitiationSchema>

export const AbortIncompleteMultipartUploadSchema = z
  .object({
    DaysAfterInitiation: z
      .intersection(
        DaysAfterInitiationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of days after which Amazon S3 aborts an incomplete multipart upload.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the days since the initiation of an incomplete multipart upload that Amazon S3 will wait before permanently removing all parts of the upload. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/mpuoverview.html#mpu-abort-incomplete-mpu-lifecycle-config"> Aborting Incomplete Multipart Uploads Using a Bucket Lifecycle Configuration</a> in the <i>Amazon S3 User Guide</i>.',
  })

export type AbortIncompleteMultipartUpload = z.infer<typeof AbortIncompleteMultipartUploadSchema>

export const RuleSchema = z
  .object({
    Expiration: z
      .intersection(
        LifecycleExpirationSchema,
        z.any().meta({ description: 'Specifies the expiration for the lifecycle of the object.' }),
      )
      .exactOptional(),
    ID: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({
            description:
              "Unique identifier for the rule. The value can't be longer than 255 characters.",
          }),
      )
      .exactOptional(),
    Prefix: z.intersection(
      PrefixSchema,
      z
        .any()
        .meta({
          description:
            '<p>Object key prefix that identifies one or more objects to which this rule applies.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
        }),
    ),
    Status: z.intersection(
      ExpirationStatusSchema,
      z
        .any()
        .meta({
          description:
            'If <code>Enabled</code>, the rule is currently being applied. If <code>Disabled</code>, the rule is not currently being applied.',
        }),
    ),
    Transition: z
      .intersection(
        TransitionSchema,
        z
          .any()
          .meta({
            description:
              'Specifies when an object transitions to a specified storage class. For more information about Amazon S3 lifecycle configuration rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/lifecycle-transition-general-considerations.html">Transitioning Objects Using Amazon S3 Lifecycle</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    NoncurrentVersionTransition: NoncurrentVersionTransitionSchema.exactOptional(),
    NoncurrentVersionExpiration: NoncurrentVersionExpirationSchema.exactOptional(),
    AbortIncompleteMultipartUpload: AbortIncompleteMultipartUploadSchema.exactOptional(),
  })
  .meta({
    description:
      'Specifies lifecycle rules for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTlifecycle.html">Put Bucket Lifecycle Configuration</a> in the <i>Amazon S3 API Reference</i>. For examples, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketLifecycleConfiguration.html#API_PutBucketLifecycleConfiguration_Examples">Put Bucket Lifecycle Configuration Examples</a>.',
  })

export type Rule = z.infer<typeof RuleSchema>

export const RulesSchema = z.array(RuleSchema)

export type Rules = z.infer<typeof RulesSchema>

export const GetBucketLifecycleOutputSchema = z
  .object({
    Rules: z
      .intersection(RulesSchema, z.any().meta({ description: 'Container for a lifecycle rule.' }))
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Rules: [{ Expiration: { Days: 1 }, ID: 'delete logs', Prefix: '123/', Status: 'Enabled' }],
      },
    ],
  })

export type GetBucketLifecycleOutput = z.infer<typeof GetBucketLifecycleOutputSchema>

export const ObjectSizeGreaterThanBytesSchema = z.int()

export type ObjectSizeGreaterThanBytes = z.infer<typeof ObjectSizeGreaterThanBytesSchema>

export const ObjectSizeLessThanBytesSchema = z.int()

export type ObjectSizeLessThanBytes = z.infer<typeof ObjectSizeLessThanBytesSchema>

export const LifecycleRuleAndOperatorSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description: 'Prefix identifying one or more objects to which the rule applies.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagSetSchema,
        z
          .any()
          .meta({
            description:
              "All of these tags must exist in the object's tag set in order for the rule to apply.",
          }),
      )
      .exactOptional(),
    ObjectSizeGreaterThan: z
      .intersection(
        ObjectSizeGreaterThanBytesSchema,
        z.any().meta({ description: 'Minimum object size to which the rule applies.' }),
      )
      .exactOptional(),
    ObjectSizeLessThan: z
      .intersection(
        ObjectSizeLessThanBytesSchema,
        z.any().meta({ description: 'Maximum object size to which the rule applies.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This is used in a Lifecycle Rule Filter to apply a logical AND to two or more predicates. The Lifecycle Rule will apply to any object matching all of the predicates configured inside the And operator.',
  })

export type LifecycleRuleAndOperator = z.infer<typeof LifecycleRuleAndOperatorSchema>

export const LifecycleRuleFilterSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              '<p>Prefix identifying one or more objects to which the rule applies.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
          }),
      )
      .exactOptional(),
    Tag: z
      .intersection(
        TagSchema,
        z
          .any()
          .meta({
            description:
              "This tag must exist in the object's tag set in order for the rule to apply.",
          }),
      )
      .exactOptional(),
    ObjectSizeGreaterThan: z
      .intersection(
        ObjectSizeGreaterThanBytesSchema,
        z.any().meta({ description: 'Minimum object size to which the rule applies.' }),
      )
      .exactOptional(),
    ObjectSizeLessThan: z
      .intersection(
        ObjectSizeLessThanBytesSchema,
        z.any().meta({ description: 'Maximum object size to which the rule applies.' }),
      )
      .exactOptional(),
    And: LifecycleRuleAndOperatorSchema.exactOptional(),
  })
  .meta({
    description:
      'The <code>Filter</code> is used to identify objects that a Lifecycle Rule applies to. A <code>Filter</code> must have exactly one of <code>Prefix</code>, <code>Tag</code>, or <code>And</code> specified.',
  })

export type LifecycleRuleFilter = z.infer<typeof LifecycleRuleFilterSchema>

export const TransitionListSchema = z.array(TransitionSchema)

export type TransitionList = z.infer<typeof TransitionListSchema>

export const NoncurrentVersionTransitionListSchema = z.array(NoncurrentVersionTransitionSchema)

export type NoncurrentVersionTransitionList = z.infer<typeof NoncurrentVersionTransitionListSchema>

export const LifecycleRuleSchema = z
  .object({
    Expiration: z
      .intersection(
        LifecycleExpirationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the expiration for the lifecycle of the object in the form of date, days and, whether the object has a delete marker.',
          }),
      )
      .exactOptional(),
    ID: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({
            description:
              'Unique identifier for the rule. The value cannot be longer than 255 characters.',
          }),
      )
      .exactOptional(),
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              '<p>Prefix identifying one or more objects to which the rule applies. This is no longer used; use <code>Filter</code> instead.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Filter: z
      .intersection(
        LifecycleRuleFilterSchema,
        z
          .any()
          .meta({
            description:
              'The <code>Filter</code> is used to identify objects that a Lifecycle Rule applies to. A <code>Filter</code> must have exactly one of <code>Prefix</code>, <code>Tag</code>, or <code>And</code> specified. <code>Filter</code> is required if the <code>LifecycleRule</code> does not contain a <code>Prefix</code> element.',
          }),
      )
      .exactOptional(),
    Status: z.intersection(
      ExpirationStatusSchema,
      z
        .any()
        .meta({
          description:
            "If 'Enabled', the rule is currently being applied. If 'Disabled', the rule is not currently being applied.",
        }),
    ),
    Transitions: z
      .intersection(
        TransitionListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies when an Amazon S3 object transitions to a specified storage class.',
          }),
      )
      .exactOptional(),
    NoncurrentVersionTransitions: z
      .intersection(
        NoncurrentVersionTransitionListSchema,
        z
          .any()
          .meta({
            description:
              " Specifies the transition rule for the lifecycle rule that describes when noncurrent objects transition to a specific storage class. If your bucket is versioning-enabled (or versioning is suspended), you can set this action to request that Amazon S3 transition noncurrent object versions to a specific storage class at a set period in the object's lifetime. ",
          }),
      )
      .exactOptional(),
    NoncurrentVersionExpiration: NoncurrentVersionExpirationSchema.exactOptional(),
    AbortIncompleteMultipartUpload: AbortIncompleteMultipartUploadSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>A lifecycle rule for individual objects in an Amazon S3 bucket.</p> <p>For more information see, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Managing your storage lifecycle</a> in the <i>Amazon S3 User Guide</i>.</p>',
  })

export type LifecycleRule = z.infer<typeof LifecycleRuleSchema>

export const LifecycleRulesSchema = z.array(LifecycleRuleSchema)

export type LifecycleRules = z.infer<typeof LifecycleRulesSchema>

export const GetBucketLifecycleConfigurationOutputSchema = z
  .object({
    Rules: z
      .intersection(
        LifecycleRulesSchema,
        z.any().meta({ description: 'Container for a lifecycle rule.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type GetBucketLifecycleConfigurationOutput = z.infer<
  typeof GetBucketLifecycleConfigurationOutputSchema
>

export const GetBucketLocationOutputSchema = z
  .object({
    LocationConstraint: z
      .intersection(
        BucketLocationConstraintSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Region where the bucket resides. For a list of all the Amazon S3 supported location constraints by Region, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#s3_region">Regions and Endpoints</a>. Buckets in Region <code>us-east-1</code> have a LocationConstraint of <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ LocationConstraint: 'us-west-2' }] })

export type GetBucketLocationOutput = z.infer<typeof GetBucketLocationOutputSchema>

export const TargetBucketSchema = z.string()

export type TargetBucket = z.infer<typeof TargetBucketSchema>

export const BucketLogsPermissionSchema = z.enum(['FULL_CONTROL', 'READ', 'WRITE'])

export type BucketLogsPermission = z.infer<typeof BucketLogsPermissionSchema>

export const TargetGrantSchema = z
  .object({
    Grantee: z
      .intersection(
        GranteeSchema,
        z.any().meta({ description: 'Container for the person being granted permissions.' }),
      )
      .exactOptional(),
    Permission: z
      .intersection(
        BucketLogsPermissionSchema,
        z
          .any()
          .meta({ description: 'Logging permissions assigned to the grantee for the bucket.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Container for granting information.</p> <p>Buckets that use the bucket owner enforced setting for Object Ownership don\'t support target grants. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-server-access-logging.html#grant-log-delivery-permissions-general">Permissions server access log delivery</a> in the <i>Amazon S3 User Guide</i>.</p>',
  })

export type TargetGrant = z.infer<typeof TargetGrantSchema>

export const TargetGrantsSchema = z.array(z.intersection(TargetGrantSchema, z.any()))

export type TargetGrants = z.infer<typeof TargetGrantsSchema>

export const TargetPrefixSchema = z.string()

export type TargetPrefix = z.infer<typeof TargetPrefixSchema>

export const LoggingEnabledSchema = z
  .object({
    TargetBucket: z.intersection(
      TargetBucketSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the bucket where you want Amazon S3 to store server access logs. You can have your logs delivered to any bucket that you own, including the same bucket that is being logged. You can also configure multiple buckets to deliver their logs to the same target bucket. In this case, you should choose a different <code>TargetPrefix</code> for each source bucket so that the delivered log files can be distinguished by key.',
        }),
    ),
    TargetGrants: z
      .intersection(
        TargetGrantsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Container for granting information.</p> <p>Buckets that use the bucket owner enforced setting for Object Ownership don\'t support target grants. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-server-access-logging.html#grant-log-delivery-permissions-general">Permissions for server access log delivery</a> in the <i>Amazon S3 User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    TargetPrefix: z.intersection(
      TargetPrefixSchema,
      z
        .any()
        .meta({
          description:
            'A prefix for all log object keys. If you store log files from multiple Amazon S3 buckets in a single bucket, you can use a prefix to distinguish which log files came from which bucket.',
        }),
    ),
  })
  .meta({
    description:
      'Describes where logs are stored and the prefix that Amazon S3 assigns to all log object keys for a bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTlogging.html">PUT Bucket logging</a> in the <i>Amazon S3 API Reference</i>.',
  })

export type LoggingEnabled = z.infer<typeof LoggingEnabledSchema>

export const GetBucketLoggingOutputSchema = z.object({
  LoggingEnabled: LoggingEnabledSchema.exactOptional(),
})

export type GetBucketLoggingOutput = z.infer<typeof GetBucketLoggingOutputSchema>

export const MetricsIdSchema = z.string()

export type MetricsId = z.infer<typeof MetricsIdSchema>

export const AccessPointArnSchema = z.string()

export type AccessPointArn = z.infer<typeof AccessPointArnSchema>

export const MetricsAndOperatorSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z.any().meta({ description: 'The prefix used when evaluating an AND predicate.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagSetSchema,
        z.any().meta({ description: 'The list of tags used when evaluating an AND predicate.' }),
      )
      .exactOptional(),
    AccessPointArn: z
      .intersection(
        AccessPointArnSchema,
        z
          .any()
          .meta({
            description: 'The access point ARN used when evaluating an <code>AND</code> predicate.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates, and an object must match all of the predicates in order for the filter to apply.',
  })

export type MetricsAndOperator = z.infer<typeof MetricsAndOperatorSchema>

export const MetricsFilterSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z.any().meta({ description: 'The prefix used when evaluating a metrics filter.' }),
      )
      .exactOptional(),
    Tag: z
      .intersection(
        TagSchema,
        z.any().meta({ description: 'The tag used when evaluating a metrics filter.' }),
      )
      .exactOptional(),
    AccessPointArn: z
      .intersection(
        AccessPointArnSchema,
        z
          .any()
          .meta({ description: 'The access point ARN used when evaluating a metrics filter.' }),
      )
      .exactOptional(),
    And: z
      .intersection(
        MetricsAndOperatorSchema,
        z
          .any()
          .meta({
            description:
              'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates, and an object must match all of the predicates in order for the filter to apply.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a metrics configuration filter. The metrics configuration only includes objects that meet the filter\'s criteria. A filter must be a prefix, an object tag, an access point ARN, or a conjunction (MetricsAndOperator). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketMetricsConfiguration.html">PutBucketMetricsConfiguration</a>.',
  })

export type MetricsFilter = z.infer<typeof MetricsFilterSchema>

export const MetricsConfigurationSchema = z
  .object({
    Id: z.intersection(
      MetricsIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID used to identify the metrics configuration. The ID has a 64 character limit and can only contain letters, numbers, periods, dashes, and underscores.',
        }),
    ),
    Filter: z
      .intersection(
        MetricsFilterSchema,
        z
          .any()
          .meta({
            description:
              "Specifies a metrics configuration filter. The metrics configuration will only include objects that meet the filter's criteria. A filter must be a prefix, an object tag, an access point ARN, or a conjunction (MetricsAndOperator).",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a metrics configuration for the CloudWatch request metrics (specified by the metrics configuration ID) from an Amazon S3 bucket. If you\'re updating an existing metrics configuration, note that this is a full replacement of the existing metrics configuration. If you don\'t include the elements you want to keep, they are erased. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTMetricConfiguration.html">PutBucketMetricsConfiguration</a>.',
  })

export type MetricsConfiguration = z.infer<typeof MetricsConfigurationSchema>

export const GetBucketMetricsConfigurationOutputSchema = z.object({
  MetricsConfiguration: z
    .intersection(
      MetricsConfigurationSchema,
      z.any().meta({ description: 'Specifies the metrics configuration.' }),
    )
    .exactOptional(),
})

export type GetBucketMetricsConfigurationOutput = z.infer<
  typeof GetBucketMetricsConfigurationOutputSchema
>

export const NotificationIdSchema = z
  .string()
  .meta({
    description:
      "An optional unique identifier for configurations in a notification configuration. If you don't provide one, Amazon S3 will assign an ID.",
  })

export type NotificationId = z.infer<typeof NotificationIdSchema>

export const EventSchema = z
  .enum([
    's3:ReducedRedundancyLostObject',
    's3:ObjectCreated:*',
    's3:ObjectCreated:Put',
    's3:ObjectCreated:Post',
    's3:ObjectCreated:Copy',
    's3:ObjectCreated:CompleteMultipartUpload',
    's3:ObjectRemoved:*',
    's3:ObjectRemoved:Delete',
    's3:ObjectRemoved:DeleteMarkerCreated',
    's3:ObjectRestore:*',
    's3:ObjectRestore:Post',
    's3:ObjectRestore:Completed',
    's3:Replication:*',
    's3:Replication:OperationFailedReplication',
    's3:Replication:OperationNotTracked',
    's3:Replication:OperationMissedThreshold',
    's3:Replication:OperationReplicatedAfterThreshold',
    's3:ObjectRestore:Delete',
    's3:LifecycleTransition',
    's3:IntelligentTiering',
    's3:ObjectAcl:Put',
    's3:LifecycleExpiration:*',
    's3:LifecycleExpiration:Delete',
    's3:LifecycleExpiration:DeleteMarkerCreated',
    's3:ObjectTagging:*',
    's3:ObjectTagging:Put',
    's3:ObjectTagging:Delete',
  ])
  .meta({ description: 'The bucket event for which to send notifications.' })

export type Event = z.infer<typeof EventSchema>

export const EventListSchema = z.array(EventSchema)

export type EventList = z.infer<typeof EventListSchema>

export const TopicArnSchema = z.string()

export type TopicArn = z.infer<typeof TopicArnSchema>

export const TopicConfigurationDeprecatedSchema = z
  .object({
    Id: NotificationIdSchema.exactOptional(),
    Events: z
      .intersection(
        EventListSchema,
        z.any().meta({ description: 'A collection of events related to objects' }),
      )
      .exactOptional(),
    Event: z
      .intersection(
        EventSchema,
        z
          .any()
          .meta({ description: 'Bucket event for which to send notifications.', deprecated: true }),
      )
      .exactOptional(),
    Topic: z
      .intersection(
        TopicArnSchema,
        z
          .any()
          .meta({
            description:
              'Amazon SNS topic to which Amazon S3 will publish a message to report the specified events for the bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A container for specifying the configuration for publication of messages to an Amazon Simple Notification Service (Amazon SNS) topic when Amazon S3 detects specified events. This data type is deprecated. Use <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_TopicConfiguration.html">TopicConfiguration</a> instead.',
  })

export type TopicConfigurationDeprecated = z.infer<typeof TopicConfigurationDeprecatedSchema>

export const QueueArnSchema = z.string()

export type QueueArn = z.infer<typeof QueueArnSchema>

export const QueueConfigurationDeprecatedSchema = z
  .object({
    Id: NotificationIdSchema.exactOptional(),
    Event: z.intersection(EventSchema, z.any().meta({ deprecated: true })).exactOptional(),
    Events: z
      .intersection(
        EventListSchema,
        z
          .any()
          .meta({ description: 'A collection of bucket events for which to send notifications.' }),
      )
      .exactOptional(),
    Queue: z
      .intersection(
        QueueArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon SQS queue to which Amazon S3 publishes a message when it detects events of the specified type. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This data type is deprecated. Use <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_QueueConfiguration.html">QueueConfiguration</a> for the same purposes. This data type specifies the configuration for publishing messages to an Amazon Simple Queue Service (Amazon SQS) queue when Amazon S3 detects specified events. ',
  })

export type QueueConfigurationDeprecated = z.infer<typeof QueueConfigurationDeprecatedSchema>

export const CloudFunctionSchema = z.string()

export type CloudFunction = z.infer<typeof CloudFunctionSchema>

export const CloudFunctionInvocationRoleSchema = z.string()

export type CloudFunctionInvocationRole = z.infer<typeof CloudFunctionInvocationRoleSchema>

export const CloudFunctionConfigurationSchema = z
  .object({
    Id: NotificationIdSchema.exactOptional(),
    Event: z.intersection(EventSchema, z.any().meta({ deprecated: true })).exactOptional(),
    Events: z
      .intersection(
        EventListSchema,
        z.any().meta({ description: 'Bucket events for which to send notifications.' }),
      )
      .exactOptional(),
    CloudFunction: z
      .intersection(
        CloudFunctionSchema,
        z
          .any()
          .meta({
            description:
              'Lambda cloud function ARN that Amazon S3 can invoke when it detects events of the specified type.',
          }),
      )
      .exactOptional(),
    InvocationRole: z
      .intersection(
        CloudFunctionInvocationRoleSchema,
        z.any().meta({ description: 'The role supporting the invocation of the Lambda function' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Container for specifying the Lambda notification configuration.' })

export type CloudFunctionConfiguration = z.infer<typeof CloudFunctionConfigurationSchema>

export const NotificationConfigurationDeprecatedSchema = z
  .object({
    TopicConfiguration: z
      .intersection(
        TopicConfigurationDeprecatedSchema,
        z
          .any()
          .meta({
            description:
              'This data type is deprecated. A container for specifying the configuration for publication of messages to an Amazon Simple Notification Service (Amazon SNS) topic when Amazon S3 detects specified events. ',
          }),
      )
      .exactOptional(),
    QueueConfiguration: z
      .intersection(
        QueueConfigurationDeprecatedSchema,
        z
          .any()
          .meta({
            description:
              'This data type is deprecated. This data type specifies the configuration for publishing messages to an Amazon Simple Queue Service (Amazon SQS) queue when Amazon S3 detects specified events. ',
          }),
      )
      .exactOptional(),
    CloudFunctionConfiguration: z
      .intersection(
        CloudFunctionConfigurationSchema,
        z
          .any()
          .meta({ description: 'Container for specifying the Lambda notification configuration.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type NotificationConfigurationDeprecated = z.infer<
  typeof NotificationConfigurationDeprecatedSchema
>

export const FilterRuleNameSchema = z.enum(['prefix', 'suffix'])

export type FilterRuleName = z.infer<typeof FilterRuleNameSchema>

export const FilterRuleValueSchema = z.string()

export type FilterRuleValue = z.infer<typeof FilterRuleValueSchema>

export const FilterRuleSchema = z
  .object({
    Name: z
      .intersection(
        FilterRuleNameSchema,
        z
          .any()
          .meta({
            description:
              'The object key name prefix or suffix identifying one or more objects to which the filtering rule applies. The maximum length is 1,024 characters. Overlapping prefixes and suffixes are not supported. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html">Configuring Event Notifications</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        FilterRuleValueSchema,
        z
          .any()
          .meta({ description: 'The value that the filter searches for in object key names.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the Amazon S3 object key name to filter on and whether to filter on the suffix or prefix of the key name.',
  })

export type FilterRule = z.infer<typeof FilterRuleSchema>

export const FilterRuleListSchema = z
  .array(FilterRuleSchema)
  .meta({
    description:
      'A list of containers for the key-value pair that defines the criteria for the filter rule.',
  })

export type FilterRuleList = z.infer<typeof FilterRuleListSchema>

export const S3KeyFilterSchema = z
  .object({ FilterRules: z.intersection(FilterRuleListSchema, z.any()).exactOptional() })
  .meta({ description: 'A container for object key name prefix and suffix filtering rules.' })

export type S3KeyFilter = z.infer<typeof S3KeyFilterSchema>

export const NotificationConfigurationFilterSchema = z
  .object({ Key: z.intersection(S3KeyFilterSchema, z.any()).exactOptional() })
  .meta({
    description:
      'Specifies object key name filtering rules. For information about key name filtering, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-filtering.html">Configuring event notifications using object key name filtering</a> in the <i>Amazon S3 User Guide</i>.',
  })

export type NotificationConfigurationFilter = z.infer<typeof NotificationConfigurationFilterSchema>

export const TopicConfigurationSchema = z
  .object({
    Id: NotificationIdSchema.exactOptional(),
    TopicArn: z.intersection(
      TopicArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SNS topic to which Amazon S3 publishes a message when it detects events of the specified type.',
        }),
    ),
    Events: z.intersection(
      EventListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 bucket event about which to send notifications. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html">Supported Event Types</a> in the <i>Amazon S3 User Guide</i>.',
        }),
    ),
    Filter: NotificationConfigurationFilterSchema.exactOptional(),
  })
  .meta({
    description:
      'A container for specifying the configuration for publication of messages to an Amazon Simple Notification Service (Amazon SNS) topic when Amazon S3 detects specified events.',
  })

export type TopicConfiguration = z.infer<typeof TopicConfigurationSchema>

export const TopicConfigurationListSchema = z.array(TopicConfigurationSchema)

export type TopicConfigurationList = z.infer<typeof TopicConfigurationListSchema>

export const QueueConfigurationSchema = z
  .object({
    Id: NotificationIdSchema.exactOptional(),
    QueueArn: z.intersection(
      QueueArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SQS queue to which Amazon S3 publishes a message when it detects events of the specified type.',
        }),
    ),
    Events: z.intersection(
      EventListSchema,
      z
        .any()
        .meta({ description: 'A collection of bucket events for which to send notifications' }),
    ),
    Filter: NotificationConfigurationFilterSchema.exactOptional(),
  })
  .meta({
    description:
      'Specifies the configuration for publishing messages to an Amazon Simple Queue Service (Amazon SQS) queue when Amazon S3 detects specified events.',
  })

export type QueueConfiguration = z.infer<typeof QueueConfigurationSchema>

export const QueueConfigurationListSchema = z.array(QueueConfigurationSchema)

export type QueueConfigurationList = z.infer<typeof QueueConfigurationListSchema>

export const LambdaFunctionArnSchema = z.string()

export type LambdaFunctionArn = z.infer<typeof LambdaFunctionArnSchema>

export const LambdaFunctionConfigurationSchema = z
  .object({
    Id: NotificationIdSchema.exactOptional(),
    LambdaFunctionArn: z.intersection(
      LambdaFunctionArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Lambda function that Amazon S3 invokes when the specified event type occurs.',
        }),
    ),
    Events: z.intersection(
      EventListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 bucket event for which to invoke the Lambda function. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html">Supported Event Types</a> in the <i>Amazon S3 User Guide</i>.',
        }),
    ),
    Filter: NotificationConfigurationFilterSchema.exactOptional(),
  })
  .meta({ description: 'A container for specifying the configuration for Lambda notifications.' })

export type LambdaFunctionConfiguration = z.infer<typeof LambdaFunctionConfigurationSchema>

export const LambdaFunctionConfigurationListSchema = z.array(LambdaFunctionConfigurationSchema)

export type LambdaFunctionConfigurationList = z.infer<typeof LambdaFunctionConfigurationListSchema>

export const EventBridgeConfigurationSchema = z
  .object({})
  .meta({ description: 'A container for specifying the configuration for Amazon EventBridge.' })

export type EventBridgeConfiguration = z.infer<typeof EventBridgeConfigurationSchema>

export const NotificationConfigurationSchema = z
  .object({
    TopicConfigurations: z
      .intersection(
        TopicConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'The topic to which notifications are sent and the events for which notifications are generated.',
          }),
      )
      .exactOptional(),
    QueueConfigurations: z
      .intersection(
        QueueConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Simple Queue Service queues to publish messages to and the events for which to publish messages.',
          }),
      )
      .exactOptional(),
    LambdaFunctionConfigurations: z
      .intersection(
        LambdaFunctionConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'Describes the Lambda functions to invoke and the events for which to invoke them.',
          }),
      )
      .exactOptional(),
    EventBridgeConfiguration: z
      .intersection(
        EventBridgeConfigurationSchema,
        z.any().meta({ description: 'Enables delivery of events to Amazon EventBridge.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A container for specifying the notification configuration of the bucket. If this element is empty, notifications are turned off for the bucket.',
  })

export type NotificationConfiguration = z.infer<typeof NotificationConfigurationSchema>

export const ObjectOwnershipSchema = z
  .enum(['BucketOwnerPreferred', 'ObjectWriter', 'BucketOwnerEnforced'])
  .meta({
    description:
      "<p>The container element for object ownership for a bucket's ownership controls.</p> <p>BucketOwnerPreferred - Objects uploaded to the bucket change ownership to the bucket owner if the objects are uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>ObjectWriter - The uploading account will own the object if the object is uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>BucketOwnerEnforced - Access control lists (ACLs) are disabled and no longer affect permissions. The bucket owner automatically owns and has full control over every object in the bucket. The bucket only accepts PUT requests that don't specify an ACL or bucket owner full control ACLs, such as the <code>bucket-owner-full-control</code> canned ACL or an equivalent form of this ACL expressed in the XML format.</p>",
  })

export type ObjectOwnership = z.infer<typeof ObjectOwnershipSchema>

export const OwnershipControlsRuleSchema = z
  .object({ ObjectOwnership: ObjectOwnershipSchema })
  .meta({ description: 'The container element for an ownership control rule.' })

export type OwnershipControlsRule = z.infer<typeof OwnershipControlsRuleSchema>

export const OwnershipControlsRulesSchema = z.array(OwnershipControlsRuleSchema)

export type OwnershipControlsRules = z.infer<typeof OwnershipControlsRulesSchema>

export const OwnershipControlsSchema = z
  .object({
    Rules: z.intersection(
      OwnershipControlsRulesSchema,
      z.any().meta({ description: 'The container element for an ownership control rule.' }),
    ),
  })
  .meta({ description: "The container element for a bucket's ownership controls." })

export type OwnershipControls = z.infer<typeof OwnershipControlsSchema>

export const GetBucketOwnershipControlsOutputSchema = z.object({
  OwnershipControls: z
    .intersection(
      OwnershipControlsSchema,
      z
        .any()
        .meta({
          description:
            'The <code>OwnershipControls</code> (BucketOwnerEnforced, BucketOwnerPreferred, or ObjectWriter) currently in effect for this Amazon S3 bucket.',
        }),
    )
    .exactOptional(),
})

export type GetBucketOwnershipControlsOutput = z.infer<
  typeof GetBucketOwnershipControlsOutputSchema
>

export const PolicySchema = z.string()

export type Policy = z.infer<typeof PolicySchema>

export const GetBucketPolicyOutputSchema = z
  .object({
    Policy: z
      .intersection(
        PolicySchema,
        z.any().meta({ description: 'The bucket policy as a JSON document.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Policy:
          '{"Version":"2008-10-17","Id":"LogPolicy","Statement":[{"Sid":"Enables the log delivery group to publish logs to your bucket ","Effect":"Allow","Principal":{"AWS":"111122223333"},"Action":["s3:GetBucketAcl","s3:GetObjectAcl","s3:PutObject"],"Resource":["arn:aws:s3:::policytest1/*","arn:aws:s3:::policytest1"]}]}',
      },
    ],
  })

export type GetBucketPolicyOutput = z.infer<typeof GetBucketPolicyOutputSchema>

export const IsPublicSchema = z.boolean()

export type IsPublic = z.infer<typeof IsPublicSchema>

export const PolicyStatusSchema = z
  .object({
    IsPublic: z
      .intersection(
        IsPublicSchema,
        z
          .any()
          .meta({
            description:
              'The policy status for this bucket. <code>TRUE</code> indicates that this bucket is public. <code>FALSE</code> indicates that the bucket is not public.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "The container element for a bucket's policy status." })

export type PolicyStatus = z.infer<typeof PolicyStatusSchema>

export const GetBucketPolicyStatusOutputSchema = z.object({
  PolicyStatus: z
    .intersection(
      PolicyStatusSchema,
      z.any().meta({ description: 'The policy status for the specified bucket.' }),
    )
    .exactOptional(),
})

export type GetBucketPolicyStatusOutput = z.infer<typeof GetBucketPolicyStatusOutputSchema>

export const RoleSchema = z.string()

export type Role = z.infer<typeof RoleSchema>

export const PrioritySchema = z.int()

export type Priority = z.infer<typeof PrioritySchema>

export const ReplicationRuleAndOperatorSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              'An object key name prefix that identifies the subset of objects to which the rule applies.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagSetSchema,
        z.any().meta({ description: 'An array of tags containing key and value pairs.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter. </p> <p>For example:</p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> tag. </p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> tag.</p> </li> </ul>',
  })

export type ReplicationRuleAndOperator = z.infer<typeof ReplicationRuleAndOperatorSchema>

export const ReplicationRuleFilterSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object key name prefix that identifies the subset of objects to which the rule applies.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
          }),
      )
      .exactOptional(),
    Tag: z
      .intersection(
        TagSchema,
        z
          .any()
          .meta({
            description:
              '<p>A container for specifying a tag key and value. </p> <p>The rule applies only to objects that have the tag in their tag set.</p>',
          }),
      )
      .exactOptional(),
    And: z
      .intersection(
        ReplicationRuleAndOperatorSchema,
        z
          .any()
          .meta({
            description:
              '<p>A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter. For example: </p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> tag.</p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> tag.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A filter that identifies the subset of objects to which the replication rule applies. A <code>Filter</code> must specify exactly one <code>Prefix</code>, <code>Tag</code>, or an <code>And</code> child element.',
  })

export type ReplicationRuleFilter = z.infer<typeof ReplicationRuleFilterSchema>

export const ReplicationRuleStatusSchema = z.enum(['Enabled', 'Disabled'])

export type ReplicationRuleStatus = z.infer<typeof ReplicationRuleStatusSchema>

export const SseKmsEncryptedObjectsStatusSchema = z.enum(['Enabled', 'Disabled'])

export type SseKmsEncryptedObjectsStatus = z.infer<typeof SseKmsEncryptedObjectsStatusSchema>

export const SseKmsEncryptedObjectsSchema = z
  .object({
    Status: z.intersection(
      SseKmsEncryptedObjectsStatusSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether Amazon S3 replicates objects created with server-side encryption using an Amazon Web Services KMS key stored in Amazon Web Services Key Management Service.',
        }),
    ),
  })
  .meta({
    description:
      'A container for filter information for the selection of S3 objects encrypted with Amazon Web Services KMS.',
  })

export type SseKmsEncryptedObjects = z.infer<typeof SseKmsEncryptedObjectsSchema>

export const ReplicaModificationsStatusSchema = z.enum(['Enabled', 'Disabled'])

export type ReplicaModificationsStatus = z.infer<typeof ReplicaModificationsStatusSchema>

export const ReplicaModificationsSchema = z
  .object({
    Status: z.intersection(
      ReplicaModificationsStatusSchema,
      z
        .any()
        .meta({ description: 'Specifies whether Amazon S3 replicates modifications on replicas.' }),
    ),
  })
  .meta({
    description:
      "<p>A filter that you can specify for selection for modifications on replicas. Amazon S3 doesn't replicate replica modifications by default. In the latest version of replication configuration (when <code>Filter</code> is specified), you can specify this element and set the status to <code>Enabled</code> to replicate modifications on replicas. </p> <note> <p> If you don't specify the <code>Filter</code> element, Amazon S3 assumes that the replication configuration is the earlier version, V1. In the earlier version, this element is not allowed.</p> </note>",
  })

export type ReplicaModifications = z.infer<typeof ReplicaModificationsSchema>

export const SourceSelectionCriteriaSchema = z
  .object({
    SseKmsEncryptedObjects: z
      .intersection(
        SseKmsEncryptedObjectsSchema,
        z
          .any()
          .meta({
            description:
              ' A container for filter information for the selection of Amazon S3 objects encrypted with Amazon Web Services KMS. If you include <code>SourceSelectionCriteria</code> in the replication configuration, this element is required. ',
          }),
      )
      .exactOptional(),
    ReplicaModifications: z
      .intersection(
        ReplicaModificationsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A filter that you can specify for selections for modifications on replicas. Amazon S3 doesn't replicate replica modifications by default. In the latest version of replication configuration (when <code>Filter</code> is specified), you can specify this element and set the status to <code>Enabled</code> to replicate modifications on replicas. </p> <note> <p> If you don't specify the <code>Filter</code> element, Amazon S3 assumes that the replication configuration is the earlier version, V1. In the earlier version, this element is not allowed</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects. Currently, Amazon S3 supports only the filter that you can specify for objects created with server-side encryption using a customer managed key stored in Amazon Web Services Key Management Service (SSE-KMS).',
  })

export type SourceSelectionCriteria = z.infer<typeof SourceSelectionCriteriaSchema>

export const ExistingObjectReplicationStatusSchema = z.enum(['Enabled', 'Disabled'])

export type ExistingObjectReplicationStatus = z.infer<typeof ExistingObjectReplicationStatusSchema>

export const ExistingObjectReplicationSchema = z
  .object({
    Status: z.intersection(
      ExistingObjectReplicationStatusSchema,
      z
        .any()
        .meta({
          description: 'Specifies whether Amazon S3 replicates existing source bucket objects. ',
        }),
    ),
  })
  .meta({
    description:
      'Optional configuration to replicate existing source bucket objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-what-is-isnot-replicated.html#existing-object-replication">Replicating Existing Objects</a> in the <i>Amazon S3 User Guide</i>. ',
  })

export type ExistingObjectReplication = z.infer<typeof ExistingObjectReplicationSchema>

export const StorageClassSchema = z.enum([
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

export type StorageClass = z.infer<typeof StorageClassSchema>

export const OwnerOverrideSchema = z.literal('Destination')

export type OwnerOverride = z.infer<typeof OwnerOverrideSchema>

export const AccessControlTranslationSchema = z
  .object({
    Owner: z.intersection(
      OwnerOverrideSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the replica ownership. For default and valid values, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTreplication.html">PUT bucket replication</a> in the <i>Amazon S3 API Reference</i>.',
        }),
    ),
  })
  .meta({ description: 'A container for information about access control for replicas.' })

export type AccessControlTranslation = z.infer<typeof AccessControlTranslationSchema>

export const ReplicaKmsKeyIDSchema = z.string()

export type ReplicaKmsKeyID = z.infer<typeof ReplicaKmsKeyIDSchema>

export const EncryptionConfigurationSchema = z
  .object({
    ReplicaKmsKeyID: z
      .intersection(
        ReplicaKmsKeyIDSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the ID (Key ARN or Alias ARN) of the customer managed Amazon Web Services KMS key stored in Amazon Web Services Key Management Service (KMS) for the destination bucket. Amazon S3 uses this key to encrypt replica objects. Amazon S3 only supports symmetric encryption KMS keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Asymmetric keys in Amazon Web Services KMS</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies encryption-related information for an Amazon S3 bucket that is a destination for replicated objects.',
  })

export type EncryptionConfiguration = z.infer<typeof EncryptionConfigurationSchema>

export const ReplicationTimeStatusSchema = z.enum(['Enabled', 'Disabled'])

export type ReplicationTimeStatus = z.infer<typeof ReplicationTimeStatusSchema>

export const MinutesSchema = z.int()

export type Minutes = z.infer<typeof MinutesSchema>

export const ReplicationTimeValueSchema = z
  .object({
    Minutes: z
      .intersection(
        MinutesSchema,
        z
          .any()
          .meta({
            description:
              '<p> Contains an integer specifying time in minutes. </p> <p> Valid value: 15</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A container specifying the time value for S3 Replication Time Control (S3 RTC) and replication metrics <code>EventThreshold</code>. ',
  })

export type ReplicationTimeValue = z.infer<typeof ReplicationTimeValueSchema>

export const ReplicationTimeSchema = z
  .object({
    Status: z.intersection(
      ReplicationTimeStatusSchema,
      z.any().meta({ description: ' Specifies whether the replication time is enabled. ' }),
    ),
    Time: z.intersection(
      ReplicationTimeValueSchema,
      z
        .any()
        .meta({
          description:
            ' A container specifying the time by which replication should be complete for all objects and operations on objects. ',
        }),
    ),
  })
  .meta({
    description:
      ' A container specifying S3 Replication Time Control (S3 RTC) related information, including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a <code>Metrics</code> block. ',
  })

export type ReplicationTime = z.infer<typeof ReplicationTimeSchema>

export const MetricsStatusSchema = z.enum(['Enabled', 'Disabled'])

export type MetricsStatus = z.infer<typeof MetricsStatusSchema>

export const MetricsSchema = z
  .object({
    Status: z.intersection(
      MetricsStatusSchema,
      z.any().meta({ description: ' Specifies whether the replication metrics are enabled. ' }),
    ),
    EventThreshold: z
      .intersection(
        ReplicationTimeValueSchema,
        z
          .any()
          .meta({
            description:
              ' A container specifying the time threshold for emitting the <code>s3:Replication:OperationMissedThreshold</code> event. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A container specifying replication metrics-related settings enabling replication metrics and events.',
  })

export type Metrics = z.infer<typeof MetricsSchema>

export const DestinationSchema = z
  .object({
    Bucket: z.intersection(
      BucketNameSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) of the bucket where you want Amazon S3 to store the results.',
        }),
    ),
    Account: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'Destination bucket owner account ID. In a cross-account scenario, if you direct Amazon S3 to change replica ownership to the Amazon Web Services account that owns the destination bucket by specifying the <code>AccessControlTranslation</code> property, this is the account ID of the destination bucket owner. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-change-owner.html">Replication Additional Configuration: Changing the Replica Owner</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    StorageClass: z
      .intersection(
        StorageClassSchema,
        z
          .any()
          .meta({
            description:
              '<p> The storage class to use when replicating objects, such as S3 Standard or reduced redundancy. By default, Amazon S3 uses the storage class of the source object to create the object replica. </p> <p>For valid values, see the <code>StorageClass</code> element of the <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTreplication.html">PUT Bucket replication</a> action in the <i>Amazon S3 API Reference</i>.</p>',
          }),
      )
      .exactOptional(),
    AccessControlTranslation: z
      .intersection(
        AccessControlTranslationSchema,
        z
          .any()
          .meta({
            description:
              'Specify this only in a cross-account scenario (where source and destination bucket owners are not the same), and you want to change replica ownership to the Amazon Web Services account that owns the destination bucket. If this is not specified in the replication configuration, the replicas are owned by same Amazon Web Services account that owns the source object.',
          }),
      )
      .exactOptional(),
    EncryptionConfiguration: z
      .intersection(
        EncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A container that provides information about encryption. If <code>SourceSelectionCriteria</code> is specified, you must specify this element.',
          }),
      )
      .exactOptional(),
    ReplicationTime: z
      .intersection(
        ReplicationTimeSchema,
        z
          .any()
          .meta({
            description:
              ' A container specifying S3 Replication Time Control (S3 RTC), including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a <code>Metrics</code> block. ',
          }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        MetricsSchema,
        z
          .any()
          .meta({
            description:
              ' A container specifying replication metrics-related settings enabling replication metrics and events. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies information about where to publish analysis or configuration results for an Amazon S3 bucket and S3 Replication Time Control (S3 RTC).',
  })

export type Destination = z.infer<typeof DestinationSchema>

export const DeleteMarkerReplicationStatusSchema = z.enum(['Enabled', 'Disabled'])

export type DeleteMarkerReplicationStatus = z.infer<typeof DeleteMarkerReplicationStatusSchema>

export const DeleteMarkerReplicationSchema = z
  .object({
    Status: z
      .intersection(
        DeleteMarkerReplicationStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether to replicate delete markers.</p> <note> <p>Indicates whether to replicate delete markers.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies whether Amazon S3 replicates delete markers. If you specify a <code>Filter</code> in your replication configuration, you must also include a <code>DeleteMarkerReplication</code> element. If your <code>Filter</code> includes a <code>Tag</code> element, the <code>DeleteMarkerReplication</code> <code>Status</code> must be set to Disabled, because Amazon S3 does not support replicating delete markers for tag-based rules. For an example configuration, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-config-min-rule-config">Basic Rule Configuration</a>. </p> <p>For more information about delete marker replication, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/delete-marker-replication.html">Basic Rule Configuration</a>. </p> <note> <p>If you are using an earlier version of the replication configuration, Amazon S3 handles replication of delete markers differently. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-backward-compat-considerations">Backward Compatibility</a>.</p> </note>',
  })

export type DeleteMarkerReplication = z.infer<typeof DeleteMarkerReplicationSchema>

export const ReplicationRuleSchema = z
  .object({
    ID: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for the rule. The maximum value is 255 characters.',
          }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        PrioritySchema,
        z
          .any()
          .meta({
            description:
              '<p>The priority indicates which rule has precedence whenever two or more replication rules conflict. Amazon S3 will attempt to replicate objects according to all replication rules. However, if there are two or more rules with the same destination bucket, then objects will be replicated according to the rule with the highest priority. The higher the number, the higher the priority. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication.html">Replication</a> in the <i>Amazon S3 User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object key name prefix that identifies the object or objects to which the rule applies. The maximum prefix length is 1,024 characters. To include all objects in a bucket, specify an empty string. </p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Filter: ReplicationRuleFilterSchema.exactOptional(),
    Status: z.intersection(
      ReplicationRuleStatusSchema,
      z.any().meta({ description: 'Specifies whether the rule is enabled.' }),
    ),
    SourceSelectionCriteria: z
      .intersection(
        SourceSelectionCriteriaSchema,
        z
          .any()
          .meta({
            description:
              'A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects. Currently, Amazon S3 supports only the filter that you can specify for objects created with server-side encryption using a customer managed key stored in Amazon Web Services Key Management Service (SSE-KMS).',
          }),
      )
      .exactOptional(),
    ExistingObjectReplication: z
      .intersection(
        ExistingObjectReplicationSchema,
        z
          .any()
          .meta({
            description:
              'Optional configuration to replicate existing source bucket objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-what-is-isnot-replicated.html#existing-object-replication">Replicating Existing Objects</a> in the <i>Amazon S3 User Guide</i>. ',
          }),
      )
      .exactOptional(),
    Destination: z.intersection(
      DestinationSchema,
      z
        .any()
        .meta({
          description:
            'A container for information about the replication destination and its configurations including enabling the S3 Replication Time Control (S3 RTC).',
        }),
    ),
    DeleteMarkerReplication: DeleteMarkerReplicationSchema.exactOptional(),
  })
  .meta({
    description: 'Specifies which Amazon S3 objects to replicate and where to store the replicas.',
  })

export type ReplicationRule = z.infer<typeof ReplicationRuleSchema>

export const ReplicationRulesSchema = z.array(ReplicationRuleSchema)

export type ReplicationRules = z.infer<typeof ReplicationRulesSchema>

export const ReplicationConfigurationSchema = z
  .object({
    Role: z.intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that Amazon S3 assumes when replicating objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-how-setup.html">How to Set Up Replication</a> in the <i>Amazon S3 User Guide</i>.',
        }),
    ),
    Rules: z.intersection(
      ReplicationRulesSchema,
      z
        .any()
        .meta({
          description:
            'A container for one or more replication rules. A replication configuration must have at least one rule and can contain a maximum of 1,000 rules. ',
        }),
    ),
  })
  .meta({
    description:
      'A container for replication rules. You can add up to 1,000 rules. The maximum size of a replication configuration is 2 MB.',
  })

export type ReplicationConfiguration = z.infer<typeof ReplicationConfigurationSchema>

export const GetBucketReplicationOutputSchema = z
  .object({ ReplicationConfiguration: ReplicationConfigurationSchema.exactOptional() })
  .meta({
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
  })

export type GetBucketReplicationOutput = z.infer<typeof GetBucketReplicationOutputSchema>

export const PayerSchema = z.enum(['Requester', 'BucketOwner'])

export type Payer = z.infer<typeof PayerSchema>

export const GetBucketRequestPaymentOutputSchema = z
  .object({
    Payer: z
      .intersection(
        PayerSchema,
        z.any().meta({ description: 'Specifies who pays for the download and request fees.' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ Payer: 'BucketOwner' }] })

export type GetBucketRequestPaymentOutput = z.infer<typeof GetBucketRequestPaymentOutputSchema>

export const GetBucketTaggingOutputSchema = z
  .object({
    TagSet: z.intersection(TagSetSchema, z.any().meta({ description: 'Contains the tag set.' })),
  })
  .meta({
    examples: [
      {
        TagSet: [
          { Key: 'key1', Value: 'value1' },
          { Key: 'key2', Value: 'value2' },
        ],
      },
    ],
  })

export type GetBucketTaggingOutput = z.infer<typeof GetBucketTaggingOutputSchema>

export const BucketVersioningStatusSchema = z.enum(['Enabled', 'Suspended'])

export type BucketVersioningStatus = z.infer<typeof BucketVersioningStatusSchema>

export const MFADeleteStatusSchema = z.enum(['Enabled', 'Disabled'])

export type MFADeleteStatus = z.infer<typeof MFADeleteStatusSchema>

export const GetBucketVersioningOutputSchema = z
  .object({
    Status: z
      .intersection(
        BucketVersioningStatusSchema,
        z.any().meta({ description: 'The versioning state of the bucket.' }),
      )
      .exactOptional(),
    MFADelete: z
      .intersection(
        MFADeleteStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether MFA delete is enabled in the bucket versioning configuration. This element is only returned if the bucket has been configured with MFA delete. If the bucket has never been so configured, this element is not returned.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ MFADelete: 'Disabled', Status: 'Enabled' }] })

export type GetBucketVersioningOutput = z.infer<typeof GetBucketVersioningOutputSchema>

export const HostNameSchema = z.string()

export type HostName = z.infer<typeof HostNameSchema>

export const ProtocolSchema = z.enum(['http', 'https'])

export type Protocol = z.infer<typeof ProtocolSchema>

export const RedirectAllRequestsToSchema = z
  .object({
    HostName: z.intersection(
      HostNameSchema,
      z.any().meta({ description: 'Name of the host where requests are redirected.' }),
    ),
    Protocol: z
      .intersection(
        ProtocolSchema,
        z
          .any()
          .meta({
            description:
              'Protocol to use when redirecting requests. The default is the protocol that is used in the original request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the redirect behavior of all requests to a website endpoint of an Amazon S3 bucket.',
  })

export type RedirectAllRequestsTo = z.infer<typeof RedirectAllRequestsToSchema>

export const SuffixSchema = z.string()

export type Suffix = z.infer<typeof SuffixSchema>

export const IndexDocumentSchema = z
  .object({
    Suffix: z.intersection(
      SuffixSchema,
      z
        .any()
        .meta({
          description:
            '<p>A suffix that is appended to a request that is for a directory on the website endpoint (for example,if the suffix is index.html and you make a request to samplebucket/images/ the data that is returned will be for the object with the key name images/index.html) The suffix must not be empty and must not include a slash character.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
        }),
    ),
  })
  .meta({ description: 'Container for the <code>Suffix</code> element.' })

export type IndexDocument = z.infer<typeof IndexDocumentSchema>

export const ErrorDocumentSchema = z
  .object({
    Key: z.intersection(
      ObjectKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>The object key name to use when a 4XX class error occurs.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
        }),
    ),
  })
  .meta({ description: 'The error information.' })

export type ErrorDocument = z.infer<typeof ErrorDocumentSchema>

export const HttpErrorCodeReturnedEqualsSchema = z.string()

export type HttpErrorCodeReturnedEquals = z.infer<typeof HttpErrorCodeReturnedEqualsSchema>

export const KeyPrefixEqualsSchema = z.string()

export type KeyPrefixEquals = z.infer<typeof KeyPrefixEqualsSchema>

export const ConditionSchema = z
  .object({
    HttpErrorCodeReturnedEquals: z
      .intersection(
        HttpErrorCodeReturnedEqualsSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP error code when the redirect is applied. In the event of an error, if the error code equals this value, then the specified redirect is applied. Required when parent element <code>Condition</code> is specified and sibling <code>KeyPrefixEquals</code> is not specified. If both are specified, then both must be true for the redirect to be applied.',
          }),
      )
      .exactOptional(),
    KeyPrefixEquals: z
      .intersection(
        KeyPrefixEqualsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The object key name prefix when the redirect is applied. For example, to redirect requests for <code>ExamplePage.html</code>, the key prefix will be <code>ExamplePage.html</code>. To redirect request for all pages with the prefix <code>docs/</code>, the key prefix will be <code>/docs</code>, which identifies all objects in the <code>docs/</code> folder. Required when the parent element <code>Condition</code> is specified and sibling <code>HttpErrorCodeReturnedEquals</code> is not specified. If both conditions are specified, both must be true for the redirect to be applied.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A container for describing a condition that must be met for the specified redirect to apply. For example, 1. If request is for pages in the <code>/docs</code> folder, redirect to the <code>/documents</code> folder. 2. If request results in HTTP error 4xx, redirect request to another host where you might process the error.',
  })

export type Condition = z.infer<typeof ConditionSchema>

export const HttpRedirectCodeSchema = z.string()

export type HttpRedirectCode = z.infer<typeof HttpRedirectCodeSchema>

export const ReplaceKeyPrefixWithSchema = z.string()

export type ReplaceKeyPrefixWith = z.infer<typeof ReplaceKeyPrefixWithSchema>

export const ReplaceKeyWithSchema = z.string()

export type ReplaceKeyWith = z.infer<typeof ReplaceKeyWithSchema>

export const RedirectSchema = z
  .object({
    HostName: z
      .intersection(
        HostNameSchema,
        z.any().meta({ description: 'The host name to use in the redirect request.' }),
      )
      .exactOptional(),
    HttpRedirectCode: z
      .intersection(
        HttpRedirectCodeSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP redirect code to use on the response. Not required if one of the siblings is present.',
          }),
      )
      .exactOptional(),
    Protocol: z
      .intersection(
        ProtocolSchema,
        z
          .any()
          .meta({
            description:
              'Protocol to use when redirecting requests. The default is the protocol that is used in the original request.',
          }),
      )
      .exactOptional(),
    ReplaceKeyPrefixWith: z
      .intersection(
        ReplaceKeyPrefixWithSchema,
        z
          .any()
          .meta({
            description:
              '<p>The object key prefix to use in the redirect request. For example, to redirect requests for all pages with prefix <code>docs/</code> (objects in the <code>docs/</code> folder) to <code>documents/</code>, you can set a condition block with <code>KeyPrefixEquals</code> set to <code>docs/</code> and in the Redirect set <code>ReplaceKeyPrefixWith</code> to <code>/documents</code>. Not required if one of the siblings is present. Can be present only if <code>ReplaceKeyWith</code> is not provided.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
          }),
      )
      .exactOptional(),
    ReplaceKeyWith: z
      .intersection(
        ReplaceKeyWithSchema,
        z
          .any()
          .meta({
            description:
              '<p>The specific object key to use in the redirect request. For example, redirect request to <code>error.html</code>. Not required if one of the siblings is present. Can be present only if <code>ReplaceKeyPrefixWith</code> is not provided.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies how requests are redirected. In the event of an error, you can specify a different error code to return.',
  })

export type Redirect = z.infer<typeof RedirectSchema>

export const RoutingRuleSchema = z
  .object({
    Condition: z
      .intersection(
        ConditionSchema,
        z
          .any()
          .meta({
            description:
              'A container for describing a condition that must be met for the specified redirect to apply. For example, 1. If request is for pages in the <code>/docs</code> folder, redirect to the <code>/documents</code> folder. 2. If request results in HTTP error 4xx, redirect request to another host where you might process the error.',
          }),
      )
      .exactOptional(),
    Redirect: z.intersection(
      RedirectSchema,
      z
        .any()
        .meta({
          description:
            'Container for redirect information. You can redirect requests to another host, to another page, or with another protocol. In the event of an error, you can specify a different error code to return.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the redirect behavior and when a redirect is applied. For more information about routing rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/how-to-page-redirect.html#advanced-conditional-redirects">Configuring advanced conditional redirects</a> in the <i>Amazon S3 User Guide</i>.',
  })

export type RoutingRule = z.infer<typeof RoutingRuleSchema>

export const RoutingRulesSchema = z.array(z.intersection(RoutingRuleSchema, z.any()))

export type RoutingRules = z.infer<typeof RoutingRulesSchema>

export const GetBucketWebsiteOutputSchema = z
  .object({
    RedirectAllRequestsTo: z
      .intersection(
        RedirectAllRequestsToSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the redirect behavior of all requests to a website endpoint of an Amazon S3 bucket.',
          }),
      )
      .exactOptional(),
    IndexDocument: z
      .intersection(
        IndexDocumentSchema,
        z
          .any()
          .meta({
            description:
              'The name of the index document for the website (for example <code>index.html</code>).',
          }),
      )
      .exactOptional(),
    ErrorDocument: z
      .intersection(
        ErrorDocumentSchema,
        z
          .any()
          .meta({
            description:
              'The object key name of the website error document to use for 4XX class errors.',
          }),
      )
      .exactOptional(),
    RoutingRules: z
      .intersection(
        RoutingRulesSchema,
        z
          .any()
          .meta({
            description: 'Rules that define when a redirect is applied and the redirect behavior.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [{ ErrorDocument: { Key: 'error.html' }, IndexDocument: { Suffix: 'index.html' } }],
  })

export type GetBucketWebsiteOutput = z.infer<typeof GetBucketWebsiteOutputSchema>

export const BodySchema = z.string()

export type Body = z.infer<typeof BodySchema>

export const MetadataSchema = z.record(z.string(), MetadataValueSchema)

export type Metadata = z.infer<typeof MetadataSchema>

export const GetObjectOutputSchema = z
  .object({
    Body: z.intersection(BodySchema, z.any().meta({ description: 'Object data.' })).exactOptional(),
    Metadata: z
      .intersection(
        MetadataSchema,
        z.any().meta({ description: 'A map of metadata to store with the object in S3.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type GetObjectOutput = z.infer<typeof GetObjectOutputSchema>

export const NoSuchKeySchema = z.any()

export type NoSuchKey = z.infer<typeof NoSuchKeySchema>

export const InvalidObjectStateSchema = z.any()

export type InvalidObjectState = z.infer<typeof InvalidObjectStateSchema>

export const GetObjectAclOutputSchema = z
  .object({
    Owner: z
      .intersection(
        OwnerSchema,
        z.any().meta({ description: " Container for the bucket owner's display name and ID." }),
      )
      .exactOptional(),
    Grants: z
      .intersection(GrantsSchema, z.any().meta({ description: 'A list of grants.' }))
      .exactOptional(),
  })
  .meta({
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
  })

export type GetObjectAclOutput = z.infer<typeof GetObjectAclOutputSchema>

export const ChecksumSchema = z
  .object({
    ChecksumCRC32: z
      .intersection(
        ChecksumCRC32Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumCRC32C: z
      .intersection(
        ChecksumCRC32CSchema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumSHA1: z
      .intersection(
        ChecksumSHA1Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumSHA256: z
      .intersection(
        ChecksumSHA256Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains all the possible checksum or digest values for an object.' })

export type Checksum = z.infer<typeof ChecksumSchema>

export const PartsCountSchema = z.int()

export type PartsCount = z.infer<typeof PartsCountSchema>

export const PartNumberMarkerSchema = z.int()

export type PartNumberMarker = z.infer<typeof PartNumberMarkerSchema>

export const NextPartNumberMarkerSchema = z.int()

export type NextPartNumberMarker = z.infer<typeof NextPartNumberMarkerSchema>

export const MaxPartsSchema = z.int()

export type MaxParts = z.infer<typeof MaxPartsSchema>

export const IsTruncatedSchema = z.boolean()

export type IsTruncated = z.infer<typeof IsTruncatedSchema>

export const SizeSchema = z.int()

export type Size = z.infer<typeof SizeSchema>

export const ObjectPartSchema = z
  .object({
    PartNumber: z
      .intersection(
        PartNumberSchema,
        z
          .any()
          .meta({
            description:
              'The part number identifying the part. This value is a positive integer between 1 and 10,000.',
          }),
      )
      .exactOptional(),
    Size: z
      .intersection(
        SizeSchema,
        z.any().meta({ description: 'The size of the uploaded part in bytes.' }),
      )
      .exactOptional(),
    ChecksumCRC32: z
      .intersection(
        ChecksumCRC32Schema,
        z
          .any()
          .meta({
            description:
              'This header can be used as a data integrity check to verify that the data received is the same data that was originally sent. This header specifies the base64-encoded, 32-bit CRC32 checksum of the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html">Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumCRC32C: z
      .intersection(
        ChecksumCRC32CSchema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumSHA1: z
      .intersection(
        ChecksumSHA1Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumSHA256: z
      .intersection(
        ChecksumSHA256Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for elements related to an individual part.' })

export type ObjectPart = z.infer<typeof ObjectPartSchema>

export const PartsListSchema = z.array(ObjectPartSchema)

export type PartsList = z.infer<typeof PartsListSchema>

export const GetObjectAttributesPartsSchema = z
  .object({
    TotalPartsCount: z
      .intersection(PartsCountSchema, z.any().meta({ description: 'The total number of parts.' }))
      .exactOptional(),
    PartNumberMarker: z
      .intersection(
        PartNumberMarkerSchema,
        z.any().meta({ description: 'The marker for the current part.' }),
      )
      .exactOptional(),
    NextPartNumberMarker: z
      .intersection(
        NextPartNumberMarkerSchema,
        z
          .any()
          .meta({
            description:
              'When a list is truncated, this element specifies the last part in the list, as well as the value to use for the <code>PartNumberMarker</code> request parameter in a subsequent request.',
          }),
      )
      .exactOptional(),
    MaxParts: z
      .intersection(
        MaxPartsSchema,
        z.any().meta({ description: 'The maximum number of parts allowed in the response.' }),
      )
      .exactOptional(),
    IsTruncated: z
      .intersection(
        IsTruncatedSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the returned list of parts is truncated. A value of <code>true</code> indicates that the list was truncated. A list can be truncated if the number of parts exceeds the limit returned in the <code>MaxParts</code> element.',
          }),
      )
      .exactOptional(),
    Parts: z
      .intersection(
        PartsListSchema,
        z
          .any()
          .meta({
            description:
              'A container for elements related to a particular part. A response can contain zero or more <code>Parts</code> elements.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A collection of parts associated with a multipart upload.' })

export type GetObjectAttributesParts = z.infer<typeof GetObjectAttributesPartsSchema>

export const ObjectSizeSchema = z.int()

export type ObjectSize = z.infer<typeof ObjectSizeSchema>

export const GetObjectAttributesOutputSchema = z.object({
  ETag: z
    .intersection(
      ETagSchema,
      z
        .any()
        .meta({
          description:
            'An ETag is an opaque identifier assigned by a web server to a specific version of a resource found at a URL.',
        }),
    )
    .exactOptional(),
  Checksum: z
    .intersection(
      ChecksumSchema,
      z.any().meta({ description: 'The checksum or digest of the object.' }),
    )
    .exactOptional(),
  ObjectParts: z
    .intersection(
      GetObjectAttributesPartsSchema,
      z.any().meta({ description: 'A collection of parts associated with a multipart upload.' }),
    )
    .exactOptional(),
  StorageClass: z
    .intersection(
      StorageClassSchema,
      z
        .any()
        .meta({
          description:
            '<p>Provides the storage class information of the object. Amazon S3 returns this header for all objects except for S3 Standard storage class objects.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/storage-class-intro.html">Storage Classes</a>.</p>',
        }),
    )
    .exactOptional(),
  ObjectSize: z
    .intersection(
      ObjectSizeSchema,
      z.any().meta({ description: 'The size of the object in bytes.' }),
    )
    .exactOptional(),
})

export type GetObjectAttributesOutput = z.infer<typeof GetObjectAttributesOutputSchema>

export const ObjectAttributesSchema = z.enum([
  'ETag',
  'Checksum',
  'ObjectParts',
  'StorageClass',
  'ObjectSize',
])

export type ObjectAttributes = z.infer<typeof ObjectAttributesSchema>

export const ObjectLockLegalHoldStatusSchema = z.enum(['ON', 'OFF'])

export type ObjectLockLegalHoldStatus = z.infer<typeof ObjectLockLegalHoldStatusSchema>

export const ObjectLockLegalHoldSchema = z
  .object({
    Status: z
      .intersection(
        ObjectLockLegalHoldStatusSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the specified object has a legal hold in place.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A legal hold configuration for an object.' })

export type ObjectLockLegalHold = z.infer<typeof ObjectLockLegalHoldSchema>

export const GetObjectLegalHoldOutputSchema = z.object({
  LegalHold: z
    .intersection(
      ObjectLockLegalHoldSchema,
      z.any().meta({ description: 'The current legal hold status for the specified object.' }),
    )
    .exactOptional(),
})

export type GetObjectLegalHoldOutput = z.infer<typeof GetObjectLegalHoldOutputSchema>

export const ObjectLockEnabledSchema = z.literal('Enabled')

export type ObjectLockEnabled = z.infer<typeof ObjectLockEnabledSchema>

export const ObjectLockRetentionModeSchema = z.enum(['GOVERNANCE', 'COMPLIANCE'])

export type ObjectLockRetentionMode = z.infer<typeof ObjectLockRetentionModeSchema>

export const YearsSchema = z.int()

export type Years = z.infer<typeof YearsSchema>

export const DefaultRetentionSchema = z
  .object({
    Mode: z
      .intersection(
        ObjectLockRetentionModeSchema,
        z
          .any()
          .meta({
            description:
              'The default Object Lock retention mode you want to apply to new objects placed in the specified bucket. Must be used with either <code>Days</code> or <code>Years</code>.',
          }),
      )
      .exactOptional(),
    Days: z
      .intersection(
        DaysSchema,
        z
          .any()
          .meta({
            description:
              'The number of days that you want to specify for the default retention period. Must be used with <code>Mode</code>.',
          }),
      )
      .exactOptional(),
    Years: z
      .intersection(
        YearsSchema,
        z
          .any()
          .meta({
            description:
              'The number of years that you want to specify for the default retention period. Must be used with <code>Mode</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The container element for specifying the default Object Lock retention settings for new objects placed in the specified bucket.</p> <note> <ul> <li> <p>The <code>DefaultRetention</code> settings require both a mode and a period.</p> </li> <li> <p>The <code>DefaultRetention</code> period can be either <code>Days</code> or <code>Years</code> but you must select one. You cannot specify <code>Days</code> and <code>Years</code> at the same time.</p> </li> </ul> </note>',
  })

export type DefaultRetention = z.infer<typeof DefaultRetentionSchema>

export const ObjectLockRuleSchema = z
  .object({
    DefaultRetention: z
      .intersection(
        DefaultRetentionSchema,
        z
          .any()
          .meta({
            description:
              'The default Object Lock retention mode and period that you want to apply to new objects placed in the specified bucket. Bucket settings require both a mode and a period. The period can be either <code>Days</code> or <code>Years</code> but you must select one. You cannot specify <code>Days</code> and <code>Years</code> at the same time.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The container element for an Object Lock rule.' })

export type ObjectLockRule = z.infer<typeof ObjectLockRuleSchema>

export const ObjectLockConfigurationSchema = z
  .object({
    ObjectLockEnabled: z
      .intersection(
        ObjectLockEnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether this bucket has an Object Lock configuration enabled. Enable <code>ObjectLockEnabled</code> when you apply <code>ObjectLockConfiguration</code> to a bucket. ',
          }),
      )
      .exactOptional(),
    Rule: z
      .intersection(
        ObjectLockRuleSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Object Lock rule for the specified object. Enable the this rule when you apply <code>ObjectLockConfiguration</code> to a bucket. Bucket settings require both a mode and a period. The period can be either <code>Days</code> or <code>Years</code> but you must select one. You cannot specify <code>Days</code> and <code>Years</code> at the same time.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The container element for Object Lock configuration parameters.' })

export type ObjectLockConfiguration = z.infer<typeof ObjectLockConfigurationSchema>

export const GetObjectLockConfigurationOutputSchema = z.object({
  ObjectLockConfiguration: z
    .intersection(
      ObjectLockConfigurationSchema,
      z.any().meta({ description: "The specified bucket's Object Lock configuration." }),
    )
    .exactOptional(),
})

export type GetObjectLockConfigurationOutput = z.infer<
  typeof GetObjectLockConfigurationOutputSchema
>

export const ObjectLockRetentionSchema = z
  .object({
    Mode: z
      .intersection(
        ObjectLockRetentionModeSchema,
        z.any().meta({ description: 'Indicates the Retention mode for the specified object.' }),
      )
      .exactOptional(),
    RetainUntilDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date on which this Object Lock Retention will expire.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A Retention configuration for an object.' })

export type ObjectLockRetention = z.infer<typeof ObjectLockRetentionSchema>

export const GetObjectRetentionOutputSchema = z.object({
  Retention: z
    .intersection(
      ObjectLockRetentionSchema,
      z.any().meta({ description: "The container element for an object's retention settings." }),
    )
    .exactOptional(),
})

export type GetObjectRetentionOutput = z.infer<typeof GetObjectRetentionOutputSchema>

export const GetObjectTaggingOutputSchema = z
  .object({
    TagSet: z.intersection(TagSetSchema, z.any().meta({ description: 'Contains the tag set.' })),
  })
  .meta({
    examples: [
      {
        TagSet: [
          { Key: 'Key4', Value: 'Value4' },
          { Key: 'Key3', Value: 'Value3' },
        ],
        VersionId: 'null',
      },
    ],
  })

export type GetObjectTaggingOutput = z.infer<typeof GetObjectTaggingOutputSchema>

export const GetObjectTorrentOutputSchema = z
  .object({
    Body: z
      .intersection(
        BodySchema,
        z
          .any()
          .meta({
            description: 'A Bencoded dictionary as defined by the BitTorrent specification',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{}] })

export type GetObjectTorrentOutput = z.infer<typeof GetObjectTorrentOutputSchema>

export const SettingSchema = z.boolean()

export type Setting = z.infer<typeof SettingSchema>

export const PublicAccessBlockConfigurationSchema = z
  .object({
    BlockPublicAcls: z
      .intersection(
        SettingSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether Amazon S3 should block public access control lists (ACLs) for this bucket and objects in this bucket. Setting this element to <code>TRUE</code> causes the following behavior:</p> <ul> <li> <p>PUT Bucket ACL and PUT Object ACL calls fail if the specified ACL is public.</p> </li> <li> <p>PUT Object calls fail if the request includes a public ACL.</p> </li> <li> <p>PUT Bucket calls fail if the request includes a public ACL.</p> </li> </ul> <p>Enabling this setting doesn't affect existing policies or ACLs.</p>",
          }),
      )
      .exactOptional(),
    IgnorePublicAcls: z
      .intersection(
        SettingSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether Amazon S3 should ignore public ACLs for this bucket and objects in this bucket. Setting this element to <code>TRUE</code> causes Amazon S3 to ignore all public ACLs on this bucket and objects in this bucket.</p> <p>Enabling this setting doesn't affect the persistence of any existing ACLs and doesn't prevent new public ACLs from being set.</p>",
          }),
      )
      .exactOptional(),
    BlockPublicPolicy: z
      .intersection(
        SettingSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether Amazon S3 should block public bucket policies for this bucket. Setting this element to <code>TRUE</code> causes Amazon S3 to reject calls to PUT Bucket policy if the specified bucket policy allows public access. </p> <p>Enabling this setting doesn't affect existing bucket policies.</p>",
          }),
      )
      .exactOptional(),
    RestrictPublicBuckets: z
      .intersection(
        SettingSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether Amazon S3 should restrict public bucket policies for this bucket. Setting this element to <code>TRUE</code> restricts access to this bucket to only Amazon Web Service principals and authorized users within this account if the bucket has a public policy.</p> <p>Enabling this setting doesn't affect previously stored bucket policies, except that public and cross-account access within any public bucket policy, including non-public delegation to specific accounts, is blocked.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicAccessBlock configuration that you want to apply to this Amazon S3 bucket. You can enable the configuration options in any combination. For more information about when Amazon S3 considers a bucket or object public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>. ',
  })

export type PublicAccessBlockConfiguration = z.infer<typeof PublicAccessBlockConfigurationSchema>

export const GetPublicAccessBlockOutputSchema = z.object({
  PublicAccessBlockConfiguration: z
    .intersection(
      PublicAccessBlockConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The <code>PublicAccessBlock</code> configuration currently in effect for this Amazon S3 bucket.',
        }),
    )
    .exactOptional(),
})

export type GetPublicAccessBlockOutput = z.infer<typeof GetPublicAccessBlockOutputSchema>

export const NoSuchBucketSchema = z.any()

export type NoSuchBucket = z.infer<typeof NoSuchBucketSchema>

export const HeadObjectOutputSchema = z
  .object({
    Metadata: z
      .intersection(
        MetadataSchema,
        z.any().meta({ description: 'A map of metadata to store with the object in S3.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type HeadObjectOutput = z.infer<typeof HeadObjectOutputSchema>

export const TokenSchema = z.string()

export type Token = z.infer<typeof TokenSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const AnalyticsConfigurationListSchema = z.array(AnalyticsConfigurationSchema)

export type AnalyticsConfigurationList = z.infer<typeof AnalyticsConfigurationListSchema>

export const ListBucketAnalyticsConfigurationsOutputSchema = z.object({
  IsTruncated: z
    .intersection(
      IsTruncatedSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the returned list of analytics configurations is complete. A value of true indicates that the list is not complete and the NextContinuationToken will be provided for a subsequent request.',
        }),
    )
    .exactOptional(),
  ContinuationToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The marker that is used as a starting point for this analytics configuration list response. This value is present if it was sent in the request.',
        }),
    )
    .exactOptional(),
  NextContinuationToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' <code>NextContinuationToken</code> is sent when <code>isTruncated</code> is true, which indicates that there are more analytics configurations to list. The next request must include this <code>NextContinuationToken</code>. The token is obfuscated and is not a usable value.',
        }),
    )
    .exactOptional(),
  AnalyticsConfigurationList: z
    .intersection(
      AnalyticsConfigurationListSchema,
      z.any().meta({ description: 'The list of analytics configurations for a bucket.' }),
    )
    .exactOptional(),
})

export type ListBucketAnalyticsConfigurationsOutput = z.infer<
  typeof ListBucketAnalyticsConfigurationsOutputSchema
>

export const IntelligentTieringConfigurationListSchema = z.array(
  IntelligentTieringConfigurationSchema,
)

export type IntelligentTieringConfigurationList = z.infer<
  typeof IntelligentTieringConfigurationListSchema
>

export const ListBucketIntelligentTieringConfigurationsOutputSchema = z.object({
  IsTruncated: z
    .intersection(
      IsTruncatedSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the returned list of analytics configurations is complete. A value of <code>true</code> indicates that the list is not complete and the <code>NextContinuationToken</code> will be provided for a subsequent request.',
        }),
    )
    .exactOptional(),
  ContinuationToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ContinuationToken</code> that represents a placeholder from where this request should begin.',
        }),
    )
    .exactOptional(),
  NextContinuationToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The marker used to continue this inventory configuration listing. Use the <code>NextContinuationToken</code> from this response to continue the listing in a subsequent request. The continuation token is an opaque value that Amazon S3 understands.',
        }),
    )
    .exactOptional(),
  IntelligentTieringConfigurationList: z
    .intersection(
      IntelligentTieringConfigurationListSchema,
      z
        .any()
        .meta({ description: 'The list of S3 Intelligent-Tiering configurations for a bucket.' }),
    )
    .exactOptional(),
})

export type ListBucketIntelligentTieringConfigurationsOutput = z.infer<
  typeof ListBucketIntelligentTieringConfigurationsOutputSchema
>

export const InventoryConfigurationListSchema = z.array(InventoryConfigurationSchema)

export type InventoryConfigurationList = z.infer<typeof InventoryConfigurationListSchema>

export const ListBucketInventoryConfigurationsOutputSchema = z.object({
  ContinuationToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'If sent in the request, the marker that is used as a starting point for this inventory configuration list response.',
        }),
    )
    .exactOptional(),
  InventoryConfigurationList: z
    .intersection(
      InventoryConfigurationListSchema,
      z.any().meta({ description: 'The list of inventory configurations for a bucket.' }),
    )
    .exactOptional(),
  IsTruncated: z
    .intersection(
      IsTruncatedSchema,
      z
        .any()
        .meta({
          description:
            'Tells whether the returned list of inventory configurations is complete. A value of true indicates that the list is not complete and the NextContinuationToken is provided for a subsequent request.',
        }),
    )
    .exactOptional(),
  NextContinuationToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The marker used to continue this inventory configuration listing. Use the <code>NextContinuationToken</code> from this response to continue the listing in a subsequent request. The continuation token is an opaque value that Amazon S3 understands.',
        }),
    )
    .exactOptional(),
})

export type ListBucketInventoryConfigurationsOutput = z.infer<
  typeof ListBucketInventoryConfigurationsOutputSchema
>

export const MetricsConfigurationListSchema = z.array(MetricsConfigurationSchema)

export type MetricsConfigurationList = z.infer<typeof MetricsConfigurationListSchema>

export const ListBucketMetricsConfigurationsOutputSchema = z.object({
  IsTruncated: z
    .intersection(
      IsTruncatedSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the returned list of metrics configurations is complete. A value of true indicates that the list is not complete and the NextContinuationToken will be provided for a subsequent request.',
        }),
    )
    .exactOptional(),
  ContinuationToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The marker that is used as a starting point for this metrics configuration list response. This value is present if it was sent in the request.',
        }),
    )
    .exactOptional(),
  NextContinuationToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The marker used to continue a metrics configuration listing that has been truncated. Use the <code>NextContinuationToken</code> from a previously truncated list response to continue the listing. The continuation token is an opaque value that Amazon S3 understands.',
        }),
    )
    .exactOptional(),
  MetricsConfigurationList: z
    .intersection(
      MetricsConfigurationListSchema,
      z.any().meta({ description: 'The list of metrics configurations for a bucket.' }),
    )
    .exactOptional(),
})

export type ListBucketMetricsConfigurationsOutput = z.infer<
  typeof ListBucketMetricsConfigurationsOutputSchema
>

export const CreationDateSchema = z.iso.datetime({ offset: true })

export type CreationDate = z.infer<typeof CreationDateSchema>

export const BucketSchema = z
  .object({
    Name: z
      .intersection(BucketNameSchema, z.any().meta({ description: 'The name of the bucket.' }))
      .exactOptional(),
    CreationDate: z
      .intersection(
        CreationDateSchema,
        z
          .any()
          .meta({
            description:
              'Date the bucket was created. This date can change when making changes to your bucket, such as editing its bucket policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' In terms of implementation, a Bucket is a resource. An Amazon S3 bucket name is globally unique, and the namespace is shared by all Amazon Web Services accounts. ',
  })

export type Bucket = z.infer<typeof BucketSchema>

export const BucketsSchema = z.array(z.intersection(BucketSchema, z.any()))

export type Buckets = z.infer<typeof BucketsSchema>

export const ListBucketsOutputSchema = z
  .object({
    Buckets: z
      .intersection(
        BucketsSchema,
        z.any().meta({ description: 'The list of buckets owned by the requester.' }),
      )
      .exactOptional(),
    Owner: z
      .intersection(OwnerSchema, z.any().meta({ description: 'The owner of the buckets listed.' }))
      .exactOptional(),
  })
  .meta({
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
  })

export type ListBucketsOutput = z.infer<typeof ListBucketsOutputSchema>

export const KeyMarkerSchema = z.string()

export type KeyMarker = z.infer<typeof KeyMarkerSchema>

export const UploadIdMarkerSchema = z.string()

export type UploadIdMarker = z.infer<typeof UploadIdMarkerSchema>

export const NextKeyMarkerSchema = z.string()

export type NextKeyMarker = z.infer<typeof NextKeyMarkerSchema>

export const DelimiterSchema = z.string()

export type Delimiter = z.infer<typeof DelimiterSchema>

export const NextUploadIdMarkerSchema = z.string()

export type NextUploadIdMarker = z.infer<typeof NextUploadIdMarkerSchema>

export const MaxUploadsSchema = z.int()

export type MaxUploads = z.infer<typeof MaxUploadsSchema>

export const InitiatedSchema = z.iso.datetime({ offset: true })

export type Initiated = z.infer<typeof InitiatedSchema>

export const InitiatorSchema = z
  .object({
    ID: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({
            description:
              'If the principal is an Amazon Web Services account, it provides the Canonical User ID. If the principal is an IAM User, it provides a user ARN value.',
          }),
      )
      .exactOptional(),
    DisplayName: z
      .intersection(DisplayNameSchema, z.any().meta({ description: 'Name of the Principal.' }))
      .exactOptional(),
  })
  .meta({ description: 'Container element that identifies who initiated the multipart upload. ' })

export type Initiator = z.infer<typeof InitiatorSchema>

export const ChecksumAlgorithmSchema = z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])

export type ChecksumAlgorithm = z.infer<typeof ChecksumAlgorithmSchema>

export const MultipartUploadSchema = z
  .object({
    UploadId: z
      .intersection(
        MultipartUploadIdSchema,
        z.any().meta({ description: 'Upload ID that identifies the multipart upload.' }),
      )
      .exactOptional(),
    Key: z
      .intersection(
        ObjectKeySchema,
        z
          .any()
          .meta({ description: 'Key of the object for which the multipart upload was initiated.' }),
      )
      .exactOptional(),
    Initiated: z
      .intersection(
        InitiatedSchema,
        z.any().meta({ description: 'Date and time at which the multipart upload was initiated.' }),
      )
      .exactOptional(),
    StorageClass: z
      .intersection(
        StorageClassSchema,
        z.any().meta({ description: 'The class of storage used to store the object.' }),
      )
      .exactOptional(),
    Owner: z
      .intersection(
        OwnerSchema,
        z
          .any()
          .meta({
            description: 'Specifies the owner of the object that is part of the multipart upload. ',
          }),
      )
      .exactOptional(),
    Initiator: z
      .intersection(
        InitiatorSchema,
        z.any().meta({ description: 'Identifies who initiated the multipart upload.' }),
      )
      .exactOptional(),
    ChecksumAlgorithm: z
      .intersection(
        ChecksumAlgorithmSchema,
        z
          .any()
          .meta({ description: 'The algorithm that was used to create a checksum of the object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Container for the <code>MultipartUpload</code> for the Amazon S3 object.' })

export type MultipartUpload = z.infer<typeof MultipartUploadSchema>

export const MultipartUploadListSchema = z.array(MultipartUploadSchema)

export type MultipartUploadList = z.infer<typeof MultipartUploadListSchema>

export const CommonPrefixSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z.any().meta({ description: 'Container for the specified common prefix.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for all (if there are any) keys between Prefix and the next occurrence of the string specified by a delimiter. CommonPrefixes lists keys that act like subdirectories in the directory specified by Prefix. For example, if the prefix is notes/ and the delimiter is a slash (/) as in notes/summer/july, the common prefix is notes/summer/. ',
  })

export type CommonPrefix = z.infer<typeof CommonPrefixSchema>

export const CommonPrefixListSchema = z.array(CommonPrefixSchema)

export type CommonPrefixList = z.infer<typeof CommonPrefixListSchema>

export const EncodingTypeSchema = z
  .literal('url')
  .meta({
    description:
      'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
  })

export type EncodingType = z.infer<typeof EncodingTypeSchema>

export const ListMultipartUploadsOutputSchema = z
  .object({
    Bucket: z
      .intersection(
        BucketNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the bucket to which the multipart upload was initiated. Does not return the access point ARN or access point alias if used.',
          }),
      )
      .exactOptional(),
    KeyMarker: z
      .intersection(
        KeyMarkerSchema,
        z.any().meta({ description: 'The key at or after which the listing began.' }),
      )
      .exactOptional(),
    UploadIdMarker: z
      .intersection(
        UploadIdMarkerSchema,
        z.any().meta({ description: 'Upload ID after which listing began.' }),
      )
      .exactOptional(),
    NextKeyMarker: z
      .intersection(
        NextKeyMarkerSchema,
        z
          .any()
          .meta({
            description:
              'When a list is truncated, this element specifies the value that should be used for the key-marker request parameter in a subsequent request.',
          }),
      )
      .exactOptional(),
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              'When a prefix is provided in the request, this field contains the specified prefix. The result contains only keys starting with the specified prefix.',
          }),
      )
      .exactOptional(),
    Delimiter: z
      .intersection(
        DelimiterSchema,
        z
          .any()
          .meta({
            description:
              "Contains the delimiter you specified in the request. If you don't specify a delimiter in your request, this element is absent from the response.",
          }),
      )
      .exactOptional(),
    NextUploadIdMarker: z
      .intersection(
        NextUploadIdMarkerSchema,
        z
          .any()
          .meta({
            description:
              'When a list is truncated, this element specifies the value that should be used for the <code>upload-id-marker</code> request parameter in a subsequent request.',
          }),
      )
      .exactOptional(),
    MaxUploads: z
      .intersection(
        MaxUploadsSchema,
        z
          .any()
          .meta({
            description:
              'Maximum number of multipart uploads that could have been included in the response.',
          }),
      )
      .exactOptional(),
    IsTruncated: z
      .intersection(
        IsTruncatedSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the returned list of multipart uploads is truncated. A value of true indicates that the list was truncated. The list can be truncated if the number of multipart uploads exceeds the limit allowed or specified by max uploads.',
          }),
      )
      .exactOptional(),
    Uploads: z
      .intersection(
        MultipartUploadListSchema,
        z
          .any()
          .meta({
            description:
              'Container for elements related to a particular multipart upload. A response can contain zero or more <code>Upload</code> elements.',
          }),
      )
      .exactOptional(),
    CommonPrefixes: z
      .intersection(
        CommonPrefixListSchema,
        z
          .any()
          .meta({
            description:
              'If you specify a delimiter in the request, then the result returns each distinct key prefix containing the delimiter in a <code>CommonPrefixes</code> element. The distinct key prefixes are returned in the <code>Prefix</code> child element.',
          }),
      )
      .exactOptional(),
    EncodingType: z
      .intersection(
        EncodingTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Encoding type used by Amazon S3 to encode object keys in the response.</p> <p>If you specify the <code>encoding-type</code> request parameter, Amazon S3 includes this element in the response, and returns encoded key name values in the following response elements:</p> <p> <code>Delimiter</code>, <code>KeyMarker</code>, <code>Prefix</code>, <code>NextKeyMarker</code>, <code>Key</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type ListMultipartUploadsOutput = z.infer<typeof ListMultipartUploadsOutputSchema>

export const VersionIdMarkerSchema = z.string()

export type VersionIdMarker = z.infer<typeof VersionIdMarkerSchema>

export const NextVersionIdMarkerSchema = z.string()

export type NextVersionIdMarker = z.infer<typeof NextVersionIdMarkerSchema>

export const ChecksumAlgorithmListSchema = z.array(ChecksumAlgorithmSchema)

export type ChecksumAlgorithmList = z.infer<typeof ChecksumAlgorithmListSchema>

export const ObjectVersionStorageClassSchema = z.literal('STANDARD')

export type ObjectVersionStorageClass = z.infer<typeof ObjectVersionStorageClassSchema>

export const IsLatestSchema = z.boolean()

export type IsLatest = z.infer<typeof IsLatestSchema>

export const IsRestoreInProgressSchema = z.boolean()

export type IsRestoreInProgress = z.infer<typeof IsRestoreInProgressSchema>

export const RestoreExpiryDateSchema = z.iso.datetime({ offset: true })

export type RestoreExpiryDate = z.infer<typeof RestoreExpiryDateSchema>

export const RestoreStatusSchema = z
  .object({
    IsRestoreInProgress: z
      .intersection(
        IsRestoreInProgressSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether the object is currently being restored. If the object restoration is in progress, the header returns the value <code>TRUE</code>. For example:</p> <p> <code>x-amz-optional-object-attributes: IsRestoreInProgress="true"</code> </p> <p>If the object restoration has completed, the header returns the value <code>FALSE</code>. For example:</p> <p> <code>x-amz-optional-object-attributes: IsRestoreInProgress="false", RestoreExpiryDate="2012-12-21T00:00:00.000Z"</code> </p> <p>If the object hasn\'t been restored, there is no header response.</p>',
          }),
      )
      .exactOptional(),
    RestoreExpiryDate: z
      .intersection(
        RestoreExpiryDateSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates when the restored copy will expire. This value is populated only if the object has already been restored. For example:</p> <p> <code>x-amz-optional-object-attributes: IsRestoreInProgress="false", RestoreExpiryDate="2012-12-21T00:00:00.000Z"</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the restoration status of an object. Objects in certain storage classes must be restored before they can be retrieved. For more information about these storage classes and how to work with archived objects, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/archived-objects.html"> Working with archived objects</a> in the <i>Amazon S3 User Guide</i>.',
  })

export type RestoreStatus = z.infer<typeof RestoreStatusSchema>

export const ObjectVersionSchema = z
  .object({
    ETag: z
      .intersection(
        ETagSchema,
        z
          .any()
          .meta({ description: 'The entity tag is an MD5 hash of that version of the object.' }),
      )
      .exactOptional(),
    ChecksumAlgorithm: z
      .intersection(
        ChecksumAlgorithmListSchema,
        z
          .any()
          .meta({ description: 'The algorithm that was used to create a checksum of the object.' }),
      )
      .exactOptional(),
    Size: z
      .intersection(SizeSchema, z.any().meta({ description: 'Size in bytes of the object.' }))
      .exactOptional(),
    StorageClass: z
      .intersection(
        ObjectVersionStorageClassSchema,
        z.any().meta({ description: 'The class of storage used to store the object.' }),
      )
      .exactOptional(),
    Key: z
      .intersection(ObjectKeySchema, z.any().meta({ description: 'The object key.' }))
      .exactOptional(),
    VersionId: z
      .intersection(
        ObjectVersionIdSchema,
        z.any().meta({ description: 'Version ID of an object.' }),
      )
      .exactOptional(),
    IsLatest: z
      .intersection(
        IsLatestSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the object is (true) or is not (false) the latest version of an object.',
          }),
      )
      .exactOptional(),
    LastModified: z
      .intersection(
        LastModifiedSchema,
        z.any().meta({ description: 'Date and time the object was last modified.' }),
      )
      .exactOptional(),
    Owner: z
      .intersection(
        OwnerSchema,
        z.any().meta({ description: 'Specifies the owner of the object.' }),
      )
      .exactOptional(),
    RestoreStatus: z
      .intersection(
        RestoreStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the restoration status of an object. Objects in certain storage classes must be restored before they can be retrieved. For more information about these storage classes and how to work with archived objects, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/archived-objects.html"> Working with archived objects</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The version of an object.' })

export type ObjectVersion = z.infer<typeof ObjectVersionSchema>

export const ObjectVersionListSchema = z.array(ObjectVersionSchema)

export type ObjectVersionList = z.infer<typeof ObjectVersionListSchema>

export const DeleteMarkerEntrySchema = z
  .object({
    Owner: z
      .intersection(
        OwnerSchema,
        z.any().meta({ description: 'The account that created the delete marker.&gt;' }),
      )
      .exactOptional(),
    Key: z
      .intersection(ObjectKeySchema, z.any().meta({ description: 'The object key.' }))
      .exactOptional(),
    VersionId: z
      .intersection(
        ObjectVersionIdSchema,
        z.any().meta({ description: 'Version ID of an object.' }),
      )
      .exactOptional(),
    IsLatest: z
      .intersection(
        IsLatestSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the object is (true) or is not (false) the latest version of an object.',
          }),
      )
      .exactOptional(),
    LastModified: z
      .intersection(
        LastModifiedSchema,
        z.any().meta({ description: 'Date and time the object was last modified.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the delete marker.' })

export type DeleteMarkerEntry = z.infer<typeof DeleteMarkerEntrySchema>

export const DeleteMarkersSchema = z.array(DeleteMarkerEntrySchema)

export type DeleteMarkers = z.infer<typeof DeleteMarkersSchema>

export const MaxKeysSchema = z.int()

export type MaxKeys = z.infer<typeof MaxKeysSchema>

export const ListObjectVersionsOutputSchema = z
  .object({
    IsTruncated: z
      .intersection(
        IsTruncatedSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether Amazon S3 returned all of the results that satisfied the search criteria. If your results were truncated, you can make a follow-up paginated request by using the <code>NextKeyMarker</code> and <code>NextVersionIdMarker</code> response parameters as a starting place in another request to return the rest of the results.',
          }),
      )
      .exactOptional(),
    KeyMarker: z
      .intersection(
        KeyMarkerSchema,
        z.any().meta({ description: 'Marks the last key returned in a truncated response.' }),
      )
      .exactOptional(),
    VersionIdMarker: z
      .intersection(
        VersionIdMarkerSchema,
        z
          .any()
          .meta({
            description: 'Marks the last version of the key returned in a truncated response.',
          }),
      )
      .exactOptional(),
    NextKeyMarker: z
      .intersection(
        NextKeyMarkerSchema,
        z
          .any()
          .meta({
            description:
              'When the number of responses exceeds the value of <code>MaxKeys</code>, <code>NextKeyMarker</code> specifies the first key not returned that satisfies the search criteria. Use this value for the key-marker request parameter in a subsequent request.',
          }),
      )
      .exactOptional(),
    NextVersionIdMarker: z
      .intersection(
        NextVersionIdMarkerSchema,
        z
          .any()
          .meta({
            description:
              'When the number of responses exceeds the value of <code>MaxKeys</code>, <code>NextVersionIdMarker</code> specifies the first object version not returned that satisfies the search criteria. Use this value for the <code>version-id-marker</code> request parameter in a subsequent request.',
          }),
      )
      .exactOptional(),
    Versions: z
      .intersection(
        ObjectVersionListSchema,
        z.any().meta({ description: 'Container for version information.' }),
      )
      .exactOptional(),
    DeleteMarkers: z
      .intersection(
        DeleteMarkersSchema,
        z.any().meta({ description: 'Container for an object that is a delete marker.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(BucketNameSchema, z.any().meta({ description: 'The bucket name.' }))
      .exactOptional(),
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description: 'Selects objects that start with the value supplied by this parameter.',
          }),
      )
      .exactOptional(),
    Delimiter: z
      .intersection(
        DelimiterSchema,
        z
          .any()
          .meta({
            description:
              'The delimiter grouping the included keys. A delimiter is a character that you specify to group keys. All keys that contain the same string between the prefix and the first occurrence of the delimiter are grouped under a single result element in <code>CommonPrefixes</code>. These groups are counted as one result against the <code>max-keys</code> limitation. These keys are not returned elsewhere in the response.',
          }),
      )
      .exactOptional(),
    MaxKeys: z
      .intersection(
        MaxKeysSchema,
        z.any().meta({ description: 'Specifies the maximum number of objects to return.' }),
      )
      .exactOptional(),
    CommonPrefixes: z
      .intersection(
        CommonPrefixListSchema,
        z
          .any()
          .meta({
            description:
              'All of the keys rolled up into a common prefix count as a single return when calculating the number of returns.',
          }),
      )
      .exactOptional(),
    EncodingType: z
      .intersection(
        EncodingTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p> Encoding type used by Amazon S3 to encode object key names in the XML response.</p> <p>If you specify the <code>encoding-type</code> request parameter, Amazon S3 includes this element in the response, and returns encoded key name values in the following response elements:</p> <p> <code>KeyMarker, NextKeyMarker, Prefix, Key</code>, and <code>Delimiter</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type ListObjectVersionsOutput = z.infer<typeof ListObjectVersionsOutputSchema>

export const OptionalObjectAttributesSchema = z.literal('RestoreStatus')

export type OptionalObjectAttributes = z.infer<typeof OptionalObjectAttributesSchema>

export const MarkerSchema = z.string()

export type Marker = z.infer<typeof MarkerSchema>

export const NextMarkerSchema = z.string()

export type NextMarker = z.infer<typeof NextMarkerSchema>

export const ObjectStorageClassSchema = z.enum([
  'STANDARD',
  'REDUCED_REDUNDANCY',
  'GLACIER',
  'STANDARD_IA',
  'ONEZONE_IA',
  'INTELLIGENT_TIERING',
  'DEEP_ARCHIVE',
  'OUTPOSTS',
  'GLACIER_IR',
  'SNOW',
])

export type ObjectStorageClass = z.infer<typeof ObjectStorageClassSchema>

export const ObjectSchema = z
  .object({
    Key: z
      .intersection(
        ObjectKeySchema,
        z
          .any()
          .meta({
            description:
              'The name that you assign to an object. You use the object key to retrieve the object.',
          }),
      )
      .exactOptional(),
    LastModified: z
      .intersection(
        LastModifiedSchema,
        z.any().meta({ description: 'Creation date of the object.' }),
      )
      .exactOptional(),
    ETag: z
      .intersection(
        ETagSchema,
        z
          .any()
          .meta({
            description:
              '<p>The entity tag is a hash of the object. The ETag reflects changes only to the contents of an object, not its metadata. The ETag may or may not be an MD5 digest of the object data. Whether or not it is depends on how the object was created and how it is encrypted as described below:</p> <ul> <li> <p>Objects created by the PUT Object, POST Object, or Copy operation, or through the Amazon Web Services Management Console, and are encrypted by SSE-S3 or plaintext, have ETags that are an MD5 digest of their object data.</p> </li> <li> <p>Objects created by the PUT Object, POST Object, or Copy operation, or through the Amazon Web Services Management Console, and are encrypted by SSE-C or SSE-KMS, have ETags that are not an MD5 digest of their object data.</p> </li> <li> <p>If an object is created by either the Multipart Upload or Part Copy operation, the ETag is not an MD5 digest, regardless of the method of encryption. If an object is larger than 16 MB, the Amazon Web Services Management Console will upload or copy that object as a Multipart Upload, and therefore the ETag will not be an MD5 digest.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ChecksumAlgorithm: z
      .intersection(
        ChecksumAlgorithmListSchema,
        z
          .any()
          .meta({ description: 'The algorithm that was used to create a checksum of the object.' }),
      )
      .exactOptional(),
    Size: z
      .intersection(SizeSchema, z.any().meta({ description: 'Size in bytes of the object' }))
      .exactOptional(),
    StorageClass: z
      .intersection(
        ObjectStorageClassSchema,
        z.any().meta({ description: 'The class of storage used to store the object.' }),
      )
      .exactOptional(),
    Owner: z
      .intersection(OwnerSchema, z.any().meta({ description: 'The owner of the object' }))
      .exactOptional(),
    RestoreStatus: z
      .intersection(
        RestoreStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the restoration status of an object. Objects in certain storage classes must be restored before they can be retrieved. For more information about these storage classes and how to work with archived objects, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/archived-objects.html"> Working with archived objects</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object consists of data and its descriptive metadata.' })

export type Object = z.infer<typeof ObjectSchema>

export const ObjectListSchema = z.array(ObjectSchema)

export type ObjectList = z.infer<typeof ObjectListSchema>

export const ListObjectsOutputSchema = z
  .object({
    IsTruncated: z
      .intersection(
        IsTruncatedSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether Amazon S3 returned all of the results that satisfied the search criteria.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'Indicates where in the bucket listing begins. Marker is included in the response if it was sent with the request.',
          }),
      )
      .exactOptional(),
    NextMarker: z
      .intersection(
        NextMarkerSchema,
        z
          .any()
          .meta({
            description:
              '<p>When the response is truncated (the <code>IsTruncated</code> element value in the response is <code>true</code>), you can use the key name in this field as the <code>marker</code> parameter in the subsequent request to get the next set of objects. Amazon S3 lists objects in alphabetical order. </p> <note> <p>This element is returned only if you have the <code>delimiter</code> request parameter specified. If the response does not include the <code>NextMarker</code> element and it is truncated, you can use the value of the last <code>Key</code> element in the response as the <code>marker</code> parameter in the subsequent request to get the next set of object keys.</p> </note>',
          }),
      )
      .exactOptional(),
    Contents: z
      .intersection(
        ObjectListSchema,
        z.any().meta({ description: 'Metadata about each object returned.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(BucketNameSchema, z.any().meta({ description: 'The bucket name.' }))
      .exactOptional(),
    Prefix: z
      .intersection(
        PrefixSchema,
        z.any().meta({ description: 'Keys that begin with the indicated prefix.' }),
      )
      .exactOptional(),
    Delimiter: z
      .intersection(
        DelimiterSchema,
        z
          .any()
          .meta({
            description:
              'Causes keys that contain the same string between the prefix and the first occurrence of the delimiter to be rolled up into a single result element in the <code>CommonPrefixes</code> collection. These rolled-up keys are not returned elsewhere in the response. Each rolled-up result counts as only one return against the <code>MaxKeys</code> value.',
          }),
      )
      .exactOptional(),
    MaxKeys: z
      .intersection(
        MaxKeysSchema,
        z.any().meta({ description: 'The maximum number of keys returned in the response body.' }),
      )
      .exactOptional(),
    CommonPrefixes: z
      .intersection(
        CommonPrefixListSchema,
        z
          .any()
          .meta({
            description:
              '<p>All of the keys (up to 1,000) rolled up in a common prefix count as a single return when calculating the number of returns. </p> <p>A response can contain <code>CommonPrefixes</code> only if you specify a delimiter.</p> <p> <code>CommonPrefixes</code> contains all (if there are any) keys between <code>Prefix</code> and the next occurrence of the string specified by the delimiter.</p> <p> <code>CommonPrefixes</code> lists keys that act like subdirectories in the directory specified by <code>Prefix</code>.</p> <p>For example, if the prefix is <code>notes/</code> and the delimiter is a slash (<code>/</code>), as in <code>notes/summer/july</code>, the common prefix is <code>notes/summer/</code>. All of the keys that roll up into a common prefix count as a single return when calculating the number of returns.</p>',
          }),
      )
      .exactOptional(),
    EncodingType: z
      .intersection(
        EncodingTypeSchema,
        z
          .any()
          .meta({
            description: 'Encoding type used by Amazon S3 to encode object keys in the response.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type ListObjectsOutput = z.infer<typeof ListObjectsOutputSchema>

export const KeyCountSchema = z.int()

export type KeyCount = z.infer<typeof KeyCountSchema>

export const StartAfterSchema = z.string()

export type StartAfter = z.infer<typeof StartAfterSchema>

export const ListObjectsV2OutputSchema = z
  .object({
    IsTruncated: z
      .intersection(
        IsTruncatedSchema,
        z
          .any()
          .meta({
            description:
              'Set to <code>false</code> if all of the results were returned. Set to <code>true</code> if more keys are available to return. If the number of results exceeds that specified by <code>MaxKeys</code>, all of the results might not be returned.',
          }),
      )
      .exactOptional(),
    Contents: z
      .intersection(
        ObjectListSchema,
        z.any().meta({ description: 'Metadata about each object returned.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        BucketNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The bucket name.</p> <p>When using this action with an access point, you must direct requests to the access point hostname. The access point hostname takes the form <i>AccessPointName</i>-<i>AccountId</i>.s3-accesspoint.<i>Region</i>.amazonaws.com. When using this action with an access point through the Amazon Web Services SDKs, you provide the access point ARN in place of the bucket name. For more information about access point ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-access-points.html">Using access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>When you use this action with Amazon S3 on Outposts, you must direct requests to the S3 on Outposts hostname. The S3 on Outposts hostname takes the form <code> <i>AccessPointName</i>-<i>AccountId</i>.<i>outpostID</i>.s3-outposts.<i>Region</i>.amazonaws.com</code>. When you use this action with S3 on Outposts through the Amazon Web Services SDKs, you provide the Outposts access point ARN in place of the bucket name. For more information about S3 on Outposts ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3onOutposts.html">What is S3 on Outposts?</a> in the <i>Amazon S3 User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Prefix: z
      .intersection(
        PrefixSchema,
        z.any().meta({ description: ' Keys that begin with the indicated prefix.' }),
      )
      .exactOptional(),
    Delimiter: z
      .intersection(
        DelimiterSchema,
        z
          .any()
          .meta({
            description:
              'Causes keys that contain the same string between the <code>prefix</code> and the first occurrence of the delimiter to be rolled up into a single result element in the <code>CommonPrefixes</code> collection. These rolled-up keys are not returned elsewhere in the response. Each rolled-up result counts as only one return against the <code>MaxKeys</code> value.',
          }),
      )
      .exactOptional(),
    MaxKeys: z
      .intersection(
        MaxKeysSchema,
        z
          .any()
          .meta({
            description:
              'Sets the maximum number of keys returned in the response. By default, the action returns up to 1,000 key names. The response might contain fewer keys but will never contain more.',
          }),
      )
      .exactOptional(),
    CommonPrefixes: z
      .intersection(
        CommonPrefixListSchema,
        z
          .any()
          .meta({
            description:
              '<p>All of the keys (up to 1,000) rolled up into a common prefix count as a single return when calculating the number of returns.</p> <p>A response can contain <code>CommonPrefixes</code> only if you specify a delimiter.</p> <p> <code>CommonPrefixes</code> contains all (if there are any) keys between <code>Prefix</code> and the next occurrence of the string specified by a delimiter.</p> <p> <code>CommonPrefixes</code> lists keys that act like subdirectories in the directory specified by <code>Prefix</code>.</p> <p>For example, if the prefix is <code>notes/</code> and the delimiter is a slash (<code>/</code>) as in <code>notes/summer/july</code>, the common prefix is <code>notes/summer/</code>. All of the keys that roll up into a common prefix count as a single return when calculating the number of returns. </p>',
          }),
      )
      .exactOptional(),
    EncodingType: z
      .intersection(
        EncodingTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Encoding type used by Amazon S3 to encode object key names in the XML response.</p> <p>If you specify the <code>encoding-type</code> request parameter, Amazon S3 includes this element in the response, and returns encoded key name values in the following response elements:</p> <p> <code>Delimiter, Prefix, Key,</code> and <code>StartAfter</code>.</p>',
          }),
      )
      .exactOptional(),
    KeyCount: z
      .intersection(
        KeyCountSchema,
        z
          .any()
          .meta({
            description:
              ' <code>KeyCount</code> is the number of keys returned with this request. <code>KeyCount</code> will always be less than or equal to the <code>MaxKeys</code> field. For example, if you ask for 50 keys, your result will include 50 keys or fewer.',
          }),
      )
      .exactOptional(),
    ContinuationToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              ' If <code>ContinuationToken</code> was sent with the request, it is included in the response.',
          }),
      )
      .exactOptional(),
    NextContinuationToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' <code>NextContinuationToken</code> is sent when <code>isTruncated</code> is true, which means there are more keys in the bucket that can be listed. The next list requests to Amazon S3 can be continued with this <code>NextContinuationToken</code>. <code>NextContinuationToken</code> is obfuscated and is not a real key',
          }),
      )
      .exactOptional(),
    StartAfter: z
      .intersection(
        StartAfterSchema,
        z
          .any()
          .meta({
            description: 'If StartAfter was sent with the request, it is included in the response.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type ListObjectsV2Output = z.infer<typeof ListObjectsV2OutputSchema>

export const PartSchema = z
  .object({
    PartNumber: z
      .intersection(
        PartNumberSchema,
        z
          .any()
          .meta({
            description:
              'Part number identifying the part. This is a positive integer between 1 and 10,000.',
          }),
      )
      .exactOptional(),
    LastModified: z
      .intersection(
        LastModifiedSchema,
        z.any().meta({ description: 'Date and time at which the part was uploaded.' }),
      )
      .exactOptional(),
    ETag: z
      .intersection(
        ETagSchema,
        z.any().meta({ description: 'Entity tag returned when the part was uploaded.' }),
      )
      .exactOptional(),
    Size: z
      .intersection(
        SizeSchema,
        z.any().meta({ description: 'Size in bytes of the uploaded part data.' }),
      )
      .exactOptional(),
    ChecksumCRC32: z
      .intersection(
        ChecksumCRC32Schema,
        z
          .any()
          .meta({
            description:
              'This header can be used as a data integrity check to verify that the data received is the same data that was originally sent. This header specifies the base64-encoded, 32-bit CRC32 checksum of the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html">Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumCRC32C: z
      .intersection(
        ChecksumCRC32CSchema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumSHA1: z
      .intersection(
        ChecksumSHA1Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumSHA256: z
      .intersection(
        ChecksumSHA256Schema,
        z
          .any()
          .meta({
            description:
              'This header can be used as a data integrity check to verify that the data received is the same data that was originally sent. This header specifies the base64-encoded, 256-bit SHA-256 digest of the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html">Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Container for elements related to a part.' })

export type Part = z.infer<typeof PartSchema>

export const PartsSchema = z.array(PartSchema)

export type Parts = z.infer<typeof PartsSchema>

export const ListPartsOutputSchema = z
  .object({
    Bucket: z
      .intersection(
        BucketNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the bucket to which the multipart upload was initiated. Does not return the access point ARN or access point alias if used.',
          }),
      )
      .exactOptional(),
    Key: z
      .intersection(
        ObjectKeySchema,
        z.any().meta({ description: 'Object key for which the multipart upload was initiated.' }),
      )
      .exactOptional(),
    UploadId: z
      .intersection(
        MultipartUploadIdSchema,
        z
          .any()
          .meta({
            description: 'Upload ID identifying the multipart upload whose parts are being listed.',
          }),
      )
      .exactOptional(),
    PartNumberMarker: z
      .intersection(
        PartNumberMarkerSchema,
        z
          .any()
          .meta({
            description:
              'When a list is truncated, this element specifies the last part in the list, as well as the value to use for the part-number-marker request parameter in a subsequent request.',
          }),
      )
      .exactOptional(),
    NextPartNumberMarker: z
      .intersection(
        NextPartNumberMarkerSchema,
        z
          .any()
          .meta({
            description:
              'When a list is truncated, this element specifies the last part in the list, as well as the value to use for the <code>part-number-marker</code> request parameter in a subsequent request.',
          }),
      )
      .exactOptional(),
    MaxParts: z
      .intersection(
        MaxPartsSchema,
        z.any().meta({ description: 'Maximum number of parts that were allowed in the response.' }),
      )
      .exactOptional(),
    IsTruncated: z
      .intersection(
        IsTruncatedSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates whether the returned list of parts is truncated. A true value indicates that the list was truncated. A list can be truncated if the number of parts exceeds the limit returned in the MaxParts element.',
          }),
      )
      .exactOptional(),
    Parts: z
      .intersection(
        PartsSchema,
        z
          .any()
          .meta({
            description:
              ' Container for elements related to a particular part. A response can contain zero or more <code>Part</code> elements.',
          }),
      )
      .exactOptional(),
    Initiator: z
      .intersection(
        InitiatorSchema,
        z
          .any()
          .meta({
            description:
              'Container element that identifies who initiated the multipart upload. If the initiator is an Amazon Web Services account, this element provides the same information as the <code>Owner</code> element. If the initiator is an IAM User, this element provides the user ARN and display name.',
          }),
      )
      .exactOptional(),
    Owner: z
      .intersection(
        OwnerSchema,
        z
          .any()
          .meta({
            description:
              ' Container element that identifies the object owner, after the object is created. If multipart upload is initiated by an IAM user, this element provides the parent account ID and display name.',
          }),
      )
      .exactOptional(),
    StorageClass: z
      .intersection(
        StorageClassSchema,
        z
          .any()
          .meta({
            description:
              'Class of storage (STANDARD or REDUCED_REDUNDANCY) used to store the uploaded object.',
          }),
      )
      .exactOptional(),
    ChecksumAlgorithm: z
      .intersection(
        ChecksumAlgorithmSchema,
        z
          .any()
          .meta({ description: 'The algorithm that was used to create a checksum of the object.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type ListPartsOutput = z.infer<typeof ListPartsOutputSchema>

export const MFADeleteSchema = z.enum(['Enabled', 'Disabled'])

export type MFADelete = z.infer<typeof MFADeleteSchema>

export const PutObjectOutputSchema = z
  .object({})
  .meta({
    examples: [
      { ETag: '"6805f2cfc46c0f04559748bb039d69ae"', VersionId: 'Kirh.unyZwjQ69YxcQLA8z4F5j3kJJKr' },
    ],
  })

export type PutObjectOutput = z.infer<typeof PutObjectOutputSchema>

export const PutObjectAclOutputSchema = z.object({}).meta({ examples: [{}] })

export type PutObjectAclOutput = z.infer<typeof PutObjectAclOutputSchema>

export const PutObjectLegalHoldOutputSchema = z.object({})

export type PutObjectLegalHoldOutput = z.infer<typeof PutObjectLegalHoldOutputSchema>

export const PutObjectLockConfigurationOutputSchema = z.object({})

export type PutObjectLockConfigurationOutput = z.infer<
  typeof PutObjectLockConfigurationOutputSchema
>

export const PutObjectRetentionOutputSchema = z.object({})

export type PutObjectRetentionOutput = z.infer<typeof PutObjectRetentionOutputSchema>

export const PutObjectTaggingOutputSchema = z.object({}).meta({ examples: [{ VersionId: 'null' }] })

export type PutObjectTaggingOutput = z.infer<typeof PutObjectTaggingOutputSchema>

export const RestoreObjectOutputSchema = z.object({}).meta({ examples: [{}] })

export type RestoreObjectOutput = z.infer<typeof RestoreObjectOutputSchema>

export const TierSchema = z.enum(['Standard', 'Bulk', 'Expedited'])

export type Tier = z.infer<typeof TierSchema>

export const GlacierJobParametersSchema = z
  .object({
    Tier: z.intersection(
      TierSchema,
      z.any().meta({ description: 'Retrieval tier at which the restore will be processed.' }),
    ),
  })
  .meta({ description: 'Container for S3 Glacier job parameters.' })

export type GlacierJobParameters = z.infer<typeof GlacierJobParametersSchema>

export const RestoreRequestTypeSchema = z.literal('SELECT')

export type RestoreRequestType = z.infer<typeof RestoreRequestTypeSchema>

export const DescriptionSchema = z.string()

export type Description = z.infer<typeof DescriptionSchema>

export const FileHeaderInfoSchema = z.enum(['USE', 'IGNORE', 'NONE'])

export type FileHeaderInfo = z.infer<typeof FileHeaderInfoSchema>

export const CommentsSchema = z.string()

export type Comments = z.infer<typeof CommentsSchema>

export const QuoteEscapeCharacterSchema = z.string()

export type QuoteEscapeCharacter = z.infer<typeof QuoteEscapeCharacterSchema>

export const RecordDelimiterSchema = z.string()

export type RecordDelimiter = z.infer<typeof RecordDelimiterSchema>

export const FieldDelimiterSchema = z.string()

export type FieldDelimiter = z.infer<typeof FieldDelimiterSchema>

export const QuoteCharacterSchema = z.string()

export type QuoteCharacter = z.infer<typeof QuoteCharacterSchema>

export const AllowQuotedRecordDelimiterSchema = z.boolean()

export type AllowQuotedRecordDelimiter = z.infer<typeof AllowQuotedRecordDelimiterSchema>

export const CSVInputSchema = z
  .object({
    FileHeaderInfo: z
      .intersection(
        FileHeaderInfoSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the first line of input. Valid values are:</p> <ul> <li> <p> <code>NONE</code>: First line is not a header.</p> </li> <li> <p> <code>IGNORE</code>: First line is a header, but you can\'t use the header values to indicate the column in an expression. You can use column position (such as _1, _2, …) to indicate the column (<code>SELECT s._1 FROM OBJECT s</code>).</p> </li> <li> <p> <code>Use</code>: First line is a header, and you can use the header value to identify a column in an expression (<code>SELECT "name" FROM OBJECT</code>). </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Comments: z
      .intersection(
        CommentsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A single character used to indicate that a row should be ignored when the character is present at the start of that row. You can specify any character to indicate a comment line. The default character is <code>#</code>.</p> <p>Default: <code>#</code> </p>',
          }),
      )
      .exactOptional(),
    QuoteEscapeCharacter: z
      .intersection(
        QuoteEscapeCharacterSchema,
        z
          .any()
          .meta({
            description:
              'A single character used for escaping the quotation mark character inside an already escaped value. For example, the value <code>""" a , b """</code> is parsed as <code>" a , b "</code>.',
          }),
      )
      .exactOptional(),
    RecordDelimiter: z
      .intersection(
        RecordDelimiterSchema,
        z
          .any()
          .meta({
            description:
              'A single character used to separate individual records in the input. Instead of the default value, you can specify an arbitrary delimiter.',
          }),
      )
      .exactOptional(),
    FieldDelimiter: z
      .intersection(
        FieldDelimiterSchema,
        z
          .any()
          .meta({
            description:
              'A single character used to separate individual fields in a record. You can specify an arbitrary delimiter.',
          }),
      )
      .exactOptional(),
    QuoteCharacter: z
      .intersection(
        QuoteCharacterSchema,
        z
          .any()
          .meta({
            description:
              '<p>A single character used for escaping when the field delimiter is part of the value. For example, if the value is <code>a, b</code>, Amazon S3 wraps this field value in quotation marks, as follows: <code>" a , b "</code>.</p> <p>Type: String</p> <p>Default: <code>"</code> </p> <p>Ancestors: <code>CSV</code> </p>',
          }),
      )
      .exactOptional(),
    AllowQuotedRecordDelimiter: z
      .intersection(
        AllowQuotedRecordDelimiterSchema,
        z
          .any()
          .meta({
            description:
              'Specifies that CSV field values may contain quoted record delimiters and such records should be allowed. Default value is FALSE. Setting this value to TRUE may lower performance.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes how an uncompressed comma-separated values (CSV)-formatted input object is formatted.',
  })

export type CSVInput = z.infer<typeof CSVInputSchema>

export const CompressionTypeSchema = z.enum(['NONE', 'GZIP', 'BZIP2'])

export type CompressionType = z.infer<typeof CompressionTypeSchema>

export const JSONTypeSchema = z.enum(['DOCUMENT', 'LINES'])

export type JSONType = z.infer<typeof JSONTypeSchema>

export const JSONInputSchema = z
  .object({
    Type: z
      .intersection(
        JSONTypeSchema,
        z.any().meta({ description: 'The type of JSON. Valid values: Document, Lines.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Specifies JSON as object's input serialization format." })

export type JSONInput = z.infer<typeof JSONInputSchema>

export const ParquetInputSchema = z.object({}).meta({ description: 'Container for Parquet.' })

export type ParquetInput = z.infer<typeof ParquetInputSchema>

export const InputSerializationSchema = z
  .object({
    CSV: z
      .intersection(
        CSVInputSchema,
        z.any().meta({ description: 'Describes the serialization of a CSV-encoded object.' }),
      )
      .exactOptional(),
    CompressionType: z
      .intersection(
        CompressionTypeSchema,
        z
          .any()
          .meta({
            description:
              "Specifies object's compression format. Valid values: NONE, GZIP, BZIP2. Default Value: NONE.",
          }),
      )
      .exactOptional(),
    JSON: z
      .intersection(
        JSONInputSchema,
        z.any().meta({ description: "Specifies JSON as object's input serialization format." }),
      )
      .exactOptional(),
    Parquet: z
      .intersection(
        ParquetInputSchema,
        z.any().meta({ description: "Specifies Parquet as object's input serialization format." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the serialization format of the object.' })

export type InputSerialization = z.infer<typeof InputSerializationSchema>

export const ExpressionTypeSchema = z.literal('SQL')

export type ExpressionType = z.infer<typeof ExpressionTypeSchema>

export const ExpressionSchema = z.string()

export type Expression = z.infer<typeof ExpressionSchema>

export const QuoteFieldsSchema = z.enum(['ALWAYS', 'ASNEEDED'])

export type QuoteFields = z.infer<typeof QuoteFieldsSchema>

export const CSVOutputSchema = z
  .object({
    QuoteFields: z
      .intersection(
        QuoteFieldsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether to use quotation marks around output fields. </p> <ul> <li> <p> <code>ALWAYS</code>: Always use quotation marks for output fields.</p> </li> <li> <p> <code>ASNEEDED</code>: Use quotation marks for output fields when needed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    QuoteEscapeCharacter: z
      .intersection(
        QuoteEscapeCharacterSchema,
        z
          .any()
          .meta({
            description:
              'The single character used for escaping the quote character inside an already escaped value.',
          }),
      )
      .exactOptional(),
    RecordDelimiter: z
      .intersection(
        RecordDelimiterSchema,
        z
          .any()
          .meta({
            description:
              'A single character used to separate individual records in the output. Instead of the default value, you can specify an arbitrary delimiter.',
          }),
      )
      .exactOptional(),
    FieldDelimiter: z
      .intersection(
        FieldDelimiterSchema,
        z
          .any()
          .meta({
            description:
              'The value used to separate individual fields in a record. You can specify an arbitrary delimiter.',
          }),
      )
      .exactOptional(),
    QuoteCharacter: z
      .intersection(
        QuoteCharacterSchema,
        z
          .any()
          .meta({
            description:
              'A single character used for escaping when the field delimiter is part of the value. For example, if the value is <code>a, b</code>, Amazon S3 wraps this field value in quotation marks, as follows: <code>" a , b "</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes how uncompressed comma-separated values (CSV)-formatted results are formatted.',
  })

export type CSVOutput = z.infer<typeof CSVOutputSchema>

export const JSONOutputSchema = z
  .object({
    RecordDelimiter: z
      .intersection(
        RecordDelimiterSchema,
        z
          .any()
          .meta({
            description:
              "The value used to separate individual records in the output. If no value is specified, Amazon S3 uses a newline character ('\\n').",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Specifies JSON as request's output serialization format." })

export type JSONOutput = z.infer<typeof JSONOutputSchema>

export const OutputSerializationSchema = z
  .object({
    CSV: z
      .intersection(
        CSVOutputSchema,
        z.any().meta({ description: 'Describes the serialization of CSV-encoded Select results.' }),
      )
      .exactOptional(),
    JSON: z
      .intersection(
        JSONOutputSchema,
        z.any().meta({ description: "Specifies JSON as request's output serialization format." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes how results of the Select job are serialized.' })

export type OutputSerialization = z.infer<typeof OutputSerializationSchema>

export const SelectParametersSchema = z
  .object({
    InputSerialization: z.intersection(
      InputSerializationSchema,
      z.any().meta({ description: 'Describes the serialization format of the object.' }),
    ),
    ExpressionType: z.intersection(
      ExpressionTypeSchema,
      z.any().meta({ description: 'The type of the provided expression (for example, SQL).' }),
    ),
    Expression: z.intersection(
      ExpressionSchema,
      z.any().meta({ description: 'The expression that is used to query the object.' }),
    ),
    OutputSerialization: z.intersection(
      OutputSerializationSchema,
      z.any().meta({ description: 'Describes how the results of the Select job are serialized.' }),
    ),
  })
  .meta({ description: 'Describes the parameters for Select job types.' })

export type SelectParameters = z.infer<typeof SelectParametersSchema>

export const LocationPrefixSchema = z.string()

export type LocationPrefix = z.infer<typeof LocationPrefixSchema>

export const KMSContextSchema = z.string()

export type KMSContext = z.infer<typeof KMSContextSchema>

export const EncryptionSchema = z
  .object({
    EncryptionType: z.intersection(
      ServerSideEncryptionSchema,
      z
        .any()
        .meta({
          description:
            'The server-side encryption algorithm used when storing job results in Amazon S3 (for example, AES256, <code>aws:kms</code>).',
        }),
    ),
    KMSKeyId: z
      .intersection(
        SSEKMSKeyIdSchema,
        z
          .any()
          .meta({
            description:
              'If the encryption type is <code>aws:kms</code>, this optional value specifies the ID of the symmetric encryption customer managed key to use for encryption of job results. Amazon S3 only supports symmetric encryption KMS keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Asymmetric keys in KMS</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    KMSContext: z
      .intersection(
        KMSContextSchema,
        z
          .any()
          .meta({
            description:
              'If the encryption type is <code>aws:kms</code>, this optional value can be used to specify the encryption context for the restore results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the type of server-side encryption used.' })

export type Encryption = z.infer<typeof EncryptionSchema>

export const ObjectCannedACLSchema = z.enum([
  'private',
  'public-read',
  'public-read-write',
  'authenticated-read',
  'aws-exec-read',
  'bucket-owner-read',
  'bucket-owner-full-control',
])

export type ObjectCannedACL = z.infer<typeof ObjectCannedACLSchema>

export const TaggingSchema = z
  .object({
    TagSet: z.intersection(
      TagSetSchema,
      z.any().meta({ description: 'A collection for a set of tags' }),
    ),
  })
  .meta({ description: 'Container for <code>TagSet</code> elements.' })

export type Tagging = z.infer<typeof TaggingSchema>

export const MetadataKeySchema = z.string()

export type MetadataKey = z.infer<typeof MetadataKeySchema>

export const MetadataEntrySchema = z
  .object({
    Name: z
      .intersection(MetadataKeySchema, z.any().meta({ description: 'Name of the object.' }))
      .exactOptional(),
    Value: z
      .intersection(MetadataValueSchema, z.any().meta({ description: 'Value of the object.' }))
      .exactOptional(),
  })
  .meta({ description: 'A metadata key-value pair to store with an object.' })

export type MetadataEntry = z.infer<typeof MetadataEntrySchema>

export const UserMetadataSchema = z.array(z.intersection(MetadataEntrySchema, z.any()))

export type UserMetadata = z.infer<typeof UserMetadataSchema>

export const S3LocationSchema = z
  .object({
    BucketName: z.intersection(
      BucketNameSchema,
      z
        .any()
        .meta({ description: 'The name of the bucket where the restore results will be placed.' }),
    ),
    Prefix: z.intersection(
      LocationPrefixSchema,
      z
        .any()
        .meta({
          description: 'The prefix that is prepended to the restore results for this request.',
        }),
    ),
    Encryption: EncryptionSchema.exactOptional(),
    CannedACL: z
      .intersection(
        ObjectCannedACLSchema,
        z.any().meta({ description: 'The canned ACL to apply to the restore results.' }),
      )
      .exactOptional(),
    AccessControlList: z
      .intersection(
        GrantsSchema,
        z
          .any()
          .meta({ description: 'A list of grants that control access to the staged results.' }),
      )
      .exactOptional(),
    Tagging: z
      .intersection(
        TaggingSchema,
        z.any().meta({ description: 'The tag-set that is applied to the restore results.' }),
      )
      .exactOptional(),
    UserMetadata: z
      .intersection(
        UserMetadataSchema,
        z
          .any()
          .meta({ description: 'A list of metadata to store with the restore results in S3.' }),
      )
      .exactOptional(),
    StorageClass: z
      .intersection(
        StorageClassSchema,
        z.any().meta({ description: 'The class of storage used to store the restore results.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an Amazon S3 location that will receive the results of the restore request.',
  })

export type S3Location = z.infer<typeof S3LocationSchema>

export const OutputLocationSchema = z
  .object({
    S3: z
      .intersection(
        S3LocationSchema,
        z
          .any()
          .meta({
            description:
              'Describes an S3 location that will receive the results of the restore request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Describes the location where the restore job's output is stored." })

export type OutputLocation = z.infer<typeof OutputLocationSchema>

export const ObjectAlreadyInActiveTierErrorSchema = z.any()

export type ObjectAlreadyInActiveTierError = z.infer<typeof ObjectAlreadyInActiveTierErrorSchema>

export const RecordsEventSchema = z
  .object({
    Payload: z
      .intersection(
        BodySchema,
        z.any().meta({ description: 'The byte array of partial, one or more result records.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The container for the records event.' })

export type RecordsEvent = z.infer<typeof RecordsEventSchema>

export const BytesScannedSchema = z.int()

export type BytesScanned = z.infer<typeof BytesScannedSchema>

export const BytesProcessedSchema = z.int()

export type BytesProcessed = z.infer<typeof BytesProcessedSchema>

export const BytesReturnedSchema = z.int()

export type BytesReturned = z.infer<typeof BytesReturnedSchema>

export const StatsSchema = z
  .object({
    BytesScanned: z
      .intersection(
        BytesScannedSchema,
        z.any().meta({ description: 'The total number of object bytes scanned.' }),
      )
      .exactOptional(),
    BytesProcessed: z
      .intersection(
        BytesProcessedSchema,
        z.any().meta({ description: 'The total number of uncompressed object bytes processed.' }),
      )
      .exactOptional(),
    BytesReturned: z
      .intersection(
        BytesReturnedSchema,
        z
          .any()
          .meta({ description: 'The total number of bytes of records payload data returned.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Container for the stats details.' })

export type Stats = z.infer<typeof StatsSchema>

export const StatsEventSchema = z
  .object({
    Details: z
      .intersection(StatsSchema, z.any().meta({ description: 'The Stats event details.' }))
      .exactOptional(),
  })
  .meta({ description: 'Container for the Stats Event.' })

export type StatsEvent = z.infer<typeof StatsEventSchema>

export const ProgressSchema = z
  .object({
    BytesScanned: z
      .intersection(
        BytesScannedSchema,
        z.any().meta({ description: 'The current number of object bytes scanned.' }),
      )
      .exactOptional(),
    BytesProcessed: z
      .intersection(
        BytesProcessedSchema,
        z.any().meta({ description: 'The current number of uncompressed object bytes processed.' }),
      )
      .exactOptional(),
    BytesReturned: z
      .intersection(
        BytesReturnedSchema,
        z
          .any()
          .meta({ description: 'The current number of bytes of records payload data returned.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This data type contains information about progress of an operation.' })

export type Progress = z.infer<typeof ProgressSchema>

export const ProgressEventSchema = z
  .object({
    Details: z
      .intersection(ProgressSchema, z.any().meta({ description: 'The Progress event details.' }))
      .exactOptional(),
  })
  .meta({
    description: 'This data type contains information about the progress event of an operation.',
  })

export type ProgressEvent = z.infer<typeof ProgressEventSchema>

export const ContinuationEventSchema = z.object({}).meta({ description: '<p/>' })

export type ContinuationEvent = z.infer<typeof ContinuationEventSchema>

export const EndEventSchema = z
  .object({})
  .meta({
    description:
      'A message that indicates the request is complete and no more messages will be sent. You should not assume that the request is complete until the client receives an <code>EndEvent</code>.',
  })

export type EndEvent = z.infer<typeof EndEventSchema>

export const SelectObjectContentEventStreamSchema = z
  .object({
    Records: z
      .intersection(RecordsEventSchema, z.any().meta({ description: 'The Records Event.' }))
      .exactOptional(),
    Stats: z
      .intersection(StatsEventSchema, z.any().meta({ description: 'The Stats Event.' }))
      .exactOptional(),
    Progress: z
      .intersection(ProgressEventSchema, z.any().meta({ description: 'The Progress Event.' }))
      .exactOptional(),
    Cont: z
      .intersection(
        ContinuationEventSchema,
        z.any().meta({ description: 'The Continuation Event.' }),
      )
      .exactOptional(),
    End: z
      .intersection(EndEventSchema, z.any().meta({ description: 'The End Event.' }))
      .exactOptional(),
  })
  .meta({ description: 'The container for selecting objects from a content event stream.' })

export type SelectObjectContentEventStream = z.infer<typeof SelectObjectContentEventStreamSchema>

export const SelectObjectContentOutputSchema = z.object({
  Payload: z
    .intersection(
      SelectObjectContentEventStreamSchema,
      z.any().meta({ description: 'The array of results.' }),
    )
    .exactOptional(),
})

export type SelectObjectContentOutput = z.infer<typeof SelectObjectContentOutputSchema>

export const EnableRequestProgressSchema = z.boolean()

export type EnableRequestProgress = z.infer<typeof EnableRequestProgressSchema>

export const StartSchema = z.int()

export type Start = z.infer<typeof StartSchema>

export const EndSchema = z.int()

export type End = z.infer<typeof EndSchema>

export const UploadPartOutputSchema = z
  .object({})
  .meta({ examples: [{ ETag: '"d8c2eafd90c266e19ab9dcacc479f8af"' }] })

export type UploadPartOutput = z.infer<typeof UploadPartOutputSchema>

export const CopyPartResultSchema = z
  .object({
    ETag: z
      .intersection(ETagSchema, z.any().meta({ description: 'Entity tag of the object.' }))
      .exactOptional(),
    LastModified: z
      .intersection(
        LastModifiedSchema,
        z.any().meta({ description: 'Date and time at which the object was uploaded.' }),
      )
      .exactOptional(),
    ChecksumCRC32: z
      .intersection(
        ChecksumCRC32Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumCRC32C: z
      .intersection(
        ChecksumCRC32CSchema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumSHA1: z
      .intersection(
        ChecksumSHA1Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    ChecksumSHA256: z
      .intersection(
        ChecksumSHA256Schema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Container for all response elements.' })

export type CopyPartResult = z.infer<typeof CopyPartResultSchema>

export const UploadPartCopyOutputSchema = z
  .object({
    CopyPartResult: z
      .intersection(
        CopyPartResultSchema,
        z.any().meta({ description: 'Container for all response elements.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        CopyPartResult: {
          ETag: '"b0c6f0e7e054ab8fa2536a2677f8734d"',
          LastModified: '2016-12-29T21:24:43.000Z',
        },
      },
    ],
  })

export type UploadPartCopyOutput = z.infer<typeof UploadPartCopyOutputSchema>

export const AbortDateSchema = z.iso.datetime({ offset: true })

export type AbortDate = z.infer<typeof AbortDateSchema>

export const RequestChargedSchema = z
  .literal('requester')
  .meta({
    description:
      'If present, indicates that the requester was successfully charged for the request.',
  })

export type RequestCharged = z.infer<typeof RequestChargedSchema>

export const RequestPayerSchema = z
  .literal('requester')
  .meta({
    description:
      'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
  })

export type RequestPayer = z.infer<typeof RequestPayerSchema>

export const AbortMultipartUploadRequestSchema = z.object({})

export type AbortMultipartUploadRequest = z.infer<typeof AbortMultipartUploadRequestSchema>

export const AbortRuleIdSchema = z.string()

export type AbortRuleId = z.infer<typeof AbortRuleIdSchema>

export const AccelerateConfigurationSchema = z
  .object({
    Status: z
      .intersection(
        BucketAccelerateStatusSchema,
        z.any().meta({ description: 'Specifies the transfer acceleration status of the bucket.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configures the transfer acceleration state for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/transfer-acceleration.html">Amazon S3 Transfer Acceleration</a> in the <i>Amazon S3 User Guide</i>.',
  })

export type AccelerateConfiguration = z.infer<typeof AccelerateConfigurationSchema>

export const AcceptRangesSchema = z.string()

export type AcceptRanges = z.infer<typeof AcceptRangesSchema>

export const AccessControlPolicySchema = z
  .object({
    Grants: z
      .intersection(GrantsSchema, z.any().meta({ description: 'A list of grants.' }))
      .exactOptional(),
    Owner: z
      .intersection(
        OwnerSchema,
        z.any().meta({ description: "Container for the bucket owner's display name and ID." }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the elements that set the ACL permissions for an object per grantee.',
  })

export type AccessControlPolicy = z.infer<typeof AccessControlPolicySchema>

export const ArchiveStatusSchema = z.enum(['ARCHIVE_ACCESS', 'DEEP_ARCHIVE_ACCESS'])

export type ArchiveStatus = z.infer<typeof ArchiveStatusSchema>

export const BucketCannedACLSchema = z.enum([
  'private',
  'public-read',
  'public-read-write',
  'authenticated-read',
])

export type BucketCannedACL = z.infer<typeof BucketCannedACLSchema>

export const BucketLifecycleConfigurationSchema = z
  .object({
    Rules: z.intersection(
      LifecycleRulesSchema,
      z
        .any()
        .meta({ description: 'A lifecycle rule for individual objects in an Amazon S3 bucket.' }),
    ),
  })
  .meta({
    description:
      'Specifies the lifecycle configuration for objects in an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lifecycle-mgmt.html">Object Lifecycle Management</a> in the <i>Amazon S3 User Guide</i>.',
  })

export type BucketLifecycleConfiguration = z.infer<typeof BucketLifecycleConfigurationSchema>

export const BucketLoggingStatusSchema = z
  .object({ LoggingEnabled: LoggingEnabledSchema.exactOptional() })
  .meta({ description: 'Container for logging status information.' })

export type BucketLoggingStatus = z.infer<typeof BucketLoggingStatusSchema>

export const BypassGovernanceRetentionSchema = z.boolean()

export type BypassGovernanceRetention = z.infer<typeof BypassGovernanceRetentionSchema>

export const CORSConfigurationSchema = z
  .object({
    CORSRules: z.intersection(
      CORSRulesSchema,
      z
        .any()
        .meta({
          description:
            'A set of origins and methods (cross-origin access that you want to allow). You can add up to 100 rules to the configuration.',
        }),
    ),
  })
  .meta({
    description:
      'Describes the cross-origin access configuration for objects in an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/cors.html">Enabling Cross-Origin Resource Sharing</a> in the <i>Amazon S3 User Guide</i>.',
  })

export type CORSConfiguration = z.infer<typeof CORSConfigurationSchema>

export const CacheControlSchema = z.string()

export type CacheControl = z.infer<typeof CacheControlSchema>

export const ChecksumModeSchema = z.literal('ENABLED')

export type ChecksumMode = z.infer<typeof ChecksumModeSchema>

export const ExpirationSchema = z.string()

export type Expiration = z.infer<typeof ExpirationSchema>

export const CompletedMultipartUploadSchema = z
  .object({
    Parts: z
      .intersection(
        CompletedPartListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Array of CompletedPart data types.</p> <p>If you do not supply a valid <code>Part</code> with your request, the service sends back an HTTP 400 response.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The container for the completed multipart upload details.' })

export type CompletedMultipartUpload = z.infer<typeof CompletedMultipartUploadSchema>

export const SSECustomerAlgorithmSchema = z.string()

export type SSECustomerAlgorithm = z.infer<typeof SSECustomerAlgorithmSchema>

export const SSECustomerKeySchema = z.string()

export type SSECustomerKey = z.infer<typeof SSECustomerKeySchema>

export const SSECustomerKeyMD5Schema = z.string()

export type SSECustomerKeyMD5 = z.infer<typeof SSECustomerKeyMD5Schema>

export const CompleteMultipartUploadRequestSchema = z.object({
  MultipartUpload: z
    .intersection(
      CompletedMultipartUploadSchema,
      z.any().meta({ description: 'The container for the multipart upload request information.' }),
    )
    .exactOptional(),
})

export type CompleteMultipartUploadRequest = z.infer<typeof CompleteMultipartUploadRequestSchema>

export const ConfirmRemoveSelfBucketAccessSchema = z.boolean()

export type ConfirmRemoveSelfBucketAccess = z.infer<typeof ConfirmRemoveSelfBucketAccessSchema>

export const ContentDispositionSchema = z.string()

export type ContentDisposition = z.infer<typeof ContentDispositionSchema>

export const ContentEncodingSchema = z.string()

export type ContentEncoding = z.infer<typeof ContentEncodingSchema>

export const ContentLanguageSchema = z.string()

export type ContentLanguage = z.infer<typeof ContentLanguageSchema>

export const ContentLengthSchema = z.int()

export type ContentLength = z.infer<typeof ContentLengthSchema>

export const ContentMD5Schema = z.string()

export type ContentMD5 = z.infer<typeof ContentMD5Schema>

export const ContentRangeSchema = z.string()

export type ContentRange = z.infer<typeof ContentRangeSchema>

export const ContentTypeSchema = z.string()

export type ContentType = z.infer<typeof ContentTypeSchema>

export const CopySourceVersionIdSchema = z.string()

export type CopySourceVersionId = z.infer<typeof CopySourceVersionIdSchema>

export const SSEKMSEncryptionContextSchema = z.string()

export type SSEKMSEncryptionContext = z.infer<typeof SSEKMSEncryptionContextSchema>

export const CopySourceSchema = z.string().regex(/\/.+\/.+/)

export type CopySource = z.infer<typeof CopySourceSchema>

export const CopySourceIfMatchSchema = z.string()

export type CopySourceIfMatch = z.infer<typeof CopySourceIfMatchSchema>

export const CopySourceIfModifiedSinceSchema = z.iso.datetime({ offset: true })

export type CopySourceIfModifiedSince = z.infer<typeof CopySourceIfModifiedSinceSchema>

export const CopySourceIfNoneMatchSchema = z.string()

export type CopySourceIfNoneMatch = z.infer<typeof CopySourceIfNoneMatchSchema>

export const CopySourceIfUnmodifiedSinceSchema = z.iso.datetime({ offset: true })

export type CopySourceIfUnmodifiedSince = z.infer<typeof CopySourceIfUnmodifiedSinceSchema>

export const ExpiresSchema = z.iso.datetime({ offset: true })

export type Expires = z.infer<typeof ExpiresSchema>

export const GrantFullControlSchema = z.string()

export type GrantFullControl = z.infer<typeof GrantFullControlSchema>

export const GrantReadSchema = z.string()

export type GrantRead = z.infer<typeof GrantReadSchema>

export const GrantReadACPSchema = z.string()

export type GrantReadACP = z.infer<typeof GrantReadACPSchema>

export const GrantWriteACPSchema = z.string()

export type GrantWriteACP = z.infer<typeof GrantWriteACPSchema>

export const MetadataDirectiveSchema = z.enum(['COPY', 'REPLACE'])

export type MetadataDirective = z.infer<typeof MetadataDirectiveSchema>

export const TaggingDirectiveSchema = z.enum(['COPY', 'REPLACE'])

export type TaggingDirective = z.infer<typeof TaggingDirectiveSchema>

export const WebsiteRedirectLocationSchema = z.string()

export type WebsiteRedirectLocation = z.infer<typeof WebsiteRedirectLocationSchema>

export const CopySourceSSECustomerAlgorithmSchema = z.string()

export type CopySourceSSECustomerAlgorithm = z.infer<typeof CopySourceSSECustomerAlgorithmSchema>

export const CopySourceSSECustomerKeySchema = z.string()

export type CopySourceSSECustomerKey = z.infer<typeof CopySourceSSECustomerKeySchema>

export const CopySourceSSECustomerKeyMD5Schema = z.string()

export type CopySourceSSECustomerKeyMD5 = z.infer<typeof CopySourceSSECustomerKeyMD5Schema>

export const TaggingHeaderSchema = z.string()

export type TaggingHeader = z.infer<typeof TaggingHeaderSchema>

export const ObjectLockModeSchema = z.enum(['GOVERNANCE', 'COMPLIANCE'])

export type ObjectLockMode = z.infer<typeof ObjectLockModeSchema>

export const ObjectLockRetainUntilDateSchema = z.iso.datetime({ offset: true })

export type ObjectLockRetainUntilDate = z.infer<typeof ObjectLockRetainUntilDateSchema>

export const CopyObjectRequestSchema = z.object({
  Metadata: z
    .intersection(
      MetadataSchema,
      z.any().meta({ description: 'A map of metadata to store with the object in S3.' }),
    )
    .exactOptional(),
})

export type CopyObjectRequest = z.infer<typeof CopyObjectRequestSchema>

export const CopySourceRangeSchema = z.string()

export type CopySourceRange = z.infer<typeof CopySourceRangeSchema>

export const CreateBucketConfigurationSchema = z
  .object({
    LocationConstraint: z
      .intersection(
        BucketLocationConstraintSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the Region where the bucket will be created. If you don't specify a Region, the bucket is created in the US East (N. Virginia) Region (us-east-1).",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration information for the bucket.' })

export type CreateBucketConfiguration = z.infer<typeof CreateBucketConfigurationSchema>

export const GrantWriteSchema = z.string()

export type GrantWrite = z.infer<typeof GrantWriteSchema>

export const ObjectLockEnabledForBucketSchema = z.boolean()

export type ObjectLockEnabledForBucket = z.infer<typeof ObjectLockEnabledForBucketSchema>

export const CreateBucketRequestSchema = z.object({
  CreateBucketConfiguration: z
    .intersection(
      CreateBucketConfigurationSchema,
      z.any().meta({ description: 'The configuration information for the bucket.' }),
    )
    .exactOptional(),
})

export type CreateBucketRequest = z.infer<typeof CreateBucketRequestSchema>

export const CreateMultipartUploadRequestSchema = z.object({
  Metadata: z
    .intersection(
      MetadataSchema,
      z.any().meta({ description: 'A map of metadata to store with the object in S3.' }),
    )
    .exactOptional(),
})

export type CreateMultipartUploadRequest = z.infer<typeof CreateMultipartUploadRequestSchema>

export const DeleteSchema = z
  .object({
    Objects: z.intersection(
      ObjectIdentifierListSchema,
      z.any().meta({ description: 'The object to delete.' }),
    ),
    Quiet: z
      .intersection(
        QuietSchema,
        z
          .any()
          .meta({
            description:
              'Element to enable quiet mode for the request. When you add this element, you must set its value to true.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Container for the objects to delete.' })

export type Delete = z.infer<typeof DeleteSchema>

export const DeleteBucketAnalyticsConfigurationRequestSchema = z.object({})

export type DeleteBucketAnalyticsConfigurationRequest = z.infer<
  typeof DeleteBucketAnalyticsConfigurationRequestSchema
>

export const DeleteBucketCorsRequestSchema = z.object({})

export type DeleteBucketCorsRequest = z.infer<typeof DeleteBucketCorsRequestSchema>

export const DeleteBucketEncryptionRequestSchema = z.object({})

export type DeleteBucketEncryptionRequest = z.infer<typeof DeleteBucketEncryptionRequestSchema>

export const DeleteBucketIntelligentTieringConfigurationRequestSchema = z.object({})

export type DeleteBucketIntelligentTieringConfigurationRequest = z.infer<
  typeof DeleteBucketIntelligentTieringConfigurationRequestSchema
>

export const DeleteBucketInventoryConfigurationRequestSchema = z.object({})

export type DeleteBucketInventoryConfigurationRequest = z.infer<
  typeof DeleteBucketInventoryConfigurationRequestSchema
>

export const DeleteBucketLifecycleRequestSchema = z.object({})

export type DeleteBucketLifecycleRequest = z.infer<typeof DeleteBucketLifecycleRequestSchema>

export const DeleteBucketMetricsConfigurationRequestSchema = z.object({})

export type DeleteBucketMetricsConfigurationRequest = z.infer<
  typeof DeleteBucketMetricsConfigurationRequestSchema
>

export const DeleteBucketOwnershipControlsRequestSchema = z.object({})

export type DeleteBucketOwnershipControlsRequest = z.infer<
  typeof DeleteBucketOwnershipControlsRequestSchema
>

export const DeleteBucketPolicyRequestSchema = z.object({})

export type DeleteBucketPolicyRequest = z.infer<typeof DeleteBucketPolicyRequestSchema>

export const DeleteBucketReplicationRequestSchema = z.object({})

export type DeleteBucketReplicationRequest = z.infer<typeof DeleteBucketReplicationRequestSchema>

export const DeleteBucketRequestSchema = z.object({})

export type DeleteBucketRequest = z.infer<typeof DeleteBucketRequestSchema>

export const DeleteBucketTaggingRequestSchema = z.object({})

export type DeleteBucketTaggingRequest = z.infer<typeof DeleteBucketTaggingRequestSchema>

export const DeleteBucketWebsiteRequestSchema = z.object({})

export type DeleteBucketWebsiteRequest = z.infer<typeof DeleteBucketWebsiteRequestSchema>

export const MFASchema = z.string()

export type MFA = z.infer<typeof MFASchema>

export const DeleteObjectRequestSchema = z.object({})

export type DeleteObjectRequest = z.infer<typeof DeleteObjectRequestSchema>

export const DeleteObjectTaggingRequestSchema = z.object({})

export type DeleteObjectTaggingRequest = z.infer<typeof DeleteObjectTaggingRequestSchema>

export const DeleteObjectsRequestSchema = z.object({
  Delete: z.intersection(DeleteSchema, z.any().meta({ description: 'Container for the request.' })),
})

export type DeleteObjectsRequest = z.infer<typeof DeleteObjectsRequestSchema>

export const DeletePublicAccessBlockRequestSchema = z.object({})

export type DeletePublicAccessBlockRequest = z.infer<typeof DeletePublicAccessBlockRequestSchema>

export const ErrorCodeSchema = z.string()

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const FetchOwnerSchema = z.boolean()

export type FetchOwner = z.infer<typeof FetchOwnerSchema>

export const GetBucketAccelerateConfigurationRequestSchema = z.object({})

export type GetBucketAccelerateConfigurationRequest = z.infer<
  typeof GetBucketAccelerateConfigurationRequestSchema
>

export const GetBucketAclRequestSchema = z.object({})

export type GetBucketAclRequest = z.infer<typeof GetBucketAclRequestSchema>

export const GetBucketAnalyticsConfigurationRequestSchema = z.object({})

export type GetBucketAnalyticsConfigurationRequest = z.infer<
  typeof GetBucketAnalyticsConfigurationRequestSchema
>

export const GetBucketCorsRequestSchema = z.object({})

export type GetBucketCorsRequest = z.infer<typeof GetBucketCorsRequestSchema>

export const GetBucketEncryptionRequestSchema = z.object({})

export type GetBucketEncryptionRequest = z.infer<typeof GetBucketEncryptionRequestSchema>

export const GetBucketIntelligentTieringConfigurationRequestSchema = z.object({})

export type GetBucketIntelligentTieringConfigurationRequest = z.infer<
  typeof GetBucketIntelligentTieringConfigurationRequestSchema
>

export const GetBucketInventoryConfigurationRequestSchema = z.object({})

export type GetBucketInventoryConfigurationRequest = z.infer<
  typeof GetBucketInventoryConfigurationRequestSchema
>

export const GetBucketLifecycleConfigurationRequestSchema = z.object({})

export type GetBucketLifecycleConfigurationRequest = z.infer<
  typeof GetBucketLifecycleConfigurationRequestSchema
>

export const GetBucketLifecycleRequestSchema = z.object({})

export type GetBucketLifecycleRequest = z.infer<typeof GetBucketLifecycleRequestSchema>

export const GetBucketLocationRequestSchema = z.object({})

export type GetBucketLocationRequest = z.infer<typeof GetBucketLocationRequestSchema>

export const GetBucketLoggingRequestSchema = z.object({})

export type GetBucketLoggingRequest = z.infer<typeof GetBucketLoggingRequestSchema>

export const GetBucketMetricsConfigurationRequestSchema = z.object({})

export type GetBucketMetricsConfigurationRequest = z.infer<
  typeof GetBucketMetricsConfigurationRequestSchema
>

export const GetBucketNotificationConfigurationRequestSchema = z.object({})

export type GetBucketNotificationConfigurationRequest = z.infer<
  typeof GetBucketNotificationConfigurationRequestSchema
>

export const GetBucketOwnershipControlsRequestSchema = z.object({})

export type GetBucketOwnershipControlsRequest = z.infer<
  typeof GetBucketOwnershipControlsRequestSchema
>

export const GetBucketPolicyRequestSchema = z.object({})

export type GetBucketPolicyRequest = z.infer<typeof GetBucketPolicyRequestSchema>

export const GetBucketPolicyStatusRequestSchema = z.object({})

export type GetBucketPolicyStatusRequest = z.infer<typeof GetBucketPolicyStatusRequestSchema>

export const GetBucketReplicationRequestSchema = z.object({})

export type GetBucketReplicationRequest = z.infer<typeof GetBucketReplicationRequestSchema>

export const GetBucketRequestPaymentRequestSchema = z.object({})

export type GetBucketRequestPaymentRequest = z.infer<typeof GetBucketRequestPaymentRequestSchema>

export const GetBucketTaggingRequestSchema = z.object({})

export type GetBucketTaggingRequest = z.infer<typeof GetBucketTaggingRequestSchema>

export const GetBucketVersioningRequestSchema = z.object({})

export type GetBucketVersioningRequest = z.infer<typeof GetBucketVersioningRequestSchema>

export const GetBucketWebsiteRequestSchema = z.object({})

export type GetBucketWebsiteRequest = z.infer<typeof GetBucketWebsiteRequestSchema>

export const GetObjectAclRequestSchema = z.object({})

export type GetObjectAclRequest = z.infer<typeof GetObjectAclRequestSchema>

export const ObjectAttributesListSchema = z.array(ObjectAttributesSchema)

export type ObjectAttributesList = z.infer<typeof ObjectAttributesListSchema>

export const GetObjectAttributesRequestSchema = z.object({})

export type GetObjectAttributesRequest = z.infer<typeof GetObjectAttributesRequestSchema>

export const GetObjectLegalHoldRequestSchema = z.object({})

export type GetObjectLegalHoldRequest = z.infer<typeof GetObjectLegalHoldRequestSchema>

export const GetObjectLockConfigurationRequestSchema = z.object({})

export type GetObjectLockConfigurationRequest = z.infer<
  typeof GetObjectLockConfigurationRequestSchema
>

export const RestoreSchema = z.string()

export type Restore = z.infer<typeof RestoreSchema>

export const MissingMetaSchema = z.int()

export type MissingMeta = z.infer<typeof MissingMetaSchema>

export const ReplicationStatusSchema = z.enum(['COMPLETE', 'PENDING', 'FAILED', 'REPLICA'])

export type ReplicationStatus = z.infer<typeof ReplicationStatusSchema>

export const TagCountSchema = z.int()

export type TagCount = z.infer<typeof TagCountSchema>

export const IfMatchSchema = z.string()

export type IfMatch = z.infer<typeof IfMatchSchema>

export const IfModifiedSinceSchema = z.iso.datetime({ offset: true })

export type IfModifiedSince = z.infer<typeof IfModifiedSinceSchema>

export const IfNoneMatchSchema = z.string()

export type IfNoneMatch = z.infer<typeof IfNoneMatchSchema>

export const IfUnmodifiedSinceSchema = z.iso.datetime({ offset: true })

export type IfUnmodifiedSince = z.infer<typeof IfUnmodifiedSinceSchema>

export const RangeSchema = z.string()

export type Range = z.infer<typeof RangeSchema>

export const ResponseCacheControlSchema = z.string()

export type ResponseCacheControl = z.infer<typeof ResponseCacheControlSchema>

export const ResponseContentDispositionSchema = z.string()

export type ResponseContentDisposition = z.infer<typeof ResponseContentDispositionSchema>

export const ResponseContentEncodingSchema = z.string()

export type ResponseContentEncoding = z.infer<typeof ResponseContentEncodingSchema>

export const ResponseContentLanguageSchema = z.string()

export type ResponseContentLanguage = z.infer<typeof ResponseContentLanguageSchema>

export const ResponseContentTypeSchema = z.string()

export type ResponseContentType = z.infer<typeof ResponseContentTypeSchema>

export const ResponseExpiresSchema = z.iso.datetime({ offset: true })

export type ResponseExpires = z.infer<typeof ResponseExpiresSchema>

export const GetObjectRequestSchema = z.object({})

export type GetObjectRequest = z.infer<typeof GetObjectRequestSchema>

export const GetObjectResponseStatusCodeSchema = z.int()

export type GetObjectResponseStatusCode = z.infer<typeof GetObjectResponseStatusCodeSchema>

export const GetObjectRetentionRequestSchema = z.object({})

export type GetObjectRetentionRequest = z.infer<typeof GetObjectRetentionRequestSchema>

export const GetObjectTaggingRequestSchema = z.object({})

export type GetObjectTaggingRequest = z.infer<typeof GetObjectTaggingRequestSchema>

export const GetObjectTorrentRequestSchema = z.object({})

export type GetObjectTorrentRequest = z.infer<typeof GetObjectTorrentRequestSchema>

export const GetPublicAccessBlockRequestSchema = z.object({})

export type GetPublicAccessBlockRequest = z.infer<typeof GetPublicAccessBlockRequestSchema>

export const HeadBucketRequestSchema = z.object({})

export type HeadBucketRequest = z.infer<typeof HeadBucketRequestSchema>

export const HeadObjectRequestSchema = z.object({})

export type HeadObjectRequest = z.infer<typeof HeadObjectRequestSchema>

export const LifecycleConfigurationSchema = z
  .object({
    Rules: z.intersection(
      RulesSchema,
      z
        .any()
        .meta({ description: 'Specifies lifecycle configuration rules for an Amazon S3 bucket. ' }),
    ),
  })
  .meta({
    description:
      '<p>Container for lifecycle rules. You can add as many as 1000 rules.</p> <p>For more information see, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Managing your storage lifecycle</a> in the <i>Amazon S3 User Guide</i>.</p>',
  })

export type LifecycleConfiguration = z.infer<typeof LifecycleConfigurationSchema>

export const ListBucketAnalyticsConfigurationsRequestSchema = z.object({})

export type ListBucketAnalyticsConfigurationsRequest = z.infer<
  typeof ListBucketAnalyticsConfigurationsRequestSchema
>

export const ListBucketIntelligentTieringConfigurationsRequestSchema = z.object({})

export type ListBucketIntelligentTieringConfigurationsRequest = z.infer<
  typeof ListBucketIntelligentTieringConfigurationsRequestSchema
>

export const ListBucketInventoryConfigurationsRequestSchema = z.object({})

export type ListBucketInventoryConfigurationsRequest = z.infer<
  typeof ListBucketInventoryConfigurationsRequestSchema
>

export const ListBucketMetricsConfigurationsRequestSchema = z.object({})

export type ListBucketMetricsConfigurationsRequest = z.infer<
  typeof ListBucketMetricsConfigurationsRequestSchema
>

export const ListMultipartUploadsRequestSchema = z.object({})

export type ListMultipartUploadsRequest = z.infer<typeof ListMultipartUploadsRequestSchema>

export const OptionalObjectAttributesListSchema = z.array(OptionalObjectAttributesSchema)

export type OptionalObjectAttributesList = z.infer<typeof OptionalObjectAttributesListSchema>

export const ListObjectVersionsRequestSchema = z.object({})

export type ListObjectVersionsRequest = z.infer<typeof ListObjectVersionsRequestSchema>

export const ListObjectsRequestSchema = z.object({})

export type ListObjectsRequest = z.infer<typeof ListObjectsRequestSchema>

export const ListObjectsV2RequestSchema = z.object({})

export type ListObjectsV2Request = z.infer<typeof ListObjectsV2RequestSchema>

export const ListPartsRequestSchema = z.object({})

export type ListPartsRequest = z.infer<typeof ListPartsRequestSchema>

export const ObjectLockTokenSchema = z.string()

export type ObjectLockToken = z.infer<typeof ObjectLockTokenSchema>

export const PutBucketAccelerateConfigurationRequestSchema = z.object({
  AccelerateConfiguration: z.intersection(
    AccelerateConfigurationSchema,
    z.any().meta({ description: 'Container for setting the transfer acceleration state.' }),
  ),
})

export type PutBucketAccelerateConfigurationRequest = z.infer<
  typeof PutBucketAccelerateConfigurationRequestSchema
>

export const PutBucketAclRequestSchema = z.object({
  AccessControlPolicy: z
    .intersection(
      AccessControlPolicySchema,
      z
        .any()
        .meta({
          description:
            'Contains the elements that set the ACL permissions for an object per grantee.',
        }),
    )
    .exactOptional(),
})

export type PutBucketAclRequest = z.infer<typeof PutBucketAclRequestSchema>

export const PutBucketAnalyticsConfigurationRequestSchema = z.object({
  AnalyticsConfiguration: z.intersection(
    AnalyticsConfigurationSchema,
    z.any().meta({ description: 'The configuration and any analyses for the analytics filter.' }),
  ),
})

export type PutBucketAnalyticsConfigurationRequest = z.infer<
  typeof PutBucketAnalyticsConfigurationRequestSchema
>

export const PutBucketCorsRequestSchema = z.object({
  CORSConfiguration: z.intersection(
    CORSConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'Describes the cross-origin access configuration for objects in an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/cors.html">Enabling Cross-Origin Resource Sharing</a> in the <i>Amazon S3 User Guide</i>.',
      }),
  ),
})

export type PutBucketCorsRequest = z.infer<typeof PutBucketCorsRequestSchema>

export const PutBucketEncryptionRequestSchema = z.object({
  ServerSideEncryptionConfiguration: ServerSideEncryptionConfigurationSchema,
})

export type PutBucketEncryptionRequest = z.infer<typeof PutBucketEncryptionRequestSchema>

export const PutBucketIntelligentTieringConfigurationRequestSchema = z.object({
  IntelligentTieringConfiguration: z.intersection(
    IntelligentTieringConfigurationSchema,
    z.any().meta({ description: 'Container for S3 Intelligent-Tiering configuration.' }),
  ),
})

export type PutBucketIntelligentTieringConfigurationRequest = z.infer<
  typeof PutBucketIntelligentTieringConfigurationRequestSchema
>

export const PutBucketInventoryConfigurationRequestSchema = z.object({
  InventoryConfiguration: z.intersection(
    InventoryConfigurationSchema,
    z.any().meta({ description: 'Specifies the inventory configuration.' }),
  ),
})

export type PutBucketInventoryConfigurationRequest = z.infer<
  typeof PutBucketInventoryConfigurationRequestSchema
>

export const PutBucketLifecycleConfigurationRequestSchema = z.object({
  LifecycleConfiguration: z
    .intersection(
      BucketLifecycleConfigurationSchema,
      z
        .any()
        .meta({
          description: 'Container for lifecycle rules. You can add as many as 1,000 rules.',
        }),
    )
    .exactOptional(),
})

export type PutBucketLifecycleConfigurationRequest = z.infer<
  typeof PutBucketLifecycleConfigurationRequestSchema
>

export const PutBucketLifecycleRequestSchema = z.object({
  LifecycleConfiguration: z
    .intersection(LifecycleConfigurationSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type PutBucketLifecycleRequest = z.infer<typeof PutBucketLifecycleRequestSchema>

export const PutBucketLoggingRequestSchema = z.object({
  BucketLoggingStatus: z.intersection(
    BucketLoggingStatusSchema,
    z.any().meta({ description: 'Container for logging status information.' }),
  ),
})

export type PutBucketLoggingRequest = z.infer<typeof PutBucketLoggingRequestSchema>

export const PutBucketMetricsConfigurationRequestSchema = z.object({
  MetricsConfiguration: z.intersection(
    MetricsConfigurationSchema,
    z.any().meta({ description: 'Specifies the metrics configuration.' }),
  ),
})

export type PutBucketMetricsConfigurationRequest = z.infer<
  typeof PutBucketMetricsConfigurationRequestSchema
>

export const SkipValidationSchema = z.boolean()

export type SkipValidation = z.infer<typeof SkipValidationSchema>

export const PutBucketNotificationConfigurationRequestSchema = z.object({
  NotificationConfiguration: NotificationConfigurationSchema,
})

export type PutBucketNotificationConfigurationRequest = z.infer<
  typeof PutBucketNotificationConfigurationRequestSchema
>

export const PutBucketNotificationRequestSchema = z.object({
  NotificationConfiguration: z.intersection(
    NotificationConfigurationDeprecatedSchema,
    z.any().meta({ description: 'The container for the configuration.' }),
  ),
})

export type PutBucketNotificationRequest = z.infer<typeof PutBucketNotificationRequestSchema>

export const PutBucketOwnershipControlsRequestSchema = z.object({
  OwnershipControls: z.intersection(
    OwnershipControlsSchema,
    z
      .any()
      .meta({
        description:
          'The <code>OwnershipControls</code> (BucketOwnerEnforced, BucketOwnerPreferred, or ObjectWriter) that you want to apply to this Amazon S3 bucket.',
      }),
  ),
})

export type PutBucketOwnershipControlsRequest = z.infer<
  typeof PutBucketOwnershipControlsRequestSchema
>

export const PutBucketPolicyRequestSchema = z.object({
  Policy: z.intersection(
    PolicySchema,
    z.any().meta({ description: 'The bucket policy as a JSON document.' }),
  ),
})

export type PutBucketPolicyRequest = z.infer<typeof PutBucketPolicyRequestSchema>

export const PutBucketReplicationRequestSchema = z.object({
  ReplicationConfiguration: ReplicationConfigurationSchema,
})

export type PutBucketReplicationRequest = z.infer<typeof PutBucketReplicationRequestSchema>

export const RequestPaymentConfigurationSchema = z
  .object({
    Payer: z.intersection(
      PayerSchema,
      z.any().meta({ description: 'Specifies who pays for the download and request fees.' }),
    ),
  })
  .meta({ description: 'Container for Payer.' })

export type RequestPaymentConfiguration = z.infer<typeof RequestPaymentConfigurationSchema>

export const PutBucketRequestPaymentRequestSchema = z.object({
  RequestPaymentConfiguration: z.intersection(
    RequestPaymentConfigurationSchema,
    z.any().meta({ description: 'Container for Payer.' }),
  ),
})

export type PutBucketRequestPaymentRequest = z.infer<typeof PutBucketRequestPaymentRequestSchema>

export const PutBucketTaggingRequestSchema = z.object({
  Tagging: z.intersection(
    TaggingSchema,
    z
      .any()
      .meta({
        description: 'Container for the <code>TagSet</code> and <code>Tag</code> elements.',
      }),
  ),
})

export type PutBucketTaggingRequest = z.infer<typeof PutBucketTaggingRequestSchema>

export const VersioningConfigurationSchema = z
  .object({
    MFADelete: z
      .intersection(
        MFADeleteSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether MFA delete is enabled in the bucket versioning configuration. This element is only returned if the bucket has been configured with MFA delete. If the bucket has never been so configured, this element is not returned.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        BucketVersioningStatusSchema,
        z.any().meta({ description: 'The versioning state of the bucket.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the versioning state of an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTVersioningStatus.html">PUT Bucket versioning</a> in the <i>Amazon S3 API Reference</i>.',
  })

export type VersioningConfiguration = z.infer<typeof VersioningConfigurationSchema>

export const PutBucketVersioningRequestSchema = z.object({
  VersioningConfiguration: z.intersection(
    VersioningConfigurationSchema,
    z.any().meta({ description: 'Container for setting the versioning state.' }),
  ),
})

export type PutBucketVersioningRequest = z.infer<typeof PutBucketVersioningRequestSchema>

export const WebsiteConfigurationSchema = z
  .object({
    ErrorDocument: z
      .intersection(
        ErrorDocumentSchema,
        z.any().meta({ description: 'The name of the error document for the website.' }),
      )
      .exactOptional(),
    IndexDocument: z
      .intersection(
        IndexDocumentSchema,
        z.any().meta({ description: 'The name of the index document for the website.' }),
      )
      .exactOptional(),
    RedirectAllRequestsTo: z
      .intersection(
        RedirectAllRequestsToSchema,
        z
          .any()
          .meta({
            description:
              "<p>The redirect behavior for every request to this bucket's website endpoint.</p> <important> <p>If you specify this property, you can't specify any other property.</p> </important>",
          }),
      )
      .exactOptional(),
    RoutingRules: z
      .intersection(
        RoutingRulesSchema,
        z
          .any()
          .meta({
            description: 'Rules that define when a redirect is applied and the redirect behavior.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies website configuration parameters for an Amazon S3 bucket.' })

export type WebsiteConfiguration = z.infer<typeof WebsiteConfigurationSchema>

export const PutBucketWebsiteRequestSchema = z.object({
  WebsiteConfiguration: z.intersection(
    WebsiteConfigurationSchema,
    z.any().meta({ description: 'Container for the request.' }),
  ),
})

export type PutBucketWebsiteRequest = z.infer<typeof PutBucketWebsiteRequestSchema>

export const PutObjectAclRequestSchema = z.object({
  AccessControlPolicy: z
    .intersection(
      AccessControlPolicySchema,
      z
        .any()
        .meta({
          description:
            'Contains the elements that set the ACL permissions for an object per grantee.',
        }),
    )
    .exactOptional(),
})

export type PutObjectAclRequest = z.infer<typeof PutObjectAclRequestSchema>

export const PutObjectLegalHoldRequestSchema = z.object({
  LegalHold: z
    .intersection(
      ObjectLockLegalHoldSchema,
      z
        .any()
        .meta({
          description:
            'Container element for the legal hold configuration you want to apply to the specified object.',
        }),
    )
    .exactOptional(),
})

export type PutObjectLegalHoldRequest = z.infer<typeof PutObjectLegalHoldRequestSchema>

export const PutObjectLockConfigurationRequestSchema = z.object({
  ObjectLockConfiguration: z
    .intersection(
      ObjectLockConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The Object Lock configuration that you want to apply to the specified bucket.',
        }),
    )
    .exactOptional(),
})

export type PutObjectLockConfigurationRequest = z.infer<
  typeof PutObjectLockConfigurationRequestSchema
>

export const PutObjectRequestSchema = z.object({
  Body: z.intersection(BodySchema, z.any().meta({ description: 'Object data.' })).exactOptional(),
  Metadata: z
    .intersection(
      MetadataSchema,
      z.any().meta({ description: 'A map of metadata to store with the object in S3.' }),
    )
    .exactOptional(),
})

export type PutObjectRequest = z.infer<typeof PutObjectRequestSchema>

export const PutObjectRetentionRequestSchema = z.object({
  Retention: z
    .intersection(
      ObjectLockRetentionSchema,
      z
        .any()
        .meta({ description: 'The container element for the Object Retention configuration.' }),
    )
    .exactOptional(),
})

export type PutObjectRetentionRequest = z.infer<typeof PutObjectRetentionRequestSchema>

export const PutObjectTaggingRequestSchema = z.object({
  Tagging: z.intersection(
    TaggingSchema,
    z
      .any()
      .meta({ description: 'Container for the <code>TagSet</code> and <code>Tag</code> elements' }),
  ),
})

export type PutObjectTaggingRequest = z.infer<typeof PutObjectTaggingRequestSchema>

export const PutPublicAccessBlockRequestSchema = z.object({
  PublicAccessBlockConfiguration: z.intersection(
    PublicAccessBlockConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'The <code>PublicAccessBlock</code> configuration that you want to apply to this Amazon S3 bucket. You can enable the configuration options in any combination. For more information about when Amazon S3 considers a bucket or object public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>.',
      }),
  ),
})

export type PutPublicAccessBlockRequest = z.infer<typeof PutPublicAccessBlockRequestSchema>

export const RequestProgressSchema = z
  .object({
    Enabled: z
      .intersection(
        EnableRequestProgressSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether periodic QueryProgress frames should be sent. Valid values: TRUE, FALSE. Default value: FALSE.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for specifying if periodic <code>QueryProgress</code> messages should be sent.',
  })

export type RequestProgress = z.infer<typeof RequestProgressSchema>

export const RequestRouteSchema = z.string()

export type RequestRoute = z.infer<typeof RequestRouteSchema>

export const RequestTokenSchema = z.string()

export type RequestToken = z.infer<typeof RequestTokenSchema>

export const RestoreOutputPathSchema = z.string()

export type RestoreOutputPath = z.infer<typeof RestoreOutputPathSchema>

export const RestoreRequestSchema = z
  .object({
    Days: z
      .intersection(
        DaysSchema,
        z
          .any()
          .meta({
            description:
              '<p>Lifetime of the active copy in days. Do not use with restores that specify <code>OutputLocation</code>.</p> <p>The Days element is required for regular restores, and must not be provided for select requests.</p>',
          }),
      )
      .exactOptional(),
    GlacierJobParameters: z
      .intersection(
        GlacierJobParametersSchema,
        z
          .any()
          .meta({
            description:
              'S3 Glacier related parameters pertaining to this job. Do not use with restores that specify <code>OutputLocation</code>.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        RestoreRequestTypeSchema,
        z.any().meta({ description: 'Type of restore request.' }),
      )
      .exactOptional(),
    Tier: z
      .intersection(
        TierSchema,
        z.any().meta({ description: 'Retrieval tier at which the restore will be processed.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The optional description for the job.' }),
      )
      .exactOptional(),
    SelectParameters: z
      .intersection(
        SelectParametersSchema,
        z.any().meta({ description: 'Describes the parameters for Select job types.' }),
      )
      .exactOptional(),
    OutputLocation: z
      .intersection(
        OutputLocationSchema,
        z
          .any()
          .meta({
            description: "Describes the location where the restore job's output is stored.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Container for restore job parameters.' })

export type RestoreRequest = z.infer<typeof RestoreRequestSchema>

export const RestoreObjectRequestSchema = z.object({
  RestoreRequest: RestoreRequestSchema.exactOptional(),
})

export type RestoreObjectRequest = z.infer<typeof RestoreObjectRequestSchema>

export const ScanRangeSchema = z
  .object({
    Start: z
      .intersection(
        StartSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the start of the byte range. This parameter is optional. Valid values: non-negative integers. The default value is 0. If only <code>start</code> is supplied, it means scan from that point to the end of the file. For example, <code>&lt;scanrange&gt;&lt;start&gt;50&lt;/start&gt;&lt;/scanrange&gt;</code> means scan from byte 50 until the end of the file.',
          }),
      )
      .exactOptional(),
    End: z
      .intersection(
        EndSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the end of the byte range. This parameter is optional. Valid values: non-negative integers. The default value is one less than the size of the object being queried. If only the End parameter is supplied, it is interpreted to mean scan the last N bytes of the file. For example, <code>&lt;scanrange&gt;&lt;end&gt;50&lt;/end&gt;&lt;/scanrange&gt;</code> means scan the last 50 bytes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the byte range of the object to get the records from. A record is processed when its first byte is contained by the range. This parameter is optional, but when specified, it must not be empty. See RFC 2616, Section 14.35.1 about how to specify the start and end of the range.',
  })

export type ScanRange = z.infer<typeof ScanRangeSchema>

export const SelectObjectContentRequestSchema = z
  .object({
    Expression: z.intersection(
      ExpressionSchema,
      z.any().meta({ description: 'The expression that is used to query the object.' }),
    ),
    ExpressionType: z.intersection(
      ExpressionTypeSchema,
      z.any().meta({ description: 'The type of the provided expression (for example, SQL).' }),
    ),
    RequestProgress: z
      .intersection(
        RequestProgressSchema,
        z
          .any()
          .meta({
            description: 'Specifies if periodic request progress information should be enabled.',
          }),
      )
      .exactOptional(),
    InputSerialization: z.intersection(
      InputSerializationSchema,
      z
        .any()
        .meta({
          description: 'Describes the format of the data in the object that is being queried.',
        }),
    ),
    OutputSerialization: z.intersection(
      OutputSerializationSchema,
      z
        .any()
        .meta({
          description:
            'Describes the format of the data that you want Amazon S3 to return in response.',
        }),
    ),
    ScanRange: z
      .intersection(
        ScanRangeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the byte range of the object to get the records from. A record is processed when its first byte is contained by the range. This parameter is optional, but when specified, it must not be empty. See RFC 2616, Section 14.35.1 about how to specify the start and end of the range.</p> <p> <code>ScanRange</code>may be used in the following ways:</p> <ul> <li> <p> <code>&lt;scanrange&gt;&lt;start&gt;50&lt;/start&gt;&lt;end&gt;100&lt;/end&gt;&lt;/scanrange&gt;</code> - process only the records starting between the bytes 50 and 100 (inclusive, counting from zero)</p> </li> <li> <p> <code>&lt;scanrange&gt;&lt;start&gt;50&lt;/start&gt;&lt;/scanrange&gt;</code> - process only the records starting after the byte 50</p> </li> <li> <p> <code>&lt;scanrange&gt;&lt;end&gt;50&lt;/end&gt;&lt;/scanrange&gt;</code> - process only the records within the last 50 bytes of the file.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Request to filter the contents of an Amazon S3 object based on a simple Structured Query Language (SQL) statement. In the request, along with the SQL expression, you must specify a data serialization format (JSON or CSV) of the object. Amazon S3 uses this to parse object data into records. It returns only records that match the specified SQL expression. You must also specify the data serialization format for the response. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectSELECTContent.html">S3Select API Documentation</a>.',
  })

export type SelectObjectContentRequest = z.infer<typeof SelectObjectContentRequestSchema>

export const UploadPartCopyRequestSchema = z.object({})

export type UploadPartCopyRequest = z.infer<typeof UploadPartCopyRequestSchema>

export const UploadPartRequestSchema = z.object({
  Body: z.intersection(BodySchema, z.any().meta({ description: 'Object data.' })).exactOptional(),
})

export type UploadPartRequest = z.infer<typeof UploadPartRequestSchema>

export const WriteGetObjectResponseRequestSchema = z.object({
  Body: z
    .intersection(BodySchema, z.any().meta({ description: 'The object data.' }))
    .exactOptional(),
  Metadata: z
    .intersection(
      MetadataSchema,
      z.any().meta({ description: 'A map of metadata to store with the object in S3.' }),
    )
    .exactOptional(),
})

export type WriteGetObjectResponseRequest = z.infer<typeof WriteGetObjectResponseRequestSchema>

export const XAmzSecurityTokenParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon S3 signature',
  'x-amazon-apigateway-authtype': 'awsS3',
}

export const getBucketKeyUploadIdHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({
    'max-parts': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'part-number-marker': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    uploadId: z.string(),
    MaxParts: z.string().exactOptional(),
    PartNumberMarker: z.string().exactOptional(),
  }),
  header: z.object({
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
})

export const postBucketKeyUploadIdHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({ uploadId: z.string() }),
  header: z.object({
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
})

export const deleteBucketKeyUploadIdHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({ uploadId: z.string() }),
  header: z.object({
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
})

export const putBucketKeyXAmzCopySourceHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  header: z.object({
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
    'x-amz-server-side-encryption': z.enum(['AES256', 'aws:kms', 'aws:kms:dsse']).exactOptional(),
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
})

export const getBucketHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    prefix: z.string().exactOptional(),
    MaxKeys: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
  }),
  header: z.object({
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
})

export const putBucketHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  header: z.object({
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
})

export const deleteBucketHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const headBucketHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const postBucketKeyUploadsHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({ uploads: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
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
    'x-amz-server-side-encryption': z.enum(['AES256', 'aws:kms', 'aws:kms:dsse']).exactOptional(),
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
})

export const getBucketKeyHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({
    'response-cache-control': z.string().exactOptional(),
    'response-content-disposition': z.string().exactOptional(),
    'response-content-encoding': z.string().exactOptional(),
    'response-content-language': z.string().exactOptional(),
    'response-content-type': z.string().exactOptional(),
    'response-expires': z.iso.datetime({ offset: true }).exactOptional(),
    versionId: z.string().exactOptional(),
    partNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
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
})

export const putBucketKeyHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  header: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'content-md5': z.string().exactOptional(),
    'content-type': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-checksum-crc32': z.string().exactOptional(),
    'x-amz-checksum-crc32c': z.string().exactOptional(),
    'x-amz-checksum-sha1': z.string().exactOptional(),
    'x-amz-checksum-sha256': z.string().exactOptional(),
    expires: z.iso.datetime({ offset: true }).exactOptional(),
    'x-amz-grant-full-control': z.string().exactOptional(),
    'x-amz-grant-read': z.string().exactOptional(),
    'x-amz-grant-read-acp': z.string().exactOptional(),
    'x-amz-grant-write-acp': z.string().exactOptional(),
    'x-amz-server-side-encryption': z.enum(['AES256', 'aws:kms', 'aws:kms:dsse']).exactOptional(),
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
})

export const deleteBucketKeyHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({ versionId: z.string().exactOptional() }),
  header: z.object({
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
})

export const headBucketKeyHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({
    versionId: z.string().exactOptional(),
    partNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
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
})

export const getBucketKeyTaggingHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({
    versionId: z.string().exactOptional(),
    tagging: z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({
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
})

export const putBucketKeyTaggingHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({
    versionId: z.string().exactOptional(),
    tagging: z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
    'x-amz-request-payer': z
      .literal('requester')
      .meta({
        description:
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
      })
      .exactOptional(),
  }),
})

export const deleteBucketKeyTaggingHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({
    versionId: z.string().exactOptional(),
    tagging: z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketKeyAclHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({
    versionId: z.string().exactOptional(),
    acl: z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({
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
})

export const putBucketKeyAclHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({
    versionId: z.string().exactOptional(),
    acl: z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({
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
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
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
})

export const getBucketKeyAttributesXAmzObjectAttributesHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({
    versionId: z.string().exactOptional(),
    attributes: z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-max-parts': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'x-amz-part-number-marker': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getBucketKeyLegalHoldHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({
    versionId: z.string().exactOptional(),
    'legal-hold': z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({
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
})

export const putBucketKeyLegalHoldHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({
    versionId: z.string().exactOptional(),
    'legal-hold': z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-request-payer': z
      .literal('requester')
      .meta({
        description:
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
      })
      .exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketKeyRetentionHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({
    versionId: z.string().exactOptional(),
    retention: z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({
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
})

export const putBucketKeyRetentionHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({
    versionId: z.string().exactOptional(),
    retention: z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({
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
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketKeyTorrentHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({ torrent: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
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
})

export const postBucketKeyRestoreHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({
    versionId: z.string().exactOptional(),
    restore: z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-request-payer': z
      .literal('requester')
      .meta({
        description:
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
      })
      .exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const postBucketKeySelectSelectType2Handler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({ select: z.stringbool().pipe(z.literal(true)), 'select-type': z.literal('2') }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-server-side-encryption-customer-algorithm': z.string().exactOptional(),
    'x-amz-server-side-encryption-customer-key': z.string().exactOptional(),
    'x-amz-server-side-encryption-customer-key-md5': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketKeyPartNumberUploadIdHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({
    partNumber: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    uploadId: z.string(),
  }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'content-length': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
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
})

export const putBucketKeyXAmzCopySourcePartNumberUploadIdHandler = defineHandler({
  param: z.object({ Bucket: z.string(), Key: z.string().min(1) }),
  query: z.object({
    partNumber: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    uploadId: z.string(),
  }),
  header: z.object({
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
})

export const getBucketAnalyticsIdHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ id: z.string(), analytics: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketAnalyticsIdHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ id: z.string(), analytics: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const deleteBucketAnalyticsIdHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ id: z.string(), analytics: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketCorsHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ cors: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketCorsHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ cors: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const deleteBucketCorsHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ cors: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketEncryptionHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ encryption: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketEncryptionHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ encryption: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const deleteBucketEncryptionHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ encryption: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketIntelligentTieringIdHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ id: z.string(), 'intelligent-tiering': z.stringbool().pipe(z.literal(true)) }),
  header: z.object({ 'x-amz-security-token': z.string().exactOptional() }),
})

export const putBucketIntelligentTieringIdHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ id: z.string(), 'intelligent-tiering': z.stringbool().pipe(z.literal(true)) }),
  header: z.object({ 'x-amz-security-token': z.string().exactOptional() }),
})

export const deleteBucketIntelligentTieringIdHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ id: z.string(), 'intelligent-tiering': z.stringbool().pipe(z.literal(true)) }),
  header: z.object({ 'x-amz-security-token': z.string().exactOptional() }),
})

export const getBucketInventoryIdHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ id: z.string(), inventory: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketInventoryIdHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ id: z.string(), inventory: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const deleteBucketInventoryIdHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ id: z.string(), inventory: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketLifecycleHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ lifecycle: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketLifecycleHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ lifecycle: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const deleteBucketLifecycleHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ lifecycle: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketMetricsIdHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ id: z.string(), metrics: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketMetricsIdHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ id: z.string(), metrics: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const deleteBucketMetricsIdHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ id: z.string(), metrics: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketOwnershipControlsHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ ownershipControls: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketOwnershipControlsHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ ownershipControls: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const deleteBucketOwnershipControlsHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ ownershipControls: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketPolicyHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ policy: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketPolicyHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ policy: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-confirm-remove-self-bucket-access': z.stringbool().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const deleteBucketPolicyHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ policy: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketReplicationHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ replication: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketReplicationHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ replication: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-bucket-object-lock-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const deleteBucketReplicationHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ replication: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketTaggingHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ tagging: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketTaggingHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ tagging: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const deleteBucketTaggingHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ tagging: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketWebsiteHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ website: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketWebsiteHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ website: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const deleteBucketWebsiteHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ website: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const postBucketDeleteHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ delete: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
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
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
  }),
})

export const getBucketPublicAccessBlockHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ publicAccessBlock: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketPublicAccessBlockHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ publicAccessBlock: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const deleteBucketPublicAccessBlockHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ publicAccessBlock: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketAccelerateHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ accelerate: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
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
})

export const putBucketAccelerateHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ accelerate: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
  }),
})

export const getBucketAclHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ acl: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketAclHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ acl: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-acl': z
      .enum(['private', 'public-read', 'public-read-write', 'authenticated-read'])
      .exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-grant-full-control': z.string().exactOptional(),
    'x-amz-grant-read': z.string().exactOptional(),
    'x-amz-grant-read-acp': z.string().exactOptional(),
    'x-amz-grant-write': z.string().exactOptional(),
    'x-amz-grant-write-acp': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketLifecycleDeprecatedHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ lifecycle: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketLifecycleDeprecatedHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ lifecycle: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketLocationHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ location: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketLoggingHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ logging: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketLoggingHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ logging: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketNotificationHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ notification: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketNotificationHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ notification: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
    'x-amz-skip-destination-validation': z.stringbool().exactOptional(),
  }),
})

export const getBucketNotificationDeprecatedHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ notification: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketNotificationDeprecatedHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ notification: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketPolicyStatusHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ policyStatus: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketRequestPaymentHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ requestPayment: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketRequestPaymentHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ requestPayment: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketVersioningHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ versioning: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketVersioningHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ versioning: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-mfa': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketObjectLockHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ 'object-lock': z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const putBucketObjectLockHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({ 'object-lock': z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-request-payer': z
      .literal('requester')
      .meta({
        description:
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
      })
      .exactOptional(),
    'x-amz-bucket-object-lock-token': z.string().exactOptional(),
    'content-md5': z.string().exactOptional(),
    'x-amz-sdk-checksum-algorithm': z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256']).exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketAnalyticsHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({
    'continuation-token': z.string().exactOptional(),
    analytics: z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketIntelligentTieringHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({
    'continuation-token': z.string().exactOptional(),
    'intelligent-tiering': z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({ 'x-amz-security-token': z.string().exactOptional() }),
})

export const getBucketInventoryHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({
    'continuation-token': z.string().exactOptional(),
    inventory: z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getBucketMetricsHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({
    'continuation-token': z.string().exactOptional(),
    metrics: z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
  }),
})

export const getHandler = defineHandler({
  header: z.object({ 'x-amz-security-token': z.string().exactOptional() }),
})

export const getBucketUploadsHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({
    delimiter: z.string().exactOptional(),
    'encoding-type': z
      .literal('url')
      .meta({
        description:
          'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
      })
      .exactOptional(),
    'key-marker': z.string().exactOptional(),
    'max-uploads': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    prefix: z.string().exactOptional(),
    'upload-id-marker': z.string().exactOptional(),
    MaxUploads: z.string().exactOptional(),
    KeyMarker: z.string().exactOptional(),
    UploadIdMarker: z.string().exactOptional(),
    uploads: z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({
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
})

export const getBucketVersionsHandler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({
    delimiter: z.string().exactOptional(),
    'encoding-type': z
      .literal('url')
      .meta({
        description:
          'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
      })
      .exactOptional(),
    'key-marker': z.string().exactOptional(),
    'max-keys': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    prefix: z.string().exactOptional(),
    'version-id-marker': z.string().exactOptional(),
    MaxKeys: z.string().exactOptional(),
    KeyMarker: z.string().exactOptional(),
    VersionIdMarker: z.string().exactOptional(),
    versions: z.stringbool().pipe(z.literal(true)),
  }),
  header: z.object({
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-expected-bucket-owner': z.string().exactOptional(),
    'x-amz-request-payer': z
      .literal('requester')
      .meta({
        description:
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
      })
      .exactOptional(),
    'x-amz-optional-object-attributes': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(OptionalObjectAttributesSchema),
      )
      .exactOptional(),
  }),
})

export const getBucketListType2Handler = defineHandler({
  param: z.object({ Bucket: z.string() }),
  query: z.object({
    delimiter: z.string().exactOptional(),
    'encoding-type': z
      .literal('url')
      .meta({
        description:
          'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
      })
      .exactOptional(),
    'max-keys': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    prefix: z.string().exactOptional(),
    'continuation-token': z.string().exactOptional(),
    'fetch-owner': z.stringbool().exactOptional(),
    'start-after': z.string().exactOptional(),
    MaxKeys: z.string().exactOptional(),
    ContinuationToken: z.string().exactOptional(),
    'list-type': z.literal('2'),
  }),
  header: z.object({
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
})

export const postWriteGetObjectResponseXAmzRequestRouteXAmzRequestTokenHandler = defineHandler({
  header: z.object({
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
    'x-amz-fwd-header-x-amz-object-lock-mode': z.enum(['GOVERNANCE', 'COMPLIANCE']).exactOptional(),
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
    'x-amz-fwd-header-x-amz-server-side-encryption-customer-algorithm': z.string().exactOptional(),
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
})
