import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StatusSchema = v.pipe(
  v.picklist(['completed', 'pending', 'error']),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const CompleteSnapshotResponseSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The status of the snapshot.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CompleteSnapshotResponse' }),
)

export type CompleteSnapshotResponse = v.InferOutput<typeof CompleteSnapshotResponseSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const RequestThrottledExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RequestThrottledException' }),
)

export type RequestThrottledException = v.InferOutput<typeof RequestThrottledExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const BlockDataSchema = v.pipe(v.string(), v.metadata({ ref: 'BlockData' }))

export type BlockData = v.InferOutput<typeof BlockDataSchema>

export const GetSnapshotBlockResponseSchema = v.pipe(
  v.partial(
    v.object({
      BlockData: v.intersect([
        BlockDataSchema,
        v.pipe(v.any(), v.description('The data content of the block.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSnapshotBlockResponse' }),
)

export type GetSnapshotBlockResponse = v.InferOutput<typeof GetSnapshotBlockResponseSchema>

export const BlockIndexSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'BlockIndex' }),
)

export type BlockIndex = v.InferOutput<typeof BlockIndexSchema>

export const BlockTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=]+$/), v.maxCodePoints(256)),
  v.metadata({ ref: 'BlockToken' }),
)

export type BlockToken = v.InferOutput<typeof BlockTokenSchema>

export const ChangedBlockSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ChangedBlock' }),
)

export type ChangedBlock = v.InferOutput<typeof ChangedBlockSchema>

export const ChangedBlocksSchema = v.pipe(
  v.array(ChangedBlockSchema),
  v.metadata({ ref: 'ChangedBlocks' }),
)

export type ChangedBlocks = v.InferOutput<typeof ChangedBlocksSchema>

export const TimeStampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'TimeStamp' }),
)

export type TimeStamp = v.InferOutput<typeof TimeStampSchema>

export const VolumeSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'VolumeSize' }),
)

export type VolumeSize = v.InferOutput<typeof VolumeSizeSchema>

export const BlockSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'BlockSize' }),
)

export type BlockSize = v.InferOutput<typeof BlockSizeSchema>

export const PageTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=]+$/), v.maxCodePoints(256)),
  v.metadata({ ref: 'PageToken' }),
)

export type PageToken = v.InferOutput<typeof PageTokenSchema>

export const ListChangedBlocksResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListChangedBlocksResponse' }),
)

export type ListChangedBlocksResponse = v.InferOutput<typeof ListChangedBlocksResponseSchema>

export const BlockSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Block' }),
)

export type Block = v.InferOutput<typeof BlockSchema>

export const BlocksSchema = v.pipe(v.array(BlockSchema), v.metadata({ ref: 'Blocks' }))

export type Blocks = v.InferOutput<typeof BlocksSchema>

export const ListSnapshotBlocksResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListSnapshotBlocksResponse' }),
)

export type ListSnapshotBlocksResponse = v.InferOutput<typeof ListSnapshotBlocksResponseSchema>

export const PutSnapshotBlockResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutSnapshotBlockResponse' }),
)

export type PutSnapshotBlockResponse = v.InferOutput<typeof PutSnapshotBlockResponseSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\S\s]+$/), v.maxCodePoints(255)),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const SnapshotIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^snap-[0-9a-f]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'SnapshotId' }),
)

export type SnapshotId = v.InferOutput<typeof SnapshotIdSchema>

export const OwnerIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(24)),
  v.metadata({ ref: 'OwnerId' }),
)

export type OwnerId = v.InferOutput<typeof OwnerIdSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\S\s]+$/), v.maxCodePoints(127)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.maxCodePoints(255)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key of the tag.'))]),
        Value: v.intersect([
          TagValueSchema,
          v.pipe(v.any(), v.description('The value of the tag.')),
        ]),
      }),
    ),
    v.description('Describes a tag.'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.pipe(v.array(TagSchema), v.metadata({ ref: 'Tags' }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const KmsKeyArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws[a-z\-]*:kms:.*:[0-9]{12}:key\/.*/),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'KmsKeyArn' }),
)

