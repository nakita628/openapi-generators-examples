import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AbortMultipartUploadOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ examples: [{}] }),
)

export type AbortMultipartUploadOutput = v.InferOutput<typeof AbortMultipartUploadOutputSchema>

export const NoSuchUploadSchema = v.any()

export type NoSuchUpload = v.InferOutput<typeof NoSuchUploadSchema>

export const LocationSchema = v.string()

export type Location = v.InferOutput<typeof LocationSchema>

export const BucketNameSchema = v.string()

export type BucketName = v.InferOutput<typeof BucketNameSchema>

export const ObjectKeySchema = v.pipe(v.string(), v.minCodePoints(1))

export type ObjectKey = v.InferOutput<typeof ObjectKeySchema>

export const ETagSchema = v.string()

export type ETag = v.InferOutput<typeof ETagSchema>

export const ChecksumCRC32Schema = v.string()

export type ChecksumCRC32 = v.InferOutput<typeof ChecksumCRC32Schema>

export const ChecksumCRC32CSchema = v.string()

export type ChecksumCRC32C = v.InferOutput<typeof ChecksumCRC32CSchema>

export const ChecksumSHA1Schema = v.string()

export type ChecksumSHA1 = v.InferOutput<typeof ChecksumSHA1Schema>

export const ChecksumSHA256Schema = v.string()

export type ChecksumSHA256 = v.InferOutput<typeof ChecksumSHA256Schema>

export const CompleteMultipartUploadOutputSchema = v.pipe(
  v.partial(
    v.object({
      Location: v.intersect([
        LocationSchema,
        v.pipe(v.any(), v.description('The URI that identifies the newly created object.')),
      ]),
      Bucket: v.intersect([
        BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the bucket that contains the newly created object. Does not return the access point ARN or access point alias if used.</p> <p>When using this action with an access point, you must direct requests to the access point hostname. The access point hostname takes the form <i>AccessPointName</i>-<i>AccountId</i>.s3-accesspoint.<i>Region</i>.amazonaws.com. When using this action with an access point through the Amazon Web Services SDKs, you provide the access point ARN in place of the bucket name. For more information about access point ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-access-points.html">Using access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>When you use this action with Amazon S3 on Outposts, you must direct requests to the S3 on Outposts hostname. The S3 on Outposts hostname takes the form <code> <i>AccessPointName</i>-<i>AccountId</i>.<i>outpostID</i>.s3-outposts.<i>Region</i>.amazonaws.com</code>. When you use this action with S3 on Outposts through the Amazon Web Services SDKs, you provide the Outposts access point ARN in place of the bucket name. For more information about S3 on Outposts ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3onOutposts.html">What is S3 on Outposts?</a> in the <i>Amazon S3 User Guide</i>.</p>',
          ),
        ),
      ]),
      Key: v.intersect([
        ObjectKeySchema,
        v.pipe(v.any(), v.description('The object key of the newly created object.')),
      ]),
      ETag: v.intersect([
        ETagSchema,
        v.pipe(
          v.any(),
          v.description(
            'Entity tag that identifies the newly created object\'s data. Objects with different object data will have different entity tags. The entity tag is an opaque string. The entity tag may or may not be an MD5 digest of the object data. If the entity tag is not an MD5 digest of the object data, it will contain one or more nonhexadecimal characters and/or will consist of less than 32 or more than 32 hexadecimal digits. For more information about how the entity tag is calculated, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html">Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumCRC32: v.intersect([
        ChecksumCRC32Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumCRC32C: v.intersect([
        ChecksumCRC32CSchema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumSHA1: v.intersect([
        ChecksumSHA1Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumSHA256: v.intersect([
        ChecksumSHA256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        Bucket: 'acexamplebucket',
        ETag: '"4d9031c7644d8081c2829f4ea23c55f7-2"',
        Key: 'bigobject',
        Location: 'https://examplebucket.s3.<Region>.amazonaws.com/bigobject',
      },
    ],
  }),
)

export type CompleteMultipartUploadOutput = v.InferOutput<
  typeof CompleteMultipartUploadOutputSchema
>

export const PartNumberSchema = v.pipe(v.number(), v.integer())

export type PartNumber = v.InferOutput<typeof PartNumberSchema>

export const CompletedPartSchema = v.pipe(
  v.partial(
    v.object({
      ETag: v.intersect([
        ETagSchema,
        v.pipe(v.any(), v.description('Entity tag returned when the part was uploaded.')),
      ]),
      ChecksumCRC32: v.intersect([
        ChecksumCRC32Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumCRC32C: v.intersect([
        ChecksumCRC32CSchema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumSHA1: v.intersect([
        ChecksumSHA1Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumSHA256: v.intersect([
        ChecksumSHA256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      PartNumber: v.intersect([
        PartNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'Part number that identifies the part. This is a positive integer between 1 and 10,000.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Details of the parts that were uploaded.'),
)

export type CompletedPart = v.InferOutput<typeof CompletedPartSchema>

export const CompletedPartListSchema = v.array(CompletedPartSchema)

export type CompletedPartList = v.InferOutput<typeof CompletedPartListSchema>

export const LastModifiedSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastModified = v.InferOutput<typeof LastModifiedSchema>

export const CopyObjectResultSchema = v.pipe(
  v.partial(
    v.object({
      ETag: v.intersect([
        ETagSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns the ETag of the new object. The ETag reflects only changes to the contents of an object, not its metadata.',
          ),
        ),
      ]),
      LastModified: v.intersect([
        LastModifiedSchema,
        v.pipe(v.any(), v.description('Creation date of the object.')),
      ]),
      ChecksumCRC32: v.intersect([
        ChecksumCRC32Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumCRC32C: v.intersect([
        ChecksumCRC32CSchema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumSHA1: v.intersect([
        ChecksumSHA1Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumSHA256: v.intersect([
        ChecksumSHA256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Container for all response elements.'),
)

export type CopyObjectResult = v.InferOutput<typeof CopyObjectResultSchema>

export const CopyObjectOutputSchema = v.pipe(
  v.partial(
    v.object({
      CopyObjectResult: v.intersect([
        CopyObjectResultSchema,
        v.pipe(v.any(), v.description('Container for all response elements.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        CopyObjectResult: {
          ETag: '"6805f2cfc46c0f04559748bb039d69ae"',
          LastModified: '2016-12-15T17:38:53.000Z',
        },
      },
    ],
  }),
)

export type CopyObjectOutput = v.InferOutput<typeof CopyObjectOutputSchema>

export const MetadataValueSchema = v.string()

export type MetadataValue = v.InferOutput<typeof MetadataValueSchema>

export const ObjectNotInActiveTierErrorSchema = v.any()

export type ObjectNotInActiveTierError = v.InferOutput<typeof ObjectNotInActiveTierErrorSchema>

export const CreateBucketOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ examples: [{ Location: '/examplebucket' }] }),
)

export type CreateBucketOutput = v.InferOutput<typeof CreateBucketOutputSchema>

export const BucketLocationConstraintSchema = v.picklist([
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

export type BucketLocationConstraint = v.InferOutput<typeof BucketLocationConstraintSchema>

export const BucketAlreadyExistsSchema = v.any()

export type BucketAlreadyExists = v.InferOutput<typeof BucketAlreadyExistsSchema>

export const BucketAlreadyOwnedByYouSchema = v.any()

export type BucketAlreadyOwnedByYou = v.InferOutput<typeof BucketAlreadyOwnedByYouSchema>

export const MultipartUploadIdSchema = v.string()

export type MultipartUploadId = v.InferOutput<typeof MultipartUploadIdSchema>

export const CreateMultipartUploadOutputSchema = v.pipe(
  v.partial(
    v.object({
      Bucket: v.intersect([
        BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the bucket to which the multipart upload was initiated. Does not return the access point ARN or access point alias if used.</p> <p>When using this action with an access point, you must direct requests to the access point hostname. The access point hostname takes the form <i>AccessPointName</i>-<i>AccountId</i>.s3-accesspoint.<i>Region</i>.amazonaws.com. When using this action with an access point through the Amazon Web Services SDKs, you provide the access point ARN in place of the bucket name. For more information about access point ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-access-points.html">Using access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>When you use this action with Amazon S3 on Outposts, you must direct requests to the S3 on Outposts hostname. The S3 on Outposts hostname takes the form <code> <i>AccessPointName</i>-<i>AccountId</i>.<i>outpostID</i>.s3-outposts.<i>Region</i>.amazonaws.com</code>. When you use this action with S3 on Outposts through the Amazon Web Services SDKs, you provide the Outposts access point ARN in place of the bucket name. For more information about S3 on Outposts ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3onOutposts.html">What is S3 on Outposts?</a> in the <i>Amazon S3 User Guide</i>.</p>',
          ),
        ),
      ]),
      Key: v.intersect([
        ObjectKeySchema,
        v.pipe(v.any(), v.description('Object key for which the multipart upload was initiated.')),
      ]),
      UploadId: v.intersect([
        MultipartUploadIdSchema,
        v.pipe(v.any(), v.description('ID for the initiated multipart upload.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        Bucket: 'examplebucket',
        Key: 'largeobject',
        UploadId:
          'ibZBv_75gd9r8lH_gqXatLdxMVpAlj6ZQjEs.OwyF3953YdwbcQnMA2BLGn8Lx12fQNICtMw5KyteFeHw.Sjng--',
      },
    ],
  }),
)

export type CreateMultipartUploadOutput = v.InferOutput<typeof CreateMultipartUploadOutputSchema>

export const DeleteObjectOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ examples: [{}] }),
)

export type DeleteObjectOutput = v.InferOutput<typeof DeleteObjectOutputSchema>

export const DeleteObjectTaggingOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ examples: [{ VersionId: 'ydlaNkwWm0SfKJR.T1b1fIdPRbldTYRI' }] }),
)

export type DeleteObjectTaggingOutput = v.InferOutput<typeof DeleteObjectTaggingOutputSchema>

export const ObjectVersionIdSchema = v.string()

export type ObjectVersionId = v.InferOutput<typeof ObjectVersionIdSchema>

export const DeleteMarkerSchema = v.boolean()

export type DeleteMarker = v.InferOutput<typeof DeleteMarkerSchema>

export const DeleteMarkerVersionIdSchema = v.string()

export type DeleteMarkerVersionId = v.InferOutput<typeof DeleteMarkerVersionIdSchema>

export const DeletedObjectSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        ObjectKeySchema,
        v.pipe(v.any(), v.description('The name of the deleted object.')),
      ]),
      VersionId: v.intersect([
        ObjectVersionIdSchema,
        v.pipe(v.any(), v.description('The version ID of the deleted object.')),
      ]),
      DeleteMarker: v.intersect([
        DeleteMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the versioned object that was permanently deleted was (true) or was not (false) a delete marker. In a simple DELETE, this header indicates whether (true) or not (false) a delete marker was created.',
          ),
        ),
      ]),
      DeleteMarkerVersionId: v.intersect([
        DeleteMarkerVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version ID of the delete marker created as a result of the DELETE operation. If you delete a specific object version, the value returned by this header is the version ID of the object version deleted.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the deleted object.'),
)

export type DeletedObject = v.InferOutput<typeof DeletedObjectSchema>

export const DeletedObjectsSchema = v.array(DeletedObjectSchema)

export type DeletedObjects = v.InferOutput<typeof DeletedObjectsSchema>

export const CodeSchema = v.string()

export type Code = v.InferOutput<typeof CodeSchema>

export const MessageSchema = v.string()

export type Message = v.InferOutput<typeof MessageSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([ObjectKeySchema, v.pipe(v.any(), v.description('The error key.'))]),
      VersionId: v.intersect([
        ObjectVersionIdSchema,
        v.pipe(v.any(), v.description('The version ID of the error.')),
      ]),
      Code: v.intersect([
        CodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The error code is a string that uniquely identifies an error condition. It is meant to be read and understood by programs that detect and handle errors by type. The following is a list of Amazon S3 error codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/ErrorResponses.html">Error responses</a>.</p> <ul> <li> <ul> <li> <p> <i>Code:</i> AccessDenied </p> </li> <li> <p> <i>Description:</i> Access Denied</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> AccountProblem</p> </li> <li> <p> <i>Description:</i> There is a problem with your Amazon Web Services account that prevents the action from completing successfully. Contact Amazon Web Services Support for further assistance.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> AllAccessDisabled</p> </li> <li> <p> <i>Description:</i> All access to this Amazon S3 resource has been disabled. Contact Amazon Web Services Support for further assistance.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> AmbiguousGrantByEmailAddress</p> </li> <li> <p> <i>Description:</i> The email address you provided is associated with more than one account.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> AuthorizationHeaderMalformed</p> </li> <li> <p> <i>Description:</i> The authorization header you provided is invalid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>HTTP Status Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> BadDigest</p> </li> <li> <p> <i>Description:</i> The Content-MD5 you specified did not match what we received.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> BucketAlreadyExists</p> </li> <li> <p> <i>Description:</i> The requested bucket name is not available. The bucket namespace is shared by all users of the system. Please select a different name and try again.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> BucketAlreadyOwnedByYou</p> </li> <li> <p> <i>Description:</i> The bucket you tried to create already exists, and you own it. Amazon S3 returns this error in all Amazon Web Services Regions except in the North Virginia Region. For legacy compatibility, if you re-create an existing bucket that you already own in the North Virginia Region, Amazon S3 returns 200 OK and resets the bucket access control lists (ACLs).</p> </li> <li> <p> <i>Code:</i> 409 Conflict (in all Regions except the North Virginia Region) </p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> BucketNotEmpty</p> </li> <li> <p> <i>Description:</i> The bucket you tried to delete is not empty.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> CredentialsNotSupported</p> </li> <li> <p> <i>Description:</i> This request does not support credentials.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> CrossLocationLoggingProhibited</p> </li> <li> <p> <i>Description:</i> Cross-location logging not allowed. Buckets in one geographic location cannot log information to a bucket in another location.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> EntityTooSmall</p> </li> <li> <p> <i>Description:</i> Your proposed upload is smaller than the minimum allowed object size.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> EntityTooLarge</p> </li> <li> <p> <i>Description:</i> Your proposed upload exceeds the maximum allowed object size.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> ExpiredToken</p> </li> <li> <p> <i>Description:</i> The provided token has expired.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> IllegalVersioningConfigurationException </p> </li> <li> <p> <i>Description:</i> Indicates that the versioning configuration specified in the request is invalid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> IncompleteBody</p> </li> <li> <p> <i>Description:</i> You did not provide the number of bytes specified by the Content-Length HTTP header</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> IncorrectNumberOfFilesInPostRequest</p> </li> <li> <p> <i>Description:</i> POST requires exactly one file upload per request.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InlineDataTooLarge</p> </li> <li> <p> <i>Description:</i> Inline data exceeds the maximum allowed size.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InternalError</p> </li> <li> <p> <i>Description:</i> We encountered an internal error. Please try again.</p> </li> <li> <p> <i>HTTP Status Code:</i> 500 Internal Server Error</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Server</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidAccessKeyId</p> </li> <li> <p> <i>Description:</i> The Amazon Web Services access key ID you provided does not exist in our records.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidAddressingHeader</p> </li> <li> <p> <i>Description:</i> You must specify the Anonymous role.</p> </li> <li> <p> <i>HTTP Status Code:</i> N/A</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidArgument</p> </li> <li> <p> <i>Description:</i> Invalid Argument</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidBucketName</p> </li> <li> <p> <i>Description:</i> The specified bucket is not valid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidBucketState</p> </li> <li> <p> <i>Description:</i> The request is not valid with the current state of the bucket.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidDigest</p> </li> <li> <p> <i>Description:</i> The Content-MD5 you specified is not valid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidEncryptionAlgorithmError</p> </li> <li> <p> <i>Description:</i> The encryption request you specified is not valid. The valid value is AES256.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidLocationConstraint</p> </li> <li> <p> <i>Description:</i> The specified location constraint is not valid. For more information about Regions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingBucket.html#access-bucket-intro">How to Select a Region for Your Buckets</a>. </p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidObjectState</p> </li> <li> <p> <i>Description:</i> The action is not valid for the current state of the object.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidPart</p> </li> <li> <p> <i>Description:</i> One or more of the specified parts could not be found. The part might not have been uploaded, or the specified entity tag might not have matched the part\'s entity tag.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidPartOrder</p> </li> <li> <p> <i>Description:</i> The list of parts was not in ascending order. Parts list must be specified in order by part number.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidPayer</p> </li> <li> <p> <i>Description:</i> All access to this object has been disabled. Please contact Amazon Web Services Support for further assistance.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidPolicyDocument</p> </li> <li> <p> <i>Description:</i> The content of the form does not meet the conditions specified in the policy document.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRange</p> </li> <li> <p> <i>Description:</i> The requested range cannot be satisfied.</p> </li> <li> <p> <i>HTTP Status Code:</i> 416 Requested Range Not Satisfiable</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Please use <code>AWS4-HMAC-SHA256</code>.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> SOAP requests must be made over an HTTPS connection.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Acceleration is not supported for buckets with non-DNS compliant names.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Acceleration is not supported for buckets with periods (.) in their names.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Accelerate endpoint only supports virtual style requests.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Accelerate is not configured on this bucket.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Accelerate is disabled on this bucket.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Acceleration is not supported on this bucket. Contact Amazon Web Services Support for more information.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidRequest</p> </li> <li> <p> <i>Description:</i> Amazon S3 Transfer Acceleration cannot be enabled on this bucket. Contact Amazon Web Services Support for more information.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>Code:</i> N/A</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidSecurity</p> </li> <li> <p> <i>Description:</i> The provided security credentials are not valid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidSOAPRequest</p> </li> <li> <p> <i>Description:</i> The SOAP request body is invalid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidStorageClass</p> </li> <li> <p> <i>Description:</i> The storage class you specified is not valid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidTargetBucketForLogging</p> </li> <li> <p> <i>Description:</i> The target bucket for logging does not exist, is not owned by you, or does not have the appropriate grants for the log-delivery group. </p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidToken</p> </li> <li> <p> <i>Description:</i> The provided token is malformed or otherwise invalid.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> InvalidURI</p> </li> <li> <p> <i>Description:</i> Couldn\'t parse the specified URI.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> KeyTooLongError</p> </li> <li> <p> <i>Description:</i> Your key is too long.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MalformedACLError</p> </li> <li> <p> <i>Description:</i> The XML you provided was not well-formed or did not validate against our published schema.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MalformedPOSTRequest </p> </li> <li> <p> <i>Description:</i> The body of your POST request is not well-formed multipart/form-data.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MalformedXML</p> </li> <li> <p> <i>Description:</i> This happens when the user sends malformed XML (XML that doesn\'t conform to the published XSD) for the configuration. The error message is, "The XML you provided was not well-formed or did not validate against our published schema." </p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MaxMessageLengthExceeded</p> </li> <li> <p> <i>Description:</i> Your request was too big.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MaxPostPreDataLengthExceededError</p> </li> <li> <p> <i>Description:</i> Your POST request fields preceding the upload file were too large.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MetadataTooLarge</p> </li> <li> <p> <i>Description:</i> Your metadata headers exceed the maximum allowed metadata size.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MethodNotAllowed</p> </li> <li> <p> <i>Description:</i> The specified method is not allowed against this resource.</p> </li> <li> <p> <i>HTTP Status Code:</i> 405 Method Not Allowed</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingAttachment</p> </li> <li> <p> <i>Description:</i> A SOAP attachment was expected, but none were found.</p> </li> <li> <p> <i>HTTP Status Code:</i> N/A</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingContentLength</p> </li> <li> <p> <i>Description:</i> You must provide the Content-Length HTTP header.</p> </li> <li> <p> <i>HTTP Status Code:</i> 411 Length Required</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingRequestBodyError</p> </li> <li> <p> <i>Description:</i> This happens when the user sends an empty XML document as a request. The error message is, "Request body is empty." </p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingSecurityElement</p> </li> <li> <p> <i>Description:</i> The SOAP 1.1 request is missing a security element.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> MissingSecurityHeader</p> </li> <li> <p> <i>Description:</i> Your request is missing a required header.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoLoggingStatusForKey</p> </li> <li> <p> <i>Description:</i> There is no such thing as a logging status subresource for a key.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchBucket</p> </li> <li> <p> <i>Description:</i> The specified bucket does not exist.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchBucketPolicy</p> </li> <li> <p> <i>Description:</i> The specified bucket does not have a bucket policy.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchKey</p> </li> <li> <p> <i>Description:</i> The specified key does not exist.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchLifecycleConfiguration</p> </li> <li> <p> <i>Description:</i> The lifecycle configuration does not exist. </p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchUpload</p> </li> <li> <p> <i>Description:</i> The specified multipart upload does not exist. The upload ID might be invalid, or the multipart upload might have been aborted or completed.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NoSuchVersion </p> </li> <li> <p> <i>Description:</i> Indicates that the version ID specified in the request does not match an existing version.</p> </li> <li> <p> <i>HTTP Status Code:</i> 404 Not Found</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NotImplemented</p> </li> <li> <p> <i>Description:</i> A header you provided implies functionality that is not implemented.</p> </li> <li> <p> <i>HTTP Status Code:</i> 501 Not Implemented</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Server</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> NotSignedUp</p> </li> <li> <p> <i>Description:</i> Your account is not signed up for the Amazon S3 service. You must sign up before you can use Amazon S3. You can sign up at the following URL: <a href="http://aws.amazon.com/s3">Amazon S3</a> </p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> OperationAborted</p> </li> <li> <p> <i>Description:</i> A conflicting conditional action is currently in progress against this resource. Try again.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> PermanentRedirect</p> </li> <li> <p> <i>Description:</i> The bucket you are attempting to access must be addressed using the specified endpoint. Send all future requests to this endpoint.</p> </li> <li> <p> <i>HTTP Status Code:</i> 301 Moved Permanently</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> PreconditionFailed</p> </li> <li> <p> <i>Description:</i> At least one of the preconditions you specified did not hold.</p> </li> <li> <p> <i>HTTP Status Code:</i> 412 Precondition Failed</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> Redirect</p> </li> <li> <p> <i>Description:</i> Temporary redirect.</p> </li> <li> <p> <i>HTTP Status Code:</i> 307 Moved Temporarily</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RestoreAlreadyInProgress</p> </li> <li> <p> <i>Description:</i> Object restore is already in progress.</p> </li> <li> <p> <i>HTTP Status Code:</i> 409 Conflict</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RequestIsNotMultiPartContent</p> </li> <li> <p> <i>Description:</i> Bucket POST must be of the enclosure-type multipart/form-data.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RequestTimeout</p> </li> <li> <p> <i>Description:</i> Your socket connection to the server was not read from or written to within the timeout period.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RequestTimeTooSkewed</p> </li> <li> <p> <i>Description:</i> The difference between the request time and the server\'s time is too large.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> RequestTorrentOfBucketError</p> </li> <li> <p> <i>Description:</i> Requesting the torrent file of a bucket is not permitted.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> SignatureDoesNotMatch</p> </li> <li> <p> <i>Description:</i> The request signature we calculated does not match the signature you provided. Check your Amazon Web Services secret access key and signing method. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RESTAuthentication.html">REST Authentication</a> and <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/SOAPAuthentication.html">SOAP Authentication</a> for details.</p> </li> <li> <p> <i>HTTP Status Code:</i> 403 Forbidden</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> ServiceUnavailable</p> </li> <li> <p> <i>Description:</i> Service is unable to handle request.</p> </li> <li> <p> <i>HTTP Status Code:</i> 503 Service Unavailable</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Server</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> SlowDown</p> </li> <li> <p> <i>Description:</i> Reduce your request rate.</p> </li> <li> <p> <i>HTTP Status Code:</i> 503 Slow Down</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Server</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> TemporaryRedirect</p> </li> <li> <p> <i>Description:</i> You are being redirected to the bucket while DNS updates.</p> </li> <li> <p> <i>HTTP Status Code:</i> 307 Moved Temporarily</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> TokenRefreshRequired</p> </li> <li> <p> <i>Description:</i> The provided token must be refreshed.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> TooManyBuckets</p> </li> <li> <p> <i>Description:</i> You have attempted to create more buckets than allowed.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> UnexpectedContent</p> </li> <li> <p> <i>Description:</i> This request does not support content.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> UnresolvableGrantByEmailAddress</p> </li> <li> <p> <i>Description:</i> The email address you provided does not match any account on record.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> <li> <ul> <li> <p> <i>Code:</i> UserKeyMustBeSpecified</p> </li> <li> <p> <i>Description:</i> The bucket POST must contain the specified field name. If it is specified, check the order of the fields.</p> </li> <li> <p> <i>HTTP Status Code:</i> 400 Bad Request</p> </li> <li> <p> <i>SOAP Fault Code Prefix:</i> Client</p> </li> </ul> </li> </ul> <p/>',
          ),
        ),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            "The error message contains a generic description of the error condition in English. It is intended for a human audience. Simple programs display the message directly to the end user if they encounter an error condition they don't know how or don't care to handle. Sophisticated programs with more exhaustive error handling and proper internationalization are more likely to ignore the error message.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Container for all error elements.'),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorsSchema = v.array(ErrorSchema)

export type Errors = v.InferOutput<typeof ErrorsSchema>

export const DeleteObjectsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Deleted: v.intersect([
        DeletedObjectsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Container element for a successful delete. It identifies the object that was successfully deleted.',
          ),
        ),
      ]),
      Errors: v.intersect([
        ErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Container for a failed delete action that describes the object that Amazon S3 attempted to delete and the error it encountered.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        Deleted: [
          { Key: 'HappyFace.jpg', VersionId: 'yoz3HB.ZhCS_tKVEmIOr7qYyyAaZSKVd' },
          { Key: 'HappyFace.jpg', VersionId: '2LWg7lQLnY41.maGB5Z6SWW.dcq0vx7b' },
        ],
      },
    ],
  }),
)

export type DeleteObjectsOutput = v.InferOutput<typeof DeleteObjectsOutputSchema>

export const ObjectIdentifierSchema = v.pipe(
  v.object({
    Key: v.intersect([
      ObjectKeySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Key name of the object.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
        ),
      ),
    ]),
    VersionId: v.optional(
      v.intersect([
        ObjectVersionIdSchema,
        v.pipe(
          v.any(),
          v.description('VersionId for the specific version of the object to delete.'),
        ),
      ]),
    ),
  }),
  v.description('Object Identifier is unique value to identify objects.'),
)

export type ObjectIdentifier = v.InferOutput<typeof ObjectIdentifierSchema>

export const ObjectIdentifierListSchema = v.array(ObjectIdentifierSchema)

export type ObjectIdentifierList = v.InferOutput<typeof ObjectIdentifierListSchema>

export const QuietSchema = v.boolean()

export type Quiet = v.InferOutput<typeof QuietSchema>

export const BucketAccelerateStatusSchema = v.picklist(['Enabled', 'Suspended'])

export type BucketAccelerateStatus = v.InferOutput<typeof BucketAccelerateStatusSchema>

export const GetBucketAccelerateConfigurationOutputSchema = v.partial(
  v.object({
    Status: v.intersect([
      BucketAccelerateStatusSchema,
      v.pipe(v.any(), v.description('The accelerate configuration of the bucket.')),
    ]),
  }),
)

export type GetBucketAccelerateConfigurationOutput = v.InferOutput<
  typeof GetBucketAccelerateConfigurationOutputSchema
>

export const DisplayNameSchema = v.string()

export type DisplayName = v.InferOutput<typeof DisplayNameSchema>

export const IDSchema = v.string()

export type ID = v.InferOutput<typeof IDSchema>

export const OwnerSchema = v.pipe(
  v.partial(
    v.object({
      DisplayName: v.intersect([
        DisplayNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Container for the display name of the owner. This value is only supported in the following Amazon Web Services Regions:</p> <ul> <li> <p>US East (N. Virginia)</p> </li> <li> <p>US West (N. California)</p> </li> <li> <p>US West (Oregon)</p> </li> <li> <p>Asia Pacific (Singapore)</p> </li> <li> <p>Asia Pacific (Sydney)</p> </li> <li> <p>Asia Pacific (Tokyo)</p> </li> <li> <p>Europe (Ireland)</p> </li> <li> <p>South America (São Paulo)</p> </li> </ul>',
          ),
        ),
      ]),
      ID: v.intersect([
        IDSchema,
        v.pipe(v.any(), v.description('Container for the ID of the owner.')),
      ]),
    }),
  ),
  v.description("Container for the owner's display name and ID."),
)

export type Owner = v.InferOutput<typeof OwnerSchema>

export const EmailAddressSchema = v.string()

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const TypeSchema = v.picklist(['CanonicalUser', 'AmazonCustomerByEmail', 'Group'])

export type Type = v.InferOutput<typeof TypeSchema>

export const URISchema = v.string()

export type URI = v.InferOutput<typeof URISchema>

export const GranteeSchema = v.pipe(
  v.object({
    DisplayName: v.optional(
      v.intersect([
        DisplayNameSchema,
        v.pipe(v.any(), v.description('Screen name of the grantee.')),
      ]),
    ),
    EmailAddress: v.optional(
      v.intersect([
        EmailAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Email address of the grantee.</p> <note> <p>Using email addresses to specify a grantee is only supported in the following Amazon Web Services Regions: </p> <ul> <li> <p>US East (N. Virginia)</p> </li> <li> <p>US West (N. California)</p> </li> <li> <p> US West (Oregon)</p> </li> <li> <p> Asia Pacific (Singapore)</p> </li> <li> <p>Asia Pacific (Sydney)</p> </li> <li> <p>Asia Pacific (Tokyo)</p> </li> <li> <p>Europe (Ireland)</p> </li> <li> <p>South America (São Paulo)</p> </li> </ul> <p>For a list of all the Amazon S3 supported Regions and endpoints, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#s3_region">Regions and Endpoints</a> in the Amazon Web Services General Reference.</p> </note>',
          ),
        ),
      ]),
    ),
    ID: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(v.any(), v.description('The canonical user ID of the grantee.')),
      ]),
    ),
    Type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('Type of grantee'))]),
    URI: v.optional(
      v.intersect([URISchema, v.pipe(v.any(), v.description('URI of the grantee group.'))]),
    ),
  }),
  v.description('Container for the person being granted permissions.'),
)

export type Grantee = v.InferOutput<typeof GranteeSchema>

export const PermissionSchema = v.picklist([
  'FULL_CONTROL',
  'WRITE',
  'WRITE_ACP',
  'READ',
  'READ_ACP',
])

export type Permission = v.InferOutput<typeof PermissionSchema>

export const GrantSchema = v.pipe(
  v.partial(
    v.object({
      Grantee: v.intersect([
        GranteeSchema,
        v.pipe(v.any(), v.description('The person being granted permissions.')),
      ]),
      Permission: v.intersect([
        PermissionSchema,
        v.pipe(v.any(), v.description('Specifies the permission given to the grantee.')),
      ]),
    }),
  ),
  v.description('Container for grant information.'),
)

export type Grant = v.InferOutput<typeof GrantSchema>

export const GrantsSchema = v.array(v.intersect([GrantSchema, v.any()]))

export type Grants = v.InferOutput<typeof GrantsSchema>

export const GetBucketAclOutputSchema = v.partial(
  v.object({
    Owner: v.intersect([
      OwnerSchema,
      v.pipe(v.any(), v.description("Container for the bucket owner's display name and ID.")),
    ]),
    Grants: v.intersect([GrantsSchema, v.pipe(v.any(), v.description('A list of grants.'))]),
  }),
)

export type GetBucketAclOutput = v.InferOutput<typeof GetBucketAclOutputSchema>

export const AnalyticsIdSchema = v.string()

export type AnalyticsId = v.InferOutput<typeof AnalyticsIdSchema>

export const PrefixSchema = v.string()

export type Prefix = v.InferOutput<typeof PrefixSchema>

export const ValueSchema = v.string()

export type Value = v.InferOutput<typeof ValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([ObjectKeySchema, v.pipe(v.any(), v.description('Name of the object key.'))]),
    Value: v.intersect([ValueSchema, v.pipe(v.any(), v.description('Value of the tag.'))]),
  }),
  v.description('A container of a key value name pair.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagSetSchema = v.array(v.intersect([TagSchema, v.any()]))

export type TagSet = v.InferOutput<typeof TagSetSchema>

export const AnalyticsAndOperatorSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'The prefix to use when evaluating an AND predicate: The prefix that an object must have to be included in the metrics results.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagSetSchema,
        v.pipe(v.any(), v.description('The list of tags to use when evaluating an AND predicate.')),
      ]),
    }),
  ),
  v.description(
    'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates in any combination, and an object must match all of the predicates for the filter to apply.',
  ),
)

