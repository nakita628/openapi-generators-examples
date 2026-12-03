import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StatusSchema = type("'completed' | 'pending' | 'error'")

export type Status = typeof StatusSchema.infer

export const CompleteSnapshotResponseSchema = type({
  'Status?': type(StatusSchema).and(type('unknown').describe('The status of the snapshot.')),
})

export type CompleteSnapshotResponse = typeof CompleteSnapshotResponseSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const RequestThrottledExceptionSchema = type('unknown')

export type RequestThrottledException = typeof RequestThrottledExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const BlockDataSchema = type('string')

export type BlockData = typeof BlockDataSchema.infer

export const GetSnapshotBlockResponseSchema = type({
  'BlockData?': type(BlockDataSchema).and(
    type('unknown').describe('The data content of the block.'),
  ),
})

export type GetSnapshotBlockResponse = typeof GetSnapshotBlockResponseSchema.infer

export const BlockIndexSchema = type('number.integer >= 0')

export type BlockIndex = typeof BlockIndexSchema.infer

export const BlockTokenSchema = type('string')
  .and(/^[A-Za-z0-9+\/=]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type BlockToken = typeof BlockTokenSchema.infer

export const ChangedBlockSchema = type({
  'BlockIndex?': type(BlockIndexSchema).and(type('unknown').describe('The block index.')),
  'FirstBlockToken?': type(BlockTokenSchema).and(
    type('unknown').describe(
      'The block token for the block index of the <code>FirstSnapshotId</code> specified in the <code>ListChangedBlocks</code> operation. This value is absent if the first snapshot does not have the changed block that is on the second snapshot.',
    ),
  ),
  'SecondBlockToken?': type(BlockTokenSchema).and(
    type('unknown').describe(
      'The block token for the block index of the <code>SecondSnapshotId</code> specified in the <code>ListChangedBlocks</code> operation.',
    ),
  ),
}).describe(
  'A block of data in an Amazon Elastic Block Store snapshot that is different from another snapshot of the same volume/snapshot lineage.',
)

export type ChangedBlock = typeof ChangedBlockSchema.infer

export const ChangedBlocksSchema = type(ChangedBlockSchema).array()

export type ChangedBlocks = typeof ChangedBlocksSchema.infer

export const TimeStampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimeStamp = typeof TimeStampSchema.infer

export const VolumeSizeSchema = type('number.integer >= 1')

export type VolumeSize = typeof VolumeSizeSchema.infer

export const BlockSizeSchema = type('number.integer')

export type BlockSize = typeof BlockSizeSchema.infer

export const PageTokenSchema = type('string')
  .and(/^[A-Za-z0-9+\/=]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PageToken = typeof PageTokenSchema.infer

export const ListChangedBlocksResponseSchema = type({
  'ChangedBlocks?': type(ChangedBlocksSchema).and(
    type('unknown').describe(
      'An array of objects containing information about the changed blocks.',
    ),
  ),
  'ExpiryTime?': type(TimeStampSchema).and(
    type('unknown').describe('The time when the <code>BlockToken</code> expires.'),
  ),
  'VolumeSize?': type(VolumeSizeSchema).and(
    type('unknown').describe('The size of the volume in GB.'),
  ),
  'BlockSize?': type(BlockSizeSchema).and(
    type('unknown').describe('The size of the blocks in the snapshot, in bytes.'),
  ),
  'NextToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
    ),
  ),
})

export type ListChangedBlocksResponse = typeof ListChangedBlocksResponseSchema.infer

export const BlockSchema = type({
  'BlockIndex?': type(BlockIndexSchema).and(type('unknown').describe('The block index.')),
  'BlockToken?': type(BlockTokenSchema).and(
    type('unknown').describe('The block token for the block index.'),
  ),
}).describe('A block of data in an Amazon Elastic Block Store snapshot.')

export type Block = typeof BlockSchema.infer

export const BlocksSchema = type(BlockSchema).array()

export type Blocks = typeof BlocksSchema.infer

