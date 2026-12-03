import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StatusSchema = v.picklist(['completed', 'pending', 'error'])

export type Status = v.InferOutput<typeof StatusSchema>

export const CompleteSnapshotResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusSchema,
      v.pipe(v.any(), v.description('The status of the snapshot.')),
    ]),
  }),
)

export type CompleteSnapshotResponse = v.InferOutput<typeof CompleteSnapshotResponseSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const RequestThrottledExceptionSchema = v.any()

export type RequestThrottledException = v.InferOutput<typeof RequestThrottledExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const BlockDataSchema = v.string()

export type BlockData = v.InferOutput<typeof BlockDataSchema>

export const GetSnapshotBlockResponseSchema = v.partial(
  v.object({
    BlockData: v.intersect([
      BlockDataSchema,
      v.pipe(v.any(), v.description('The data content of the block.')),
    ]),
  }),
)

export type GetSnapshotBlockResponse = v.InferOutput<typeof GetSnapshotBlockResponseSchema>

export const BlockIndexSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type BlockIndex = v.InferOutput<typeof BlockIndexSchema>

export const BlockTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9+\/=]+$/),
  v.maxCodePoints(256),
)

export type BlockToken = v.InferOutput<typeof BlockTokenSchema>

export const ChangedBlockSchema = v.pipe(
  v.partial(
    v.object({
      BlockIndex: v.intersect([
        BlockIndexSchema,
        v.pipe(v.any(), v.description('The block index.')),
      ]),
      FirstBlockToken: v.intersect([
        BlockTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The block token for the block index of the <code>FirstSnapshotId</code> specified in the <code>ListChangedBlocks</code> operation. This value is absent if the first snapshot does not have the changed block that is on the second snapshot.',
          ),
        ),
      ]),
      SecondBlockToken: v.intersect([
        BlockTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The block token for the block index of the <code>SecondSnapshotId</code> specified in the <code>ListChangedBlocks</code> operation.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A block of data in an Amazon Elastic Block Store snapshot that is different from another snapshot of the same volume/snapshot lineage.',
  ),
)

export type ChangedBlock = v.InferOutput<typeof ChangedBlockSchema>

export const ChangedBlocksSchema = v.array(ChangedBlockSchema)

export type ChangedBlocks = v.InferOutput<typeof ChangedBlocksSchema>

export const TimeStampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimeStamp = v.InferOutput<typeof TimeStampSchema>

export const VolumeSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type VolumeSize = v.InferOutput<typeof VolumeSizeSchema>

export const BlockSizeSchema = v.pipe(v.number(), v.integer())

export type BlockSize = v.InferOutput<typeof BlockSizeSchema>

export const PageTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9+\/=]+$/),
  v.maxCodePoints(256),
)

export type PageToken = v.InferOutput<typeof PageTokenSchema>