export type AnalyticsAndOperator = v.InferOutput<typeof AnalyticsAndOperatorSchema>

export const AnalyticsFilterSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(v.any(), v.description('The prefix to use when evaluating an analytics filter.')),
      ]),
      Tag: v.intersect([
        TagSchema,
        v.pipe(v.any(), v.description('The tag to use when evaluating an analytics filter.')),
      ]),
      And: v.intersect([
        AnalyticsAndOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'A conjunction (logical AND) of predicates, which is used in evaluating an analytics filter. The operator must have at least two predicates.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The filter used to describe a set of objects for analyses. A filter must have exactly one prefix, one tag, or one conjunction (AnalyticsAndOperator). If no filter is provided, all objects will be considered in any analysis.',
  ),
)

export type AnalyticsFilter = v.InferOutput<typeof AnalyticsFilterSchema>

export const StorageClassAnalysisSchemaVersionSchema = v.literal('V_1')

export type StorageClassAnalysisSchemaVersion = v.InferOutput<
  typeof StorageClassAnalysisSchemaVersionSchema
>

export const AnalyticsS3ExportFileFormatSchema = v.literal('CSV')

export type AnalyticsS3ExportFileFormat = v.InferOutput<typeof AnalyticsS3ExportFileFormatSchema>

export const AccountIdSchema = v.string()

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const AnalyticsS3BucketDestinationSchema = v.pipe(
  v.object({
    Format: v.intersect([
      AnalyticsS3ExportFileFormatSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the file format used when exporting data to Amazon S3.'),
      ),
    ]),
    BucketAccountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The account ID that owns the destination S3 bucket. If no account ID is provided, the owner is not validated before exporting data.</p> <note> <p> Although this value is optional, we strongly recommend that you set it to help prevent problems if the destination bucket ownership changes. </p> </note>',
          ),
        ),
      ]),
    ),
    Bucket: v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the bucket to which data is exported.'),
      ),
    ]),
    Prefix: v.optional(
      v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'The prefix to use when exporting data. The prefix is prepended to all results.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains information about where to publish the analytics results.'),
)

export type AnalyticsS3BucketDestination = v.InferOutput<typeof AnalyticsS3BucketDestinationSchema>

export const AnalyticsExportDestinationSchema = v.pipe(
  v.object({
    S3BucketDestination: v.intersect([
      AnalyticsS3BucketDestinationSchema,
      v.pipe(v.any(), v.description('A destination signifying output to an S3 bucket.')),
    ]),
  }),
  v.description('Where to publish the analytics results.'),
)

export type AnalyticsExportDestination = v.InferOutput<typeof AnalyticsExportDestinationSchema>

export const StorageClassAnalysisDataExportSchema = v.pipe(
  v.object({
    OutputSchemaVersion: v.intersect([
      StorageClassAnalysisSchemaVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the output schema to use when exporting data. Must be <code>V_1</code>.',
        ),
      ),
    ]),
    Destination: v.intersect([
      AnalyticsExportDestinationSchema,
      v.pipe(v.any(), v.description('The place to store the data for an analysis.')),
    ]),
  }),
  v.description(
    'Container for data related to the storage class analysis for an Amazon S3 bucket for export.',
  ),
)

export type StorageClassAnalysisDataExport = v.InferOutput<
  typeof StorageClassAnalysisDataExportSchema
>

export const StorageClassAnalysisSchema = v.pipe(
  v.partial(
    v.object({
      DataExport: v.intersect([
        StorageClassAnalysisDataExportSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how data related to the storage class analysis for an Amazon S3 bucket should be exported.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies data related to access patterns to be collected and made available to analyze the tradeoffs between different storage classes for an Amazon S3 bucket.',
  ),
)

export type StorageClassAnalysis = v.InferOutput<typeof StorageClassAnalysisSchema>

export const AnalyticsConfigurationSchema = v.pipe(
  v.object({
    Id: v.intersect([
      AnalyticsIdSchema,
      v.pipe(v.any(), v.description('The ID that identifies the analytics configuration.')),
    ]),
    Filter: v.optional(
      v.intersect([
        AnalyticsFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The filter used to describe a set of objects for analyses. A filter must have exactly one prefix, one tag, or one conjunction (AnalyticsAndOperator). If no filter is provided, all objects will be considered in any analysis.',
          ),
        ),
      ]),
    ),
    StorageClassAnalysis: v.intersect([
      StorageClassAnalysisSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Contains data related to access patterns to be collected and made available to analyze the tradeoffs between different storage classes. ',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies the configuration and any analyses for the analytics filter of an Amazon S3 bucket.',
  ),
)

export type AnalyticsConfiguration = v.InferOutput<typeof AnalyticsConfigurationSchema>

export const GetBucketAnalyticsConfigurationOutputSchema = v.partial(
  v.object({
    AnalyticsConfiguration: v.intersect([
      AnalyticsConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration and any analyses for the analytics filter.'),
      ),
    ]),
  }),
)

export type GetBucketAnalyticsConfigurationOutput = v.InferOutput<
  typeof GetBucketAnalyticsConfigurationOutputSchema
>

export const AllowedHeaderSchema = v.string()

export type AllowedHeader = v.InferOutput<typeof AllowedHeaderSchema>

export const AllowedHeadersSchema = v.array(AllowedHeaderSchema)

export type AllowedHeaders = v.InferOutput<typeof AllowedHeadersSchema>

export const AllowedMethodSchema = v.string()

export type AllowedMethod = v.InferOutput<typeof AllowedMethodSchema>

export const AllowedMethodsSchema = v.array(AllowedMethodSchema)

export type AllowedMethods = v.InferOutput<typeof AllowedMethodsSchema>

export const AllowedOriginSchema = v.string()

export type AllowedOrigin = v.InferOutput<typeof AllowedOriginSchema>

export const AllowedOriginsSchema = v.array(AllowedOriginSchema)

export type AllowedOrigins = v.InferOutput<typeof AllowedOriginsSchema>

export const ExposeHeaderSchema = v.string()

export type ExposeHeader = v.InferOutput<typeof ExposeHeaderSchema>

export const ExposeHeadersSchema = v.array(ExposeHeaderSchema)

export type ExposeHeaders = v.InferOutput<typeof ExposeHeadersSchema>

export const MaxAgeSecondsSchema = v.pipe(v.number(), v.integer())

export type MaxAgeSeconds = v.InferOutput<typeof MaxAgeSecondsSchema>

export const CORSRuleSchema = v.pipe(
  v.object({
    ID: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique identifier for the rule. The value cannot be longer than 255 characters.',
          ),
        ),
      ]),
    ),
    AllowedHeaders: v.optional(
      v.intersect([
        AllowedHeadersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Headers that are specified in the <code>Access-Control-Request-Headers</code> header. These headers are allowed in a preflight OPTIONS request. In response to any preflight OPTIONS request, Amazon S3 returns any requested headers that are allowed.',
          ),
        ),
      ]),
    ),
    AllowedMethods: v.intersect([
      AllowedMethodsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An HTTP method that you allow the origin to execute. Valid values are <code>GET</code>, <code>PUT</code>, <code>HEAD</code>, <code>POST</code>, and <code>DELETE</code>.',
        ),
      ),
    ]),
    AllowedOrigins: v.intersect([
      AllowedOriginsSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more origins you want customers to be able to access the bucket from.',
        ),
      ),
    ]),
    ExposeHeaders: v.optional(
      v.intersect([
        ExposeHeadersSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more headers in the response that you want customers to be able to access from their applications (for example, from a JavaScript <code>XMLHttpRequest</code> object).',
          ),
        ),
      ]),
    ),
    MaxAgeSeconds: v.optional(
      v.intersect([
        MaxAgeSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time in seconds that your browser is to cache the preflight response for the specified resource.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Specifies a cross-origin access rule for an Amazon S3 bucket.'),
)

export type CORSRule = v.InferOutput<typeof CORSRuleSchema>

export const CORSRulesSchema = v.array(CORSRuleSchema)

export type CORSRules = v.InferOutput<typeof CORSRulesSchema>

export const GetBucketCorsOutputSchema = v.pipe(
  v.partial(
    v.object({
      CORSRules: v.intersect([
        CORSRulesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of origins and methods (cross-origin access that you want to allow). You can add up to 100 rules to the configuration.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetBucketCorsOutput = v.InferOutput<typeof GetBucketCorsOutputSchema>

export const ServerSideEncryptionSchema = v.picklist(['AES256', 'aws:kms', 'aws:kms:dsse'])

export type ServerSideEncryption = v.InferOutput<typeof ServerSideEncryptionSchema>

export const SSEKMSKeyIdSchema = v.string()

export type SSEKMSKeyId = v.InferOutput<typeof SSEKMSKeyIdSchema>

export const ServerSideEncryptionByDefaultSchema = v.pipe(
  v.object({
    SSEAlgorithm: v.intersect([
      ServerSideEncryptionSchema,
      v.pipe(
        v.any(),
        v.description('Server-side encryption algorithm to use for the default encryption.'),
      ),
    ]),
    KMSMasterKeyID: v.optional(
      v.intersect([
        SSEKMSKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Amazon Web Services Key Management Service (KMS) customer Amazon Web Services KMS key ID to use for the default encryption. This parameter is allowed if and only if <code>SSEAlgorithm</code> is set to <code>aws:kms</code>.</p> <p>You can specify the key ID or the Amazon Resource Name (ARN) of the KMS key. If you use a key ID, you can run into a LogDestination undeliverable error when creating a VPC flow log. </p> <p>If you are using encryption with cross-account or Amazon Web Services service operations you must use a fully qualified KMS key ARN. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/bucket-encryption.html#bucket-encryption-update-bucket-policy">Using encryption for cross-account operations</a>. </p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul> <important> <p>Amazon S3 only supports symmetric encryption KMS keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Asymmetric keys in Amazon Web Services KMS</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.</p> </important>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Describes the default server-side encryption to apply to new objects in the bucket. If a PUT Object request doesn\'t specify any server-side encryption, this default encryption will be applied. If you don\'t specify a customer managed key at configuration, Amazon S3 automatically creates an Amazon Web Services KMS key in your Amazon Web Services account the first time that you add an object encrypted with SSE-KMS to a bucket. By default, Amazon S3 uses this KMS key for SSE-KMS. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTencryption.html">PUT Bucket encryption</a> in the <i>Amazon S3 API Reference</i>.',
  ),
)

export type ServerSideEncryptionByDefault = v.InferOutput<
  typeof ServerSideEncryptionByDefaultSchema
>

export const BucketKeyEnabledSchema = v.boolean()

export type BucketKeyEnabled = v.InferOutput<typeof BucketKeyEnabledSchema>

export const ServerSideEncryptionRuleSchema = v.pipe(
  v.partial(
    v.object({
      ApplyServerSideEncryptionByDefault: v.intersect([
        ServerSideEncryptionByDefaultSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the default server-side encryption to apply to new objects in the bucket. If a PUT Object request doesn't specify any server-side encryption, this default encryption will be applied.",
          ),
        ),
      ]),
      BucketKeyEnabled: v.intersect([
        BucketKeyEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether Amazon S3 should use an S3 Bucket Key with server-side encryption using KMS (SSE-KMS) for new objects in the bucket. Existing objects are not affected. Setting the <code>BucketKeyEnabled</code> element to <code>true</code> causes Amazon S3 to use an S3 Bucket Key. By default, S3 Bucket Key is not enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/bucket-key.html">Amazon S3 Bucket Keys</a> in the <i>Amazon S3 User Guide</i>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the default server-side encryption configuration.'),
)

export type ServerSideEncryptionRule = v.InferOutput<typeof ServerSideEncryptionRuleSchema>

export const ServerSideEncryptionRulesSchema = v.array(ServerSideEncryptionRuleSchema)

export type ServerSideEncryptionRules = v.InferOutput<typeof ServerSideEncryptionRulesSchema>

export const ServerSideEncryptionConfigurationSchema = v.pipe(
  v.object({
    Rules: v.intersect([
      ServerSideEncryptionRulesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Container for information about a particular server-side encryption configuration rule.',
        ),
      ),
    ]),
  }),
  v.description('Specifies the default server-side-encryption configuration.'),
)

export type ServerSideEncryptionConfiguration = v.InferOutput<
  typeof ServerSideEncryptionConfigurationSchema
>

export const GetBucketEncryptionOutputSchema = v.partial(
  v.object({ ServerSideEncryptionConfiguration: ServerSideEncryptionConfigurationSchema }),
)

export type GetBucketEncryptionOutput = v.InferOutput<typeof GetBucketEncryptionOutputSchema>

export const IntelligentTieringIdSchema = v.string()

export type IntelligentTieringId = v.InferOutput<typeof IntelligentTieringIdSchema>

export const IntelligentTieringAndOperatorSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object key name prefix that identifies the subset of objects to which the configuration applies.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagSetSchema,
        v.pipe(
          v.any(),
          v.description(
            "All of these tags must exist in the object's tag set in order for the configuration to apply.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A container for specifying S3 Intelligent-Tiering filters. The filters determine the subset of objects to which the rule applies.',
  ),
)

export type IntelligentTieringAndOperator = v.InferOutput<
  typeof IntelligentTieringAndOperatorSchema
>

export const IntelligentTieringFilterSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object key name prefix that identifies the subset of objects to which the rule applies.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
          ),
        ),
      ]),
      Tag: TagSchema,
      And: v.intersect([
        IntelligentTieringAndOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates, and an object must match all of the predicates in order for the filter to apply.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The <code>Filter</code> is used to identify objects that the S3 Intelligent-Tiering configuration applies to.',
  ),
)

export type IntelligentTieringFilter = v.InferOutput<typeof IntelligentTieringFilterSchema>

export const IntelligentTieringStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type IntelligentTieringStatus = v.InferOutput<typeof IntelligentTieringStatusSchema>

export const IntelligentTieringDaysSchema = v.pipe(v.number(), v.integer())

export type IntelligentTieringDays = v.InferOutput<typeof IntelligentTieringDaysSchema>

export const IntelligentTieringAccessTierSchema = v.picklist([
  'ARCHIVE_ACCESS',
  'DEEP_ARCHIVE_ACCESS',
])

export type IntelligentTieringAccessTier = v.InferOutput<typeof IntelligentTieringAccessTierSchema>

export const TieringSchema = v.pipe(
  v.object({
    Days: v.intersect([
      IntelligentTieringDaysSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of consecutive days of no access after which an object will be eligible to be transitioned to the corresponding tier. The minimum number of days specified for Archive Access tier must be at least 90 days and Deep Archive Access tier must be at least 180 days. The maximum can be up to 2 years (730 days).',
        ),
      ),
    ]),
    AccessTier: v.intersect([
      IntelligentTieringAccessTierSchema,
      v.pipe(
        v.any(),
        v.description(
          'S3 Intelligent-Tiering access tier. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/storage-class-intro.html#sc-dynamic-data-access">Storage class for automatically optimizing frequently and infrequently accessed objects</a> for a list of access tiers in the S3 Intelligent-Tiering storage class.',
        ),
      ),
    ]),
  }),
  v.description(
    'The S3 Intelligent-Tiering storage class is designed to optimize storage costs by automatically moving data to the most cost-effective storage access tier, without additional operational overhead.',
  ),
)

export type Tiering = v.InferOutput<typeof TieringSchema>

export const TieringListSchema = v.array(TieringSchema)

export type TieringList = v.InferOutput<typeof TieringListSchema>

export const IntelligentTieringConfigurationSchema = v.pipe(
  v.object({
    Id: v.intersect([
      IntelligentTieringIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID used to identify the S3 Intelligent-Tiering configuration.'),
      ),
    ]),
    Filter: v.optional(
      v.intersect([
        IntelligentTieringFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies a bucket filter. The configuration only includes objects that meet the filter's criteria.",
          ),
        ),
      ]),
    ),
    Status: v.intersect([
      IntelligentTieringStatusSchema,
      v.pipe(v.any(), v.description('Specifies the status of the configuration.')),
    ]),
    Tierings: v.intersect([
      TieringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the S3 Intelligent-Tiering storage class tier of the configuration.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Specifies the S3 Intelligent-Tiering configuration for an Amazon S3 bucket.</p> <p>For information about the S3 Intelligent-Tiering storage class, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/storage-class-intro.html#sc-dynamic-data-access">Storage class for automatically optimizing frequently and infrequently accessed objects</a>.</p>',
  ),
)

export type IntelligentTieringConfiguration = v.InferOutput<
  typeof IntelligentTieringConfigurationSchema
>

export const GetBucketIntelligentTieringConfigurationOutputSchema = v.partial(
  v.object({
    IntelligentTieringConfiguration: v.intersect([
      IntelligentTieringConfigurationSchema,
      v.pipe(v.any(), v.description('Container for S3 Intelligent-Tiering configuration.')),
    ]),
  }),
)

export type GetBucketIntelligentTieringConfigurationOutput = v.InferOutput<
  typeof GetBucketIntelligentTieringConfigurationOutputSchema
>

export const InventoryFormatSchema = v.picklist(['CSV', 'ORC', 'Parquet'])

export type InventoryFormat = v.InferOutput<typeof InventoryFormatSchema>

export const SSES3Schema = v.pipe(
  v.partial(v.object({})),
  v.description('Specifies the use of SSE-S3 to encrypt delivered inventory reports.'),
)

export type SSES3 = v.InferOutput<typeof SSES3Schema>

export const SSEKMSSchema = v.pipe(
  v.object({
    KeyId: v.intersect([
      SSEKMSKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the ID of the Key Management Service (KMS) symmetric encryption customer managed key to use for encrypting inventory reports.',
        ),
      ),
    ]),
  }),
  v.description('Specifies the use of SSE-KMS to encrypt delivered inventory reports.'),
)

export type SSEKMS = v.InferOutput<typeof SSEKMSSchema>

export const InventoryEncryptionSchema = v.pipe(
  v.partial(
    v.object({
      SSES3: v.intersect([
        SSES3Schema,
        v.pipe(
          v.any(),
          v.description('Specifies the use of SSE-S3 to encrypt delivered inventory reports.'),
        ),
      ]),
      SSEKMS: v.intersect([
        SSEKMSSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the use of SSE-KMS to encrypt delivered inventory reports.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the type of server-side encryption used to encrypt the inventory results.',
  ),
)

export type InventoryEncryption = v.InferOutput<typeof InventoryEncryptionSchema>

export const InventoryS3BucketDestinationSchema = v.pipe(
  v.object({
    AccountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The account ID that owns the destination S3 bucket. If no account ID is provided, the owner is not validated before exporting data. </p> <note> <p> Although this value is optional, we strongly recommend that you set it to help prevent problems if the destination bucket ownership changes. </p> </note>',
          ),
        ),
      ]),
    ),
    Bucket: v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the bucket where inventory results will be published.',
        ),
      ),
    ]),
    Format: v.intersect([
      InventoryFormatSchema,
      v.pipe(v.any(), v.description('Specifies the output format of the inventory results.')),
    ]),
    Prefix: v.optional(
      v.intersect([
        PrefixSchema,
        v.pipe(v.any(), v.description('The prefix that is prepended to all inventory results.')),
      ]),
    ),
    Encryption: v.optional(
      v.intersect([
        InventoryEncryptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the type of server-side encryption used to encrypt the inventory results.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains the bucket name, file format, bucket owner (optional), and prefix (optional) where inventory results are published.',
  ),
)

export type InventoryS3BucketDestination = v.InferOutput<typeof InventoryS3BucketDestinationSchema>

export const InventoryDestinationSchema = v.pipe(
  v.object({
    S3BucketDestination: v.intersect([
      InventoryS3BucketDestinationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains the bucket name, file format, bucket owner (optional), and prefix (optional) where inventory results are published.',
        ),
      ),
    ]),
  }),
  v.description('Specifies the inventory configuration for an Amazon S3 bucket.'),
)

export type InventoryDestination = v.InferOutput<typeof InventoryDestinationSchema>

export const IsEnabledSchema = v.boolean()

export type IsEnabled = v.InferOutput<typeof IsEnabledSchema>

export const InventoryFilterSchema = v.pipe(
  v.object({
    Prefix: v.intersect([
      PrefixSchema,
      v.pipe(
        v.any(),
        v.description(
          'The prefix that an object must have to be included in the inventory results.',
        ),
      ),
    ]),
  }),
  v.description(
    "Specifies an inventory filter. The inventory only includes objects that meet the filter's criteria.",
  ),
)

export type InventoryFilter = v.InferOutput<typeof InventoryFilterSchema>

export const InventoryIdSchema = v.string()

export type InventoryId = v.InferOutput<typeof InventoryIdSchema>

export const InventoryIncludedObjectVersionsSchema = v.picklist(['All', 'Current'])

export type InventoryIncludedObjectVersions = v.InferOutput<
  typeof InventoryIncludedObjectVersionsSchema
>

export const InventoryOptionalFieldSchema = v.picklist([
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

export type InventoryOptionalField = v.InferOutput<typeof InventoryOptionalFieldSchema>

export const InventoryOptionalFieldsSchema = v.array(
  v.intersect([InventoryOptionalFieldSchema, v.any()]),
)

export type InventoryOptionalFields = v.InferOutput<typeof InventoryOptionalFieldsSchema>

export const InventoryFrequencySchema = v.picklist(['Daily', 'Weekly'])

export type InventoryFrequency = v.InferOutput<typeof InventoryFrequencySchema>

export const InventoryScheduleSchema = v.pipe(
  v.object({
    Frequency: v.intersect([
      InventoryFrequencySchema,
      v.pipe(v.any(), v.description('Specifies how frequently inventory results are produced.')),
    ]),
  }),
  v.description('Specifies the schedule for generating inventory results.'),
)

export type InventorySchedule = v.InferOutput<typeof InventoryScheduleSchema>

export const InventoryConfigurationSchema = v.pipe(
  v.object({
    Destination: v.intersect([
      InventoryDestinationSchema,
      v.pipe(
        v.any(),
        v.description('Contains information about where to publish the inventory results.'),
      ),
    ]),
    IsEnabled: v.intersect([
      IsEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the inventory is enabled or disabled. If set to <code>True</code>, an inventory list is generated. If set to <code>False</code>, no inventory list is generated.',
        ),
      ),
    ]),
    Filter: v.optional(
      v.intersect([
        InventoryFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies an inventory filter. The inventory only includes objects that meet the filter's criteria.",
          ),
        ),
      ]),
    ),
    Id: v.intersect([
      InventoryIdSchema,
      v.pipe(v.any(), v.description('The ID used to identify the inventory configuration.')),
    ]),
    IncludedObjectVersions: v.intersect([
      InventoryIncludedObjectVersionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Object versions to include in the inventory list. If set to <code>All</code>, the list includes all the object versions, which adds the version-related fields <code>VersionId</code>, <code>IsLatest</code>, and <code>DeleteMarker</code> to the list. If set to <code>Current</code>, the list does not contain these version-related fields.',
        ),
      ),
    ]),
    OptionalFields: v.optional(
      v.intersect([
        InventoryOptionalFieldsSchema,
        v.pipe(
          v.any(),
          v.description('Contains the optional fields that are included in the inventory results.'),
        ),
      ]),
    ),
    Schedule: v.intersect([
      InventoryScheduleSchema,
      v.pipe(v.any(), v.description('Specifies the schedule for generating inventory results.')),
    ]),
  }),
  v.description(
    'Specifies the inventory configuration for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketGETInventoryConfig.html">GET Bucket inventory</a> in the <i>Amazon S3 API Reference</i>. ',
  ),
)

export type InventoryConfiguration = v.InferOutput<typeof InventoryConfigurationSchema>

export const GetBucketInventoryConfigurationOutputSchema = v.partial(
  v.object({
    InventoryConfiguration: v.intersect([
      InventoryConfigurationSchema,
      v.pipe(v.any(), v.description('Specifies the inventory configuration.')),
    ]),
  }),
)

export type GetBucketInventoryConfigurationOutput = v.InferOutput<
  typeof GetBucketInventoryConfigurationOutputSchema
>

export const DateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const DaysSchema = v.pipe(v.number(), v.integer())

export type Days = v.InferOutput<typeof DaysSchema>

export const ExpiredObjectDeleteMarkerSchema = v.boolean()

export type ExpiredObjectDeleteMarker = v.InferOutput<typeof ExpiredObjectDeleteMarkerSchema>

export const LifecycleExpirationSchema = v.pipe(
  v.partial(
    v.object({
      Date: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates at what date the object is to be moved or deleted. The date value must conform to the ISO 8601 format. The time is always midnight UTC.',
          ),
        ),
      ]),
      Days: v.intersect([
        DaysSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the lifetime, in days, of the objects that are subject to the rule. The value must be a non-zero positive integer.',
          ),
        ),
      ]),
      ExpiredObjectDeleteMarker: v.intersect([
        ExpiredObjectDeleteMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether Amazon S3 will remove a delete marker with no noncurrent versions. If set to true, the delete marker will be expired; if set to false the policy takes no action. This cannot be specified with Days or Date in a Lifecycle Expiration Policy.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Container for the expiration for the lifecycle of the object.</p> <p>For more information see, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Managing your storage lifecycle</a> in the <i>Amazon S3 User Guide</i>.</p>',
  ),
)

export type LifecycleExpiration = v.InferOutput<typeof LifecycleExpirationSchema>

export const ExpirationStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type ExpirationStatus = v.InferOutput<typeof ExpirationStatusSchema>

export const TransitionStorageClassSchema = v.picklist([
  'GLACIER',
  'STANDARD_IA',
  'ONEZONE_IA',
  'INTELLIGENT_TIERING',
  'DEEP_ARCHIVE',
  'GLACIER_IR',
])

export type TransitionStorageClass = v.InferOutput<typeof TransitionStorageClassSchema>