export const ListSnapshotBlocksResponseSchema = type({
  'Blocks?': type(BlocksSchema).and(
    type('unknown').describe('An array of objects containing information about the blocks.'),
  ),
  'ExpiryTime?': type(TimeStampSchema).and(
    type('unknown').describe('The time when the <code>BlockToken</code> expires.'),
  ),
  'VolumeSize?': type(VolumeSizeSchema).and(
    type('unknown').describe('The size of the volume in GB.'),
  ),
  'BlockSize?': type(BlockSizeSchema).and(
    type('unknown').describe('The size of the blocks in the snapshot, in bytes.'),
  ),
  'NextToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
    ),
  ),
})

export type ListSnapshotBlocksResponse = typeof ListSnapshotBlocksResponseSchema.infer

export const PutSnapshotBlockResponseSchema = type({})

export type PutSnapshotBlockResponse = typeof PutSnapshotBlockResponseSchema.infer

export const DescriptionSchema = type('string')
  .and(/^[\S\s]+$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Description = typeof DescriptionSchema.infer

export const SnapshotIdSchema = type('string')
  .and(/^snap-[0-9a-f]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type SnapshotId = typeof SnapshotIdSchema.infer

export const OwnerIdSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))

export type OwnerId = typeof OwnerIdSchema.infer

export const TagKeySchema = type('string')
  .and(/^[\S\s]+$/)
  .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^[\S\s]*$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'Key?': type(TagKeySchema).and(type('unknown').describe('The key of the tag.')),
  'Value?': type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
}).describe('Describes a tag.')

export type Tag = typeof TagSchema.infer

export const TagsSchema = type(TagSchema).array()

export type Tags = typeof TagsSchema.infer

export const KmsKeyArnSchema = type('string')
  .and(/arn:aws[a-z\-]*:kms:.*:[0-9]{12}:key\/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsKeyArn = typeof KmsKeyArnSchema.infer

export const StartSnapshotResponseSchema = type({
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the snapshot.'),
  ),
  'SnapshotId?': type(SnapshotIdSchema).and(type('unknown').describe('The ID of the snapshot.')),
  'OwnerId?': type(OwnerIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID of the snapshot owner.'),
  ),
  'Status?': type(StatusSchema).and(type('unknown').describe('The status of the snapshot.')),
  'StartTime?': type(TimeStampSchema).and(
    type('unknown').describe('The timestamp when the snapshot was created.'),
  ),
  'VolumeSize?': type(VolumeSizeSchema).and(
    type('unknown').describe('The size of the volume, in GiB.'),
  ),
  'BlockSize?': type(BlockSizeSchema).and(
    type('unknown').describe('The size of the blocks in the snapshot, in bytes.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'The tags applied to the snapshot. You can specify up to 50 tags per snapshot. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html"> Tagging your Amazon EC2 resources</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
    ),
  ),
  'ParentSnapshotId?': type(SnapshotIdSchema).and(
    type('unknown').describe('The ID of the parent snapshot.'),
  ),
  'KmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Key Management Service (KMS) key used to encrypt the snapshot.',
    ),
  ),
})

export type StartSnapshotResponse = typeof StartSnapshotResponseSchema.infer

export const ConcurrentLimitExceededExceptionSchema = type('unknown')

export type ConcurrentLimitExceededException = typeof ConcurrentLimitExceededExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ChangedBlocksCountSchema = type('number.integer >= 0')

export type ChangedBlocksCount = typeof ChangedBlocksCountSchema.infer

