import { Type, type Static } from 'typebox'

export const StatusSchema = Type.Union([
  Type.Literal('completed'),
  Type.Literal('pending'),
  Type.Literal('error'),
])

export type Status = Static<typeof StatusSchema>

export const CompleteSnapshotResponseSchema = Type.Object({
  Status: Type.Optional(
    Type.Intersect([StatusSchema, Type.Any({ description: 'The status of the snapshot.' })]),
  ),
})

export type CompleteSnapshotResponse = Static<typeof CompleteSnapshotResponseSchema>

export const AccessDeniedExceptionSchema = Type.Any()

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = Type.Any()

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const RequestThrottledExceptionSchema = Type.Any()

export type RequestThrottledException = Static<typeof RequestThrottledExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any()

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const InternalServerExceptionSchema = Type.Any()

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const BlockDataSchema = Type.String()

export type BlockData = Static<typeof BlockDataSchema>

export const GetSnapshotBlockResponseSchema = Type.Object({
  BlockData: Type.Optional(
    Type.Intersect([BlockDataSchema, Type.Any({ description: 'The data content of the block.' })]),
  ),
})

export type GetSnapshotBlockResponse = Static<typeof GetSnapshotBlockResponseSchema>

export const BlockIndexSchema = Type.Integer({ minimum: 0 })

export type BlockIndex = Static<typeof BlockIndexSchema>

export const BlockTokenSchema = Type.String({ pattern: '^[A-Za-z0-9+/=]+$', maxLength: 256 })

export type BlockToken = Static<typeof BlockTokenSchema>

export const ChangedBlockSchema = Type.Object(
  {
    BlockIndex: Type.Optional(
      Type.Intersect([BlockIndexSchema, Type.Any({ description: 'The block index.' })]),
    ),
    FirstBlockToken: Type.Optional(
      Type.Intersect([
        BlockTokenSchema,
        Type.Any({
          description:
            'The block token for the block index of the <code>FirstSnapshotId</code> specified in the <code>ListChangedBlocks</code> operation. This value is absent if the first snapshot does not have the changed block that is on the second snapshot.',
        }),
      ]),
    ),
    SecondBlockToken: Type.Optional(
      Type.Intersect([
        BlockTokenSchema,
        Type.Any({
          description:
            'The block token for the block index of the <code>SecondSnapshotId</code> specified in the <code>ListChangedBlocks</code> operation.',
        }),
      ]),
    ),
  },
  {
    description:
      'A block of data in an Amazon Elastic Block Store snapshot that is different from another snapshot of the same volume/snapshot lineage.',
  },
)

export type ChangedBlock = Static<typeof ChangedBlockSchema>

export const ChangedBlocksSchema = Type.Array(ChangedBlockSchema)

export type ChangedBlocks = Static<typeof ChangedBlocksSchema>

export const TimeStampSchema = Type.String({ format: 'date-time' })

export type TimeStamp = Static<typeof TimeStampSchema>

export const VolumeSizeSchema = Type.Integer({ minimum: 1 })

export type VolumeSize = Static<typeof VolumeSizeSchema>

export const BlockSizeSchema = Type.Integer()

export type BlockSize = Static<typeof BlockSizeSchema>

export const PageTokenSchema = Type.String({ pattern: '^[A-Za-z0-9+/=]+$', maxLength: 256 })

export type PageToken = Static<typeof PageTokenSchema>