export const TransitionSchema = v.pipe(
  v.partial(
    v.object({
      Date: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates when objects are transitioned to the specified storage class. The date value must be in ISO 8601 format. The time is always midnight UTC.',
          ),
        ),
      ]),
      Days: v.intersect([
        DaysSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the number of days after creation when objects are transitioned to the specified storage class. The value must be a positive integer.',
          ),
        ),
      ]),
      StorageClass: v.intersect([
        TransitionStorageClassSchema,
        v.pipe(
          v.any(),
          v.description('The storage class to which you want the object to transition.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies when an object transitions to a specified storage class. For more information about Amazon S3 lifecycle configuration rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/lifecycle-transition-general-considerations.html">Transitioning Objects Using Amazon S3 Lifecycle</a> in the <i>Amazon S3 User Guide</i>.',
  ),
)

export type Transition = v.InferOutput<typeof TransitionSchema>

export const VersionCountSchema = v.pipe(v.number(), v.integer())

export type VersionCount = v.InferOutput<typeof VersionCountSchema>

export const NoncurrentVersionTransitionSchema = v.pipe(
  v.partial(
    v.object({
      NoncurrentDays: v.intersect([
        DaysSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. For information about the noncurrent days calculations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations">How Amazon S3 Calculates How Long an Object Has Been Noncurrent</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      StorageClass: v.intersect([
        TransitionStorageClassSchema,
        v.pipe(v.any(), v.description('The class of storage used to store the object.')),
      ]),
      NewerNoncurrentVersions: v.intersect([
        VersionCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how many noncurrent versions Amazon S3 will retain. If there are this many more recent noncurrent versions, Amazon S3 will take the associated action. For more information about noncurrent versions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html">Lifecycle configuration elements</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Container for the transition rule that describes when noncurrent objects transition to the <code>STANDARD_IA</code>, <code>ONEZONE_IA</code>, <code>INTELLIGENT_TIERING</code>, <code>GLACIER_IR</code>, <code>GLACIER</code>, or <code>DEEP_ARCHIVE</code> storage class. If your bucket is versioning-enabled (or versioning is suspended), you can set this action to request that Amazon S3 transition noncurrent object versions to the <code>STANDARD_IA</code>, <code>ONEZONE_IA</code>, <code>INTELLIGENT_TIERING</code>, <code>GLACIER_IR</code>, <code>GLACIER</code>, or <code>DEEP_ARCHIVE</code> storage class at a specific period in the object's lifetime.",
  ),
)

export type NoncurrentVersionTransition = v.InferOutput<typeof NoncurrentVersionTransitionSchema>

export const NoncurrentVersionExpirationSchema = v.pipe(
  v.partial(
    v.object({
      NoncurrentDays: v.intersect([
        DaysSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. The value must be a non-zero positive integer. For information about the noncurrent days calculations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations">How Amazon S3 Calculates When an Object Became Noncurrent</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      NewerNoncurrentVersions: v.intersect([
        VersionCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how many noncurrent versions Amazon S3 will retain. If there are this many more recent noncurrent versions, Amazon S3 will take the associated action. For more information about noncurrent versions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html">Lifecycle configuration elements</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies when noncurrent object versions expire. Upon expiration, Amazon S3 permanently deletes the noncurrent object versions. You set this lifecycle configuration action on a bucket that has versioning enabled (or suspended) to request that Amazon S3 delete noncurrent object versions at a specific period in the object's lifetime.",
  ),
)

export type NoncurrentVersionExpiration = v.InferOutput<typeof NoncurrentVersionExpirationSchema>

export const DaysAfterInitiationSchema = v.pipe(v.number(), v.integer())

export type DaysAfterInitiation = v.InferOutput<typeof DaysAfterInitiationSchema>

export const AbortIncompleteMultipartUploadSchema = v.pipe(
  v.partial(
    v.object({
      DaysAfterInitiation: v.intersect([
        DaysAfterInitiationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the number of days after which Amazon S3 aborts an incomplete multipart upload.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the days since the initiation of an incomplete multipart upload that Amazon S3 will wait before permanently removing all parts of the upload. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/mpuoverview.html#mpu-abort-incomplete-mpu-lifecycle-config"> Aborting Incomplete Multipart Uploads Using a Bucket Lifecycle Configuration</a> in the <i>Amazon S3 User Guide</i>.',
  ),
)

export type AbortIncompleteMultipartUpload = v.InferOutput<
  typeof AbortIncompleteMultipartUploadSchema
>

export const RuleSchema = v.pipe(
  v.object({
    Expiration: v.optional(
      v.intersect([
        LifecycleExpirationSchema,
        v.pipe(v.any(), v.description('Specifies the expiration for the lifecycle of the object.')),
      ]),
    ),
    ID: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description(
            "Unique identifier for the rule. The value can't be longer than 255 characters.",
          ),
        ),
      ]),
    ),
    Prefix: v.intersect([
      PrefixSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Object key prefix that identifies one or more objects to which this rule applies.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
        ),
      ),
    ]),
    Status: v.intersect([
      ExpirationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>Enabled</code>, the rule is currently being applied. If <code>Disabled</code>, the rule is not currently being applied.',
        ),
      ),
    ]),
    Transition: v.optional(
      v.intersect([
        TransitionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies when an object transitions to a specified storage class. For more information about Amazon S3 lifecycle configuration rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/lifecycle-transition-general-considerations.html">Transitioning Objects Using Amazon S3 Lifecycle</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
    ),
    NoncurrentVersionTransition: v.optional(NoncurrentVersionTransitionSchema),
    NoncurrentVersionExpiration: v.optional(NoncurrentVersionExpirationSchema),
    AbortIncompleteMultipartUpload: v.optional(AbortIncompleteMultipartUploadSchema),
  }),
  v.description(
    'Specifies lifecycle rules for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTlifecycle.html">Put Bucket Lifecycle Configuration</a> in the <i>Amazon S3 API Reference</i>. For examples, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketLifecycleConfiguration.html#API_PutBucketLifecycleConfiguration_Examples">Put Bucket Lifecycle Configuration Examples</a>.',
  ),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const RulesSchema = v.array(RuleSchema)

export type Rules = v.InferOutput<typeof RulesSchema>

export const GetBucketLifecycleOutputSchema = v.pipe(
  v.partial(
    v.object({
      Rules: v.intersect([
        RulesSchema,
        v.pipe(v.any(), v.description('Container for a lifecycle rule.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        Rules: [{ Expiration: { Days: 1 }, ID: 'delete logs', Prefix: '123/', Status: 'Enabled' }],
      },
    ],
  }),
)

export type GetBucketLifecycleOutput = v.InferOutput<typeof GetBucketLifecycleOutputSchema>

export const ObjectSizeGreaterThanBytesSchema = v.pipe(v.number(), v.integer())

export type ObjectSizeGreaterThanBytes = v.InferOutput<typeof ObjectSizeGreaterThanBytesSchema>

export const ObjectSizeLessThanBytesSchema = v.pipe(v.number(), v.integer())

export type ObjectSizeLessThanBytes = v.InferOutput<typeof ObjectSizeLessThanBytesSchema>

export const LifecycleRuleAndOperatorSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description('Prefix identifying one or more objects to which the rule applies.'),
        ),
      ]),
      Tags: v.intersect([
        TagSetSchema,
        v.pipe(
          v.any(),
          v.description(
            "All of these tags must exist in the object's tag set in order for the rule to apply.",
          ),
        ),
      ]),
      ObjectSizeGreaterThan: v.intersect([
        ObjectSizeGreaterThanBytesSchema,
        v.pipe(v.any(), v.description('Minimum object size to which the rule applies.')),
      ]),
      ObjectSizeLessThan: v.intersect([
        ObjectSizeLessThanBytesSchema,
        v.pipe(v.any(), v.description('Maximum object size to which the rule applies.')),
      ]),
    }),
  ),
  v.description(
    'This is used in a Lifecycle Rule Filter to apply a logical AND to two or more predicates. The Lifecycle Rule will apply to any object matching all of the predicates configured inside the And operator.',
  ),
)

export type LifecycleRuleAndOperator = v.InferOutput<typeof LifecycleRuleAndOperatorSchema>

export const LifecycleRuleFilterSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Prefix identifying one or more objects to which the rule applies.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
          ),
        ),
      ]),
      Tag: v.intersect([
        TagSchema,
        v.pipe(
          v.any(),
          v.description(
            "This tag must exist in the object's tag set in order for the rule to apply.",
          ),
        ),
      ]),
      ObjectSizeGreaterThan: v.intersect([
        ObjectSizeGreaterThanBytesSchema,
        v.pipe(v.any(), v.description('Minimum object size to which the rule applies.')),
      ]),
      ObjectSizeLessThan: v.intersect([
        ObjectSizeLessThanBytesSchema,
        v.pipe(v.any(), v.description('Maximum object size to which the rule applies.')),
      ]),
      And: LifecycleRuleAndOperatorSchema,
    }),
  ),
  v.description(
    'The <code>Filter</code> is used to identify objects that a Lifecycle Rule applies to. A <code>Filter</code> must have exactly one of <code>Prefix</code>, <code>Tag</code>, or <code>And</code> specified.',
  ),
)

export type LifecycleRuleFilter = v.InferOutput<typeof LifecycleRuleFilterSchema>

export const TransitionListSchema = v.array(TransitionSchema)

export type TransitionList = v.InferOutput<typeof TransitionListSchema>

export const NoncurrentVersionTransitionListSchema = v.array(NoncurrentVersionTransitionSchema)

export type NoncurrentVersionTransitionList = v.InferOutput<
  typeof NoncurrentVersionTransitionListSchema
>

export const LifecycleRuleSchema = v.pipe(
  v.object({
    Expiration: v.optional(
      v.intersect([
        LifecycleExpirationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the expiration for the lifecycle of the object in the form of date, days and, whether the object has a delete marker.',
          ),
        ),
      ]),
    ),
    ID: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique identifier for the rule. The value cannot be longer than 255 characters.',
          ),
        ),
      ]),
    ),
    Prefix: v.optional(
      v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Prefix identifying one or more objects to which the rule applies. This is no longer used; use <code>Filter</code> instead.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    Filter: v.optional(
      v.intersect([
        LifecycleRuleFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>Filter</code> is used to identify objects that a Lifecycle Rule applies to. A <code>Filter</code> must have exactly one of <code>Prefix</code>, <code>Tag</code>, or <code>And</code> specified. <code>Filter</code> is required if the <code>LifecycleRule</code> does not contain a <code>Prefix</code> element.',
          ),
        ),
      ]),
    ),
    Status: v.intersect([
      ExpirationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "If 'Enabled', the rule is currently being applied. If 'Disabled', the rule is not currently being applied.",
        ),
      ),
    ]),
    Transitions: v.optional(
      v.intersect([
        TransitionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies when an Amazon S3 object transitions to a specified storage class.',
          ),
        ),
      ]),
    ),
    NoncurrentVersionTransitions: v.optional(
      v.intersect([
        NoncurrentVersionTransitionListSchema,
        v.pipe(
          v.any(),
          v.description(
            " Specifies the transition rule for the lifecycle rule that describes when noncurrent objects transition to a specific storage class. If your bucket is versioning-enabled (or versioning is suspended), you can set this action to request that Amazon S3 transition noncurrent object versions to a specific storage class at a set period in the object's lifetime. ",
          ),
        ),
      ]),
    ),
    NoncurrentVersionExpiration: v.optional(NoncurrentVersionExpirationSchema),
    AbortIncompleteMultipartUpload: v.optional(AbortIncompleteMultipartUploadSchema),
  }),
  v.description(
    '<p>A lifecycle rule for individual objects in an Amazon S3 bucket.</p> <p>For more information see, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Managing your storage lifecycle</a> in the <i>Amazon S3 User Guide</i>.</p>',
  ),
)

export type LifecycleRule = v.InferOutput<typeof LifecycleRuleSchema>

export const LifecycleRulesSchema = v.array(LifecycleRuleSchema)

export type LifecycleRules = v.InferOutput<typeof LifecycleRulesSchema>

export const GetBucketLifecycleConfigurationOutputSchema = v.pipe(
  v.partial(
    v.object({
      Rules: v.intersect([
        LifecycleRulesSchema,
        v.pipe(v.any(), v.description('Container for a lifecycle rule.')),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetBucketLifecycleConfigurationOutput = v.InferOutput<
  typeof GetBucketLifecycleConfigurationOutputSchema
>

export const GetBucketLocationOutputSchema = v.pipe(
  v.partial(
    v.object({
      LocationConstraint: v.intersect([
        BucketLocationConstraintSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the Region where the bucket resides. For a list of all the Amazon S3 supported location constraints by Region, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#s3_region">Regions and Endpoints</a>. Buckets in Region <code>us-east-1</code> have a LocationConstraint of <code>null</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{ LocationConstraint: 'us-west-2' }] }),
)

export type GetBucketLocationOutput = v.InferOutput<typeof GetBucketLocationOutputSchema>

export const TargetBucketSchema = v.string()

export type TargetBucket = v.InferOutput<typeof TargetBucketSchema>

export const BucketLogsPermissionSchema = v.picklist(['FULL_CONTROL', 'READ', 'WRITE'])

export type BucketLogsPermission = v.InferOutput<typeof BucketLogsPermissionSchema>

export const TargetGrantSchema = v.pipe(
  v.partial(
    v.object({
      Grantee: v.intersect([
        GranteeSchema,
        v.pipe(v.any(), v.description('Container for the person being granted permissions.')),
      ]),
      Permission: v.intersect([
        BucketLogsPermissionSchema,
        v.pipe(
          v.any(),
          v.description('Logging permissions assigned to the grantee for the bucket.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Container for granting information.</p> <p>Buckets that use the bucket owner enforced setting for Object Ownership don\'t support target grants. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-server-access-logging.html#grant-log-delivery-permissions-general">Permissions server access log delivery</a> in the <i>Amazon S3 User Guide</i>.</p>',
  ),
)

export type TargetGrant = v.InferOutput<typeof TargetGrantSchema>

export const TargetGrantsSchema = v.array(v.intersect([TargetGrantSchema, v.any()]))

export type TargetGrants = v.InferOutput<typeof TargetGrantsSchema>

export const TargetPrefixSchema = v.string()

export type TargetPrefix = v.InferOutput<typeof TargetPrefixSchema>

export const LoggingEnabledSchema = v.pipe(
  v.object({
    TargetBucket: v.intersect([
      TargetBucketSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the bucket where you want Amazon S3 to store server access logs. You can have your logs delivered to any bucket that you own, including the same bucket that is being logged. You can also configure multiple buckets to deliver their logs to the same target bucket. In this case, you should choose a different <code>TargetPrefix</code> for each source bucket so that the delivered log files can be distinguished by key.',
        ),
      ),
    ]),
    TargetGrants: v.optional(
      v.intersect([
        TargetGrantsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Container for granting information.</p> <p>Buckets that use the bucket owner enforced setting for Object Ownership don\'t support target grants. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-server-access-logging.html#grant-log-delivery-permissions-general">Permissions for server access log delivery</a> in the <i>Amazon S3 User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    TargetPrefix: v.intersect([
      TargetPrefixSchema,
      v.pipe(
        v.any(),
        v.description(
          'A prefix for all log object keys. If you store log files from multiple Amazon S3 buckets in a single bucket, you can use a prefix to distinguish which log files came from which bucket.',
        ),
      ),
    ]),
  }),
  v.description(
    'Describes where logs are stored and the prefix that Amazon S3 assigns to all log object keys for a bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTlogging.html">PUT Bucket logging</a> in the <i>Amazon S3 API Reference</i>.',
  ),
)

export type LoggingEnabled = v.InferOutput<typeof LoggingEnabledSchema>

export const GetBucketLoggingOutputSchema = v.partial(
  v.object({ LoggingEnabled: LoggingEnabledSchema }),
)

export type GetBucketLoggingOutput = v.InferOutput<typeof GetBucketLoggingOutputSchema>

export const MetricsIdSchema = v.string()

export type MetricsId = v.InferOutput<typeof MetricsIdSchema>

export const AccessPointArnSchema = v.string()

export type AccessPointArn = v.InferOutput<typeof AccessPointArnSchema>

export const MetricsAndOperatorSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(v.any(), v.description('The prefix used when evaluating an AND predicate.')),
      ]),
      Tags: v.intersect([
        TagSetSchema,
        v.pipe(v.any(), v.description('The list of tags used when evaluating an AND predicate.')),
      ]),
      AccessPointArn: v.intersect([
        AccessPointArnSchema,
        v.pipe(
          v.any(),
          v.description('The access point ARN used when evaluating an <code>AND</code> predicate.'),
        ),
      ]),
    }),
  ),
  v.description(
    'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates, and an object must match all of the predicates in order for the filter to apply.',
  ),
)

export type MetricsAndOperator = v.InferOutput<typeof MetricsAndOperatorSchema>

export const MetricsFilterSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(v.any(), v.description('The prefix used when evaluating a metrics filter.')),
      ]),
      Tag: v.intersect([
        TagSchema,
        v.pipe(v.any(), v.description('The tag used when evaluating a metrics filter.')),
      ]),
      AccessPointArn: v.intersect([
        AccessPointArnSchema,
        v.pipe(
          v.any(),
          v.description('The access point ARN used when evaluating a metrics filter.'),
        ),
      ]),
      And: v.intersect([
        MetricsAndOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates, and an object must match all of the predicates in order for the filter to apply.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies a metrics configuration filter. The metrics configuration only includes objects that meet the filter\'s criteria. A filter must be a prefix, an object tag, an access point ARN, or a conjunction (MetricsAndOperator). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketMetricsConfiguration.html">PutBucketMetricsConfiguration</a>.',
  ),
)

export type MetricsFilter = v.InferOutput<typeof MetricsFilterSchema>

export const MetricsConfigurationSchema = v.pipe(
  v.object({
    Id: v.intersect([
      MetricsIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID used to identify the metrics configuration. The ID has a 64 character limit and can only contain letters, numbers, periods, dashes, and underscores.',
        ),
      ),
    ]),
    Filter: v.optional(
      v.intersect([
        MetricsFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies a metrics configuration filter. The metrics configuration will only include objects that meet the filter's criteria. A filter must be a prefix, an object tag, an access point ARN, or a conjunction (MetricsAndOperator).",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies a metrics configuration for the CloudWatch request metrics (specified by the metrics configuration ID) from an Amazon S3 bucket. If you\'re updating an existing metrics configuration, note that this is a full replacement of the existing metrics configuration. If you don\'t include the elements you want to keep, they are erased. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTMetricConfiguration.html">PutBucketMetricsConfiguration</a>.',
  ),
)

export type MetricsConfiguration = v.InferOutput<typeof MetricsConfigurationSchema>

export const GetBucketMetricsConfigurationOutputSchema = v.partial(
  v.object({
    MetricsConfiguration: v.intersect([
      MetricsConfigurationSchema,
      v.pipe(v.any(), v.description('Specifies the metrics configuration.')),
    ]),
  }),
)

export type GetBucketMetricsConfigurationOutput = v.InferOutput<
  typeof GetBucketMetricsConfigurationOutputSchema
>

export const NotificationIdSchema = v.pipe(
  v.string(),
  v.description(
    "An optional unique identifier for configurations in a notification configuration. If you don't provide one, Amazon S3 will assign an ID.",
  ),
)

export type NotificationId = v.InferOutput<typeof NotificationIdSchema>

export const EventSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The bucket event for which to send notifications.'),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventListSchema = v.array(EventSchema)

export type EventList = v.InferOutput<typeof EventListSchema>

export const TopicArnSchema = v.string()

export type TopicArn = v.InferOutput<typeof TopicArnSchema>

export const TopicConfigurationDeprecatedSchema = v.pipe(
  v.partial(
    v.object({
      Id: NotificationIdSchema,
      Events: v.intersect([
        EventListSchema,
        v.pipe(v.any(), v.description('A collection of events related to objects')),
      ]),
      Event: v.intersect([
        EventSchema,
        v.pipe(
          v.any(),
          v.description('Bucket event for which to send notifications.'),
          v.metadata({ deprecated: true }),
        ),
      ]),
      Topic: v.intersect([
        TopicArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon SNS topic to which Amazon S3 will publish a message to report the specified events for the bucket.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A container for specifying the configuration for publication of messages to an Amazon Simple Notification Service (Amazon SNS) topic when Amazon S3 detects specified events. This data type is deprecated. Use <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_TopicConfiguration.html">TopicConfiguration</a> instead.',
  ),
)

export type TopicConfigurationDeprecated = v.InferOutput<typeof TopicConfigurationDeprecatedSchema>

export const QueueArnSchema = v.string()

export type QueueArn = v.InferOutput<typeof QueueArnSchema>

export const QueueConfigurationDeprecatedSchema = v.pipe(
  v.partial(
    v.object({
      Id: NotificationIdSchema,
      Event: v.intersect([EventSchema, v.pipe(v.any(), v.metadata({ deprecated: true }))]),
      Events: v.intersect([
        EventListSchema,
        v.pipe(
          v.any(),
          v.description('A collection of bucket events for which to send notifications.'),
        ),
      ]),
      Queue: v.intersect([
        QueueArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon SQS queue to which Amazon S3 publishes a message when it detects events of the specified type. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'This data type is deprecated. Use <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_QueueConfiguration.html">QueueConfiguration</a> for the same purposes. This data type specifies the configuration for publishing messages to an Amazon Simple Queue Service (Amazon SQS) queue when Amazon S3 detects specified events. ',
  ),
)

export type QueueConfigurationDeprecated = v.InferOutput<typeof QueueConfigurationDeprecatedSchema>

export const CloudFunctionSchema = v.string()

export type CloudFunction = v.InferOutput<typeof CloudFunctionSchema>

export const CloudFunctionInvocationRoleSchema = v.string()

export type CloudFunctionInvocationRole = v.InferOutput<typeof CloudFunctionInvocationRoleSchema>

export const CloudFunctionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Id: NotificationIdSchema,
      Event: v.intersect([EventSchema, v.pipe(v.any(), v.metadata({ deprecated: true }))]),
      Events: v.intersect([
        EventListSchema,
        v.pipe(v.any(), v.description('Bucket events for which to send notifications.')),
      ]),
      CloudFunction: v.intersect([
        CloudFunctionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lambda cloud function ARN that Amazon S3 can invoke when it detects events of the specified type.',
          ),
        ),
      ]),
      InvocationRole: v.intersect([
        CloudFunctionInvocationRoleSchema,
        v.pipe(v.any(), v.description('The role supporting the invocation of the Lambda function')),
      ]),
    }),
  ),
  v.description('Container for specifying the Lambda notification configuration.'),
)

export type CloudFunctionConfiguration = v.InferOutput<typeof CloudFunctionConfigurationSchema>

export const NotificationConfigurationDeprecatedSchema = v.pipe(
  v.partial(
    v.object({
      TopicConfiguration: v.intersect([
        TopicConfigurationDeprecatedSchema,
        v.pipe(
          v.any(),
          v.description(
            'This data type is deprecated. A container for specifying the configuration for publication of messages to an Amazon Simple Notification Service (Amazon SNS) topic when Amazon S3 detects specified events. ',
          ),
        ),
      ]),
      QueueConfiguration: v.intersect([
        QueueConfigurationDeprecatedSchema,
        v.pipe(
          v.any(),
          v.description(
            'This data type is deprecated. This data type specifies the configuration for publishing messages to an Amazon Simple Queue Service (Amazon SQS) queue when Amazon S3 detects specified events. ',
          ),
        ),
      ]),
      CloudFunctionConfiguration: v.intersect([
        CloudFunctionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Container for specifying the Lambda notification configuration.'),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type NotificationConfigurationDeprecated = v.InferOutput<
  typeof NotificationConfigurationDeprecatedSchema
>

export const FilterRuleNameSchema = v.picklist(['prefix', 'suffix'])

export type FilterRuleName = v.InferOutput<typeof FilterRuleNameSchema>

export const FilterRuleValueSchema = v.string()

export type FilterRuleValue = v.InferOutput<typeof FilterRuleValueSchema>

export const FilterRuleSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        FilterRuleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The object key name prefix or suffix identifying one or more objects to which the filtering rule applies. The maximum length is 1,024 characters. Overlapping prefixes and suffixes are not supported. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html">Configuring Event Notifications</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      Value: v.intersect([
        FilterRuleValueSchema,
        v.pipe(
          v.any(),
          v.description('The value that the filter searches for in object key names.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the Amazon S3 object key name to filter on and whether to filter on the suffix or prefix of the key name.',
  ),
)

export type FilterRule = v.InferOutput<typeof FilterRuleSchema>

export const FilterRuleListSchema = v.pipe(
  v.array(FilterRuleSchema),
  v.description(
    'A list of containers for the key-value pair that defines the criteria for the filter rule.',
  ),
)

export type FilterRuleList = v.InferOutput<typeof FilterRuleListSchema>

export const S3KeyFilterSchema = v.pipe(
  v.partial(v.object({ FilterRules: v.intersect([FilterRuleListSchema, v.any()]) })),
  v.description('A container for object key name prefix and suffix filtering rules.'),
)

export type S3KeyFilter = v.InferOutput<typeof S3KeyFilterSchema>

export const NotificationConfigurationFilterSchema = v.pipe(
  v.partial(v.object({ Key: v.intersect([S3KeyFilterSchema, v.any()]) })),
  v.description(
    'Specifies object key name filtering rules. For information about key name filtering, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-filtering.html">Configuring event notifications using object key name filtering</a> in the <i>Amazon S3 User Guide</i>.',
  ),
)

export type NotificationConfigurationFilter = v.InferOutput<
  typeof NotificationConfigurationFilterSchema
>

export const TopicConfigurationSchema = v.pipe(
  v.object({
    Id: v.optional(NotificationIdSchema),
    TopicArn: v.intersect([
      TopicArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon SNS topic to which Amazon S3 publishes a message when it detects events of the specified type.',
        ),
      ),
    ]),
    Events: v.intersect([
      EventListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 bucket event about which to send notifications. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html">Supported Event Types</a> in the <i>Amazon S3 User Guide</i>.',
        ),
      ),
    ]),
    Filter: v.optional(NotificationConfigurationFilterSchema),
  }),
  v.description(
    'A container for specifying the configuration for publication of messages to an Amazon Simple Notification Service (Amazon SNS) topic when Amazon S3 detects specified events.',
  ),
)

export type TopicConfiguration = v.InferOutput<typeof TopicConfigurationSchema>

export const TopicConfigurationListSchema = v.array(TopicConfigurationSchema)

export type TopicConfigurationList = v.InferOutput<typeof TopicConfigurationListSchema>

export const QueueConfigurationSchema = v.pipe(
  v.object({
    Id: v.optional(NotificationIdSchema),
    QueueArn: v.intersect([
      QueueArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon SQS queue to which Amazon S3 publishes a message when it detects events of the specified type.',
        ),
      ),
    ]),
    Events: v.intersect([
      EventListSchema,
      v.pipe(
        v.any(),
        v.description('A collection of bucket events for which to send notifications'),
      ),
    ]),
    Filter: v.optional(NotificationConfigurationFilterSchema),
  }),
  v.description(
    'Specifies the configuration for publishing messages to an Amazon Simple Queue Service (Amazon SQS) queue when Amazon S3 detects specified events.',
  ),
)

export type QueueConfiguration = v.InferOutput<typeof QueueConfigurationSchema>

export const QueueConfigurationListSchema = v.array(QueueConfigurationSchema)

export type QueueConfigurationList = v.InferOutput<typeof QueueConfigurationListSchema>

export const LambdaFunctionArnSchema = v.string()

export type LambdaFunctionArn = v.InferOutput<typeof LambdaFunctionArnSchema>

export const LambdaFunctionConfigurationSchema = v.pipe(
  v.object({
    Id: v.optional(NotificationIdSchema),
    LambdaFunctionArn: v.intersect([
      LambdaFunctionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Lambda function that Amazon S3 invokes when the specified event type occurs.',
        ),
      ),
    ]),
    Events: v.intersect([
      EventListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 bucket event for which to invoke the Lambda function. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html">Supported Event Types</a> in the <i>Amazon S3 User Guide</i>.',
        ),
      ),
    ]),
    Filter: v.optional(NotificationConfigurationFilterSchema),
  }),
  v.description('A container for specifying the configuration for Lambda notifications.'),
)

export type LambdaFunctionConfiguration = v.InferOutput<typeof LambdaFunctionConfigurationSchema>

export const LambdaFunctionConfigurationListSchema = v.array(LambdaFunctionConfigurationSchema)

export type LambdaFunctionConfigurationList = v.InferOutput<
  typeof LambdaFunctionConfigurationListSchema
>

export const EventBridgeConfigurationSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A container for specifying the configuration for Amazon EventBridge.'),
)

export type EventBridgeConfiguration = v.InferOutput<typeof EventBridgeConfigurationSchema>

export const NotificationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      TopicConfigurations: v.intersect([
        TopicConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The topic to which notifications are sent and the events for which notifications are generated.',
          ),
        ),
      ]),
      QueueConfigurations: v.intersect([
        QueueConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Simple Queue Service queues to publish messages to and the events for which to publish messages.',
          ),
        ),
      ]),
      LambdaFunctionConfigurations: v.intersect([
        LambdaFunctionConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the Lambda functions to invoke and the events for which to invoke them.',
          ),
        ),
      ]),
      EventBridgeConfiguration: v.intersect([
        EventBridgeConfigurationSchema,
        v.pipe(v.any(), v.description('Enables delivery of events to Amazon EventBridge.')),
      ]),
    }),
  ),
  v.description(
    'A container for specifying the notification configuration of the bucket. If this element is empty, notifications are turned off for the bucket.',
  ),
)

export type NotificationConfiguration = v.InferOutput<typeof NotificationConfigurationSchema>

export const ObjectOwnershipSchema = v.pipe(
  v.picklist(['BucketOwnerPreferred', 'ObjectWriter', 'BucketOwnerEnforced']),
  v.description(
    "<p>The container element for object ownership for a bucket's ownership controls.</p> <p>BucketOwnerPreferred - Objects uploaded to the bucket change ownership to the bucket owner if the objects are uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>ObjectWriter - The uploading account will own the object if the object is uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>BucketOwnerEnforced - Access control lists (ACLs) are disabled and no longer affect permissions. The bucket owner automatically owns and has full control over every object in the bucket. The bucket only accepts PUT requests that don't specify an ACL or bucket owner full control ACLs, such as the <code>bucket-owner-full-control</code> canned ACL or an equivalent form of this ACL expressed in the XML format.</p>",
  ),
)

export type ObjectOwnership = v.InferOutput<typeof ObjectOwnershipSchema>

export const OwnershipControlsRuleSchema = v.pipe(
  v.object({ ObjectOwnership: ObjectOwnershipSchema }),
  v.description('The container element for an ownership control rule.'),
)

export type OwnershipControlsRule = v.InferOutput<typeof OwnershipControlsRuleSchema>

export const OwnershipControlsRulesSchema = v.array(OwnershipControlsRuleSchema)

export type OwnershipControlsRules = v.InferOutput<typeof OwnershipControlsRulesSchema>

export const OwnershipControlsSchema = v.pipe(
  v.object({
    Rules: v.intersect([
      OwnershipControlsRulesSchema,
      v.pipe(v.any(), v.description('The container element for an ownership control rule.')),
    ]),
  }),
  v.description("The container element for a bucket's ownership controls."),
)

export type OwnershipControls = v.InferOutput<typeof OwnershipControlsSchema>

export const GetBucketOwnershipControlsOutputSchema = v.partial(
  v.object({
    OwnershipControls: v.intersect([
      OwnershipControlsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>OwnershipControls</code> (BucketOwnerEnforced, BucketOwnerPreferred, or ObjectWriter) currently in effect for this Amazon S3 bucket.',
        ),
      ),
    ]),
  }),
)

export type GetBucketOwnershipControlsOutput = v.InferOutput<
  typeof GetBucketOwnershipControlsOutputSchema
>

export const PolicySchema = v.string()

export type Policy = v.InferOutput<typeof PolicySchema>

export const GetBucketPolicyOutputSchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([
        PolicySchema,
        v.pipe(v.any(), v.description('The bucket policy as a JSON document.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        Policy:
          '{"Version":"2008-10-17","Id":"LogPolicy","Statement":[{"Sid":"Enables the log delivery group to publish logs to your bucket ","Effect":"Allow","Principal":{"AWS":"111122223333"},"Action":["s3:GetBucketAcl","s3:GetObjectAcl","s3:PutObject"],"Resource":["arn:aws:s3:::policytest1/*","arn:aws:s3:::policytest1"]}]}',
      },
    ],
  }),
)

export type GetBucketPolicyOutput = v.InferOutput<typeof GetBucketPolicyOutputSchema>

export const IsPublicSchema = v.boolean()

export type IsPublic = v.InferOutput<typeof IsPublicSchema>

export const PolicyStatusSchema = v.pipe(
  v.partial(
    v.object({
      IsPublic: v.intersect([
        IsPublicSchema,
        v.pipe(
          v.any(),
          v.description(
            'The policy status for this bucket. <code>TRUE</code> indicates that this bucket is public. <code>FALSE</code> indicates that the bucket is not public.',
          ),
        ),
      ]),
    }),
  ),
  v.description("The container element for a bucket's policy status."),
)

export type PolicyStatus = v.InferOutput<typeof PolicyStatusSchema>

export const GetBucketPolicyStatusOutputSchema = v.partial(
  v.object({
    PolicyStatus: v.intersect([
      PolicyStatusSchema,
      v.pipe(v.any(), v.description('The policy status for the specified bucket.')),
    ]),
  }),
)

export type GetBucketPolicyStatusOutput = v.InferOutput<typeof GetBucketPolicyStatusOutputSchema>

export const RoleSchema = v.string()

export type Role = v.InferOutput<typeof RoleSchema>

export const PrioritySchema = v.pipe(v.number(), v.integer())

export type Priority = v.InferOutput<typeof PrioritySchema>

export const ReplicationRuleAndOperatorSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object key name prefix that identifies the subset of objects to which the rule applies.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagSetSchema,
        v.pipe(v.any(), v.description('An array of tags containing key and value pairs.')),
      ]),
    }),
  ),
  v.description(
    '<p>A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter. </p> <p>For example:</p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> tag. </p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> tag.</p> </li> </ul>',
  ),
)

export type ReplicationRuleAndOperator = v.InferOutput<typeof ReplicationRuleAndOperatorSchema>

export const ReplicationRuleFilterSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object key name prefix that identifies the subset of objects to which the rule applies.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
          ),
        ),
      ]),
      Tag: v.intersect([
        TagSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A container for specifying a tag key and value. </p> <p>The rule applies only to objects that have the tag in their tag set.</p>',
          ),
        ),
      ]),
      And: v.intersect([
        ReplicationRuleAndOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter. For example: </p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> tag.</p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> tag.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A filter that identifies the subset of objects to which the replication rule applies. A <code>Filter</code> must specify exactly one <code>Prefix</code>, <code>Tag</code>, or an <code>And</code> child element.',
  ),
)

export type ReplicationRuleFilter = v.InferOutput<typeof ReplicationRuleFilterSchema>

export const ReplicationRuleStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type ReplicationRuleStatus = v.InferOutput<typeof ReplicationRuleStatusSchema>

export const SseKmsEncryptedObjectsStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type SseKmsEncryptedObjectsStatus = v.InferOutput<typeof SseKmsEncryptedObjectsStatusSchema>

