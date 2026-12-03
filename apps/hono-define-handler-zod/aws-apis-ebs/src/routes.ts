import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StatusSchema = z.enum(['completed', 'pending', 'error'])

export type Status = z.infer<typeof StatusSchema>

export const CompleteSnapshotResponseSchema = z.object({
  Status: z
    .intersection(StatusSchema, z.any().meta({ description: 'The status of the snapshot.' }))
    .exactOptional(),
})

export type CompleteSnapshotResponse = z.infer<typeof CompleteSnapshotResponseSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const RequestThrottledExceptionSchema = z.any()

export type RequestThrottledException = z.infer<typeof RequestThrottledExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const BlockDataSchema = z.string()

export type BlockData = z.infer<typeof BlockDataSchema>

export const GetSnapshotBlockResponseSchema = z.object({
  BlockData: z
    .intersection(BlockDataSchema, z.any().meta({ description: 'The data content of the block.' }))
    .exactOptional(),
})

export type GetSnapshotBlockResponse = z.infer<typeof GetSnapshotBlockResponseSchema>

export const BlockIndexSchema = z.int().min(0)

export type BlockIndex = z.infer<typeof BlockIndexSchema>

export const BlockTokenSchema = z
  .string()
  .regex(/^[A-Za-z0-9+\/=]+$/)
  .max(256)

export type BlockToken = z.infer<typeof BlockTokenSchema>