export const ListChangedBlocksResponseSchema = v.partial(
  v.object({
    ChangedBlocks: v.intersect([
      ChangedBlocksSchema,
      v.pipe(
        v.any(),
        v.description('An array of objects containing information about the changed blocks.'),
      ),
    ]),
    ExpiryTime: v.intersect([
      TimeStampSchema,
      v.pipe(v.any(), v.description('The time when the <code>BlockToken</code> expires.')),
    ]),
    VolumeSize: v.intersect([
      VolumeSizeSchema,
      v.pipe(v.any(), v.description('The size of the volume in GB.')),
    ]),
    BlockSize: v.intersect([
      BlockSizeSchema,
      v.pipe(v.any(), v.description('The size of the blocks in the snapshot, in bytes.')),
    ]),
    NextToken: v.intersect([
      PageTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListChangedBlocksResponse = v.InferOutput<typeof ListChangedBlocksResponseSchema>

export const BlockSchema = v.pipe(
  v.partial(
    v.object({
      BlockIndex: v.intersect([
        BlockIndexSchema,
        v.pipe(v.any(), v.description('The block index.')),
      ]),
      BlockToken: v.intersect([
        BlockTokenSchema,
        v.pipe(v.any(), v.description('The block token for the block index.')),
      ]),
    }),
  ),
  v.description('A block of data in an Amazon Elastic Block Store snapshot.'),
)

export type Block = v.InferOutput<typeof BlockSchema>

export const BlocksSchema = v.array(BlockSchema)

export type Blocks = v.InferOutput<typeof BlocksSchema>

export const ListSnapshotBlocksResponseSchema = v.partial(
  v.object({
    Blocks: v.intersect([
      BlocksSchema,
      v.pipe(
        v.any(),
        v.description('An array of objects containing information about the blocks.'),
      ),
    ]),
    ExpiryTime: v.intersect([
      TimeStampSchema,
      v.pipe(v.any(), v.description('The time when the <code>BlockToken</code> expires.')),
    ]),
    VolumeSize: v.intersect([
      VolumeSizeSchema,
      v.pipe(v.any(), v.description('The size of the volume in GB.')),
    ]),
    BlockSize: v.intersect([
      BlockSizeSchema,
      v.pipe(v.any(), v.description('The size of the blocks in the snapshot, in bytes.')),
    ]),
    NextToken: v.intersect([
      PageTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListSnapshotBlocksResponse = v.InferOutput<typeof ListSnapshotBlocksResponseSchema>

export const PutSnapshotBlockResponseSchema = v.partial(v.object({}))

export type PutSnapshotBlockResponse = v.InferOutput<typeof PutSnapshotBlockResponseSchema>

export const DescriptionSchema = v.pipe(v.string(), v.regex(/^[\S\s]+$/), v.maxCodePoints(255))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const SnapshotIdSchema = v.pipe(
  v.string(),
  v.regex(/^snap-[0-9a-f]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type SnapshotId = v.InferOutput<typeof SnapshotIdSchema>

export const OwnerIdSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.minCodePoints(1),
  v.maxCodePoints(24),
)

export type OwnerId = v.InferOutput<typeof OwnerIdSchema>

export const TagKeySchema = v.pipe(v.string(), v.regex(/^[\S\s]+$/), v.maxCodePoints(127))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.maxCodePoints(255))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key of the tag.'))]),
      Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
    }),
  ),
  v.description('Describes a tag.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.array(TagSchema)

export type Tags = v.InferOutput<typeof TagsSchema>

export const KmsKeyArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws[a-z\-]*:kms:.*:[0-9]{12}:key\/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type KmsKeyArn = v.InferOutput<typeof KmsKeyArnSchema>

export const StartSnapshotResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the snapshot.')),
    ]),
    SnapshotId: v.intersect([
      SnapshotIdSchema,
      v.pipe(v.any(), v.description('The ID of the snapshot.')),
    ]),
    OwnerId: v.intersect([
      OwnerIdSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services account ID of the snapshot owner.')),
    ]),
    Status: v.intersect([
      StatusSchema,
      v.pipe(v.any(), v.description('The status of the snapshot.')),
    ]),
    StartTime: v.intersect([
      TimeStampSchema,
      v.pipe(v.any(), v.description('The timestamp when the snapshot was created.')),
    ]),
    VolumeSize: v.intersect([
      VolumeSizeSchema,
      v.pipe(v.any(), v.description('The size of the volume, in GiB.')),
    ]),
    BlockSize: v.intersect([
      BlockSizeSchema,
      v.pipe(v.any(), v.description('The size of the blocks in the snapshot, in bytes.')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags applied to the snapshot. You can specify up to 50 tags per snapshot. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html"> Tagging your Amazon EC2 resources</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
        ),
      ),
    ]),
    ParentSnapshotId: v.intersect([
      SnapshotIdSchema,
      v.pipe(v.any(), v.description('The ID of the parent snapshot.')),
    ]),
    KmsKeyArn: v.intersect([
      KmsKeyArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Key Management Service (KMS) key used to encrypt the snapshot.',
        ),
      ),
    ]),
  }),
)

export type StartSnapshotResponse = v.InferOutput<typeof StartSnapshotResponseSchema>

export const ConcurrentLimitExceededExceptionSchema = v.any()

export type ConcurrentLimitExceededException = v.InferOutput<
  typeof ConcurrentLimitExceededExceptionSchema
>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ChangedBlocksCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type ChangedBlocksCount = v.InferOutput<typeof ChangedBlocksCountSchema>

export const ChecksumSchema = v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=]+$/), v.maxCodePoints(64))

export type Checksum = v.InferOutput<typeof ChecksumSchema>

export const ChecksumAggregationMethodSchema = v.literal('LINEAR')

export type ChecksumAggregationMethod = v.InferOutput<typeof ChecksumAggregationMethodSchema>

export const ChecksumAlgorithmSchema = v.literal('SHA256')

export type ChecksumAlgorithm = v.InferOutput<typeof ChecksumAlgorithmSchema>

export const CompleteSnapshotRequestSchema = v.partial(v.object({}))

export type CompleteSnapshotRequest = v.InferOutput<typeof CompleteSnapshotRequestSchema>