export const SseKmsEncryptedObjectsSchema = v.pipe(
  v.object({
    Status: v.intersect([
      SseKmsEncryptedObjectsStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether Amazon S3 replicates objects created with server-side encryption using an Amazon Web Services KMS key stored in Amazon Web Services Key Management Service.',
        ),
      ),
    ]),
  }),
  v.description(
    'A container for filter information for the selection of S3 objects encrypted with Amazon Web Services KMS.',
  ),
)

export type SseKmsEncryptedObjects = v.InferOutput<typeof SseKmsEncryptedObjectsSchema>

export const ReplicaModificationsStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type ReplicaModificationsStatus = v.InferOutput<typeof ReplicaModificationsStatusSchema>

export const ReplicaModificationsSchema = v.pipe(
  v.object({
    Status: v.intersect([
      ReplicaModificationsStatusSchema,
      v.pipe(
        v.any(),
        v.description('Specifies whether Amazon S3 replicates modifications on replicas.'),
      ),
    ]),
  }),
  v.description(
    "<p>A filter that you can specify for selection for modifications on replicas. Amazon S3 doesn't replicate replica modifications by default. In the latest version of replication configuration (when <code>Filter</code> is specified), you can specify this element and set the status to <code>Enabled</code> to replicate modifications on replicas. </p> <note> <p> If you don't specify the <code>Filter</code> element, Amazon S3 assumes that the replication configuration is the earlier version, V1. In the earlier version, this element is not allowed.</p> </note>",
  ),
)

export type ReplicaModifications = v.InferOutput<typeof ReplicaModificationsSchema>

export const SourceSelectionCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      SseKmsEncryptedObjects: v.intersect([
        SseKmsEncryptedObjectsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A container for filter information for the selection of Amazon S3 objects encrypted with Amazon Web Services KMS. If you include <code>SourceSelectionCriteria</code> in the replication configuration, this element is required. ',
          ),
        ),
      ]),
      ReplicaModifications: v.intersect([
        ReplicaModificationsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A filter that you can specify for selections for modifications on replicas. Amazon S3 doesn't replicate replica modifications by default. In the latest version of replication configuration (when <code>Filter</code> is specified), you can specify this element and set the status to <code>Enabled</code> to replicate modifications on replicas. </p> <note> <p> If you don't specify the <code>Filter</code> element, Amazon S3 assumes that the replication configuration is the earlier version, V1. In the earlier version, this element is not allowed</p> </note>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects. Currently, Amazon S3 supports only the filter that you can specify for objects created with server-side encryption using a customer managed key stored in Amazon Web Services Key Management Service (SSE-KMS).',
  ),
)

export type SourceSelectionCriteria = v.InferOutput<typeof SourceSelectionCriteriaSchema>

export const ExistingObjectReplicationStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type ExistingObjectReplicationStatus = v.InferOutput<
  typeof ExistingObjectReplicationStatusSchema
>

export const ExistingObjectReplicationSchema = v.pipe(
  v.object({
    Status: v.intersect([
      ExistingObjectReplicationStatusSchema,
      v.pipe(
        v.any(),
        v.description('Specifies whether Amazon S3 replicates existing source bucket objects. '),
      ),
    ]),
  }),
  v.description(
    'Optional configuration to replicate existing source bucket objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-what-is-isnot-replicated.html#existing-object-replication">Replicating Existing Objects</a> in the <i>Amazon S3 User Guide</i>. ',
  ),
)

export type ExistingObjectReplication = v.InferOutput<typeof ExistingObjectReplicationSchema>

export const StorageClassSchema = v.picklist([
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

export type StorageClass = v.InferOutput<typeof StorageClassSchema>

export const OwnerOverrideSchema = v.literal('Destination')

export type OwnerOverride = v.InferOutput<typeof OwnerOverrideSchema>

export const AccessControlTranslationSchema = v.pipe(
  v.object({
    Owner: v.intersect([
      OwnerOverrideSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the replica ownership. For default and valid values, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTreplication.html">PUT bucket replication</a> in the <i>Amazon S3 API Reference</i>.',
        ),
      ),
    ]),
  }),
  v.description('A container for information about access control for replicas.'),
)

export type AccessControlTranslation = v.InferOutput<typeof AccessControlTranslationSchema>

export const ReplicaKmsKeyIDSchema = v.string()

export type ReplicaKmsKeyID = v.InferOutput<typeof ReplicaKmsKeyIDSchema>

export const EncryptionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ReplicaKmsKeyID: v.intersect([
        ReplicaKmsKeyIDSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the ID (Key ARN or Alias ARN) of the customer managed Amazon Web Services KMS key stored in Amazon Web Services Key Management Service (KMS) for the destination bucket. Amazon S3 uses this key to encrypt replica objects. Amazon S3 only supports symmetric encryption KMS keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Asymmetric keys in Amazon Web Services KMS</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies encryption-related information for an Amazon S3 bucket that is a destination for replicated objects.',
  ),
)

export type EncryptionConfiguration = v.InferOutput<typeof EncryptionConfigurationSchema>

export const ReplicationTimeStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type ReplicationTimeStatus = v.InferOutput<typeof ReplicationTimeStatusSchema>

export const MinutesSchema = v.pipe(v.number(), v.integer())

export type Minutes = v.InferOutput<typeof MinutesSchema>

export const ReplicationTimeValueSchema = v.pipe(
  v.partial(
    v.object({
      Minutes: v.intersect([
        MinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Contains an integer specifying time in minutes. </p> <p> Valid value: 15</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' A container specifying the time value for S3 Replication Time Control (S3 RTC) and replication metrics <code>EventThreshold</code>. ',
  ),
)

export type ReplicationTimeValue = v.InferOutput<typeof ReplicationTimeValueSchema>

export const ReplicationTimeSchema = v.pipe(
  v.object({
    Status: v.intersect([
      ReplicationTimeStatusSchema,
      v.pipe(v.any(), v.description(' Specifies whether the replication time is enabled. ')),
    ]),
    Time: v.intersect([
      ReplicationTimeValueSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A container specifying the time by which replication should be complete for all objects and operations on objects. ',
        ),
      ),
    ]),
  }),
  v.description(
    ' A container specifying S3 Replication Time Control (S3 RTC) related information, including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a <code>Metrics</code> block. ',
  ),
)

export type ReplicationTime = v.InferOutput<typeof ReplicationTimeSchema>

export const MetricsStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type MetricsStatus = v.InferOutput<typeof MetricsStatusSchema>

export const MetricsSchema = v.pipe(
  v.object({
    Status: v.intersect([
      MetricsStatusSchema,
      v.pipe(v.any(), v.description(' Specifies whether the replication metrics are enabled. ')),
    ]),
    EventThreshold: v.optional(
      v.intersect([
        ReplicationTimeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A container specifying the time threshold for emitting the <code>s3:Replication:OperationMissedThreshold</code> event. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' A container specifying replication metrics-related settings enabling replication metrics and events.',
  ),
)

export type Metrics = v.InferOutput<typeof MetricsSchema>

export const DestinationSchema = v.pipe(
  v.object({
    Bucket: v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (ARN) of the bucket where you want Amazon S3 to store the results.',
        ),
      ),
    ]),
    Account: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Destination bucket owner account ID. In a cross-account scenario, if you direct Amazon S3 to change replica ownership to the Amazon Web Services account that owns the destination bucket by specifying the <code>AccessControlTranslation</code> property, this is the account ID of the destination bucket owner. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-change-owner.html">Replication Additional Configuration: Changing the Replica Owner</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
    ),
    StorageClass: v.optional(
      v.intersect([
        StorageClassSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The storage class to use when replicating objects, such as S3 Standard or reduced redundancy. By default, Amazon S3 uses the storage class of the source object to create the object replica. </p> <p>For valid values, see the <code>StorageClass</code> element of the <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTreplication.html">PUT Bucket replication</a> action in the <i>Amazon S3 API Reference</i>.</p>',
          ),
        ),
      ]),
    ),
    AccessControlTranslation: v.optional(
      v.intersect([
        AccessControlTranslationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify this only in a cross-account scenario (where source and destination bucket owners are not the same), and you want to change replica ownership to the Amazon Web Services account that owns the destination bucket. If this is not specified in the replication configuration, the replicas are owned by same Amazon Web Services account that owns the source object.',
          ),
        ),
      ]),
    ),
    EncryptionConfiguration: v.optional(
      v.intersect([
        EncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container that provides information about encryption. If <code>SourceSelectionCriteria</code> is specified, you must specify this element.',
          ),
        ),
      ]),
    ),
    ReplicationTime: v.optional(
      v.intersect([
        ReplicationTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A container specifying S3 Replication Time Control (S3 RTC), including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a <code>Metrics</code> block. ',
          ),
        ),
      ]),
    ),
    Metrics: v.optional(
      v.intersect([
        MetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A container specifying replication metrics-related settings enabling replication metrics and events. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies information about where to publish analysis or configuration results for an Amazon S3 bucket and S3 Replication Time Control (S3 RTC).',
  ),
)

export type Destination = v.InferOutput<typeof DestinationSchema>

export const DeleteMarkerReplicationStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type DeleteMarkerReplicationStatus = v.InferOutput<
  typeof DeleteMarkerReplicationStatusSchema
>

export const DeleteMarkerReplicationSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        DeleteMarkerReplicationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether to replicate delete markers.</p> <note> <p>Indicates whether to replicate delete markers.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Specifies whether Amazon S3 replicates delete markers. If you specify a <code>Filter</code> in your replication configuration, you must also include a <code>DeleteMarkerReplication</code> element. If your <code>Filter</code> includes a <code>Tag</code> element, the <code>DeleteMarkerReplication</code> <code>Status</code> must be set to Disabled, because Amazon S3 does not support replicating delete markers for tag-based rules. For an example configuration, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-config-min-rule-config">Basic Rule Configuration</a>. </p> <p>For more information about delete marker replication, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/delete-marker-replication.html">Basic Rule Configuration</a>. </p> <note> <p>If you are using an earlier version of the replication configuration, Amazon S3 handles replication of delete markers differently. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-backward-compat-considerations">Backward Compatibility</a>.</p> </note>',
  ),
)

export type DeleteMarkerReplication = v.InferOutput<typeof DeleteMarkerReplicationSchema>

export const ReplicationRuleSchema = v.pipe(
  v.object({
    ID: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the rule. The maximum value is 255 characters.'),
        ),
      ]),
    ),
    Priority: v.optional(
      v.intersect([
        PrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The priority indicates which rule has precedence whenever two or more replication rules conflict. Amazon S3 will attempt to replicate objects according to all replication rules. However, if there are two or more rules with the same destination bucket, then objects will be replicated according to the rule with the highest priority. The higher the number, the higher the priority. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication.html">Replication</a> in the <i>Amazon S3 User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    Prefix: v.optional(
      v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object key name prefix that identifies the object or objects to which the rule applies. The maximum prefix length is 1,024 characters. To include all objects in a bucket, specify an empty string. </p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    Filter: v.optional(ReplicationRuleFilterSchema),
    Status: v.intersect([
      ReplicationRuleStatusSchema,
      v.pipe(v.any(), v.description('Specifies whether the rule is enabled.')),
    ]),
    SourceSelectionCriteria: v.optional(
      v.intersect([
        SourceSelectionCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects. Currently, Amazon S3 supports only the filter that you can specify for objects created with server-side encryption using a customer managed key stored in Amazon Web Services Key Management Service (SSE-KMS).',
          ),
        ),
      ]),
    ),
    ExistingObjectReplication: v.optional(
      v.intersect([
        ExistingObjectReplicationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional configuration to replicate existing source bucket objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-what-is-isnot-replicated.html#existing-object-replication">Replicating Existing Objects</a> in the <i>Amazon S3 User Guide</i>. ',
          ),
        ),
      ]),
    ),
    Destination: v.intersect([
      DestinationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container for information about the replication destination and its configurations including enabling the S3 Replication Time Control (S3 RTC).',
        ),
      ),
    ]),
    DeleteMarkerReplication: v.optional(DeleteMarkerReplicationSchema),
  }),
  v.description('Specifies which Amazon S3 objects to replicate and where to store the replicas.'),
)

export type ReplicationRule = v.InferOutput<typeof ReplicationRuleSchema>

export const ReplicationRulesSchema = v.array(ReplicationRuleSchema)

export type ReplicationRules = v.InferOutput<typeof ReplicationRulesSchema>

export const ReplicationConfigurationSchema = v.pipe(
  v.object({
    Role: v.intersect([
      RoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that Amazon S3 assumes when replicating objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-how-setup.html">How to Set Up Replication</a> in the <i>Amazon S3 User Guide</i>.',
        ),
      ),
    ]),
    Rules: v.intersect([
      ReplicationRulesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container for one or more replication rules. A replication configuration must have at least one rule and can contain a maximum of 1,000 rules. ',
        ),
      ),
    ]),
  }),
  v.description(
    'A container for replication rules. You can add up to 1,000 rules. The maximum size of a replication configuration is 2 MB.',
  ),
)

export type ReplicationConfiguration = v.InferOutput<typeof ReplicationConfigurationSchema>

export const GetBucketReplicationOutputSchema = v.pipe(
  v.partial(v.object({ ReplicationConfiguration: ReplicationConfigurationSchema })),
  v.metadata({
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
  }),
)

export type GetBucketReplicationOutput = v.InferOutput<typeof GetBucketReplicationOutputSchema>

export const PayerSchema = v.picklist(['Requester', 'BucketOwner'])

export type Payer = v.InferOutput<typeof PayerSchema>

export const GetBucketRequestPaymentOutputSchema = v.pipe(
  v.partial(
    v.object({
      Payer: v.intersect([
        PayerSchema,
        v.pipe(v.any(), v.description('Specifies who pays for the download and request fees.')),
      ]),
    }),
  ),
  v.metadata({ examples: [{ Payer: 'BucketOwner' }] }),
)

export type GetBucketRequestPaymentOutput = v.InferOutput<
  typeof GetBucketRequestPaymentOutputSchema
>

export const GetBucketTaggingOutputSchema = v.pipe(
  v.object({
    TagSet: v.intersect([TagSetSchema, v.pipe(v.any(), v.description('Contains the tag set.'))]),
  }),
  v.metadata({
    examples: [
      {
        TagSet: [
          { Key: 'key1', Value: 'value1' },
          { Key: 'key2', Value: 'value2' },
        ],
      },
    ],
  }),
)

export type GetBucketTaggingOutput = v.InferOutput<typeof GetBucketTaggingOutputSchema>

export const BucketVersioningStatusSchema = v.picklist(['Enabled', 'Suspended'])

export type BucketVersioningStatus = v.InferOutput<typeof BucketVersioningStatusSchema>

export const MFADeleteStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type MFADeleteStatus = v.InferOutput<typeof MFADeleteStatusSchema>

export const GetBucketVersioningOutputSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        BucketVersioningStatusSchema,
        v.pipe(v.any(), v.description('The versioning state of the bucket.')),
      ]),
      MFADelete: v.intersect([
        MFADeleteStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether MFA delete is enabled in the bucket versioning configuration. This element is only returned if the bucket has been configured with MFA delete. If the bucket has never been so configured, this element is not returned.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{ MFADelete: 'Disabled', Status: 'Enabled' }] }),
)

export type GetBucketVersioningOutput = v.InferOutput<typeof GetBucketVersioningOutputSchema>

export const HostNameSchema = v.string()

export type HostName = v.InferOutput<typeof HostNameSchema>

export const ProtocolSchema = v.picklist(['http', 'https'])

export type Protocol = v.InferOutput<typeof ProtocolSchema>

export const RedirectAllRequestsToSchema = v.pipe(
  v.object({
    HostName: v.intersect([
      HostNameSchema,
      v.pipe(v.any(), v.description('Name of the host where requests are redirected.')),
    ]),
    Protocol: v.optional(
      v.intersect([
        ProtocolSchema,
        v.pipe(
          v.any(),
          v.description(
            'Protocol to use when redirecting requests. The default is the protocol that is used in the original request.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies the redirect behavior of all requests to a website endpoint of an Amazon S3 bucket.',
  ),
)

export type RedirectAllRequestsTo = v.InferOutput<typeof RedirectAllRequestsToSchema>

export const SuffixSchema = v.string()

export type Suffix = v.InferOutput<typeof SuffixSchema>

export const IndexDocumentSchema = v.pipe(
  v.object({
    Suffix: v.intersect([
      SuffixSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A suffix that is appended to a request that is for a directory on the website endpoint (for example,if the suffix is index.html and you make a request to samplebucket/images/ the data that is returned will be for the object with the key name images/index.html) The suffix must not be empty and must not include a slash character.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
        ),
      ),
    ]),
  }),
  v.description('Container for the <code>Suffix</code> element.'),
)

export type IndexDocument = v.InferOutput<typeof IndexDocumentSchema>

export const ErrorDocumentSchema = v.pipe(
  v.object({
    Key: v.intersect([
      ObjectKeySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The object key name to use when a 4XX class error occurs.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
        ),
      ),
    ]),
  }),
  v.description('The error information.'),
)

export type ErrorDocument = v.InferOutput<typeof ErrorDocumentSchema>

export const HttpErrorCodeReturnedEqualsSchema = v.string()

export type HttpErrorCodeReturnedEquals = v.InferOutput<typeof HttpErrorCodeReturnedEqualsSchema>

export const KeyPrefixEqualsSchema = v.string()

export type KeyPrefixEquals = v.InferOutput<typeof KeyPrefixEqualsSchema>

export const ConditionSchema = v.pipe(
  v.partial(
    v.object({
      HttpErrorCodeReturnedEquals: v.intersect([
        HttpErrorCodeReturnedEqualsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HTTP error code when the redirect is applied. In the event of an error, if the error code equals this value, then the specified redirect is applied. Required when parent element <code>Condition</code> is specified and sibling <code>KeyPrefixEquals</code> is not specified. If both are specified, then both must be true for the redirect to be applied.',
          ),
        ),
      ]),
      KeyPrefixEquals: v.intersect([
        KeyPrefixEqualsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The object key name prefix when the redirect is applied. For example, to redirect requests for <code>ExamplePage.html</code>, the key prefix will be <code>ExamplePage.html</code>. To redirect request for all pages with the prefix <code>docs/</code>, the key prefix will be <code>/docs</code>, which identifies all objects in the <code>docs/</code> folder. Required when the parent element <code>Condition</code> is specified and sibling <code>HttpErrorCodeReturnedEquals</code> is not specified. If both conditions are specified, both must be true for the redirect to be applied.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A container for describing a condition that must be met for the specified redirect to apply. For example, 1. If request is for pages in the <code>/docs</code> folder, redirect to the <code>/documents</code> folder. 2. If request results in HTTP error 4xx, redirect request to another host where you might process the error.',
  ),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const HttpRedirectCodeSchema = v.string()

export type HttpRedirectCode = v.InferOutput<typeof HttpRedirectCodeSchema>

export const ReplaceKeyPrefixWithSchema = v.string()

export type ReplaceKeyPrefixWith = v.InferOutput<typeof ReplaceKeyPrefixWithSchema>

export const ReplaceKeyWithSchema = v.string()

export type ReplaceKeyWith = v.InferOutput<typeof ReplaceKeyWithSchema>

export const RedirectSchema = v.pipe(
  v.partial(
    v.object({
      HostName: v.intersect([
        HostNameSchema,
        v.pipe(v.any(), v.description('The host name to use in the redirect request.')),
      ]),
      HttpRedirectCode: v.intersect([
        HttpRedirectCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HTTP redirect code to use on the response. Not required if one of the siblings is present.',
          ),
        ),
      ]),
      Protocol: v.intersect([
        ProtocolSchema,
        v.pipe(
          v.any(),
          v.description(
            'Protocol to use when redirecting requests. The default is the protocol that is used in the original request.',
          ),
        ),
      ]),
      ReplaceKeyPrefixWith: v.intersect([
        ReplaceKeyPrefixWithSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The object key prefix to use in the redirect request. For example, to redirect requests for all pages with prefix <code>docs/</code> (objects in the <code>docs/</code> folder) to <code>documents/</code>, you can set a condition block with <code>KeyPrefixEquals</code> set to <code>docs/</code> and in the Redirect set <code>ReplaceKeyPrefixWith</code> to <code>/documents</code>. Not required if one of the siblings is present. Can be present only if <code>ReplaceKeyWith</code> is not provided.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
          ),
        ),
      ]),
      ReplaceKeyWith: v.intersect([
        ReplaceKeyWithSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The specific object key to use in the redirect request. For example, redirect request to <code>error.html</code>. Not required if one of the siblings is present. Can be present only if <code>ReplaceKeyPrefixWith</code> is not provided.</p> <important> <p>Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML related object key constraints</a>.</p> </important>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies how requests are redirected. In the event of an error, you can specify a different error code to return.',
  ),
)

export type Redirect = v.InferOutput<typeof RedirectSchema>

export const RoutingRuleSchema = v.pipe(
  v.object({
    Condition: v.optional(
      v.intersect([
        ConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container for describing a condition that must be met for the specified redirect to apply. For example, 1. If request is for pages in the <code>/docs</code> folder, redirect to the <code>/documents</code> folder. 2. If request results in HTTP error 4xx, redirect request to another host where you might process the error.',
          ),
        ),
      ]),
    ),
    Redirect: v.intersect([
      RedirectSchema,
      v.pipe(
        v.any(),
        v.description(
          'Container for redirect information. You can redirect requests to another host, to another page, or with another protocol. In the event of an error, you can specify a different error code to return.',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies the redirect behavior and when a redirect is applied. For more information about routing rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/how-to-page-redirect.html#advanced-conditional-redirects">Configuring advanced conditional redirects</a> in the <i>Amazon S3 User Guide</i>.',
  ),
)

export type RoutingRule = v.InferOutput<typeof RoutingRuleSchema>

export const RoutingRulesSchema = v.array(v.intersect([RoutingRuleSchema, v.any()]))

export type RoutingRules = v.InferOutput<typeof RoutingRulesSchema>

export const GetBucketWebsiteOutputSchema = v.pipe(
  v.partial(
    v.object({
      RedirectAllRequestsTo: v.intersect([
        RedirectAllRequestsToSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the redirect behavior of all requests to a website endpoint of an Amazon S3 bucket.',
          ),
        ),
      ]),
      IndexDocument: v.intersect([
        IndexDocumentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the index document for the website (for example <code>index.html</code>).',
          ),
        ),
      ]),
      ErrorDocument: v.intersect([
        ErrorDocumentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The object key name of the website error document to use for 4XX class errors.',
          ),
        ),
      ]),
      RoutingRules: v.intersect([
        RoutingRulesSchema,
        v.pipe(
          v.any(),
          v.description('Rules that define when a redirect is applied and the redirect behavior.'),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [{ ErrorDocument: { Key: 'error.html' }, IndexDocument: { Suffix: 'index.html' } }],
  }),
)

export type GetBucketWebsiteOutput = v.InferOutput<typeof GetBucketWebsiteOutputSchema>

export const BodySchema = v.string()

export type Body = v.InferOutput<typeof BodySchema>

export const MetadataSchema = v.record(v.string(), MetadataValueSchema)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const GetObjectOutputSchema = v.pipe(
  v.partial(
    v.object({
      Body: v.intersect([BodySchema, v.pipe(v.any(), v.description('Object data.'))]),
      Metadata: v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description('A map of metadata to store with the object in S3.')),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetObjectOutput = v.InferOutput<typeof GetObjectOutputSchema>

export const NoSuchKeySchema = v.any()

export type NoSuchKey = v.InferOutput<typeof NoSuchKeySchema>

export const InvalidObjectStateSchema = v.any()

export type InvalidObjectState = v.InferOutput<typeof InvalidObjectStateSchema>

export const GetObjectAclOutputSchema = v.pipe(
  v.partial(
    v.object({
      Owner: v.intersect([
        OwnerSchema,
        v.pipe(v.any(), v.description(" Container for the bucket owner's display name and ID.")),
      ]),
      Grants: v.intersect([GrantsSchema, v.pipe(v.any(), v.description('A list of grants.'))]),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetObjectAclOutput = v.InferOutput<typeof GetObjectAclOutputSchema>

export const ChecksumSchema = v.pipe(
  v.partial(
    v.object({
      ChecksumCRC32: v.intersect([
        ChecksumCRC32Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumCRC32C: v.intersect([
        ChecksumCRC32CSchema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumSHA1: v.intersect([
        ChecksumSHA1Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumSHA256: v.intersect([
        ChecksumSHA256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains all the possible checksum or digest values for an object.'),
)

export type Checksum = v.InferOutput<typeof ChecksumSchema>

export const PartsCountSchema = v.pipe(v.number(), v.integer())

export type PartsCount = v.InferOutput<typeof PartsCountSchema>

export const PartNumberMarkerSchema = v.pipe(v.number(), v.integer())

export type PartNumberMarker = v.InferOutput<typeof PartNumberMarkerSchema>

export const NextPartNumberMarkerSchema = v.pipe(v.number(), v.integer())

export type NextPartNumberMarker = v.InferOutput<typeof NextPartNumberMarkerSchema>

export const MaxPartsSchema = v.pipe(v.number(), v.integer())

export type MaxParts = v.InferOutput<typeof MaxPartsSchema>

export const IsTruncatedSchema = v.boolean()

export type IsTruncated = v.InferOutput<typeof IsTruncatedSchema>

export const SizeSchema = v.pipe(v.number(), v.integer())

export type Size = v.InferOutput<typeof SizeSchema>

export const ObjectPartSchema = v.pipe(
  v.partial(
    v.object({
      PartNumber: v.intersect([
        PartNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The part number identifying the part. This value is a positive integer between 1 and 10,000.',
          ),
        ),
      ]),
      Size: v.intersect([
        SizeSchema,
        v.pipe(v.any(), v.description('The size of the uploaded part in bytes.')),
      ]),
      ChecksumCRC32: v.intersect([
        ChecksumCRC32Schema,
        v.pipe(
          v.any(),
          v.description(
            'This header can be used as a data integrity check to verify that the data received is the same data that was originally sent. This header specifies the base64-encoded, 32-bit CRC32 checksum of the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html">Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumCRC32C: v.intersect([
        ChecksumCRC32CSchema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumSHA1: v.intersect([
        ChecksumSHA1Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumSHA256: v.intersect([
        ChecksumSHA256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A container for elements related to an individual part.'),
)

export type ObjectPart = v.InferOutput<typeof ObjectPartSchema>

export const PartsListSchema = v.array(ObjectPartSchema)

export type PartsList = v.InferOutput<typeof PartsListSchema>

export const GetObjectAttributesPartsSchema = v.pipe(
  v.partial(
    v.object({
      TotalPartsCount: v.intersect([
        PartsCountSchema,
        v.pipe(v.any(), v.description('The total number of parts.')),
      ]),
      PartNumberMarker: v.intersect([
        PartNumberMarkerSchema,
        v.pipe(v.any(), v.description('The marker for the current part.')),
      ]),
      NextPartNumberMarker: v.intersect([
        NextPartNumberMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When a list is truncated, this element specifies the last part in the list, as well as the value to use for the <code>PartNumberMarker</code> request parameter in a subsequent request.',
          ),
        ),
      ]),
      MaxParts: v.intersect([
        MaxPartsSchema,
        v.pipe(v.any(), v.description('The maximum number of parts allowed in the response.')),
      ]),
      IsTruncated: v.intersect([
        IsTruncatedSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the returned list of parts is truncated. A value of <code>true</code> indicates that the list was truncated. A list can be truncated if the number of parts exceeds the limit returned in the <code>MaxParts</code> element.',
          ),
        ),
      ]),
      Parts: v.intersect([
        PartsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container for elements related to a particular part. A response can contain zero or more <code>Parts</code> elements.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A collection of parts associated with a multipart upload.'),
)

export type GetObjectAttributesParts = v.InferOutput<typeof GetObjectAttributesPartsSchema>

export const ObjectSizeSchema = v.pipe(v.number(), v.integer())

export type ObjectSize = v.InferOutput<typeof ObjectSizeSchema>

export const GetObjectAttributesOutputSchema = v.partial(
  v.object({
    ETag: v.intersect([
      ETagSchema,
      v.pipe(
        v.any(),
        v.description(
          'An ETag is an opaque identifier assigned by a web server to a specific version of a resource found at a URL.',
        ),
      ),
    ]),
    Checksum: v.intersect([
      ChecksumSchema,
      v.pipe(v.any(), v.description('The checksum or digest of the object.')),
    ]),
    ObjectParts: v.intersect([
      GetObjectAttributesPartsSchema,
      v.pipe(v.any(), v.description('A collection of parts associated with a multipart upload.')),
    ]),
    StorageClass: v.intersect([
      StorageClassSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Provides the storage class information of the object. Amazon S3 returns this header for all objects except for S3 Standard storage class objects.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/storage-class-intro.html">Storage Classes</a>.</p>',
        ),
      ),
    ]),
    ObjectSize: v.intersect([
      ObjectSizeSchema,
      v.pipe(v.any(), v.description('The size of the object in bytes.')),
    ]),
  }),
)

export type GetObjectAttributesOutput = v.InferOutput<typeof GetObjectAttributesOutputSchema>

export const ObjectAttributesSchema = v.picklist([
  'ETag',
  'Checksum',
  'ObjectParts',
  'StorageClass',
  'ObjectSize',
])

export type ObjectAttributes = v.InferOutput<typeof ObjectAttributesSchema>

export const ObjectLockLegalHoldStatusSchema = v.picklist(['ON', 'OFF'])

export type ObjectLockLegalHoldStatus = v.InferOutput<typeof ObjectLockLegalHoldStatusSchema>

export const ObjectLockLegalHoldSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        ObjectLockLegalHoldStatusSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the specified object has a legal hold in place.'),
        ),
      ]),
    }),
  ),
  v.description('A legal hold configuration for an object.'),
)

export type ObjectLockLegalHold = v.InferOutput<typeof ObjectLockLegalHoldSchema>

export const GetObjectLegalHoldOutputSchema = v.partial(
  v.object({
    LegalHold: v.intersect([
      ObjectLockLegalHoldSchema,
      v.pipe(v.any(), v.description('The current legal hold status for the specified object.')),
    ]),
  }),
)

export type GetObjectLegalHoldOutput = v.InferOutput<typeof GetObjectLegalHoldOutputSchema>

export const ObjectLockEnabledSchema = v.literal('Enabled')

export type ObjectLockEnabled = v.InferOutput<typeof ObjectLockEnabledSchema>

export const ObjectLockRetentionModeSchema = v.picklist(['GOVERNANCE', 'COMPLIANCE'])

export type ObjectLockRetentionMode = v.InferOutput<typeof ObjectLockRetentionModeSchema>

export const YearsSchema = v.pipe(v.number(), v.integer())

export type Years = v.InferOutput<typeof YearsSchema>

export const DefaultRetentionSchema = v.pipe(
  v.partial(
    v.object({
      Mode: v.intersect([
        ObjectLockRetentionModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default Object Lock retention mode you want to apply to new objects placed in the specified bucket. Must be used with either <code>Days</code> or <code>Years</code>.',
          ),
        ),
      ]),
      Days: v.intersect([
        DaysSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of days that you want to specify for the default retention period. Must be used with <code>Mode</code>.',
          ),
        ),
      ]),
      Years: v.intersect([
        YearsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of years that you want to specify for the default retention period. Must be used with <code>Mode</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The container element for specifying the default Object Lock retention settings for new objects placed in the specified bucket.</p> <note> <ul> <li> <p>The <code>DefaultRetention</code> settings require both a mode and a period.</p> </li> <li> <p>The <code>DefaultRetention</code> period can be either <code>Days</code> or <code>Years</code> but you must select one. You cannot specify <code>Days</code> and <code>Years</code> at the same time.</p> </li> </ul> </note>',
  ),
)

export type DefaultRetention = v.InferOutput<typeof DefaultRetentionSchema>

export const ObjectLockRuleSchema = v.pipe(
  v.partial(
    v.object({
      DefaultRetention: v.intersect([
        DefaultRetentionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default Object Lock retention mode and period that you want to apply to new objects placed in the specified bucket. Bucket settings require both a mode and a period. The period can be either <code>Days</code> or <code>Years</code> but you must select one. You cannot specify <code>Days</code> and <code>Years</code> at the same time.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The container element for an Object Lock rule.'),
)

export type ObjectLockRule = v.InferOutput<typeof ObjectLockRuleSchema>

export const ObjectLockConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ObjectLockEnabled: v.intersect([
        ObjectLockEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether this bucket has an Object Lock configuration enabled. Enable <code>ObjectLockEnabled</code> when you apply <code>ObjectLockConfiguration</code> to a bucket. ',
          ),
        ),
      ]),
      Rule: v.intersect([
        ObjectLockRuleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the Object Lock rule for the specified object. Enable the this rule when you apply <code>ObjectLockConfiguration</code> to a bucket. Bucket settings require both a mode and a period. The period can be either <code>Days</code> or <code>Years</code> but you must select one. You cannot specify <code>Days</code> and <code>Years</code> at the same time.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The container element for Object Lock configuration parameters.'),
)

export type ObjectLockConfiguration = v.InferOutput<typeof ObjectLockConfigurationSchema>

export const GetObjectLockConfigurationOutputSchema = v.partial(
  v.object({
    ObjectLockConfiguration: v.intersect([
      ObjectLockConfigurationSchema,
      v.pipe(v.any(), v.description("The specified bucket's Object Lock configuration.")),
    ]),
  }),
)

export type GetObjectLockConfigurationOutput = v.InferOutput<
  typeof GetObjectLockConfigurationOutputSchema
>

export const ObjectLockRetentionSchema = v.pipe(
  v.partial(
    v.object({
      Mode: v.intersect([
        ObjectLockRetentionModeSchema,
        v.pipe(v.any(), v.description('Indicates the Retention mode for the specified object.')),
      ]),
      RetainUntilDate: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date on which this Object Lock Retention will expire.')),
      ]),
    }),
  ),
  v.description('A Retention configuration for an object.'),
)

export type ObjectLockRetention = v.InferOutput<typeof ObjectLockRetentionSchema>

export const GetObjectRetentionOutputSchema = v.partial(
  v.object({
    Retention: v.intersect([
      ObjectLockRetentionSchema,
      v.pipe(v.any(), v.description("The container element for an object's retention settings.")),
    ]),
  }),
)

export type GetObjectRetentionOutput = v.InferOutput<typeof GetObjectRetentionOutputSchema>

export const GetObjectTaggingOutputSchema = v.pipe(
  v.object({
    TagSet: v.intersect([TagSetSchema, v.pipe(v.any(), v.description('Contains the tag set.'))]),
  }),
  v.metadata({
    examples: [
      {
        TagSet: [
          { Key: 'Key4', Value: 'Value4' },
          { Key: 'Key3', Value: 'Value3' },
        ],
        VersionId: 'null',
      },
    ],
  }),
)

export type GetObjectTaggingOutput = v.InferOutput<typeof GetObjectTaggingOutputSchema>

export const GetObjectTorrentOutputSchema = v.pipe(
  v.partial(
    v.object({
      Body: v.intersect([
        BodySchema,
        v.pipe(
          v.any(),
          v.description('A Bencoded dictionary as defined by the BitTorrent specification'),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{}] }),
)

export type GetObjectTorrentOutput = v.InferOutput<typeof GetObjectTorrentOutputSchema>

export const SettingSchema = v.boolean()

export type Setting = v.InferOutput<typeof SettingSchema>

export const PublicAccessBlockConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      BlockPublicAcls: v.intersect([
        SettingSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether Amazon S3 should block public access control lists (ACLs) for this bucket and objects in this bucket. Setting this element to <code>TRUE</code> causes the following behavior:</p> <ul> <li> <p>PUT Bucket ACL and PUT Object ACL calls fail if the specified ACL is public.</p> </li> <li> <p>PUT Object calls fail if the request includes a public ACL.</p> </li> <li> <p>PUT Bucket calls fail if the request includes a public ACL.</p> </li> </ul> <p>Enabling this setting doesn't affect existing policies or ACLs.</p>",
          ),
        ),
      ]),
      IgnorePublicAcls: v.intersect([
        SettingSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether Amazon S3 should ignore public ACLs for this bucket and objects in this bucket. Setting this element to <code>TRUE</code> causes Amazon S3 to ignore all public ACLs on this bucket and objects in this bucket.</p> <p>Enabling this setting doesn't affect the persistence of any existing ACLs and doesn't prevent new public ACLs from being set.</p>",
          ),
        ),
      ]),
      BlockPublicPolicy: v.intersect([
        SettingSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether Amazon S3 should block public bucket policies for this bucket. Setting this element to <code>TRUE</code> causes Amazon S3 to reject calls to PUT Bucket policy if the specified bucket policy allows public access. </p> <p>Enabling this setting doesn't affect existing bucket policies.</p>",
          ),
        ),
      ]),
      RestrictPublicBuckets: v.intersect([
        SettingSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether Amazon S3 should restrict public bucket policies for this bucket. Setting this element to <code>TRUE</code> restricts access to this bucket to only Amazon Web Service principals and authorized users within this account if the bucket has a public policy.</p> <p>Enabling this setting doesn't affect previously stored bucket policies, except that public and cross-account access within any public bucket policy, including non-public delegation to specific accounts, is blocked.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The PublicAccessBlock configuration that you want to apply to this Amazon S3 bucket. You can enable the configuration options in any combination. For more information about when Amazon S3 considers a bucket or object public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>. ',
  ),
)

export type PublicAccessBlockConfiguration = v.InferOutput<
  typeof PublicAccessBlockConfigurationSchema
>

export const GetPublicAccessBlockOutputSchema = v.partial(
  v.object({
    PublicAccessBlockConfiguration: v.intersect([
      PublicAccessBlockConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>PublicAccessBlock</code> configuration currently in effect for this Amazon S3 bucket.',
        ),
      ),
    ]),
  }),
)

export type GetPublicAccessBlockOutput = v.InferOutput<typeof GetPublicAccessBlockOutputSchema>

export const NoSuchBucketSchema = v.any()

export type NoSuchBucket = v.InferOutput<typeof NoSuchBucketSchema>

export const HeadObjectOutputSchema = v.pipe(
  v.partial(
    v.object({
      Metadata: v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description('A map of metadata to store with the object in S3.')),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type HeadObjectOutput = v.InferOutput<typeof HeadObjectOutputSchema>

export const TokenSchema = v.string()

export type Token = v.InferOutput<typeof TokenSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const AnalyticsConfigurationListSchema = v.array(AnalyticsConfigurationSchema)

export type AnalyticsConfigurationList = v.InferOutput<typeof AnalyticsConfigurationListSchema>

export const ListBucketAnalyticsConfigurationsOutputSchema = v.partial(
  v.object({
    IsTruncated: v.intersect([
      IsTruncatedSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the returned list of analytics configurations is complete. A value of true indicates that the list is not complete and the NextContinuationToken will be provided for a subsequent request.',
        ),
      ),
    ]),
    ContinuationToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker that is used as a starting point for this analytics configuration list response. This value is present if it was sent in the request.',
        ),
      ),
    ]),
    NextContinuationToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <code>NextContinuationToken</code> is sent when <code>isTruncated</code> is true, which indicates that there are more analytics configurations to list. The next request must include this <code>NextContinuationToken</code>. The token is obfuscated and is not a usable value.',
        ),
      ),
    ]),
    AnalyticsConfigurationList: v.intersect([
      AnalyticsConfigurationListSchema,
      v.pipe(v.any(), v.description('The list of analytics configurations for a bucket.')),
    ]),
  }),
)

export type ListBucketAnalyticsConfigurationsOutput = v.InferOutput<
  typeof ListBucketAnalyticsConfigurationsOutputSchema
>

export const IntelligentTieringConfigurationListSchema = v.array(
  IntelligentTieringConfigurationSchema,
)

export type IntelligentTieringConfigurationList = v.InferOutput<
  typeof IntelligentTieringConfigurationListSchema
>

export const ListBucketIntelligentTieringConfigurationsOutputSchema = v.partial(
  v.object({
    IsTruncated: v.intersect([
      IsTruncatedSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the returned list of analytics configurations is complete. A value of <code>true</code> indicates that the list is not complete and the <code>NextContinuationToken</code> will be provided for a subsequent request.',
        ),
      ),
    ]),
    ContinuationToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>ContinuationToken</code> that represents a placeholder from where this request should begin.',
        ),
      ),
    ]),
    NextContinuationToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker used to continue this inventory configuration listing. Use the <code>NextContinuationToken</code> from this response to continue the listing in a subsequent request. The continuation token is an opaque value that Amazon S3 understands.',
        ),
      ),
    ]),
    IntelligentTieringConfigurationList: v.intersect([
      IntelligentTieringConfigurationListSchema,
      v.pipe(
        v.any(),
        v.description('The list of S3 Intelligent-Tiering configurations for a bucket.'),
      ),
    ]),
  }),
)

export type ListBucketIntelligentTieringConfigurationsOutput = v.InferOutput<
  typeof ListBucketIntelligentTieringConfigurationsOutputSchema
>

export const InventoryConfigurationListSchema = v.array(InventoryConfigurationSchema)

export type InventoryConfigurationList = v.InferOutput<typeof InventoryConfigurationListSchema>

export const ListBucketInventoryConfigurationsOutputSchema = v.partial(
  v.object({
    ContinuationToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If sent in the request, the marker that is used as a starting point for this inventory configuration list response.',
        ),
      ),
    ]),
    InventoryConfigurationList: v.intersect([
      InventoryConfigurationListSchema,
      v.pipe(v.any(), v.description('The list of inventory configurations for a bucket.')),
    ]),
    IsTruncated: v.intersect([
      IsTruncatedSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tells whether the returned list of inventory configurations is complete. A value of true indicates that the list is not complete and the NextContinuationToken is provided for a subsequent request.',
        ),
      ),
    ]),
    NextContinuationToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker used to continue this inventory configuration listing. Use the <code>NextContinuationToken</code> from this response to continue the listing in a subsequent request. The continuation token is an opaque value that Amazon S3 understands.',
        ),
      ),
    ]),
  }),
)

