import { t } from 'elysia'

export const SecretARNTypeSchema = t.String({ minLength: 20, maxLength: 2048 })

export const SecretNameTypeSchema = t.String({ minLength: 1, maxLength: 256 })

export const SecretVersionIdTypeSchema = t.String({ minLength: 32, maxLength: 64 })

export const CancelRotateSecretResponseSchema = t.Object(
  {
    ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SecretNameTypeSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([SecretVersionIdTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
      Name: 'Name',
    },
  },
)

export const SecretIdTypeSchema = t.String({ minLength: 1, maxLength: 2048 })

export const CancelRotateSecretRequestSchema = t.Object(
  { SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]) },
  { title: 'CancelRotateSecretRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InvalidParameterExceptionSchema = t.Unknown()

export const InternalServiceErrorSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const RegionTypeSchema = t.String({
  pattern: '^([a-z]+-)+\\d+$',
  minLength: 1,
  maxLength: 128,
})

export const KmsKeyIdTypeSchema = t.String({ minLength: 0, maxLength: 2048 })

export const StatusTypeSchema = t.UnionEnum(['InSync', 'Failed', 'InProgress'], {
  default: undefined,
})

export const StatusMessageTypeSchema = t.String({ minLength: 1, maxLength: 4096 })

export const LastAccessedDateTypeSchema = t.Date()

export const ReplicationStatusTypeSchema = t.Object(
  {
    Region: t.Optional(t.Intersect([RegionTypeSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusTypeSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusMessageTypeSchema, t.Unknown()])),
    LastAccessedDate: t.Optional(t.Intersect([LastAccessedDateTypeSchema, t.Unknown()])),
  },
  {
    description:
      'A replication object consisting of a <code>RegionReplicationStatus</code> object and includes a Region, KMSKeyId, status, and status message.',
  },
)

export const ReplicationStatusListTypeSchema = t.Array(ReplicationStatusTypeSchema)

export const CreateSecretResponseSchema = t.Object(
  {
    ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SecretNameTypeSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([SecretVersionIdTypeSchema, t.Unknown()])),
    ReplicationStatus: t.Optional(t.Intersect([ReplicationStatusListTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
      Name: 'MyTestDatabaseSecret',
      VersionId: 'EXAMPLE1-90ab-cdef-fedc-ba987SECRET1',
    },
  },
)

export const NameTypeSchema = t.String({ minLength: 1, maxLength: 512 })

export const ClientRequestTokenTypeSchema = t.String({ minLength: 32, maxLength: 64 })

export const DescriptionTypeSchema = t.String({ maxLength: 2048 })

export const SecretBinaryTypeSchema = t.String({ minLength: 1, maxLength: 65536 })

export const SecretStringTypeSchema = t.String({ minLength: 1, maxLength: 65536 })

export const TagKeyTypeSchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueTypeSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeyTypeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagValueTypeSchema, t.Unknown()])),
  },
  { description: 'A structure that contains information about a tag.' },
)

export const TagListTypeSchema = t.Array(TagSchema)

export const ReplicaRegionTypeSchema = t.Object(
  {
    Region: t.Optional(t.Intersect([RegionTypeSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdTypeSchema, t.Unknown()])),
  },
  {
    description:
      'A custom type that specifies a <code>Region</code> and the <code>KmsKeyId</code> for a replica secret.',
  },
)

export const AddReplicaRegionListTypeSchema = t.Array(ReplicaRegionTypeSchema, { minItems: 1 })

export const BooleanTypeSchema = t.Boolean()

export const CreateSecretRequestSchema = t.Object(
  {
    Name: t.Intersect([NameTypeSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionTypeSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdTypeSchema, t.Unknown()])),
    SecretBinary: t.Optional(t.Intersect([SecretBinaryTypeSchema, t.Unknown()])),
    SecretString: t.Optional(t.Intersect([SecretStringTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
    AddReplicaRegions: t.Optional(t.Intersect([AddReplicaRegionListTypeSchema, t.Unknown()])),
    ForceOverwriteReplicaSecret: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  { title: 'CreateSecretRequest' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const EncryptionFailureSchema = t.Unknown()

export const ResourceExistsExceptionSchema = t.Unknown()

export const MalformedPolicyDocumentExceptionSchema = t.Unknown()

export const PreconditionNotMetExceptionSchema = t.Unknown()

export const DecryptionFailureSchema = t.Unknown()

export const DeleteResourcePolicyResponseSchema = t.Object(
  {
    ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
      Name: 'MyTestDatabaseSecret',
    },
  },
)

export const DeleteResourcePolicyRequestSchema = t.Object(
  { SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]) },
  { title: 'DeleteResourcePolicyRequest' },
)

export const DeletionDateTypeSchema = t.Date()

export const DeleteSecretResponseSchema = t.Object(
  {
    ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SecretNameTypeSchema, t.Unknown()])),
    DeletionDate: t.Optional(t.Intersect([DeletionDateTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
      DeletionDate: '1524085349.095',
      Name: 'MyTestDatabaseSecret',
    },
  },
)

export const RecoveryWindowInDaysTypeSchema = t.Integer({ maximum: 9007199254740991 })

export const DeleteSecretRequestSchema = t.Object(
  {
    SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]),
    RecoveryWindowInDays: t.Optional(t.Intersect([RecoveryWindowInDaysTypeSchema, t.Unknown()])),
    ForceDeleteWithoutRecovery: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  { title: 'DeleteSecretRequest' },
)