export type KmsKeyArn = v.InferOutput<typeof KmsKeyArnSchema>

export const StartSnapshotResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'StartSnapshotResponse' }),
)

export type StartSnapshotResponse = v.InferOutput<typeof StartSnapshotResponseSchema>

export const ConcurrentLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConcurrentLimitExceededException' }),
)

export type ConcurrentLimitExceededException = v.InferOutput<
  typeof ConcurrentLimitExceededExceptionSchema
>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ChangedBlocksCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'ChangedBlocksCount' }),
)

export type ChangedBlocksCount = v.InferOutput<typeof ChangedBlocksCountSchema>

export const ChecksumSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=]+$/), v.maxCodePoints(64)),
  v.metadata({ ref: 'Checksum' }),
)

export type Checksum = v.InferOutput<typeof ChecksumSchema>

export const ChecksumAggregationMethodSchema = v.pipe(
  v.literal('LINEAR'),
  v.metadata({ ref: 'ChecksumAggregationMethod' }),
)

export type ChecksumAggregationMethod = v.InferOutput<typeof ChecksumAggregationMethodSchema>

export const ChecksumAlgorithmSchema = v.pipe(
  v.literal('SHA256'),
  v.metadata({ ref: 'ChecksumAlgorithm' }),
)

export type ChecksumAlgorithm = v.InferOutput<typeof ChecksumAlgorithmSchema>

export const CompleteSnapshotRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CompleteSnapshotRequest' }),
)

export type CompleteSnapshotRequest = v.InferOutput<typeof CompleteSnapshotRequestSchema>

export const DataLengthSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'DataLength' }),
)

export type DataLength = v.InferOutput<typeof DataLengthSchema>

export const GetSnapshotBlockRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetSnapshotBlockRequest' }),
)

export type GetSnapshotBlockRequest = v.InferOutput<typeof GetSnapshotBlockRequestSchema>

export const IdempotencyTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\S]+$/), v.maxCodePoints(255)),
  v.metadata({ ref: 'IdempotencyToken' }),
)

export type IdempotencyToken = v.InferOutput<typeof IdempotencyTokenSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(10000)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListChangedBlocksRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListChangedBlocksRequest' }),
)

export type ListChangedBlocksRequest = v.InferOutput<typeof ListChangedBlocksRequestSchema>

export const ListSnapshotBlocksRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListSnapshotBlocksRequest' }),
)

export type ListSnapshotBlocksRequest = v.InferOutput<typeof ListSnapshotBlocksRequestSchema>

export const ProgressSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'Progress' }),
)

export type Progress = v.InferOutput<typeof ProgressSchema>

export const PutSnapshotBlockRequestSchema = v.pipe(
  v.object({
    BlockData: v.intersect([
      BlockDataSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The data to write to the block.</p> <p>The block data is not signed as part of the Signature Version 4 signing process. As a result, you must generate and provide a Base64-encoded SHA256 checksum for the block data using the <b>x-amz-Checksum</b> header. Also, you must specify the checksum algorithm using the <b>x-amz-Checksum-Algorithm</b> header. The checksum that you provide is part of the Signature Version 4 signing process. It is validated against a checksum generated by Amazon EBS to ensure the validity and authenticity of the data. If the checksums do not correspond, the request fails. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-accessing-snapshot.html#ebsapis-using-checksums"> Using checksums with the EBS direct APIs</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutSnapshotBlockRequest' }),
)

export type PutSnapshotBlockRequest = v.InferOutput<typeof PutSnapshotBlockRequestSchema>

export const TimeoutSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(4320)),
  v.metadata({ ref: 'Timeout' }),
)

export type Timeout = v.InferOutput<typeof TimeoutSchema>

export const StartSnapshotRequestSchema = v.pipe(
  v.object({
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
      v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The tags to apply to the snapshot.')),
      ]),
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
  }),
  v.metadata({ ref: 'StartSnapshotRequest' }),
)

export type StartSnapshotRequest = v.InferOutput<typeof StartSnapshotRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