export type ListBucketInventoryConfigurationsOutput = v.InferOutput<
  typeof ListBucketInventoryConfigurationsOutputSchema
>

export const MetricsConfigurationListSchema = v.array(MetricsConfigurationSchema)

export type MetricsConfigurationList = v.InferOutput<typeof MetricsConfigurationListSchema>

export const ListBucketMetricsConfigurationsOutputSchema = v.partial(
  v.object({
    IsTruncated: v.intersect([
      IsTruncatedSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the returned list of metrics configurations is complete. A value of true indicates that the list is not complete and the NextContinuationToken will be provided for a subsequent request.',
        ),
      ),
    ]),
    ContinuationToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker that is used as a starting point for this metrics configuration list response. This value is present if it was sent in the request.',
        ),
      ),
    ]),
    NextContinuationToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker used to continue a metrics configuration listing that has been truncated. Use the <code>NextContinuationToken</code> from a previously truncated list response to continue the listing. The continuation token is an opaque value that Amazon S3 understands.',
        ),
      ),
    ]),
    MetricsConfigurationList: v.intersect([
      MetricsConfigurationListSchema,
      v.pipe(v.any(), v.description('The list of metrics configurations for a bucket.')),
    ]),
  }),
)

export type ListBucketMetricsConfigurationsOutput = v.InferOutput<
  typeof ListBucketMetricsConfigurationsOutputSchema
>

export const CreationDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreationDate = v.InferOutput<typeof CreationDateSchema>

export const BucketSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        BucketNameSchema,
        v.pipe(v.any(), v.description('The name of the bucket.')),
      ]),
      CreationDate: v.intersect([
        CreationDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Date the bucket was created. This date can change when making changes to your bucket, such as editing its bucket policy.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' In terms of implementation, a Bucket is a resource. An Amazon S3 bucket name is globally unique, and the namespace is shared by all Amazon Web Services accounts. ',
  ),
)

export type Bucket = v.InferOutput<typeof BucketSchema>

export const BucketsSchema = v.array(v.intersect([BucketSchema, v.any()]))

export type Buckets = v.InferOutput<typeof BucketsSchema>

export const ListBucketsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Buckets: v.intersect([
        BucketsSchema,
        v.pipe(v.any(), v.description('The list of buckets owned by the requester.')),
      ]),
      Owner: v.intersect([
        OwnerSchema,
        v.pipe(v.any(), v.description('The owner of the buckets listed.')),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ListBucketsOutput = v.InferOutput<typeof ListBucketsOutputSchema>

export const KeyMarkerSchema = v.string()

export type KeyMarker = v.InferOutput<typeof KeyMarkerSchema>

export const UploadIdMarkerSchema = v.string()

export type UploadIdMarker = v.InferOutput<typeof UploadIdMarkerSchema>

export const NextKeyMarkerSchema = v.string()

export type NextKeyMarker = v.InferOutput<typeof NextKeyMarkerSchema>

export const DelimiterSchema = v.string()

export type Delimiter = v.InferOutput<typeof DelimiterSchema>

export const NextUploadIdMarkerSchema = v.string()

export type NextUploadIdMarker = v.InferOutput<typeof NextUploadIdMarkerSchema>

export const MaxUploadsSchema = v.pipe(v.number(), v.integer())

export type MaxUploads = v.InferOutput<typeof MaxUploadsSchema>

export const InitiatedSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Initiated = v.InferOutput<typeof InitiatedSchema>

export const InitiatorSchema = v.pipe(
  v.partial(
    v.object({
      ID: v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the principal is an Amazon Web Services account, it provides the Canonical User ID. If the principal is an IAM User, it provides a user ARN value.',
          ),
        ),
      ]),
      DisplayName: v.intersect([
        DisplayNameSchema,
        v.pipe(v.any(), v.description('Name of the Principal.')),
      ]),
    }),
  ),
  v.description('Container element that identifies who initiated the multipart upload. '),
)

export type Initiator = v.InferOutput<typeof InitiatorSchema>

export const ChecksumAlgorithmSchema = v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])

export type ChecksumAlgorithm = v.InferOutput<typeof ChecksumAlgorithmSchema>

export const MultipartUploadSchema = v.pipe(
  v.partial(
    v.object({
      UploadId: v.intersect([
        MultipartUploadIdSchema,
        v.pipe(v.any(), v.description('Upload ID that identifies the multipart upload.')),
      ]),
      Key: v.intersect([
        ObjectKeySchema,
        v.pipe(
          v.any(),
          v.description('Key of the object for which the multipart upload was initiated.'),
        ),
      ]),
      Initiated: v.intersect([
        InitiatedSchema,
        v.pipe(
          v.any(),
          v.description('Date and time at which the multipart upload was initiated.'),
        ),
      ]),
      StorageClass: v.intersect([
        StorageClassSchema,
        v.pipe(v.any(), v.description('The class of storage used to store the object.')),
      ]),
      Owner: v.intersect([
        OwnerSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the owner of the object that is part of the multipart upload. '),
        ),
      ]),
      Initiator: v.intersect([
        InitiatorSchema,
        v.pipe(v.any(), v.description('Identifies who initiated the multipart upload.')),
      ]),
      ChecksumAlgorithm: v.intersect([
        ChecksumAlgorithmSchema,
        v.pipe(
          v.any(),
          v.description('The algorithm that was used to create a checksum of the object.'),
        ),
      ]),
    }),
  ),
  v.description('Container for the <code>MultipartUpload</code> for the Amazon S3 object.'),
)

export type MultipartUpload = v.InferOutput<typeof MultipartUploadSchema>

export const MultipartUploadListSchema = v.array(MultipartUploadSchema)

export type MultipartUploadList = v.InferOutput<typeof MultipartUploadListSchema>

export const CommonPrefixSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(v.any(), v.description('Container for the specified common prefix.')),
      ]),
    }),
  ),
  v.description(
    'Container for all (if there are any) keys between Prefix and the next occurrence of the string specified by a delimiter. CommonPrefixes lists keys that act like subdirectories in the directory specified by Prefix. For example, if the prefix is notes/ and the delimiter is a slash (/) as in notes/summer/july, the common prefix is notes/summer/. ',
  ),
)

export type CommonPrefix = v.InferOutput<typeof CommonPrefixSchema>

export const CommonPrefixListSchema = v.array(CommonPrefixSchema)

export type CommonPrefixList = v.InferOutput<typeof CommonPrefixListSchema>

export const EncodingTypeSchema = v.pipe(
  v.literal('url'),
  v.description(
    'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
  ),
)

export type EncodingType = v.InferOutput<typeof EncodingTypeSchema>

export const ListMultipartUploadsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Bucket: v.intersect([
        BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the bucket to which the multipart upload was initiated. Does not return the access point ARN or access point alias if used.',
          ),
        ),
      ]),
      KeyMarker: v.intersect([
        KeyMarkerSchema,
        v.pipe(v.any(), v.description('The key at or after which the listing began.')),
      ]),
      UploadIdMarker: v.intersect([
        UploadIdMarkerSchema,
        v.pipe(v.any(), v.description('Upload ID after which listing began.')),
      ]),
      NextKeyMarker: v.intersect([
        NextKeyMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When a list is truncated, this element specifies the value that should be used for the key-marker request parameter in a subsequent request.',
          ),
        ),
      ]),
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'When a prefix is provided in the request, this field contains the specified prefix. The result contains only keys starting with the specified prefix.',
          ),
        ),
      ]),
      Delimiter: v.intersect([
        DelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            "Contains the delimiter you specified in the request. If you don't specify a delimiter in your request, this element is absent from the response.",
          ),
        ),
      ]),
      NextUploadIdMarker: v.intersect([
        NextUploadIdMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When a list is truncated, this element specifies the value that should be used for the <code>upload-id-marker</code> request parameter in a subsequent request.',
          ),
        ),
      ]),
      MaxUploads: v.intersect([
        MaxUploadsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of multipart uploads that could have been included in the response.',
          ),
        ),
      ]),
      IsTruncated: v.intersect([
        IsTruncatedSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the returned list of multipart uploads is truncated. A value of true indicates that the list was truncated. The list can be truncated if the number of multipart uploads exceeds the limit allowed or specified by max uploads.',
          ),
        ),
      ]),
      Uploads: v.intersect([
        MultipartUploadListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Container for elements related to a particular multipart upload. A response can contain zero or more <code>Upload</code> elements.',
          ),
        ),
      ]),
      CommonPrefixes: v.intersect([
        CommonPrefixListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you specify a delimiter in the request, then the result returns each distinct key prefix containing the delimiter in a <code>CommonPrefixes</code> element. The distinct key prefixes are returned in the <code>Prefix</code> child element.',
          ),
        ),
      ]),
      EncodingType: v.intersect([
        EncodingTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Encoding type used by Amazon S3 to encode object keys in the response.</p> <p>If you specify the <code>encoding-type</code> request parameter, Amazon S3 includes this element in the response, and returns encoded key name values in the following response elements:</p> <p> <code>Delimiter</code>, <code>KeyMarker</code>, <code>Prefix</code>, <code>NextKeyMarker</code>, <code>Key</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ListMultipartUploadsOutput = v.InferOutput<typeof ListMultipartUploadsOutputSchema>

export const VersionIdMarkerSchema = v.string()

export type VersionIdMarker = v.InferOutput<typeof VersionIdMarkerSchema>

export const NextVersionIdMarkerSchema = v.string()

export type NextVersionIdMarker = v.InferOutput<typeof NextVersionIdMarkerSchema>

export const ChecksumAlgorithmListSchema = v.array(ChecksumAlgorithmSchema)

export type ChecksumAlgorithmList = v.InferOutput<typeof ChecksumAlgorithmListSchema>

export const ObjectVersionStorageClassSchema = v.literal('STANDARD')

export type ObjectVersionStorageClass = v.InferOutput<typeof ObjectVersionStorageClassSchema>

export const IsLatestSchema = v.boolean()

export type IsLatest = v.InferOutput<typeof IsLatestSchema>

export const IsRestoreInProgressSchema = v.boolean()

export type IsRestoreInProgress = v.InferOutput<typeof IsRestoreInProgressSchema>

export const RestoreExpiryDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type RestoreExpiryDate = v.InferOutput<typeof RestoreExpiryDateSchema>

export const RestoreStatusSchema = v.pipe(
  v.partial(
    v.object({
      IsRestoreInProgress: v.intersect([
        IsRestoreInProgressSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether the object is currently being restored. If the object restoration is in progress, the header returns the value <code>TRUE</code>. For example:</p> <p> <code>x-amz-optional-object-attributes: IsRestoreInProgress="true"</code> </p> <p>If the object restoration has completed, the header returns the value <code>FALSE</code>. For example:</p> <p> <code>x-amz-optional-object-attributes: IsRestoreInProgress="false", RestoreExpiryDate="2012-12-21T00:00:00.000Z"</code> </p> <p>If the object hasn\'t been restored, there is no header response.</p>',
          ),
        ),
      ]),
      RestoreExpiryDate: v.intersect([
        RestoreExpiryDateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates when the restored copy will expire. This value is populated only if the object has already been restored. For example:</p> <p> <code>x-amz-optional-object-attributes: IsRestoreInProgress="false", RestoreExpiryDate="2012-12-21T00:00:00.000Z"</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the restoration status of an object. Objects in certain storage classes must be restored before they can be retrieved. For more information about these storage classes and how to work with archived objects, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/archived-objects.html"> Working with archived objects</a> in the <i>Amazon S3 User Guide</i>.',
  ),
)

export type RestoreStatus = v.InferOutput<typeof RestoreStatusSchema>

export const ObjectVersionSchema = v.pipe(
  v.partial(
    v.object({
      ETag: v.intersect([
        ETagSchema,
        v.pipe(
          v.any(),
          v.description('The entity tag is an MD5 hash of that version of the object.'),
        ),
      ]),
      ChecksumAlgorithm: v.intersect([
        ChecksumAlgorithmListSchema,
        v.pipe(
          v.any(),
          v.description('The algorithm that was used to create a checksum of the object.'),
        ),
      ]),
      Size: v.intersect([
        SizeSchema,
        v.pipe(v.any(), v.description('Size in bytes of the object.')),
      ]),
      StorageClass: v.intersect([
        ObjectVersionStorageClassSchema,
        v.pipe(v.any(), v.description('The class of storage used to store the object.')),
      ]),
      Key: v.intersect([ObjectKeySchema, v.pipe(v.any(), v.description('The object key.'))]),
      VersionId: v.intersect([
        ObjectVersionIdSchema,
        v.pipe(v.any(), v.description('Version ID of an object.')),
      ]),
      IsLatest: v.intersect([
        IsLatestSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the object is (true) or is not (false) the latest version of an object.',
          ),
        ),
      ]),
      LastModified: v.intersect([
        LastModifiedSchema,
        v.pipe(v.any(), v.description('Date and time the object was last modified.')),
      ]),
      Owner: v.intersect([
        OwnerSchema,
        v.pipe(v.any(), v.description('Specifies the owner of the object.')),
      ]),
      RestoreStatus: v.intersect([
        RestoreStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the restoration status of an object. Objects in certain storage classes must be restored before they can be retrieved. For more information about these storage classes and how to work with archived objects, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/archived-objects.html"> Working with archived objects</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The version of an object.'),
)

export type ObjectVersion = v.InferOutput<typeof ObjectVersionSchema>

export const ObjectVersionListSchema = v.array(ObjectVersionSchema)

export type ObjectVersionList = v.InferOutput<typeof ObjectVersionListSchema>

export const DeleteMarkerEntrySchema = v.pipe(
  v.partial(
    v.object({
      Owner: v.intersect([
        OwnerSchema,
        v.pipe(v.any(), v.description('The account that created the delete marker.&gt;')),
      ]),
      Key: v.intersect([ObjectKeySchema, v.pipe(v.any(), v.description('The object key.'))]),
      VersionId: v.intersect([
        ObjectVersionIdSchema,
        v.pipe(v.any(), v.description('Version ID of an object.')),
      ]),
      IsLatest: v.intersect([
        IsLatestSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the object is (true) or is not (false) the latest version of an object.',
          ),
        ),
      ]),
      LastModified: v.intersect([
        LastModifiedSchema,
        v.pipe(v.any(), v.description('Date and time the object was last modified.')),
      ]),
    }),
  ),
  v.description('Information about the delete marker.'),
)

export type DeleteMarkerEntry = v.InferOutput<typeof DeleteMarkerEntrySchema>

export const DeleteMarkersSchema = v.array(DeleteMarkerEntrySchema)

export type DeleteMarkers = v.InferOutput<typeof DeleteMarkersSchema>

export const MaxKeysSchema = v.pipe(v.number(), v.integer())

export type MaxKeys = v.InferOutput<typeof MaxKeysSchema>

export const ListObjectVersionsOutputSchema = v.pipe(
  v.partial(
    v.object({
      IsTruncated: v.intersect([
        IsTruncatedSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether Amazon S3 returned all of the results that satisfied the search criteria. If your results were truncated, you can make a follow-up paginated request by using the <code>NextKeyMarker</code> and <code>NextVersionIdMarker</code> response parameters as a starting place in another request to return the rest of the results.',
          ),
        ),
      ]),
      KeyMarker: v.intersect([
        KeyMarkerSchema,
        v.pipe(v.any(), v.description('Marks the last key returned in a truncated response.')),
      ]),
      VersionIdMarker: v.intersect([
        VersionIdMarkerSchema,
        v.pipe(
          v.any(),
          v.description('Marks the last version of the key returned in a truncated response.'),
        ),
      ]),
      NextKeyMarker: v.intersect([
        NextKeyMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When the number of responses exceeds the value of <code>MaxKeys</code>, <code>NextKeyMarker</code> specifies the first key not returned that satisfies the search criteria. Use this value for the key-marker request parameter in a subsequent request.',
          ),
        ),
      ]),
      NextVersionIdMarker: v.intersect([
        NextVersionIdMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When the number of responses exceeds the value of <code>MaxKeys</code>, <code>NextVersionIdMarker</code> specifies the first object version not returned that satisfies the search criteria. Use this value for the <code>version-id-marker</code> request parameter in a subsequent request.',
          ),
        ),
      ]),
      Versions: v.intersect([
        ObjectVersionListSchema,
        v.pipe(v.any(), v.description('Container for version information.')),
      ]),
      DeleteMarkers: v.intersect([
        DeleteMarkersSchema,
        v.pipe(v.any(), v.description('Container for an object that is a delete marker.')),
      ]),
      Name: v.intersect([BucketNameSchema, v.pipe(v.any(), v.description('The bucket name.'))]),
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description('Selects objects that start with the value supplied by this parameter.'),
        ),
      ]),
      Delimiter: v.intersect([
        DelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The delimiter grouping the included keys. A delimiter is a character that you specify to group keys. All keys that contain the same string between the prefix and the first occurrence of the delimiter are grouped under a single result element in <code>CommonPrefixes</code>. These groups are counted as one result against the <code>max-keys</code> limitation. These keys are not returned elsewhere in the response.',
          ),
        ),
      ]),
      MaxKeys: v.intersect([
        MaxKeysSchema,
        v.pipe(v.any(), v.description('Specifies the maximum number of objects to return.')),
      ]),
      CommonPrefixes: v.intersect([
        CommonPrefixListSchema,
        v.pipe(
          v.any(),
          v.description(
            'All of the keys rolled up into a common prefix count as a single return when calculating the number of returns.',
          ),
        ),
      ]),
      EncodingType: v.intersect([
        EncodingTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Encoding type used by Amazon S3 to encode object key names in the XML response.</p> <p>If you specify the <code>encoding-type</code> request parameter, Amazon S3 includes this element in the response, and returns encoded key name values in the following response elements:</p> <p> <code>KeyMarker, NextKeyMarker, Prefix, Key</code>, and <code>Delimiter</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ListObjectVersionsOutput = v.InferOutput<typeof ListObjectVersionsOutputSchema>

export const OptionalObjectAttributesSchema = v.literal('RestoreStatus')

export type OptionalObjectAttributes = v.InferOutput<typeof OptionalObjectAttributesSchema>

export const MarkerSchema = v.string()

export type Marker = v.InferOutput<typeof MarkerSchema>

export const NextMarkerSchema = v.string()

export type NextMarker = v.InferOutput<typeof NextMarkerSchema>

export const ObjectStorageClassSchema = v.picklist([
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

export type ObjectStorageClass = v.InferOutput<typeof ObjectStorageClassSchema>

export const ObjectSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        ObjectKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The name that you assign to an object. You use the object key to retrieve the object.',
          ),
        ),
      ]),
      LastModified: v.intersect([
        LastModifiedSchema,
        v.pipe(v.any(), v.description('Creation date of the object.')),
      ]),
      ETag: v.intersect([
        ETagSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The entity tag is a hash of the object. The ETag reflects changes only to the contents of an object, not its metadata. The ETag may or may not be an MD5 digest of the object data. Whether or not it is depends on how the object was created and how it is encrypted as described below:</p> <ul> <li> <p>Objects created by the PUT Object, POST Object, or Copy operation, or through the Amazon Web Services Management Console, and are encrypted by SSE-S3 or plaintext, have ETags that are an MD5 digest of their object data.</p> </li> <li> <p>Objects created by the PUT Object, POST Object, or Copy operation, or through the Amazon Web Services Management Console, and are encrypted by SSE-C or SSE-KMS, have ETags that are not an MD5 digest of their object data.</p> </li> <li> <p>If an object is created by either the Multipart Upload or Part Copy operation, the ETag is not an MD5 digest, regardless of the method of encryption. If an object is larger than 16 MB, the Amazon Web Services Management Console will upload or copy that object as a Multipart Upload, and therefore the ETag will not be an MD5 digest.</p> </li> </ul>',
          ),
        ),
      ]),
      ChecksumAlgorithm: v.intersect([
        ChecksumAlgorithmListSchema,
        v.pipe(
          v.any(),
          v.description('The algorithm that was used to create a checksum of the object.'),
        ),
      ]),
      Size: v.intersect([
        SizeSchema,
        v.pipe(v.any(), v.description('Size in bytes of the object')),
      ]),
      StorageClass: v.intersect([
        ObjectStorageClassSchema,
        v.pipe(v.any(), v.description('The class of storage used to store the object.')),
      ]),
      Owner: v.intersect([OwnerSchema, v.pipe(v.any(), v.description('The owner of the object'))]),
      RestoreStatus: v.intersect([
        RestoreStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the restoration status of an object. Objects in certain storage classes must be restored before they can be retrieved. For more information about these storage classes and how to work with archived objects, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/archived-objects.html"> Working with archived objects</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object consists of data and its descriptive metadata.'),
)

export type Object = v.InferOutput<typeof ObjectSchema>

export const ObjectListSchema = v.array(ObjectSchema)

export type ObjectList = v.InferOutput<typeof ObjectListSchema>

export const ListObjectsOutputSchema = v.pipe(
  v.partial(
    v.object({
      IsTruncated: v.intersect([
        IsTruncatedSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether Amazon S3 returned all of the results that satisfied the search criteria.',
          ),
        ),
      ]),
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates where in the bucket listing begins. Marker is included in the response if it was sent with the request.',
          ),
        ),
      ]),
      NextMarker: v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When the response is truncated (the <code>IsTruncated</code> element value in the response is <code>true</code>), you can use the key name in this field as the <code>marker</code> parameter in the subsequent request to get the next set of objects. Amazon S3 lists objects in alphabetical order. </p> <note> <p>This element is returned only if you have the <code>delimiter</code> request parameter specified. If the response does not include the <code>NextMarker</code> element and it is truncated, you can use the value of the last <code>Key</code> element in the response as the <code>marker</code> parameter in the subsequent request to get the next set of object keys.</p> </note>',
          ),
        ),
      ]),
      Contents: v.intersect([
        ObjectListSchema,
        v.pipe(v.any(), v.description('Metadata about each object returned.')),
      ]),
      Name: v.intersect([BucketNameSchema, v.pipe(v.any(), v.description('The bucket name.'))]),
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(v.any(), v.description('Keys that begin with the indicated prefix.')),
      ]),
      Delimiter: v.intersect([
        DelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            'Causes keys that contain the same string between the prefix and the first occurrence of the delimiter to be rolled up into a single result element in the <code>CommonPrefixes</code> collection. These rolled-up keys are not returned elsewhere in the response. Each rolled-up result counts as only one return against the <code>MaxKeys</code> value.',
          ),
        ),
      ]),
      MaxKeys: v.intersect([
        MaxKeysSchema,
        v.pipe(v.any(), v.description('The maximum number of keys returned in the response body.')),
      ]),
      CommonPrefixes: v.intersect([
        CommonPrefixListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>All of the keys (up to 1,000) rolled up in a common prefix count as a single return when calculating the number of returns. </p> <p>A response can contain <code>CommonPrefixes</code> only if you specify a delimiter.</p> <p> <code>CommonPrefixes</code> contains all (if there are any) keys between <code>Prefix</code> and the next occurrence of the string specified by the delimiter.</p> <p> <code>CommonPrefixes</code> lists keys that act like subdirectories in the directory specified by <code>Prefix</code>.</p> <p>For example, if the prefix is <code>notes/</code> and the delimiter is a slash (<code>/</code>), as in <code>notes/summer/july</code>, the common prefix is <code>notes/summer/</code>. All of the keys that roll up into a common prefix count as a single return when calculating the number of returns.</p>',
          ),
        ),
      ]),
      EncodingType: v.intersect([
        EncodingTypeSchema,
        v.pipe(
          v.any(),
          v.description('Encoding type used by Amazon S3 to encode object keys in the response.'),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ListObjectsOutput = v.InferOutput<typeof ListObjectsOutputSchema>

export const KeyCountSchema = v.pipe(v.number(), v.integer())

export type KeyCount = v.InferOutput<typeof KeyCountSchema>

export const StartAfterSchema = v.string()

export type StartAfter = v.InferOutput<typeof StartAfterSchema>

export const ListObjectsV2OutputSchema = v.pipe(
  v.partial(
    v.object({
      IsTruncated: v.intersect([
        IsTruncatedSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to <code>false</code> if all of the results were returned. Set to <code>true</code> if more keys are available to return. If the number of results exceeds that specified by <code>MaxKeys</code>, all of the results might not be returned.',
          ),
        ),
      ]),
      Contents: v.intersect([
        ObjectListSchema,
        v.pipe(v.any(), v.description('Metadata about each object returned.')),
      ]),
      Name: v.intersect([
        BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The bucket name.</p> <p>When using this action with an access point, you must direct requests to the access point hostname. The access point hostname takes the form <i>AccessPointName</i>-<i>AccountId</i>.s3-accesspoint.<i>Region</i>.amazonaws.com. When using this action with an access point through the Amazon Web Services SDKs, you provide the access point ARN in place of the bucket name. For more information about access point ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-access-points.html">Using access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>When you use this action with Amazon S3 on Outposts, you must direct requests to the S3 on Outposts hostname. The S3 on Outposts hostname takes the form <code> <i>AccessPointName</i>-<i>AccountId</i>.<i>outpostID</i>.s3-outposts.<i>Region</i>.amazonaws.com</code>. When you use this action with S3 on Outposts through the Amazon Web Services SDKs, you provide the Outposts access point ARN in place of the bucket name. For more information about S3 on Outposts ARNs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3onOutposts.html">What is S3 on Outposts?</a> in the <i>Amazon S3 User Guide</i>.</p>',
          ),
        ),
      ]),
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(v.any(), v.description(' Keys that begin with the indicated prefix.')),
      ]),
      Delimiter: v.intersect([
        DelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            'Causes keys that contain the same string between the <code>prefix</code> and the first occurrence of the delimiter to be rolled up into a single result element in the <code>CommonPrefixes</code> collection. These rolled-up keys are not returned elsewhere in the response. Each rolled-up result counts as only one return against the <code>MaxKeys</code> value.',
          ),
        ),
      ]),
      MaxKeys: v.intersect([
        MaxKeysSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets the maximum number of keys returned in the response. By default, the action returns up to 1,000 key names. The response might contain fewer keys but will never contain more.',
          ),
        ),
      ]),
      CommonPrefixes: v.intersect([
        CommonPrefixListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>All of the keys (up to 1,000) rolled up into a common prefix count as a single return when calculating the number of returns.</p> <p>A response can contain <code>CommonPrefixes</code> only if you specify a delimiter.</p> <p> <code>CommonPrefixes</code> contains all (if there are any) keys between <code>Prefix</code> and the next occurrence of the string specified by a delimiter.</p> <p> <code>CommonPrefixes</code> lists keys that act like subdirectories in the directory specified by <code>Prefix</code>.</p> <p>For example, if the prefix is <code>notes/</code> and the delimiter is a slash (<code>/</code>) as in <code>notes/summer/july</code>, the common prefix is <code>notes/summer/</code>. All of the keys that roll up into a common prefix count as a single return when calculating the number of returns. </p>',
          ),
        ),
      ]),
      EncodingType: v.intersect([
        EncodingTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Encoding type used by Amazon S3 to encode object key names in the XML response.</p> <p>If you specify the <code>encoding-type</code> request parameter, Amazon S3 includes this element in the response, and returns encoded key name values in the following response elements:</p> <p> <code>Delimiter, Prefix, Key,</code> and <code>StartAfter</code>.</p>',
          ),
        ),
      ]),
      KeyCount: v.intersect([
        KeyCountSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <code>KeyCount</code> is the number of keys returned with this request. <code>KeyCount</code> will always be less than or equal to the <code>MaxKeys</code> field. For example, if you ask for 50 keys, your result will include 50 keys or fewer.',
          ),
        ),
      ]),
      ContinuationToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If <code>ContinuationToken</code> was sent with the request, it is included in the response.',
          ),
        ),
      ]),
      NextContinuationToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <code>NextContinuationToken</code> is sent when <code>isTruncated</code> is true, which means there are more keys in the bucket that can be listed. The next list requests to Amazon S3 can be continued with this <code>NextContinuationToken</code>. <code>NextContinuationToken</code> is obfuscated and is not a real key',
          ),
        ),
      ]),
      StartAfter: v.intersect([
        StartAfterSchema,
        v.pipe(
          v.any(),
          v.description('If StartAfter was sent with the request, it is included in the response.'),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ListObjectsV2Output = v.InferOutput<typeof ListObjectsV2OutputSchema>

export const PartSchema = v.pipe(
  v.partial(
    v.object({
      PartNumber: v.intersect([
        PartNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'Part number identifying the part. This is a positive integer between 1 and 10,000.',
          ),
        ),
      ]),
      LastModified: v.intersect([
        LastModifiedSchema,
        v.pipe(v.any(), v.description('Date and time at which the part was uploaded.')),
      ]),
      ETag: v.intersect([
        ETagSchema,
        v.pipe(v.any(), v.description('Entity tag returned when the part was uploaded.')),
      ]),
      Size: v.intersect([
        SizeSchema,
        v.pipe(v.any(), v.description('Size in bytes of the uploaded part data.')),
      ]),
      ChecksumCRC32: v.intersect([
        ChecksumCRC32Schema,
        v.pipe(
          v.any(),
          v.description(
            'This header can be used as a data integrity check to verify that the data received is the same data that was originally sent. This header specifies the base64-encoded, 32-bit CRC32 checksum of the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html">Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumCRC32C: v.intersect([
        ChecksumCRC32CSchema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumSHA1: v.intersect([
        ChecksumSHA1Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumSHA256: v.intersect([
        ChecksumSHA256Schema,
        v.pipe(
          v.any(),
          v.description(
            'This header can be used as a data integrity check to verify that the data received is the same data that was originally sent. This header specifies the base64-encoded, 256-bit SHA-256 digest of the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html">Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Container for elements related to a part.'),
)

export type Part = v.InferOutput<typeof PartSchema>

export const PartsSchema = v.array(PartSchema)

export type Parts = v.InferOutput<typeof PartsSchema>

export const ListPartsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Bucket: v.intersect([
        BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the bucket to which the multipart upload was initiated. Does not return the access point ARN or access point alias if used.',
          ),
        ),
      ]),
      Key: v.intersect([
        ObjectKeySchema,
        v.pipe(v.any(), v.description('Object key for which the multipart upload was initiated.')),
      ]),
      UploadId: v.intersect([
        MultipartUploadIdSchema,
        v.pipe(
          v.any(),
          v.description('Upload ID identifying the multipart upload whose parts are being listed.'),
        ),
      ]),
      PartNumberMarker: v.intersect([
        PartNumberMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When a list is truncated, this element specifies the last part in the list, as well as the value to use for the part-number-marker request parameter in a subsequent request.',
          ),
        ),
      ]),
      NextPartNumberMarker: v.intersect([
        NextPartNumberMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When a list is truncated, this element specifies the last part in the list, as well as the value to use for the <code>part-number-marker</code> request parameter in a subsequent request.',
          ),
        ),
      ]),
      MaxParts: v.intersect([
        MaxPartsSchema,
        v.pipe(
          v.any(),
          v.description('Maximum number of parts that were allowed in the response.'),
        ),
      ]),
      IsTruncated: v.intersect([
        IsTruncatedSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates whether the returned list of parts is truncated. A true value indicates that the list was truncated. A list can be truncated if the number of parts exceeds the limit returned in the MaxParts element.',
          ),
        ),
      ]),
      Parts: v.intersect([
        PartsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Container for elements related to a particular part. A response can contain zero or more <code>Part</code> elements.',
          ),
        ),
      ]),
      Initiator: v.intersect([
        InitiatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Container element that identifies who initiated the multipart upload. If the initiator is an Amazon Web Services account, this element provides the same information as the <code>Owner</code> element. If the initiator is an IAM User, this element provides the user ARN and display name.',
          ),
        ),
      ]),
      Owner: v.intersect([
        OwnerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Container element that identifies the object owner, after the object is created. If multipart upload is initiated by an IAM user, this element provides the parent account ID and display name.',
          ),
        ),
      ]),
      StorageClass: v.intersect([
        StorageClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'Class of storage (STANDARD or REDUCED_REDUNDANCY) used to store the uploaded object.',
          ),
        ),
      ]),
      ChecksumAlgorithm: v.intersect([
        ChecksumAlgorithmSchema,
        v.pipe(
          v.any(),
          v.description('The algorithm that was used to create a checksum of the object.'),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ListPartsOutput = v.InferOutput<typeof ListPartsOutputSchema>

export const MFADeleteSchema = v.picklist(['Enabled', 'Disabled'])

export type MFADelete = v.InferOutput<typeof MFADeleteSchema>

export const PutObjectOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({
    examples: [
      { ETag: '"6805f2cfc46c0f04559748bb039d69ae"', VersionId: 'Kirh.unyZwjQ69YxcQLA8z4F5j3kJJKr' },
    ],
  }),
)

export type PutObjectOutput = v.InferOutput<typeof PutObjectOutputSchema>

export const PutObjectAclOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ examples: [{}] }),
)