export const ListChangedBlocksResponseSchema = Type.Object({
  ChangedBlocks: Type.Optional(
    Type.Intersect([
      ChangedBlocksSchema,
      Type.Any({
        description: 'An array of objects containing information about the changed blocks.',
      }),
    ]),
  ),
  ExpiryTime: Type.Optional(
    Type.Intersect([
      TimeStampSchema,
      Type.Any({ description: 'The time when the <code>BlockToken</code> expires.' }),
    ]),
  ),
  VolumeSize: Type.Optional(
    Type.Intersect([VolumeSizeSchema, Type.Any({ description: 'The size of the volume in GB.' })]),
  ),
  BlockSize: Type.Optional(
    Type.Intersect([
      BlockSizeSchema,
      Type.Any({ description: 'The size of the blocks in the snapshot, in bytes.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PageTokenSchema,
      Type.Any({
        description:
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
      }),
    ]),
  ),
})

export type ListChangedBlocksResponse = Static<typeof ListChangedBlocksResponseSchema>

export const BlockSchema = Type.Object(
  {
    BlockIndex: Type.Optional(
      Type.Intersect([BlockIndexSchema, Type.Any({ description: 'The block index.' })]),
    ),
    BlockToken: Type.Optional(
      Type.Intersect([
        BlockTokenSchema,
        Type.Any({ description: 'The block token for the block index.' }),
      ]),
    ),
  },
  { description: 'A block of data in an Amazon Elastic Block Store snapshot.' },
)

export type Block = Static<typeof BlockSchema>

export const BlocksSchema = Type.Array(BlockSchema)

export type Blocks = Static<typeof BlocksSchema>

export const ListSnapshotBlocksResponseSchema = Type.Object({
  Blocks: Type.Optional(
    Type.Intersect([
      BlocksSchema,
      Type.Any({ description: 'An array of objects containing information about the blocks.' }),
    ]),
  ),
  ExpiryTime: Type.Optional(
    Type.Intersect([
      TimeStampSchema,
      Type.Any({ description: 'The time when the <code>BlockToken</code> expires.' }),
    ]),
  ),
  VolumeSize: Type.Optional(
    Type.Intersect([VolumeSizeSchema, Type.Any({ description: 'The size of the volume in GB.' })]),
  ),
  BlockSize: Type.Optional(
    Type.Intersect([
      BlockSizeSchema,
      Type.Any({ description: 'The size of the blocks in the snapshot, in bytes.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PageTokenSchema,
      Type.Any({
        description:
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
      }),
    ]),
  ),
})

export type ListSnapshotBlocksResponse = Static<typeof ListSnapshotBlocksResponseSchema>

export const PutSnapshotBlockResponseSchema = Type.Object({})

export type PutSnapshotBlockResponse = Static<typeof PutSnapshotBlockResponseSchema>

export const DescriptionSchema = Type.String({ pattern: '^[\\S\\s]+$', maxLength: 255 })

export type Description = Static<typeof DescriptionSchema>

export const SnapshotIdSchema = Type.String({
  pattern: '^snap-[0-9a-f]+$',
  minLength: 1,
  maxLength: 64,
})

export type SnapshotId = Static<typeof SnapshotIdSchema>

export const OwnerIdSchema = Type.String({ pattern: '\\S+', minLength: 1, maxLength: 24 })

export type OwnerId = Static<typeof OwnerIdSchema>

export const TagKeySchema = Type.String({ pattern: '^[\\S\\s]+$', maxLength: 127 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ pattern: '^[\\S\\s]*$', maxLength: 255 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([TagKeySchema, Type.Any({ description: 'The key of the tag.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'The value of the tag.' })]),
    ),
  },
  { description: 'Describes a tag.' },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Array(TagSchema)

export type Tags = Static<typeof TagsSchema>

export const KmsKeyArnSchema = Type.String({
  pattern: 'arn:aws[a-z\\-]*:kms:.*:[0-9]{12}:key/.*',
  minLength: 1,
  maxLength: 2048,
})

export type KmsKeyArn = Static<typeof KmsKeyArnSchema>

export const StartSnapshotResponseSchema = Type.Object({
  Description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'The description of the snapshot.' }),
    ]),
  ),
  SnapshotId: Type.Optional(
    Type.Intersect([SnapshotIdSchema, Type.Any({ description: 'The ID of the snapshot.' })]),
  ),
  OwnerId: Type.Optional(
    Type.Intersect([
      OwnerIdSchema,
      Type.Any({ description: 'The Amazon Web Services account ID of the snapshot owner.' }),
    ]),
  ),
  Status: Type.Optional(
    Type.Intersect([StatusSchema, Type.Any({ description: 'The status of the snapshot.' })]),
  ),
  StartTime: Type.Optional(
    Type.Intersect([
      TimeStampSchema,
      Type.Any({ description: 'The timestamp when the snapshot was created.' }),
    ]),
  ),
  VolumeSize: Type.Optional(
    Type.Intersect([
      VolumeSizeSchema,
      Type.Any({ description: 'The size of the volume, in GiB.' }),
    ]),
  ),
  BlockSize: Type.Optional(
    Type.Intersect([
      BlockSizeSchema,
      Type.Any({ description: 'The size of the blocks in the snapshot, in bytes.' }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          'The tags applied to the snapshot. You can specify up to 50 tags per snapshot. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html"> Tagging your Amazon EC2 resources</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
      }),
    ]),
  ),
  ParentSnapshotId: Type.Optional(
    Type.Intersect([SnapshotIdSchema, Type.Any({ description: 'The ID of the parent snapshot.' })]),
  ),
  KmsKeyArn: Type.Optional(
    Type.Intersect([
      KmsKeyArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Key Management Service (KMS) key used to encrypt the snapshot.',
      }),
    ]),
  ),
})

export type StartSnapshotResponse = Static<typeof StartSnapshotResponseSchema>

export const ConcurrentLimitExceededExceptionSchema = Type.Any()

export type ConcurrentLimitExceededException = Static<typeof ConcurrentLimitExceededExceptionSchema>

export const ConflictExceptionSchema = Type.Any()

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const BooleanSchema = Type.Boolean()

export type Boolean = Static<typeof BooleanSchema>

export const ChangedBlocksCountSchema = Type.Integer({ minimum: 0 })

