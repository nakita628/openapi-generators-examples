import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AbortMultipartUploadOutputSchema = type({}).configure({
  ref: 'AbortMultipartUploadOutput',
})

export type AbortMultipartUploadOutput = typeof AbortMultipartUploadOutputSchema.infer

export const NoSuchUploadSchema = type('unknown').configure({ ref: 'NoSuchUpload' })

export type NoSuchUpload = typeof NoSuchUploadSchema.infer

export const LocationSchema = type('string').configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const BucketNameSchema = type('string').configure({ ref: 'BucketName' })

export type BucketName = typeof BucketNameSchema.infer

export const ObjectKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'ObjectKey' })

export type ObjectKey = typeof ObjectKeySchema.infer

export const ETagSchema = type('string').configure({ ref: 'ETag' })

export type ETag = typeof ETagSchema.infer

export const ChecksumCRC32Schema = type('string').configure({ ref: 'ChecksumCRC32' })

export type ChecksumCRC32 = typeof ChecksumCRC32Schema.infer

export const ChecksumCRC32CSchema = type('string').configure({ ref: 'ChecksumCRC32C' })

export type ChecksumCRC32C = typeof ChecksumCRC32CSchema.infer

export const ChecksumSHA1Schema = type('string').configure({ ref: 'ChecksumSHA1' })

export type ChecksumSHA1 = typeof ChecksumSHA1Schema.infer

export const ChecksumSHA256Schema = type('string').configure({ ref: 'ChecksumSHA256' })

export type ChecksumSHA256 = typeof ChecksumSHA256Schema.infer

export const CompleteMultipartUploadOutputSchema = type({
  'Location?': type(LocationSchema).and(
    type('unknown').describe('The URI that identifies the newly created object.'),
  ),
  'Bucket?': type(BucketNameSchema).and(
    type('unknown').describe(
      '<p>The name of the bucket that contains the newly created object. Does not return the access point ARN or access point alias if used.</p> <p>When using this action with an access point, you must direct requests to the access point hostname. The access point hostname takes the form <i>AccessPointName</i>-<i>AccountId</i>.s3-accesspoint.<i>Region</i>.amazonaws.com. When using this action with an access point through the Amazon Web Services SDKs, you provide the access point ARN in place of the bucket name. For more information about access point ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-access-points.html">Using access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>When you use this action with Amazon S3 on Outposts, you must direct requests to the S3 on Outposts hostname. The S3 on Outposts hostname takes the form <code> <i>AccessPointName</i>-<i>AccountId</i>.<i>outpostID</i>.s3-outposts.<i>Region</i>.amazonaws.com</code>. When you use this action with S3 on Outposts through the Amazon Web Services SDKs, you provide the Outposts access point ARN in place of the bucket name. For more information about S3 on Outposts ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3onOutposts.html">What is S3 on Outposts?</a> in the <i>Amazon S3 User Guide</i>.</p>',
    ),
  ),
  'Key?': type(ObjectKeySchema).and(
    type('unknown').describe('The object key of the newly created object.'),
  ),
  'ETag?': type(ETagSchema).and(
    type('unknown').describe(
      'Entity tag that identifies the newly created object\'s data. Objects with different object data will have different entity tags. The entity tag is an opaque string. The entity tag may or may not be an MD5 digest of the object data. If the entity tag is not an MD5 digest of the object data, it will contain one or more nonhexadecimal characters and/or will consist of less than 32 or more than 32 hexadecimal digits. For more information about how the entity tag is calculated, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html">Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumCRC32?': type(ChecksumCRC32Schema).and(
    type('unknown').describe(
      'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumCRC32C?': type(ChecksumCRC32CSchema).and(
    type('unknown').describe(
      'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumSHA1?': type(ChecksumSHA1Schema).and(
    type('unknown').describe(
      'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumSHA256?': type(ChecksumSHA256Schema).and(
    type('unknown').describe(
      'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
}).configure({ ref: 'CompleteMultipartUploadOutput' })

export type CompleteMultipartUploadOutput = typeof CompleteMultipartUploadOutputSchema.infer

export const PartNumberSchema = type('number.integer').configure({ ref: 'PartNumber' })

export type PartNumber = typeof PartNumberSchema.infer

export const CompletedPartSchema = type({
  'ETag?': type(ETagSchema).and(
    type('unknown').describe('Entity tag returned when the part was uploaded.'),
  ),
  'ChecksumCRC32?': type(ChecksumCRC32Schema).and(
    type('unknown').describe(
      'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumCRC32C?': type(ChecksumCRC32CSchema).and(
    type('unknown').describe(
      'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumSHA1?': type(ChecksumSHA1Schema).and(
    type('unknown').describe(
      'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumSHA256?': type(ChecksumSHA256Schema).and(
    type('unknown').describe(
      'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'PartNumber?': type(PartNumberSchema).and(
    type('unknown').describe(
      'Part number that identifies the part. This is a positive integer between 1 and 10,000.',
    ),
  ),
})
  .describe('Details of the parts that were uploaded.')
  .configure({ ref: 'CompletedPart' })

export type CompletedPart = typeof CompletedPartSchema.infer

export const CompletedPartListSchema = type(CompletedPartSchema)
  .array()
  .configure({ ref: 'CompletedPartList' })

export type CompletedPartList = typeof CompletedPartListSchema.infer

export const LastModifiedSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'LastModified' })

export type LastModified = typeof LastModifiedSchema.infer

export const CopyObjectResultSchema = type({
  'ETag?': type(ETagSchema).and(
    type('unknown').describe(
      'Returns the ETag of the new object. The ETag reflects only changes to the contents of an object, not its metadata.',
    ),
  ),
  'LastModified?': type(LastModifiedSchema).and(
    type('unknown').describe('Creation date of the object.'),
  ),
  'ChecksumCRC32?': type(ChecksumCRC32Schema).and(
    type('unknown').describe(
      'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumCRC32C?': type(ChecksumCRC32CSchema).and(
    type('unknown').describe(
      'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumSHA1?': type(ChecksumSHA1Schema).and(
    type('unknown').describe(
      'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumSHA256?': type(ChecksumSHA256Schema).and(
    type('unknown').describe(
      'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
})
  .describe('Container for all response elements.')
  .configure({ ref: 'CopyObjectResult' })

export type CopyObjectResult = typeof CopyObjectResultSchema.infer

export const CopyObjectOutputSchema = type({
  'CopyObjectResult?': type(CopyObjectResultSchema).and(
    type('unknown').describe('Container for all response elements.'),
  ),
}).configure({ ref: 'CopyObjectOutput' })

export type CopyObjectOutput = typeof CopyObjectOutputSchema.infer

export const MetadataValueSchema = type('string').configure({ ref: 'MetadataValue' })

export type MetadataValue = typeof MetadataValueSchema.infer

export const ObjectNotInActiveTierErrorSchema = type('unknown').configure({
  ref: 'ObjectNotInActiveTierError',
})

export type ObjectNotInActiveTierError = typeof ObjectNotInActiveTierErrorSchema.infer

export const CreateBucketOutputSchema = type({}).configure({ ref: 'CreateBucketOutput' })

export type CreateBucketOutput = typeof CreateBucketOutputSchema.infer

export const BucketLocationConstraintSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'BucketLocationConstraint' })

export type BucketLocationConstraint = typeof BucketLocationConstraintSchema.infer

export const BucketAlreadyExistsSchema = type('unknown').configure({ ref: 'BucketAlreadyExists' })

export type BucketAlreadyExists = typeof BucketAlreadyExistsSchema.infer

export const BucketAlreadyOwnedByYouSchema = type('unknown').configure({
  ref: 'BucketAlreadyOwnedByYou',
})

export type BucketAlreadyOwnedByYou = typeof BucketAlreadyOwnedByYouSchema.infer

export const MultipartUploadIdSchema = type('string').configure({ ref: 'MultipartUploadId' })

export type MultipartUploadId = typeof MultipartUploadIdSchema.infer

export const CreateMultipartUploadOutputSchema = type({
  'Bucket?': type(BucketNameSchema).and(
    type('unknown').describe(
      '<p>The name of the bucket to which the multipart upload was initiated. Does not return the access point ARN or access point alias if used.</p> <p>When using this action with an access point, you must direct requests to the access point hostname. The access point hostname takes the form <i>AccessPointName</i>-<i>AccountId</i>.s3-accesspoint.<i>Region</i>.amazonaws.com. When using this action with an access point through the Amazon Web Services SDKs, you provide the access point ARN in place of the bucket name. For more information about access point ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-access-points.html">Using access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>When you use this action with Amazon S3 on Outposts, you must direct requests to the S3 on Outposts hostname. The S3 on Outposts hostname takes the form <code> <i>AccessPointName</i>-<i>AccountId</i>.<i>outpostID</i>.s3-outposts.<i>Region</i>.amazonaws.com</code>. When you use this action with S3 on Outposts through the Amazon Web Services SDKs, you provide the Outposts access point ARN in place of the bucket name. For more information about S3 on Outposts ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3onOutposts.html">What is S3 on Outposts?</a> in the <i>Amazon S3 User Guide</i>.</p>',
    ),
  ),
  'Key?': type(ObjectKeySchema).and(
    type('unknown').describe('Object key for which the multipart upload was initiated.'),
  ),
  'UploadId?': type(MultipartUploadIdSchema).and(
    type('unknown').describe('ID for the initiated multipart upload.'),
  ),
}).configure({ ref: 'CreateMultipartUploadOutput' })

export type CreateMultipartUploadOutput = typeof CreateMultipartUploadOutputSchema.infer

export const DeleteObjectOutputSchema = type({}).configure({ ref: 'DeleteObjectOutput' })

export type DeleteObjectOutput = typeof DeleteObjectOutputSchema.infer

export const DeleteObjectTaggingOutputSchema = type({}).configure({
  ref: 'DeleteObjectTaggingOutput',
})

export type DeleteObjectTaggingOutput = typeof DeleteObjectTaggingOutputSchema.infer

export const ObjectVersionIdSchema = type('string').configure({ ref: 'ObjectVersionId' })

export type ObjectVersionId = typeof ObjectVersionIdSchema.infer

export const DeleteMarkerSchema = type('boolean').configure({ ref: 'DeleteMarker' })

export type DeleteMarker = typeof DeleteMarkerSchema.infer

export const DeleteMarkerVersionIdSchema = type('string').configure({
  ref: 'DeleteMarkerVersionId',
})

export type DeleteMarkerVersionId = typeof DeleteMarkerVersionIdSchema.infer

export const DeletedObjectSchema = type({
  'Key?': type(ObjectKeySchema).and(type('unknown').describe('The name of the deleted object.')),
  'VersionId?': type(ObjectVersionIdSchema).and(
    type('unknown').describe('The version ID of the deleted object.'),
  ),
  'DeleteMarker?': type(DeleteMarkerSchema).and(
    type('unknown').describe(
      'Specifies whether the versioned object that was permanently deleted was (true) or was not (false) a delete marker. In a simple DELETE, this header indicates whether (true) or not (false) a delete marker was created.',
    ),
  ),
  'DeleteMarkerVersionId?': type(DeleteMarkerVersionIdSchema).and(
    type('unknown').describe(
      'The version ID of the delete marker created as a result of the DELETE operation. If you delete a specific object version, the value returned by this header is the version ID of the object version deleted.',
    ),
  ),
})
  .describe('Information about the deleted object.')
  .configure({ ref: 'DeletedObject' })

export type DeletedObject = typeof DeletedObjectSchema.infer

export const DeletedObjectsSchema = type(DeletedObjectSchema)
  .array()
  .configure({ ref: 'DeletedObjects' })

export type DeletedObjects = typeof DeletedObjectsSchema.infer

export const CodeSchema = type('string').configure({ ref: 'Code' })

export type Code = typeof CodeSchema.infer

export const MessageSchema = type('string').configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const ErrorSchema = type({
  'Key?': type(ObjectKeySchema).and(type('unknown').describe('The error key.')),
  'VersionId?': type(ObjectVersionIdSchema).and(
    type('unknown').describe('The version ID of the error.'),
  ),
  'Code?': type(CodeSchema).and(
    type('unknown').describe(
      '<p>The error code is a string that uniquely identifies an error condition. It is meant to be read and understood by programs that detect and handle errors by type. The following is a list of Amazon S3 error codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/ErrorResponses.html">Error responses</a>.</p> <ul> <li> <ul> <li> <p> <i>Code:</i> AccessDenied </p> </li> <li> <p> <i>Description:</i> Access Denied</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> AccountProblem</p> </li> <li> <p> <i>Description:</i> There is a problem with your Amazon Web Services account that prevents the action from completing successfully. Contact Amazon Web Services Support for further assistance.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> AllAccessDisabled</p> </li> <li> <p> <i>Description:</i> All access to this Amazon S3 resource has been disabled. Contact Amazon Web Services Support for further assistance.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> AmbiguousGrantByEmailAddress</p> </li> <li> <p> <i>Description:</i> The email address you provided is associated with more than one account.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> AuthorizationHeaderMalformed</p> </li> <li> <p> <i>Description:</i> The authorization header you provided is invalid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>HTTP Status Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> BadDigest</p> </li> <li> <p> <i>Description:</i> The Content-MD5 you specified did not match what we received.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> BucketAlreadyExists</p> </li> <li> <p> <i>Description:</i> The requested bucket name is not available. The bucket namespace is shared by all users of the system. Please select a different name and try again.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> BucketAlreadyOwnedByYou</p> </li> <li> <p> <i>Description:</i> The bucket you tried to create already exists, and you own it. Amazon S3 returns this error in all Amazon Web Services Regions except in the North Virginia Region. For legacy compatibility, if you re-create an existing bucket that you already own in the North Virginia Region, Amazon S3 returns 200 OK and resets the bucket access control lists (ACLs).</p> </li> <li> <p> <i>Code:</i> 409 Conflict (in all Regions except the North Virginia Region) </p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> BucketNotEmpty</p> </li> <li> <p> <i>Description:</i> The bucket you tried to delete is not empty.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> CredentialsNotSupported</p> </li> <li> <p> <i>Description:</i> This request does not support credentials.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> CrossLocationLoggingProhibited</p> </li> <li> <p> <i>Description:</i> Cross-location logging not allowed. Buckets in one geographic location cannot log information to a bucket in another location.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> EntityTooSmall</p> </li> <li> <p> <i>Description:</i> Your proposed upload is smaller than the minimum allowed object size.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> EntityTooLarge</p> </li> <li> <p> <i>Description:</i> Your proposed upload exceeds the maximum allowed object size.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> ExpiredToken</p> </li> <li> <p> <i>Description:</i> The provided token has expired.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> IllegalVersioningConfigurationException </p> </li> <li> <p> <i>Description:</i> Indicates that the versioning configuration specified in the request is invalid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> IncompleteBody</p> </li> <li> <p> <i>Description:</i> You did not provide the number of bytes specified by the Content-Length HTTP header</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> IncorrectNumberOfFilesInPostRequest</p> </li> <li> <p> <i>Description:</i> POST requires exactly one file upload per request.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InlineDataTooLarge</p> </li> <li> <p> <i>Description:</i> Inline data exceeds the maximum allowed size.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InternalError</p> </li> <li> <p> <i>Description:</i> We encountered an internal error. Please try again.</p> </li> <li> <p> <i>HTTP Status Code:</i> 500 Internal Server Error</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Server</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidAccessKeyId</p> </li> <li> <p> <i>Description:</i> The Amazon Web Services access key ID you provided does not exist in our records.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidAddressingHeader</p> </li> <li> <p> <i>Description:</i> You must specify the Anonymous role.</p> </li> <li> <p> <i>HTTP Status Code:</i> N/A</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidArgument</p> </li> <li> <p> <i>Description:</i> Invalid Argument</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidBucketName</p> </li> <li> <p> <i>Description:</i> The specified bucket is not valid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidBucketState</p> </li> <li> <p> <i>Description:</i> The request is not valid with the current state of the bucket.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidDigest</p> </li> <li> <p> <i>Description:</i> The Content-MD5 you specified is not valid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidEncryptionAlgorithmError</p> </li> <li> <p> <i>Description:</i> The encryption request you specified is not valid. The valid value is AES256.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidLocationConstraint</p> </li> <li> <p> <i>Description:</i> The specified location constraint is not valid. For more information about Regions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingBucket.html#access-bucket-intro">How to Select a Region for Your Buckets</a>. </p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidObjectState</p> </li> <li> <p> <i>Description:</i> The action is not valid for the current state of the object.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidPart</p> </li> <li> <p> <i>Description:</i> One or more of the specified parts could not be found. The part might not have been uploaded, or the specified entity tag might not have matched the part\'s entity tag.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidPartOrder</p> </li> <li> <p> <i>Description:</i> The list of parts was not in ascending order. Parts list must be specified in order by part number.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidPayer</p> </li> <li> <p> <i>Description:</i> All access to this object has been disabled. Please contact Amazon Web Services Support for further assistance.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidPolicyDocument</p> </li> <li> <p> <i>Description:</i> The content of the form does not meet the conditions specified in the policy document.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRange</p> </li> <li> <p> <i>Description:</i> The requested range cannot be satisfied.</p> </li> <li> <p> <i>HTTP Status Code:</i> 416 Requested Range Not Satisfiable</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Please use <code>AWS4-HMAC-SHA256</code>.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> SOAP requests must be made over an HTTPS connection.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Acceleration is not supported for buckets with non-DNS compliant names.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Acceleration is not supported for buckets with periods (.) in their names.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Accelerate endpoint only supports virtual style requests.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Accelerate is not configured on this bucket.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Accelerate is disabled on this bucket.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Acceleration is not supported on this bucket. Contact Amazon Web Services Support for more information.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Acceleration cannot be enabled on this bucket. Contact Amazon Web Services Support for more information.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidSecurity</p> </li> <li> <p> <i>Description:</i> The provided security credentials are not valid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidSOAPRequest</p> </li> <li> <p> <i>Description:</i> The SOAP request body is invalid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidStorageClass</p> </li> <li> <p> <i>Description:</i> The storage class you specified is not valid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidTargetBucketForLogging</p> </li> <li> <p> <i>Description:</i> The target bucket for logging does not exist, is not owned by you, or does not have the appropriate grants for the log-delivery group. </p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidToken</p> </li> <li> <p> <i>Description:</i> The provided token is malformed or otherwise invalid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidURI</p> </li> <li> <p> <i>Description:</i> Couldn\'t parse the specified URI.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> KeyTooLongError</p> </li> <li> <p> <i>Description:</i> Your key is too long.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MalformedACLError</p> </li> <li> <p> <i>Description:</i> The XML you provided was not well-formed or did not validate against our published schema.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MalformedPOSTRequest </p> </li> <li> <p> <i>Description:</i> The body of your POST request is not well-formed multipart/form-data.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MalformedXML</p> </li> <li> <p> <i>Description:</i> This happens when the user sends malformed XML (XML that doesn\'t conform to the published XSD) for the configuration. The error message is, "The XML you provided was not well-formed or did not validate against our published schema." </p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MaxMessageLengthExceeded</p> </li> <li> <p> <i>Description:</i> Your request was too big.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MaxPostPreDataLengthExceededError</p> </li> <li> <p> <i>Description:</i> Your POST request fields preceding the upload file were too large.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MetadataTooLarge</p> </li> <li> <p> <i>Description:</i> Your metadata headers exceed the maximum allowed metadata size.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MethodNotAllowed</p> </li> <li> <p> <i>Description:</i> The specified method is not allowed against this resource.</p> </li> <li> <p> <i>HTTP Status Code:</i> 405 Method Not Allowed</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingAttachment</p> </li> <li> <p> <i>Description:</i> A SOAP attachment was expected, but none were found.</p> </li> <li> <p> <i>HTTP Status Code:</i> N/A</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingContentLength</p> </li> <li> <p> <i>Description:</i> You must provide the Content-Length HTTP header.</p> </li> <li> <p> <i>HTTP Status Code:</i> 411 Length Required</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingRequestBodyError</p> </li> <li> <p> <i>Description:</i> This happens when the user sends an empty XML document as a request. The error message is, "Request body is empty." </p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingSecurityElement</p> </li> <li> <p> <i>Description:</i> The SOAP 1.1 request is missing a security element.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingSecurityHeader</p> </li> <li> <p> <i>Description:</i> Your request is missing a required header.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoLoggingStatusForKey</p> </li> <li> <p> <i>Description:</i> There is no such thing as a logging status subresource for a key.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchBucket</p> </li> <li> <p> <i>Description:</i> The specified bucket does not exist.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchBucketPolicy</p> </li> <li> <p> <i>Description:</i> The specified bucket does not have a bucket policy.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchKey</p> </li> <li> <p> <i>Description:</i> The specified key does not exist.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchLifecycleConfiguration</p> </li> <li> <p> <i>Description:</i> The lifecycle configuration does not exist. </p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchUpload</p> </li> <li> <p> <i>Description:</i> The specified multipart upload does not exist. The upload ID might be invalid, or the multipart upload might have been aborted or completed.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchVersion </p> </li> <li> <p> <i>Description:</i> Indicates that the version ID specified in the request does not match an existing version.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NotImplemented</p> </li> <li> <p> <i>Description:</i> A header you provided implies functionality that is not implemented.</p> </li> <li> <p> <i>HTTP Status Code:</i> 501 Not Implemented</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Server</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NotSignedUp</p> </li> <li> <p> <i>Description:</i> Your account is not signed up for the Amazon S3 service. You must sign up before you can use Amazon S3. You can sign up at the following URL: <a href="http://aws.amazon.com/s3">Amazon S3</a> </p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> OperationAborted</p> </li> <li> <p> <i>Description:</i> A conflicting conditional action is currently in progress against this resource. Try again.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> PermanentRedirect</p> </li> <li> <p> <i>Description:</i> The bucket you are attempting to access must be addressed using the specified endpoint. Send all future requests to this endpoint.</p> </li> <li> <p> <i>HTTP Status Code:</i> 301 Moved Permanently</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> PreconditionFailed</p> </li> <li> <p> <i>Description:</i> At least one of the preconditions you specified did not hold.</p> </li> <li> <p> <i>HTTP Status Code:</i> 412 Precondition Failed</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> Redirect</p> </li> <li> <p> <i>Description:</i> Temporary redirect.</p> </li> <li> <p> <i>HTTP Status Code:</i> 307 Moved Temporarily</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RestoreAlreadyInProgress</p> </li> <li> <p> <i>Description:</i> Object restore is already in progress.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RequestIsNotMultiPartContent</p> </li> <li> <p> <i>Description:</i> Bucket POST must be of the enclosure-type multipart/form-data.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RequestTimeout</p> </li> <li> <p> <i>Description:</i> Your socket connection to the server was not read from or written to within the timeout period.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RequestTimeTooSkewed</p> </li> <li> <p> <i>Description:</i> The difference between the request time and the server\'s time is too large.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RequestTorrentOfBucketError</p> </li> <li> <p> <i>Description:</i> Requesting the torrent file of a bucket is not permitted.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> SignatureDoesNotMatch</p> </li> <li> <p> <i>Description:</i> The request signature we calculated does not match the signature you provided. Check your Amazon Web Services secret access key and signing method. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RESTAuthentication.html">REST Authentication</a> and <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/SOAPAuthentication.html">SOAP Authentication</a> for details.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> ServiceUnavailable</p> </li> <li> <p> <i>Description:</i> Service is unable to handle request.</p> </li> <li> <p> <i>HTTP Status Code:</i> 503 Service Unavailable</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Server</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> SlowDown</p> </li> <li> <p> <i>Description:</i> Reduce your request rate.</p> </li> <li> <p> <i>HTTP Status Code:</i> 503 Slow Down</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Server</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> TemporaryRedirect</p> </li> <li> <p> <i>Description:</i> You are being redirected to the bucket while DNS updates.</p> </li> <li> <p> <i>HTTP Status Code:</i> 307 Moved Temporarily</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> TokenRefreshRequired</p> </li> <li> <p> <i>Description:</i> The provided token must be refreshed.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> TooManyBuckets</p> </li> <li> <p> <i>Description:</i> You have attempted to create more buckets than allowed.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> UnexpectedContent</p> </li> <li> <p> <i>Description:</i> This request does not support content.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> UnresolvableGrantByEmailAddress</p> </li> <li> <p> <i>Description:</i> The email address you provided does not match any account on record.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> UserKeyMustBeSpecified</p> </li> <li> <p> <i>Description:</i> The bucket POST must contain the specified field name. If it is specified, check the order of the fields.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> </ul> <p/>',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      "The error message contains a generic description of the error condition in English. It is intended for a human audience. Simple programs display the message directly to the end user if they encounter an error condition they don't know how or don't care to handle. Sophisticated programs with more exhaustive error handling and proper internationalization are more likely to ignore the error message.",
    ),
  ),
})
  .describe('Container for all error elements.')
  .configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const ErrorsSchema = type(ErrorSchema).array().configure({ ref: 'Errors' })

export type Errors = typeof ErrorsSchema.infer

export const DeleteObjectsOutputSchema = type({
  'Deleted?': type(DeletedObjectsSchema).and(
    type('unknown').describe(
      'Container element for a successful delete. It identifies the object that was successfully deleted.',
    ),
  ),
  'Errors?': type(ErrorsSchema).and(
    type('unknown').describe(
      'Container for a failed delete action that describes the object that Amazon S3 attempted to delete and the error it encountered.',
    ),
  ),
}).configure({ ref: 'DeleteObjectsOutput' })

export type DeleteObjectsOutput = typeof DeleteObjectsOutputSchema.infer

export const ObjectIdentifierSchema = type({
  Key: type(ObjectKeySchema).and(
    type('unknown').describe(
      '<p>Key name of the object.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
    ),
  ),
  'VersionId?': type(ObjectVersionIdSchema).and(
    type('unknown').describe('VersionId for the specific version of the object to delete.'),
  ),
})
  .describe('Object Identifier is unique value to identify objects.')
  .configure({ ref: 'ObjectIdentifier' })

export type ObjectIdentifier = typeof ObjectIdentifierSchema.infer

export const ObjectIdentifierListSchema = type(ObjectIdentifierSchema)
  .array()
  .configure({ ref: 'ObjectIdentifierList' })

export type ObjectIdentifierList = typeof ObjectIdentifierListSchema.infer

export const QuietSchema = type('boolean').configure({ ref: 'Quiet' })

export type Quiet = typeof QuietSchema.infer

export const BucketAccelerateStatusSchema = type("'Enabled' | 'Suspended'").configure({
  ref: 'BucketAccelerateStatus',
})

export type BucketAccelerateStatus = typeof BucketAccelerateStatusSchema.infer

export const GetBucketAccelerateConfigurationOutputSchema = type({
  'Status?': type(BucketAccelerateStatusSchema).and(
    type('unknown').describe('The accelerate configuration of the bucket.'),
  ),
}).configure({ ref: 'GetBucketAccelerateConfigurationOutput' })

export type GetBucketAccelerateConfigurationOutput =
  typeof GetBucketAccelerateConfigurationOutputSchema.infer

export const DisplayNameSchema = type('string').configure({ ref: 'DisplayName' })

export type DisplayName = typeof DisplayNameSchema.infer

export const IDSchema = type('string').configure({ ref: 'ID' })

export type ID = typeof IDSchema.infer

export const OwnerSchema = type({
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe(
      '<p>Container for the display name of the owner. This value is only supported in the following Amazon Web Services Regions:</p> <ul> <li> <p>US East (N. Virginia)</p> </li> <li> <p>US West (N. California)</p> </li> <li> <p>US West (Oregon)</p> </li> <li> <p>Asia Pacific (Singapore)</p> </li> <li> <p>Asia Pacific (Sydney)</p> </li> <li> <p>Asia Pacific (Tokyo)</p> </li> <li> <p>Europe (Ireland)</p> </li> <li> <p>South America (São Paulo)</p> </li> </ul>',
    ),
  ),
  'ID?': type(IDSchema).and(type('unknown').describe('Container for the ID of the owner.')),
})
  .describe("Container for the owner's display name and ID.")
  .configure({ ref: 'Owner' })

export type Owner = typeof OwnerSchema.infer

export const EmailAddressSchema = type('string').configure({ ref: 'EmailAddress' })

export type EmailAddress = typeof EmailAddressSchema.infer

export const TypeSchema = type("'CanonicalUser' | 'AmazonCustomerByEmail' | 'Group'").configure({
  ref: 'Type',
})

export type Type = typeof TypeSchema.infer

export const URISchema = type('string').configure({ ref: 'URI' })

export type URI = typeof URISchema.infer

export const GranteeSchema = type({
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe('Screen name of the grantee.'),
  ),
  'EmailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe(
      '<p>Email address of the grantee.</p> <note> <p>Using email addresses to specify a grantee is only supported in the following Amazon Web Services Regions: </p> <ul> <li> <p>US East (N. Virginia)</p> </li> <li> <p>US West (N. California)</p> </li> <li> <p> US West (Oregon)</p> </li> <li> <p> Asia Pacific (Singapore)</p> </li> <li> <p>Asia Pacific (Sydney)</p> </li> <li> <p>Asia Pacific (Tokyo)</p> </li> <li> <p>Europe (Ireland)</p> </li> <li> <p>South America (São Paulo)</p> </li> </ul> <p>For a list of all the Amazon S3 supported Regions and endpoints, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#s3_region">Regions and Endpoints</a> in the Amazon Web Services General Reference.</p> </note>',
    ),
  ),
  'ID?': type(IDSchema).and(type('unknown').describe('The canonical user ID of the grantee.')),
  Type: type(TypeSchema).and(type('unknown').describe('Type of grantee')),
  'URI?': type(URISchema).and(type('unknown').describe('URI of the grantee group.')),
})
  .describe('Container for the person being granted permissions.')
  .configure({ ref: 'Grantee' })

export type Grantee = typeof GranteeSchema.infer

export const PermissionSchema = type(
  "'FULL_CONTROL' | 'WRITE' | 'WRITE_ACP' | 'READ' | 'READ_ACP'",
).configure({ ref: 'Permission' })

export type Permission = typeof PermissionSchema.infer

export const GrantSchema = type({
  'Grantee?': type(GranteeSchema).and(
    type('unknown').describe('The person being granted permissions.'),
  ),
  'Permission?': type(PermissionSchema).and(
    type('unknown').describe('Specifies the permission given to the grantee.'),
  ),
})
  .describe('Container for grant information.')
  .configure({ ref: 'Grant' })

export type Grant = typeof GrantSchema.infer

export const GrantsSchema = type(type(GrantSchema).and('unknown'))
  .array()
  .configure({ ref: 'Grants' })

export type Grants = typeof GrantsSchema.infer

export const GetBucketAclOutputSchema = type({
  'Owner?': type(OwnerSchema).and(
    type('unknown').describe("Container for the bucket owner's display name and ID."),
  ),
  'Grants?': type(GrantsSchema).and(type('unknown').describe('A list of grants.')),
}).configure({ ref: 'GetBucketAclOutput' })

export type GetBucketAclOutput = typeof GetBucketAclOutputSchema.infer

export const AnalyticsIdSchema = type('string').configure({ ref: 'AnalyticsId' })

export type AnalyticsId = typeof AnalyticsIdSchema.infer

export const PrefixSchema = type('string').configure({ ref: 'Prefix' })

export type Prefix = typeof PrefixSchema.infer

export const ValueSchema = type('string').configure({ ref: 'Value' })

export type Value = typeof ValueSchema.infer

export const TagSchema = type({
  Key: type(ObjectKeySchema).and(type('unknown').describe('Name of the object key.')),
  Value: type(ValueSchema).and(type('unknown').describe('Value of the tag.')),
})
  .describe('A container of a key value name pair.')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagSetSchema = type(type(TagSchema).and('unknown'))
  .array()
  .configure({ ref: 'TagSet' })

export type TagSet = typeof TagSetSchema.infer

export const AnalyticsAndOperatorSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      'The prefix to use when evaluating an AND predicate: The prefix that an object must have to be included in the metrics results.',
    ),
  ),
  'Tags?': type(TagSetSchema).and(
    type('unknown').describe('The list of tags to use when evaluating an AND predicate.'),
  ),
})
  .describe(
    'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates in any combination, and an object must match all of the predicates for the filter to apply.',
  )
  .configure({ ref: 'AnalyticsAndOperator' })

export type AnalyticsAndOperator = typeof AnalyticsAndOperatorSchema.infer

export const AnalyticsFilterSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe('The prefix to use when evaluating an analytics filter.'),
  ),
  'Tag?': type(TagSchema).and(
    type('unknown').describe('The tag to use when evaluating an analytics filter.'),
  ),
  'And?': type(AnalyticsAndOperatorSchema).and(
    type('unknown').describe(
      'A conjunction (logical AND) of predicates, which is used in evaluating an analytics filter. The operator must have at least two predicates.',
    ),
  ),
})
  .describe(
    'The filter used to describe a set of objects for analyses. A filter must have exactly one prefix, one tag, or one conjunction (AnalyticsAndOperator). If no filter is provided, all objects will be considered in any analysis.',
  )
  .configure({ ref: 'AnalyticsFilter' })

export type AnalyticsFilter = typeof AnalyticsFilterSchema.infer

export const StorageClassAnalysisSchemaVersionSchema = type("'V_1'").configure({
  ref: 'StorageClassAnalysisSchemaVersion',
})

export type StorageClassAnalysisSchemaVersion = typeof StorageClassAnalysisSchemaVersionSchema.infer

export const AnalyticsS3ExportFileFormatSchema = type("'CSV'").configure({
  ref: 'AnalyticsS3ExportFileFormat',
})

export type AnalyticsS3ExportFileFormat = typeof AnalyticsS3ExportFileFormatSchema.infer

export const AccountIdSchema = type('string').configure({ ref: 'AccountId' })

export type AccountId = typeof AccountIdSchema.infer

export const AnalyticsS3BucketDestinationSchema = type({
  Format: type(AnalyticsS3ExportFileFormatSchema).and(
    type('unknown').describe('Specifies the file format used when exporting data to Amazon S3.'),
  ),
  'BucketAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      '<p>The account ID that owns the destination S3 bucket. If no account ID is provided, the owner is not validated before exporting data.</p> <note> <p> Although this value is optional, we strongly recommend that you set it to help prevent problems if the destination bucket ownership changes. </p> </note>',
    ),
  ),
  Bucket: type(BucketNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the bucket to which data is exported.',
    ),
  ),
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      'The prefix to use when exporting data. The prefix is prepended to all results.',
    ),
  ),
})
  .describe('Contains information about where to publish the analytics results.')
  .configure({ ref: 'AnalyticsS3BucketDestination' })

export type AnalyticsS3BucketDestination = typeof AnalyticsS3BucketDestinationSchema.infer

export const AnalyticsExportDestinationSchema = type({
  S3BucketDestination: type(AnalyticsS3BucketDestinationSchema).and(
    type('unknown').describe('A destination signifying output to an S3 bucket.'),
  ),
})
  .describe('Where to publish the analytics results.')
  .configure({ ref: 'AnalyticsExportDestination' })

export type AnalyticsExportDestination = typeof AnalyticsExportDestinationSchema.infer

export const StorageClassAnalysisDataExportSchema = type({
  OutputSchemaVersion: type(StorageClassAnalysisSchemaVersionSchema).and(
    type('unknown').describe(
      'The version of the output schema to use when exporting data. Must be <code>V_1</code>.',
    ),
  ),
  Destination: type(AnalyticsExportDestinationSchema).and(
    type('unknown').describe('The place to store the data for an analysis.'),
  ),
})
  .describe(
    'Container for data related to the storage class analysis for an Amazon S3 bucket for export.',
  )
  .configure({ ref: 'StorageClassAnalysisDataExport' })

export type StorageClassAnalysisDataExport = typeof StorageClassAnalysisDataExportSchema.infer

export const StorageClassAnalysisSchema = type({
  'DataExport?': type(StorageClassAnalysisDataExportSchema).and(
    type('unknown').describe(
      'Specifies how data related to the storage class analysis for an Amazon S3 bucket should be exported.',
    ),
  ),
})
  .describe(
    'Specifies data related to access patterns to be collected and made available to analyze the tradeoffs between different storage classes for an Amazon S3 bucket.',
  )
  .configure({ ref: 'StorageClassAnalysis' })

export type StorageClassAnalysis = typeof StorageClassAnalysisSchema.infer

export const AnalyticsConfigurationSchema = type({
  Id: type(AnalyticsIdSchema).and(
    type('unknown').describe('The ID that identifies the analytics configuration.'),
  ),
  'Filter?': type(AnalyticsFilterSchema).and(
    type('unknown').describe(
      'The filter used to describe a set of objects for analyses. A filter must have exactly one prefix, one tag, or one conjunction (AnalyticsAndOperator). If no filter is provided, all objects will be considered in any analysis.',
    ),
  ),
  StorageClassAnalysis: type(StorageClassAnalysisSchema).and(
    type('unknown').describe(
      ' Contains data related to access patterns to be collected and made available to analyze the tradeoffs between different storage classes. ',
    ),
  ),
})
  .describe(
    'Specifies the configuration and any analyses for the analytics filter of an Amazon S3 bucket.',
  )
  .configure({ ref: 'AnalyticsConfiguration' })

export type AnalyticsConfiguration = typeof AnalyticsConfigurationSchema.infer

export const GetBucketAnalyticsConfigurationOutputSchema = type({
  'AnalyticsConfiguration?': type(AnalyticsConfigurationSchema).and(
    type('unknown').describe('The configuration and any analyses for the analytics filter.'),
  ),
}).configure({ ref: 'GetBucketAnalyticsConfigurationOutput' })

export type GetBucketAnalyticsConfigurationOutput =
  typeof GetBucketAnalyticsConfigurationOutputSchema.infer

export const AllowedHeaderSchema = type('string').configure({ ref: 'AllowedHeader' })

export type AllowedHeader = typeof AllowedHeaderSchema.infer

export const AllowedHeadersSchema = type(AllowedHeaderSchema)
  .array()
  .configure({ ref: 'AllowedHeaders' })

export type AllowedHeaders = typeof AllowedHeadersSchema.infer

export const AllowedMethodSchema = type('string').configure({ ref: 'AllowedMethod' })

export type AllowedMethod = typeof AllowedMethodSchema.infer

export const AllowedMethodsSchema = type(AllowedMethodSchema)
  .array()
  .configure({ ref: 'AllowedMethods' })

export type AllowedMethods = typeof AllowedMethodsSchema.infer

export const AllowedOriginSchema = type('string').configure({ ref: 'AllowedOrigin' })

export type AllowedOrigin = typeof AllowedOriginSchema.infer

export const AllowedOriginsSchema = type(AllowedOriginSchema)
  .array()
  .configure({ ref: 'AllowedOrigins' })

export type AllowedOrigins = typeof AllowedOriginsSchema.infer

export const ExposeHeaderSchema = type('string').configure({ ref: 'ExposeHeader' })

export type ExposeHeader = typeof ExposeHeaderSchema.infer

export const ExposeHeadersSchema = type(ExposeHeaderSchema)
  .array()
  .configure({ ref: 'ExposeHeaders' })

export type ExposeHeaders = typeof ExposeHeadersSchema.infer

export const MaxAgeSecondsSchema = type('number.integer').configure({ ref: 'MaxAgeSeconds' })

export type MaxAgeSeconds = typeof MaxAgeSecondsSchema.infer

export const CORSRuleSchema = type({
  'ID?': type(IDSchema).and(
    type('unknown').describe(
      'Unique identifier for the rule. The value cannot be longer than 255 characters.',
    ),
  ),
  'AllowedHeaders?': type(AllowedHeadersSchema).and(
    type('unknown').describe(
      'Headers that are specified in the <code>Access-Control-Request-Headers</code> header. These headers are allowed in a preflight OPTIONS request. In response to any preflight OPTIONS request, Amazon S3 returns any requested headers that are allowed.',
    ),
  ),
  AllowedMethods: type(AllowedMethodsSchema).and(
    type('unknown').describe(
      'An HTTP method that you allow the origin to execute. Valid values are <code>GET</code>, <code>PUT</code>, <code>HEAD</code>, <code>POST</code>, and <code>DELETE</code>.',
    ),
  ),
  AllowedOrigins: type(AllowedOriginsSchema).and(
    type('unknown').describe(
      'One or more origins you want customers to be able to access the bucket from.',
    ),
  ),
  'ExposeHeaders?': type(ExposeHeadersSchema).and(
    type('unknown').describe(
      'One or more headers in the response that you want customers to be able to access from their applications (for example, from a JavaScript <code>XMLHttpRequest</code> object).',
    ),
  ),
  'MaxAgeSeconds?': type(MaxAgeSecondsSchema).and(
    type('unknown').describe(
      'The time in seconds that your browser is to cache the preflight response for the specified resource.',
    ),
  ),
})
  .describe('Specifies a cross-origin access rule for an Amazon S3 bucket.')
  .configure({ ref: 'CORSRule' })

export type CORSRule = typeof CORSRuleSchema.infer

export const CORSRulesSchema = type(CORSRuleSchema).array().configure({ ref: 'CORSRules' })

export type CORSRules = typeof CORSRulesSchema.infer

export const GetBucketCorsOutputSchema = type({
  'CORSRules?': type(CORSRulesSchema).and(
    type('unknown').describe(
      'A set of origins and methods (cross-origin access that you want to allow). You can add up to 100 rules to the configuration.',
    ),
  ),
}).configure({ ref: 'GetBucketCorsOutput' })

export type GetBucketCorsOutput = typeof GetBucketCorsOutputSchema.infer

export const ServerSideEncryptionSchema = type("'AES256' | 'aws:kms' | 'aws:kms:dsse'").configure({
  ref: 'ServerSideEncryption',
})

export type ServerSideEncryption = typeof ServerSideEncryptionSchema.infer

export const SSEKMSKeyIdSchema = type('string').configure({ ref: 'SSEKMSKeyId' })

export type SSEKMSKeyId = typeof SSEKMSKeyIdSchema.infer

export const ServerSideEncryptionByDefaultSchema = type({
  SSEAlgorithm: type(ServerSideEncryptionSchema).and(
    type('unknown').describe('Server-side encryption algorithm to use for the default encryption.'),
  ),
  'KMSMasterKeyID?': type(SSEKMSKeyIdSchema).and(
    type('unknown').describe(
      '<p>Amazon Web Services Key Management Service (KMS) customer Amazon Web Services KMS key ID to use for the default encryption. This parameter is allowed if and only if <code>SSEAlgorithm</code> is set to <code>aws:kms</code>.</p> <p>You can specify the key ID or the Amazon Resource Name (ARN) of the KMS key. If you use a key ID, you can run into a LogDestination undeliverable error when creating a VPC flow log. </p> <p>If you are using encryption with cross-account or Amazon Web Services service operations you must use a fully qualified KMS key ARN. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/bucket-encryption.html#bucket-encryption-update-bucket-policy">Using encryption for cross-account operations</a>. </p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul> <important> <p>Amazon S3 only supports symmetric encryption KMS keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Asymmetric keys in Amazon Web Services KMS</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.</p> </important>',
    ),
  ),
})
  .describe(
    'Describes the default server-side encryption to apply to new objects in the bucket. If a PUT Object request doesn\'t specify any server-side encryption, this default encryption will be applied. If you don\'t specify a customer managed key at configuration, Amazon S3 automatically creates an Amazon Web Services KMS key in your Amazon Web Services account the first time that you add an object encrypted with SSE-KMS to a bucket. By default, Amazon S3 uses this KMS key for SSE-KMS. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTencryption.html">PUT Bucket encryption</a> in the <i>Amazon S3 API Reference</i>.',
  )
  .configure({ ref: 'ServerSideEncryptionByDefault' })

export type ServerSideEncryptionByDefault = typeof ServerSideEncryptionByDefaultSchema.infer

export const BucketKeyEnabledSchema = type('boolean').configure({ ref: 'BucketKeyEnabled' })

export type BucketKeyEnabled = typeof BucketKeyEnabledSchema.infer

export const ServerSideEncryptionRuleSchema = type({
  'ApplyServerSideEncryptionByDefault?': type(ServerSideEncryptionByDefaultSchema).and(
    type('unknown').describe(
      "Specifies the default server-side encryption to apply to new objects in the bucket. If a PUT Object request doesn't specify any server-side encryption, this default encryption will be applied.",
    ),
  ),
  'BucketKeyEnabled?': type(BucketKeyEnabledSchema).and(
    type('unknown').describe(
      '<p>Specifies whether Amazon S3 should use an S3 Bucket Key with server-side encryption using KMS (SSE-KMS) for new objects in the bucket. Existing objects are not affected. Setting the <code>BucketKeyEnabled</code> element to <code>true</code> causes Amazon S3 to use an S3 Bucket Key. By default, S3 Bucket Key is not enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/bucket-key.html">Amazon S3 Bucket Keys</a> in the <i>Amazon S3 User Guide</i>.</p>',
    ),
  ),
})
  .describe('Specifies the default server-side encryption configuration.')
  .configure({ ref: 'ServerSideEncryptionRule' })

export type ServerSideEncryptionRule = typeof ServerSideEncryptionRuleSchema.infer

export const ServerSideEncryptionRulesSchema = type(ServerSideEncryptionRuleSchema)
  .array()
  .configure({ ref: 'ServerSideEncryptionRules' })

export type ServerSideEncryptionRules = typeof ServerSideEncryptionRulesSchema.infer

export const ServerSideEncryptionConfigurationSchema = type({
  Rules: type(ServerSideEncryptionRulesSchema).and(
    type('unknown').describe(
      'Container for information about a particular server-side encryption configuration rule.',
    ),
  ),
})
  .describe('Specifies the default server-side-encryption configuration.')
  .configure({ ref: 'ServerSideEncryptionConfiguration' })

export type ServerSideEncryptionConfiguration = typeof ServerSideEncryptionConfigurationSchema.infer

export const GetBucketEncryptionOutputSchema = type({
  'ServerSideEncryptionConfiguration?': ServerSideEncryptionConfigurationSchema,
}).configure({ ref: 'GetBucketEncryptionOutput' })

export type GetBucketEncryptionOutput = typeof GetBucketEncryptionOutputSchema.infer

export const IntelligentTieringIdSchema = type('string').configure({ ref: 'IntelligentTieringId' })

export type IntelligentTieringId = typeof IntelligentTieringIdSchema.infer

export const IntelligentTieringAndOperatorSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      'An object key name prefix that identifies the subset of objects to which the configuration applies.',
    ),
  ),
  'Tags?': type(TagSetSchema).and(
    type('unknown').describe(
      "All of these tags must exist in the object's tag set in order for the configuration to apply.",
    ),
  ),
})
  .describe(
    'A container for specifying S3 Intelligent-Tiering filters. The filters determine the subset of objects to which the rule applies.',
  )
  .configure({ ref: 'IntelligentTieringAndOperator' })

export type IntelligentTieringAndOperator = typeof IntelligentTieringAndOperatorSchema.infer

export const IntelligentTieringFilterSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      '<p>An object key name prefix that identifies the subset of objects to which the rule applies.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
    ),
  ),
  'Tag?': TagSchema,
  'And?': type(IntelligentTieringAndOperatorSchema).and(
    type('unknown').describe(
      'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates, and an object must match all of the predicates in order for the filter to apply.',
    ),
  ),
})
  .describe(
    'The <code>Filter</code> is used to identify objects that the S3 Intelligent-Tiering configuration applies to.',
  )
  .configure({ ref: 'IntelligentTieringFilter' })