export type PutObjectAclOutput = v.InferOutput<typeof PutObjectAclOutputSchema>

export const PutObjectLegalHoldOutputSchema = v.partial(v.object({}))

export type PutObjectLegalHoldOutput = v.InferOutput<typeof PutObjectLegalHoldOutputSchema>

export const PutObjectLockConfigurationOutputSchema = v.partial(v.object({}))

export type PutObjectLockConfigurationOutput = v.InferOutput<
  typeof PutObjectLockConfigurationOutputSchema
>

export const PutObjectRetentionOutputSchema = v.partial(v.object({}))

export type PutObjectRetentionOutput = v.InferOutput<typeof PutObjectRetentionOutputSchema>

export const PutObjectTaggingOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ examples: [{ VersionId: 'null' }] }),
)

export type PutObjectTaggingOutput = v.InferOutput<typeof PutObjectTaggingOutputSchema>

export const RestoreObjectOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ examples: [{}] }),
)

export type RestoreObjectOutput = v.InferOutput<typeof RestoreObjectOutputSchema>

export const TierSchema = v.picklist(['Standard', 'Bulk', 'Expedited'])

export type Tier = v.InferOutput<typeof TierSchema>

export const GlacierJobParametersSchema = v.pipe(
  v.object({
    Tier: v.intersect([
      TierSchema,
      v.pipe(v.any(), v.description('Retrieval tier at which the restore will be processed.')),
    ]),
  }),
  v.description('Container for S3 Glacier job parameters.'),
)

export type GlacierJobParameters = v.InferOutput<typeof GlacierJobParametersSchema>

export const RestoreRequestTypeSchema = v.literal('SELECT')

export type RestoreRequestType = v.InferOutput<typeof RestoreRequestTypeSchema>

export const DescriptionSchema = v.string()

export type Description = v.InferOutput<typeof DescriptionSchema>

export const FileHeaderInfoSchema = v.picklist(['USE', 'IGNORE', 'NONE'])

export type FileHeaderInfo = v.InferOutput<typeof FileHeaderInfoSchema>

export const CommentsSchema = v.string()

export type Comments = v.InferOutput<typeof CommentsSchema>

export const QuoteEscapeCharacterSchema = v.string()

export type QuoteEscapeCharacter = v.InferOutput<typeof QuoteEscapeCharacterSchema>

export const RecordDelimiterSchema = v.string()

export type RecordDelimiter = v.InferOutput<typeof RecordDelimiterSchema>

export const FieldDelimiterSchema = v.string()

export type FieldDelimiter = v.InferOutput<typeof FieldDelimiterSchema>

export const QuoteCharacterSchema = v.string()

export type QuoteCharacter = v.InferOutput<typeof QuoteCharacterSchema>

export const AllowQuotedRecordDelimiterSchema = v.boolean()

export type AllowQuotedRecordDelimiter = v.InferOutput<typeof AllowQuotedRecordDelimiterSchema>

export const CSVInputSchema = v.pipe(
  v.partial(
    v.object({
      FileHeaderInfo: v.intersect([
        FileHeaderInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes the first line of input. Valid values are:</p> <ul> <li> <p> <code>NONE</code>: First line is not a header.</p> </li> <li> <p> <code>IGNORE</code>: First line is a header, but you can\'t use the header values to indicate the column in an expression. You can use column position (such as _1, _2, …) to indicate the column (<code>SELECT s._1 FROM OBJECT s</code>).</p> </li> <li> <p> <code>Use</code>: First line is a header, and you can use the header value to identify a column in an expression (<code>SELECT "name" FROM OBJECT</code>). </p> </li> </ul>',
          ),
        ),
      ]),
      Comments: v.intersect([
        CommentsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A single character used to indicate that a row should be ignored when the character is present at the start of that row. You can specify any character to indicate a comment line. The default character is <code>#</code>.</p> <p>Default: <code>#</code> </p>',
          ),
        ),
      ]),
      QuoteEscapeCharacter: v.intersect([
        QuoteEscapeCharacterSchema,
        v.pipe(
          v.any(),
          v.description(
            'A single character used for escaping the quotation mark character inside an already escaped value. For example, the value <code>""" a , b """</code> is parsed as <code>" a , b "</code>.',
          ),
        ),
      ]),
      RecordDelimiter: v.intersect([
        RecordDelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            'A single character used to separate individual records in the input. Instead of the default value, you can specify an arbitrary delimiter.',
          ),
        ),
      ]),
      FieldDelimiter: v.intersect([
        FieldDelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            'A single character used to separate individual fields in a record. You can specify an arbitrary delimiter.',
          ),
        ),
      ]),
      QuoteCharacter: v.intersect([
        QuoteCharacterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A single character used for escaping when the field delimiter is part of the value. For example, if the value is <code>a, b</code>, Amazon S3 wraps this field value in quotation marks, as follows: <code>" a , b "</code>.</p> <p>Type: String</p> <p>Default: <code>"</code> </p> <p>Ancestors: <code>CSV</code> </p>',
          ),
        ),
      ]),
      AllowQuotedRecordDelimiter: v.intersect([
        AllowQuotedRecordDelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies that CSV field values may contain quoted record delimiters and such records should be allowed. Default value is FALSE. Setting this value to TRUE may lower performance.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes how an uncompressed comma-separated values (CSV)-formatted input object is formatted.',
  ),
)

export type CSVInput = v.InferOutput<typeof CSVInputSchema>

export const CompressionTypeSchema = v.picklist(['NONE', 'GZIP', 'BZIP2'])

export type CompressionType = v.InferOutput<typeof CompressionTypeSchema>

export const JSONTypeSchema = v.picklist(['DOCUMENT', 'LINES'])

export type JSONType = v.InferOutput<typeof JSONTypeSchema>

export const JSONInputSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        JSONTypeSchema,
        v.pipe(v.any(), v.description('The type of JSON. Valid values: Document, Lines.')),
      ]),
    }),
  ),
  v.description("Specifies JSON as object's input serialization format."),
)

export type JSONInput = v.InferOutput<typeof JSONInputSchema>

export const ParquetInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Container for Parquet.'),
)

export type ParquetInput = v.InferOutput<typeof ParquetInputSchema>

export const InputSerializationSchema = v.pipe(
  v.partial(
    v.object({
      CSV: v.intersect([
        CSVInputSchema,
        v.pipe(v.any(), v.description('Describes the serialization of a CSV-encoded object.')),
      ]),
      CompressionType: v.intersect([
        CompressionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies object's compression format. Valid values: NONE, GZIP, BZIP2. Default Value: NONE.",
          ),
        ),
      ]),
      JSON: v.intersect([
        JSONInputSchema,
        v.pipe(v.any(), v.description("Specifies JSON as object's input serialization format.")),
      ]),
      Parquet: v.intersect([
        ParquetInputSchema,
        v.pipe(v.any(), v.description("Specifies Parquet as object's input serialization format.")),
      ]),
    }),
  ),
  v.description('Describes the serialization format of the object.'),
)

export type InputSerialization = v.InferOutput<typeof InputSerializationSchema>

export const ExpressionTypeSchema = v.literal('SQL')

export type ExpressionType = v.InferOutput<typeof ExpressionTypeSchema>

export const ExpressionSchema = v.string()

export type Expression = v.InferOutput<typeof ExpressionSchema>

export const QuoteFieldsSchema = v.picklist(['ALWAYS', 'ASNEEDED'])

export type QuoteFields = v.InferOutput<typeof QuoteFieldsSchema>

export const CSVOutputSchema = v.pipe(
  v.partial(
    v.object({
      QuoteFields: v.intersect([
        QuoteFieldsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether to use quotation marks around output fields. </p> <ul> <li> <p> <code>ALWAYS</code>: Always use quotation marks for output fields.</p> </li> <li> <p> <code>ASNEEDED</code>: Use quotation marks for output fields when needed.</p> </li> </ul>',
          ),
        ),
      ]),
      QuoteEscapeCharacter: v.intersect([
        QuoteEscapeCharacterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The single character used for escaping the quote character inside an already escaped value.',
          ),
        ),
      ]),
      RecordDelimiter: v.intersect([
        RecordDelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            'A single character used to separate individual records in the output. Instead of the default value, you can specify an arbitrary delimiter.',
          ),
        ),
      ]),
      FieldDelimiter: v.intersect([
        FieldDelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value used to separate individual fields in a record. You can specify an arbitrary delimiter.',
          ),
        ),
      ]),
      QuoteCharacter: v.intersect([
        QuoteCharacterSchema,
        v.pipe(
          v.any(),
          v.description(
            'A single character used for escaping when the field delimiter is part of the value. For example, if the value is <code>a, b</code>, Amazon S3 wraps this field value in quotation marks, as follows: <code>" a , b "</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes how uncompressed comma-separated values (CSV)-formatted results are formatted.',
  ),
)

export type CSVOutput = v.InferOutput<typeof CSVOutputSchema>

export const JSONOutputSchema = v.pipe(
  v.partial(
    v.object({
      RecordDelimiter: v.intersect([
        RecordDelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            "The value used to separate individual records in the output. If no value is specified, Amazon S3 uses a newline character ('\\n').",
          ),
        ),
      ]),
    }),
  ),
  v.description("Specifies JSON as request's output serialization format."),
)

export type JSONOutput = v.InferOutput<typeof JSONOutputSchema>

export const OutputSerializationSchema = v.pipe(
  v.partial(
    v.object({
      CSV: v.intersect([
        CSVOutputSchema,
        v.pipe(
          v.any(),
          v.description('Describes the serialization of CSV-encoded Select results.'),
        ),
      ]),
      JSON: v.intersect([
        JSONOutputSchema,
        v.pipe(v.any(), v.description("Specifies JSON as request's output serialization format.")),
      ]),
    }),
  ),
  v.description('Describes how results of the Select job are serialized.'),
)

export type OutputSerialization = v.InferOutput<typeof OutputSerializationSchema>

export const SelectParametersSchema = v.pipe(
  v.object({
    InputSerialization: v.intersect([
      InputSerializationSchema,
      v.pipe(v.any(), v.description('Describes the serialization format of the object.')),
    ]),
    ExpressionType: v.intersect([
      ExpressionTypeSchema,
      v.pipe(v.any(), v.description('The type of the provided expression (for example, SQL).')),
    ]),
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(v.any(), v.description('The expression that is used to query the object.')),
    ]),
    OutputSerialization: v.intersect([
      OutputSerializationSchema,
      v.pipe(v.any(), v.description('Describes how the results of the Select job are serialized.')),
    ]),
  }),
  v.description('Describes the parameters for Select job types.'),
)

export type SelectParameters = v.InferOutput<typeof SelectParametersSchema>

export const LocationPrefixSchema = v.string()

export type LocationPrefix = v.InferOutput<typeof LocationPrefixSchema>

export const KMSContextSchema = v.string()

export type KMSContext = v.InferOutput<typeof KMSContextSchema>

export const EncryptionSchema = v.pipe(
  v.object({
    EncryptionType: v.intersect([
      ServerSideEncryptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The server-side encryption algorithm used when storing job results in Amazon S3 (for example, AES256, <code>aws:kms</code>).',
        ),
      ),
    ]),
    KMSKeyId: v.optional(
      v.intersect([
        SSEKMSKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the encryption type is <code>aws:kms</code>, this optional value specifies the ID of the symmetric encryption customer managed key to use for encryption of job results. Amazon S3 only supports symmetric encryption KMS keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Asymmetric keys in KMS</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    KMSContext: v.optional(
      v.intersect([
        KMSContextSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the encryption type is <code>aws:kms</code>, this optional value can be used to specify the encryption context for the restore results.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the type of server-side encryption used.'),
)

export type Encryption = v.InferOutput<typeof EncryptionSchema>

export const ObjectCannedACLSchema = v.picklist([
  'private',
  'public-read',
  'public-read-write',
  'authenticated-read',
  'aws-exec-read',
  'bucket-owner-read',
  'bucket-owner-full-control',
])

export type ObjectCannedACL = v.InferOutput<typeof ObjectCannedACLSchema>

export const TaggingSchema = v.pipe(
  v.object({
    TagSet: v.intersect([
      TagSetSchema,
      v.pipe(v.any(), v.description('A collection for a set of tags')),
    ]),
  }),
  v.description('Container for <code>TagSet</code> elements.'),
)

export type Tagging = v.InferOutput<typeof TaggingSchema>

export const MetadataKeySchema = v.string()

export type MetadataKey = v.InferOutput<typeof MetadataKeySchema>

export const MetadataEntrySchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([MetadataKeySchema, v.pipe(v.any(), v.description('Name of the object.'))]),
      Value: v.intersect([
        MetadataValueSchema,
        v.pipe(v.any(), v.description('Value of the object.')),
      ]),
    }),
  ),
  v.description('A metadata key-value pair to store with an object.'),
)

export type MetadataEntry = v.InferOutput<typeof MetadataEntrySchema>

export const UserMetadataSchema = v.array(v.intersect([MetadataEntrySchema, v.any()]))

export type UserMetadata = v.InferOutput<typeof UserMetadataSchema>

export const S3LocationSchema = v.pipe(
  v.object({
    BucketName: v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the bucket where the restore results will be placed.'),
      ),
    ]),
    Prefix: v.intersect([
      LocationPrefixSchema,
      v.pipe(
        v.any(),
        v.description('The prefix that is prepended to the restore results for this request.'),
      ),
    ]),
    Encryption: v.optional(EncryptionSchema),
    CannedACL: v.optional(
      v.intersect([
        ObjectCannedACLSchema,
        v.pipe(v.any(), v.description('The canned ACL to apply to the restore results.')),
      ]),
    ),
    AccessControlList: v.optional(
      v.intersect([
        GrantsSchema,
        v.pipe(
          v.any(),
          v.description('A list of grants that control access to the staged results.'),
        ),
      ]),
    ),
    Tagging: v.optional(
      v.intersect([
        TaggingSchema,
        v.pipe(v.any(), v.description('The tag-set that is applied to the restore results.')),
      ]),
    ),
    UserMetadata: v.optional(
      v.intersect([
        UserMetadataSchema,
        v.pipe(
          v.any(),
          v.description('A list of metadata to store with the restore results in S3.'),
        ),
      ]),
    ),
    StorageClass: v.optional(
      v.intersect([
        StorageClassSchema,
        v.pipe(v.any(), v.description('The class of storage used to store the restore results.')),
      ]),
    ),
  }),
  v.description(
    'Describes an Amazon S3 location that will receive the results of the restore request.',
  ),
)

export type S3Location = v.InferOutput<typeof S3LocationSchema>

export const OutputLocationSchema = v.pipe(
  v.partial(
    v.object({
      S3: v.intersect([
        S3LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes an S3 location that will receive the results of the restore request.',
          ),
        ),
      ]),
    }),
  ),
  v.description("Describes the location where the restore job's output is stored."),
)

export type OutputLocation = v.InferOutput<typeof OutputLocationSchema>

export const ObjectAlreadyInActiveTierErrorSchema = v.any()

export type ObjectAlreadyInActiveTierError = v.InferOutput<
  typeof ObjectAlreadyInActiveTierErrorSchema
>

export const RecordsEventSchema = v.pipe(
  v.partial(
    v.object({
      Payload: v.intersect([
        BodySchema,
        v.pipe(v.any(), v.description('The byte array of partial, one or more result records.')),
      ]),
    }),
  ),
  v.description('The container for the records event.'),
)

export type RecordsEvent = v.InferOutput<typeof RecordsEventSchema>

export const BytesScannedSchema = v.pipe(v.number(), v.integer())

export type BytesScanned = v.InferOutput<typeof BytesScannedSchema>

export const BytesProcessedSchema = v.pipe(v.number(), v.integer())

export type BytesProcessed = v.InferOutput<typeof BytesProcessedSchema>

export const BytesReturnedSchema = v.pipe(v.number(), v.integer())

export type BytesReturned = v.InferOutput<typeof BytesReturnedSchema>

export const StatsSchema = v.pipe(
  v.partial(
    v.object({
      BytesScanned: v.intersect([
        BytesScannedSchema,
        v.pipe(v.any(), v.description('The total number of object bytes scanned.')),
      ]),
      BytesProcessed: v.intersect([
        BytesProcessedSchema,
        v.pipe(v.any(), v.description('The total number of uncompressed object bytes processed.')),
      ]),
      BytesReturned: v.intersect([
        BytesReturnedSchema,
        v.pipe(
          v.any(),
          v.description('The total number of bytes of records payload data returned.'),
        ),
      ]),
    }),
  ),
  v.description('Container for the stats details.'),
)

export type Stats = v.InferOutput<typeof StatsSchema>

export const StatsEventSchema = v.pipe(
  v.partial(
    v.object({
      Details: v.intersect([
        StatsSchema,
        v.pipe(v.any(), v.description('The Stats event details.')),
      ]),
    }),
  ),
  v.description('Container for the Stats Event.'),
)

export type StatsEvent = v.InferOutput<typeof StatsEventSchema>

export const ProgressSchema = v.pipe(
  v.partial(
    v.object({
      BytesScanned: v.intersect([
        BytesScannedSchema,
        v.pipe(v.any(), v.description('The current number of object bytes scanned.')),
      ]),
      BytesProcessed: v.intersect([
        BytesProcessedSchema,
        v.pipe(
          v.any(),
          v.description('The current number of uncompressed object bytes processed.'),
        ),
      ]),
      BytesReturned: v.intersect([
        BytesReturnedSchema,
        v.pipe(
          v.any(),
          v.description('The current number of bytes of records payload data returned.'),
        ),
      ]),
    }),
  ),
  v.description('This data type contains information about progress of an operation.'),
)

export type Progress = v.InferOutput<typeof ProgressSchema>

export const ProgressEventSchema = v.pipe(
  v.partial(
    v.object({
      Details: v.intersect([
        ProgressSchema,
        v.pipe(v.any(), v.description('The Progress event details.')),
      ]),
    }),
  ),
  v.description('This data type contains information about the progress event of an operation.'),
)

export type ProgressEvent = v.InferOutput<typeof ProgressEventSchema>

export const ContinuationEventSchema = v.pipe(v.partial(v.object({})), v.description('<p/>'))

export type ContinuationEvent = v.InferOutput<typeof ContinuationEventSchema>

export const EndEventSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A message that indicates the request is complete and no more messages will be sent. You should not assume that the request is complete until the client receives an <code>EndEvent</code>.',
  ),
)

export type EndEvent = v.InferOutput<typeof EndEventSchema>