export const ChangedBlockSchema = z
  .object({
    BlockIndex: z
      .intersection(BlockIndexSchema, z.any().meta({ description: 'The block index.' }))
      .exactOptional(),
    FirstBlockToken: z
      .intersection(
        BlockTokenSchema,
        z
          .any()
          .meta({
            description:
              'The block token for the block index of the <code>FirstSnapshotId</code> specified in the <code>ListChangedBlocks</code> operation. This value is absent if the first snapshot does not have the changed block that is on the second snapshot.',
          }),
      )
      .exactOptional(),
    SecondBlockToken: z
      .intersection(
        BlockTokenSchema,
        z
          .any()
          .meta({
            description:
              'The block token for the block index of the <code>SecondSnapshotId</code> specified in the <code>ListChangedBlocks</code> operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A block of data in an Amazon Elastic Block Store snapshot that is different from another snapshot of the same volume/snapshot lineage.',
  })

export type ChangedBlock = z.infer<typeof ChangedBlockSchema>

export const ChangedBlocksSchema = z.array(ChangedBlockSchema)

export type ChangedBlocks = z.infer<typeof ChangedBlocksSchema>

export const TimeStampSchema = z.iso.datetime({ offset: true })

export type TimeStamp = z.infer<typeof TimeStampSchema>

export const VolumeSizeSchema = z.int().min(1)

export type VolumeSize = z.infer<typeof VolumeSizeSchema>

export const BlockSizeSchema = z.int()

export type BlockSize = z.infer<typeof BlockSizeSchema>

export const PageTokenSchema = z
  .string()
  .regex(/^[A-Za-z0-9+\/=]+$/)
  .max(256)

export type PageToken = z.infer<typeof PageTokenSchema>

export const ListChangedBlocksResponseSchema = z.object({
  ChangedBlocks: z
    .intersection(
      ChangedBlocksSchema,
      z
        .any()
        .meta({
          description: 'An array of objects containing information about the changed blocks.',
        }),
    )
    .exactOptional(),
  ExpiryTime: z
    .intersection(
      TimeStampSchema,
      z.any().meta({ description: 'The time when the <code>BlockToken</code> expires.' }),
    )
    .exactOptional(),
  VolumeSize: z
    .intersection(VolumeSizeSchema, z.any().meta({ description: 'The size of the volume in GB.' }))
    .exactOptional(),
  BlockSize: z
    .intersection(
      BlockSizeSchema,
      z.any().meta({ description: 'The size of the blocks in the snapshot, in bytes.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListChangedBlocksResponse = z.infer<typeof ListChangedBlocksResponseSchema>

export const BlockSchema = z
  .object({
    BlockIndex: z
      .intersection(BlockIndexSchema, z.any().meta({ description: 'The block index.' }))
      .exactOptional(),
    BlockToken: z
      .intersection(
        BlockTokenSchema,
        z.any().meta({ description: 'The block token for the block index.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A block of data in an Amazon Elastic Block Store snapshot.' })

export type Block = z.infer<typeof BlockSchema>

export const BlocksSchema = z.array(BlockSchema)

export type Blocks = z.infer<typeof BlocksSchema>

export const ListSnapshotBlocksResponseSchema = z.object({
  Blocks: z
    .intersection(
      BlocksSchema,
      z.any().meta({ description: 'An array of objects containing information about the blocks.' }),
    )
    .exactOptional(),
  ExpiryTime: z
    .intersection(
      TimeStampSchema,
      z.any().meta({ description: 'The time when the <code>BlockToken</code> expires.' }),
    )
    .exactOptional(),
  VolumeSize: z
    .intersection(VolumeSizeSchema, z.any().meta({ description: 'The size of the volume in GB.' }))
    .exactOptional(),
  BlockSize: z
    .intersection(
      BlockSizeSchema,
      z.any().meta({ description: 'The size of the blocks in the snapshot, in bytes.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListSnapshotBlocksResponse = z.infer<typeof ListSnapshotBlocksResponseSchema>

export const PutSnapshotBlockResponseSchema = z.object({})

export type PutSnapshotBlockResponse = z.infer<typeof PutSnapshotBlockResponseSchema>

export const DescriptionSchema = z
  .string()
  .regex(/^[\S\s]+$/)
  .max(255)

export type Description = z.infer<typeof DescriptionSchema>

export const SnapshotIdSchema = z
  .string()
  .regex(/^snap-[0-9a-f]+$/)
  .min(1)
  .max(64)

export type SnapshotId = z.infer<typeof SnapshotIdSchema>

export const OwnerIdSchema = z.string().regex(/\S+/).min(1).max(24)

export type OwnerId = z.infer<typeof OwnerIdSchema>

export const TagKeySchema = z
  .string()
  .regex(/^[\S\s]+$/)
  .max(127)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^[\S\s]*$/)
  .max(255)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(TagKeySchema, z.any().meta({ description: 'The key of the tag.' }))
      .exactOptional(),
    Value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a tag.' })

export type Tag = z.infer<typeof TagSchema>

export const TagsSchema = z.array(TagSchema)

export type Tags = z.infer<typeof TagsSchema>

export const KmsKeyArnSchema = z
  .string()
  .regex(/arn:aws[a-z\-]*:kms:.*:[0-9]{12}:key\/.*/)
  .min(1)
  .max(2048)

export type KmsKeyArn = z.infer<typeof KmsKeyArnSchema>

export const StartSnapshotResponseSchema = z.object({
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the snapshot.' }),
    )
    .exactOptional(),
  SnapshotId: z
    .intersection(SnapshotIdSchema, z.any().meta({ description: 'The ID of the snapshot.' }))
    .exactOptional(),
  OwnerId: z
    .intersection(
      OwnerIdSchema,
      z.any().meta({ description: 'The Amazon Web Services account ID of the snapshot owner.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(StatusSchema, z.any().meta({ description: 'The status of the snapshot.' }))
    .exactOptional(),
  StartTime: z
    .intersection(
      TimeStampSchema,
      z.any().meta({ description: 'The timestamp when the snapshot was created.' }),
    )
    .exactOptional(),
  VolumeSize: z
    .intersection(
      VolumeSizeSchema,
      z.any().meta({ description: 'The size of the volume, in GiB.' }),
    )
    .exactOptional(),
  BlockSize: z
    .intersection(
      BlockSizeSchema,
      z.any().meta({ description: 'The size of the blocks in the snapshot, in bytes.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'The tags applied to the snapshot. You can specify up to 50 tags per snapshot. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html"> Tagging your Amazon EC2 resources</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
        }),
    )
    .exactOptional(),
  ParentSnapshotId: z
    .intersection(SnapshotIdSchema, z.any().meta({ description: 'The ID of the parent snapshot.' }))
    .exactOptional(),
  KmsKeyArn: z
    .intersection(
      KmsKeyArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Key Management Service (KMS) key used to encrypt the snapshot.',
        }),
    )
    .exactOptional(),
})

export type StartSnapshotResponse = z.infer<typeof StartSnapshotResponseSchema>

export const ConcurrentLimitExceededExceptionSchema = z.any()

export type ConcurrentLimitExceededException = z.infer<
  typeof ConcurrentLimitExceededExceptionSchema
>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ChangedBlocksCountSchema = z.int().min(0)

export type ChangedBlocksCount = z.infer<typeof ChangedBlocksCountSchema>

export const ChecksumSchema = z
  .string()
  .regex(/^[A-Za-z0-9+\/=]+$/)
  .max(64)

export type Checksum = z.infer<typeof ChecksumSchema>

export const ChecksumAggregationMethodSchema = z.literal('LINEAR')

export type ChecksumAggregationMethod = z.infer<typeof ChecksumAggregationMethodSchema>

export const ChecksumAlgorithmSchema = z.literal('SHA256')

export type ChecksumAlgorithm = z.infer<typeof ChecksumAlgorithmSchema>

export const CompleteSnapshotRequestSchema = z.object({})

export type CompleteSnapshotRequest = z.infer<typeof CompleteSnapshotRequestSchema>

export const DataLengthSchema = z.int()

export type DataLength = z.infer<typeof DataLengthSchema>

export const GetSnapshotBlockRequestSchema = z.object({})

export type GetSnapshotBlockRequest = z.infer<typeof GetSnapshotBlockRequestSchema>

export const IdempotencyTokenSchema = z
  .string()
  .regex(/^[\S]+$/)
  .max(255)

export type IdempotencyToken = z.infer<typeof IdempotencyTokenSchema>

export const MaxResultsSchema = z.int().min(100).max(10000)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListChangedBlocksRequestSchema = z.object({})

export type ListChangedBlocksRequest = z.infer<typeof ListChangedBlocksRequestSchema>

export const ListSnapshotBlocksRequestSchema = z.object({})

export type ListSnapshotBlocksRequest = z.infer<typeof ListSnapshotBlocksRequestSchema>

export const ProgressSchema = z.int().min(0).max(100)

export type Progress = z.infer<typeof ProgressSchema>

export const PutSnapshotBlockRequestSchema = z.object({
  BlockData: z.intersection(
    BlockDataSchema,
    z
      .any()
      .meta({
        description:
          '<p>The data to write to the block.</p> <p>The block data is not signed as part of the Signature Version 4 signing process. As a result, you must generate and provide a Base64-encoded SHA256 checksum for the block data using the <b>x-amz-Checksum</b> header. Also, you must specify the checksum algorithm using the <b>x-amz-Checksum-Algorithm</b> header. The checksum that you provide is part of the Signature Version 4 signing process. It is validated against a checksum generated by Amazon EBS to ensure the validity and authenticity of the data. If the checksums do not correspond, the request fails. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-accessing-snapshot.html#ebsapis-using-checksums"> Using checksums with the EBS direct APIs</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      }),
  ),
})

export type PutSnapshotBlockRequest = z.infer<typeof PutSnapshotBlockRequestSchema>

export const TimeoutSchema = z.int().min(10).max(4320)

export type Timeout = z.infer<typeof TimeoutSchema>

export const StartSnapshotRequestSchema = z.object({
  VolumeSize: z.intersection(
    VolumeSizeSchema,
    z
      .any()
      .meta({
        description:
          'The size of the volume, in GiB. The maximum size is <code>65536</code> GiB (64 TiB).',
      }),
  ),
  ParentSnapshotId: z
    .intersection(
      SnapshotIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the parent snapshot. If there is no parent snapshot, or if you are creating the first snapshot for an on-premises volume, omit this parameter.</p> <p>You can\'t specify <b>ParentSnapshotId</b> and <b>Encrypted</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>If you specify an encrypted parent snapshot, you must have permission to use the KMS key that was used to encrypt the parent snapshot. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'The tags to apply to the snapshot.' }))
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description for the snapshot.' }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully. The subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-direct-api-idempotency.html"> Idempotency for StartSnapshot API</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  Encrypted: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether to encrypt the snapshot.</p> <p>You can\'t specify <b>Encrypted</b> and <b> ParentSnapshotId</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
        }),
    )
    .exactOptional(),
  KmsKeyArn: z
    .intersection(
      KmsKeyArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the Key Management Service (KMS) key to be used to encrypt the snapshot.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
        }),
    )
    .exactOptional(),
  Timeout: z
    .intersection(
      TimeoutSchema,
      z
        .any()
        .meta({
          description:
            '<p>The amount of time (in minutes) after which the snapshot is automatically cancelled if:</p> <ul> <li> <p>No blocks are written to the snapshot.</p> </li> <li> <p>The snapshot is not completed after writing the last block of data.</p> </li> </ul> <p>If no value is specified, the timeout defaults to <code>60</code> minutes.</p>',
        }),
    )
    .exactOptional(),
})

export type StartSnapshotRequest = z.infer<typeof StartSnapshotRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postSnapshotsCompletionSnapshotIdXAmzChangedBlocksCountHandler = defineHandler({
  param: z.object({
    snapshotId: z
      .string()
      .regex(/^snap-[0-9a-f]+$/)
      .min(1)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-changedblockscount': z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
    'x-amz-checksum': z
      .string()
      .regex(/^[A-Za-z0-9+\/=]+$/)
      .max(64)
      .exactOptional(),
    'x-amz-checksum-algorithm': z.literal('SHA256').exactOptional(),
    'x-amz-checksum-aggregation-method': z.literal('LINEAR').exactOptional(),
  }),
  response: CompleteSnapshotResponseSchema,
})

export const getSnapshotsSnapshotIdBlocksBlockIndexBlockTokenHandler = defineHandler({
  param: z.object({
    snapshotId: z
      .string()
      .regex(/^snap-[0-9a-f]+$/)
      .min(1)
      .max(64),
    blockIndex: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  query: z.object({
    blockToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]+$/)
      .max(256),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSnapshotBlockResponseSchema,
})

export const getSnapshotsSecondSnapshotIdChangedblocksHandler = defineHandler({
  param: z.object({
    secondSnapshotId: z
      .string()
      .regex(/^snap-[0-9a-f]+$/)
      .min(1)
      .max(64),
  }),
  query: z.object({
    firstSnapshotId: z
      .string()
      .regex(/^snap-[0-9a-f]+$/)
      .min(1)
      .max(64)
      .exactOptional(),
    pageToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]+$/)
      .max(256)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(100).max(10000),
      )
      .exactOptional(),
    startingBlockIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListChangedBlocksResponseSchema,
})

export const getSnapshotsSnapshotIdBlocksHandler = defineHandler({
  param: z.object({
    snapshotId: z
      .string()
      .regex(/^snap-[0-9a-f]+$/)
      .min(1)
      .max(64),
  }),
  query: z.object({
    pageToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]+$/)
      .max(256)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(100).max(10000),
      )
      .exactOptional(),
    startingBlockIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListSnapshotBlocksResponseSchema,
})

export const putSnapshotsSnapshotIdBlocksBlockIndexXAmzDataLengthXAmzChecksumXAmzChecksumAlgorithmHandler =
  defineHandler({
    param: z.object({
      snapshotId: z
        .string()
        .regex(/^snap-[0-9a-f]+$/)
        .min(1)
        .max(64),
      blockIndex: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-length': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'x-amz-progress': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .exactOptional(),
      'x-amz-checksum': z
        .string()
        .regex(/^[A-Za-z0-9+\/=]+$/)
        .max(64),
      'x-amz-checksum-algorithm': z.literal('SHA256'),
    }),
    json: z.object({
      BlockData: z
        .string()
        .meta({
          description:
            '<p>The data to write to the block.</p> <p>The block data is not signed as part of the Signature Version 4 signing process. As a result, you must generate and provide a Base64-encoded SHA256 checksum for the block data using the <b>x-amz-Checksum</b> header. Also, you must specify the checksum algorithm using the <b>x-amz-Checksum-Algorithm</b> header. The checksum that you provide is part of the Signature Version 4 signing process. It is validated against a checksum generated by Amazon EBS to ensure the validity and authenticity of the data. If the checksums do not correspond, the request fails. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-accessing-snapshot.html#ebsapis-using-checksums"> Using checksums with the EBS direct APIs</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
        }),
    }),
    response: PutSnapshotBlockResponseSchema,
  })

export const postSnapshotsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    VolumeSize: z
      .int()
      .min(1)
      .meta({
        description:
          'The size of the volume, in GiB. The maximum size is <code>65536</code> GiB (64 TiB).',
      }),
    ParentSnapshotId: z
      .string()
      .regex(/^snap-[0-9a-f]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          '<p>The ID of the parent snapshot. If there is no parent snapshot, or if you are creating the first snapshot for an on-premises volume, omit this parameter.</p> <p>You can\'t specify <b>ParentSnapshotId</b> and <b>Encrypted</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>If you specify an encrypted parent snapshot, you must have permission to use the KMS key that was used to encrypt the parent snapshot. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
      })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .meta({ description: 'The tags to apply to the snapshot.' })
      .exactOptional(),
    Description: z
      .string()
      .regex(/^[\S\s]+$/)
      .max(255)
      .meta({ description: 'A description for the snapshot.' })
      .exactOptional(),
    ClientToken: z
      .string()
      .regex(/^[\S]+$/)
      .max(255)
      .meta({
        description:
          '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully. The subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-direct-api-idempotency.html"> Idempotency for StartSnapshot API</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      })
      .exactOptional(),
    Encrypted: z
      .boolean()
      .meta({
        description:
          '<p>Indicates whether to encrypt the snapshot.</p> <p>You can\'t specify <b>Encrypted</b> and <b> ParentSnapshotId</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
      })
      .exactOptional(),
    KmsKeyArn: z
      .string()
      .regex(/arn:aws[a-z\-]*:kms:.*:[0-9]{12}:key\/.*/)
      .min(1)
      .max(2048)
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the Key Management Service (KMS) key to be used to encrypt the snapshot.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
      })
      .exactOptional(),
    Timeout: z
      .int()
      .min(10)
      .max(4320)
      .meta({
        description:
          '<p>The amount of time (in minutes) after which the snapshot is automatically cancelled if:</p> <ul> <li> <p>No blocks are written to the snapshot.</p> </li> <li> <p>The snapshot is not completed after writing the last block of data.</p> </li> </ul> <p>If no value is specified, the timeout defaults to <code>60</code> minutes.</p>',
      })
      .exactOptional(),
  }),
  response: StartSnapshotResponseSchema,
})
