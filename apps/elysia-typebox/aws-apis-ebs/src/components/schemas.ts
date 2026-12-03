import { t } from 'elysia'

export const StatusSchema = t.UnionEnum(['completed', 'pending', 'error'], { default: undefined })

export const CompleteSnapshotResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
})

export const AccessDeniedExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const RequestThrottledExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const BlockDataSchema = t.String()

export const GetSnapshotBlockResponseSchema = t.Object({
  BlockData: t.Optional(t.Intersect([BlockDataSchema, t.Unknown()])),
})

export const BlockIndexSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const BlockTokenSchema = t.String({ pattern: '^[A-Za-z0-9+/=]+$', maxLength: 256 })

export const ChangedBlockSchema = t.Object(
  {
    BlockIndex: t.Optional(t.Intersect([BlockIndexSchema, t.Unknown()])),
    FirstBlockToken: t.Optional(t.Intersect([BlockTokenSchema, t.Unknown()])),
    SecondBlockToken: t.Optional(t.Intersect([BlockTokenSchema, t.Unknown()])),
  },
  {
    description:
      'A block of data in an Amazon Elastic Block Store snapshot that is different from another snapshot of the same volume/snapshot lineage.',
  },
)

export const ChangedBlocksSchema = t.Array(ChangedBlockSchema)

export const TimeStampSchema = t.Date()

export const VolumeSizeSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const BlockSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const PageTokenSchema = t.String({ pattern: '^[A-Za-z0-9+/=]+$', maxLength: 256 })

export const ListChangedBlocksResponseSchema = t.Object({
  ChangedBlocks: t.Optional(t.Intersect([ChangedBlocksSchema, t.Unknown()])),
  ExpiryTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
  VolumeSize: t.Optional(t.Intersect([VolumeSizeSchema, t.Unknown()])),
  BlockSize: t.Optional(t.Intersect([BlockSizeSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const BlockSchema = t.Object(
  {
    BlockIndex: t.Optional(t.Intersect([BlockIndexSchema, t.Unknown()])),
    BlockToken: t.Optional(t.Intersect([BlockTokenSchema, t.Unknown()])),
  },
  { description: 'A block of data in an Amazon Elastic Block Store snapshot.' },
)

export const BlocksSchema = t.Array(BlockSchema)

export const ListSnapshotBlocksResponseSchema = t.Object({
  Blocks: t.Optional(t.Intersect([BlocksSchema, t.Unknown()])),
  ExpiryTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
  VolumeSize: t.Optional(t.Intersect([VolumeSizeSchema, t.Unknown()])),
  BlockSize: t.Optional(t.Intersect([BlockSizeSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const PutSnapshotBlockResponseSchema = t.Object({})

export const DescriptionSchema = t.String({ pattern: '^[\\S\\s]+$', maxLength: 255 })

export const SnapshotIdSchema = t.String({
  pattern: '^snap-[0-9a-f]+$',
  minLength: 1,
  maxLength: 64,
})

export const OwnerIdSchema = t.String({ pattern: '\\S+', minLength: 1, maxLength: 24 })

export const TagKeySchema = t.String({ pattern: '^[\\S\\s]+$', maxLength: 127 })

export const TagValueSchema = t.String({ pattern: '^[\\S\\s]*$', maxLength: 255 })

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { description: 'Describes a tag.' },
)

export const TagsSchema = t.Array(TagSchema)

export const KmsKeyArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:kms:.*:[0-9]{12}:key/.*',
  minLength: 1,
  maxLength: 2048,
})

export const StartSnapshotResponseSchema = t.Object({
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
  OwnerId: t.Optional(t.Intersect([OwnerIdSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  StartTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
  VolumeSize: t.Optional(t.Intersect([VolumeSizeSchema, t.Unknown()])),
  BlockSize: t.Optional(t.Intersect([BlockSizeSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  ParentSnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
  KmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
})

export const ConcurrentLimitExceededExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const BooleanSchema = t.Boolean()

export const ChangedBlocksCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ChecksumSchema = t.String({ pattern: '^[A-Za-z0-9+/=]+$', maxLength: 64 })

export const ChecksumAggregationMethodSchema = t.Literal('LINEAR')

export const ChecksumAlgorithmSchema = t.Literal('SHA256')

export const CompleteSnapshotRequestSchema = t.Object({}, { title: 'CompleteSnapshotRequest' })

export const DataLengthSchema = t.Integer({ maximum: 9007199254740991 })

export const GetSnapshotBlockRequestSchema = t.Object({}, { title: 'GetSnapshotBlockRequest' })

export const IdempotencyTokenSchema = t.String({ pattern: '^[\\S]+$', maxLength: 255 })

export const MaxResultsSchema = t.Integer({ minimum: 100, maximum: 10000 })

export const ListChangedBlocksRequestSchema = t.Object({}, { title: 'ListChangedBlocksRequest' })

export const ListSnapshotBlocksRequestSchema = t.Object({}, { title: 'ListSnapshotBlocksRequest' })

export const ProgressSchema = t.Integer({ minimum: 0, maximum: 100 })

export const PutSnapshotBlockRequestSchema = t.Object(
  { BlockData: t.Intersect([BlockDataSchema, t.Unknown()]) },
  { title: 'PutSnapshotBlockRequest' },
)

export const TimeoutSchema = t.Integer({ minimum: 10, maximum: 4320 })

export const StartSnapshotRequestSchema = t.Object(
  {
    VolumeSize: t.Intersect([VolumeSizeSchema, t.Unknown()]),
    ParentSnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
  },
  { title: 'StartSnapshotRequest' },
)