export const SelectObjectContentEventStreamSchema = v.pipe(
  v.partial(
    v.object({
      Records: v.intersect([
        RecordsEventSchema,
        v.pipe(v.any(), v.description('The Records Event.')),
      ]),
      Stats: v.intersect([StatsEventSchema, v.pipe(v.any(), v.description('The Stats Event.'))]),
      Progress: v.intersect([
        ProgressEventSchema,
        v.pipe(v.any(), v.description('The Progress Event.')),
      ]),
      Cont: v.intersect([
        ContinuationEventSchema,
        v.pipe(v.any(), v.description('The Continuation Event.')),
      ]),
      End: v.intersect([EndEventSchema, v.pipe(v.any(), v.description('The End Event.'))]),
    }),
  ),
  v.description('The container for selecting objects from a content event stream.'),
)

export type SelectObjectContentEventStream = v.InferOutput<
  typeof SelectObjectContentEventStreamSchema
>

export const SelectObjectContentOutputSchema = v.partial(
  v.object({
    Payload: v.intersect([
      SelectObjectContentEventStreamSchema,
      v.pipe(v.any(), v.description('The array of results.')),
    ]),
  }),
)

export type SelectObjectContentOutput = v.InferOutput<typeof SelectObjectContentOutputSchema>

export const EnableRequestProgressSchema = v.boolean()

export type EnableRequestProgress = v.InferOutput<typeof EnableRequestProgressSchema>

export const StartSchema = v.pipe(v.number(), v.integer())

export type Start = v.InferOutput<typeof StartSchema>

export const EndSchema = v.pipe(v.number(), v.integer())

export type End = v.InferOutput<typeof EndSchema>

export const UploadPartOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ examples: [{ ETag: '"d8c2eafd90c266e19ab9dcacc479f8af"' }] }),
)

export type UploadPartOutput = v.InferOutput<typeof UploadPartOutputSchema>

export const CopyPartResultSchema = v.pipe(
  v.partial(
    v.object({
      ETag: v.intersect([ETagSchema, v.pipe(v.any(), v.description('Entity tag of the object.'))]),
      LastModified: v.intersect([
        LastModifiedSchema,
        v.pipe(v.any(), v.description('Date and time at which the object was uploaded.')),
      ]),
      ChecksumCRC32: v.intersect([
        ChecksumCRC32Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 32-bit CRC32 checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumCRC32C: v.intersect([
        ChecksumCRC32CSchema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 32-bit CRC32C checksum of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumSHA1: v.intersect([
        ChecksumSHA1Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 160-bit SHA-1 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      ChecksumSHA256: v.intersect([
        ChecksumSHA256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded, 256-bit SHA-256 digest of the object. This will only be present if it was uploaded with the object. With multipart uploads, this may not be a checksum value of the object. For more information about how checksums are calculated with multipart uploads, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html#large-object-checksums"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Container for all response elements.'),
)

export type CopyPartResult = v.InferOutput<typeof CopyPartResultSchema>

export const UploadPartCopyOutputSchema = v.pipe(
  v.partial(
    v.object({
      CopyPartResult: v.intersect([
        CopyPartResultSchema,
        v.pipe(v.any(), v.description('Container for all response elements.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        CopyPartResult: {
          ETag: '"b0c6f0e7e054ab8fa2536a2677f8734d"',
          LastModified: '2016-12-29T21:24:43.000Z',
        },
      },
    ],
  }),
)

export type UploadPartCopyOutput = v.InferOutput<typeof UploadPartCopyOutputSchema>

export const AbortDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type AbortDate = v.InferOutput<typeof AbortDateSchema>

export const RequestChargedSchema = v.pipe(
  v.literal('requester'),
  v.description(
    'If present, indicates that the requester was successfully charged for the request.',
  ),
)

export type RequestCharged = v.InferOutput<typeof RequestChargedSchema>

export const RequestPayerSchema = v.pipe(
  v.literal('requester'),
  v.description(
    'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
  ),
)

export type RequestPayer = v.InferOutput<typeof RequestPayerSchema>

export const AbortMultipartUploadRequestSchema = v.partial(v.object({}))

export type AbortMultipartUploadRequest = v.InferOutput<typeof AbortMultipartUploadRequestSchema>

export const AbortRuleIdSchema = v.string()

export type AbortRuleId = v.InferOutput<typeof AbortRuleIdSchema>

export const AccelerateConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        BucketAccelerateStatusSchema,
        v.pipe(v.any(), v.description('Specifies the transfer acceleration status of the bucket.')),
      ]),
    }),
  ),
  v.description(
    'Configures the transfer acceleration state for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/transfer-acceleration.html">Amazon S3 Transfer Acceleration</a> in the <i>Amazon S3 User Guide</i>.',
  ),
)

export type AccelerateConfiguration = v.InferOutput<typeof AccelerateConfigurationSchema>

export const AcceptRangesSchema = v.string()

export type AcceptRanges = v.InferOutput<typeof AcceptRangesSchema>

export const AccessControlPolicySchema = v.pipe(
  v.partial(
    v.object({
      Grants: v.intersect([GrantsSchema, v.pipe(v.any(), v.description('A list of grants.'))]),
      Owner: v.intersect([
        OwnerSchema,
        v.pipe(v.any(), v.description("Container for the bucket owner's display name and ID.")),
      ]),
    }),
  ),
  v.description('Contains the elements that set the ACL permissions for an object per grantee.'),
)

export type AccessControlPolicy = v.InferOutput<typeof AccessControlPolicySchema>

export const ArchiveStatusSchema = v.picklist(['ARCHIVE_ACCESS', 'DEEP_ARCHIVE_ACCESS'])

export type ArchiveStatus = v.InferOutput<typeof ArchiveStatusSchema>

export const BucketCannedACLSchema = v.picklist([
  'private',
  'public-read',
  'public-read-write',
  'authenticated-read',
])

export type BucketCannedACL = v.InferOutput<typeof BucketCannedACLSchema>

export const BucketLifecycleConfigurationSchema = v.pipe(
  v.object({
    Rules: v.intersect([
      LifecycleRulesSchema,
      v.pipe(
        v.any(),
        v.description('A lifecycle rule for individual objects in an Amazon S3 bucket.'),
      ),
    ]),
  }),
  v.description(
    'Specifies the lifecycle configuration for objects in an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lifecycle-mgmt.html">Object Lifecycle Management</a> in the <i>Amazon S3 User Guide</i>.',
  ),
)

export type BucketLifecycleConfiguration = v.InferOutput<typeof BucketLifecycleConfigurationSchema>

export const BucketLoggingStatusSchema = v.pipe(
  v.partial(v.object({ LoggingEnabled: LoggingEnabledSchema })),
  v.description('Container for logging status information.'),
)

export type BucketLoggingStatus = v.InferOutput<typeof BucketLoggingStatusSchema>

export const BypassGovernanceRetentionSchema = v.boolean()

export type BypassGovernanceRetention = v.InferOutput<typeof BypassGovernanceRetentionSchema>

export const CORSConfigurationSchema = v.pipe(
  v.object({
    CORSRules: v.intersect([
      CORSRulesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of origins and methods (cross-origin access that you want to allow). You can add up to 100 rules to the configuration.',
        ),
      ),
    ]),
  }),
  v.description(
    'Describes the cross-origin access configuration for objects in an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/cors.html">Enabling Cross-Origin Resource Sharing</a> in the <i>Amazon S3 User Guide</i>.',
  ),
)

export type CORSConfiguration = v.InferOutput<typeof CORSConfigurationSchema>

export const CacheControlSchema = v.string()

export type CacheControl = v.InferOutput<typeof CacheControlSchema>

export const ChecksumModeSchema = v.literal('ENABLED')

export type ChecksumMode = v.InferOutput<typeof ChecksumModeSchema>

export const ExpirationSchema = v.string()

export type Expiration = v.InferOutput<typeof ExpirationSchema>

export const CompletedMultipartUploadSchema = v.pipe(
  v.partial(
    v.object({
      Parts: v.intersect([
        CompletedPartListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Array of CompletedPart data types.</p> <p>If you do not supply a valid <code>Part</code> with your request, the service sends back an HTTP 400 response.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The container for the completed multipart upload details.'),
)

export type CompletedMultipartUpload = v.InferOutput<typeof CompletedMultipartUploadSchema>

export const SSECustomerAlgorithmSchema = v.string()

export type SSECustomerAlgorithm = v.InferOutput<typeof SSECustomerAlgorithmSchema>

export const SSECustomerKeySchema = v.string()

export type SSECustomerKey = v.InferOutput<typeof SSECustomerKeySchema>

export const SSECustomerKeyMD5Schema = v.string()

export type SSECustomerKeyMD5 = v.InferOutput<typeof SSECustomerKeyMD5Schema>

export const CompleteMultipartUploadRequestSchema = v.partial(
  v.object({
    MultipartUpload: v.intersect([
      CompletedMultipartUploadSchema,
      v.pipe(v.any(), v.description('The container for the multipart upload request information.')),
    ]),
  }),
)

export type CompleteMultipartUploadRequest = v.InferOutput<
  typeof CompleteMultipartUploadRequestSchema
>

export const ConfirmRemoveSelfBucketAccessSchema = v.boolean()

export type ConfirmRemoveSelfBucketAccess = v.InferOutput<
  typeof ConfirmRemoveSelfBucketAccessSchema
>

export const ContentDispositionSchema = v.string()

export type ContentDisposition = v.InferOutput<typeof ContentDispositionSchema>

export const ContentEncodingSchema = v.string()

export type ContentEncoding = v.InferOutput<typeof ContentEncodingSchema>

export const ContentLanguageSchema = v.string()

export type ContentLanguage = v.InferOutput<typeof ContentLanguageSchema>

export const ContentLengthSchema = v.pipe(v.number(), v.integer())

export type ContentLength = v.InferOutput<typeof ContentLengthSchema>

export const ContentMD5Schema = v.string()

export type ContentMD5 = v.InferOutput<typeof ContentMD5Schema>

export const ContentRangeSchema = v.string()

export type ContentRange = v.InferOutput<typeof ContentRangeSchema>

export const ContentTypeSchema = v.string()

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const CopySourceVersionIdSchema = v.string()

export type CopySourceVersionId = v.InferOutput<typeof CopySourceVersionIdSchema>

export const SSEKMSEncryptionContextSchema = v.string()

export type SSEKMSEncryptionContext = v.InferOutput<typeof SSEKMSEncryptionContextSchema>

export const CopySourceSchema = v.pipe(v.string(), v.regex(/\/.+\/.+/))

export type CopySource = v.InferOutput<typeof CopySourceSchema>

export const CopySourceIfMatchSchema = v.string()

export type CopySourceIfMatch = v.InferOutput<typeof CopySourceIfMatchSchema>

export const CopySourceIfModifiedSinceSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CopySourceIfModifiedSince = v.InferOutput<typeof CopySourceIfModifiedSinceSchema>

export const CopySourceIfNoneMatchSchema = v.string()

export type CopySourceIfNoneMatch = v.InferOutput<typeof CopySourceIfNoneMatchSchema>

export const CopySourceIfUnmodifiedSinceSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CopySourceIfUnmodifiedSince = v.InferOutput<typeof CopySourceIfUnmodifiedSinceSchema>

export const ExpiresSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Expires = v.InferOutput<typeof ExpiresSchema>

export const GrantFullControlSchema = v.string()

export type GrantFullControl = v.InferOutput<typeof GrantFullControlSchema>

export const GrantReadSchema = v.string()

export type GrantRead = v.InferOutput<typeof GrantReadSchema>

export const GrantReadACPSchema = v.string()

export type GrantReadACP = v.InferOutput<typeof GrantReadACPSchema>

export const GrantWriteACPSchema = v.string()

export type GrantWriteACP = v.InferOutput<typeof GrantWriteACPSchema>

export const MetadataDirectiveSchema = v.picklist(['COPY', 'REPLACE'])

export type MetadataDirective = v.InferOutput<typeof MetadataDirectiveSchema>

export const TaggingDirectiveSchema = v.picklist(['COPY', 'REPLACE'])

export type TaggingDirective = v.InferOutput<typeof TaggingDirectiveSchema>

export const WebsiteRedirectLocationSchema = v.string()

export type WebsiteRedirectLocation = v.InferOutput<typeof WebsiteRedirectLocationSchema>

export const CopySourceSSECustomerAlgorithmSchema = v.string()

export type CopySourceSSECustomerAlgorithm = v.InferOutput<
  typeof CopySourceSSECustomerAlgorithmSchema
>

export const CopySourceSSECustomerKeySchema = v.string()

export type CopySourceSSECustomerKey = v.InferOutput<typeof CopySourceSSECustomerKeySchema>

export const CopySourceSSECustomerKeyMD5Schema = v.string()

export type CopySourceSSECustomerKeyMD5 = v.InferOutput<typeof CopySourceSSECustomerKeyMD5Schema>

export const TaggingHeaderSchema = v.string()

export type TaggingHeader = v.InferOutput<typeof TaggingHeaderSchema>

export const ObjectLockModeSchema = v.picklist(['GOVERNANCE', 'COMPLIANCE'])

export type ObjectLockMode = v.InferOutput<typeof ObjectLockModeSchema>

export const ObjectLockRetainUntilDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ObjectLockRetainUntilDate = v.InferOutput<typeof ObjectLockRetainUntilDateSchema>

export const CopyObjectRequestSchema = v.partial(
  v.object({
    Metadata: v.intersect([
      MetadataSchema,
      v.pipe(v.any(), v.description('A map of metadata to store with the object in S3.')),
    ]),
  }),
)

export type CopyObjectRequest = v.InferOutput<typeof CopyObjectRequestSchema>

export const CopySourceRangeSchema = v.string()

export type CopySourceRange = v.InferOutput<typeof CopySourceRangeSchema>

export const CreateBucketConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      LocationConstraint: v.intersect([
        BucketLocationConstraintSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the Region where the bucket will be created. If you don't specify a Region, the bucket is created in the US East (N. Virginia) Region (us-east-1).",
          ),
        ),
      ]),
    }),
  ),
  v.description('The configuration information for the bucket.'),
)

export type CreateBucketConfiguration = v.InferOutput<typeof CreateBucketConfigurationSchema>

export const GrantWriteSchema = v.string()

export type GrantWrite = v.InferOutput<typeof GrantWriteSchema>

export const ObjectLockEnabledForBucketSchema = v.boolean()

export type ObjectLockEnabledForBucket = v.InferOutput<typeof ObjectLockEnabledForBucketSchema>

export const CreateBucketRequestSchema = v.partial(
  v.object({
    CreateBucketConfiguration: v.intersect([
      CreateBucketConfigurationSchema,
      v.pipe(v.any(), v.description('The configuration information for the bucket.')),
    ]),
  }),
)

export type CreateBucketRequest = v.InferOutput<typeof CreateBucketRequestSchema>

export const CreateMultipartUploadRequestSchema = v.partial(
  v.object({
    Metadata: v.intersect([
      MetadataSchema,
      v.pipe(v.any(), v.description('A map of metadata to store with the object in S3.')),
    ]),
  }),
)

export type CreateMultipartUploadRequest = v.InferOutput<typeof CreateMultipartUploadRequestSchema>

export const DeleteSchema = v.pipe(
  v.object({
    Objects: v.intersect([
      ObjectIdentifierListSchema,
      v.pipe(v.any(), v.description('The object to delete.')),
    ]),
    Quiet: v.optional(
      v.intersect([
        QuietSchema,
        v.pipe(
          v.any(),
          v.description(
            'Element to enable quiet mode for the request. When you add this element, you must set its value to true.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Container for the objects to delete.'),
)

export type Delete = v.InferOutput<typeof DeleteSchema>

export const DeleteBucketAnalyticsConfigurationRequestSchema = v.partial(v.object({}))

export type DeleteBucketAnalyticsConfigurationRequest = v.InferOutput<
  typeof DeleteBucketAnalyticsConfigurationRequestSchema
>

export const DeleteBucketCorsRequestSchema = v.partial(v.object({}))

export type DeleteBucketCorsRequest = v.InferOutput<typeof DeleteBucketCorsRequestSchema>

export const DeleteBucketEncryptionRequestSchema = v.partial(v.object({}))

export type DeleteBucketEncryptionRequest = v.InferOutput<
  typeof DeleteBucketEncryptionRequestSchema
>

export const DeleteBucketIntelligentTieringConfigurationRequestSchema = v.partial(v.object({}))

export type DeleteBucketIntelligentTieringConfigurationRequest = v.InferOutput<
  typeof DeleteBucketIntelligentTieringConfigurationRequestSchema
>

export const DeleteBucketInventoryConfigurationRequestSchema = v.partial(v.object({}))

export type DeleteBucketInventoryConfigurationRequest = v.InferOutput<
  typeof DeleteBucketInventoryConfigurationRequestSchema
>

export const DeleteBucketLifecycleRequestSchema = v.partial(v.object({}))

export type DeleteBucketLifecycleRequest = v.InferOutput<typeof DeleteBucketLifecycleRequestSchema>

export const DeleteBucketMetricsConfigurationRequestSchema = v.partial(v.object({}))

export type DeleteBucketMetricsConfigurationRequest = v.InferOutput<
  typeof DeleteBucketMetricsConfigurationRequestSchema
>

export const DeleteBucketOwnershipControlsRequestSchema = v.partial(v.object({}))

export type DeleteBucketOwnershipControlsRequest = v.InferOutput<
  typeof DeleteBucketOwnershipControlsRequestSchema
>

export const DeleteBucketPolicyRequestSchema = v.partial(v.object({}))

export type DeleteBucketPolicyRequest = v.InferOutput<typeof DeleteBucketPolicyRequestSchema>

export const DeleteBucketReplicationRequestSchema = v.partial(v.object({}))

export type DeleteBucketReplicationRequest = v.InferOutput<
  typeof DeleteBucketReplicationRequestSchema
>

export const DeleteBucketRequestSchema = v.partial(v.object({}))

export type DeleteBucketRequest = v.InferOutput<typeof DeleteBucketRequestSchema>

export const DeleteBucketTaggingRequestSchema = v.partial(v.object({}))

export type DeleteBucketTaggingRequest = v.InferOutput<typeof DeleteBucketTaggingRequestSchema>

export const DeleteBucketWebsiteRequestSchema = v.partial(v.object({}))

export type DeleteBucketWebsiteRequest = v.InferOutput<typeof DeleteBucketWebsiteRequestSchema>

export const MFASchema = v.string()

export type MFA = v.InferOutput<typeof MFASchema>

export const DeleteObjectRequestSchema = v.partial(v.object({}))

export type DeleteObjectRequest = v.InferOutput<typeof DeleteObjectRequestSchema>

export const DeleteObjectTaggingRequestSchema = v.partial(v.object({}))

export type DeleteObjectTaggingRequest = v.InferOutput<typeof DeleteObjectTaggingRequestSchema>

export const DeleteObjectsRequestSchema = v.object({
  Delete: v.intersect([DeleteSchema, v.pipe(v.any(), v.description('Container for the request.'))]),
})

export type DeleteObjectsRequest = v.InferOutput<typeof DeleteObjectsRequestSchema>

export const DeletePublicAccessBlockRequestSchema = v.partial(v.object({}))

export type DeletePublicAccessBlockRequest = v.InferOutput<
  typeof DeletePublicAccessBlockRequestSchema
>

export const ErrorCodeSchema = v.string()

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const FetchOwnerSchema = v.boolean()

export type FetchOwner = v.InferOutput<typeof FetchOwnerSchema>

export const GetBucketAccelerateConfigurationRequestSchema = v.partial(v.object({}))

export type GetBucketAccelerateConfigurationRequest = v.InferOutput<
  typeof GetBucketAccelerateConfigurationRequestSchema
>

export const GetBucketAclRequestSchema = v.partial(v.object({}))

export type GetBucketAclRequest = v.InferOutput<typeof GetBucketAclRequestSchema>

export const GetBucketAnalyticsConfigurationRequestSchema = v.partial(v.object({}))

export type GetBucketAnalyticsConfigurationRequest = v.InferOutput<
  typeof GetBucketAnalyticsConfigurationRequestSchema
>

export const GetBucketCorsRequestSchema = v.partial(v.object({}))

export type GetBucketCorsRequest = v.InferOutput<typeof GetBucketCorsRequestSchema>

export const GetBucketEncryptionRequestSchema = v.partial(v.object({}))

export type GetBucketEncryptionRequest = v.InferOutput<typeof GetBucketEncryptionRequestSchema>

export const GetBucketIntelligentTieringConfigurationRequestSchema = v.partial(v.object({}))

export type GetBucketIntelligentTieringConfigurationRequest = v.InferOutput<
  typeof GetBucketIntelligentTieringConfigurationRequestSchema
>

export const GetBucketInventoryConfigurationRequestSchema = v.partial(v.object({}))

export type GetBucketInventoryConfigurationRequest = v.InferOutput<
  typeof GetBucketInventoryConfigurationRequestSchema
>

export const GetBucketLifecycleConfigurationRequestSchema = v.partial(v.object({}))

export type GetBucketLifecycleConfigurationRequest = v.InferOutput<
  typeof GetBucketLifecycleConfigurationRequestSchema
>

export const GetBucketLifecycleRequestSchema = v.partial(v.object({}))

export type GetBucketLifecycleRequest = v.InferOutput<typeof GetBucketLifecycleRequestSchema>

export const GetBucketLocationRequestSchema = v.partial(v.object({}))

export type GetBucketLocationRequest = v.InferOutput<typeof GetBucketLocationRequestSchema>

export const GetBucketLoggingRequestSchema = v.partial(v.object({}))

export type GetBucketLoggingRequest = v.InferOutput<typeof GetBucketLoggingRequestSchema>

export const GetBucketMetricsConfigurationRequestSchema = v.partial(v.object({}))

export type GetBucketMetricsConfigurationRequest = v.InferOutput<
  typeof GetBucketMetricsConfigurationRequestSchema
>

export const GetBucketNotificationConfigurationRequestSchema = v.partial(v.object({}))

export type GetBucketNotificationConfigurationRequest = v.InferOutput<
  typeof GetBucketNotificationConfigurationRequestSchema
>

export const GetBucketOwnershipControlsRequestSchema = v.partial(v.object({}))

export type GetBucketOwnershipControlsRequest = v.InferOutput<
  typeof GetBucketOwnershipControlsRequestSchema
>

export const GetBucketPolicyRequestSchema = v.partial(v.object({}))

export type GetBucketPolicyRequest = v.InferOutput<typeof GetBucketPolicyRequestSchema>

export const GetBucketPolicyStatusRequestSchema = v.partial(v.object({}))

export type GetBucketPolicyStatusRequest = v.InferOutput<typeof GetBucketPolicyStatusRequestSchema>

export const GetBucketReplicationRequestSchema = v.partial(v.object({}))

export type GetBucketReplicationRequest = v.InferOutput<typeof GetBucketReplicationRequestSchema>

export const GetBucketRequestPaymentRequestSchema = v.partial(v.object({}))

export type GetBucketRequestPaymentRequest = v.InferOutput<
  typeof GetBucketRequestPaymentRequestSchema
>

export const GetBucketTaggingRequestSchema = v.partial(v.object({}))

export type GetBucketTaggingRequest = v.InferOutput<typeof GetBucketTaggingRequestSchema>

export const GetBucketVersioningRequestSchema = v.partial(v.object({}))

export type GetBucketVersioningRequest = v.InferOutput<typeof GetBucketVersioningRequestSchema>

export const GetBucketWebsiteRequestSchema = v.partial(v.object({}))

export type GetBucketWebsiteRequest = v.InferOutput<typeof GetBucketWebsiteRequestSchema>

export const GetObjectAclRequestSchema = v.partial(v.object({}))

export type GetObjectAclRequest = v.InferOutput<typeof GetObjectAclRequestSchema>

export const ObjectAttributesListSchema = v.array(ObjectAttributesSchema)

export type ObjectAttributesList = v.InferOutput<typeof ObjectAttributesListSchema>

export const GetObjectAttributesRequestSchema = v.partial(v.object({}))

export type GetObjectAttributesRequest = v.InferOutput<typeof GetObjectAttributesRequestSchema>

export const GetObjectLegalHoldRequestSchema = v.partial(v.object({}))

export type GetObjectLegalHoldRequest = v.InferOutput<typeof GetObjectLegalHoldRequestSchema>

export const GetObjectLockConfigurationRequestSchema = v.partial(v.object({}))

export type GetObjectLockConfigurationRequest = v.InferOutput<
  typeof GetObjectLockConfigurationRequestSchema
>

export const RestoreSchema = v.string()

export type Restore = v.InferOutput<typeof RestoreSchema>

export const MissingMetaSchema = v.pipe(v.number(), v.integer())

export type MissingMeta = v.InferOutput<typeof MissingMetaSchema>

export const ReplicationStatusSchema = v.picklist(['COMPLETE', 'PENDING', 'FAILED', 'REPLICA'])

export type ReplicationStatus = v.InferOutput<typeof ReplicationStatusSchema>

export const TagCountSchema = v.pipe(v.number(), v.integer())

export type TagCount = v.InferOutput<typeof TagCountSchema>

export const IfMatchSchema = v.string()

export type IfMatch = v.InferOutput<typeof IfMatchSchema>

export const IfModifiedSinceSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type IfModifiedSince = v.InferOutput<typeof IfModifiedSinceSchema>

export const IfNoneMatchSchema = v.string()

export type IfNoneMatch = v.InferOutput<typeof IfNoneMatchSchema>

export const IfUnmodifiedSinceSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type IfUnmodifiedSince = v.InferOutput<typeof IfUnmodifiedSinceSchema>

export const RangeSchema = v.string()

export type Range = v.InferOutput<typeof RangeSchema>

export const ResponseCacheControlSchema = v.string()

export type ResponseCacheControl = v.InferOutput<typeof ResponseCacheControlSchema>

export const ResponseContentDispositionSchema = v.string()

export type ResponseContentDisposition = v.InferOutput<typeof ResponseContentDispositionSchema>

export const ResponseContentEncodingSchema = v.string()

export type ResponseContentEncoding = v.InferOutput<typeof ResponseContentEncodingSchema>

export const ResponseContentLanguageSchema = v.string()

export type ResponseContentLanguage = v.InferOutput<typeof ResponseContentLanguageSchema>

export const ResponseContentTypeSchema = v.string()

export type ResponseContentType = v.InferOutput<typeof ResponseContentTypeSchema>

export const ResponseExpiresSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ResponseExpires = v.InferOutput<typeof ResponseExpiresSchema>

export const GetObjectRequestSchema = v.partial(v.object({}))

export type GetObjectRequest = v.InferOutput<typeof GetObjectRequestSchema>

export const GetObjectResponseStatusCodeSchema = v.pipe(v.number(), v.integer())

export type GetObjectResponseStatusCode = v.InferOutput<typeof GetObjectResponseStatusCodeSchema>

export const GetObjectRetentionRequestSchema = v.partial(v.object({}))

export type GetObjectRetentionRequest = v.InferOutput<typeof GetObjectRetentionRequestSchema>

export const GetObjectTaggingRequestSchema = v.partial(v.object({}))

export type GetObjectTaggingRequest = v.InferOutput<typeof GetObjectTaggingRequestSchema>

export const GetObjectTorrentRequestSchema = v.partial(v.object({}))

export type GetObjectTorrentRequest = v.InferOutput<typeof GetObjectTorrentRequestSchema>

export const GetPublicAccessBlockRequestSchema = v.partial(v.object({}))

export type GetPublicAccessBlockRequest = v.InferOutput<typeof GetPublicAccessBlockRequestSchema>

export const HeadBucketRequestSchema = v.partial(v.object({}))

export type HeadBucketRequest = v.InferOutput<typeof HeadBucketRequestSchema>

export const HeadObjectRequestSchema = v.partial(v.object({}))

export type HeadObjectRequest = v.InferOutput<typeof HeadObjectRequestSchema>

export const LifecycleConfigurationSchema = v.pipe(
  v.object({
    Rules: v.intersect([
      RulesSchema,
      v.pipe(
        v.any(),
        v.description('Specifies lifecycle configuration rules for an Amazon S3 bucket. '),
      ),
    ]),
  }),
  v.description(
    '<p>Container for lifecycle rules. You can add as many as 1000 rules.</p> <p>For more information see, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Managing your storage lifecycle</a> in the <i>Amazon S3 User Guide</i>.</p>',
  ),
)

export type LifecycleConfiguration = v.InferOutput<typeof LifecycleConfigurationSchema>

export const ListBucketAnalyticsConfigurationsRequestSchema = v.partial(v.object({}))

export type ListBucketAnalyticsConfigurationsRequest = v.InferOutput<
  typeof ListBucketAnalyticsConfigurationsRequestSchema
>

export const ListBucketIntelligentTieringConfigurationsRequestSchema = v.partial(v.object({}))

export type ListBucketIntelligentTieringConfigurationsRequest = v.InferOutput<
  typeof ListBucketIntelligentTieringConfigurationsRequestSchema
>

export const ListBucketInventoryConfigurationsRequestSchema = v.partial(v.object({}))

export type ListBucketInventoryConfigurationsRequest = v.InferOutput<
  typeof ListBucketInventoryConfigurationsRequestSchema
>

export const ListBucketMetricsConfigurationsRequestSchema = v.partial(v.object({}))

export type ListBucketMetricsConfigurationsRequest = v.InferOutput<
  typeof ListBucketMetricsConfigurationsRequestSchema
>

export const ListMultipartUploadsRequestSchema = v.partial(v.object({}))

export type ListMultipartUploadsRequest = v.InferOutput<typeof ListMultipartUploadsRequestSchema>

export const OptionalObjectAttributesListSchema = v.array(OptionalObjectAttributesSchema)

export type OptionalObjectAttributesList = v.InferOutput<typeof OptionalObjectAttributesListSchema>

export const ListObjectVersionsRequestSchema = v.partial(v.object({}))

export type ListObjectVersionsRequest = v.InferOutput<typeof ListObjectVersionsRequestSchema>

export const ListObjectsRequestSchema = v.partial(v.object({}))

export type ListObjectsRequest = v.InferOutput<typeof ListObjectsRequestSchema>

export const ListObjectsV2RequestSchema = v.partial(v.object({}))

export type ListObjectsV2Request = v.InferOutput<typeof ListObjectsV2RequestSchema>

export const ListPartsRequestSchema = v.partial(v.object({}))

export type ListPartsRequest = v.InferOutput<typeof ListPartsRequestSchema>

export const ObjectLockTokenSchema = v.string()

export type ObjectLockToken = v.InferOutput<typeof ObjectLockTokenSchema>

export const PutBucketAccelerateConfigurationRequestSchema = v.object({
  AccelerateConfiguration: v.intersect([
    AccelerateConfigurationSchema,
    v.pipe(v.any(), v.description('Container for setting the transfer acceleration state.')),
  ]),
})

export type PutBucketAccelerateConfigurationRequest = v.InferOutput<
  typeof PutBucketAccelerateConfigurationRequestSchema
>

export const PutBucketAclRequestSchema = v.partial(
  v.object({
    AccessControlPolicy: v.intersect([
      AccessControlPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains the elements that set the ACL permissions for an object per grantee.',
        ),
      ),
    ]),
  }),
)

export type PutBucketAclRequest = v.InferOutput<typeof PutBucketAclRequestSchema>

export const PutBucketAnalyticsConfigurationRequestSchema = v.object({
  AnalyticsConfiguration: v.intersect([
    AnalyticsConfigurationSchema,
    v.pipe(v.any(), v.description('The configuration and any analyses for the analytics filter.')),
  ]),
})

export type PutBucketAnalyticsConfigurationRequest = v.InferOutput<
  typeof PutBucketAnalyticsConfigurationRequestSchema
>

export const PutBucketCorsRequestSchema = v.object({
  CORSConfiguration: v.intersect([
    CORSConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Describes the cross-origin access configuration for objects in an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/cors.html">Enabling Cross-Origin Resource Sharing</a> in the <i>Amazon S3 User Guide</i>.',
      ),
    ),
  ]),
})

export type PutBucketCorsRequest = v.InferOutput<typeof PutBucketCorsRequestSchema>

export const PutBucketEncryptionRequestSchema = v.object({
  ServerSideEncryptionConfiguration: ServerSideEncryptionConfigurationSchema,
})

export type PutBucketEncryptionRequest = v.InferOutput<typeof PutBucketEncryptionRequestSchema>

export const PutBucketIntelligentTieringConfigurationRequestSchema = v.object({
  IntelligentTieringConfiguration: v.intersect([
    IntelligentTieringConfigurationSchema,
    v.pipe(v.any(), v.description('Container for S3 Intelligent-Tiering configuration.')),
  ]),
})

export type PutBucketIntelligentTieringConfigurationRequest = v.InferOutput<
  typeof PutBucketIntelligentTieringConfigurationRequestSchema
>

export const PutBucketInventoryConfigurationRequestSchema = v.object({
  InventoryConfiguration: v.intersect([
    InventoryConfigurationSchema,
    v.pipe(v.any(), v.description('Specifies the inventory configuration.')),
  ]),
})

export type PutBucketInventoryConfigurationRequest = v.InferOutput<
  typeof PutBucketInventoryConfigurationRequestSchema
>

export const PutBucketLifecycleConfigurationRequestSchema = v.partial(
  v.object({
    LifecycleConfiguration: v.intersect([
      BucketLifecycleConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('Container for lifecycle rules. You can add as many as 1,000 rules.'),
      ),
    ]),
  }),
)

export type PutBucketLifecycleConfigurationRequest = v.InferOutput<
  typeof PutBucketLifecycleConfigurationRequestSchema
>

export const PutBucketLifecycleRequestSchema = v.partial(
  v.object({
    LifecycleConfiguration: v.intersect([
      LifecycleConfigurationSchema,
      v.pipe(v.any(), v.description('<p/>')),
    ]),
  }),
)

export type PutBucketLifecycleRequest = v.InferOutput<typeof PutBucketLifecycleRequestSchema>

export const PutBucketLoggingRequestSchema = v.object({
  BucketLoggingStatus: v.intersect([
    BucketLoggingStatusSchema,
    v.pipe(v.any(), v.description('Container for logging status information.')),
  ]),
})

export type PutBucketLoggingRequest = v.InferOutput<typeof PutBucketLoggingRequestSchema>

export const PutBucketMetricsConfigurationRequestSchema = v.object({
  MetricsConfiguration: v.intersect([
    MetricsConfigurationSchema,
    v.pipe(v.any(), v.description('Specifies the metrics configuration.')),
  ]),
})

export type PutBucketMetricsConfigurationRequest = v.InferOutput<
  typeof PutBucketMetricsConfigurationRequestSchema
>

export const SkipValidationSchema = v.boolean()

export type SkipValidation = v.InferOutput<typeof SkipValidationSchema>

export const PutBucketNotificationConfigurationRequestSchema = v.object({
  NotificationConfiguration: NotificationConfigurationSchema,
})

export type PutBucketNotificationConfigurationRequest = v.InferOutput<
  typeof PutBucketNotificationConfigurationRequestSchema
>

export const PutBucketNotificationRequestSchema = v.object({
  NotificationConfiguration: v.intersect([
    NotificationConfigurationDeprecatedSchema,
    v.pipe(v.any(), v.description('The container for the configuration.')),
  ]),
})

export type PutBucketNotificationRequest = v.InferOutput<typeof PutBucketNotificationRequestSchema>

export const PutBucketOwnershipControlsRequestSchema = v.object({
  OwnershipControls: v.intersect([
    OwnershipControlsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <code>OwnershipControls</code> (BucketOwnerEnforced, BucketOwnerPreferred, or ObjectWriter) that you want to apply to this Amazon S3 bucket.',
      ),
    ),
  ]),
})

export type PutBucketOwnershipControlsRequest = v.InferOutput<
  typeof PutBucketOwnershipControlsRequestSchema
>

export const PutBucketPolicyRequestSchema = v.object({
  Policy: v.intersect([
    PolicySchema,
    v.pipe(v.any(), v.description('The bucket policy as a JSON document.')),
  ]),
})

export type PutBucketPolicyRequest = v.InferOutput<typeof PutBucketPolicyRequestSchema>

export const PutBucketReplicationRequestSchema = v.object({
  ReplicationConfiguration: ReplicationConfigurationSchema,
})

export type PutBucketReplicationRequest = v.InferOutput<typeof PutBucketReplicationRequestSchema>

export const RequestPaymentConfigurationSchema = v.pipe(
  v.object({
    Payer: v.intersect([
      PayerSchema,
      v.pipe(v.any(), v.description('Specifies who pays for the download and request fees.')),
    ]),
  }),
  v.description('Container for Payer.'),
)

export type RequestPaymentConfiguration = v.InferOutput<typeof RequestPaymentConfigurationSchema>

export const PutBucketRequestPaymentRequestSchema = v.object({
  RequestPaymentConfiguration: v.intersect([
    RequestPaymentConfigurationSchema,
    v.pipe(v.any(), v.description('Container for Payer.')),
  ]),
})

export type PutBucketRequestPaymentRequest = v.InferOutput<
  typeof PutBucketRequestPaymentRequestSchema
>

export const PutBucketTaggingRequestSchema = v.object({
  Tagging: v.intersect([
    TaggingSchema,
    v.pipe(
      v.any(),
      v.description('Container for the <code>TagSet</code> and <code>Tag</code> elements.'),
    ),
  ]),
})

export type PutBucketTaggingRequest = v.InferOutput<typeof PutBucketTaggingRequestSchema>

export const VersioningConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      MFADelete: v.intersect([
        MFADeleteSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether MFA delete is enabled in the bucket versioning configuration. This element is only returned if the bucket has been configured with MFA delete. If the bucket has never been so configured, this element is not returned.',
          ),
        ),
      ]),
      Status: v.intersect([
        BucketVersioningStatusSchema,
        v.pipe(v.any(), v.description('The versioning state of the bucket.')),
      ]),
    }),
  ),
  v.description(
    'Describes the versioning state of an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTVersioningStatus.html">PUT Bucket versioning</a> in the <i>Amazon S3 API Reference</i>.',
  ),
)