export const ChecksumSchema = type('string')
  .and(/^[A-Za-z0-9+\/=]+$/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type Checksum = typeof ChecksumSchema.infer

export const ChecksumAggregationMethodSchema = type("'LINEAR'")

export type ChecksumAggregationMethod = typeof ChecksumAggregationMethodSchema.infer

export const ChecksumAlgorithmSchema = type("'SHA256'")

export type ChecksumAlgorithm = typeof ChecksumAlgorithmSchema.infer

export const CompleteSnapshotRequestSchema = type({})

export type CompleteSnapshotRequest = typeof CompleteSnapshotRequestSchema.infer

export const DataLengthSchema = type('number.integer')

export type DataLength = typeof DataLengthSchema.infer

export const GetSnapshotBlockRequestSchema = type({})

export type GetSnapshotBlockRequest = typeof GetSnapshotBlockRequestSchema.infer

export const IdempotencyTokenSchema = type('string')
  .and(/^[\S]+$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type IdempotencyToken = typeof IdempotencyTokenSchema.infer

export const MaxResultsSchema = type('number.integer >= 100 & number.integer <= 10000')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListChangedBlocksRequestSchema = type({})

export type ListChangedBlocksRequest = typeof ListChangedBlocksRequestSchema.infer

export const ListSnapshotBlocksRequestSchema = type({})

export type ListSnapshotBlocksRequest = typeof ListSnapshotBlocksRequestSchema.infer

export const ProgressSchema = type('number.integer >= 0 & number.integer <= 100')

export type Progress = typeof ProgressSchema.infer

export const PutSnapshotBlockRequestSchema = type({
  BlockData: type(BlockDataSchema).and(
    type('unknown').describe(
      '<p>The data to write to the block.</p> <p>The block data is not signed as part of the Signature Version 4 signing process. As a result, you must generate and provide a Base64-encoded SHA256 checksum for the block data using the <b>x-amz-Checksum</b> header. Also, you must specify the checksum algorithm using the <b>x-amz-Checksum-Algorithm</b> header. The checksum that you provide is part of the Signature Version 4 signing process. It is validated against a checksum generated by Amazon EBS to ensure the validity and authenticity of the data. If the checksums do not correspond, the request fails. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-accessing-snapshot.html#ebsapis-using-checksums"> Using checksums with the EBS direct APIs</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    ),
  ),
})

export type PutSnapshotBlockRequest = typeof PutSnapshotBlockRequestSchema.infer

export const TimeoutSchema = type('number.integer >= 10 & number.integer <= 4320')

export type Timeout = typeof TimeoutSchema.infer

export const StartSnapshotRequestSchema = type({
  VolumeSize: type(VolumeSizeSchema).and(
    type('unknown').describe(
      'The size of the volume, in GiB. The maximum size is <code>65536</code> GiB (64 TiB).',
    ),
  ),
  'ParentSnapshotId?': type(SnapshotIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the parent snapshot. If there is no parent snapshot, or if you are creating the first snapshot for an on-premises volume, omit this parameter.</p> <p>You can\'t specify <b>ParentSnapshotId</b> and <b>Encrypted</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>If you specify an encrypted parent snapshot, you must have permission to use the KMS key that was used to encrypt the parent snapshot. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
    ),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('The tags to apply to the snapshot.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the snapshot.'),
  ),
  'ClientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully. The subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-direct-api-idempotency.html"> Idempotency for StartSnapshot API</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    ),
  ),
  'Encrypted?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to encrypt the snapshot.</p> <p>You can\'t specify <b>Encrypted</b> and <b> ParentSnapshotId</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
    ),
  ),
  'KmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the Key Management Service (KMS) key to be used to encrypt the snapshot.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      '<p>The amount of time (in minutes) after which the snapshot is automatically cancelled if:</p> <ul> <li> <p>No blocks are written to the snapshot.</p> </li> <li> <p>The snapshot is not completed after writing the last block of data.</p> </li> </ul> <p>If no value is specified, the timeout defaults to <code>60</code> minutes.</p>',
    ),
  ),
})