export const RotationEnabledTypeSchema = t.Boolean()

export const RotationLambdaARNTypeSchema = t.String({ minLength: 0, maxLength: 2048 })

export const AutomaticallyRotateAfterDaysTypeSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const DurationTypeSchema = t.String({ pattern: '[0-9h]+', minLength: 2, maxLength: 3 })

export const ScheduleExpressionTypeSchema = t.String({
  pattern: '[0-9A-Za-z\\(\\)#\\?\\*\\-\\/, ]+',
  minLength: 1,
  maxLength: 256,
})

export const RotationRulesTypeSchema = t.Object(
  {
    AutomaticallyAfterDays: t.Optional(
      t.Intersect([AutomaticallyRotateAfterDaysTypeSchema, t.Unknown()]),
    ),
    Duration: t.Optional(t.Intersect([DurationTypeSchema, t.Unknown()])),
    ScheduleExpression: t.Optional(t.Intersect([ScheduleExpressionTypeSchema, t.Unknown()])),
  },
  { description: 'A structure that defines the rotation configuration for the secret.' },
)

export const LastRotatedDateTypeSchema = t.Date()

export const LastChangedDateTypeSchema = t.Date()

export const DeletedDateTypeSchema = t.Date()

export const NextRotationDateTypeSchema = t.Date()

export const SecretVersionStageTypeSchema = t.String({ minLength: 1, maxLength: 256 })

export const SecretVersionStagesTypeSchema = t.Array(SecretVersionStageTypeSchema, {
  minItems: 1,
  maxItems: 20,
})

export const SecretVersionsToStagesMapTypeSchema = t.Record(
  t.String(),
  SecretVersionStagesTypeSchema,
)

export const OwningServiceTypeSchema = t.String({ minLength: 1, maxLength: 128 })

export const TimestampTypeSchema = t.Date()