export type IntelligentTieringFilter = typeof IntelligentTieringFilterSchema.infer

export const IntelligentTieringStatusSchema = type("'Enabled' | 'Disabled'").configure({
  ref: 'IntelligentTieringStatus',
})

export type IntelligentTieringStatus = typeof IntelligentTieringStatusSchema.infer

export const IntelligentTieringDaysSchema = type('number.integer').configure({
  ref: 'IntelligentTieringDays',
})

export type IntelligentTieringDays = typeof IntelligentTieringDaysSchema.infer

export const IntelligentTieringAccessTierSchema = type(
  "'ARCHIVE_ACCESS' | 'DEEP_ARCHIVE_ACCESS'",
).configure({ ref: 'IntelligentTieringAccessTier' })

export type IntelligentTieringAccessTier = typeof IntelligentTieringAccessTierSchema.infer

export const TieringSchema = type({
  Days: type(IntelligentTieringDaysSchema).and(
    type('unknown').describe(
      'The number of consecutive days of no access after which an object will be eligible to be transitioned to the corresponding tier. The minimum number of days specified for Archive Access tier must be at least 90 days and Deep Archive Access tier must be at least 180 days. The maximum can be up to 2 years (730 days).',
    ),
  ),
  AccessTier: type(IntelligentTieringAccessTierSchema).and(
    type('unknown').describe(
      'S3 Intelligent-Tiering access tier. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/storage-class-intro.html#sc-dynamic-data-access">Storage class for automatically optimizing frequently and infrequently accessed objects</a> for a list of access tiers in the S3 Intelligent-Tiering storage class.',
    ),
  ),
})
  .describe(
    'The S3 Intelligent-Tiering storage class is designed to optimize storage costs by automatically moving data to the most cost-effective storage access tier, without additional operational overhead.',
  )
  .configure({ ref: 'Tiering' })

export type Tiering = typeof TieringSchema.infer

export const TieringListSchema = type(TieringSchema).array().configure({ ref: 'TieringList' })

export type TieringList = typeof TieringListSchema.infer

export const IntelligentTieringConfigurationSchema = type({
  Id: type(IntelligentTieringIdSchema).and(
    type('unknown').describe('The ID used to identify the S3 Intelligent-Tiering configuration.'),
  ),
  'Filter?': type(IntelligentTieringFilterSchema).and(
    type('unknown').describe(
      "Specifies a bucket filter. The configuration only includes objects that meet the filter's criteria.",
    ),
  ),
  Status: type(IntelligentTieringStatusSchema).and(
    type('unknown').describe('Specifies the status of the configuration.'),
  ),
  Tierings: type(TieringListSchema).and(
    type('unknown').describe(
      'Specifies the S3 Intelligent-Tiering storage class tier of the configuration.',
    ),
  ),
})
  .describe(
    '<p>Specifies the S3 Intelligent-Tiering configuration for an Amazon S3 bucket.</p> <p>For information about the S3 Intelligent-Tiering storage class, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/storage-class-intro.html#sc-dynamic-data-access">Storage class for automatically optimizing frequently and infrequently accessed objects</a>.</p>',
  )
  .configure({ ref: 'IntelligentTieringConfiguration' })

export type IntelligentTieringConfiguration = typeof IntelligentTieringConfigurationSchema.infer

export const GetBucketIntelligentTieringConfigurationOutputSchema = type({
  'IntelligentTieringConfiguration?': type(IntelligentTieringConfigurationSchema).and(
    type('unknown').describe('Container for S3 Intelligent-Tiering configuration.'),
  ),
}).configure({ ref: 'GetBucketIntelligentTieringConfigurationOutput' })

export type GetBucketIntelligentTieringConfigurationOutput =
  typeof GetBucketIntelligentTieringConfigurationOutputSchema.infer

export const InventoryFormatSchema = type("'CSV' | 'ORC' | 'Parquet'").configure({
  ref: 'InventoryFormat',
})

export type InventoryFormat = typeof InventoryFormatSchema.infer

export const SSES3Schema = type({})
  .describe('Specifies the use of SSE-S3 to encrypt delivered inventory reports.')
  .configure({ ref: 'SSES3' })

export type SSES3 = typeof SSES3Schema.infer

export const SSEKMSSchema = type({
  KeyId: type(SSEKMSKeyIdSchema).and(
    type('unknown').describe(
      'Specifies the ID of the Key Management Service (KMS) symmetric encryption customer managed key to use for encrypting inventory reports.',
    ),
  ),
})
  .describe('Specifies the use of SSE-KMS to encrypt delivered inventory reports.')
  .configure({ ref: 'SSEKMS' })

export type SSEKMS = typeof SSEKMSSchema.infer

export const InventoryEncryptionSchema = type({
  'SSES3?': type(SSES3Schema).and(
    type('unknown').describe('Specifies the use of SSE-S3 to encrypt delivered inventory reports.'),
  ),
  'SSEKMS?': type(SSEKMSSchema).and(
    type('unknown').describe(
      'Specifies the use of SSE-KMS to encrypt delivered inventory reports.',
    ),
  ),
})
  .describe('Contains the type of server-side encryption used to encrypt the inventory results.')
  .configure({ ref: 'InventoryEncryption' })

export type InventoryEncryption = typeof InventoryEncryptionSchema.infer

export const InventoryS3BucketDestinationSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      '<p>The account ID that owns the destination S3 bucket. If no account ID is provided, the owner is not validated before exporting data. </p> <note> <p> Although this value is optional, we strongly recommend that you set it to help prevent problems if the destination bucket ownership changes. </p> </note>',
    ),
  ),
  Bucket: type(BucketNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the bucket where inventory results will be published.',
    ),
  ),
  Format: type(InventoryFormatSchema).and(
    type('unknown').describe('Specifies the output format of the inventory results.'),
  ),
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe('The prefix that is prepended to all inventory results.'),
  ),
  'Encryption?': type(InventoryEncryptionSchema).and(
    type('unknown').describe(
      'Contains the type of server-side encryption used to encrypt the inventory results.',
    ),
  ),
})
  .describe(
    'Contains the bucket name, file format, bucket owner (optional), and prefix (optional) where inventory results are published.',
  )
  .configure({ ref: 'InventoryS3BucketDestination' })

export type InventoryS3BucketDestination = typeof InventoryS3BucketDestinationSchema.infer

export const InventoryDestinationSchema = type({
  S3BucketDestination: type(InventoryS3BucketDestinationSchema).and(
    type('unknown').describe(
      'Contains the bucket name, file format, bucket owner (optional), and prefix (optional) where inventory results are published.',
    ),
  ),
})
  .describe('Specifies the inventory configuration for an Amazon S3 bucket.')
  .configure({ ref: 'InventoryDestination' })

export type InventoryDestination = typeof InventoryDestinationSchema.infer

export const IsEnabledSchema = type('boolean').configure({ ref: 'IsEnabled' })

export type IsEnabled = typeof IsEnabledSchema.infer

export const InventoryFilterSchema = type({
  Prefix: type(PrefixSchema).and(
    type('unknown').describe(
      'The prefix that an object must have to be included in the inventory results.',
    ),
  ),
})
  .describe(
    "Specifies an inventory filter. The inventory only includes objects that meet the filter's criteria.",
  )
  .configure({ ref: 'InventoryFilter' })

export type InventoryFilter = typeof InventoryFilterSchema.infer

export const InventoryIdSchema = type('string').configure({ ref: 'InventoryId' })

export type InventoryId = typeof InventoryIdSchema.infer

export const InventoryIncludedObjectVersionsSchema = type("'All' | 'Current'").configure({
  ref: 'InventoryIncludedObjectVersions',
})

export type InventoryIncludedObjectVersions = typeof InventoryIncludedObjectVersionsSchema.infer

export const InventoryOptionalFieldSchema = type(
  "'Size' | 'LastModifiedDate' | 'StorageClass' | 'ETag' | 'IsMultipartUploaded' | 'ReplicationStatus' | 'EncryptionStatus' | 'ObjectLockRetainUntilDate' | 'ObjectLockMode' | 'ObjectLockLegalHoldStatus' | 'IntelligentTieringAccessTier' | 'BucketKeyStatus' | 'ChecksumAlgorithm' | 'ObjectAccessControlList' | 'ObjectOwner'",
).configure({ ref: 'InventoryOptionalField' })

export type InventoryOptionalField = typeof InventoryOptionalFieldSchema.infer

export const InventoryOptionalFieldsSchema = type(type(InventoryOptionalFieldSchema).and('unknown'))
  .array()
  .configure({ ref: 'InventoryOptionalFields' })

export type InventoryOptionalFields = typeof InventoryOptionalFieldsSchema.infer

export const InventoryFrequencySchema = type("'Daily' | 'Weekly'").configure({
  ref: 'InventoryFrequency',
})

export type InventoryFrequency = typeof InventoryFrequencySchema.infer

export const InventoryScheduleSchema = type({
  Frequency: type(InventoryFrequencySchema).and(
    type('unknown').describe('Specifies how frequently inventory results are produced.'),
  ),
})
  .describe('Specifies the schedule for generating inventory results.')
  .configure({ ref: 'InventorySchedule' })

export type InventorySchedule = typeof InventoryScheduleSchema.infer

export const InventoryConfigurationSchema = type({
  Destination: type(InventoryDestinationSchema).and(
    type('unknown').describe('Contains information about where to publish the inventory results.'),
  ),
  IsEnabled: type(IsEnabledSchema).and(
    type('unknown').describe(
      'Specifies whether the inventory is enabled or disabled. If set to <code>True</code>, an inventory list is generated. If set to <code>False</code>, no inventory list is generated.',
    ),
  ),
  'Filter?': type(InventoryFilterSchema).and(
    type('unknown').describe(
      "Specifies an inventory filter. The inventory only includes objects that meet the filter's criteria.",
    ),
  ),
  Id: type(InventoryIdSchema).and(
    type('unknown').describe('The ID used to identify the inventory configuration.'),
  ),
  IncludedObjectVersions: type(InventoryIncludedObjectVersionsSchema).and(
    type('unknown').describe(
      'Object versions to include in the inventory list. If set to <code>All</code>, the list includes all the object versions, which adds the version-related fields <code>VersionId</code>, <code>IsLatest</code>, and <code>DeleteMarker</code> to the list. If set to <code>Current</code>, the list does not contain these version-related fields.',
    ),
  ),
  'OptionalFields?': type(InventoryOptionalFieldsSchema).and(
    type('unknown').describe(
      'Contains the optional fields that are included in the inventory results.',
    ),
  ),
  Schedule: type(InventoryScheduleSchema).and(
    type('unknown').describe('Specifies the schedule for generating inventory results.'),
  ),
})
  .describe(
    'Specifies the inventory configuration for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketGETInventoryConfig.html">GET Bucket inventory</a> in the <i>Amazon S3 API Reference</i>. ',
  )
  .configure({ ref: 'InventoryConfiguration' })

export type InventoryConfiguration = typeof InventoryConfigurationSchema.infer

export const GetBucketInventoryConfigurationOutputSchema = type({
  'InventoryConfiguration?': type(InventoryConfigurationSchema).and(
    type('unknown').describe('Specifies the inventory configuration.'),
  ),
}).configure({ ref: 'GetBucketInventoryConfigurationOutput' })

export type GetBucketInventoryConfigurationOutput =
  typeof GetBucketInventoryConfigurationOutputSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Date' })

export type Date = typeof DateSchema.infer

export const DaysSchema = type('number.integer').configure({ ref: 'Days' })

export type Days = typeof DaysSchema.infer

export const ExpiredObjectDeleteMarkerSchema = type('boolean').configure({
  ref: 'ExpiredObjectDeleteMarker',
})

export type ExpiredObjectDeleteMarker = typeof ExpiredObjectDeleteMarkerSchema.infer

export const LifecycleExpirationSchema = type({
  'Date?': type(DateSchema).and(
    type('unknown').describe(
      'Indicates at what date the object is to be moved or deleted. The date value must conform to the ISO 8601 format. The time is always midnight UTC.',
    ),
  ),
  'Days?': type(DaysSchema).and(
    type('unknown').describe(
      'Indicates the lifetime, in days, of the objects that are subject to the rule. The value must be a non-zero positive integer.',
    ),
  ),
  'ExpiredObjectDeleteMarker?': type(ExpiredObjectDeleteMarkerSchema).and(
    type('unknown').describe(
      'Indicates whether Amazon S3 will remove a delete marker with no noncurrent versions. If set to true, the delete marker will be expired; if set to false the policy takes no action. This cannot be specified with Days or Date in a Lifecycle Expiration Policy.',
    ),
  ),
})
  .describe(
    '<p>Container for the expiration for the lifecycle of the object.</p> <p>For more information see, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Managing your storage lifecycle</a> in the <i>Amazon S3 User Guide</i>.</p>',
  )
  .configure({ ref: 'LifecycleExpiration' })

export type LifecycleExpiration = typeof LifecycleExpirationSchema.infer

export const ExpirationStatusSchema = type("'Enabled' | 'Disabled'").configure({
  ref: 'ExpirationStatus',
})

export type ExpirationStatus = typeof ExpirationStatusSchema.infer

export const TransitionStorageClassSchema = type(
  "'GLACIER' | 'STANDARD_IA' | 'ONEZONE_IA' | 'INTELLIGENT_TIERING' | 'DEEP_ARCHIVE' | 'GLACIER_IR'",
).configure({ ref: 'TransitionStorageClass' })

export type TransitionStorageClass = typeof TransitionStorageClassSchema.infer

export const TransitionSchema = type({
  'Date?': type(DateSchema).and(
    type('unknown').describe(
      'Indicates when objects are transitioned to the specified storage class. The date value must be in ISO 8601 format. The time is always midnight UTC.',
    ),
  ),
  'Days?': type(DaysSchema).and(
    type('unknown').describe(
      'Indicates the number of days after creation when objects are transitioned to the specified storage class. The value must be a positive integer.',
    ),
  ),
  'StorageClass?': type(TransitionStorageClassSchema).and(
    type('unknown').describe('The storage class to which you want the object to transition.'),
  ),
})
  .describe(
    'Specifies when an object transitions to a specified storage class. For more information about Amazon S3 lifecycle configuration rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/lifecycle-transition-general-considerations.html">Transitioning Objects Using Amazon S3 Lifecycle</a> in the <i>Amazon S3 User Guide</i>.',
  )
  .configure({ ref: 'Transition' })

export type Transition = typeof TransitionSchema.infer

export const VersionCountSchema = type('number.integer').configure({ ref: 'VersionCount' })

export type VersionCount = typeof VersionCountSchema.infer