export type StartSnapshotRequest = typeof StartSnapshotRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postSnapshotsCompletionSnapshotIdXAmzChangedBlocksCountHandler = defineHandler({
  param: {
    '~standard': type({
      snapshotId: type('string')
        .and(/^snap-[0-9a-f]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-changedblockscount': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'x-amz-checksum?': type('string')
        .and(/^[A-Za-z0-9+\/=]+$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'x-amz-checksum-algorithm?': "'SHA256'",
      'x-amz-checksum-aggregation-method?': "'LINEAR'",
    })['~standard'],
  },
  response: { '~standard': CompleteSnapshotResponseSchema['~standard'] },
})

export const getSnapshotsSnapshotIdBlocksBlockIndexBlockTokenHandler = defineHandler({
  param: {
    '~standard': type({
      snapshotId: type('string')
        .and(/^snap-[0-9a-f]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      blockIndex: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      blockToken: type('string')
        .and(/^[A-Za-z0-9+\/=]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSnapshotBlockResponseSchema['~standard'] },
})

export const getSnapshotsSecondSnapshotIdChangedblocksHandler = defineHandler({
  param: {
    '~standard': type({
      secondSnapshotId: type('string')
        .and(/^snap-[0-9a-f]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'firstSnapshotId?': type('string')
        .and(/^snap-[0-9a-f]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'pageToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 100 & number.integer <= 10000'),
      'startingBlockIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListChangedBlocksResponseSchema['~standard'] },
})

export const getSnapshotsSnapshotIdBlocksHandler = defineHandler({
  param: {
    '~standard': type({
      snapshotId: type('string')
        .and(/^snap-[0-9a-f]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pageToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 100 & number.integer <= 10000'),
      'startingBlockIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSnapshotBlocksResponseSchema['~standard'] },
})

export const putSnapshotsSnapshotIdBlocksBlockIndexXAmzDataLengthXAmzChecksumXAmzChecksumAlgorithmHandler =
  defineHandler({
    param: {
      '~standard': type({
        snapshotId: type('string')
          .and(/^snap-[0-9a-f]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        blockIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-data-length': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'x-amz-progress?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'x-amz-checksum': type('string')
          .and(/^[A-Za-z0-9+\/=]+$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'x-amz-checksum-algorithm': "'SHA256'",
      })['~standard'],
    },
    json: {
      '~standard': type({
        BlockData: type('string').describe(
          '<p>The data to write to the block.</p> <p>The block data is not signed as part of the Signature Version 4 signing process. As a result, you must generate and provide a Base64-encoded SHA256 checksum for the block data using the <b>x-amz-Checksum</b> header. Also, you must specify the checksum algorithm using the <b>x-amz-Checksum-Algorithm</b> header. The checksum that you provide is part of the Signature Version 4 signing process. It is validated against a checksum generated by Amazon EBS to ensure the validity and authenticity of the data. If the checksums do not correspond, the request fails. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-accessing-snapshot.html#ebsapis-using-checksums"> Using checksums with the EBS direct APIs</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
        ),
      })['~standard'],
    },
    response: { '~standard': PutSnapshotBlockResponseSchema['~standard'] },
  })

export const postSnapshotsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      VolumeSize: type('number.integer >= 1').describe(
        'The size of the volume, in GiB. The maximum size is <code>65536</code> GiB (64 TiB).',
      ),
      'ParentSnapshotId?': type('string')
        .and(/^snap-[0-9a-f]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '<p>The ID of the parent snapshot. If there is no parent snapshot, or if you are creating the first snapshot for an on-premises volume, omit this parameter.</p> <p>You can\'t specify <b>ParentSnapshotId</b> and <b>Encrypted</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>If you specify an encrypted parent snapshot, you must have permission to use the KMS key that was used to encrypt the parent snapshot. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
        ),
      'Tags?': type(TagSchema).array().describe('The tags to apply to the snapshot.'),
      'Description?': type('string')
        .and(/^[\S\s]+$/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A description for the snapshot.'),
      'ClientToken?': type('string')
        .and(/^[\S]+$/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully. The subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-direct-api-idempotency.html"> Idempotency for StartSnapshot API</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
        ),
      'Encrypted?': type('boolean').describe(
        '<p>Indicates whether to encrypt the snapshot.</p> <p>You can\'t specify <b>Encrypted</b> and <b> ParentSnapshotId</b> in the same request. If you specify both parameters, the request fails with <code>ValidationException</code>.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
      ),
      'KmsKeyArn?': type('string')
        .and(/arn:aws[a-z\-]*:kms:.*:[0-9]{12}:key\/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN) of the Key Management Service (KMS) key to be used to encrypt the snapshot.</p> <p>The encryption status of the snapshot depends on the values that you specify for <b>Encrypted</b>, <b>KmsKeyArn</b>, and <b>ParentSnapshotId</b>, and whether your Amazon Web Services account is enabled for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#encryption-by-default"> encryption by default</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapis-using-encryption.html"> Using encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <important> <p>To create an encrypted snapshot, you must have permission to use the KMS key. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebsapi-permissions.html#ebsapi-kms-permissions"> Permissions to use Key Management Service keys</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
        ),
      'Timeout?': type('number.integer >= 10 & number.integer <= 4320').describe(
        '<p>The amount of time (in minutes) after which the snapshot is automatically cancelled if:</p> <ul> <li> <p>No blocks are written to the snapshot.</p> </li> <li> <p>The snapshot is not completed after writing the last block of data.</p> </li> </ul> <p>If no value is specified, the timeout defaults to <code>60</code> minutes.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': StartSnapshotResponseSchema['~standard'] },
})