export const DescribeSecretResponseSchema = t.Object(
  {
    ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SecretNameTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionTypeSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdTypeSchema, t.Unknown()])),
    RotationEnabled: t.Optional(t.Intersect([RotationEnabledTypeSchema, t.Unknown()])),
    RotationLambdaARN: t.Optional(t.Intersect([RotationLambdaARNTypeSchema, t.Unknown()])),
    RotationRules: t.Optional(t.Intersect([RotationRulesTypeSchema, t.Unknown()])),
    LastRotatedDate: t.Optional(t.Intersect([LastRotatedDateTypeSchema, t.Unknown()])),
    LastChangedDate: t.Optional(t.Intersect([LastChangedDateTypeSchema, t.Unknown()])),
    LastAccessedDate: t.Optional(t.Intersect([LastAccessedDateTypeSchema, t.Unknown()])),
    DeletedDate: t.Optional(t.Intersect([DeletedDateTypeSchema, t.Unknown()])),
    NextRotationDate: t.Optional(t.Intersect([NextRotationDateTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
    VersionIdsToStages: t.Optional(t.Intersect([SecretVersionsToStagesMapTypeSchema, t.Unknown()])),
    OwningService: t.Optional(t.Intersect([OwningServiceTypeSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    PrimaryRegion: t.Optional(t.Intersect([RegionTypeSchema, t.Unknown()])),
    ReplicationStatus: t.Optional(t.Intersect([ReplicationStatusListTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
      Description: 'My test database secret',
      KmsKeyId: 'arn:aws:kms:us-west-2:123456789012:key/EXAMPLE1-90ab-cdef-fedc-ba987KMSKEY1',
      LastAccessedDate: '1523923200',
      LastChangedDate: 1523477145.729,
      LastRotatedDate: 1525747253.72,
      Name: 'MyTestDatabaseSecret',
      NextRotationDate: '1665165599',
      RotationEnabled: true,
      RotationLambdaARN: 'arn:aws:lambda:us-west-2:123456789012:function:MyTestRotationLambda',
      RotationRules: {
        AutomaticallyAfterDays: 14,
        Duration: '2h',
        ScheduleExpression: 'cron(0 16 1,15 * ? *)',
      },
      Tags: [
        { Key: 'SecondTag', Value: 'AnotherValue' },
        { Key: 'FirstTag', Value: 'SomeValue' },
      ],
      VersionIdsToStages: {
        'EXAMPLE1-90ab-cdef-fedc-ba987EXAMPLE': ['AWSPREVIOUS'],
        'EXAMPLE2-90ab-cdef-fedc-ba987EXAMPLE': ['AWSCURRENT'],
      },
    },
  },
)

export const DescribeSecretRequestSchema = t.Object(
  { SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]) },
  { title: 'DescribeSecretRequest' },
)

export const RandomPasswordTypeSchema = t.String({ minLength: 0, maxLength: 4096 })

export const GetRandomPasswordResponseSchema = t.Object(
  { RandomPassword: t.Optional(t.Intersect([RandomPasswordTypeSchema, t.Unknown()])) },
  { example: { RandomPassword: 'EXAMPLE-PASSWORD' } },
)

export const PasswordLengthTypeSchema = t.Integer({ minimum: 1, maximum: 4096 })

export const ExcludeCharactersTypeSchema = t.String({ minLength: 0, maxLength: 4096 })

export const ExcludeNumbersTypeSchema = t.Boolean()

export const ExcludePunctuationTypeSchema = t.Boolean()

export const ExcludeUppercaseTypeSchema = t.Boolean()

export const ExcludeLowercaseTypeSchema = t.Boolean()

export const IncludeSpaceTypeSchema = t.Boolean()

export const RequireEachIncludedTypeTypeSchema = t.Boolean()

export const GetRandomPasswordRequestSchema = t.Object(
  {
    PasswordLength: t.Optional(t.Intersect([PasswordLengthTypeSchema, t.Unknown()])),
    ExcludeCharacters: t.Optional(t.Intersect([ExcludeCharactersTypeSchema, t.Unknown()])),
    ExcludeNumbers: t.Optional(t.Intersect([ExcludeNumbersTypeSchema, t.Unknown()])),
    ExcludePunctuation: t.Optional(t.Intersect([ExcludePunctuationTypeSchema, t.Unknown()])),
    ExcludeUppercase: t.Optional(t.Intersect([ExcludeUppercaseTypeSchema, t.Unknown()])),
    ExcludeLowercase: t.Optional(t.Intersect([ExcludeLowercaseTypeSchema, t.Unknown()])),
    IncludeSpace: t.Optional(t.Intersect([IncludeSpaceTypeSchema, t.Unknown()])),
    RequireEachIncludedType: t.Optional(
      t.Intersect([RequireEachIncludedTypeTypeSchema, t.Unknown()]),
    ),
  },
  { title: 'GetRandomPasswordRequest' },
)

export const NonEmptyResourcePolicyTypeSchema = t.String({ minLength: 1, maxLength: 20480 })

export const GetResourcePolicyResponseSchema = t.Object(
  {
    ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameTypeSchema, t.Unknown()])),
    ResourcePolicy: t.Optional(t.Intersect([NonEmptyResourcePolicyTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
      Name: 'MyTestDatabaseSecret',
      ResourcePolicy:
        '{\n"Version":"2012-10-17",\n"Statement":[{\n"Effect":"Allow",\n"Principal":{\n"AWS":"arn:aws:iam::123456789012:root"\n},\n"Action":"secretsmanager:GetSecretValue",\n"Resource":"*"\n}]\n}',
    },
  },
)

export const GetResourcePolicyRequestSchema = t.Object(
  { SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]) },
  { title: 'GetResourcePolicyRequest' },
)

export const CreatedDateTypeSchema = t.Date()

export const GetSecretValueResponseSchema = t.Object(
  {
    ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SecretNameTypeSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([SecretVersionIdTypeSchema, t.Unknown()])),
    SecretBinary: t.Optional(t.Intersect([SecretBinaryTypeSchema, t.Unknown()])),
    SecretString: t.Optional(t.Intersect([SecretStringTypeSchema, t.Unknown()])),
    VersionStages: t.Optional(t.Intersect([SecretVersionStagesTypeSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([CreatedDateTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
      CreatedDate: 1523477145.713,
      Name: 'MyTestDatabaseSecret',
      SecretString: '{\n  "username":"david",\n  "password":"EXAMPLE-PASSWORD"\n}\n',
      VersionId: 'EXAMPLE1-90ab-cdef-fedc-ba987SECRET1',
      VersionStages: ['AWSPREVIOUS'],
    },
  },
)

export const GetSecretValueRequestSchema = t.Object(
  {
    SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]),
    VersionId: t.Optional(t.Intersect([SecretVersionIdTypeSchema, t.Unknown()])),
    VersionStage: t.Optional(t.Intersect([SecretVersionStageTypeSchema, t.Unknown()])),
  },
  { title: 'GetSecretValueRequest' },
)

export const KmsKeyIdListTypeSchema = t.Array(KmsKeyIdTypeSchema)

export const SecretVersionsListEntrySchema = t.Object(
  {
    VersionId: t.Optional(t.Intersect([SecretVersionIdTypeSchema, t.Unknown()])),
    VersionStages: t.Optional(t.Intersect([SecretVersionStagesTypeSchema, t.Unknown()])),
    LastAccessedDate: t.Optional(t.Intersect([LastAccessedDateTypeSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([CreatedDateTypeSchema, t.Unknown()])),
    KmsKeyIds: t.Optional(t.Intersect([KmsKeyIdListTypeSchema, t.Unknown()])),
  },
  { description: 'A structure that contains information about one version of a secret.' },
)

export const SecretVersionsListTypeSchema = t.Array(SecretVersionsListEntrySchema)

export const NextTokenTypeSchema = t.String({ minLength: 1, maxLength: 4096 })

export const ListSecretVersionIdsResponseSchema = t.Object(
  {
    Versions: t.Optional(t.Intersect([SecretVersionsListTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenTypeSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SecretNameTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
      Name: 'MyTestDatabaseSecret',
      Versions: [
        {
          CreatedDate: 1523477145.713,
          VersionId: 'EXAMPLE1-90ab-cdef-fedc-ba987EXAMPLE',
          VersionStages: ['AWSPREVIOUS'],
        },
        {
          CreatedDate: 1523486221.391,
          VersionId: 'EXAMPLE2-90ab-cdef-fedc-ba987EXAMPLE',
          VersionStages: ['AWSCURRENT'],
        },
        { CreatedDate: 1511974462.36, VersionId: 'EXAMPLE3-90ab-cdef-fedc-ba987EXAMPLE;' },
      ],
    },
  },
)

export const MaxResultsTypeSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListSecretVersionIdsRequestSchema = t.Object(
  {
    SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenTypeSchema, t.Unknown()])),
    IncludeDeprecated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  { title: 'ListSecretVersionIdsRequest' },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const SecretListEntrySchema = t.Object(
  {
    ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SecretNameTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionTypeSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdTypeSchema, t.Unknown()])),
    RotationEnabled: t.Optional(t.Intersect([RotationEnabledTypeSchema, t.Unknown()])),
    RotationLambdaARN: t.Optional(t.Intersect([RotationLambdaARNTypeSchema, t.Unknown()])),
    RotationRules: t.Optional(t.Intersect([RotationRulesTypeSchema, t.Unknown()])),
    LastRotatedDate: t.Optional(t.Intersect([LastRotatedDateTypeSchema, t.Unknown()])),
    LastChangedDate: t.Optional(t.Intersect([LastChangedDateTypeSchema, t.Unknown()])),
    LastAccessedDate: t.Optional(t.Intersect([LastAccessedDateTypeSchema, t.Unknown()])),
    DeletedDate: t.Optional(t.Intersect([DeletedDateTypeSchema, t.Unknown()])),
    NextRotationDate: t.Optional(t.Intersect([NextRotationDateTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
    SecretVersionsToStages: t.Optional(
      t.Intersect([SecretVersionsToStagesMapTypeSchema, t.Unknown()]),
    ),
    OwningService: t.Optional(t.Intersect([OwningServiceTypeSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([TimestampTypeSchema, t.Unknown()])),
    PrimaryRegion: t.Optional(t.Intersect([RegionTypeSchema, t.Unknown()])),
  },
  {
    description:
      'A structure that contains the details about a secret. It does not include the encrypted <code>SecretString</code> and <code>SecretBinary</code> values. To get those values, use <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_GetSecretValue.html">GetSecretValue</a> .',
  },
)

export const SecretListTypeSchema = t.Array(SecretListEntrySchema)

export const ListSecretsResponseSchema = t.Object(
  {
    SecretList: t.Optional(t.Intersect([SecretListTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenTypeSchema, t.Unknown()])),
  },
  {
    example: {
      SecretList: [
        {
          ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
          Description: 'My test database secret',
          LastChangedDate: 1523477145.729,
          Name: 'MyTestDatabaseSecret',
          SecretVersionsToStages: { 'EXAMPLE1-90ab-cdef-fedc-ba987EXAMPLE': ['AWSCURRENT'] },
        },
        {
          ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret1-d4e5f6',
          Description: 'Another secret created for a different database',
          LastChangedDate: 1523482025.685,
          Name: 'MyTestDatabaseSecret1',
          SecretVersionsToStages: { 'EXAMPLE2-90ab-cdef-fedc-ba987EXAMPLE': ['AWSCURRENT'] },
        },
      ],
    },
  },
)

export const FilterNameStringTypeSchema = t.UnionEnum(
  ['description', 'name', 'tag-key', 'tag-value', 'primary-region', 'owning-service', 'all'],
  { default: undefined },
)

export const FilterValueStringTypeSchema = t.String({
  pattern: '^\\!?[a-zA-Z0-9 :_@\\/\\+\\=\\.\\-\\!]*$',
  maxLength: 512,
})

export const FilterValuesStringListSchema = t.Array(FilterValueStringTypeSchema, {
  minItems: 1,
  maxItems: 10,
})

export const FilterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([FilterNameStringTypeSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([FilterValuesStringListSchema, t.Unknown()])),
  },
  {
    description:
      'Allows you to add filters when you use the search function in Secrets Manager. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/manage_search-secret.html">Find secrets in Secrets Manager</a>.',
  },
)

export const FiltersListTypeSchema = t.Array(FilterSchema, { maxItems: 10 })

export const SortOrderTypeSchema = t.UnionEnum(['asc', 'desc'], { default: undefined })

export const ListSecretsRequestSchema = t.Object(
  {
    IncludePlannedDeletion: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenTypeSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersListTypeSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderTypeSchema, t.Unknown()])),
  },
  { title: 'ListSecretsRequest' },
)

export const PutResourcePolicyResponseSchema = t.Object(
  {
    ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
      Name: 'MyTestDatabaseSecret',
    },
  },
)

export const PutResourcePolicyRequestSchema = t.Object(
  {
    SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]),
    ResourcePolicy: t.Intersect([NonEmptyResourcePolicyTypeSchema, t.Unknown()]),
    BlockPublicPolicy: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  { title: 'PutResourcePolicyRequest' },
)

export const PublicPolicyExceptionSchema = t.Unknown()

export const PutSecretValueResponseSchema = t.Object(
  {
    ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SecretNameTypeSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([SecretVersionIdTypeSchema, t.Unknown()])),
    VersionStages: t.Optional(t.Intersect([SecretVersionStagesTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
      Name: 'MyTestDatabaseSecret',
      VersionId: 'EXAMPLE2-90ab-cdef-fedc-ba987EXAMPLE',
      VersionStages: ['AWSCURRENT'],
    },
  },
)

export const PutSecretValueRequestSchema = t.Object(
  {
    SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenTypeSchema, t.Unknown()])),
    SecretBinary: t.Optional(t.Intersect([SecretBinaryTypeSchema, t.Unknown()])),
    SecretString: t.Optional(t.Intersect([SecretStringTypeSchema, t.Unknown()])),
    VersionStages: t.Optional(t.Intersect([SecretVersionStagesTypeSchema, t.Unknown()])),
  },
  { title: 'PutSecretValueRequest' },
)