export const NoncurrentVersionTransitionSchema = type({
  'NoncurrentDays?': type(DaysSchema).and(
    type('unknown').describe(
      'Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. For information about the noncurrent days calculations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations">How Amazon S3 Calculates How Long an Object Has Been Noncurrent</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'StorageClass?': type(TransitionStorageClassSchema).and(
    type('unknown').describe('The class of storage used to store the object.'),
  ),
  'NewerNoncurrentVersions?': type(VersionCountSchema).and(
    type('unknown').describe(
      'Specifies how many noncurrent versions Amazon S3 will retain. If there are this many more recent noncurrent versions, Amazon S3 will take the associated action. For more information about noncurrent versions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html">Lifecycle configuration elements</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
})
  .describe(
    "Container for the transition rule that describes when noncurrent objects transition to the <code>STANDARD_IA</code>, <code>ONEZONE_IA</code>, <code>INTELLIGENT_TIERING</code>, <code>GLACIER_IR</code>, <code>GLACIER</code>, or <code>DEEP_ARCHIVE</code> storage class. If your bucket is versioning-enabled (or versioning is suspended), you can set this action to request that Amazon S3 transition noncurrent object versions to the <code>STANDARD_IA</code>, <code>ONEZONE_IA</code>, <code>INTELLIGENT_TIERING</code>, <code>GLACIER_IR</code>, <code>GLACIER</code>, or <code>DEEP_ARCHIVE</code> storage class at a specific period in the object's lifetime.",
  )
  .configure({ ref: 'NoncurrentVersionTransition' })

export type NoncurrentVersionTransition = typeof NoncurrentVersionTransitionSchema.infer

export const NoncurrentVersionExpirationSchema = type({
  'NoncurrentDays?': type(DaysSchema).and(
    type('unknown').describe(
      'Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. The value must be a non-zero positive integer. For information about the noncurrent days calculations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations">How Amazon S3 Calculates When an Object Became Noncurrent</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'NewerNoncurrentVersions?': type(VersionCountSchema).and(
    type('unknown').describe(
      'Specifies how many noncurrent versions Amazon S3 will retain. If there are this many more recent noncurrent versions, Amazon S3 will take the associated action. For more information about noncurrent versions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html">Lifecycle configuration elements</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
})
  .describe(
    "Specifies when noncurrent object versions expire. Upon expiration, Amazon S3 permanently deletes the noncurrent object versions. You set this lifecycle configuration action on a bucket that has versioning enabled (or suspended) to request that Amazon S3 delete noncurrent object versions at a specific period in the object's lifetime.",
  )
  .configure({ ref: 'NoncurrentVersionExpiration' })

export type NoncurrentVersionExpiration = typeof NoncurrentVersionExpirationSchema.infer

export const DaysAfterInitiationSchema = type('number.integer').configure({
  ref: 'DaysAfterInitiation',
})

export type DaysAfterInitiation = typeof DaysAfterInitiationSchema.infer

export const AbortIncompleteMultipartUploadSchema = type({
  'DaysAfterInitiation?': type(DaysAfterInitiationSchema).and(
    type('unknown').describe(
      'Specifies the number of days after which Amazon S3 aborts an incomplete multipart upload.',
    ),
  ),
})
  .describe(
    'Specifies the days since the initiation of an incomplete multipart upload that Amazon S3 will wait before permanently removing all parts of the upload. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/mpuoverview.html#mpu-abort-incomplete-mpu-lifecycle-config"> Aborting Incomplete Multipart Uploads Using a Bucket Lifecycle Configuration</a> in the <i>Amazon S3 User Guide</i>.',
  )
  .configure({ ref: 'AbortIncompleteMultipartUpload' })

export type AbortIncompleteMultipartUpload = typeof AbortIncompleteMultipartUploadSchema.infer

export const RuleSchema = type({
  'Expiration?': type(LifecycleExpirationSchema).and(
    type('unknown').describe('Specifies the expiration for the lifecycle of the object.'),
  ),
  'ID?': type(IDSchema).and(
    type('unknown').describe(
      "Unique identifier for the rule. The value can't be longer than 255 characters.",
    ),
  ),
  Prefix: type(PrefixSchema).and(
    type('unknown').describe(
      '<p>Object key prefix that identifies one or more objects to which this rule applies.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
    ),
  ),
  Status: type(ExpirationStatusSchema).and(
    type('unknown').describe(
      'If <code>Enabled</code>, the rule is currently being applied. If <code>Disabled</code>, the rule is not currently being applied.',
    ),
  ),
  'Transition?': type(TransitionSchema).and(
    type('unknown').describe(
      'Specifies when an object transitions to a specified storage class. For more information about Amazon S3 lifecycle configuration rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/lifecycle-transition-general-considerations.html">Transitioning Objects Using Amazon S3 Lifecycle</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'NoncurrentVersionTransition?': NoncurrentVersionTransitionSchema,
  'NoncurrentVersionExpiration?': NoncurrentVersionExpirationSchema,
  'AbortIncompleteMultipartUpload?': AbortIncompleteMultipartUploadSchema,
})
  .describe(
    'Specifies lifecycle rules for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTlifecycle.html">Put Bucket Lifecycle Configuration</a> in the <i>Amazon S3 API Reference</i>. For examples, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketLifecycleConfiguration.html#API_PutBucketLifecycleConfiguration_Examples">Put Bucket Lifecycle Configuration Examples</a>.',
  )
  .configure({ ref: 'Rule' })

export type Rule = typeof RuleSchema.infer

export const RulesSchema = type(RuleSchema).array().configure({ ref: 'Rules' })

export type Rules = typeof RulesSchema.infer

export const GetBucketLifecycleOutputSchema = type({
  'Rules?': type(RulesSchema).and(type('unknown').describe('Container for a lifecycle rule.')),
}).configure({ ref: 'GetBucketLifecycleOutput' })

export type GetBucketLifecycleOutput = typeof GetBucketLifecycleOutputSchema.infer

export const ObjectSizeGreaterThanBytesSchema = type('number.integer').configure({
  ref: 'ObjectSizeGreaterThanBytes',
})

export type ObjectSizeGreaterThanBytes = typeof ObjectSizeGreaterThanBytesSchema.infer

export const ObjectSizeLessThanBytesSchema = type('number.integer').configure({
  ref: 'ObjectSizeLessThanBytes',
})

export type ObjectSizeLessThanBytes = typeof ObjectSizeLessThanBytesSchema.infer

export const LifecycleRuleAndOperatorSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe('Prefix identifying one or more objects to which the rule applies.'),
  ),
  'Tags?': type(TagSetSchema).and(
    type('unknown').describe(
      "All of these tags must exist in the object's tag set in order for the rule to apply.",
    ),
  ),
  'ObjectSizeGreaterThan?': type(ObjectSizeGreaterThanBytesSchema).and(
    type('unknown').describe('Minimum object size to which the rule applies.'),
  ),
  'ObjectSizeLessThan?': type(ObjectSizeLessThanBytesSchema).and(
    type('unknown').describe('Maximum object size to which the rule applies.'),
  ),
})
  .describe(
    'This is used in a Lifecycle Rule Filter to apply a logical AND to two or more predicates. The Lifecycle Rule will apply to any object matching all of the predicates configured inside the And operator.',
  )
  .configure({ ref: 'LifecycleRuleAndOperator' })

export type LifecycleRuleAndOperator = typeof LifecycleRuleAndOperatorSchema.infer

export const LifecycleRuleFilterSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      '<p>Prefix identifying one or more objects to which the rule applies.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
    ),
  ),
  'Tag?': type(TagSchema).and(
    type('unknown').describe(
      "This tag must exist in the object's tag set in order for the rule to apply.",
    ),
  ),
  'ObjectSizeGreaterThan?': type(ObjectSizeGreaterThanBytesSchema).and(
    type('unknown').describe('Minimum object size to which the rule applies.'),
  ),
  'ObjectSizeLessThan?': type(ObjectSizeLessThanBytesSchema).and(
    type('unknown').describe('Maximum object size to which the rule applies.'),
  ),
  'And?': LifecycleRuleAndOperatorSchema,
})
  .describe(
    'The <code>Filter</code> is used to identify objects that a Lifecycle Rule applies to. A <code>Filter</code> must have exactly one of <code>Prefix</code>, <code>Tag</code>, or <code>And</code> specified.',
  )
  .configure({ ref: 'LifecycleRuleFilter' })

export type LifecycleRuleFilter = typeof LifecycleRuleFilterSchema.infer

export const TransitionListSchema = type(TransitionSchema)
  .array()
  .configure({ ref: 'TransitionList' })

export type TransitionList = typeof TransitionListSchema.infer

export const NoncurrentVersionTransitionListSchema = type(NoncurrentVersionTransitionSchema)
  .array()
  .configure({ ref: 'NoncurrentVersionTransitionList' })

export type NoncurrentVersionTransitionList = typeof NoncurrentVersionTransitionListSchema.infer

export const LifecycleRuleSchema = type({
  'Expiration?': type(LifecycleExpirationSchema).and(
    type('unknown').describe(
      'Specifies the expiration for the lifecycle of the object in the form of date, days and, whether the object has a delete marker.',
    ),
  ),
  'ID?': type(IDSchema).and(
    type('unknown').describe(
      'Unique identifier for the rule. The value cannot be longer than 255 characters.',
    ),
  ),
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      '<p>Prefix identifying one or more objects to which the rule applies. This is no longer used; use <code>Filter</code> instead.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
    ),
  ),
  'Filter?': type(LifecycleRuleFilterSchema).and(
    type('unknown').describe(
      'The <code>Filter</code> is used to identify objects that a Lifecycle Rule applies to. A <code>Filter</code> must have exactly one of <code>Prefix</code>, <code>Tag</code>, or <code>And</code> specified. <code>Filter</code> is required if the <code>LifecycleRule</code> does not contain a <code>Prefix</code> element.',
    ),
  ),
  Status: type(ExpirationStatusSchema).and(
    type('unknown').describe(
      "If 'Enabled', the rule is currently being applied. If 'Disabled', the rule is not currently being applied.",
    ),
  ),
  'Transitions?': type(TransitionListSchema).and(
    type('unknown').describe(
      'Specifies when an Amazon S3 object transitions to a specified storage class.',
    ),
  ),
  'NoncurrentVersionTransitions?': type(NoncurrentVersionTransitionListSchema).and(
    type('unknown').describe(
      " Specifies the transition rule for the lifecycle rule that describes when noncurrent objects transition to a specific storage class. If your bucket is versioning-enabled (or versioning is suspended), you can set this action to request that Amazon S3 transition noncurrent object versions to a specific storage class at a set period in the object's lifetime. ",
    ),
  ),
  'NoncurrentVersionExpiration?': NoncurrentVersionExpirationSchema,
  'AbortIncompleteMultipartUpload?': AbortIncompleteMultipartUploadSchema,
})
  .describe(
    '<p>A lifecycle rule for individual objects in an Amazon S3 bucket.</p> <p>For more information see, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Managing your storage lifecycle</a> in the <i>Amazon S3 User Guide</i>.</p>',
  )
  .configure({ ref: 'LifecycleRule' })

export type LifecycleRule = typeof LifecycleRuleSchema.infer

export const LifecycleRulesSchema = type(LifecycleRuleSchema)
  .array()
  .configure({ ref: 'LifecycleRules' })

export type LifecycleRules = typeof LifecycleRulesSchema.infer

export const GetBucketLifecycleConfigurationOutputSchema = type({
  'Rules?': type(LifecycleRulesSchema).and(
    type('unknown').describe('Container for a lifecycle rule.'),
  ),
}).configure({ ref: 'GetBucketLifecycleConfigurationOutput' })

export type GetBucketLifecycleConfigurationOutput =
  typeof GetBucketLifecycleConfigurationOutputSchema.infer

export const GetBucketLocationOutputSchema = type({
  'LocationConstraint?': type(BucketLocationConstraintSchema).and(
    type('unknown').describe(
      'Specifies the Region where the bucket resides. For a list of all the Amazon S3 supported location constraints by Region, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#s3_region">Regions and Endpoints</a>. Buckets in Region <code>us-east-1</code> have a LocationConstraint of <code>null</code>.',
    ),
  ),
}).configure({ ref: 'GetBucketLocationOutput' })

export type GetBucketLocationOutput = typeof GetBucketLocationOutputSchema.infer

export const TargetBucketSchema = type('string').configure({ ref: 'TargetBucket' })

export type TargetBucket = typeof TargetBucketSchema.infer

export const BucketLogsPermissionSchema = type("'FULL_CONTROL' | 'READ' | 'WRITE'").configure({
  ref: 'BucketLogsPermission',
})

export type BucketLogsPermission = typeof BucketLogsPermissionSchema.infer

export const TargetGrantSchema = type({
  'Grantee?': type(GranteeSchema).and(
    type('unknown').describe('Container for the person being granted permissions.'),
  ),
  'Permission?': type(BucketLogsPermissionSchema).and(
    type('unknown').describe('Logging permissions assigned to the grantee for the bucket.'),
  ),
})
  .describe(
    '<p>Container for granting information.</p> <p>Buckets that use the bucket owner enforced setting for Object Ownership don\'t support target grants. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-server-access-logging.html#grant-log-delivery-permissions-general">Permissions server access log delivery</a> in the <i>Amazon S3 User Guide</i>.</p>',
  )
  .configure({ ref: 'TargetGrant' })

export type TargetGrant = typeof TargetGrantSchema.infer

export const TargetGrantsSchema = type(type(TargetGrantSchema).and('unknown'))
  .array()
  .configure({ ref: 'TargetGrants' })

export type TargetGrants = typeof TargetGrantsSchema.infer

export const TargetPrefixSchema = type('string').configure({ ref: 'TargetPrefix' })

export type TargetPrefix = typeof TargetPrefixSchema.infer

export const LoggingEnabledSchema = type({
  TargetBucket: type(TargetBucketSchema).and(
    type('unknown').describe(
      'Specifies the bucket where you want Amazon S3 to store server access logs. You can have your logs delivered to any bucket that you own, including the same bucket that is being logged. You can also configure multiple buckets to deliver their logs to the same target bucket. In this case, you should choose a different <code>TargetPrefix</code> for each source bucket so that the delivered log files can be distinguished by key.',
    ),
  ),
  'TargetGrants?': type(TargetGrantsSchema).and(
    type('unknown').describe(
      '<p>Container for granting information.</p> <p>Buckets that use the bucket owner enforced setting for Object Ownership don\'t support target grants. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-server-access-logging.html#grant-log-delivery-permissions-general">Permissions for server access log delivery</a> in the <i>Amazon S3 User Guide</i>.</p>',
    ),
  ),
  TargetPrefix: type(TargetPrefixSchema).and(
    type('unknown').describe(
      'A prefix for all log object keys. If you store log files from multiple Amazon S3 buckets in a single bucket, you can use a prefix to distinguish which log files came from which bucket.',
    ),
  ),
})
  .describe(
    'Describes where logs are stored and the prefix that Amazon S3 assigns to all log object keys for a bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTlogging.html">PUT Bucket logging</a> in the <i>Amazon S3 API Reference</i>.',
  )
  .configure({ ref: 'LoggingEnabled' })

export type LoggingEnabled = typeof LoggingEnabledSchema.infer

export const GetBucketLoggingOutputSchema = type({
  'LoggingEnabled?': LoggingEnabledSchema,
}).configure({ ref: 'GetBucketLoggingOutput' })

export type GetBucketLoggingOutput = typeof GetBucketLoggingOutputSchema.infer

export const MetricsIdSchema = type('string').configure({ ref: 'MetricsId' })

export type MetricsId = typeof MetricsIdSchema.infer

export const AccessPointArnSchema = type('string').configure({ ref: 'AccessPointArn' })

export type AccessPointArn = typeof AccessPointArnSchema.infer

export const MetricsAndOperatorSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe('The prefix used when evaluating an AND predicate.'),
  ),
  'Tags?': type(TagSetSchema).and(
    type('unknown').describe('The list of tags used when evaluating an AND predicate.'),
  ),
  'AccessPointArn?': type(AccessPointArnSchema).and(
    type('unknown').describe(
      'The access point ARN used when evaluating an <code>AND</code> predicate.',
    ),
  ),
})
  .describe(
    'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates, and an object must match all of the predicates in order for the filter to apply.',
  )
  .configure({ ref: 'MetricsAndOperator' })

export type MetricsAndOperator = typeof MetricsAndOperatorSchema.infer

export const MetricsFilterSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe('The prefix used when evaluating a metrics filter.'),
  ),
  'Tag?': type(TagSchema).and(
    type('unknown').describe('The tag used when evaluating a metrics filter.'),
  ),
  'AccessPointArn?': type(AccessPointArnSchema).and(
    type('unknown').describe('The access point ARN used when evaluating a metrics filter.'),
  ),
  'And?': type(MetricsAndOperatorSchema).and(
    type('unknown').describe(
      'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates, and an object must match all of the predicates in order for the filter to apply.',
    ),
  ),
})
  .describe(
    'Specifies a metrics configuration filter. The metrics configuration only includes objects that meet the filter\'s criteria. A filter must be a prefix, an object tag, an access point ARN, or a conjunction (MetricsAndOperator). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketMetricsConfiguration.html">PutBucketMetricsConfiguration</a>.',
  )
  .configure({ ref: 'MetricsFilter' })

export type MetricsFilter = typeof MetricsFilterSchema.infer

export const MetricsConfigurationSchema = type({
  Id: type(MetricsIdSchema).and(
    type('unknown').describe(
      'The ID used to identify the metrics configuration. The ID has a 64 character limit and can only contain letters, numbers, periods, dashes, and underscores.',
    ),
  ),
  'Filter?': type(MetricsFilterSchema).and(
    type('unknown').describe(
      "Specifies a metrics configuration filter. The metrics configuration will only include objects that meet the filter's criteria. A filter must be a prefix, an object tag, an access point ARN, or a conjunction (MetricsAndOperator).",
    ),
  ),
})
  .describe(
    'Specifies a metrics configuration for the CloudWatch request metrics (specified by the metrics configuration ID) from an Amazon S3 bucket. If you\'re updating an existing metrics configuration, note that this is a full replacement of the existing metrics configuration. If you don\'t include the elements you want to keep, they are erased. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTMetricConfiguration.html">PutBucketMetricsConfiguration</a>.',
  )
  .configure({ ref: 'MetricsConfiguration' })

export type MetricsConfiguration = typeof MetricsConfigurationSchema.infer

export const GetBucketMetricsConfigurationOutputSchema = type({
  'MetricsConfiguration?': type(MetricsConfigurationSchema).and(
    type('unknown').describe('Specifies the metrics configuration.'),
  ),
}).configure({ ref: 'GetBucketMetricsConfigurationOutput' })

export type GetBucketMetricsConfigurationOutput =
  typeof GetBucketMetricsConfigurationOutputSchema.infer

export const NotificationIdSchema = type('string')
  .describe(
    "An optional unique identifier for configurations in a notification configuration. If you don't provide one, Amazon S3 will assign an ID.",
  )
  .configure({ ref: 'NotificationId' })

export type NotificationId = typeof NotificationIdSchema.infer

export const EventSchema = type
  .enumerated(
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
  )
  .describe('The bucket event for which to send notifications.')
  .configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const EventListSchema = type(EventSchema).array().configure({ ref: 'EventList' })

export type EventList = typeof EventListSchema.infer

export const TopicArnSchema = type('string').configure({ ref: 'TopicArn' })

export type TopicArn = typeof TopicArnSchema.infer

export const TopicConfigurationDeprecatedSchema = type({
  'Id?': NotificationIdSchema,
  'Events?': type(EventListSchema).and(
    type('unknown').describe('A collection of events related to objects'),
  ),
  'Event?': type(EventSchema).and(
    type('unknown').describe('Bucket event for which to send notifications.'),
  ),
  'Topic?': type(TopicArnSchema).and(
    type('unknown').describe(
      'Amazon SNS topic to which Amazon S3 will publish a message to report the specified events for the bucket.',
    ),
  ),
})
  .describe(
    'A container for specifying the configuration for publication of messages to an Amazon Simple Notification Service (Amazon SNS) topic when Amazon S3 detects specified events. This data type is deprecated. Use <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_TopicConfiguration.html">TopicConfiguration</a> instead.',
  )
  .configure({ ref: 'TopicConfigurationDeprecated' })

export type TopicConfigurationDeprecated = typeof TopicConfigurationDeprecatedSchema.infer

export const QueueArnSchema = type('string').configure({ ref: 'QueueArn' })

export type QueueArn = typeof QueueArnSchema.infer

export const QueueConfigurationDeprecatedSchema = type({
  'Id?': NotificationIdSchema,
  'Event?': type(EventSchema).and('unknown'),
  'Events?': type(EventListSchema).and(
    type('unknown').describe('A collection of bucket events for which to send notifications.'),
  ),
  'Queue?': type(QueueArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SQS queue to which Amazon S3 publishes a message when it detects events of the specified type. ',
    ),
  ),
})
  .describe(
    'This data type is deprecated. Use <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_QueueConfiguration.html">QueueConfiguration</a> for the same purposes. This data type specifies the configuration for publishing messages to an Amazon Simple Queue Service (Amazon SQS) queue when Amazon S3 detects specified events. ',
  )
  .configure({ ref: 'QueueConfigurationDeprecated' })

export type QueueConfigurationDeprecated = typeof QueueConfigurationDeprecatedSchema.infer

export const CloudFunctionSchema = type('string').configure({ ref: 'CloudFunction' })

export type CloudFunction = typeof CloudFunctionSchema.infer

export const CloudFunctionInvocationRoleSchema = type('string').configure({
  ref: 'CloudFunctionInvocationRole',
})

export type CloudFunctionInvocationRole = typeof CloudFunctionInvocationRoleSchema.infer

export const CloudFunctionConfigurationSchema = type({
  'Id?': NotificationIdSchema,
  'Event?': type(EventSchema).and('unknown'),
  'Events?': type(EventListSchema).and(
    type('unknown').describe('Bucket events for which to send notifications.'),
  ),
  'CloudFunction?': type(CloudFunctionSchema).and(
    type('unknown').describe(
      'Lambda cloud function ARN that Amazon S3 can invoke when it detects events of the specified type.',
    ),
  ),
  'InvocationRole?': type(CloudFunctionInvocationRoleSchema).and(
    type('unknown').describe('The role supporting the invocation of the Lambda function'),
  ),
})
  .describe('Container for specifying the Lambda notification configuration.')
  .configure({ ref: 'CloudFunctionConfiguration' })

export type CloudFunctionConfiguration = typeof CloudFunctionConfigurationSchema.infer

export const NotificationConfigurationDeprecatedSchema = type({
  'TopicConfiguration?': type(TopicConfigurationDeprecatedSchema).and(
    type('unknown').describe(
      'This data type is deprecated. A container for specifying the configuration for publication of messages to an Amazon Simple Notification Service (Amazon SNS) topic when Amazon S3 detects specified events. ',
    ),
  ),
  'QueueConfiguration?': type(QueueConfigurationDeprecatedSchema).and(
    type('unknown').describe(
      'This data type is deprecated. This data type specifies the configuration for publishing messages to an Amazon Simple Queue Service (Amazon SQS) queue when Amazon S3 detects specified events. ',
    ),
  ),
  'CloudFunctionConfiguration?': type(CloudFunctionConfigurationSchema).and(
    type('unknown').describe('Container for specifying the Lambda notification configuration.'),
  ),
}).configure({ ref: 'NotificationConfigurationDeprecated' })

export type NotificationConfigurationDeprecated =
  typeof NotificationConfigurationDeprecatedSchema.infer

export const FilterRuleNameSchema = type("'prefix' | 'suffix'").configure({ ref: 'FilterRuleName' })

export type FilterRuleName = typeof FilterRuleNameSchema.infer

export const FilterRuleValueSchema = type('string').configure({ ref: 'FilterRuleValue' })

export type FilterRuleValue = typeof FilterRuleValueSchema.infer

export const FilterRuleSchema = type({
  'Name?': type(FilterRuleNameSchema).and(
    type('unknown').describe(
      'The object key name prefix or suffix identifying one or more objects to which the filtering rule applies. The maximum length is 1,024 characters. Overlapping prefixes and suffixes are not supported. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html">Configuring Event Notifications</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'Value?': type(FilterRuleValueSchema).and(
    type('unknown').describe('The value that the filter searches for in object key names.'),
  ),
})
  .describe(
    'Specifies the Amazon S3 object key name to filter on and whether to filter on the suffix or prefix of the key name.',
  )
  .configure({ ref: 'FilterRule' })

export type FilterRule = typeof FilterRuleSchema.infer

export const FilterRuleListSchema = type(FilterRuleSchema)
  .array()
  .describe(
    'A list of containers for the key-value pair that defines the criteria for the filter rule.',
  )
  .configure({ ref: 'FilterRuleList' })

export type FilterRuleList = typeof FilterRuleListSchema.infer

export const S3KeyFilterSchema = type({ 'FilterRules?': type(FilterRuleListSchema).and('unknown') })
  .describe('A container for object key name prefix and suffix filtering rules.')
  .configure({ ref: 'S3KeyFilter' })

export type S3KeyFilter = typeof S3KeyFilterSchema.infer

export const NotificationConfigurationFilterSchema = type({
  'Key?': type(S3KeyFilterSchema).and('unknown'),
})
  .describe(
    'Specifies object key name filtering rules. For information about key name filtering, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-filtering.html">Configuring event notifications using object key name filtering</a> in the <i>Amazon S3 User Guide</i>.',
  )
  .configure({ ref: 'NotificationConfigurationFilter' })

export type NotificationConfigurationFilter = typeof NotificationConfigurationFilterSchema.infer

export const TopicConfigurationSchema = type({
  'Id?': NotificationIdSchema,
  TopicArn: type(TopicArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SNS topic to which Amazon S3 publishes a message when it detects events of the specified type.',
    ),
  ),
  Events: type(EventListSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket event about which to send notifications. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html">Supported Event Types</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'Filter?': NotificationConfigurationFilterSchema,
})
  .describe(
    'A container for specifying the configuration for publication of messages to an Amazon Simple Notification Service (Amazon SNS) topic when Amazon S3 detects specified events.',
  )
  .configure({ ref: 'TopicConfiguration' })

export type TopicConfiguration = typeof TopicConfigurationSchema.infer

export const TopicConfigurationListSchema = type(TopicConfigurationSchema)
  .array()
  .configure({ ref: 'TopicConfigurationList' })

export type TopicConfigurationList = typeof TopicConfigurationListSchema.infer

export const QueueConfigurationSchema = type({
  'Id?': NotificationIdSchema,
  QueueArn: type(QueueArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SQS queue to which Amazon S3 publishes a message when it detects events of the specified type.',
    ),
  ),
  Events: type(EventListSchema).and(
    type('unknown').describe('A collection of bucket events for which to send notifications'),
  ),
  'Filter?': NotificationConfigurationFilterSchema,
})
  .describe(
    'Specifies the configuration for publishing messages to an Amazon Simple Queue Service (Amazon SQS) queue when Amazon S3 detects specified events.',
  )
  .configure({ ref: 'QueueConfiguration' })

export type QueueConfiguration = typeof QueueConfigurationSchema.infer

export const QueueConfigurationListSchema = type(QueueConfigurationSchema)
  .array()
  .configure({ ref: 'QueueConfigurationList' })

export type QueueConfigurationList = typeof QueueConfigurationListSchema.infer

export const LambdaFunctionArnSchema = type('string').configure({ ref: 'LambdaFunctionArn' })

export type LambdaFunctionArn = typeof LambdaFunctionArnSchema.infer

export const LambdaFunctionConfigurationSchema = type({
  'Id?': NotificationIdSchema,
  LambdaFunctionArn: type(LambdaFunctionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Lambda function that Amazon S3 invokes when the specified event type occurs.',
    ),
  ),
  Events: type(EventListSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket event for which to invoke the Lambda function. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html">Supported Event Types</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'Filter?': NotificationConfigurationFilterSchema,
})
  .describe('A container for specifying the configuration for Lambda notifications.')
  .configure({ ref: 'LambdaFunctionConfiguration' })

export type LambdaFunctionConfiguration = typeof LambdaFunctionConfigurationSchema.infer

export const LambdaFunctionConfigurationListSchema = type(LambdaFunctionConfigurationSchema)
  .array()
  .configure({ ref: 'LambdaFunctionConfigurationList' })

export type LambdaFunctionConfigurationList = typeof LambdaFunctionConfigurationListSchema.infer

export const EventBridgeConfigurationSchema = type({})
  .describe('A container for specifying the configuration for Amazon EventBridge.')
  .configure({ ref: 'EventBridgeConfiguration' })

export type EventBridgeConfiguration = typeof EventBridgeConfigurationSchema.infer

export const NotificationConfigurationSchema = type({
  'TopicConfigurations?': type(TopicConfigurationListSchema).and(
    type('unknown').describe(
      'The topic to which notifications are sent and the events for which notifications are generated.',
    ),
  ),
  'QueueConfigurations?': type(QueueConfigurationListSchema).and(
    type('unknown').describe(
      'The Amazon Simple Queue Service queues to publish messages to and the events for which to publish messages.',
    ),
  ),
  'LambdaFunctionConfigurations?': type(LambdaFunctionConfigurationListSchema).and(
    type('unknown').describe(
      'Describes the Lambda functions to invoke and the events for which to invoke them.',
    ),
  ),
  'EventBridgeConfiguration?': type(EventBridgeConfigurationSchema).and(
    type('unknown').describe('Enables delivery of events to Amazon EventBridge.'),
  ),
})
  .describe(
    'A container for specifying the notification configuration of the bucket. If this element is empty, notifications are turned off for the bucket.',
  )
  .configure({ ref: 'NotificationConfiguration' })

export type NotificationConfiguration = typeof NotificationConfigurationSchema.infer

export const ObjectOwnershipSchema = type(
  "'BucketOwnerPreferred' | 'ObjectWriter' | 'BucketOwnerEnforced'",
)
  .describe(
    "<p>The container element for object ownership for a bucket's ownership controls.</p> <p>BucketOwnerPreferred - Objects uploaded to the bucket change ownership to the bucket owner if the objects are uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>ObjectWriter - The uploading account will own the object if the object is uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>BucketOwnerEnforced - Access control lists (ACLs) are disabled and no longer affect permissions. The bucket owner automatically owns and has full control over every object in the bucket. The bucket only accepts PUT requests that don't specify an ACL or bucket owner full control ACLs, such as the <code>bucket-owner-full-control</code> canned ACL or an equivalent form of this ACL expressed in the XML format.</p>",
  )
  .configure({ ref: 'ObjectOwnership' })

export type ObjectOwnership = typeof ObjectOwnershipSchema.infer

export const OwnershipControlsRuleSchema = type({ ObjectOwnership: ObjectOwnershipSchema })
  .describe('The container element for an ownership control rule.')
  .configure({ ref: 'OwnershipControlsRule' })

export type OwnershipControlsRule = typeof OwnershipControlsRuleSchema.infer

export const OwnershipControlsRulesSchema = type(OwnershipControlsRuleSchema)
  .array()
  .configure({ ref: 'OwnershipControlsRules' })

export type OwnershipControlsRules = typeof OwnershipControlsRulesSchema.infer

export const OwnershipControlsSchema = type({
  Rules: type(OwnershipControlsRulesSchema).and(
    type('unknown').describe('The container element for an ownership control rule.'),
  ),
})
  .describe("The container element for a bucket's ownership controls.")
  .configure({ ref: 'OwnershipControls' })

export type OwnershipControls = typeof OwnershipControlsSchema.infer