export type ChangedBlocksCount = Static<typeof ChangedBlocksCountSchema>

export const ChecksumSchema = Type.String({ pattern: '^[A-Za-z0-9+/=]+$', maxLength: 64 })

export type Checksum = Static<typeof ChecksumSchema>

export const ChecksumAggregationMethodSchema = Type.Literal('LINEAR')

export type ChecksumAggregationMethod = Static<typeof ChecksumAggregationMethodSchema>

export const ChecksumAlgorithmSchema = Type.Literal('SHA256')

export type ChecksumAlgorithm = Static<typeof ChecksumAlgorithmSchema>

export const CompleteSnapshotRequestSchema = Type.Object({})

export type CompleteSnapshotRequest = Static<typeof CompleteSnapshotRequestSchema>

export const DataLengthSchema = Type.Integer()

export type DataLength = Static<typeof DataLengthSchema>

export const GetSnapshotBlockRequestSchema = Type.Object({})

export type GetSnapshotBlockRequest = Static<typeof GetSnapshotBlockRequestSchema>

export const IdempotencyTokenSchema = Type.String({ pattern: '^[\\S]+$', maxLength: 255 })

export type IdempotencyToken = Static<typeof IdempotencyTokenSchema>

export const MaxResultsSchema = Type.Integer({ minimum: 100, maximum: 10000 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListChangedBlocksRequestSchema = Type.Object({})

export type ListChangedBlocksRequest = Static<typeof ListChangedBlocksRequestSchema>

export const ListSnapshotBlocksRequestSchema = Type.Object({})

export type ListSnapshotBlocksRequest = Static<typeof ListSnapshotBlocksRequestSchema>

export const ProgressSchema = Type.Integer({ minimum: 0, maximum: 100 })

export type Progress = Static<typeof ProgressSchema>

export const PutSnapshotBlockRequestSchema = Type.Object({
  BlockData: Type.Intersect([
    BlockDataSchema,
    Type.Any({
      description:
        '<p>The data to write to the block.</p> <p>The block data is not signed as part of the Signature Version 4 signing process. As a result, you must generate and provide a Base64-encoded SHA256 checksum for the block data using the <b>x-amz-Checksum</b> header. Also, you must specify the checksum algorithm using the <b>x-amz-Checksum-Algorithm</b> header. The checksum that you provide is part of the Signature Version 4 signing process. It is validated against a checksum generated by Amazon EBS to ensure the validity and authenticity of the data. If the checksums do not correspond, the request fails. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-accessing-snapshot.html#ebsapis-using-checksums"> Using checksums with the EBS direct APIs</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    }),
  ]),
})

export type PutSnapshotBlockRequest = Static<typeof PutSnapshotBlockRequestSchema>

export const TimeoutSchema = Type.Integer({ minimum: 10, maximum: 4320 })

export type Timeout = Static<typeof TimeoutSchema>

export const StartSnapshotRequestSchema = Type.Object({
  VolumeSize: Type.Intersect([
    VolumeSizeSchema,
    Type.Any({
      description:
        'The size of the volume, in GiB. The maximum size is <code>65536</code> GiB (64 TiB).',
    }),
  ]),
  ParentSnapshotId: Type.Optional(
    Type.Intersect([
      SnapshotIdSchema,
      Type.Any({
        description:
          '<p>The ID of the parent snapshot. If there is no parent snapshot, or if you are creating the first snapshot for an on-premises volume, omit this parameter.</p> <p>You can\'t specify <b>ParentSnapshotId</b> and <b>Encrypted</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>If you specify an encrypted parent snapshot, you must have permission to use the KMS key that was used to encrypt the parent snapshot. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
      }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'The tags to apply to the snapshot.' })]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'A description for the snapshot.' }),
    ]),
  ),
  ClientToken: Type.Optional(
    Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully. The subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-direct-api-idempotency.html"> Idempotency for StartSnapshot API</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      }),
    ]),
  ),
  Encrypted: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          '<p>Indicates whether to encrypt the snapshot.</p> <p>You can\'t specify <b>Encrypted</b> and <b> ParentSnapshotId</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
      }),
    ]),
  ),
  KmsKeyArn: Type.Optional(
    Type.Intersect([
      KmsKeyArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the Key Management Service (KMS) key to be used to encrypt the snapshot.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
      }),
    ]),
  ),
  Timeout: Type.Optional(
    Type.Intersect([
      TimeoutSchema,
      Type.Any({
        description:
          '<p>The amount of time (in minutes) after which the snapshot is automatically cancelled if:</p> <ul> <li> <p>No blocks are written to the snapshot.</p> </li> <li> <p>The snapshot is not completed after writing the last block of data.</p> </li> </ul> <p>If no value is specified, the timeout defaults to <code>60</code> minutes.</p>',
      }),
    ]),
  ),
})

export type StartSnapshotRequest = Static<typeof StartSnapshotRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