export const RemoveRegionsFromReplicationResponseSchema = t.Object({
  ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
  ReplicationStatus: t.Optional(t.Intersect([ReplicationStatusListTypeSchema, t.Unknown()])),
})

export const RemoveReplicaRegionListTypeSchema = t.Array(RegionTypeSchema, { minItems: 1 })

export const RemoveRegionsFromReplicationRequestSchema = t.Object(
  {
    SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]),
    RemoveReplicaRegions: t.Intersect([RemoveReplicaRegionListTypeSchema, t.Unknown()]),
  },
  { title: 'RemoveRegionsFromReplicationRequest' },
)

export const ReplicateSecretToRegionsResponseSchema = t.Object(
  {
    ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
    ReplicationStatus: t.Optional(t.Intersect([ReplicationStatusListTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestSecret-1a2b3c',
      ReplicationStatus: [
        { KmsKeyId: 'alias/aws/secretsmanager', Region: 'eu-west-3', Status: 'InProgress' },
      ],
    },
  },
)

export const ReplicateSecretToRegionsRequestSchema = t.Object(
  {
    SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]),
    AddReplicaRegions: t.Intersect([AddReplicaRegionListTypeSchema, t.Unknown()]),
    ForceOverwriteReplicaSecret: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  { title: 'ReplicateSecretToRegionsRequest' },
)

export const RestoreSecretResponseSchema = t.Object(
  {
    ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SecretNameTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
      Name: 'MyTestDatabaseSecret',
    },
  },
)