export const DataLengthSchema = v.pipe(v.number(), v.integer())

export type DataLength = v.InferOutput<typeof DataLengthSchema>

export const GetSnapshotBlockRequestSchema = v.partial(v.object({}))

export type GetSnapshotBlockRequest = v.InferOutput<typeof GetSnapshotBlockRequestSchema>

export const IdempotencyTokenSchema = v.pipe(v.string(), v.regex(/^[\S]+$/), v.maxCodePoints(255))

export type IdempotencyToken = v.InferOutput<typeof IdempotencyTokenSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(10000))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListChangedBlocksRequestSchema = v.partial(v.object({}))

export type ListChangedBlocksRequest = v.InferOutput<typeof ListChangedBlocksRequestSchema>

export const ListSnapshotBlocksRequestSchema = v.partial(v.object({}))

export type ListSnapshotBlocksRequest = v.InferOutput<typeof ListSnapshotBlocksRequestSchema>

export const ProgressSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))

export type Progress = v.InferOutput<typeof ProgressSchema>

export const PutSnapshotBlockRequestSchema = v.object({
  BlockData: v.intersect([
    BlockDataSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The data to write to the block.</p> <p>The block data is not signed as part of the Signature Version 4 signing process. As a result, you must generate and provide a Base64-encoded SHA256 checksum for the block data using the <b>x-amz-Checksum</b> header. Also, you must specify the checksum algorithm using the <b>x-amz-Checksum-Algorithm</b> header. The checksum that you provide is part of the Signature Version 4 signing process. It is validated against a checksum generated by Amazon EBS to ensure the validity and authenticity of the data. If the checksums do not correspond, the request fails. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-accessing-snapshot.html#ebsapis-using-checksums"> Using checksums with the EBS direct APIs</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      ),
    ),
  ]),
})

export type PutSnapshotBlockRequest = v.InferOutput<typeof PutSnapshotBlockRequestSchema>

export const TimeoutSchema = v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(4320))

export type Timeout = v.InferOutput<typeof TimeoutSchema>

export const StartSnapshotRequestSchema = v.object({
  VolumeSize: v.intersect([
    VolumeSizeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The size of the volume, in GiB. The maximum size is <code>65536</code> GiB (64 TiB).',
      ),
    ),
  ]),
  ParentSnapshotId: v.optional(
    v.intersect([
      SnapshotIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the parent snapshot. If there is no parent snapshot, or if you are creating the first snapshot for an on-premises volume, omit this parameter.</p> <p>You can\'t specify <b>ParentSnapshotId</b> and <b>Encrypted</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>If you specify an encrypted parent snapshot, you must have permission to use the KMS key that was used to encrypt the parent snapshot. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([TagsSchema, v.pipe(v.any(), v.description('The tags to apply to the snapshot.'))]),
  ),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description for the snapshot.')),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully. The subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-direct-api-idempotency.html"> Idempotency for StartSnapshot API</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  Encrypted: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether to encrypt the snapshot.</p> <p>You can\'t specify <b>Encrypted</b> and <b> ParentSnapshotId</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
        ),
      ),
    ]),
  ),
  KmsKeyArn: v.optional(
    v.intersect([
      KmsKeyArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the Key Management Service (KMS) key to be used to encrypt the snapshot.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
        ),
      ),
    ]),
  ),
  Timeout: v.optional(
    v.intersect([
      TimeoutSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The amount of time (in minutes) after which the snapshot is automatically cancelled if:</p> <ul> <li> <p>No blocks are written to the snapshot.</p> </li> <li> <p>The snapshot is not completed after writing the last block of data.</p> </li> </ul> <p>If no value is specified, the timeout defaults to <code>60</code> minutes.</p>',
        ),
      ),
    ]),
  ),
})

export type StartSnapshotRequest = v.InferOutput<typeof StartSnapshotRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postSnapshotsCompletionSnapshotIdXAmzChangedBlocksCountHandler = defineHandler({
  param: v.object({
    snapshotId: v.pipe(
      v.string(),
      v.regex(/^snap-[0-9a-f]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-changedblockscount': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
    'x-amz-checksum': v.optional(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=]+$/), v.maxCodePoints(64)),
    ),
    'x-amz-checksum-algorithm': v.optional(v.literal('SHA256')),
    'x-amz-checksum-aggregation-method': v.optional(v.literal('LINEAR')),
  }),
  response: CompleteSnapshotResponseSchema,
})