export const GetBucketOwnershipControlsOutputSchema = type({
  'OwnershipControls?': type(OwnershipControlsSchema).and(
    type('unknown').describe(
      'The <code>OwnershipControls</code> (BucketOwnerEnforced, BucketOwnerPreferred, or ObjectWriter) currently in effect for this Amazon S3 bucket.',
    ),
  ),
}).configure({ ref: 'GetBucketOwnershipControlsOutput' })

export type GetBucketOwnershipControlsOutput = typeof GetBucketOwnershipControlsOutputSchema.infer

export const PolicySchema = type('string').configure({ ref: 'Policy' })

export type Policy = typeof PolicySchema.infer

export const GetBucketPolicyOutputSchema = type({
  'Policy?': type(PolicySchema).and(
    type('unknown').describe('The bucket policy as a JSON document.'),
  ),
}).configure({ ref: 'GetBucketPolicyOutput' })

export type GetBucketPolicyOutput = typeof GetBucketPolicyOutputSchema.infer

export const IsPublicSchema = type('boolean').configure({ ref: 'IsPublic' })

export type IsPublic = typeof IsPublicSchema.infer

export const PolicyStatusSchema = type({
  'IsPublic?': type(IsPublicSchema).and(
    type('unknown').describe(
      'The policy status for this bucket. <code>TRUE</code> indicates that this bucket is public. <code>FALSE</code> indicates that the bucket is not public.',
    ),
  ),
})
  .describe("The container element for a bucket's policy status.")
  .configure({ ref: 'PolicyStatus' })

export type PolicyStatus = typeof PolicyStatusSchema.infer

export const GetBucketPolicyStatusOutputSchema = type({
  'PolicyStatus?': type(PolicyStatusSchema).and(
    type('unknown').describe('The policy status for the specified bucket.'),
  ),
}).configure({ ref: 'GetBucketPolicyStatusOutput' })

export type GetBucketPolicyStatusOutput = typeof GetBucketPolicyStatusOutputSchema.infer

export const RoleSchema = type('string').configure({ ref: 'Role' })

export type Role = typeof RoleSchema.infer

export const PrioritySchema = type('number.integer').configure({ ref: 'Priority' })

export type Priority = typeof PrioritySchema.infer

export const ReplicationRuleAndOperatorSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      'An object key name prefix that identifies the subset of objects to which the rule applies.',
    ),
  ),
  'Tags?': type(TagSetSchema).and(
    type('unknown').describe('An array of tags containing key and value pairs.'),
  ),
})
  .describe(
    '<p>A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter. </p> <p>For example:</p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> tag. </p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> tag.</p> </li> </ul>',
  )
  .configure({ ref: 'ReplicationRuleAndOperator' })

export type ReplicationRuleAndOperator = typeof ReplicationRuleAndOperatorSchema.infer

export const ReplicationRuleFilterSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      '<p>An object key name prefix that identifies the subset of objects to which the rule applies.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
    ),
  ),
  'Tag?': type(TagSchema).and(
    type('unknown').describe(
      '<p>A container for specifying a tag key and value. </p> <p>The rule applies only to objects that have the tag in their tag set.</p>',
    ),
  ),
  'And?': type(ReplicationRuleAndOperatorSchema).and(
    type('unknown').describe(
      '<p>A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter. For example: </p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> tag.</p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> tag.</p> </li> </ul>',
    ),
  ),
})
  .describe(
    'A filter that identifies the subset of objects to which the replication rule applies. A <code>Filter</code> must specify exactly one <code>Prefix</code>, <code>Tag</code>, or an <code>And</code> child element.',
  )
  .configure({ ref: 'ReplicationRuleFilter' })

export type ReplicationRuleFilter = typeof ReplicationRuleFilterSchema.infer

export const ReplicationRuleStatusSchema = type("'Enabled' | 'Disabled'").configure({
  ref: 'ReplicationRuleStatus',
})

export type ReplicationRuleStatus = typeof ReplicationRuleStatusSchema.infer

export const SseKmsEncryptedObjectsStatusSchema = type("'Enabled' | 'Disabled'").configure({
  ref: 'SseKmsEncryptedObjectsStatus',
})

export type SseKmsEncryptedObjectsStatus = typeof SseKmsEncryptedObjectsStatusSchema.infer

export const SseKmsEncryptedObjectsSchema = type({
  Status: type(SseKmsEncryptedObjectsStatusSchema).and(
    type('unknown').describe(
      'Specifies whether Amazon S3 replicates objects created with server-side encryption using an Amazon Web Services KMS key stored in Amazon Web Services Key Management Service.',
    ),
  ),
})
  .describe(
    'A container for filter information for the selection of S3 objects encrypted with Amazon Web Services KMS.',
  )
  .configure({ ref: 'SseKmsEncryptedObjects' })

export type SseKmsEncryptedObjects = typeof SseKmsEncryptedObjectsSchema.infer

export const ReplicaModificationsStatusSchema = type("'Enabled' | 'Disabled'").configure({
  ref: 'ReplicaModificationsStatus',
})

export type ReplicaModificationsStatus = typeof ReplicaModificationsStatusSchema.infer

export const ReplicaModificationsSchema = type({
  Status: type(ReplicaModificationsStatusSchema).and(
    type('unknown').describe('Specifies whether Amazon S3 replicates modifications on replicas.'),
  ),
})
  .describe(
    "<p>A filter that you can specify for selection for modifications on replicas. Amazon S3 doesn't replicate replica modifications by default. In the latest version of replication configuration (when <code>Filter</code> is specified), you can specify this element and set the status to <code>Enabled</code> to replicate modifications on replicas. </p> <note> <p> If you don't specify the <code>Filter</code> element, Amazon S3 assumes that the replication configuration is the earlier version, V1. In the earlier version, this element is not allowed.</p> </note>",
  )
  .configure({ ref: 'ReplicaModifications' })

export type ReplicaModifications = typeof ReplicaModificationsSchema.infer

export const SourceSelectionCriteriaSchema = type({
  'SseKmsEncryptedObjects?': type(SseKmsEncryptedObjectsSchema).and(
    type('unknown').describe(
      ' A container for filter information for the selection of Amazon S3 objects encrypted with Amazon Web Services KMS. If you include <code>SourceSelectionCriteria</code> in the replication configuration, this element is required. ',
    ),
  ),
  'ReplicaModifications?': type(ReplicaModificationsSchema).and(
    type('unknown').describe(
      "<p>A filter that you can specify for selections for modifications on replicas. Amazon S3 doesn't replicate replica modifications by default. In the latest version of replication configuration (when <code>Filter</code> is specified), you can specify this element and set the status to <code>Enabled</code> to replicate modifications on replicas. </p> <note> <p> If you don't specify the <code>Filter</code> element, Amazon S3 assumes that the replication configuration is the earlier version, V1. In the earlier version, this element is not allowed</p> </note>",
    ),
  ),
})
  .describe(
    'A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects. Currently, Amazon S3 supports only the filter that you can specify for objects created with server-side encryption using a customer managed key stored in Amazon Web Services Key Management Service (SSE-KMS).',
  )
  .configure({ ref: 'SourceSelectionCriteria' })

export type SourceSelectionCriteria = typeof SourceSelectionCriteriaSchema.infer

export const ExistingObjectReplicationStatusSchema = type("'Enabled' | 'Disabled'").configure({
  ref: 'ExistingObjectReplicationStatus',
})

export type ExistingObjectReplicationStatus = typeof ExistingObjectReplicationStatusSchema.infer

export const ExistingObjectReplicationSchema = type({
  Status: type(ExistingObjectReplicationStatusSchema).and(
    type('unknown').describe(
      'Specifies whether Amazon S3 replicates existing source bucket objects. ',
    ),
  ),
})
  .describe(
    'Optional configuration to replicate existing source bucket objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-what-is-isnot-replicated.html#existing-object-replication">Replicating Existing Objects</a> in the <i>Amazon S3 User Guide</i>. ',
  )
  .configure({ ref: 'ExistingObjectReplication' })

export type ExistingObjectReplication = typeof ExistingObjectReplicationSchema.infer

export const StorageClassSchema = type(
  "'STANDARD' | 'REDUCED_REDUNDANCY' | 'STANDARD_IA' | 'ONEZONE_IA' | 'INTELLIGENT_TIERING' | 'GLACIER' | 'DEEP_ARCHIVE' | 'OUTPOSTS' | 'GLACIER_IR' | 'SNOW'",
).configure({ ref: 'StorageClass' })

export type StorageClass = typeof StorageClassSchema.infer

export const OwnerOverrideSchema = type("'Destination'").configure({ ref: 'OwnerOverride' })

export type OwnerOverride = typeof OwnerOverrideSchema.infer

export const AccessControlTranslationSchema = type({
  Owner: type(OwnerOverrideSchema).and(
    type('unknown').describe(
      'Specifies the replica ownership. For default and valid values, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTreplication.html">PUT bucket replication</a> in the <i>Amazon S3 API Reference</i>.',
    ),
  ),
})
  .describe('A container for information about access control for replicas.')
  .configure({ ref: 'AccessControlTranslation' })

export type AccessControlTranslation = typeof AccessControlTranslationSchema.infer

export const ReplicaKmsKeyIDSchema = type('string').configure({ ref: 'ReplicaKmsKeyID' })

export type ReplicaKmsKeyID = typeof ReplicaKmsKeyIDSchema.infer

export const EncryptionConfigurationSchema = type({
  'ReplicaKmsKeyID?': type(ReplicaKmsKeyIDSchema).and(
    type('unknown').describe(
      'Specifies the ID (Key ARN or Alias ARN) of the customer managed Amazon Web Services KMS key stored in Amazon Web Services Key Management Service (KMS) for the destination bucket. Amazon S3 uses this key to encrypt replica objects. Amazon S3 only supports symmetric encryption KMS keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Asymmetric keys in Amazon Web Services KMS</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.',
    ),
  ),
})
  .describe(
    'Specifies encryption-related information for an Amazon S3 bucket that is a destination for replicated objects.',
  )
  .configure({ ref: 'EncryptionConfiguration' })

export type EncryptionConfiguration = typeof EncryptionConfigurationSchema.infer

export const ReplicationTimeStatusSchema = type("'Enabled' | 'Disabled'").configure({
  ref: 'ReplicationTimeStatus',
})

export type ReplicationTimeStatus = typeof ReplicationTimeStatusSchema.infer

export const MinutesSchema = type('number.integer').configure({ ref: 'Minutes' })

export type Minutes = typeof MinutesSchema.infer

export const ReplicationTimeValueSchema = type({
  'Minutes?': type(MinutesSchema).and(
    type('unknown').describe(
      '<p> Contains an integer specifying time in minutes. </p> <p> Valid value: 15</p>',
    ),
  ),
})
  .describe(
    ' A container specifying the time value for S3 Replication Time Control (S3 RTC) and replication metrics <code>EventThreshold</code>. ',
  )
  .configure({ ref: 'ReplicationTimeValue' })

export type ReplicationTimeValue = typeof ReplicationTimeValueSchema.infer

export const ReplicationTimeSchema = type({
  Status: type(ReplicationTimeStatusSchema).and(
    type('unknown').describe(' Specifies whether the replication time is enabled. '),
  ),
  Time: type(ReplicationTimeValueSchema).and(
    type('unknown').describe(
      ' A container specifying the time by which replication should be complete for all objects and operations on objects. ',
    ),
  ),
})
  .describe(
    ' A container specifying S3 Replication Time Control (S3 RTC) related information, including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a <code>Metrics</code> block. ',
  )
  .configure({ ref: 'ReplicationTime' })

export type ReplicationTime = typeof ReplicationTimeSchema.infer

export const MetricsStatusSchema = type("'Enabled' | 'Disabled'").configure({
  ref: 'MetricsStatus',
})

export type MetricsStatus = typeof MetricsStatusSchema.infer

export const MetricsSchema = type({
  Status: type(MetricsStatusSchema).and(
    type('unknown').describe(' Specifies whether the replication metrics are enabled. '),
  ),
  'EventThreshold?': type(ReplicationTimeValueSchema).and(
    type('unknown').describe(
      ' A container specifying the time threshold for emitting the <code>s3:Replication:OperationMissedThreshold</code> event. ',
    ),
  ),
})
  .describe(
    ' A container specifying replication metrics-related settings enabling replication metrics and events.',
  )
  .configure({ ref: 'Metrics' })

export type Metrics = typeof MetricsSchema.infer

export const DestinationSchema = type({
  Bucket: type(BucketNameSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the bucket where you want Amazon S3 to store the results.',
    ),
  ),
  'Account?': type(AccountIdSchema).and(
    type('unknown').describe(
      'Destination bucket owner account ID. In a cross-account scenario, if you direct Amazon S3 to change replica ownership to the Amazon Web Services account that owns the destination bucket by specifying the <code>AccessControlTranslation</code> property, this is the account ID of the destination bucket owner. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-change-owner.html">Replication Additional Configuration: Changing the Replica Owner</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'StorageClass?': type(StorageClassSchema).and(
    type('unknown').describe(
      '<p> The storage class to use when replicating objects, such as S3 Standard or reduced redundancy. By default, Amazon S3 uses the storage class of the source object to create the object replica. </p> <p>For valid values, see the <code>StorageClass</code> element of the <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTreplication.html">PUT Bucket replication</a> action in the <i>Amazon S3 API Reference</i>.</p>',
    ),
  ),
  'AccessControlTranslation?': type(AccessControlTranslationSchema).and(
    type('unknown').describe(
      'Specify this only in a cross-account scenario (where source and destination bucket owners are not the same), and you want to change replica ownership to the Amazon Web Services account that owns the destination bucket. If this is not specified in the replication configuration, the replicas are owned by same Amazon Web Services account that owns the source object.',
    ),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'A container that provides information about encryption. If <code>SourceSelectionCriteria</code> is specified, you must specify this element.',
    ),
  ),
  'ReplicationTime?': type(ReplicationTimeSchema).and(
    type('unknown').describe(
      ' A container specifying S3 Replication Time Control (S3 RTC), including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a <code>Metrics</code> block. ',
    ),
  ),
  'Metrics?': type(MetricsSchema).and(
    type('unknown').describe(
      ' A container specifying replication metrics-related settings enabling replication metrics and events. ',
    ),
  ),
})
  .describe(
    'Specifies information about where to publish analysis or configuration results for an Amazon S3 bucket and S3 Replication Time Control (S3 RTC).',
  )
  .configure({ ref: 'Destination' })

export type Destination = typeof DestinationSchema.infer

export const DeleteMarkerReplicationStatusSchema = type("'Enabled' | 'Disabled'").configure({
  ref: 'DeleteMarkerReplicationStatus',
})

export type DeleteMarkerReplicationStatus = typeof DeleteMarkerReplicationStatusSchema.infer

export const DeleteMarkerReplicationSchema = type({
  'Status?': type(DeleteMarkerReplicationStatusSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to replicate delete markers.</p> <note> <p>Indicates whether to replicate delete markers.</p> </note>',
    ),
  ),
})
  .describe(
    '<p>Specifies whether Amazon S3 replicates delete markers. If you specify a <code>Filter</code> in your replication configuration, you must also include a <code>DeleteMarkerReplication</code> element. If your <code>Filter</code> includes a <code>Tag</code> element, the <code>DeleteMarkerReplication</code> <code>Status</code> must be set to Disabled, because Amazon S3 does not support replicating delete markers for tag-based rules. For an example configuration, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-config-min-rule-config">Basic Rule Configuration</a>. </p> <p>For more information about delete marker replication, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/delete-marker-replication.html">Basic Rule Configuration</a>. </p> <note> <p>If you are using an earlier version of the replication configuration, Amazon S3 handles replication of delete markers differently. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-backward-compat-considerations">Backward Compatibility</a>.</p> </note>',
  )
  .configure({ ref: 'DeleteMarkerReplication' })

export type DeleteMarkerReplication = typeof DeleteMarkerReplicationSchema.infer

export const ReplicationRuleSchema = type({
  'ID?': type(IDSchema).and(
    type('unknown').describe(
      'A unique identifier for the rule. The maximum value is 255 characters.',
    ),
  ),
  'Priority?': type(PrioritySchema).and(
    type('unknown').describe(
      '<p>The priority indicates which rule has precedence whenever two or more replication rules conflict. Amazon S3 will attempt to replicate objects according to all replication rules. However, if there are two or more rules with the same destination bucket, then objects will be replicated according to the rule with the highest priority. The higher the number, the higher the priority. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication.html">Replication</a> in the <i>Amazon S3 User Guide</i>.</p>',
    ),
  ),
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      '<p>An object key name prefix that identifies the object or objects to which the rule applies. The maximum prefix length is 1,024 characters. To include all objects in a bucket, specify an empty string. </p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
    ),
  ),
  'Filter?': ReplicationRuleFilterSchema,
  Status: type(ReplicationRuleStatusSchema).and(
    type('unknown').describe('Specifies whether the rule is enabled.'),
  ),
  'SourceSelectionCriteria?': type(SourceSelectionCriteriaSchema).and(
    type('unknown').describe(
      'A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects. Currently, Amazon S3 supports only the filter that you can specify for objects created with server-side encryption using a customer managed key stored in Amazon Web Services Key Management Service (SSE-KMS).',
    ),
  ),
  'ExistingObjectReplication?': type(ExistingObjectReplicationSchema).and(
    type('unknown').describe(
      'Optional configuration to replicate existing source bucket objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-what-is-isnot-replicated.html#existing-object-replication">Replicating Existing Objects</a> in the <i>Amazon S3 User Guide</i>. ',
    ),
  ),
  Destination: type(DestinationSchema).and(
    type('unknown').describe(
      'A container for information about the replication destination and its configurations including enabling the S3 Replication Time Control (S3 RTC).',
    ),
  ),
  'DeleteMarkerReplication?': DeleteMarkerReplicationSchema,
})
  .describe('Specifies which Amazon S3 objects to replicate and where to store the replicas.')
  .configure({ ref: 'ReplicationRule' })

export type ReplicationRule = typeof ReplicationRuleSchema.infer

export const ReplicationRulesSchema = type(ReplicationRuleSchema)
  .array()
  .configure({ ref: 'ReplicationRules' })

export type ReplicationRules = typeof ReplicationRulesSchema.infer

export const ReplicationConfigurationSchema = type({
  Role: type(RoleSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that Amazon S3 assumes when replicating objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-how-setup.html">How to Set Up Replication</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  Rules: type(ReplicationRulesSchema).and(
    type('unknown').describe(
      'A container for one or more replication rules. A replication configuration must have at least one rule and can contain a maximum of 1,000 rules. ',
    ),
  ),
})
  .describe(
    'A container for replication rules. You can add up to 1,000 rules. The maximum size of a replication configuration is 2 MB.',
  )
  .configure({ ref: 'ReplicationConfiguration' })

export type ReplicationConfiguration = typeof ReplicationConfigurationSchema.infer

export const GetBucketReplicationOutputSchema = type({
  'ReplicationConfiguration?': ReplicationConfigurationSchema,
}).configure({ ref: 'GetBucketReplicationOutput' })

export type GetBucketReplicationOutput = typeof GetBucketReplicationOutputSchema.infer

export const PayerSchema = type("'Requester' | 'BucketOwner'").configure({ ref: 'Payer' })

export type Payer = typeof PayerSchema.infer

export const GetBucketRequestPaymentOutputSchema = type({
  'Payer?': type(PayerSchema).and(
    type('unknown').describe('Specifies who pays for the download and request fees.'),
  ),
}).configure({ ref: 'GetBucketRequestPaymentOutput' })

export type GetBucketRequestPaymentOutput = typeof GetBucketRequestPaymentOutputSchema.infer

export const GetBucketTaggingOutputSchema = type({
  TagSet: type(TagSetSchema).and(type('unknown').describe('Contains the tag set.')),
}).configure({ ref: 'GetBucketTaggingOutput' })

export type GetBucketTaggingOutput = typeof GetBucketTaggingOutputSchema.infer

export const BucketVersioningStatusSchema = type("'Enabled' | 'Suspended'").configure({
  ref: 'BucketVersioningStatus',
})

export type BucketVersioningStatus = typeof BucketVersioningStatusSchema.infer

export const MFADeleteStatusSchema = type("'Enabled' | 'Disabled'").configure({
  ref: 'MFADeleteStatus',
})

export type MFADeleteStatus = typeof MFADeleteStatusSchema.infer

export const GetBucketVersioningOutputSchema = type({
  'Status?': type(BucketVersioningStatusSchema).and(
    type('unknown').describe('The versioning state of the bucket.'),
  ),
  'MFADelete?': type(MFADeleteStatusSchema).and(
    type('unknown').describe(
      'Specifies whether MFA delete is enabled in the bucket versioning configuration. This element is only returned if the bucket has been configured with MFA delete. If the bucket has never been so configured, this element is not returned.',
    ),
  ),
}).configure({ ref: 'GetBucketVersioningOutput' })

export type GetBucketVersioningOutput = typeof GetBucketVersioningOutputSchema.infer

export const HostNameSchema = type('string').configure({ ref: 'HostName' })

export type HostName = typeof HostNameSchema.infer

export const ProtocolSchema = type("'http' | 'https'").configure({ ref: 'Protocol' })

export type Protocol = typeof ProtocolSchema.infer

export const RedirectAllRequestsToSchema = type({
  HostName: type(HostNameSchema).and(
    type('unknown').describe('Name of the host where requests are redirected.'),
  ),
  'Protocol?': type(ProtocolSchema).and(
    type('unknown').describe(
      'Protocol to use when redirecting requests. The default is the protocol that is used in the original request.',
    ),
  ),
})
  .describe(
    'Specifies the redirect behavior of all requests to a website endpoint of an Amazon S3 bucket.',
  )
  .configure({ ref: 'RedirectAllRequestsTo' })

export type RedirectAllRequestsTo = typeof RedirectAllRequestsToSchema.infer

export const SuffixSchema = type('string').configure({ ref: 'Suffix' })

export type Suffix = typeof SuffixSchema.infer

export const IndexDocumentSchema = type({
  Suffix: type(SuffixSchema).and(
    type('unknown').describe(
      '<p>A suffix that is appended to a request that is for a directory on the website endpoint (for example,if the suffix is index.html and you make a request to samplebucket/images/ the data that is returned will be for the object with the key name images/index.html) The suffix must not be empty and must not include a slash character.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
    ),
  ),
})
  .describe('Container for the <code>Suffix</code> element.')
  .configure({ ref: 'IndexDocument' })

export type IndexDocument = typeof IndexDocumentSchema.infer

export const ErrorDocumentSchema = type({
  Key: type(ObjectKeySchema).and(
    type('unknown').describe(
      '<p>The object key name to use when a 4XX class error occurs.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
    ),
  ),
})
  .describe('The error information.')
  .configure({ ref: 'ErrorDocument' })

export type ErrorDocument = typeof ErrorDocumentSchema.infer

export const HttpErrorCodeReturnedEqualsSchema = type('string').configure({
  ref: 'HttpErrorCodeReturnedEquals',
})

export type HttpErrorCodeReturnedEquals = typeof HttpErrorCodeReturnedEqualsSchema.infer

export const KeyPrefixEqualsSchema = type('string').configure({ ref: 'KeyPrefixEquals' })

export type KeyPrefixEquals = typeof KeyPrefixEqualsSchema.infer

export const ConditionSchema = type({
  'HttpErrorCodeReturnedEquals?': type(HttpErrorCodeReturnedEqualsSchema).and(
    type('unknown').describe(
      'The HTTP error code when the redirect is applied. In the event of an error, if the error code equals this value, then the specified redirect is applied. Required when parent element <code>Condition</code> is specified and sibling <code>KeyPrefixEquals</code> is not specified. If both are specified, then both must be true for the redirect to be applied.',
    ),
  ),
  'KeyPrefixEquals?': type(KeyPrefixEqualsSchema).and(
    type('unknown').describe(
      '<p>The object key name prefix when the redirect is applied. For example, to redirect requests for <code>ExamplePage.html</code>, the key prefix will be <code>ExamplePage.html</code>. To redirect request for all pages with the prefix <code>docs/</code>, the key prefix will be <code>/docs</code>, which identifies all objects in the <code>docs/</code> folder. Required when the parent element <code>Condition</code> is specified and sibling <code>HttpErrorCodeReturnedEquals</code> is not specified. If both conditions are specified, both must be true for the redirect to be applied.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
    ),
  ),
})
  .describe(
    'A container for describing a condition that must be met for the specified redirect to apply. For example, 1. If request is for pages in the <code>/docs</code> folder, redirect to the <code>/documents</code> folder. 2. If request results in HTTP error 4xx, redirect request to another host where you might process the error.',
  )
  .configure({ ref: 'Condition' })

export type Condition = typeof ConditionSchema.infer

export const HttpRedirectCodeSchema = type('string').configure({ ref: 'HttpRedirectCode' })

export type HttpRedirectCode = typeof HttpRedirectCodeSchema.infer

export const ReplaceKeyPrefixWithSchema = type('string').configure({ ref: 'ReplaceKeyPrefixWith' })

export type ReplaceKeyPrefixWith = typeof ReplaceKeyPrefixWithSchema.infer

export const ReplaceKeyWithSchema = type('string').configure({ ref: 'ReplaceKeyWith' })

export type ReplaceKeyWith = typeof ReplaceKeyWithSchema.infer

export const RedirectSchema = type({
  'HostName?': type(HostNameSchema).and(
    type('unknown').describe('The host name to use in the redirect request.'),
  ),
  'HttpRedirectCode?': type(HttpRedirectCodeSchema).and(
    type('unknown').describe(
      'The HTTP redirect code to use on the response. Not required if one of the siblings is present.',
    ),
  ),
  'Protocol?': type(ProtocolSchema).and(
    type('unknown').describe(
      'Protocol to use when redirecting requests. The default is the protocol that is used in the original request.',
    ),
  ),
  'ReplaceKeyPrefixWith?': type(ReplaceKeyPrefixWithSchema).and(
    type('unknown').describe(
      '<p>The object key prefix to use in the redirect request. For example, to redirect requests for all pages with prefix <code>docs/</code> (objects in the <code>docs/</code> folder) to <code>documents/</code>, you can set a condition block with <code>KeyPrefixEquals</code> set to <code>docs/</code> and in the Redirect set <code>ReplaceKeyPrefixWith</code> to <code>/documents</code>. Not required if one of the siblings is present. Can be present only if <code>ReplaceKeyWith</code> is not provided.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
    ),
  ),
  'ReplaceKeyWith?': type(ReplaceKeyWithSchema).and(
    type('unknown').describe(
      '<p>The specific object key to use in the redirect request. For example, redirect request to <code>error.html</code>. Not required if one of the siblings is present. Can be present only if <code>ReplaceKeyPrefixWith</code> is not provided.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
    ),
  ),
})
  .describe(
    'Specifies how requests are redirected. In the event of an error, you can specify a different error code to return.',
  )
  .configure({ ref: 'Redirect' })

export type Redirect = typeof RedirectSchema.infer

export const RoutingRuleSchema = type({
  'Condition?': type(ConditionSchema).and(
    type('unknown').describe(
      'A container for describing a condition that must be met for the specified redirect to apply. For example, 1. If request is for pages in the <code>/docs</code> folder, redirect to the <code>/documents</code> folder. 2. If request results in HTTP error 4xx, redirect request to another host where you might process the error.',
    ),
  ),
  Redirect: type(RedirectSchema).and(
    type('unknown').describe(
      'Container for redirect information. You can redirect requests to another host, to another page, or with another protocol. In the event of an error, you can specify a different error code to return.',
    ),
  ),
})
  .describe(
    'Specifies the redirect behavior and when a redirect is applied. For more information about routing rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/how-to-page-redirect.html#advanced-conditional-redirects">Configuring advanced conditional redirects</a> in the <i>Amazon S3 User Guide</i>.',
  )
  .configure({ ref: 'RoutingRule' })

export type RoutingRule = typeof RoutingRuleSchema.infer

export const RoutingRulesSchema = type(type(RoutingRuleSchema).and('unknown'))
  .array()
  .configure({ ref: 'RoutingRules' })

export type RoutingRules = typeof RoutingRulesSchema.infer

export const GetBucketWebsiteOutputSchema = type({
  'RedirectAllRequestsTo?': type(RedirectAllRequestsToSchema).and(
    type('unknown').describe(
      'Specifies the redirect behavior of all requests to a website endpoint of an Amazon S3 bucket.',
    ),
  ),
  'IndexDocument?': type(IndexDocumentSchema).and(
    type('unknown').describe(
      'The name of the index document for the website (for example <code>index.html</code>).',
    ),
  ),
  'ErrorDocument?': type(ErrorDocumentSchema).and(
    type('unknown').describe(
      'The object key name of the website error document to use for 4XX class errors.',
    ),
  ),
  'RoutingRules?': type(RoutingRulesSchema).and(
    type('unknown').describe(
      'Rules that define when a redirect is applied and the redirect behavior.',
    ),
  ),
}).configure({ ref: 'GetBucketWebsiteOutput' })

export type GetBucketWebsiteOutput = typeof GetBucketWebsiteOutputSchema.infer

export const BodySchema = type('string').configure({ ref: 'Body' })

export type Body = typeof BodySchema.infer

export const MetadataSchema = type({ '[string]': MetadataValueSchema }).configure({
  ref: 'Metadata',
})

export type Metadata = typeof MetadataSchema.infer

export const GetObjectOutputSchema = type({
  'Body?': type(BodySchema).and(type('unknown').describe('Object data.')),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('A map of metadata to store with the object in S3.'),
  ),
}).configure({ ref: 'GetObjectOutput' })

export type GetObjectOutput = typeof GetObjectOutputSchema.infer

export const NoSuchKeySchema = type('unknown').configure({ ref: 'NoSuchKey' })

export type NoSuchKey = typeof NoSuchKeySchema.infer

export const InvalidObjectStateSchema = type('unknown').configure({ ref: 'InvalidObjectState' })

export type InvalidObjectState = typeof InvalidObjectStateSchema.infer

export const GetObjectAclOutputSchema = type({
  'Owner?': type(OwnerSchema).and(
    type('unknown').describe(" Container for the bucket owner's display name and ID."),
  ),
  'Grants?': type(GrantsSchema).and(type('unknown').describe('A list of grants.')),
}).configure({ ref: 'GetObjectAclOutput' })

export type GetObjectAclOutput = typeof GetObjectAclOutputSchema.infer