export const RestoreSecretRequestSchema = t.Object(
  { SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]) },
  { title: 'RestoreSecretRequest' },
)

export const RotateSecretResponseSchema = t.Object(
  {
    ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SecretNameTypeSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([SecretVersionIdTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
      Name: 'MyTestDatabaseSecret',
      VersionId: 'EXAMPLE2-90ab-cdef-fedc-ba987SECRET2',
    },
  },
)

export const RotateSecretRequestSchema = t.Object(
  {
    SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenTypeSchema, t.Unknown()])),
    RotationLambdaARN: t.Optional(t.Intersect([RotationLambdaARNTypeSchema, t.Unknown()])),
    RotationRules: t.Optional(t.Intersect([RotationRulesTypeSchema, t.Unknown()])),
    RotateImmediately: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  { title: 'RotateSecretRequest' },
)

export const StopReplicationToReplicaResponseSchema = t.Object({
  ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
})

export const StopReplicationToReplicaRequestSchema = t.Object(
  { SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]) },
  { title: 'StopReplicationToReplicaRequest' },
)

export const TagResourceRequestSchema = t.Object(
  {
    SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]),
    Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TagKeyListTypeSchema = t.Array(TagKeyTypeSchema)

export const UntagResourceRequestSchema = t.Object(
  {
    SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListTypeSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateSecretResponseSchema = t.Object(
  {
    ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SecretNameTypeSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([SecretVersionIdTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ARN: 'aws:arn:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
      Name: 'MyTestDatabaseSecret',
      VersionId: 'EXAMPLE1-90ab-cdef-fedc-ba987EXAMPLE',
    },
  },
)

export const UpdateSecretRequestSchema = t.Object(
  {
    SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionTypeSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdTypeSchema, t.Unknown()])),
    SecretBinary: t.Optional(t.Intersect([SecretBinaryTypeSchema, t.Unknown()])),
    SecretString: t.Optional(t.Intersect([SecretStringTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateSecretRequest' },
)

export const UpdateSecretVersionStageResponseSchema = t.Object(
  {
    ARN: t.Optional(t.Intersect([SecretARNTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SecretNameTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
      Name: 'MyTestDatabaseSecret',
    },
  },
)

export const UpdateSecretVersionStageRequestSchema = t.Object(
  {
    SecretId: t.Intersect([SecretIdTypeSchema, t.Unknown()]),
    VersionStage: t.Intersect([SecretVersionStageTypeSchema, t.Unknown()]),
    RemoveFromVersionId: t.Optional(t.Intersect([SecretVersionIdTypeSchema, t.Unknown()])),
    MoveToVersionId: t.Optional(t.Intersect([SecretVersionIdTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateSecretVersionStageRequest' },
)

export const ErrorMessageSchema = t.String()

export const ValidationErrorsEntrySchema = t.Object(
  {
    CheckName: t.Optional(t.Intersect([NameTypeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Displays errors that occurred during validation of the resource policy.' },
)

export const ValidationErrorsTypeSchema = t.Array(ValidationErrorsEntrySchema)

export const ValidateResourcePolicyResponseSchema = t.Object(
  {
    PolicyValidationPassed: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    ValidationErrors: t.Optional(t.Intersect([ValidationErrorsTypeSchema, t.Unknown()])),
  },
  { example: { PolicyValidationPassed: true, ValidationErrors: [] } },
)

export const ValidateResourcePolicyRequestSchema = t.Object(
  {
    SecretId: t.Optional(t.Intersect([SecretIdTypeSchema, t.Unknown()])),
    ResourcePolicy: t.Intersect([NonEmptyResourcePolicyTypeSchema, t.Unknown()]),
  },
  { title: 'ValidateResourcePolicyRequest' },
)