export const getSnapshotsSnapshotIdBlocksBlockIndexBlockTokenHandler = defineHandler({
  param: v.object({
    snapshotId: v.pipe(
      v.string(),
      v.regex(/^snap-[0-9a-f]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
    blockIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
  }),
  query: v.object({
    blockToken: v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=]+$/), v.maxCodePoints(256)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetSnapshotBlockResponseSchema,
})

export const getSnapshotsSecondSnapshotIdChangedblocksHandler = defineHandler({
  param: v.object({
    secondSnapshotId: v.pipe(
      v.string(),
      v.regex(/^snap-[0-9a-f]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.partial(
    v.object({
      firstSnapshotId: v.pipe(
        v.string(),
        v.regex(/^snap-[0-9a-f]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      pageToken: v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=]+$/), v.maxCodePoints(256)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 100, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(100),
        v.maxValue(10000),
      ),
      startingBlockIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListChangedBlocksResponseSchema,
})

export const getSnapshotsSnapshotIdBlocksHandler = defineHandler({
  param: v.object({
    snapshotId: v.pipe(
      v.string(),
      v.regex(/^snap-[0-9a-f]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.partial(
    v.object({
      pageToken: v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=]+$/), v.maxCodePoints(256)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 100, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(100),
        v.maxValue(10000),
      ),
      startingBlockIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListSnapshotBlocksResponseSchema,
})

export const putSnapshotsSnapshotIdBlocksBlockIndexXAmzDataLengthXAmzChecksumXAmzChecksumAlgorithmHandler =
  defineHandler({
    param: v.object({
      snapshotId: v.pipe(
        v.string(),
        v.regex(/^snap-[0-9a-f]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      blockIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    }),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-length': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'x-amz-progress': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(100),
        ),
      ),
      'x-amz-checksum': v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=]+$/), v.maxCodePoints(64)),
      'x-amz-checksum-algorithm': v.literal('SHA256'),
    }),
    json: v.object({
      BlockData: v.pipe(
        v.string(),
        v.description(
          '<p>The data to write to the block.</p> <p>The block data is not signed as part of the Signature Version 4 signing process. As a result, you must generate and provide a Base64-encoded SHA256 checksum for the block data using the <b>x-amz-Checksum</b> header. Also, you must specify the checksum algorithm using the <b>x-amz-Checksum-Algorithm</b> header. The checksum that you provide is part of the Signature Version 4 signing process. It is validated against a checksum generated by Amazon EBS to ensure the validity and authenticity of the data. If the checksums do not correspond, the request fails. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-accessing-snapshot.html#ebsapis-using-checksums"> Using checksums with the EBS direct APIs</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
        ),
      ),
    }),
    response: PutSnapshotBlockResponseSchema,
  })

export const postSnapshotsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    VolumeSize: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'The size of the volume, in GiB. The maximum size is <code>65536</code> GiB (64 TiB).',
      ),
    ),
    ParentSnapshotId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^snap-[0-9a-f]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          '<p>The ID of the parent snapshot. If there is no parent snapshot, or if you are creating the first snapshot for an on-premises volume, omit this parameter.</p> <p>You can\'t specify <b>ParentSnapshotId</b> and <b>Encrypted</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>If you specify an encrypted parent snapshot, you must have permission to use the KMS key that was used to encrypt the parent snapshot. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(v.array(TagSchema), v.description('The tags to apply to the snapshot.')),
    ),
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]+$/), v.maxCodePoints(255)),
        v.description('A description for the snapshot.'),
      ),
    ),
    ClientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[\S]+$/), v.maxCodePoints(255)),
        v.description(
          '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully. The subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-direct-api-idempotency.html"> Idempotency for StartSnapshot API</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
        ),
      ),
    ),
    Encrypted: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '<p>Indicates whether to encrypt the snapshot.</p> <p>You can\'t specify <b>Encrypted</b> and <b> ParentSnapshotId</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
        ),
      ),
    ),
    KmsKeyArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:aws[a-z\-]*:kms:.*:[0-9]{12}:key\/.*/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the Key Management Service (KMS) key to be used to encrypt the snapshot.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
        ),
      ),
    ),
    Timeout: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(4320)),
        v.description(
          '<p>The amount of time (in minutes) after which the snapshot is automatically cancelled if:</p> <ul> <li> <p>No blocks are written to the snapshot.</p> </li> <li> <p>The snapshot is not completed after writing the last block of data.</p> </li> </ul> <p>If no value is specified, the timeout defaults to <code>60</code> minutes.</p>',
        ),
      ),
    ),
  }),
  response: StartSnapshotResponseSchema,
})