export const ChecksumSchema = type({
  'ChecksumCRC32?': type(ChecksumCRC32Schema).and(
    type('unknown').describe(
      'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumCRC32C?': type(ChecksumCRC32CSchema).and(
    type('unknown').describe(
      'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumSHA1?': type(ChecksumSHA1Schema).and(
    type('unknown').describe(
      'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumSHA256?': type(ChecksumSHA256Schema).and(
    type('unknown').describe(
      'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
})
  .describe('Contains all the possible checksum or digest values for an object.')
  .configure({ ref: 'Checksum' })

export type Checksum = typeof ChecksumSchema.infer

export const PartsCountSchema = type('number.integer').configure({ ref: 'PartsCount' })

export type PartsCount = typeof PartsCountSchema.infer

export const PartNumberMarkerSchema = type('number.integer').configure({ ref: 'PartNumberMarker' })

export type PartNumberMarker = typeof PartNumberMarkerSchema.infer

export const NextPartNumberMarkerSchema = type('number.integer').configure({
  ref: 'NextPartNumberMarker',
})

export type NextPartNumberMarker = typeof NextPartNumberMarkerSchema.infer

export const MaxPartsSchema = type('number.integer').configure({ ref: 'MaxParts' })

export type MaxParts = typeof MaxPartsSchema.infer

export const IsTruncatedSchema = type('boolean').configure({ ref: 'IsTruncated' })

export type IsTruncated = typeof IsTruncatedSchema.infer

export const SizeSchema = type('number.integer').configure({ ref: 'Size' })

export type Size = typeof SizeSchema.infer

export const ObjectPartSchema = type({
  'PartNumber?': type(PartNumberSchema).and(
    type('unknown').describe(
      'The part number identifying the part. This value is a positive integer between 1 and 10,000.',
    ),
  ),
  'Size?': type(SizeSchema).and(
    type('unknown').describe('The size of the uploaded part in bytes.'),
  ),
  'ChecksumCRC32?': type(ChecksumCRC32Schema).and(
    type('unknown').describe(
      'This header can be used as a data integrity check to verify that the data received is the same data that was originally sent. This header specifies the base64-encoded, 32-bit CRC32 checksum of the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html">Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumCRC32C?': type(ChecksumCRC32CSchema).and(
    type('unknown').describe(
      'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumSHA1?': type(ChecksumSHA1Schema).and(
    type('unknown').describe(
      'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumSHA256?': type(ChecksumSHA256Schema).and(
    type('unknown').describe(
      'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
})
  .describe('A container for elements related to an individual part.')
  .configure({ ref: 'ObjectPart' })

export type ObjectPart = typeof ObjectPartSchema.infer

export const PartsListSchema = type(ObjectPartSchema).array().configure({ ref: 'PartsList' })

export type PartsList = typeof PartsListSchema.infer

export const GetObjectAttributesPartsSchema = type({
  'TotalPartsCount?': type(PartsCountSchema).and(
    type('unknown').describe('The total number of parts.'),
  ),
  'PartNumberMarker?': type(PartNumberMarkerSchema).and(
    type('unknown').describe('The marker for the current part.'),
  ),
  'NextPartNumberMarker?': type(NextPartNumberMarkerSchema).and(
    type('unknown').describe(
      'When a list is truncated, this element specifies the last part in the list, as well as the value to use for the <code>PartNumberMarker</code> request parameter in a subsequent request.',
    ),
  ),
  'MaxParts?': type(MaxPartsSchema).and(
    type('unknown').describe('The maximum number of parts allowed in the response.'),
  ),
  'IsTruncated?': type(IsTruncatedSchema).and(
    type('unknown').describe(
      'Indicates whether the returned list of parts is truncated. A value of <code>true</code> indicates that the list was truncated. A list can be truncated if the number of parts exceeds the limit returned in the <code>MaxParts</code> element.',
    ),
  ),
  'Parts?': type(PartsListSchema).and(
    type('unknown').describe(
      'A container for elements related to a particular part. A response can contain zero or more <code>Parts</code> elements.',
    ),
  ),
})
  .describe('A collection of parts associated with a multipart upload.')
  .configure({ ref: 'GetObjectAttributesParts' })

export type GetObjectAttributesParts = typeof GetObjectAttributesPartsSchema.infer

export const ObjectSizeSchema = type('number.integer').configure({ ref: 'ObjectSize' })

export type ObjectSize = typeof ObjectSizeSchema.infer

export const GetObjectAttributesOutputSchema = type({
  'ETag?': type(ETagSchema).and(
    type('unknown').describe(
      'An ETag is an opaque identifier assigned by a web server to a specific version of a resource found at a URL.',
    ),
  ),
  'Checksum?': type(ChecksumSchema).and(
    type('unknown').describe('The checksum or digest of the object.'),
  ),
  'ObjectParts?': type(GetObjectAttributesPartsSchema).and(
    type('unknown').describe('A collection of parts associated with a multipart upload.'),
  ),
  'StorageClass?': type(StorageClassSchema).and(
    type('unknown').describe(
      '<p>Provides the storage class information of the object. Amazon S3 returns this header for all objects except for S3 Standard storage class objects.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/storage-class-intro.html">Storage Classes</a>.</p>',
    ),
  ),
  'ObjectSize?': type(ObjectSizeSchema).and(
    type('unknown').describe('The size of the object in bytes.'),
  ),
}).configure({ ref: 'GetObjectAttributesOutput' })

export type GetObjectAttributesOutput = typeof GetObjectAttributesOutputSchema.infer

export const ObjectAttributesSchema = type(
  "'ETag' | 'Checksum' | 'ObjectParts' | 'StorageClass' | 'ObjectSize'",
).configure({ ref: 'ObjectAttributes' })

export type ObjectAttributes = typeof ObjectAttributesSchema.infer

export const ObjectLockLegalHoldStatusSchema = type("'ON' | 'OFF'").configure({
  ref: 'ObjectLockLegalHoldStatus',
})

export type ObjectLockLegalHoldStatus = typeof ObjectLockLegalHoldStatusSchema.infer

export const ObjectLockLegalHoldSchema = type({
  'Status?': type(ObjectLockLegalHoldStatusSchema).and(
    type('unknown').describe('Indicates whether the specified object has a legal hold in place.'),
  ),
})
  .describe('A legal hold configuration for an object.')
  .configure({ ref: 'ObjectLockLegalHold' })

export type ObjectLockLegalHold = typeof ObjectLockLegalHoldSchema.infer

export const GetObjectLegalHoldOutputSchema = type({
  'LegalHold?': type(ObjectLockLegalHoldSchema).and(
    type('unknown').describe('The current legal hold status for the specified object.'),
  ),
}).configure({ ref: 'GetObjectLegalHoldOutput' })

export type GetObjectLegalHoldOutput = typeof GetObjectLegalHoldOutputSchema.infer

export const ObjectLockEnabledSchema = type("'Enabled'").configure({ ref: 'ObjectLockEnabled' })

export type ObjectLockEnabled = typeof ObjectLockEnabledSchema.infer

export const ObjectLockRetentionModeSchema = type("'GOVERNANCE' | 'COMPLIANCE'").configure({
  ref: 'ObjectLockRetentionMode',
})

export type ObjectLockRetentionMode = typeof ObjectLockRetentionModeSchema.infer

export const YearsSchema = type('number.integer').configure({ ref: 'Years' })

export type Years = typeof YearsSchema.infer

export const DefaultRetentionSchema = type({
  'Mode?': type(ObjectLockRetentionModeSchema).and(
    type('unknown').describe(
      'The default Object Lock retention mode you want to apply to new objects placed in the specified bucket. Must be used with either <code>Days</code> or <code>Years</code>.',
    ),
  ),
  'Days?': type(DaysSchema).and(
    type('unknown').describe(
      'The number of days that you want to specify for the default retention period. Must be used with <code>Mode</code>.',
    ),
  ),
  'Years?': type(YearsSchema).and(
    type('unknown').describe(
      'The number of years that you want to specify for the default retention period. Must be used with <code>Mode</code>.',
    ),
  ),
})
  .describe(
    '<p>The container element for specifying the default Object Lock retention settings for new objects placed in the specified bucket.</p> <note> <ul> <li> <p>The <code>DefaultRetention</code> settings require both a mode and a period.</p> </li> <li> <p>The <code>DefaultRetention</code> period can be either <code>Days</code> or <code>Years</code> but you must select one. You cannot specify <code>Days</code> and <code>Years</code> at the same time.</p> </li> </ul> </note>',
  )
  .configure({ ref: 'DefaultRetention' })

export type DefaultRetention = typeof DefaultRetentionSchema.infer

export const ObjectLockRuleSchema = type({
  'DefaultRetention?': type(DefaultRetentionSchema).and(
    type('unknown').describe(
      'The default Object Lock retention mode and period that you want to apply to new objects placed in the specified bucket. Bucket settings require both a mode and a period. The period can be either <code>Days</code> or <code>Years</code> but you must select one. You cannot specify <code>Days</code> and <code>Years</code> at the same time.',
    ),
  ),
})
  .describe('The container element for an Object Lock rule.')
  .configure({ ref: 'ObjectLockRule' })

export type ObjectLockRule = typeof ObjectLockRuleSchema.infer

export const ObjectLockConfigurationSchema = type({
  'ObjectLockEnabled?': type(ObjectLockEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether this bucket has an Object Lock configuration enabled. Enable <code>ObjectLockEnabled</code> when you apply <code>ObjectLockConfiguration</code> to a bucket. ',
    ),
  ),
  'Rule?': type(ObjectLockRuleSchema).and(
    type('unknown').describe(
      'Specifies the Object Lock rule for the specified object. Enable the this rule when you apply <code>ObjectLockConfiguration</code> to a bucket. Bucket settings require both a mode and a period. The period can be either <code>Days</code> or <code>Years</code> but you must select one. You cannot specify <code>Days</code> and <code>Years</code> at the same time.',
    ),
  ),
})
  .describe('The container element for Object Lock configuration parameters.')
  .configure({ ref: 'ObjectLockConfiguration' })

export type ObjectLockConfiguration = typeof ObjectLockConfigurationSchema.infer

export const GetObjectLockConfigurationOutputSchema = type({
  'ObjectLockConfiguration?': type(ObjectLockConfigurationSchema).and(
    type('unknown').describe("The specified bucket's Object Lock configuration."),
  ),
}).configure({ ref: 'GetObjectLockConfigurationOutput' })

export type GetObjectLockConfigurationOutput = typeof GetObjectLockConfigurationOutputSchema.infer

export const ObjectLockRetentionSchema = type({
  'Mode?': type(ObjectLockRetentionModeSchema).and(
    type('unknown').describe('Indicates the Retention mode for the specified object.'),
  ),
  'RetainUntilDate?': type(DateSchema).and(
    type('unknown').describe('The date on which this Object Lock Retention will expire.'),
  ),
})
  .describe('A Retention configuration for an object.')
  .configure({ ref: 'ObjectLockRetention' })

export type ObjectLockRetention = typeof ObjectLockRetentionSchema.infer

export const GetObjectRetentionOutputSchema = type({
  'Retention?': type(ObjectLockRetentionSchema).and(
    type('unknown').describe("The container element for an object's retention settings."),
  ),
}).configure({ ref: 'GetObjectRetentionOutput' })

export type GetObjectRetentionOutput = typeof GetObjectRetentionOutputSchema.infer

export const GetObjectTaggingOutputSchema = type({
  TagSet: type(TagSetSchema).and(type('unknown').describe('Contains the tag set.')),
}).configure({ ref: 'GetObjectTaggingOutput' })

export type GetObjectTaggingOutput = typeof GetObjectTaggingOutputSchema.infer

export const GetObjectTorrentOutputSchema = type({
  'Body?': type(BodySchema).and(
    type('unknown').describe('A Bencoded dictionary as defined by the BitTorrent specification'),
  ),
}).configure({ ref: 'GetObjectTorrentOutput' })

export type GetObjectTorrentOutput = typeof GetObjectTorrentOutputSchema.infer

export const SettingSchema = type('boolean').configure({ ref: 'Setting' })

export type Setting = typeof SettingSchema.infer

export const PublicAccessBlockConfigurationSchema = type({
  'BlockPublicAcls?': type(SettingSchema).and(
    type('unknown').describe(
      "<p>Specifies whether Amazon S3 should block public access control lists (ACLs) for this bucket and objects in this bucket. Setting this element to <code>TRUE</code> causes the following behavior:</p> <ul> <li> <p>PUT Bucket ACL and PUT Object ACL calls fail if the specified ACL is public.</p> </li> <li> <p>PUT Object calls fail if the request includes a public ACL.</p> </li> <li> <p>PUT Bucket calls fail if the request includes a public ACL.</p> </li> </ul> <p>Enabling this setting doesn't affect existing policies or ACLs.</p>",
    ),
  ),
  'IgnorePublicAcls?': type(SettingSchema).and(
    type('unknown').describe(
      "<p>Specifies whether Amazon S3 should ignore public ACLs for this bucket and objects in this bucket. Setting this element to <code>TRUE</code> causes Amazon S3 to ignore all public ACLs on this bucket and objects in this bucket.</p> <p>Enabling this setting doesn't affect the persistence of any existing ACLs and doesn't prevent new public ACLs from being set.</p>",
    ),
  ),
  'BlockPublicPolicy?': type(SettingSchema).and(
    type('unknown').describe(
      "<p>Specifies whether Amazon S3 should block public bucket policies for this bucket. Setting this element to <code>TRUE</code> causes Amazon S3 to reject calls to PUT Bucket policy if the specified bucket policy allows public access. </p> <p>Enabling this setting doesn't affect existing bucket policies.</p>",
    ),
  ),
  'RestrictPublicBuckets?': type(SettingSchema).and(
    type('unknown').describe(
      "<p>Specifies whether Amazon S3 should restrict public bucket policies for this bucket. Setting this element to <code>TRUE</code> restricts access to this bucket to only Amazon Web Service principals and authorized users within this account if the bucket has a public policy.</p> <p>Enabling this setting doesn't affect previously stored bucket policies, except that public and cross-account access within any public bucket policy, including non-public delegation to specific accounts, is blocked.</p>",
    ),
  ),
})
  .describe(
    'The PublicAccessBlock configuration that you want to apply to this Amazon S3 bucket. You can enable the configuration options in any combination. For more information about when Amazon S3 considers a bucket or object public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>. ',
  )
  .configure({ ref: 'PublicAccessBlockConfiguration' })

export type PublicAccessBlockConfiguration = typeof PublicAccessBlockConfigurationSchema.infer

export const GetPublicAccessBlockOutputSchema = type({
  'PublicAccessBlockConfiguration?': type(PublicAccessBlockConfigurationSchema).and(
    type('unknown').describe(
      'The <code>PublicAccessBlock</code> configuration currently in effect for this Amazon S3 bucket.',
    ),
  ),
}).configure({ ref: 'GetPublicAccessBlockOutput' })

export type GetPublicAccessBlockOutput = typeof GetPublicAccessBlockOutputSchema.infer

export const NoSuchBucketSchema = type('unknown').configure({ ref: 'NoSuchBucket' })

export type NoSuchBucket = typeof NoSuchBucketSchema.infer

export const HeadObjectOutputSchema = type({
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('A map of metadata to store with the object in S3.'),
  ),
}).configure({ ref: 'HeadObjectOutput' })

export type HeadObjectOutput = typeof HeadObjectOutputSchema.infer

export const TokenSchema = type('string').configure({ ref: 'Token' })

export type Token = typeof TokenSchema.infer

export const NextTokenSchema = type('string').configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const AnalyticsConfigurationListSchema = type(AnalyticsConfigurationSchema)
  .array()
  .configure({ ref: 'AnalyticsConfigurationList' })

export type AnalyticsConfigurationList = typeof AnalyticsConfigurationListSchema.infer

export const ListBucketAnalyticsConfigurationsOutputSchema = type({
  'IsTruncated?': type(IsTruncatedSchema).and(
    type('unknown').describe(
      'Indicates whether the returned list of analytics configurations is complete. A value of true indicates that the list is not complete and the NextContinuationToken will be provided for a subsequent request.',
    ),
  ),
  'ContinuationToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The marker that is used as a starting point for this analytics configuration list response. This value is present if it was sent in the request.',
    ),
  ),
  'NextContinuationToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' <code>NextContinuationToken</code> is sent when <code>isTruncated</code> is true, which indicates that there are more analytics configurations to list. The next request must include this <code>NextContinuationToken</code>. The token is obfuscated and is not a usable value.',
    ),
  ),
  'AnalyticsConfigurationList?': type(AnalyticsConfigurationListSchema).and(
    type('unknown').describe('The list of analytics configurations for a bucket.'),
  ),
}).configure({ ref: 'ListBucketAnalyticsConfigurationsOutput' })

export type ListBucketAnalyticsConfigurationsOutput =
  typeof ListBucketAnalyticsConfigurationsOutputSchema.infer

export const IntelligentTieringConfigurationListSchema = type(IntelligentTieringConfigurationSchema)
  .array()
  .configure({ ref: 'IntelligentTieringConfigurationList' })

export type IntelligentTieringConfigurationList =
  typeof IntelligentTieringConfigurationListSchema.infer

export const ListBucketIntelligentTieringConfigurationsOutputSchema = type({
  'IsTruncated?': type(IsTruncatedSchema).and(
    type('unknown').describe(
      'Indicates whether the returned list of analytics configurations is complete. A value of <code>true</code> indicates that the list is not complete and the <code>NextContinuationToken</code> will be provided for a subsequent request.',
    ),
  ),
  'ContinuationToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The <code>ContinuationToken</code> that represents a placeholder from where this request should begin.',
    ),
  ),
  'NextContinuationToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The marker used to continue this inventory configuration listing. Use the <code>NextContinuationToken</code> from this response to continue the listing in a subsequent request. The continuation token is an opaque value that Amazon S3 understands.',
    ),
  ),
  'IntelligentTieringConfigurationList?': type(IntelligentTieringConfigurationListSchema).and(
    type('unknown').describe('The list of S3 Intelligent-Tiering configurations for a bucket.'),
  ),
}).configure({ ref: 'ListBucketIntelligentTieringConfigurationsOutput' })

export type ListBucketIntelligentTieringConfigurationsOutput =
  typeof ListBucketIntelligentTieringConfigurationsOutputSchema.infer

export const InventoryConfigurationListSchema = type(InventoryConfigurationSchema)
  .array()
  .configure({ ref: 'InventoryConfigurationList' })

export type InventoryConfigurationList = typeof InventoryConfigurationListSchema.infer

export const ListBucketInventoryConfigurationsOutputSchema = type({
  'ContinuationToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If sent in the request, the marker that is used as a starting point for this inventory configuration list response.',
    ),
  ),
  'InventoryConfigurationList?': type(InventoryConfigurationListSchema).and(
    type('unknown').describe('The list of inventory configurations for a bucket.'),
  ),
  'IsTruncated?': type(IsTruncatedSchema).and(
    type('unknown').describe(
      'Tells whether the returned list of inventory configurations is complete. A value of true indicates that the list is not complete and the NextContinuationToken is provided for a subsequent request.',
    ),
  ),
  'NextContinuationToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The marker used to continue this inventory configuration listing. Use the <code>NextContinuationToken</code> from this response to continue the listing in a subsequent request. The continuation token is an opaque value that Amazon S3 understands.',
    ),
  ),
}).configure({ ref: 'ListBucketInventoryConfigurationsOutput' })

export type ListBucketInventoryConfigurationsOutput =
  typeof ListBucketInventoryConfigurationsOutputSchema.infer

export const MetricsConfigurationListSchema = type(MetricsConfigurationSchema)
  .array()
  .configure({ ref: 'MetricsConfigurationList' })

export type MetricsConfigurationList = typeof MetricsConfigurationListSchema.infer

export const ListBucketMetricsConfigurationsOutputSchema = type({
  'IsTruncated?': type(IsTruncatedSchema).and(
    type('unknown').describe(
      'Indicates whether the returned list of metrics configurations is complete. A value of true indicates that the list is not complete and the NextContinuationToken will be provided for a subsequent request.',
    ),
  ),
  'ContinuationToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The marker that is used as a starting point for this metrics configuration list response. This value is present if it was sent in the request.',
    ),
  ),
  'NextContinuationToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The marker used to continue a metrics configuration listing that has been truncated. Use the <code>NextContinuationToken</code> from a previously truncated list response to continue the listing. The continuation token is an opaque value that Amazon S3 understands.',
    ),
  ),
  'MetricsConfigurationList?': type(MetricsConfigurationListSchema).and(
    type('unknown').describe('The list of metrics configurations for a bucket.'),
  ),
}).configure({ ref: 'ListBucketMetricsConfigurationsOutput' })

export type ListBucketMetricsConfigurationsOutput =
  typeof ListBucketMetricsConfigurationsOutputSchema.infer

export const CreationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'CreationDate' })

export type CreationDate = typeof CreationDateSchema.infer

export const BucketSchema = type({
  'Name?': type(BucketNameSchema).and(type('unknown').describe('The name of the bucket.')),
  'CreationDate?': type(CreationDateSchema).and(
    type('unknown').describe(
      'Date the bucket was created. This date can change when making changes to your bucket, such as editing its bucket policy.',
    ),
  ),
})
  .describe(
    ' In terms of implementation, a Bucket is a resource. An Amazon S3 bucket name is globally unique, and the namespace is shared by all Amazon Web Services accounts. ',
  )
  .configure({ ref: 'Bucket' })

export type Bucket = typeof BucketSchema.infer

export const BucketsSchema = type(type(BucketSchema).and('unknown'))
  .array()
  .configure({ ref: 'Buckets' })

export type Buckets = typeof BucketsSchema.infer

export const ListBucketsOutputSchema = type({
  'Buckets?': type(BucketsSchema).and(
    type('unknown').describe('The list of buckets owned by the requester.'),
  ),
  'Owner?': type(OwnerSchema).and(type('unknown').describe('The owner of the buckets listed.')),
}).configure({ ref: 'ListBucketsOutput' })

export type ListBucketsOutput = typeof ListBucketsOutputSchema.infer

export const KeyMarkerSchema = type('string').configure({ ref: 'KeyMarker' })

export type KeyMarker = typeof KeyMarkerSchema.infer

export const UploadIdMarkerSchema = type('string').configure({ ref: 'UploadIdMarker' })

export type UploadIdMarker = typeof UploadIdMarkerSchema.infer

export const NextKeyMarkerSchema = type('string').configure({ ref: 'NextKeyMarker' })

export type NextKeyMarker = typeof NextKeyMarkerSchema.infer

export const DelimiterSchema = type('string').configure({ ref: 'Delimiter' })

export type Delimiter = typeof DelimiterSchema.infer

export const NextUploadIdMarkerSchema = type('string').configure({ ref: 'NextUploadIdMarker' })

export type NextUploadIdMarker = typeof NextUploadIdMarkerSchema.infer

export const MaxUploadsSchema = type('number.integer').configure({ ref: 'MaxUploads' })

export type MaxUploads = typeof MaxUploadsSchema.infer

export const InitiatedSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Initiated' })

export type Initiated = typeof InitiatedSchema.infer

export const InitiatorSchema = type({
  'ID?': type(IDSchema).and(
    type('unknown').describe(
      'If the principal is an Amazon Web Services account, it provides the Canonical User ID. If the principal is an IAM User, it provides a user ARN value.',
    ),
  ),
  'DisplayName?': type(DisplayNameSchema).and(type('unknown').describe('Name of the Principal.')),
})
  .describe('Container element that identifies who initiated the multipart upload. ')
  .configure({ ref: 'Initiator' })

export type Initiator = typeof InitiatorSchema.infer

export const ChecksumAlgorithmSchema = type("'CRC32' | 'CRC32C' | 'SHA1' | 'SHA256'").configure({
  ref: 'ChecksumAlgorithm',
})

export type ChecksumAlgorithm = typeof ChecksumAlgorithmSchema.infer

export const MultipartUploadSchema = type({
  'UploadId?': type(MultipartUploadIdSchema).and(
    type('unknown').describe('Upload ID that identifies the multipart upload.'),
  ),
  'Key?': type(ObjectKeySchema).and(
    type('unknown').describe('Key of the object for which the multipart upload was initiated.'),
  ),
  'Initiated?': type(InitiatedSchema).and(
    type('unknown').describe('Date and time at which the multipart upload was initiated.'),
  ),
  'StorageClass?': type(StorageClassSchema).and(
    type('unknown').describe('The class of storage used to store the object.'),
  ),
  'Owner?': type(OwnerSchema).and(
    type('unknown').describe(
      'Specifies the owner of the object that is part of the multipart upload. ',
    ),
  ),
  'Initiator?': type(InitiatorSchema).and(
    type('unknown').describe('Identifies who initiated the multipart upload.'),
  ),
  'ChecksumAlgorithm?': type(ChecksumAlgorithmSchema).and(
    type('unknown').describe('The algorithm that was used to create a checksum of the object.'),
  ),
})
  .describe('Container for the <code>MultipartUpload</code> for the Amazon S3 object.')
  .configure({ ref: 'MultipartUpload' })

export type MultipartUpload = typeof MultipartUploadSchema.infer

export const MultipartUploadListSchema = type(MultipartUploadSchema)
  .array()
  .configure({ ref: 'MultipartUploadList' })

export type MultipartUploadList = typeof MultipartUploadListSchema.infer

export const CommonPrefixSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe('Container for the specified common prefix.'),
  ),
})
  .describe(
    'Container for all (if there are any) keys between Prefix and the next occurrence of the string specified by a delimiter. CommonPrefixes lists keys that act like subdirectories in the directory specified by Prefix. For example, if the prefix is notes/ and the delimiter is a slash (/) as in notes/summer/july, the common prefix is notes/summer/. ',
  )
  .configure({ ref: 'CommonPrefix' })

export type CommonPrefix = typeof CommonPrefixSchema.infer

export const CommonPrefixListSchema = type(CommonPrefixSchema)
  .array()
  .configure({ ref: 'CommonPrefixList' })

export type CommonPrefixList = typeof CommonPrefixListSchema.infer

export const EncodingTypeSchema = type("'url'")
  .describe(
    'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
  )
  .configure({ ref: 'EncodingType' })

export type EncodingType = typeof EncodingTypeSchema.infer

export const ListMultipartUploadsOutputSchema = type({
  'Bucket?': type(BucketNameSchema).and(
    type('unknown').describe(
      'The name of the bucket to which the multipart upload was initiated. Does not return the access point ARN or access point alias if used.',
    ),
  ),
  'KeyMarker?': type(KeyMarkerSchema).and(
    type('unknown').describe('The key at or after which the listing began.'),
  ),
  'UploadIdMarker?': type(UploadIdMarkerSchema).and(
    type('unknown').describe('Upload ID after which listing began.'),
  ),
  'NextKeyMarker?': type(NextKeyMarkerSchema).and(
    type('unknown').describe(
      'When a list is truncated, this element specifies the value that should be used for the key-marker request parameter in a subsequent request.',
    ),
  ),
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      'When a prefix is provided in the request, this field contains the specified prefix. The result contains only keys starting with the specified prefix.',
    ),
  ),
  'Delimiter?': type(DelimiterSchema).and(
    type('unknown').describe(
      "Contains the delimiter you specified in the request. If you don't specify a delimiter in your request, this element is absent from the response.",
    ),
  ),
  'NextUploadIdMarker?': type(NextUploadIdMarkerSchema).and(
    type('unknown').describe(
      'When a list is truncated, this element specifies the value that should be used for the <code>upload-id-marker</code> request parameter in a subsequent request.',
    ),
  ),
  'MaxUploads?': type(MaxUploadsSchema).and(
    type('unknown').describe(
      'Maximum number of multipart uploads that could have been included in the response.',
    ),
  ),
  'IsTruncated?': type(IsTruncatedSchema).and(
    type('unknown').describe(
      'Indicates whether the returned list of multipart uploads is truncated. A value of true indicates that the list was truncated. The list can be truncated if the number of multipart uploads exceeds the limit allowed or specified by max uploads.',
    ),
  ),
  'Uploads?': type(MultipartUploadListSchema).and(
    type('unknown').describe(
      'Container for elements related to a particular multipart upload. A response can contain zero or more <code>Upload</code> elements.',
    ),
  ),
  'CommonPrefixes?': type(CommonPrefixListSchema).and(
    type('unknown').describe(
      'If you specify a delimiter in the request, then the result returns each distinct key prefix containing the delimiter in a <code>CommonPrefixes</code> element. The distinct key prefixes are returned in the <code>Prefix</code> child element.',
    ),
  ),
  'EncodingType?': type(EncodingTypeSchema).and(
    type('unknown').describe(
      '<p>Encoding type used by Amazon S3 to encode object keys in the response.</p> <p>If you specify the <code>encoding-type</code> request parameter, Amazon S3 includes this element in the response, and returns encoded key name values in the following response elements:</p> <p> <code>Delimiter</code>, <code>KeyMarker</code>, <code>Prefix</code>, <code>NextKeyMarker</code>, <code>Key</code>.</p>',
    ),
  ),
}).configure({ ref: 'ListMultipartUploadsOutput' })

export type ListMultipartUploadsOutput = typeof ListMultipartUploadsOutputSchema.infer

export const VersionIdMarkerSchema = type('string').configure({ ref: 'VersionIdMarker' })

export type VersionIdMarker = typeof VersionIdMarkerSchema.infer

export const NextVersionIdMarkerSchema = type('string').configure({ ref: 'NextVersionIdMarker' })

export type NextVersionIdMarker = typeof NextVersionIdMarkerSchema.infer

export const ChecksumAlgorithmListSchema = type(ChecksumAlgorithmSchema)
  .array()
  .configure({ ref: 'ChecksumAlgorithmList' })

export type ChecksumAlgorithmList = typeof ChecksumAlgorithmListSchema.infer

export const ObjectVersionStorageClassSchema = type("'STANDARD'").configure({
  ref: 'ObjectVersionStorageClass',
})

export type ObjectVersionStorageClass = typeof ObjectVersionStorageClassSchema.infer

export const IsLatestSchema = type('boolean').configure({ ref: 'IsLatest' })

export type IsLatest = typeof IsLatestSchema.infer

export const IsRestoreInProgressSchema = type('boolean').configure({ ref: 'IsRestoreInProgress' })

export type IsRestoreInProgress = typeof IsRestoreInProgressSchema.infer

export const RestoreExpiryDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'RestoreExpiryDate' })

export type RestoreExpiryDate = typeof RestoreExpiryDateSchema.infer

export const RestoreStatusSchema = type({
  'IsRestoreInProgress?': type(IsRestoreInProgressSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the object is currently being restored. If the object restoration is in progress, the header returns the value <code>TRUE</code>. For example:</p> <p> <code>x-amz-optional-object-attributes: IsRestoreInProgress="true"</code> </p> <p>If the object restoration has completed, the header returns the value <code>FALSE</code>. For example:</p> <p> <code>x-amz-optional-object-attributes: IsRestoreInProgress="false", RestoreExpiryDate="2012-12-21T00:00:00.000Z"</code> </p> <p>If the object hasn\'t been restored, there is no header response.</p>',
    ),
  ),
  'RestoreExpiryDate?': type(RestoreExpiryDateSchema).and(
    type('unknown').describe(
      '<p>Indicates when the restored copy will expire. This value is populated only if the object has already been restored. For example:</p> <p> <code>x-amz-optional-object-attributes: IsRestoreInProgress="false", RestoreExpiryDate="2012-12-21T00:00:00.000Z"</code> </p>',
    ),
  ),
})
  .describe(
    'Specifies the restoration status of an object. Objects in certain storage classes must be restored before they can be retrieved. For more information about these storage classes and how to work with archived objects, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/archived-objects.html"> Working with archived objects</a> in the <i>Amazon S3 User Guide</i>.',
  )
  .configure({ ref: 'RestoreStatus' })

export type RestoreStatus = typeof RestoreStatusSchema.infer