export type VersioningConfiguration = v.InferOutput<typeof VersioningConfigurationSchema>

export const PutBucketVersioningRequestSchema = v.object({
  VersioningConfiguration: v.intersect([
    VersioningConfigurationSchema,
    v.pipe(v.any(), v.description('Container for setting the versioning state.')),
  ]),
})

export type PutBucketVersioningRequest = v.InferOutput<typeof PutBucketVersioningRequestSchema>

export const WebsiteConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ErrorDocument: v.intersect([
        ErrorDocumentSchema,
        v.pipe(v.any(), v.description('The name of the error document for the website.')),
      ]),
      IndexDocument: v.intersect([
        IndexDocumentSchema,
        v.pipe(v.any(), v.description('The name of the index document for the website.')),
      ]),
      RedirectAllRequestsTo: v.intersect([
        RedirectAllRequestsToSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The redirect behavior for every request to this bucket's website endpoint.</p> <important> <p>If you specify this property, you can't specify any other property.</p> </important>",
          ),
        ),
      ]),
      RoutingRules: v.intersect([
        RoutingRulesSchema,
        v.pipe(
          v.any(),
          v.description('Rules that define when a redirect is applied and the redirect behavior.'),
        ),
      ]),
    }),
  ),
  v.description('Specifies website configuration parameters for an Amazon S3 bucket.'),
)

export type WebsiteConfiguration = v.InferOutput<typeof WebsiteConfigurationSchema>

export const PutBucketWebsiteRequestSchema = v.object({
  WebsiteConfiguration: v.intersect([
    WebsiteConfigurationSchema,
    v.pipe(v.any(), v.description('Container for the request.')),
  ]),
})

export type PutBucketWebsiteRequest = v.InferOutput<typeof PutBucketWebsiteRequestSchema>

export const PutObjectAclRequestSchema = v.partial(
  v.object({
    AccessControlPolicy: v.intersect([
      AccessControlPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains the elements that set the ACL permissions for an object per grantee.',
        ),
      ),
    ]),
  }),
)

export type PutObjectAclRequest = v.InferOutput<typeof PutObjectAclRequestSchema>

export const PutObjectLegalHoldRequestSchema = v.partial(
  v.object({
    LegalHold: v.intersect([
      ObjectLockLegalHoldSchema,
      v.pipe(
        v.any(),
        v.description(
          'Container element for the legal hold configuration you want to apply to the specified object.',
        ),
      ),
    ]),
  }),
)

export type PutObjectLegalHoldRequest = v.InferOutput<typeof PutObjectLegalHoldRequestSchema>

export const PutObjectLockConfigurationRequestSchema = v.partial(
  v.object({
    ObjectLockConfiguration: v.intersect([
      ObjectLockConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Object Lock configuration that you want to apply to the specified bucket.',
        ),
      ),
    ]),
  }),
)

export type PutObjectLockConfigurationRequest = v.InferOutput<
  typeof PutObjectLockConfigurationRequestSchema
>

export const PutObjectRequestSchema = v.partial(
  v.object({
    Body: v.intersect([BodySchema, v.pipe(v.any(), v.description('Object data.'))]),
    Metadata: v.intersect([
      MetadataSchema,
      v.pipe(v.any(), v.description('A map of metadata to store with the object in S3.')),
    ]),
  }),
)

export type PutObjectRequest = v.InferOutput<typeof PutObjectRequestSchema>

export const PutObjectRetentionRequestSchema = v.partial(
  v.object({
    Retention: v.intersect([
      ObjectLockRetentionSchema,
      v.pipe(
        v.any(),
        v.description('The container element for the Object Retention configuration.'),
      ),
    ]),
  }),
)

export type PutObjectRetentionRequest = v.InferOutput<typeof PutObjectRetentionRequestSchema>

export const PutObjectTaggingRequestSchema = v.object({
  Tagging: v.intersect([
    TaggingSchema,
    v.pipe(
      v.any(),
      v.description('Container for the <code>TagSet</code> and <code>Tag</code> elements'),
    ),
  ]),
})

export type PutObjectTaggingRequest = v.InferOutput<typeof PutObjectTaggingRequestSchema>

export const PutPublicAccessBlockRequestSchema = v.object({
  PublicAccessBlockConfiguration: v.intersect([
    PublicAccessBlockConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <code>PublicAccessBlock</code> configuration that you want to apply to this Amazon S3 bucket. You can enable the configuration options in any combination. For more information about when Amazon S3 considers a bucket or object public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>.',
      ),
    ),
  ]),
})

export type PutPublicAccessBlockRequest = v.InferOutput<typeof PutPublicAccessBlockRequestSchema>

export const RequestProgressSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        EnableRequestProgressSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether periodic QueryProgress frames should be sent. Valid values: TRUE, FALSE. Default value: FALSE.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Container for specifying if periodic <code>QueryProgress</code> messages should be sent.',
  ),
)

export type RequestProgress = v.InferOutput<typeof RequestProgressSchema>

export const RequestRouteSchema = v.string()

export type RequestRoute = v.InferOutput<typeof RequestRouteSchema>

export const RequestTokenSchema = v.string()

export type RequestToken = v.InferOutput<typeof RequestTokenSchema>

export const RestoreOutputPathSchema = v.string()

export type RestoreOutputPath = v.InferOutput<typeof RestoreOutputPathSchema>

export const RestoreRequestSchema = v.pipe(
  v.partial(
    v.object({
      Days: v.intersect([
        DaysSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Lifetime of the active copy in days. Do not use with restores that specify <code>OutputLocation</code>.</p> <p>The Days element is required for regular restores, and must not be provided for select requests.</p>',
          ),
        ),
      ]),
      GlacierJobParameters: v.intersect([
        GlacierJobParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'S3 Glacier related parameters pertaining to this job. Do not use with restores that specify <code>OutputLocation</code>.',
          ),
        ),
      ]),
      Type: v.intersect([
        RestoreRequestTypeSchema,
        v.pipe(v.any(), v.description('Type of restore request.')),
      ]),
      Tier: v.intersect([
        TierSchema,
        v.pipe(v.any(), v.description('Retrieval tier at which the restore will be processed.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The optional description for the job.')),
      ]),
      SelectParameters: v.intersect([
        SelectParametersSchema,
        v.pipe(v.any(), v.description('Describes the parameters for Select job types.')),
      ]),
      OutputLocation: v.intersect([
        OutputLocationSchema,
        v.pipe(
          v.any(),
          v.description("Describes the location where the restore job's output is stored."),
        ),
      ]),
    }),
  ),
  v.description('Container for restore job parameters.'),
)

export type RestoreRequest = v.InferOutput<typeof RestoreRequestSchema>

export const RestoreObjectRequestSchema = v.partial(
  v.object({ RestoreRequest: RestoreRequestSchema }),
)

export type RestoreObjectRequest = v.InferOutput<typeof RestoreObjectRequestSchema>

export const ScanRangeSchema = v.pipe(
  v.partial(
    v.object({
      Start: v.intersect([
        StartSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the start of the byte range. This parameter is optional. Valid values: non-negative integers. The default value is 0. If only <code>start</code> is supplied, it means scan from that point to the end of the file. For example, <code>&lt;scanrange&gt;&lt;start&gt;50&lt;/start&gt;&lt;/scanrange&gt;</code> means scan from byte 50 until the end of the file.',
          ),
        ),
      ]),
      End: v.intersect([
        EndSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the end of the byte range. This parameter is optional. Valid values: non-negative integers. The default value is one less than the size of the object being queried. If only the End parameter is supplied, it is interpreted to mean scan the last N bytes of the file. For example, <code>&lt;scanrange&gt;&lt;end&gt;50&lt;/end&gt;&lt;/scanrange&gt;</code> means scan the last 50 bytes.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the byte range of the object to get the records from. A record is processed when its first byte is contained by the range. This parameter is optional, but when specified, it must not be empty. See RFC 2616, Section 14.35.1 about how to specify the start and end of the range.',
  ),
)

export type ScanRange = v.InferOutput<typeof ScanRangeSchema>

export const SelectObjectContentRequestSchema = v.pipe(
  v.object({
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(v.any(), v.description('The expression that is used to query the object.')),
    ]),
    ExpressionType: v.intersect([
      ExpressionTypeSchema,
      v.pipe(v.any(), v.description('The type of the provided expression (for example, SQL).')),
    ]),
    RequestProgress: v.optional(
      v.intersect([
        RequestProgressSchema,
        v.pipe(
          v.any(),
          v.description('Specifies if periodic request progress information should be enabled.'),
        ),
      ]),
    ),
    InputSerialization: v.intersect([
      InputSerializationSchema,
      v.pipe(
        v.any(),
        v.description('Describes the format of the data in the object that is being queried.'),
      ),
    ]),
    OutputSerialization: v.intersect([
      OutputSerializationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the format of the data that you want Amazon S3 to return in response.',
        ),
      ),
    ]),
    ScanRange: v.optional(
      v.intersect([
        ScanRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the byte range of the object to get the records from. A record is processed when its first byte is contained by the range. This parameter is optional, but when specified, it must not be empty. See RFC 2616, Section 14.35.1 about how to specify the start and end of the range.</p> <p> <code>ScanRange</code>may be used in the following ways:</p> <ul> <li> <p> <code>&lt;scanrange&gt;&lt;start&gt;50&lt;/start&gt;&lt;end&gt;100&lt;/end&gt;&lt;/scanrange&gt;</code> - process only the records starting between the bytes 50 and 100 (inclusive, counting from zero)</p> </li> <li> <p> <code>&lt;scanrange&gt;&lt;start&gt;50&lt;/start&gt;&lt;/scanrange&gt;</code> - process only the records starting after the byte 50</p> </li> <li> <p> <code>&lt;scanrange&gt;&lt;end&gt;50&lt;/end&gt;&lt;/scanrange&gt;</code> - process only the records within the last 50 bytes of the file.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Request to filter the contents of an Amazon S3 object based on a simple Structured Query Language (SQL) statement. In the request, along with the SQL expression, you must specify a data serialization format (JSON or CSV) of the object. Amazon S3 uses this to parse object data into records. It returns only records that match the specified SQL expression. You must also specify the data serialization format for the response. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectSELECTContent.html">S3Select API Documentation</a>.',
  ),
)

export type SelectObjectContentRequest = v.InferOutput<typeof SelectObjectContentRequestSchema>

export const UploadPartCopyRequestSchema = v.partial(v.object({}))

export type UploadPartCopyRequest = v.InferOutput<typeof UploadPartCopyRequestSchema>

export const UploadPartRequestSchema = v.partial(
  v.object({ Body: v.intersect([BodySchema, v.pipe(v.any(), v.description('Object data.'))]) }),
)

export type UploadPartRequest = v.InferOutput<typeof UploadPartRequestSchema>

export const WriteGetObjectResponseRequestSchema = v.partial(
  v.object({
    Body: v.intersect([BodySchema, v.pipe(v.any(), v.description('The object data.'))]),
    Metadata: v.intersect([
      MetadataSchema,
      v.pipe(v.any(), v.description('A map of metadata to store with the object in S3.')),
    ]),
  }),
)

export type WriteGetObjectResponseRequest = v.InferOutput<
  typeof WriteGetObjectResponseRequestSchema
>

export const XAmzSecurityTokenParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon S3 signature',
  'x-amazon-apigateway-authtype': 'awsS3',
}

export const getBucketKeyUploadIdHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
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
  header: v.partial(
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
})

export const postBucketKeyUploadIdHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({ uploadId: v.string() }),
  header: v.partial(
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
})

export const deleteBucketKeyUploadIdHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({ uploadId: v.string() }),
  header: v.partial(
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
})

export const putBucketKeyXAmzCopySourceHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  header: v.object({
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
    'x-amz-server-side-encryption': v.optional(v.picklist(['AES256', 'aws:kms', 'aws:kms:dsse'])),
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
})

export const getBucketHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.partial(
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
  header: v.partial(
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
})

export const putBucketHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  header: v.partial(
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
})

export const deleteBucketHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const headBucketHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const postBucketKeyUploadsHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
    uploads: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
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
})

export const getBucketKeyHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.partial(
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
  header: v.partial(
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
})

export const putBucketKeyHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  header: v.partial(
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
})

export const deleteBucketKeyHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.partial(v.object({ versionId: v.string() })),
  header: v.partial(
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
})

export const headBucketKeyHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.partial(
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
  header: v.partial(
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
})

export const getBucketKeyTaggingHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
    versionId: v.optional(v.string()),
    tagging: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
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
})

export const putBucketKeyTaggingHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
    versionId: v.optional(v.string()),
    tagging: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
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
})

export const deleteBucketKeyTaggingHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
    versionId: v.optional(v.string()),
    tagging: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getBucketKeyAclHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
    versionId: v.optional(v.string()),
    acl: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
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
})

export const putBucketKeyAclHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
    versionId: v.optional(v.string()),
    acl: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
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
})

export const getBucketKeyAttributesXAmzObjectAttributesHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
    versionId: v.optional(v.string()),
    attributes: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.object({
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
})

export const getBucketKeyLegalHoldHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
    versionId: v.optional(v.string()),
    'legal-hold': v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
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
})

export const putBucketKeyLegalHoldHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
    versionId: v.optional(v.string()),
    'legal-hold': v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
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
})

export const getBucketKeyRetentionHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
    versionId: v.optional(v.string()),
    retention: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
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
})

export const putBucketKeyRetentionHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
    versionId: v.optional(v.string()),
    retention: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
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
})

export const getBucketKeyTorrentHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
    torrent: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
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
})

export const postBucketKeyRestoreHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
    versionId: v.optional(v.string()),
    restore: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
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
})

export const postBucketKeySelectSelectType2Handler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
    select: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
    'select-type': v.literal('2'),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'x-amz-server-side-encryption-customer-algorithm': v.string(),
      'x-amz-server-side-encryption-customer-key': v.string(),
      'x-amz-server-side-encryption-customer-key-md5': v.string(),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const putBucketKeyPartNumberUploadIdHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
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
  header: v.partial(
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
})

export const putBucketKeyXAmzCopySourcePartNumberUploadIdHandler = defineHandler({
  param: v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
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
  header: v.object({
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
})

export const getBucketAnalyticsIdHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    id: v.string(),
    analytics: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketAnalyticsIdHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    id: v.string(),
    analytics: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const deleteBucketAnalyticsIdHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    id: v.string(),
    analytics: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getBucketCorsHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    cors: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketCorsHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    cors: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'content-md5': v.string(),
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const deleteBucketCorsHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    cors: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getBucketEncryptionHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    encryption: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketEncryptionHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    encryption: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'content-md5': v.string(),
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const deleteBucketEncryptionHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    encryption: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getBucketIntelligentTieringIdHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    id: v.string(),
    'intelligent-tiering': v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(v.object({ 'x-amz-security-token': v.string() })),
})

export const putBucketIntelligentTieringIdHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    id: v.string(),
    'intelligent-tiering': v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(v.object({ 'x-amz-security-token': v.string() })),
})

export const deleteBucketIntelligentTieringIdHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    id: v.string(),
    'intelligent-tiering': v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(v.object({ 'x-amz-security-token': v.string() })),
})

export const getBucketInventoryIdHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    id: v.string(),
    inventory: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketInventoryIdHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    id: v.string(),
    inventory: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const deleteBucketInventoryIdHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    id: v.string(),
    inventory: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getBucketLifecycleHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    lifecycle: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketLifecycleHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    lifecycle: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const deleteBucketLifecycleHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    lifecycle: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getBucketMetricsIdHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    id: v.string(),
    metrics: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketMetricsIdHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    id: v.string(),
    metrics: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const deleteBucketMetricsIdHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    id: v.string(),
    metrics: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getBucketOwnershipControlsHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    ownershipControls: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketOwnershipControlsHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    ownershipControls: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'content-md5': v.string(),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const deleteBucketOwnershipControlsHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    ownershipControls: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getBucketPolicyHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    policy: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketPolicyHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    policy: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'content-md5': v.string(),
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
      'x-amz-confirm-remove-self-bucket-access': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const deleteBucketPolicyHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    policy: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getBucketReplicationHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    replication: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketReplicationHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    replication: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'content-md5': v.string(),
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
      'x-amz-bucket-object-lock-token': v.string(),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const deleteBucketReplicationHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    replication: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getBucketTaggingHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    tagging: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketTaggingHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    tagging: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'content-md5': v.string(),
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const deleteBucketTaggingHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    tagging: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getBucketWebsiteHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    website: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketWebsiteHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    website: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'content-md5': v.string(),
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const deleteBucketWebsiteHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    website: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const postBucketDeleteHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    delete: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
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
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
    }),
  ),
})

export const getBucketPublicAccessBlockHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    publicAccessBlock: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketPublicAccessBlockHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    publicAccessBlock: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'content-md5': v.string(),
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const deleteBucketPublicAccessBlockHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    publicAccessBlock: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getBucketAccelerateHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    accelerate: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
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
})

export const putBucketAccelerateHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    accelerate: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'x-amz-expected-bucket-owner': v.string(),
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
    }),
  ),
})

export const getBucketAclHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    acl: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketAclHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    acl: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'x-amz-acl': v.picklist([
        'private',
        'public-read',
        'public-read-write',
        'authenticated-read',
      ]),
      'content-md5': v.string(),
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
      'x-amz-grant-full-control': v.string(),
      'x-amz-grant-read': v.string(),
      'x-amz-grant-read-acp': v.string(),
      'x-amz-grant-write': v.string(),
      'x-amz-grant-write-acp': v.string(),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const getBucketLifecycleDeprecatedHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    lifecycle: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketLifecycleDeprecatedHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    lifecycle: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'content-md5': v.string(),
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const getBucketLocationHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    location: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getBucketLoggingHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    logging: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketLoggingHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    logging: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'content-md5': v.string(),
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const getBucketNotificationHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    notification: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketNotificationHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    notification: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'x-amz-expected-bucket-owner': v.string(),
      'x-amz-skip-destination-validation': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getBucketNotificationDeprecatedHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    notification: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketNotificationDeprecatedHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    notification: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'content-md5': v.string(),
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const getBucketPolicyStatusHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    policyStatus: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getBucketRequestPaymentHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    requestPayment: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketRequestPaymentHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    requestPayment: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'content-md5': v.string(),
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const getBucketVersioningHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    versioning: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketVersioningHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    versioning: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'content-md5': v.string(),
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
      'x-amz-mfa': v.string(),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const getBucketObjectLockHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    'object-lock': v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const putBucketObjectLockHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    'object-lock': v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'x-amz-request-payer': v.pipe(
        v.literal('requester'),
        v.description(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
      ),
      'x-amz-bucket-object-lock-token': v.string(),
      'content-md5': v.string(),
      'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
      'x-amz-expected-bucket-owner': v.string(),
    }),
  ),
})

export const getBucketAnalyticsHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    'continuation-token': v.optional(v.string()),
    analytics: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getBucketIntelligentTieringHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    'continuation-token': v.optional(v.string()),
    'intelligent-tiering': v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(v.object({ 'x-amz-security-token': v.string() })),
})

export const getBucketInventoryHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    'continuation-token': v.optional(v.string()),
    inventory: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getBucketMetricsHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    'continuation-token': v.optional(v.string()),
    metrics: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
  ),
})

export const getHandler = defineHandler({
  header: v.partial(v.object({ 'x-amz-security-token': v.string() })),
})

export const getBucketUploadsHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    delimiter: v.optional(v.string()),
    'encoding-type': v.optional(
      v.pipe(
        v.literal('url'),
        v.description(
          'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
        ),
      ),
    ),
    'key-marker': v.optional(v.string()),
    'max-uploads': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    prefix: v.optional(v.string()),
    'upload-id-marker': v.optional(v.string()),
    MaxUploads: v.optional(v.string()),
    KeyMarker: v.optional(v.string()),
    UploadIdMarker: v.optional(v.string()),
    uploads: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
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
})

export const getBucketVersionsHandler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    delimiter: v.optional(v.string()),
    'encoding-type': v.optional(
      v.pipe(
        v.literal('url'),
        v.description(
          'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
        ),
      ),
    ),
    'key-marker': v.optional(v.string()),
    'max-keys': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    prefix: v.optional(v.string()),
    'version-id-marker': v.optional(v.string()),
    MaxKeys: v.optional(v.string()),
    KeyMarker: v.optional(v.string()),
    VersionIdMarker: v.optional(v.string()),
    versions: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      v.literal(true),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-security-token': v.string(),
      'x-amz-expected-bucket-owner': v.string(),
      'x-amz-request-payer': v.pipe(
        v.literal('requester'),
        v.description(
          'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        ),
      ),
      'x-amz-optional-object-attributes': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(OptionalObjectAttributesSchema),
      ),
    }),
  ),
})

export const getBucketListType2Handler = defineHandler({
  param: v.object({ Bucket: v.string() }),
  query: v.object({
    delimiter: v.optional(v.string()),
    'encoding-type': v.optional(
      v.pipe(
        v.literal('url'),
        v.description(
          'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
        ),
      ),
    ),
    'max-keys': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    prefix: v.optional(v.string()),
    'continuation-token': v.optional(v.string()),
    'fetch-owner': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'start-after': v.optional(v.string()),
    MaxKeys: v.optional(v.string()),
    ContinuationToken: v.optional(v.string()),
    'list-type': v.literal('2'),
  }),
  header: v.partial(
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
})

export const postWriteGetObjectResponseXAmzRequestRouteXAmzRequestTokenHandler = defineHandler({
  header: v.object({
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-request-route': v.string(),
    'x-amz-request-token': v.string(),
    'x-amz-fwd-status': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    'x-amz-fwd-error-code': v.optional(v.string()),
    'x-amz-fwd-error-message': v.optional(v.string()),
    'x-amz-fwd-header-accept-ranges': v.optional(v.string()),
    'x-amz-fwd-header-cache-control': v.optional(v.string()),
    'x-amz-fwd-header-content-disposition': v.optional(v.string()),
    'x-amz-fwd-header-content-encoding': v.optional(v.string()),
    'x-amz-fwd-header-content-language': v.optional(v.string()),
    'content-length': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    'x-amz-fwd-header-content-range': v.optional(v.string()),
    'x-amz-fwd-header-content-type': v.optional(v.string()),
    'x-amz-fwd-header-x-amz-checksum-crc32': v.optional(v.string()),
    'x-amz-fwd-header-x-amz-checksum-crc32c': v.optional(v.string()),
    'x-amz-fwd-header-x-amz-checksum-sha1': v.optional(v.string()),
    'x-amz-fwd-header-x-amz-checksum-sha256': v.optional(v.string()),
    'x-amz-fwd-header-x-amz-delete-marker': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'x-amz-fwd-header-etag': v.optional(v.string()),
    'x-amz-fwd-header-expires': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'x-amz-fwd-header-x-amz-expiration': v.optional(v.string()),
    'x-amz-fwd-header-last-modified': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'x-amz-fwd-header-x-amz-missing-meta': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    'x-amz-fwd-header-x-amz-object-lock-mode': v.optional(v.picklist(['GOVERNANCE', 'COMPLIANCE'])),
    'x-amz-fwd-header-x-amz-object-lock-legal-hold': v.optional(v.picklist(['ON', 'OFF'])),
    'x-amz-fwd-header-x-amz-object-lock-retain-until-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'x-amz-fwd-header-x-amz-mp-parts-count': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    'x-amz-fwd-header-x-amz-replication-status': v.optional(
      v.picklist(['COMPLETE', 'PENDING', 'FAILED', 'REPLICA']),
    ),
    'x-amz-fwd-header-x-amz-request-charged': v.optional(
      v.pipe(
        v.literal('requester'),
        v.description(
          'If present, indicates that the requester was successfully charged for the request.',
        ),
      ),
    ),
    'x-amz-fwd-header-x-amz-restore': v.optional(v.string()),
    'x-amz-fwd-header-x-amz-server-side-encryption': v.optional(
      v.picklist(['AES256', 'aws:kms', 'aws:kms:dsse']),
    ),
    'x-amz-fwd-header-x-amz-server-side-encryption-customer-algorithm': v.optional(v.string()),
    'x-amz-fwd-header-x-amz-server-side-encryption-aws-kms-key-id': v.optional(v.string()),
    'x-amz-fwd-header-x-amz-server-side-encryption-customer-key-md5': v.optional(v.string()),
    'x-amz-fwd-header-x-amz-storage-class': v.optional(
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
    'x-amz-fwd-header-x-amz-tagging-count': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    'x-amz-fwd-header-x-amz-version-id': v.optional(v.string()),
    'x-amz-fwd-header-x-amz-server-side-encryption-bucket-key-enabled': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})