export const ObjectVersionSchema = type({
  'ETag?': type(ETagSchema).and(
    type('unknown').describe('The entity tag is an MD5 hash of that version of the object.'),
  ),
  'ChecksumAlgorithm?': type(ChecksumAlgorithmListSchema).and(
    type('unknown').describe('The algorithm that was used to create a checksum of the object.'),
  ),
  'Size?': type(SizeSchema).and(type('unknown').describe('Size in bytes of the object.')),
  'StorageClass?': type(ObjectVersionStorageClassSchema).and(
    type('unknown').describe('The class of storage used to store the object.'),
  ),
  'Key?': type(ObjectKeySchema).and(type('unknown').describe('The object key.')),
  'VersionId?': type(ObjectVersionIdSchema).and(
    type('unknown').describe('Version ID of an object.'),
  ),
  'IsLatest?': type(IsLatestSchema).and(
    type('unknown').describe(
      'Specifies whether the object is (true) or is not (false) the latest version of an object.',
    ),
  ),
  'LastModified?': type(LastModifiedSchema).and(
    type('unknown').describe('Date and time the object was last modified.'),
  ),
  'Owner?': type(OwnerSchema).and(type('unknown').describe('Specifies the owner of the object.')),
  'RestoreStatus?': type(RestoreStatusSchema).and(
    type('unknown').describe(
      'Specifies the restoration status of an object. Objects in certain storage classes must be restored before they can be retrieved. For more information about these storage classes and how to work with archived objects, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/archived-objects.html"> Working with archived objects</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
})
  .describe('The version of an object.')
  .configure({ ref: 'ObjectVersion' })

export type ObjectVersion = typeof ObjectVersionSchema.infer

export const ObjectVersionListSchema = type(ObjectVersionSchema)
  .array()
  .configure({ ref: 'ObjectVersionList' })

export type ObjectVersionList = typeof ObjectVersionListSchema.infer

export const DeleteMarkerEntrySchema = type({
  'Owner?': type(OwnerSchema).and(
    type('unknown').describe('The account that created the delete marker.&gt;'),
  ),
  'Key?': type(ObjectKeySchema).and(type('unknown').describe('The object key.')),
  'VersionId?': type(ObjectVersionIdSchema).and(
    type('unknown').describe('Version ID of an object.'),
  ),
  'IsLatest?': type(IsLatestSchema).and(
    type('unknown').describe(
      'Specifies whether the object is (true) or is not (false) the latest version of an object.',
    ),
  ),
  'LastModified?': type(LastModifiedSchema).and(
    type('unknown').describe('Date and time the object was last modified.'),
  ),
})
  .describe('Information about the delete marker.')
  .configure({ ref: 'DeleteMarkerEntry' })

export type DeleteMarkerEntry = typeof DeleteMarkerEntrySchema.infer

export const DeleteMarkersSchema = type(DeleteMarkerEntrySchema)
  .array()
  .configure({ ref: 'DeleteMarkers' })

export type DeleteMarkers = typeof DeleteMarkersSchema.infer

export const MaxKeysSchema = type('number.integer').configure({ ref: 'MaxKeys' })

export type MaxKeys = typeof MaxKeysSchema.infer

export const ListObjectVersionsOutputSchema = type({
  'IsTruncated?': type(IsTruncatedSchema).and(
    type('unknown').describe(
      'A flag that indicates whether Amazon S3 returned all of the results that satisfied the search criteria. If your results were truncated, you can make a follow-up paginated request by using the <code>NextKeyMarker</code> and <code>NextVersionIdMarker</code> response parameters as a starting place in another request to return the rest of the results.',
    ),
  ),
  'KeyMarker?': type(KeyMarkerSchema).and(
    type('unknown').describe('Marks the last key returned in a truncated response.'),
  ),
  'VersionIdMarker?': type(VersionIdMarkerSchema).and(
    type('unknown').describe('Marks the last version of the key returned in a truncated response.'),
  ),
  'NextKeyMarker?': type(NextKeyMarkerSchema).and(
    type('unknown').describe(
      'When the number of responses exceeds the value of <code>MaxKeys</code>, <code>NextKeyMarker</code> specifies the first key not returned that satisfies the search criteria. Use this value for the key-marker request parameter in a subsequent request.',
    ),
  ),
  'NextVersionIdMarker?': type(NextVersionIdMarkerSchema).and(
    type('unknown').describe(
      'When the number of responses exceeds the value of <code>MaxKeys</code>, <code>NextVersionIdMarker</code> specifies the first object version not returned that satisfies the search criteria. Use this value for the <code>version-id-marker</code> request parameter in a subsequent request.',
    ),
  ),
  'Versions?': type(ObjectVersionListSchema).and(
    type('unknown').describe('Container for version information.'),
  ),
  'DeleteMarkers?': type(DeleteMarkersSchema).and(
    type('unknown').describe('Container for an object that is a delete marker.'),
  ),
  'Name?': type(BucketNameSchema).and(type('unknown').describe('The bucket name.')),
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      'Selects objects that start with the value supplied by this parameter.',
    ),
  ),
  'Delimiter?': type(DelimiterSchema).and(
    type('unknown').describe(
      'The delimiter grouping the included keys. A delimiter is a character that you specify to group keys. All keys that contain the same string between the prefix and the first occurrence of the delimiter are grouped under a single result element in <code>CommonPrefixes</code>. These groups are counted as one result against the <code>max-keys</code> limitation. These keys are not returned elsewhere in the response.',
    ),
  ),
  'MaxKeys?': type(MaxKeysSchema).and(
    type('unknown').describe('Specifies the maximum number of objects to return.'),
  ),
  'CommonPrefixes?': type(CommonPrefixListSchema).and(
    type('unknown').describe(
      'All of the keys rolled up into a common prefix count as a single return when calculating the number of returns.',
    ),
  ),
  'EncodingType?': type(EncodingTypeSchema).and(
    type('unknown').describe(
      '<p> Encoding type used by Amazon S3 to encode object key names in the XML response.</p> <p>If you specify the <code>encoding-type</code> request parameter, Amazon S3 includes this element in the response, and returns encoded key name values in the following response elements:</p> <p> <code>KeyMarker, NextKeyMarker, Prefix, Key</code>, and <code>Delimiter</code>.</p>',
    ),
  ),
}).configure({ ref: 'ListObjectVersionsOutput' })

export type ListObjectVersionsOutput = typeof ListObjectVersionsOutputSchema.infer

export const OptionalObjectAttributesSchema = type("'RestoreStatus'").configure({
  ref: 'OptionalObjectAttributes',
})

export type OptionalObjectAttributes = typeof OptionalObjectAttributesSchema.infer

export const MarkerSchema = type('string').configure({ ref: 'Marker' })

export type Marker = typeof MarkerSchema.infer

export const NextMarkerSchema = type('string').configure({ ref: 'NextMarker' })

export type NextMarker = typeof NextMarkerSchema.infer

export const ObjectStorageClassSchema = type(
  "'STANDARD' | 'REDUCED_REDUNDANCY' | 'GLACIER' | 'STANDARD_IA' | 'ONEZONE_IA' | 'INTELLIGENT_TIERING' | 'DEEP_ARCHIVE' | 'OUTPOSTS' | 'GLACIER_IR' | 'SNOW'",
).configure({ ref: 'ObjectStorageClass' })

export type ObjectStorageClass = typeof ObjectStorageClassSchema.infer

export const ObjectSchema = type({
  'Key?': type(ObjectKeySchema).and(
    type('unknown').describe(
      'The name that you assign to an object. You use the object key to retrieve the object.',
    ),
  ),
  'LastModified?': type(LastModifiedSchema).and(
    type('unknown').describe('Creation date of the object.'),
  ),
  'ETag?': type(ETagSchema).and(
    type('unknown').describe(
      '<p>The entity tag is a hash of the object. The ETag reflects changes only to the contents of an object, not its metadata. The ETag may or may not be an MD5 digest of the object data. Whether or not it is depends on how the object was created and how it is encrypted as described below:</p> <ul> <li> <p>Objects created by the PUT Object, POST Object, or Copy operation, or through the Amazon Web Services Management Console, and are encrypted by SSE-S3 or plaintext, have ETags that are an MD5 digest of their object data.</p> </li> <li> <p>Objects created by the PUT Object, POST Object, or Copy operation, or through the Amazon Web Services Management Console, and are encrypted by SSE-C or SSE-KMS, have ETags that are not an MD5 digest of their object data.</p> </li> <li> <p>If an object is created by either the Multipart Upload or Part Copy operation, the ETag is not an MD5 digest, regardless of the method of encryption. If an object is larger than 16 MB, the Amazon Web Services Management Console will upload or copy that object as a Multipart Upload, and therefore the ETag will not be an MD5 digest.</p> </li> </ul>',
    ),
  ),
  'ChecksumAlgorithm?': type(ChecksumAlgorithmListSchema).and(
    type('unknown').describe('The algorithm that was used to create a checksum of the object.'),
  ),
  'Size?': type(SizeSchema).and(type('unknown').describe('Size in bytes of the object')),
  'StorageClass?': type(ObjectStorageClassSchema).and(
    type('unknown').describe('The class of storage used to store the object.'),
  ),
  'Owner?': type(OwnerSchema).and(type('unknown').describe('The owner of the object')),
  'RestoreStatus?': type(RestoreStatusSchema).and(
    type('unknown').describe(
      'Specifies the restoration status of an object. Objects in certain storage classes must be restored before they can be retrieved. For more information about these storage classes and how to work with archived objects, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/archived-objects.html"> Working with archived objects</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
})
  .describe('An object consists of data and its descriptive metadata.')
  .configure({ ref: 'Object' })

export type Object = typeof ObjectSchema.infer

export const ObjectListSchema = type(ObjectSchema).array().configure({ ref: 'ObjectList' })

export type ObjectList = typeof ObjectListSchema.infer

export const ListObjectsOutputSchema = type({
  'IsTruncated?': type(IsTruncatedSchema).and(
    type('unknown').describe(
      'A flag that indicates whether Amazon S3 returned all of the results that satisfied the search criteria.',
    ),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'Indicates where in the bucket listing begins. Marker is included in the response if it was sent with the request.',
    ),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      '<p>When the response is truncated (the <code>IsTruncated</code> element value in the response is <code>true</code>), you can use the key name in this field as the <code>marker</code> parameter in the subsequent request to get the next set of objects. Amazon S3 lists objects in alphabetical order. </p> <note> <p>This element is returned only if you have the <code>delimiter</code> request parameter specified. If the response does not include the <code>NextMarker</code> element and it is truncated, you can use the value of the last <code>Key</code> element in the response as the <code>marker</code> parameter in the subsequent request to get the next set of object keys.</p> </note>',
    ),
  ),
  'Contents?': type(ObjectListSchema).and(
    type('unknown').describe('Metadata about each object returned.'),
  ),
  'Name?': type(BucketNameSchema).and(type('unknown').describe('The bucket name.')),
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe('Keys that begin with the indicated prefix.'),
  ),
  'Delimiter?': type(DelimiterSchema).and(
    type('unknown').describe(
      'Causes keys that contain the same string between the prefix and the first occurrence of the delimiter to be rolled up into a single result element in the <code>CommonPrefixes</code> collection. These rolled-up keys are not returned elsewhere in the response. Each rolled-up result counts as only one return against the <code>MaxKeys</code> value.',
    ),
  ),
  'MaxKeys?': type(MaxKeysSchema).and(
    type('unknown').describe('The maximum number of keys returned in the response body.'),
  ),
  'CommonPrefixes?': type(CommonPrefixListSchema).and(
    type('unknown').describe(
      '<p>All of the keys (up to 1,000) rolled up in a common prefix count as a single return when calculating the number of returns. </p> <p>A response can contain <code>CommonPrefixes</code> only if you specify a delimiter.</p> <p> <code>CommonPrefixes</code> contains all (if there are any) keys between <code>Prefix</code> and the next occurrence of the string specified by the delimiter.</p> <p> <code>CommonPrefixes</code> lists keys that act like subdirectories in the directory specified by <code>Prefix</code>.</p> <p>For example, if the prefix is <code>notes/</code> and the delimiter is a slash (<code>/</code>), as in <code>notes/summer/july</code>, the common prefix is <code>notes/summer/</code>. All of the keys that roll up into a common prefix count as a single return when calculating the number of returns.</p>',
    ),
  ),
  'EncodingType?': type(EncodingTypeSchema).and(
    type('unknown').describe(
      'Encoding type used by Amazon S3 to encode object keys in the response.',
    ),
  ),
}).configure({ ref: 'ListObjectsOutput' })

export type ListObjectsOutput = typeof ListObjectsOutputSchema.infer

export const KeyCountSchema = type('number.integer').configure({ ref: 'KeyCount' })

export type KeyCount = typeof KeyCountSchema.infer

export const StartAfterSchema = type('string').configure({ ref: 'StartAfter' })

export type StartAfter = typeof StartAfterSchema.infer

export const ListObjectsV2OutputSchema = type({
  'IsTruncated?': type(IsTruncatedSchema).and(
    type('unknown').describe(
      'Set to <code>false</code> if all of the results were returned. Set to <code>true</code> if more keys are available to return. If the number of results exceeds that specified by <code>MaxKeys</code>, all of the results might not be returned.',
    ),
  ),
  'Contents?': type(ObjectListSchema).and(
    type('unknown').describe('Metadata about each object returned.'),
  ),
  'Name?': type(BucketNameSchema).and(
    type('unknown').describe(
      '<p>The bucket name.</p> <p>When using this action with an access point, you must direct requests to the access point hostname. The access point hostname takes the form <i>AccessPointName</i>-<i>AccountId</i>.s3-accesspoint.<i>Region</i>.amazonaws.com. When using this action with an access point through the Amazon Web Services SDKs, you provide the access point ARN in place of the bucket name. For more information about access point ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-access-points.html">Using access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>When you use this action with Amazon S3 on Outposts, you must direct requests to the S3 on Outposts hostname. The S3 on Outposts hostname takes the form <code> <i>AccessPointName</i>-<i>AccountId</i>.<i>outpostID</i>.s3-outposts.<i>Region</i>.amazonaws.com</code>. When you use this action with S3 on Outposts through the Amazon Web Services SDKs, you provide the Outposts access point ARN in place of the bucket name. For more information about S3 on Outposts ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3onOutposts.html">What is S3 on Outposts?</a> in the <i>Amazon S3 User Guide</i>.</p>',
    ),
  ),
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(' Keys that begin with the indicated prefix.'),
  ),
  'Delimiter?': type(DelimiterSchema).and(
    type('unknown').describe(
      'Causes keys that contain the same string between the <code>prefix</code> and the first occurrence of the delimiter to be rolled up into a single result element in the <code>CommonPrefixes</code> collection. These rolled-up keys are not returned elsewhere in the response. Each rolled-up result counts as only one return against the <code>MaxKeys</code> value.',
    ),
  ),
  'MaxKeys?': type(MaxKeysSchema).and(
    type('unknown').describe(
      'Sets the maximum number of keys returned in the response. By default, the action returns up to 1,000 key names. The response might contain fewer keys but will never contain more.',
    ),
  ),
  'CommonPrefixes?': type(CommonPrefixListSchema).and(
    type('unknown').describe(
      '<p>All of the keys (up to 1,000) rolled up into a common prefix count as a single return when calculating the number of returns.</p> <p>A response can contain <code>CommonPrefixes</code> only if you specify a delimiter.</p> <p> <code>CommonPrefixes</code> contains all (if there are any) keys between <code>Prefix</code> and the next occurrence of the string specified by a delimiter.</p> <p> <code>CommonPrefixes</code> lists keys that act like subdirectories in the directory specified by <code>Prefix</code>.</p> <p>For example, if the prefix is <code>notes/</code> and the delimiter is a slash (<code>/</code>) as in <code>notes/summer/july</code>, the common prefix is <code>notes/summer/</code>. All of the keys that roll up into a common prefix count as a single return when calculating the number of returns. </p>',
    ),
  ),
  'EncodingType?': type(EncodingTypeSchema).and(
    type('unknown').describe(
      '<p>Encoding type used by Amazon S3 to encode object key names in the XML response.</p> <p>If you specify the <code>encoding-type</code> request parameter, Amazon S3 includes this element in the response, and returns encoded key name values in the following response elements:</p> <p> <code>Delimiter, Prefix, Key,</code> and <code>StartAfter</code>.</p>',
    ),
  ),
  'KeyCount?': type(KeyCountSchema).and(
    type('unknown').describe(
      ' <code>KeyCount</code> is the number of keys returned with this request. <code>KeyCount</code> will always be less than or equal to the <code>MaxKeys</code> field. For example, if you ask for 50 keys, your result will include 50 keys or fewer.',
    ),
  ),
  'ContinuationToken?': type(TokenSchema).and(
    type('unknown').describe(
      ' If <code>ContinuationToken</code> was sent with the request, it is included in the response.',
    ),
  ),
  'NextContinuationToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' <code>NextContinuationToken</code> is sent when <code>isTruncated</code> is true, which means there are more keys in the bucket that can be listed. The next list requests to Amazon S3 can be continued with this <code>NextContinuationToken</code>. <code>NextContinuationToken</code> is obfuscated and is not a real key',
    ),
  ),
  'StartAfter?': type(StartAfterSchema).and(
    type('unknown').describe(
      'If StartAfter was sent with the request, it is included in the response.',
    ),
  ),
}).configure({ ref: 'ListObjectsV2Output' })

export type ListObjectsV2Output = typeof ListObjectsV2OutputSchema.infer

export const PartSchema = type({
  'PartNumber?': type(PartNumberSchema).and(
    type('unknown').describe(
      'Part number identifying the part. This is a positive integer between 1 and 10,000.',
    ),
  ),
  'LastModified?': type(LastModifiedSchema).and(
    type('unknown').describe('Date and time at which the part was uploaded.'),
  ),
  'ETag?': type(ETagSchema).and(
    type('unknown').describe('Entity tag returned when the part was uploaded.'),
  ),
  'Size?': type(SizeSchema).and(
    type('unknown').describe('Size in bytes of the uploaded part data.'),
  ),
  'ChecksumCRC32?': type(ChecksumCRC32Schema).and(
    type('unknown').describe(
      'This header can be used as a data integrity check to verify that the data received is the same data that was originally sent. This header specifies the base64-encoded, 32-bit CRC32 checksum of the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html">Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumCRC32C?': type(ChecksumCRC32CSchema).and(
    type('unknown').describe(
      'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumSHA1?': type(ChecksumSHA1Schema).and(
    type('unknown').describe(
      'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumSHA256?': type(ChecksumSHA256Schema).and(
    type('unknown').describe(
      'This header can be used as a data integrity check to verify that the data received is the same data that was originally sent. This header specifies the base64-encoded, 256-bit SHA-256 digest of the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html">Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
})
  .describe('Container for elements related to a part.')
  .configure({ ref: 'Part' })

export type Part = typeof PartSchema.infer

export const PartsSchema = type(PartSchema).array().configure({ ref: 'Parts' })

export type Parts = typeof PartsSchema.infer

export const ListPartsOutputSchema = type({
  'Bucket?': type(BucketNameSchema).and(
    type('unknown').describe(
      'The name of the bucket to which the multipart upload was initiated. Does not return the access point ARN or access point alias if used.',
    ),
  ),
  'Key?': type(ObjectKeySchema).and(
    type('unknown').describe('Object key for which the multipart upload was initiated.'),
  ),
  'UploadId?': type(MultipartUploadIdSchema).and(
    type('unknown').describe(
      'Upload ID identifying the multipart upload whose parts are being listed.',
    ),
  ),
  'PartNumberMarker?': type(PartNumberMarkerSchema).and(
    type('unknown').describe(
      'When a list is truncated, this element specifies the last part in the list, as well as the value to use for the part-number-marker request parameter in a subsequent request.',
    ),
  ),
  'NextPartNumberMarker?': type(NextPartNumberMarkerSchema).and(
    type('unknown').describe(
      'When a list is truncated, this element specifies the last part in the list, as well as the value to use for the <code>part-number-marker</code> request parameter in a subsequent request.',
    ),
  ),
  'MaxParts?': type(MaxPartsSchema).and(
    type('unknown').describe('Maximum number of parts that were allowed in the response.'),
  ),
  'IsTruncated?': type(IsTruncatedSchema).and(
    type('unknown').describe(
      ' Indicates whether the returned list of parts is truncated. A true value indicates that the list was truncated. A list can be truncated if the number of parts exceeds the limit returned in the MaxParts element.',
    ),
  ),
  'Parts?': type(PartsSchema).and(
    type('unknown').describe(
      ' Container for elements related to a particular part. A response can contain zero or more <code>Part</code> elements.',
    ),
  ),
  'Initiator?': type(InitiatorSchema).and(
    type('unknown').describe(
      'Container element that identifies who initiated the multipart upload. If the initiator is an Amazon Web Services account, this element provides the same information as the <code>Owner</code> element. If the initiator is an IAM User, this element provides the user ARN and display name.',
    ),
  ),
  'Owner?': type(OwnerSchema).and(
    type('unknown').describe(
      ' Container element that identifies the object owner, after the object is created. If multipart upload is initiated by an IAM user, this element provides the parent account ID and display name.',
    ),
  ),
  'StorageClass?': type(StorageClassSchema).and(
    type('unknown').describe(
      'Class of storage (STANDARD or REDUCED_REDUNDANCY) used to store the uploaded object.',
    ),
  ),
  'ChecksumAlgorithm?': type(ChecksumAlgorithmSchema).and(
    type('unknown').describe('The algorithm that was used to create a checksum of the object.'),
  ),
}).configure({ ref: 'ListPartsOutput' })

export type ListPartsOutput = typeof ListPartsOutputSchema.infer

export const MFADeleteSchema = type("'Enabled' | 'Disabled'").configure({ ref: 'MFADelete' })

export type MFADelete = typeof MFADeleteSchema.infer

export const PutObjectOutputSchema = type({}).configure({ ref: 'PutObjectOutput' })

export type PutObjectOutput = typeof PutObjectOutputSchema.infer

export const PutObjectAclOutputSchema = type({}).configure({ ref: 'PutObjectAclOutput' })

export type PutObjectAclOutput = typeof PutObjectAclOutputSchema.infer

export const PutObjectLegalHoldOutputSchema = type({}).configure({
  ref: 'PutObjectLegalHoldOutput',
})

export type PutObjectLegalHoldOutput = typeof PutObjectLegalHoldOutputSchema.infer

export const PutObjectLockConfigurationOutputSchema = type({}).configure({
  ref: 'PutObjectLockConfigurationOutput',
})

export type PutObjectLockConfigurationOutput = typeof PutObjectLockConfigurationOutputSchema.infer

export const PutObjectRetentionOutputSchema = type({}).configure({
  ref: 'PutObjectRetentionOutput',
})

export type PutObjectRetentionOutput = typeof PutObjectRetentionOutputSchema.infer

export const PutObjectTaggingOutputSchema = type({}).configure({ ref: 'PutObjectTaggingOutput' })

export type PutObjectTaggingOutput = typeof PutObjectTaggingOutputSchema.infer

export const RestoreObjectOutputSchema = type({}).configure({ ref: 'RestoreObjectOutput' })

export type RestoreObjectOutput = typeof RestoreObjectOutputSchema.infer

export const TierSchema = type("'Standard' | 'Bulk' | 'Expedited'").configure({ ref: 'Tier' })

export type Tier = typeof TierSchema.infer

export const GlacierJobParametersSchema = type({
  Tier: type(TierSchema).and(
    type('unknown').describe('Retrieval tier at which the restore will be processed.'),
  ),
})
  .describe('Container for S3 Glacier job parameters.')
  .configure({ ref: 'GlacierJobParameters' })

export type GlacierJobParameters = typeof GlacierJobParametersSchema.infer

export const RestoreRequestTypeSchema = type("'SELECT'").configure({ ref: 'RestoreRequestType' })

export type RestoreRequestType = typeof RestoreRequestTypeSchema.infer

export const DescriptionSchema = type('string').configure({ ref: 'Description' })

export type Description = typeof DescriptionSchema.infer

export const FileHeaderInfoSchema = type("'USE' | 'IGNORE' | 'NONE'").configure({
  ref: 'FileHeaderInfo',
})

export type FileHeaderInfo = typeof FileHeaderInfoSchema.infer

export const CommentsSchema = type('string').configure({ ref: 'Comments' })

export type Comments = typeof CommentsSchema.infer

export const QuoteEscapeCharacterSchema = type('string').configure({ ref: 'QuoteEscapeCharacter' })

export type QuoteEscapeCharacter = typeof QuoteEscapeCharacterSchema.infer

export const RecordDelimiterSchema = type('string').configure({ ref: 'RecordDelimiter' })

export type RecordDelimiter = typeof RecordDelimiterSchema.infer

export const FieldDelimiterSchema = type('string').configure({ ref: 'FieldDelimiter' })

export type FieldDelimiter = typeof FieldDelimiterSchema.infer

export const QuoteCharacterSchema = type('string').configure({ ref: 'QuoteCharacter' })

export type QuoteCharacter = typeof QuoteCharacterSchema.infer

export const AllowQuotedRecordDelimiterSchema = type('boolean').configure({
  ref: 'AllowQuotedRecordDelimiter',
})

export type AllowQuotedRecordDelimiter = typeof AllowQuotedRecordDelimiterSchema.infer

export const CSVInputSchema = type({
  'FileHeaderInfo?': type(FileHeaderInfoSchema).and(
    type('unknown').describe(
      '<p>Describes the first line of input. Valid values are:</p> <ul> <li> <p> <code>NONE</code>: First line is not a header.</p> </li> <li> <p> <code>IGNORE</code>: First line is a header, but you can\'t use the header values to indicate the column in an expression. You can use column position (such as _1, _2, …) to indicate the column (<code>SELECT s._1 FROM OBJECT s</code>).</p> </li> <li> <p> <code>Use</code>: First line is a header, and you can use the header value to identify a column in an expression (<code>SELECT "name" FROM OBJECT</code>). </p> </li> </ul>',
    ),
  ),
  'Comments?': type(CommentsSchema).and(
    type('unknown').describe(
      '<p>A single character used to indicate that a row should be ignored when the character is present at the start of that row. You can specify any character to indicate a comment line. The default character is <code>#</code>.</p> <p>Default: <code>#</code> </p>',
    ),
  ),
  'QuoteEscapeCharacter?': type(QuoteEscapeCharacterSchema).and(
    type('unknown').describe(
      'A single character used for escaping the quotation mark character inside an already escaped value. For example, the value <code>""" a , b """</code> is parsed as <code>" a , b "</code>.',
    ),
  ),
  'RecordDelimiter?': type(RecordDelimiterSchema).and(
    type('unknown').describe(
      'A single character used to separate individual records in the input. Instead of the default value, you can specify an arbitrary delimiter.',
    ),
  ),
  'FieldDelimiter?': type(FieldDelimiterSchema).and(
    type('unknown').describe(
      'A single character used to separate individual fields in a record. You can specify an arbitrary delimiter.',
    ),
  ),
  'QuoteCharacter?': type(QuoteCharacterSchema).and(
    type('unknown').describe(
      '<p>A single character used for escaping when the field delimiter is part of the value. For example, if the value is <code>a, b</code>, Amazon S3 wraps this field value in quotation marks, as follows: <code>" a , b "</code>.</p> <p>Type: String</p> <p>Default: <code>"</code> </p> <p>Ancestors: <code>CSV</code> </p>',
    ),
  ),
  'AllowQuotedRecordDelimiter?': type(AllowQuotedRecordDelimiterSchema).and(
    type('unknown').describe(
      'Specifies that CSV field values may contain quoted record delimiters and such records should be allowed. Default value is FALSE. Setting this value to TRUE may lower performance.',
    ),
  ),
})
  .describe(
    'Describes how an uncompressed comma-separated values (CSV)-formatted input object is formatted.',
  )
  .configure({ ref: 'CSVInput' })

export type CSVInput = typeof CSVInputSchema.infer

export const CompressionTypeSchema = type("'NONE' | 'GZIP' | 'BZIP2'").configure({
  ref: 'CompressionType',
})

export type CompressionType = typeof CompressionTypeSchema.infer

export const JSONTypeSchema = type("'DOCUMENT' | 'LINES'").configure({ ref: 'JSONType' })

export type JSONType = typeof JSONTypeSchema.infer

export const JSONInputSchema = type({
  'Type?': type(JSONTypeSchema).and(
    type('unknown').describe('The type of JSON. Valid values: Document, Lines.'),
  ),
})
  .describe("Specifies JSON as object's input serialization format.")
  .configure({ ref: 'JSONInput' })

export type JSONInput = typeof JSONInputSchema.infer

export const ParquetInputSchema = type({})
  .describe('Container for Parquet.')
  .configure({ ref: 'ParquetInput' })

export type ParquetInput = typeof ParquetInputSchema.infer

export const InputSerializationSchema = type({
  'CSV?': type(CSVInputSchema).and(
    type('unknown').describe('Describes the serialization of a CSV-encoded object.'),
  ),
  'CompressionType?': type(CompressionTypeSchema).and(
    type('unknown').describe(
      "Specifies object's compression format. Valid values: NONE, GZIP, BZIP2. Default Value: NONE.",
    ),
  ),
  'JSON?': type(JSONInputSchema).and(
    type('unknown').describe("Specifies JSON as object's input serialization format."),
  ),
  'Parquet?': type(ParquetInputSchema).and(
    type('unknown').describe("Specifies Parquet as object's input serialization format."),
  ),
})
  .describe('Describes the serialization format of the object.')
  .configure({ ref: 'InputSerialization' })

export type InputSerialization = typeof InputSerializationSchema.infer

export const ExpressionTypeSchema = type("'SQL'").configure({ ref: 'ExpressionType' })

export type ExpressionType = typeof ExpressionTypeSchema.infer

export const ExpressionSchema = type('string').configure({ ref: 'Expression' })

export type Expression = typeof ExpressionSchema.infer

export const QuoteFieldsSchema = type("'ALWAYS' | 'ASNEEDED'").configure({ ref: 'QuoteFields' })

export type QuoteFields = typeof QuoteFieldsSchema.infer

export const CSVOutputSchema = type({
  'QuoteFields?': type(QuoteFieldsSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to use quotation marks around output fields. </p> <ul> <li> <p> <code>ALWAYS</code>: Always use quotation marks for output fields.</p> </li> <li> <p> <code>ASNEEDED</code>: Use quotation marks for output fields when needed.</p> </li> </ul>',
    ),
  ),
  'QuoteEscapeCharacter?': type(QuoteEscapeCharacterSchema).and(
    type('unknown').describe(
      'The single character used for escaping the quote character inside an already escaped value.',
    ),
  ),
  'RecordDelimiter?': type(RecordDelimiterSchema).and(
    type('unknown').describe(
      'A single character used to separate individual records in the output. Instead of the default value, you can specify an arbitrary delimiter.',
    ),
  ),
  'FieldDelimiter?': type(FieldDelimiterSchema).and(
    type('unknown').describe(
      'The value used to separate individual fields in a record. You can specify an arbitrary delimiter.',
    ),
  ),
  'QuoteCharacter?': type(QuoteCharacterSchema).and(
    type('unknown').describe(
      'A single character used for escaping when the field delimiter is part of the value. For example, if the value is <code>a, b</code>, Amazon S3 wraps this field value in quotation marks, as follows: <code>" a , b "</code>.',
    ),
  ),
})
  .describe(
    'Describes how uncompressed comma-separated values (CSV)-formatted results are formatted.',
  )
  .configure({ ref: 'CSVOutput' })

export type CSVOutput = typeof CSVOutputSchema.infer

export const JSONOutputSchema = type({
  'RecordDelimiter?': type(RecordDelimiterSchema).and(
    type('unknown').describe(
      "The value used to separate individual records in the output. If no value is specified, Amazon S3 uses a newline character ('\\n').",
    ),
  ),
})
  .describe("Specifies JSON as request's output serialization format.")
  .configure({ ref: 'JSONOutput' })

export type JSONOutput = typeof JSONOutputSchema.infer

export const OutputSerializationSchema = type({
  'CSV?': type(CSVOutputSchema).and(
    type('unknown').describe('Describes the serialization of CSV-encoded Select results.'),
  ),
  'JSON?': type(JSONOutputSchema).and(
    type('unknown').describe("Specifies JSON as request's output serialization format."),
  ),
})
  .describe('Describes how results of the Select job are serialized.')
  .configure({ ref: 'OutputSerialization' })

export type OutputSerialization = typeof OutputSerializationSchema.infer

export const SelectParametersSchema = type({
  InputSerialization: type(InputSerializationSchema).and(
    type('unknown').describe('Describes the serialization format of the object.'),
  ),
  ExpressionType: type(ExpressionTypeSchema).and(
    type('unknown').describe('The type of the provided expression (for example, SQL).'),
  ),
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('The expression that is used to query the object.'),
  ),
  OutputSerialization: type(OutputSerializationSchema).and(
    type('unknown').describe('Describes how the results of the Select job are serialized.'),
  ),
})
  .describe('Describes the parameters for Select job types.')
  .configure({ ref: 'SelectParameters' })

export type SelectParameters = typeof SelectParametersSchema.infer

export const LocationPrefixSchema = type('string').configure({ ref: 'LocationPrefix' })

export type LocationPrefix = typeof LocationPrefixSchema.infer

export const KMSContextSchema = type('string').configure({ ref: 'KMSContext' })

export type KMSContext = typeof KMSContextSchema.infer

export const EncryptionSchema = type({
  EncryptionType: type(ServerSideEncryptionSchema).and(
    type('unknown').describe(
      'The server-side encryption algorithm used when storing job results in Amazon S3 (for example, AES256, <code>aws:kms</code>).',
    ),
  ),
  'KMSKeyId?': type(SSEKMSKeyIdSchema).and(
    type('unknown').describe(
      'If the encryption type is <code>aws:kms</code>, this optional value specifies the ID of the symmetric encryption customer managed key to use for encryption of job results. Amazon S3 only supports symmetric encryption KMS keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Asymmetric keys in KMS</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.',
    ),
  ),
  'KMSContext?': type(KMSContextSchema).and(
    type('unknown').describe(
      'If the encryption type is <code>aws:kms</code>, this optional value can be used to specify the encryption context for the restore results.',
    ),
  ),
})
  .describe('Contains the type of server-side encryption used.')
  .configure({ ref: 'Encryption' })

export type Encryption = typeof EncryptionSchema.infer

export const ObjectCannedACLSchema = type(
  "'private' | 'public-read' | 'public-read-write' | 'authenticated-read' | 'aws-exec-read' | 'bucket-owner-read' | 'bucket-owner-full-control'",
).configure({ ref: 'ObjectCannedACL' })

export type ObjectCannedACL = typeof ObjectCannedACLSchema.infer

export const TaggingSchema = type({
  TagSet: type(TagSetSchema).and(type('unknown').describe('A collection for a set of tags')),
})
  .describe('Container for <code>TagSet</code> elements.')
  .configure({ ref: 'Tagging' })

export type Tagging = typeof TaggingSchema.infer

export const MetadataKeySchema = type('string').configure({ ref: 'MetadataKey' })

export type MetadataKey = typeof MetadataKeySchema.infer

export const MetadataEntrySchema = type({
  'Name?': type(MetadataKeySchema).and(type('unknown').describe('Name of the object.')),
  'Value?': type(MetadataValueSchema).and(type('unknown').describe('Value of the object.')),
})
  .describe('A metadata key-value pair to store with an object.')
  .configure({ ref: 'MetadataEntry' })

export type MetadataEntry = typeof MetadataEntrySchema.infer

export const UserMetadataSchema = type(type(MetadataEntrySchema).and('unknown'))
  .array()
  .configure({ ref: 'UserMetadata' })

export type UserMetadata = typeof UserMetadataSchema.infer

export const S3LocationSchema = type({
  BucketName: type(BucketNameSchema).and(
    type('unknown').describe('The name of the bucket where the restore results will be placed.'),
  ),
  Prefix: type(LocationPrefixSchema).and(
    type('unknown').describe(
      'The prefix that is prepended to the restore results for this request.',
    ),
  ),
  'Encryption?': EncryptionSchema,
  'CannedACL?': type(ObjectCannedACLSchema).and(
    type('unknown').describe('The canned ACL to apply to the restore results.'),
  ),
  'AccessControlList?': type(GrantsSchema).and(
    type('unknown').describe('A list of grants that control access to the staged results.'),
  ),
  'Tagging?': type(TaggingSchema).and(
    type('unknown').describe('The tag-set that is applied to the restore results.'),
  ),
  'UserMetadata?': type(UserMetadataSchema).and(
    type('unknown').describe('A list of metadata to store with the restore results in S3.'),
  ),
  'StorageClass?': type(StorageClassSchema).and(
    type('unknown').describe('The class of storage used to store the restore results.'),
  ),
})
  .describe('Describes an Amazon S3 location that will receive the results of the restore request.')
  .configure({ ref: 'S3Location' })

export type S3Location = typeof S3LocationSchema.infer

export const OutputLocationSchema = type({
  'S3?': type(S3LocationSchema).and(
    type('unknown').describe(
      'Describes an S3 location that will receive the results of the restore request.',
    ),
  ),
})
  .describe("Describes the location where the restore job's output is stored.")
  .configure({ ref: 'OutputLocation' })

export type OutputLocation = typeof OutputLocationSchema.infer

export const ObjectAlreadyInActiveTierErrorSchema = type('unknown').configure({
  ref: 'ObjectAlreadyInActiveTierError',
})

export type ObjectAlreadyInActiveTierError = typeof ObjectAlreadyInActiveTierErrorSchema.infer

export const RecordsEventSchema = type({
  'Payload?': type(BodySchema).and(
    type('unknown').describe('The byte array of partial, one or more result records.'),
  ),
})
  .describe('The container for the records event.')
  .configure({ ref: 'RecordsEvent' })

export type RecordsEvent = typeof RecordsEventSchema.infer

export const BytesScannedSchema = type('number.integer').configure({ ref: 'BytesScanned' })

export type BytesScanned = typeof BytesScannedSchema.infer

export const BytesProcessedSchema = type('number.integer').configure({ ref: 'BytesProcessed' })

export type BytesProcessed = typeof BytesProcessedSchema.infer

export const BytesReturnedSchema = type('number.integer').configure({ ref: 'BytesReturned' })

export type BytesReturned = typeof BytesReturnedSchema.infer

export const StatsSchema = type({
  'BytesScanned?': type(BytesScannedSchema).and(
    type('unknown').describe('The total number of object bytes scanned.'),
  ),
  'BytesProcessed?': type(BytesProcessedSchema).and(
    type('unknown').describe('The total number of uncompressed object bytes processed.'),
  ),
  'BytesReturned?': type(BytesReturnedSchema).and(
    type('unknown').describe('The total number of bytes of records payload data returned.'),
  ),
})
  .describe('Container for the stats details.')
  .configure({ ref: 'Stats' })

export type Stats = typeof StatsSchema.infer

export const StatsEventSchema = type({
  'Details?': type(StatsSchema).and(type('unknown').describe('The Stats event details.')),
})
  .describe('Container for the Stats Event.')
  .configure({ ref: 'StatsEvent' })

export type StatsEvent = typeof StatsEventSchema.infer

export const ProgressSchema = type({
  'BytesScanned?': type(BytesScannedSchema).and(
    type('unknown').describe('The current number of object bytes scanned.'),
  ),
  'BytesProcessed?': type(BytesProcessedSchema).and(
    type('unknown').describe('The current number of uncompressed object bytes processed.'),
  ),
  'BytesReturned?': type(BytesReturnedSchema).and(
    type('unknown').describe('The current number of bytes of records payload data returned.'),
  ),
})
  .describe('This data type contains information about progress of an operation.')
  .configure({ ref: 'Progress' })

export type Progress = typeof ProgressSchema.infer

export const ProgressEventSchema = type({
  'Details?': type(ProgressSchema).and(type('unknown').describe('The Progress event details.')),
})
  .describe('This data type contains information about the progress event of an operation.')
  .configure({ ref: 'ProgressEvent' })

export type ProgressEvent = typeof ProgressEventSchema.infer

export const ContinuationEventSchema = type({})
  .describe('<p/>')
  .configure({ ref: 'ContinuationEvent' })

export type ContinuationEvent = typeof ContinuationEventSchema.infer

export const EndEventSchema = type({})
  .describe(
    'A message that indicates the request is complete and no more messages will be sent. You should not assume that the request is complete until the client receives an <code>EndEvent</code>.',
  )
  .configure({ ref: 'EndEvent' })

export type EndEvent = typeof EndEventSchema.infer

export const SelectObjectContentEventStreamSchema = type({
  'Records?': type(RecordsEventSchema).and(type('unknown').describe('The Records Event.')),
  'Stats?': type(StatsEventSchema).and(type('unknown').describe('The Stats Event.')),
  'Progress?': type(ProgressEventSchema).and(type('unknown').describe('The Progress Event.')),
  'Cont?': type(ContinuationEventSchema).and(type('unknown').describe('The Continuation Event.')),
  'End?': type(EndEventSchema).and(type('unknown').describe('The End Event.')),
})
  .describe('The container for selecting objects from a content event stream.')
  .configure({ ref: 'SelectObjectContentEventStream' })

export type SelectObjectContentEventStream = typeof SelectObjectContentEventStreamSchema.infer

export const SelectObjectContentOutputSchema = type({
  'Payload?': type(SelectObjectContentEventStreamSchema).and(
    type('unknown').describe('The array of results.'),
  ),
}).configure({ ref: 'SelectObjectContentOutput' })

export type SelectObjectContentOutput = typeof SelectObjectContentOutputSchema.infer

export const EnableRequestProgressSchema = type('boolean').configure({
  ref: 'EnableRequestProgress',
})

export type EnableRequestProgress = typeof EnableRequestProgressSchema.infer

export const StartSchema = type('number.integer').configure({ ref: 'Start' })

export type Start = typeof StartSchema.infer

export const EndSchema = type('number.integer').configure({ ref: 'End' })

export type End = typeof EndSchema.infer

export const UploadPartOutputSchema = type({}).configure({ ref: 'UploadPartOutput' })

export type UploadPartOutput = typeof UploadPartOutputSchema.infer

export const CopyPartResultSchema = type({
  'ETag?': type(ETagSchema).and(type('unknown').describe('Entity tag of the object.')),
  'LastModified?': type(LastModifiedSchema).and(
    type('unknown').describe('Date and time at which the object was uploaded.'),
  ),
  'ChecksumCRC32?': type(ChecksumCRC32Schema).and(
    type('unknown').describe(
      'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumCRC32C?': type(ChecksumCRC32CSchema).and(
    type('unknown').describe(
      'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumSHA1?': type(ChecksumSHA1Schema).and(
    type('unknown').describe(
      'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'ChecksumSHA256?': type(ChecksumSHA256Schema).and(
    type('unknown').describe(
      'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
})
  .describe('Container for all response elements.')
  .configure({ ref: 'CopyPartResult' })

export type CopyPartResult = typeof CopyPartResultSchema.infer

export const UploadPartCopyOutputSchema = type({
  'CopyPartResult?': type(CopyPartResultSchema).and(
    type('unknown').describe('Container for all response elements.'),
  ),
}).configure({ ref: 'UploadPartCopyOutput' })

export type UploadPartCopyOutput = typeof UploadPartCopyOutputSchema.infer

export const AbortDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'AbortDate' })

export type AbortDate = typeof AbortDateSchema.infer

export const RequestChargedSchema = type("'requester'")
  .describe('If present, indicates that the requester was successfully charged for the request.')
  .configure({ ref: 'RequestCharged' })

export type RequestCharged = typeof RequestChargedSchema.infer

export const RequestPayerSchema = type("'requester'")
  .describe(
    'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
  )
  .configure({ ref: 'RequestPayer' })

export type RequestPayer = typeof RequestPayerSchema.infer

export const AbortMultipartUploadRequestSchema = type({}).configure({
  ref: 'AbortMultipartUploadRequest',
})

export type AbortMultipartUploadRequest = typeof AbortMultipartUploadRequestSchema.infer

export const AbortRuleIdSchema = type('string').configure({ ref: 'AbortRuleId' })

export type AbortRuleId = typeof AbortRuleIdSchema.infer

export const AccelerateConfigurationSchema = type({
  'Status?': type(BucketAccelerateStatusSchema).and(
    type('unknown').describe('Specifies the transfer acceleration status of the bucket.'),
  ),
})
  .describe(
    'Configures the transfer acceleration state for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/transfer-acceleration.html">Amazon S3 Transfer Acceleration</a> in the <i>Amazon S3 User Guide</i>.',
  )
  .configure({ ref: 'AccelerateConfiguration' })

export type AccelerateConfiguration = typeof AccelerateConfigurationSchema.infer

export const AcceptRangesSchema = type('string').configure({ ref: 'AcceptRanges' })

export type AcceptRanges = typeof AcceptRangesSchema.infer

export const AccessControlPolicySchema = type({
  'Grants?': type(GrantsSchema).and(type('unknown').describe('A list of grants.')),
  'Owner?': type(OwnerSchema).and(
    type('unknown').describe("Container for the bucket owner's display name and ID."),
  ),
})
  .describe('Contains the elements that set the ACL permissions for an object per grantee.')
  .configure({ ref: 'AccessControlPolicy' })

export type AccessControlPolicy = typeof AccessControlPolicySchema.infer

export const ArchiveStatusSchema = type("'ARCHIVE_ACCESS' | 'DEEP_ARCHIVE_ACCESS'").configure({
  ref: 'ArchiveStatus',
})

export type ArchiveStatus = typeof ArchiveStatusSchema.infer

export const BucketCannedACLSchema = type(
  "'private' | 'public-read' | 'public-read-write' | 'authenticated-read'",
).configure({ ref: 'BucketCannedACL' })

export type BucketCannedACL = typeof BucketCannedACLSchema.infer

export const BucketLifecycleConfigurationSchema = type({
  Rules: type(LifecycleRulesSchema).and(
    type('unknown').describe('A lifecycle rule for individual objects in an Amazon S3 bucket.'),
  ),
})
  .describe(
    'Specifies the lifecycle configuration for objects in an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lifecycle-mgmt.html">Object Lifecycle Management</a> in the <i>Amazon S3 User Guide</i>.',
  )
  .configure({ ref: 'BucketLifecycleConfiguration' })

export type BucketLifecycleConfiguration = typeof BucketLifecycleConfigurationSchema.infer

export const BucketLoggingStatusSchema = type({ 'LoggingEnabled?': LoggingEnabledSchema })
  .describe('Container for logging status information.')
  .configure({ ref: 'BucketLoggingStatus' })

export type BucketLoggingStatus = typeof BucketLoggingStatusSchema.infer

export const BypassGovernanceRetentionSchema = type('boolean').configure({
  ref: 'BypassGovernanceRetention',
})

export type BypassGovernanceRetention = typeof BypassGovernanceRetentionSchema.infer

export const CORSConfigurationSchema = type({
  CORSRules: type(CORSRulesSchema).and(
    type('unknown').describe(
      'A set of origins and methods (cross-origin access that you want to allow). You can add up to 100 rules to the configuration.',
    ),
  ),
})
  .describe(
    'Describes the cross-origin access configuration for objects in an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/cors.html">Enabling Cross-Origin Resource Sharing</a> in the <i>Amazon S3 User Guide</i>.',
  )
  .configure({ ref: 'CORSConfiguration' })

export type CORSConfiguration = typeof CORSConfigurationSchema.infer

export const CacheControlSchema = type('string').configure({ ref: 'CacheControl' })

export type CacheControl = typeof CacheControlSchema.infer

export const ChecksumModeSchema = type("'ENABLED'").configure({ ref: 'ChecksumMode' })

export type ChecksumMode = typeof ChecksumModeSchema.infer

export const ExpirationSchema = type('string').configure({ ref: 'Expiration' })

export type Expiration = typeof ExpirationSchema.infer

export const CompletedMultipartUploadSchema = type({
  'Parts?': type(CompletedPartListSchema).and(
    type('unknown').describe(
      '<p>Array of CompletedPart data types.</p> <p>If you do not supply a valid <code>Part</code> with your request, the service sends back an HTTP 400 response.</p>',
    ),
  ),
})
  .describe('The container for the completed multipart upload details.')
  .configure({ ref: 'CompletedMultipartUpload' })

export type CompletedMultipartUpload = typeof CompletedMultipartUploadSchema.infer

export const SSECustomerAlgorithmSchema = type('string').configure({ ref: 'SSECustomerAlgorithm' })

export type SSECustomerAlgorithm = typeof SSECustomerAlgorithmSchema.infer

export const SSECustomerKeySchema = type('string').configure({ ref: 'SSECustomerKey' })

export type SSECustomerKey = typeof SSECustomerKeySchema.infer

export const SSECustomerKeyMD5Schema = type('string').configure({ ref: 'SSECustomerKeyMD5' })

export type SSECustomerKeyMD5 = typeof SSECustomerKeyMD5Schema.infer

export const CompleteMultipartUploadRequestSchema = type({
  'MultipartUpload?': type(CompletedMultipartUploadSchema).and(
    type('unknown').describe('The container for the multipart upload request information.'),
  ),
}).configure({ ref: 'CompleteMultipartUploadRequest' })

export type CompleteMultipartUploadRequest = typeof CompleteMultipartUploadRequestSchema.infer

export const ConfirmRemoveSelfBucketAccessSchema = type('boolean').configure({
  ref: 'ConfirmRemoveSelfBucketAccess',
})

export type ConfirmRemoveSelfBucketAccess = typeof ConfirmRemoveSelfBucketAccessSchema.infer

export const ContentDispositionSchema = type('string').configure({ ref: 'ContentDisposition' })

export type ContentDisposition = typeof ContentDispositionSchema.infer

export const ContentEncodingSchema = type('string').configure({ ref: 'ContentEncoding' })

export type ContentEncoding = typeof ContentEncodingSchema.infer

export const ContentLanguageSchema = type('string').configure({ ref: 'ContentLanguage' })

export type ContentLanguage = typeof ContentLanguageSchema.infer

export const ContentLengthSchema = type('number.integer').configure({ ref: 'ContentLength' })

export type ContentLength = typeof ContentLengthSchema.infer

export const ContentMD5Schema = type('string').configure({ ref: 'ContentMD5' })

export type ContentMD5 = typeof ContentMD5Schema.infer

export const ContentRangeSchema = type('string').configure({ ref: 'ContentRange' })

export type ContentRange = typeof ContentRangeSchema.infer

export const ContentTypeSchema = type('string').configure({ ref: 'ContentType' })

export type ContentType = typeof ContentTypeSchema.infer

export const CopySourceVersionIdSchema = type('string').configure({ ref: 'CopySourceVersionId' })

export type CopySourceVersionId = typeof CopySourceVersionIdSchema.infer

export const SSEKMSEncryptionContextSchema = type('string').configure({
  ref: 'SSEKMSEncryptionContext',
})

export type SSEKMSEncryptionContext = typeof SSEKMSEncryptionContextSchema.infer

export const CopySourceSchema = type('string')
  .and(/\/.+\/.+/)
  .configure({ ref: 'CopySource' })

export type CopySource = typeof CopySourceSchema.infer

export const CopySourceIfMatchSchema = type('string').configure({ ref: 'CopySourceIfMatch' })

export type CopySourceIfMatch = typeof CopySourceIfMatchSchema.infer

export const CopySourceIfModifiedSinceSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'CopySourceIfModifiedSince' })

export type CopySourceIfModifiedSince = typeof CopySourceIfModifiedSinceSchema.infer

export const CopySourceIfNoneMatchSchema = type('string').configure({
  ref: 'CopySourceIfNoneMatch',
})

export type CopySourceIfNoneMatch = typeof CopySourceIfNoneMatchSchema.infer

export const CopySourceIfUnmodifiedSinceSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'CopySourceIfUnmodifiedSince' })

export type CopySourceIfUnmodifiedSince = typeof CopySourceIfUnmodifiedSinceSchema.infer

export const ExpiresSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Expires' })

export type Expires = typeof ExpiresSchema.infer

export const GrantFullControlSchema = type('string').configure({ ref: 'GrantFullControl' })

export type GrantFullControl = typeof GrantFullControlSchema.infer

export const GrantReadSchema = type('string').configure({ ref: 'GrantRead' })

export type GrantRead = typeof GrantReadSchema.infer

export const GrantReadACPSchema = type('string').configure({ ref: 'GrantReadACP' })

export type GrantReadACP = typeof GrantReadACPSchema.infer

export const GrantWriteACPSchema = type('string').configure({ ref: 'GrantWriteACP' })

export type GrantWriteACP = typeof GrantWriteACPSchema.infer

export const MetadataDirectiveSchema = type("'COPY' | 'REPLACE'").configure({
  ref: 'MetadataDirective',
})

export type MetadataDirective = typeof MetadataDirectiveSchema.infer

export const TaggingDirectiveSchema = type("'COPY' | 'REPLACE'").configure({
  ref: 'TaggingDirective',
})

export type TaggingDirective = typeof TaggingDirectiveSchema.infer

export const WebsiteRedirectLocationSchema = type('string').configure({
  ref: 'WebsiteRedirectLocation',
})

export type WebsiteRedirectLocation = typeof WebsiteRedirectLocationSchema.infer

export const CopySourceSSECustomerAlgorithmSchema = type('string').configure({
  ref: 'CopySourceSSECustomerAlgorithm',
})

export type CopySourceSSECustomerAlgorithm = typeof CopySourceSSECustomerAlgorithmSchema.infer

export const CopySourceSSECustomerKeySchema = type('string').configure({
  ref: 'CopySourceSSECustomerKey',
})

export type CopySourceSSECustomerKey = typeof CopySourceSSECustomerKeySchema.infer

export const CopySourceSSECustomerKeyMD5Schema = type('string').configure({
  ref: 'CopySourceSSECustomerKeyMD5',
})

export type CopySourceSSECustomerKeyMD5 = typeof CopySourceSSECustomerKeyMD5Schema.infer

export const TaggingHeaderSchema = type('string').configure({ ref: 'TaggingHeader' })

export type TaggingHeader = typeof TaggingHeaderSchema.infer

export const ObjectLockModeSchema = type("'GOVERNANCE' | 'COMPLIANCE'").configure({
  ref: 'ObjectLockMode',
})

export type ObjectLockMode = typeof ObjectLockModeSchema.infer

export const ObjectLockRetainUntilDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'ObjectLockRetainUntilDate' })

export type ObjectLockRetainUntilDate = typeof ObjectLockRetainUntilDateSchema.infer

export const CopyObjectRequestSchema = type({
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('A map of metadata to store with the object in S3.'),
  ),
}).configure({ ref: 'CopyObjectRequest' })

export type CopyObjectRequest = typeof CopyObjectRequestSchema.infer

export const CopySourceRangeSchema = type('string').configure({ ref: 'CopySourceRange' })

export type CopySourceRange = typeof CopySourceRangeSchema.infer

export const CreateBucketConfigurationSchema = type({
  'LocationConstraint?': type(BucketLocationConstraintSchema).and(
    type('unknown').describe(
      "Specifies the Region where the bucket will be created. If you don't specify a Region, the bucket is created in the US East (N. Virginia) Region (us-east-1).",
    ),
  ),
})
  .describe('The configuration information for the bucket.')
  .configure({ ref: 'CreateBucketConfiguration' })

export type CreateBucketConfiguration = typeof CreateBucketConfigurationSchema.infer

export const GrantWriteSchema = type('string').configure({ ref: 'GrantWrite' })

export type GrantWrite = typeof GrantWriteSchema.infer

export const ObjectLockEnabledForBucketSchema = type('boolean').configure({
  ref: 'ObjectLockEnabledForBucket',
})

export type ObjectLockEnabledForBucket = typeof ObjectLockEnabledForBucketSchema.infer

export const CreateBucketRequestSchema = type({
  'CreateBucketConfiguration?': type(CreateBucketConfigurationSchema).and(
    type('unknown').describe('The configuration information for the bucket.'),
  ),
}).configure({ ref: 'CreateBucketRequest' })

export type CreateBucketRequest = typeof CreateBucketRequestSchema.infer

export const CreateMultipartUploadRequestSchema = type({
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('A map of metadata to store with the object in S3.'),
  ),
}).configure({ ref: 'CreateMultipartUploadRequest' })

export type CreateMultipartUploadRequest = typeof CreateMultipartUploadRequestSchema.infer

export const DeleteSchema = type({
  Objects: type(ObjectIdentifierListSchema).and(type('unknown').describe('The object to delete.')),
  'Quiet?': type(QuietSchema).and(
    type('unknown').describe(
      'Element to enable quiet mode for the request. When you add this element, you must set its value to true.',
    ),
  ),
})
  .describe('Container for the objects to delete.')
  .configure({ ref: 'Delete' })

export type Delete = typeof DeleteSchema.infer

export const DeleteBucketAnalyticsConfigurationRequestSchema = type({}).configure({
  ref: 'DeleteBucketAnalyticsConfigurationRequest',
})

export type DeleteBucketAnalyticsConfigurationRequest =
  typeof DeleteBucketAnalyticsConfigurationRequestSchema.infer

export const DeleteBucketCorsRequestSchema = type({}).configure({ ref: 'DeleteBucketCorsRequest' })

export type DeleteBucketCorsRequest = typeof DeleteBucketCorsRequestSchema.infer

export const DeleteBucketEncryptionRequestSchema = type({}).configure({
  ref: 'DeleteBucketEncryptionRequest',
})

export type DeleteBucketEncryptionRequest = typeof DeleteBucketEncryptionRequestSchema.infer

export const DeleteBucketIntelligentTieringConfigurationRequestSchema = type({}).configure({
  ref: 'DeleteBucketIntelligentTieringConfigurationRequest',
})

export type DeleteBucketIntelligentTieringConfigurationRequest =
  typeof DeleteBucketIntelligentTieringConfigurationRequestSchema.infer

export const DeleteBucketInventoryConfigurationRequestSchema = type({}).configure({
  ref: 'DeleteBucketInventoryConfigurationRequest',
})

export type DeleteBucketInventoryConfigurationRequest =
  typeof DeleteBucketInventoryConfigurationRequestSchema.infer

export const DeleteBucketLifecycleRequestSchema = type({}).configure({
  ref: 'DeleteBucketLifecycleRequest',
})

export type DeleteBucketLifecycleRequest = typeof DeleteBucketLifecycleRequestSchema.infer

export const DeleteBucketMetricsConfigurationRequestSchema = type({}).configure({
  ref: 'DeleteBucketMetricsConfigurationRequest',
})

export type DeleteBucketMetricsConfigurationRequest =
  typeof DeleteBucketMetricsConfigurationRequestSchema.infer

export const DeleteBucketOwnershipControlsRequestSchema = type({}).configure({
  ref: 'DeleteBucketOwnershipControlsRequest',
})

export type DeleteBucketOwnershipControlsRequest =
  typeof DeleteBucketOwnershipControlsRequestSchema.infer

export const DeleteBucketPolicyRequestSchema = type({}).configure({
  ref: 'DeleteBucketPolicyRequest',
})

export type DeleteBucketPolicyRequest = typeof DeleteBucketPolicyRequestSchema.infer

export const DeleteBucketReplicationRequestSchema = type({}).configure({
  ref: 'DeleteBucketReplicationRequest',
})

export type DeleteBucketReplicationRequest = typeof DeleteBucketReplicationRequestSchema.infer

export const DeleteBucketRequestSchema = type({}).configure({ ref: 'DeleteBucketRequest' })

export type DeleteBucketRequest = typeof DeleteBucketRequestSchema.infer

export const DeleteBucketTaggingRequestSchema = type({}).configure({
  ref: 'DeleteBucketTaggingRequest',
})

export type DeleteBucketTaggingRequest = typeof DeleteBucketTaggingRequestSchema.infer

export const DeleteBucketWebsiteRequestSchema = type({}).configure({
  ref: 'DeleteBucketWebsiteRequest',
})

export type DeleteBucketWebsiteRequest = typeof DeleteBucketWebsiteRequestSchema.infer

export const MFASchema = type('string').configure({ ref: 'MFA' })

export type MFA = typeof MFASchema.infer

export const DeleteObjectRequestSchema = type({}).configure({ ref: 'DeleteObjectRequest' })

export type DeleteObjectRequest = typeof DeleteObjectRequestSchema.infer

export const DeleteObjectTaggingRequestSchema = type({}).configure({
  ref: 'DeleteObjectTaggingRequest',
})

export type DeleteObjectTaggingRequest = typeof DeleteObjectTaggingRequestSchema.infer

export const DeleteObjectsRequestSchema = type({
  Delete: type(DeleteSchema).and(type('unknown').describe('Container for the request.')),
}).configure({ ref: 'DeleteObjectsRequest' })

export type DeleteObjectsRequest = typeof DeleteObjectsRequestSchema.infer

export const DeletePublicAccessBlockRequestSchema = type({}).configure({
  ref: 'DeletePublicAccessBlockRequest',
})

export type DeletePublicAccessBlockRequest = typeof DeletePublicAccessBlockRequestSchema.infer

export const ErrorCodeSchema = type('string').configure({ ref: 'ErrorCode' })

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorMessageSchema = type('string').configure({ ref: 'ErrorMessage' })

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const FetchOwnerSchema = type('boolean').configure({ ref: 'FetchOwner' })

export type FetchOwner = typeof FetchOwnerSchema.infer

export const GetBucketAccelerateConfigurationRequestSchema = type({}).configure({
  ref: 'GetBucketAccelerateConfigurationRequest',
})

export type GetBucketAccelerateConfigurationRequest =
  typeof GetBucketAccelerateConfigurationRequestSchema.infer

export const GetBucketAclRequestSchema = type({}).configure({ ref: 'GetBucketAclRequest' })

export type GetBucketAclRequest = typeof GetBucketAclRequestSchema.infer

export const GetBucketAnalyticsConfigurationRequestSchema = type({}).configure({
  ref: 'GetBucketAnalyticsConfigurationRequest',
})

export type GetBucketAnalyticsConfigurationRequest =
  typeof GetBucketAnalyticsConfigurationRequestSchema.infer

export const GetBucketCorsRequestSchema = type({}).configure({ ref: 'GetBucketCorsRequest' })

export type GetBucketCorsRequest = typeof GetBucketCorsRequestSchema.infer

export const GetBucketEncryptionRequestSchema = type({}).configure({
  ref: 'GetBucketEncryptionRequest',
})

export type GetBucketEncryptionRequest = typeof GetBucketEncryptionRequestSchema.infer

export const GetBucketIntelligentTieringConfigurationRequestSchema = type({}).configure({
  ref: 'GetBucketIntelligentTieringConfigurationRequest',
})

export type GetBucketIntelligentTieringConfigurationRequest =
  typeof GetBucketIntelligentTieringConfigurationRequestSchema.infer

export const GetBucketInventoryConfigurationRequestSchema = type({}).configure({
  ref: 'GetBucketInventoryConfigurationRequest',
})

export type GetBucketInventoryConfigurationRequest =
  typeof GetBucketInventoryConfigurationRequestSchema.infer

export const GetBucketLifecycleConfigurationRequestSchema = type({}).configure({
  ref: 'GetBucketLifecycleConfigurationRequest',
})

export type GetBucketLifecycleConfigurationRequest =
  typeof GetBucketLifecycleConfigurationRequestSchema.infer

export const GetBucketLifecycleRequestSchema = type({}).configure({
  ref: 'GetBucketLifecycleRequest',
})

export type GetBucketLifecycleRequest = typeof GetBucketLifecycleRequestSchema.infer

export const GetBucketLocationRequestSchema = type({}).configure({
  ref: 'GetBucketLocationRequest',
})

export type GetBucketLocationRequest = typeof GetBucketLocationRequestSchema.infer

export const GetBucketLoggingRequestSchema = type({}).configure({ ref: 'GetBucketLoggingRequest' })

export type GetBucketLoggingRequest = typeof GetBucketLoggingRequestSchema.infer

export const GetBucketMetricsConfigurationRequestSchema = type({}).configure({
  ref: 'GetBucketMetricsConfigurationRequest',
})

export type GetBucketMetricsConfigurationRequest =
  typeof GetBucketMetricsConfigurationRequestSchema.infer

export const GetBucketNotificationConfigurationRequestSchema = type({}).configure({
  ref: 'GetBucketNotificationConfigurationRequest',
})

export type GetBucketNotificationConfigurationRequest =
  typeof GetBucketNotificationConfigurationRequestSchema.infer

export const GetBucketOwnershipControlsRequestSchema = type({}).configure({
  ref: 'GetBucketOwnershipControlsRequest',
})

export type GetBucketOwnershipControlsRequest = typeof GetBucketOwnershipControlsRequestSchema.infer

export const GetBucketPolicyRequestSchema = type({}).configure({ ref: 'GetBucketPolicyRequest' })

export type GetBucketPolicyRequest = typeof GetBucketPolicyRequestSchema.infer

export const GetBucketPolicyStatusRequestSchema = type({}).configure({
  ref: 'GetBucketPolicyStatusRequest',
})

export type GetBucketPolicyStatusRequest = typeof GetBucketPolicyStatusRequestSchema.infer

export const GetBucketReplicationRequestSchema = type({}).configure({
  ref: 'GetBucketReplicationRequest',
})

export type GetBucketReplicationRequest = typeof GetBucketReplicationRequestSchema.infer

export const GetBucketRequestPaymentRequestSchema = type({}).configure({
  ref: 'GetBucketRequestPaymentRequest',
})

export type GetBucketRequestPaymentRequest = typeof GetBucketRequestPaymentRequestSchema.infer

export const GetBucketTaggingRequestSchema = type({}).configure({ ref: 'GetBucketTaggingRequest' })

export type GetBucketTaggingRequest = typeof GetBucketTaggingRequestSchema.infer

export const GetBucketVersioningRequestSchema = type({}).configure({
  ref: 'GetBucketVersioningRequest',
})

export type GetBucketVersioningRequest = typeof GetBucketVersioningRequestSchema.infer

export const GetBucketWebsiteRequestSchema = type({}).configure({ ref: 'GetBucketWebsiteRequest' })

export type GetBucketWebsiteRequest = typeof GetBucketWebsiteRequestSchema.infer

export const GetObjectAclRequestSchema = type({}).configure({ ref: 'GetObjectAclRequest' })

export type GetObjectAclRequest = typeof GetObjectAclRequestSchema.infer

export const ObjectAttributesListSchema = type(ObjectAttributesSchema)
  .array()
  .configure({ ref: 'ObjectAttributesList' })

export type ObjectAttributesList = typeof ObjectAttributesListSchema.infer

export const GetObjectAttributesRequestSchema = type({}).configure({
  ref: 'GetObjectAttributesRequest',
})

export type GetObjectAttributesRequest = typeof GetObjectAttributesRequestSchema.infer

export const GetObjectLegalHoldRequestSchema = type({}).configure({
  ref: 'GetObjectLegalHoldRequest',
})

export type GetObjectLegalHoldRequest = typeof GetObjectLegalHoldRequestSchema.infer

export const GetObjectLockConfigurationRequestSchema = type({}).configure({
  ref: 'GetObjectLockConfigurationRequest',
})

export type GetObjectLockConfigurationRequest = typeof GetObjectLockConfigurationRequestSchema.infer

export const RestoreSchema = type('string').configure({ ref: 'Restore' })

export type Restore = typeof RestoreSchema.infer

export const MissingMetaSchema = type('number.integer').configure({ ref: 'MissingMeta' })

export type MissingMeta = typeof MissingMetaSchema.infer

export const ReplicationStatusSchema = type(
  "'COMPLETE' | 'PENDING' | 'FAILED' | 'REPLICA'",
).configure({ ref: 'ReplicationStatus' })

export type ReplicationStatus = typeof ReplicationStatusSchema.infer

export const TagCountSchema = type('number.integer').configure({ ref: 'TagCount' })

export type TagCount = typeof TagCountSchema.infer

export const IfMatchSchema = type('string').configure({ ref: 'IfMatch' })

export type IfMatch = typeof IfMatchSchema.infer

export const IfModifiedSinceSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'IfModifiedSince' })

export type IfModifiedSince = typeof IfModifiedSinceSchema.infer

export const IfNoneMatchSchema = type('string').configure({ ref: 'IfNoneMatch' })

export type IfNoneMatch = typeof IfNoneMatchSchema.infer

export const IfUnmodifiedSinceSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'IfUnmodifiedSince' })

export type IfUnmodifiedSince = typeof IfUnmodifiedSinceSchema.infer

export const RangeSchema = type('string').configure({ ref: 'Range' })

export type Range = typeof RangeSchema.infer

export const ResponseCacheControlSchema = type('string').configure({ ref: 'ResponseCacheControl' })

export type ResponseCacheControl = typeof ResponseCacheControlSchema.infer

export const ResponseContentDispositionSchema = type('string').configure({
  ref: 'ResponseContentDisposition',
})

export type ResponseContentDisposition = typeof ResponseContentDispositionSchema.infer

export const ResponseContentEncodingSchema = type('string').configure({
  ref: 'ResponseContentEncoding',
})

export type ResponseContentEncoding = typeof ResponseContentEncodingSchema.infer

export const ResponseContentLanguageSchema = type('string').configure({
  ref: 'ResponseContentLanguage',
})

export type ResponseContentLanguage = typeof ResponseContentLanguageSchema.infer

export const ResponseContentTypeSchema = type('string').configure({ ref: 'ResponseContentType' })

export type ResponseContentType = typeof ResponseContentTypeSchema.infer

export const ResponseExpiresSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'ResponseExpires' })

export type ResponseExpires = typeof ResponseExpiresSchema.infer

export const GetObjectRequestSchema = type({}).configure({ ref: 'GetObjectRequest' })

export type GetObjectRequest = typeof GetObjectRequestSchema.infer

export const GetObjectResponseStatusCodeSchema = type('number.integer').configure({
  ref: 'GetObjectResponseStatusCode',
})

export type GetObjectResponseStatusCode = typeof GetObjectResponseStatusCodeSchema.infer

export const GetObjectRetentionRequestSchema = type({}).configure({
  ref: 'GetObjectRetentionRequest',
})

export type GetObjectRetentionRequest = typeof GetObjectRetentionRequestSchema.infer

export const GetObjectTaggingRequestSchema = type({}).configure({ ref: 'GetObjectTaggingRequest' })

export type GetObjectTaggingRequest = typeof GetObjectTaggingRequestSchema.infer

export const GetObjectTorrentRequestSchema = type({}).configure({ ref: 'GetObjectTorrentRequest' })

export type GetObjectTorrentRequest = typeof GetObjectTorrentRequestSchema.infer

export const GetPublicAccessBlockRequestSchema = type({}).configure({
  ref: 'GetPublicAccessBlockRequest',
})

export type GetPublicAccessBlockRequest = typeof GetPublicAccessBlockRequestSchema.infer

export const HeadBucketRequestSchema = type({}).configure({ ref: 'HeadBucketRequest' })

export type HeadBucketRequest = typeof HeadBucketRequestSchema.infer

export const HeadObjectRequestSchema = type({}).configure({ ref: 'HeadObjectRequest' })

export type HeadObjectRequest = typeof HeadObjectRequestSchema.infer

export const LifecycleConfigurationSchema = type({
  Rules: type(RulesSchema).and(
    type('unknown').describe('Specifies lifecycle configuration rules for an Amazon S3 bucket. '),
  ),
})
  .describe(
    '<p>Container for lifecycle rules. You can add as many as 1000 rules.</p> <p>For more information see, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Managing your storage lifecycle</a> in the <i>Amazon S3 User Guide</i>.</p>',
  )
  .configure({ ref: 'LifecycleConfiguration' })

export type LifecycleConfiguration = typeof LifecycleConfigurationSchema.infer

export const ListBucketAnalyticsConfigurationsRequestSchema = type({}).configure({
  ref: 'ListBucketAnalyticsConfigurationsRequest',
})

export type ListBucketAnalyticsConfigurationsRequest =
  typeof ListBucketAnalyticsConfigurationsRequestSchema.infer

export const ListBucketIntelligentTieringConfigurationsRequestSchema = type({}).configure({
  ref: 'ListBucketIntelligentTieringConfigurationsRequest',
})

export type ListBucketIntelligentTieringConfigurationsRequest =
  typeof ListBucketIntelligentTieringConfigurationsRequestSchema.infer

export const ListBucketInventoryConfigurationsRequestSchema = type({}).configure({
  ref: 'ListBucketInventoryConfigurationsRequest',
})

export type ListBucketInventoryConfigurationsRequest =
  typeof ListBucketInventoryConfigurationsRequestSchema.infer

export const ListBucketMetricsConfigurationsRequestSchema = type({}).configure({
  ref: 'ListBucketMetricsConfigurationsRequest',
})

export type ListBucketMetricsConfigurationsRequest =
  typeof ListBucketMetricsConfigurationsRequestSchema.infer

export const ListMultipartUploadsRequestSchema = type({}).configure({
  ref: 'ListMultipartUploadsRequest',
})

export type ListMultipartUploadsRequest = typeof ListMultipartUploadsRequestSchema.infer

export const OptionalObjectAttributesListSchema = type(OptionalObjectAttributesSchema)
  .array()
  .configure({ ref: 'OptionalObjectAttributesList' })

export type OptionalObjectAttributesList = typeof OptionalObjectAttributesListSchema.infer

export const ListObjectVersionsRequestSchema = type({}).configure({
  ref: 'ListObjectVersionsRequest',
})

export type ListObjectVersionsRequest = typeof ListObjectVersionsRequestSchema.infer

export const ListObjectsRequestSchema = type({}).configure({ ref: 'ListObjectsRequest' })

export type ListObjectsRequest = typeof ListObjectsRequestSchema.infer

export const ListObjectsV2RequestSchema = type({}).configure({ ref: 'ListObjectsV2Request' })

export type ListObjectsV2Request = typeof ListObjectsV2RequestSchema.infer

export const ListPartsRequestSchema = type({}).configure({ ref: 'ListPartsRequest' })

export type ListPartsRequest = typeof ListPartsRequestSchema.infer

export const ObjectLockTokenSchema = type('string').configure({ ref: 'ObjectLockToken' })

export type ObjectLockToken = typeof ObjectLockTokenSchema.infer

export const PutBucketAccelerateConfigurationRequestSchema = type({
  AccelerateConfiguration: type(AccelerateConfigurationSchema).and(
    type('unknown').describe('Container for setting the transfer acceleration state.'),
  ),
}).configure({ ref: 'PutBucketAccelerateConfigurationRequest' })

export type PutBucketAccelerateConfigurationRequest =
  typeof PutBucketAccelerateConfigurationRequestSchema.infer

export const PutBucketAclRequestSchema = type({
  'AccessControlPolicy?': type(AccessControlPolicySchema).and(
    type('unknown').describe(
      'Contains the elements that set the ACL permissions for an object per grantee.',
    ),
  ),
}).configure({ ref: 'PutBucketAclRequest' })

export type PutBucketAclRequest = typeof PutBucketAclRequestSchema.infer

export const PutBucketAnalyticsConfigurationRequestSchema = type({
  AnalyticsConfiguration: type(AnalyticsConfigurationSchema).and(
    type('unknown').describe('The configuration and any analyses for the analytics filter.'),
  ),
}).configure({ ref: 'PutBucketAnalyticsConfigurationRequest' })

export type PutBucketAnalyticsConfigurationRequest =
  typeof PutBucketAnalyticsConfigurationRequestSchema.infer

export const PutBucketCorsRequestSchema = type({
  CORSConfiguration: type(CORSConfigurationSchema).and(
    type('unknown').describe(
      'Describes the cross-origin access configuration for objects in an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/cors.html">Enabling Cross-Origin Resource Sharing</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
}).configure({ ref: 'PutBucketCorsRequest' })

export type PutBucketCorsRequest = typeof PutBucketCorsRequestSchema.infer

export const PutBucketEncryptionRequestSchema = type({
  ServerSideEncryptionConfiguration: ServerSideEncryptionConfigurationSchema,
}).configure({ ref: 'PutBucketEncryptionRequest' })

export type PutBucketEncryptionRequest = typeof PutBucketEncryptionRequestSchema.infer

export const PutBucketIntelligentTieringConfigurationRequestSchema = type({
  IntelligentTieringConfiguration: type(IntelligentTieringConfigurationSchema).and(
    type('unknown').describe('Container for S3 Intelligent-Tiering configuration.'),
  ),
}).configure({ ref: 'PutBucketIntelligentTieringConfigurationRequest' })

export type PutBucketIntelligentTieringConfigurationRequest =
  typeof PutBucketIntelligentTieringConfigurationRequestSchema.infer

export const PutBucketInventoryConfigurationRequestSchema = type({
  InventoryConfiguration: type(InventoryConfigurationSchema).and(
    type('unknown').describe('Specifies the inventory configuration.'),
  ),
}).configure({ ref: 'PutBucketInventoryConfigurationRequest' })

export type PutBucketInventoryConfigurationRequest =
  typeof PutBucketInventoryConfigurationRequestSchema.infer

export const PutBucketLifecycleConfigurationRequestSchema = type({
  'LifecycleConfiguration?': type(BucketLifecycleConfigurationSchema).and(
    type('unknown').describe('Container for lifecycle rules. You can add as many as 1,000 rules.'),
  ),
}).configure({ ref: 'PutBucketLifecycleConfigurationRequest' })

export type PutBucketLifecycleConfigurationRequest =
  typeof PutBucketLifecycleConfigurationRequestSchema.infer

export const PutBucketLifecycleRequestSchema = type({
  'LifecycleConfiguration?': type(LifecycleConfigurationSchema).and(
    type('unknown').describe('<p/>'),
  ),
}).configure({ ref: 'PutBucketLifecycleRequest' })

export type PutBucketLifecycleRequest = typeof PutBucketLifecycleRequestSchema.infer

export const PutBucketLoggingRequestSchema = type({
  BucketLoggingStatus: type(BucketLoggingStatusSchema).and(
    type('unknown').describe('Container for logging status information.'),
  ),
}).configure({ ref: 'PutBucketLoggingRequest' })

export type PutBucketLoggingRequest = typeof PutBucketLoggingRequestSchema.infer

export const PutBucketMetricsConfigurationRequestSchema = type({
  MetricsConfiguration: type(MetricsConfigurationSchema).and(
    type('unknown').describe('Specifies the metrics configuration.'),
  ),
}).configure({ ref: 'PutBucketMetricsConfigurationRequest' })

export type PutBucketMetricsConfigurationRequest =
  typeof PutBucketMetricsConfigurationRequestSchema.infer

export const SkipValidationSchema = type('boolean').configure({ ref: 'SkipValidation' })

export type SkipValidation = typeof SkipValidationSchema.infer

export const PutBucketNotificationConfigurationRequestSchema = type({
  NotificationConfiguration: NotificationConfigurationSchema,
}).configure({ ref: 'PutBucketNotificationConfigurationRequest' })

export type PutBucketNotificationConfigurationRequest =
  typeof PutBucketNotificationConfigurationRequestSchema.infer

export const PutBucketNotificationRequestSchema = type({
  NotificationConfiguration: type(NotificationConfigurationDeprecatedSchema).and(
    type('unknown').describe('The container for the configuration.'),
  ),
}).configure({ ref: 'PutBucketNotificationRequest' })

export type PutBucketNotificationRequest = typeof PutBucketNotificationRequestSchema.infer

export const PutBucketOwnershipControlsRequestSchema = type({
  OwnershipControls: type(OwnershipControlsSchema).and(
    type('unknown').describe(
      'The <code>OwnershipControls</code> (BucketOwnerEnforced, BucketOwnerPreferred, or ObjectWriter) that you want to apply to this Amazon S3 bucket.',
    ),
  ),
}).configure({ ref: 'PutBucketOwnershipControlsRequest' })

export type PutBucketOwnershipControlsRequest = typeof PutBucketOwnershipControlsRequestSchema.infer

export const PutBucketPolicyRequestSchema = type({
  Policy: type(PolicySchema).and(type('unknown').describe('The bucket policy as a JSON document.')),
}).configure({ ref: 'PutBucketPolicyRequest' })

export type PutBucketPolicyRequest = typeof PutBucketPolicyRequestSchema.infer

export const PutBucketReplicationRequestSchema = type({
  ReplicationConfiguration: ReplicationConfigurationSchema,
}).configure({ ref: 'PutBucketReplicationRequest' })

export type PutBucketReplicationRequest = typeof PutBucketReplicationRequestSchema.infer

export const RequestPaymentConfigurationSchema = type({
  Payer: type(PayerSchema).and(
    type('unknown').describe('Specifies who pays for the download and request fees.'),
  ),
})
  .describe('Container for Payer.')
  .configure({ ref: 'RequestPaymentConfiguration' })

export type RequestPaymentConfiguration = typeof RequestPaymentConfigurationSchema.infer

export const PutBucketRequestPaymentRequestSchema = type({
  RequestPaymentConfiguration: type(RequestPaymentConfigurationSchema).and(
    type('unknown').describe('Container for Payer.'),
  ),
}).configure({ ref: 'PutBucketRequestPaymentRequest' })

export type PutBucketRequestPaymentRequest = typeof PutBucketRequestPaymentRequestSchema.infer

export const PutBucketTaggingRequestSchema = type({
  Tagging: type(TaggingSchema).and(
    type('unknown').describe(
      'Container for the <code>TagSet</code> and <code>Tag</code> elements.',
    ),
  ),
}).configure({ ref: 'PutBucketTaggingRequest' })

export type PutBucketTaggingRequest = typeof PutBucketTaggingRequestSchema.infer

export const VersioningConfigurationSchema = type({
  'MFADelete?': type(MFADeleteSchema).and(
    type('unknown').describe(
      'Specifies whether MFA delete is enabled in the bucket versioning configuration. This element is only returned if the bucket has been configured with MFA delete. If the bucket has never been so configured, this element is not returned.',
    ),
  ),
  'Status?': type(BucketVersioningStatusSchema).and(
    type('unknown').describe('The versioning state of the bucket.'),
  ),
})
  .describe(
    'Describes the versioning state of an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTVersioningStatus.html">PUT Bucket versioning</a> in the <i>Amazon S3 API Reference</i>.',
  )
  .configure({ ref: 'VersioningConfiguration' })

export type VersioningConfiguration = typeof VersioningConfigurationSchema.infer

export const PutBucketVersioningRequestSchema = type({
  VersioningConfiguration: type(VersioningConfigurationSchema).and(
    type('unknown').describe('Container for setting the versioning state.'),
  ),
}).configure({ ref: 'PutBucketVersioningRequest' })

export type PutBucketVersioningRequest = typeof PutBucketVersioningRequestSchema.infer

export const WebsiteConfigurationSchema = type({
  'ErrorDocument?': type(ErrorDocumentSchema).and(
    type('unknown').describe('The name of the error document for the website.'),
  ),
  'IndexDocument?': type(IndexDocumentSchema).and(
    type('unknown').describe('The name of the index document for the website.'),
  ),
  'RedirectAllRequestsTo?': type(RedirectAllRequestsToSchema).and(
    type('unknown').describe(
      "<p>The redirect behavior for every request to this bucket's website endpoint.</p> <important> <p>If you specify this property, you can't specify any other property.</p> </important>",
    ),
  ),
  'RoutingRules?': type(RoutingRulesSchema).and(
    type('unknown').describe(
      'Rules that define when a redirect is applied and the redirect behavior.',
    ),
  ),
})
  .describe('Specifies website configuration parameters for an Amazon S3 bucket.')
  .configure({ ref: 'WebsiteConfiguration' })

export type WebsiteConfiguration = typeof WebsiteConfigurationSchema.infer

export const PutBucketWebsiteRequestSchema = type({
  WebsiteConfiguration: type(WebsiteConfigurationSchema).and(
    type('unknown').describe('Container for the request.'),
  ),
}).configure({ ref: 'PutBucketWebsiteRequest' })

export type PutBucketWebsiteRequest = typeof PutBucketWebsiteRequestSchema.infer

export const PutObjectAclRequestSchema = type({
  'AccessControlPolicy?': type(AccessControlPolicySchema).and(
    type('unknown').describe(
      'Contains the elements that set the ACL permissions for an object per grantee.',
    ),
  ),
}).configure({ ref: 'PutObjectAclRequest' })

export type PutObjectAclRequest = typeof PutObjectAclRequestSchema.infer

export const PutObjectLegalHoldRequestSchema = type({
  'LegalHold?': type(ObjectLockLegalHoldSchema).and(
    type('unknown').describe(
      'Container element for the legal hold configuration you want to apply to the specified object.',
    ),
  ),
}).configure({ ref: 'PutObjectLegalHoldRequest' })

export type PutObjectLegalHoldRequest = typeof PutObjectLegalHoldRequestSchema.infer

export const PutObjectLockConfigurationRequestSchema = type({
  'ObjectLockConfiguration?': type(ObjectLockConfigurationSchema).and(
    type('unknown').describe(
      'The Object Lock configuration that you want to apply to the specified bucket.',
    ),
  ),
}).configure({ ref: 'PutObjectLockConfigurationRequest' })

export type PutObjectLockConfigurationRequest = typeof PutObjectLockConfigurationRequestSchema.infer

export const PutObjectRequestSchema = type({
  'Body?': type(BodySchema).and(type('unknown').describe('Object data.')),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('A map of metadata to store with the object in S3.'),
  ),
}).configure({ ref: 'PutObjectRequest' })

export type PutObjectRequest = typeof PutObjectRequestSchema.infer

export const PutObjectRetentionRequestSchema = type({
  'Retention?': type(ObjectLockRetentionSchema).and(
    type('unknown').describe('The container element for the Object Retention configuration.'),
  ),
}).configure({ ref: 'PutObjectRetentionRequest' })

export type PutObjectRetentionRequest = typeof PutObjectRetentionRequestSchema.infer

export const PutObjectTaggingRequestSchema = type({
  Tagging: type(TaggingSchema).and(
    type('unknown').describe('Container for the <code>TagSet</code> and <code>Tag</code> elements'),
  ),
}).configure({ ref: 'PutObjectTaggingRequest' })

export type PutObjectTaggingRequest = typeof PutObjectTaggingRequestSchema.infer

export const PutPublicAccessBlockRequestSchema = type({
  PublicAccessBlockConfiguration: type(PublicAccessBlockConfigurationSchema).and(
    type('unknown').describe(
      'The <code>PublicAccessBlock</code> configuration that you want to apply to this Amazon S3 bucket. You can enable the configuration options in any combination. For more information about when Amazon S3 considers a bucket or object public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
}).configure({ ref: 'PutPublicAccessBlockRequest' })

export type PutPublicAccessBlockRequest = typeof PutPublicAccessBlockRequestSchema.infer

export const RequestProgressSchema = type({
  'Enabled?': type(EnableRequestProgressSchema).and(
    type('unknown').describe(
      'Specifies whether periodic QueryProgress frames should be sent. Valid values: TRUE, FALSE. Default value: FALSE.',
    ),
  ),
})
  .describe(
    'Container for specifying if periodic <code>QueryProgress</code> messages should be sent.',
  )
  .configure({ ref: 'RequestProgress' })

export type RequestProgress = typeof RequestProgressSchema.infer

export const RequestRouteSchema = type('string').configure({ ref: 'RequestRoute' })

export type RequestRoute = typeof RequestRouteSchema.infer

export const RequestTokenSchema = type('string').configure({ ref: 'RequestToken' })

export type RequestToken = typeof RequestTokenSchema.infer

export const RestoreOutputPathSchema = type('string').configure({ ref: 'RestoreOutputPath' })

export type RestoreOutputPath = typeof RestoreOutputPathSchema.infer

export const RestoreRequestSchema = type({
  'Days?': type(DaysSchema).and(
    type('unknown').describe(
      '<p>Lifetime of the active copy in days. Do not use with restores that specify <code>OutputLocation</code>.</p> <p>The Days element is required for regular restores, and must not be provided for select requests.</p>',
    ),
  ),
  'GlacierJobParameters?': type(GlacierJobParametersSchema).and(
    type('unknown').describe(
      'S3 Glacier related parameters pertaining to this job. Do not use with restores that specify <code>OutputLocation</code>.',
    ),
  ),
  'Type?': type(RestoreRequestTypeSchema).and(type('unknown').describe('Type of restore request.')),
  'Tier?': type(TierSchema).and(
    type('unknown').describe('Retrieval tier at which the restore will be processed.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The optional description for the job.'),
  ),
  'SelectParameters?': type(SelectParametersSchema).and(
    type('unknown').describe('Describes the parameters for Select job types.'),
  ),
  'OutputLocation?': type(OutputLocationSchema).and(
    type('unknown').describe("Describes the location where the restore job's output is stored."),
  ),
})
  .describe('Container for restore job parameters.')
  .configure({ ref: 'RestoreRequest' })

export type RestoreRequest = typeof RestoreRequestSchema.infer

export const RestoreObjectRequestSchema = type({
  'RestoreRequest?': RestoreRequestSchema,
}).configure({ ref: 'RestoreObjectRequest' })

export type RestoreObjectRequest = typeof RestoreObjectRequestSchema.infer

export const ScanRangeSchema = type({
  'Start?': type(StartSchema).and(
    type('unknown').describe(
      'Specifies the start of the byte range. This parameter is optional. Valid values: non-negative integers. The default value is 0. If only <code>start</code> is supplied, it means scan from that point to the end of the file. For example, <code>&lt;scanrange&gt;&lt;start&gt;50&lt;/start&gt;&lt;/scanrange&gt;</code> means scan from byte 50 until the end of the file.',
    ),
  ),
  'End?': type(EndSchema).and(
    type('unknown').describe(
      'Specifies the end of the byte range. This parameter is optional. Valid values: non-negative integers. The default value is one less than the size of the object being queried. If only the End parameter is supplied, it is interpreted to mean scan the last N bytes of the file. For example, <code>&lt;scanrange&gt;&lt;end&gt;50&lt;/end&gt;&lt;/scanrange&gt;</code> means scan the last 50 bytes.',
    ),
  ),
})
  .describe(
    'Specifies the byte range of the object to get the records from. A record is processed when its first byte is contained by the range. This parameter is optional, but when specified, it must not be empty. See RFC 2616, Section 14.35.1 about how to specify the start and end of the range.',
  )
  .configure({ ref: 'ScanRange' })

export type ScanRange = typeof ScanRangeSchema.infer

export const SelectObjectContentRequestSchema = type({
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('The expression that is used to query the object.'),
  ),
  ExpressionType: type(ExpressionTypeSchema).and(
    type('unknown').describe('The type of the provided expression (for example, SQL).'),
  ),
  'RequestProgress?': type(RequestProgressSchema).and(
    type('unknown').describe(
      'Specifies if periodic request progress information should be enabled.',
    ),
  ),
  InputSerialization: type(InputSerializationSchema).and(
    type('unknown').describe(
      'Describes the format of the data in the object that is being queried.',
    ),
  ),
  OutputSerialization: type(OutputSerializationSchema).and(
    type('unknown').describe(
      'Describes the format of the data that you want Amazon S3 to return in response.',
    ),
  ),
  'ScanRange?': type(ScanRangeSchema).and(
    type('unknown').describe(
      '<p>Specifies the byte range of the object to get the records from. A record is processed when its first byte is contained by the range. This parameter is optional, but when specified, it must not be empty. See RFC 2616, Section 14.35.1 about how to specify the start and end of the range.</p> <p> <code>ScanRange</code>may be used in the following ways:</p> <ul> <li> <p> <code>&lt;scanrange&gt;&lt;start&gt;50&lt;/start&gt;&lt;end&gt;100&lt;/end&gt;&lt;/scanrange&gt;</code> - process only the records starting between the bytes 50 and 100 (inclusive, counting from zero)</p> </li> <li> <p> <code>&lt;scanrange&gt;&lt;start&gt;50&lt;/start&gt;&lt;/scanrange&gt;</code> - process only the records starting after the byte 50</p> </li> <li> <p> <code>&lt;scanrange&gt;&lt;end&gt;50&lt;/end&gt;&lt;/scanrange&gt;</code> - process only the records within the last 50 bytes of the file.</p> </li> </ul>',
    ),
  ),
})
  .describe(
    'Request to filter the contents of an Amazon S3 object based on a simple Structured Query Language (SQL) statement. In the request, along with the SQL expression, you must specify a data serialization format (JSON or CSV) of the object. Amazon S3 uses this to parse object data into records. It returns only records that match the specified SQL expression. You must also specify the data serialization format for the response. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectSELECTContent.html">S3Select API Documentation</a>.',
  )
  .configure({ ref: 'SelectObjectContentRequest' })

export type SelectObjectContentRequest = typeof SelectObjectContentRequestSchema.infer

export const UploadPartCopyRequestSchema = type({}).configure({ ref: 'UploadPartCopyRequest' })

export type UploadPartCopyRequest = typeof UploadPartCopyRequestSchema.infer

export const UploadPartRequestSchema = type({
  'Body?': type(BodySchema).and(type('unknown').describe('Object data.')),
}).configure({ ref: 'UploadPartRequest' })

export type UploadPartRequest = typeof UploadPartRequestSchema.infer

export const WriteGetObjectResponseRequestSchema = type({
  'Body?': type(BodySchema).and(type('unknown').describe('The object data.')),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('A map of metadata to store with the object in S3.'),
  ),
}).configure({ ref: 'WriteGetObjectResponseRequest' })

export type WriteGetObjectResponseRequest = typeof WriteGetObjectResponseRequestSchema.infer

export const XAmzSecurityTokenParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon S3 signature',
  'x-amazon-apigateway-authtype': 'awsS3',
}
