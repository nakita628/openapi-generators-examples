import { t } from 'elysia'

export const JobStatusSchema = t.UnionEnum(
  ['Created', 'Queued', 'Dispatched', 'InProgress', 'TimedOut', 'Succeeded', 'Failed'],
  { default: undefined },
)

export const AcknowledgeJobOutputSchema = t.Object(
  { status: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])) },
  { description: 'Represents the output of an AcknowledgeJob action.' },
)

export const JobIdSchema = t.String({
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})

export const NonceSchema = t.String({ minLength: 1, maxLength: 50 })

export const AcknowledgeJobInputSchema = t.Object(
  {
    jobId: t.Intersect([JobIdSchema, t.Unknown()]),
    nonce: t.Intersect([NonceSchema, t.Unknown()]),
  },
  {
    title: 'AcknowledgeJobInput',
    description: 'Represents the input of an AcknowledgeJob action.',
  },
)

export const ValidationExceptionSchema = t.Unknown()

export const InvalidNonceExceptionSchema = t.Unknown()

export const JobNotFoundExceptionSchema = t.Unknown()

export const AcknowledgeThirdPartyJobOutputSchema = t.Object(
  { status: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])) },
  { description: 'Represents the output of an AcknowledgeThirdPartyJob action.' },
)

export const ThirdPartyJobIdSchema = t.String({ minLength: 1, maxLength: 512 })

export const ClientTokenSchema = t.String({ minLength: 1, maxLength: 256 })

export const AcknowledgeThirdPartyJobInputSchema = t.Object(
  {
    jobId: t.Intersect([ThirdPartyJobIdSchema, t.Unknown()]),
    nonce: t.Intersect([NonceSchema, t.Unknown()]),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  {
    title: 'AcknowledgeThirdPartyJobInput',
    description: 'Represents the input of an AcknowledgeThirdPartyJob action.',
  },
)

export const InvalidClientTokenExceptionSchema = t.Unknown()

export const ActionCategorySchema = t.UnionEnum(
  ['Source', 'Build', 'Deploy', 'Test', 'Invoke', 'Approval'],
  { default: undefined },
)

export const ActionOwnerSchema = t.UnionEnum(['AWS', 'ThirdParty', 'Custom'], {
  default: undefined,
})

export const ActionProviderSchema = t.String({
  pattern: '[0-9A-Za-z_-]+',
  minLength: 1,
  maxLength: 35,
})

export const VersionSchema = t.String({ pattern: '[0-9A-Za-z_-]+', minLength: 1, maxLength: 9 })

export const ActionTypeIdSchema = t.Object(
  {
    category: t.Intersect([ActionCategorySchema, t.Unknown()]),
    owner: t.Intersect([ActionOwnerSchema, t.Unknown()]),
    provider: t.Intersect([ActionProviderSchema, t.Unknown()]),
    version: t.Intersect([VersionSchema, t.Unknown()]),
  },
  { description: 'Represents information about an action type.' },
)

export const UrlSchema = t.String({ minLength: 1, maxLength: 2048 })

export const UrlTemplateSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ActionTypeSettingsSchema = t.Object(
  {
    thirdPartyConfigurationUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    entityUrlTemplate: t.Optional(t.Intersect([UrlTemplateSchema, t.Unknown()])),
    executionUrlTemplate: t.Optional(t.Intersect([UrlTemplateSchema, t.Unknown()])),
    revisionUrlTemplate: t.Optional(t.Intersect([UrlTemplateSchema, t.Unknown()])),
  },
  { description: 'Returns information about the settings for an action type.' },
)

export const ActionConfigurationKeySchema = t.String({ minLength: 1, maxLength: 50 })

export const BooleanSchema = t.Boolean()

export const DescriptionSchema = t.String({ minLength: 1, maxLength: 160 })

export const ActionConfigurationPropertyTypeSchema = t.UnionEnum(['String', 'Number', 'Boolean'], {
  default: undefined,
})

export const ActionConfigurationPropertySchema = t.Object(
  {
    name: t.Intersect([ActionConfigurationKeySchema, t.Unknown()]),
    required: t.Intersect([BooleanSchema, t.Unknown()]),
    key: t.Intersect([BooleanSchema, t.Unknown()]),
    secret: t.Intersect([BooleanSchema, t.Unknown()]),
    queryable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ActionConfigurationPropertyTypeSchema, t.Unknown()])),
  },
  { description: 'Represents information about an action configuration property.' },
)

export const ActionConfigurationPropertyListSchema = t.Array(ActionConfigurationPropertySchema, {
  maxItems: 10,
})

export const MinimumArtifactCountSchema = t.Integer({ minimum: 0, maximum: 5 })

export const MaximumArtifactCountSchema = t.Integer({ minimum: 0, maximum: 5 })

export const ArtifactDetailsSchema = t.Object(
  {
    minimumCount: t.Intersect([MinimumArtifactCountSchema, t.Unknown()]),
    maximumCount: t.Intersect([MaximumArtifactCountSchema, t.Unknown()]),
  },
  { description: 'Returns information about the details of an artifact.' },
)

export const ActionTypeSchema = t.Object(
  {
    id: t.Intersect([ActionTypeIdSchema, t.Unknown()]),
    settings: t.Optional(t.Intersect([ActionTypeSettingsSchema, t.Unknown()])),
    actionConfigurationProperties: t.Optional(
      t.Intersect([ActionConfigurationPropertyListSchema, t.Unknown()]),
    ),
    inputArtifactDetails: t.Intersect([ArtifactDetailsSchema, t.Unknown()]),
    outputArtifactDetails: t.Intersect([ArtifactDetailsSchema, t.Unknown()]),
  },
  { description: 'Returns information about the details of an action type.' },
)

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    key: t.Intersect([TagKeySchema, t.Unknown()]),
    value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'A tag is a key-value pair that is used to manage the resource.' },
)

export const TagListSchema = t.Array(TagSchema)

export const CreateCustomActionTypeOutputSchema = t.Object(
  {
    actionType: t.Intersect([ActionTypeSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>CreateCustomActionType</code> operation.' },
)

export const CreateCustomActionTypeInputSchema = t.Object(
  {
    category: t.Intersect([ActionCategorySchema, t.Unknown()]),
    provider: t.Intersect([ActionProviderSchema, t.Unknown()]),
    version: t.Intersect([VersionSchema, t.Unknown()]),
    settings: t.Optional(t.Intersect([ActionTypeSettingsSchema, t.Unknown()])),
    configurationProperties: t.Optional(
      t.Intersect([ActionConfigurationPropertyListSchema, t.Unknown()]),
    ),
    inputArtifactDetails: t.Intersect([ArtifactDetailsSchema, t.Unknown()]),
    outputArtifactDetails: t.Intersect([ArtifactDetailsSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CreateCustomActionTypeInput',
    description: 'Represents the input of a CreateCustomActionType operation.',
  },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const TooManyTagsExceptionSchema = t.Unknown()

export const InvalidTagsExceptionSchema = t.Unknown()

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const PipelineNameSchema = t.String({
  pattern: '[A-Za-z0-9.@\\-_]+',
  minLength: 1,
  maxLength: 100,
})

export const RoleArnSchema = t.String({
  pattern: 'arn:aws(-[\\w]+)*:iam::[0-9]{12}:role/.*',
  maxLength: 1024,
})

export const ArtifactStoreTypeSchema = t.Literal('S3')

export const ArtifactStoreLocationSchema = t.String({
  pattern: '[a-zA-Z0-9\\-\\.]+',
  minLength: 3,
  maxLength: 63,
})

export const EncryptionKeyIdSchema = t.String({ minLength: 1, maxLength: 400 })

export const EncryptionKeyTypeSchema = t.Literal('KMS')

export const EncryptionKeySchema = t.Object(
  {
    id: t.Intersect([EncryptionKeyIdSchema, t.Unknown()]),
    type: t.Intersect([EncryptionKeyTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Represents information about the key used to encrypt data in the artifact store, such as an Amazon Web Services Key Management Service (Key Management Service) key.',
  },
)

export const ArtifactStoreSchema = t.Object(
  {
    type: t.Intersect([ArtifactStoreTypeSchema, t.Unknown()]),
    location: t.Intersect([ArtifactStoreLocationSchema, t.Unknown()]),
    encryptionKey: t.Optional(t.Intersect([EncryptionKeySchema, t.Unknown()])),
  },
  {
    description:
      '<p>The S3 bucket where artifacts for the pipeline are stored.</p> <note> <p>You must include either <code>artifactStore</code> or <code>artifactStores</code> in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use <code>artifactStores</code>.</p> </note>',
  },
)

export const ArtifactStoreMapSchema = t.Record(t.String(), ArtifactStoreSchema)

export const StageNameSchema = t.String({
  pattern: '[A-Za-z0-9.@\\-_]+',
  minLength: 1,
  maxLength: 100,
})

export const BlockerNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const BlockerTypeSchema = t.Literal('Schedule')

export const BlockerDeclarationSchema = t.Object(
  {
    name: t.Intersect([BlockerNameSchema, t.Unknown()]),
    type: t.Intersect([BlockerTypeSchema, t.Unknown()]),
  },
  { description: 'Reserved for future use.' },
)

export const StageBlockerDeclarationListSchema = t.Array(BlockerDeclarationSchema)

export const ActionNameSchema = t.String({
  pattern: '[A-Za-z0-9.@\\-_]+',
  minLength: 1,
  maxLength: 100,
})

export const ActionRunOrderSchema = t.Integer({ minimum: 1, maximum: 999 })

export const ActionConfigurationValueSchema = t.String({ minLength: 1, maxLength: 1000 })

export const ActionConfigurationMapSchema = t.Record(t.String(), ActionConfigurationValueSchema)

export const ArtifactNameSchema = t.String({
  pattern: '[a-zA-Z0-9_\\-]+',
  minLength: 1,
  maxLength: 100,
})

export const OutputArtifactSchema = t.Object(
  { name: t.Intersect([ArtifactNameSchema, t.Unknown()]) },
  { description: 'Represents information about the output of an action.' },
)

export const OutputArtifactListSchema = t.Array(OutputArtifactSchema)

export const InputArtifactSchema = t.Object(
  { name: t.Intersect([ArtifactNameSchema, t.Unknown()]) },
  {
    description:
      'Represents information about an artifact to be worked on, such as a test or build artifact.',
  },
)

export const InputArtifactListSchema = t.Array(InputArtifactSchema)

export const AWSRegionNameSchema = t.String({ minLength: 4, maxLength: 30 })

export const ActionNamespaceSchema = t.String({
  pattern: '[A-Za-z0-9@\\-_]+',
  minLength: 1,
  maxLength: 100,
})

export const ActionDeclarationSchema = t.Object(
  {
    name: t.Intersect([ActionNameSchema, t.Unknown()]),
    actionTypeId: t.Intersect([ActionTypeIdSchema, t.Unknown()]),
    runOrder: t.Optional(t.Intersect([ActionRunOrderSchema, t.Unknown()])),
    configuration: t.Optional(t.Intersect([ActionConfigurationMapSchema, t.Unknown()])),
    outputArtifacts: t.Optional(t.Intersect([OutputArtifactListSchema, t.Unknown()])),
    inputArtifacts: t.Optional(t.Intersect([InputArtifactListSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([AWSRegionNameSchema, t.Unknown()])),
    namespace: t.Optional(t.Intersect([ActionNamespaceSchema, t.Unknown()])),
  },
  { description: 'Represents information about an action declaration.' },
)

export const StageActionDeclarationListSchema = t.Array(ActionDeclarationSchema)

export const StageDeclarationSchema = t.Object(
  {
    name: t.Intersect([StageNameSchema, t.Unknown()]),
    blockers: t.Optional(t.Intersect([StageBlockerDeclarationListSchema, t.Unknown()])),
    actions: t.Intersect([StageActionDeclarationListSchema, t.Unknown()]),
  },
  { description: 'Represents information about a stage and its definition.' },
)

export const PipelineStageDeclarationListSchema = t.Array(StageDeclarationSchema)

export const PipelineVersionSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const PipelineDeclarationSchema = t.Object(
  {
    name: t.Intersect([PipelineNameSchema, t.Unknown()]),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    artifactStore: t.Optional(t.Intersect([ArtifactStoreSchema, t.Unknown()])),
    artifactStores: t.Optional(t.Intersect([ArtifactStoreMapSchema, t.Unknown()])),
    stages: t.Intersect([PipelineStageDeclarationListSchema, t.Unknown()]),
    version: t.Optional(t.Intersect([PipelineVersionSchema, t.Unknown()])),
  },
  {
    description: 'Represents the structure of actions and stages to be performed in the pipeline.',
  },
)

export const CreatePipelineOutputSchema = t.Object(
  {
    pipeline: t.Optional(t.Intersect([PipelineDeclarationSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>CreatePipeline</code> action.' },
)

export const CreatePipelineInputSchema = t.Object(
  {
    pipeline: t.Intersect([PipelineDeclarationSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CreatePipelineInput',
    description: 'Represents the input of a <code>CreatePipeline</code> action.',
  },
)

export const PipelineNameInUseExceptionSchema = t.Unknown()

export const InvalidStageDeclarationExceptionSchema = t.Unknown()

export const InvalidActionDeclarationExceptionSchema = t.Unknown()

export const InvalidBlockerDeclarationExceptionSchema = t.Unknown()

export const InvalidStructureExceptionSchema = t.Unknown()

export const DeleteCustomActionTypeInputSchema = t.Object(
  {
    category: t.Intersect([ActionCategorySchema, t.Unknown()]),
    provider: t.Intersect([ActionProviderSchema, t.Unknown()]),
    version: t.Intersect([VersionSchema, t.Unknown()]),
  },
  {
    title: 'DeleteCustomActionTypeInput',
    description:
      'Represents the input of a <code>DeleteCustomActionType</code> operation. The custom action will be marked as deleted.',
  },
)

export const DeletePipelineInputSchema = t.Object(
  { name: t.Intersect([PipelineNameSchema, t.Unknown()]) },
  {
    title: 'DeletePipelineInput',
    description: 'Represents the input of a <code>DeletePipeline</code> action.',
  },
)

export const DeleteWebhookOutputSchema = t.Object({})

export const WebhookNameSchema = t.String({
  pattern: '[A-Za-z0-9.@\\-_]+',
  minLength: 1,
  maxLength: 100,
})

export const DeleteWebhookInputSchema = t.Object(
  { name: t.Intersect([WebhookNameSchema, t.Unknown()]) },
  { title: 'DeleteWebhookInput' },
)

export const DeregisterWebhookWithThirdPartyOutputSchema = t.Object({})

export const DeregisterWebhookWithThirdPartyInputSchema = t.Object(
  { webhookName: t.Optional(t.Intersect([WebhookNameSchema, t.Unknown()])) },
  { title: 'DeregisterWebhookWithThirdPartyInput' },
)

export const WebhookNotFoundExceptionSchema = t.Unknown()

export const StageTransitionTypeSchema = t.UnionEnum(['Inbound', 'Outbound'], {
  default: undefined,
})

export const DisabledReasonSchema = t.String({
  pattern: '[a-zA-Z0-9!@ \\(\\)\\.\\*\\?\\-]+',
  minLength: 1,
  maxLength: 300,
})

export const DisableStageTransitionInputSchema = t.Object(
  {
    pipelineName: t.Intersect([PipelineNameSchema, t.Unknown()]),
    stageName: t.Intersect([StageNameSchema, t.Unknown()]),
    transitionType: t.Intersect([StageTransitionTypeSchema, t.Unknown()]),
    reason: t.Intersect([DisabledReasonSchema, t.Unknown()]),
  },
  {
    title: 'DisableStageTransitionInput',
    description: 'Represents the input of a <code>DisableStageTransition</code> action.',
  },
)

export const PipelineNotFoundExceptionSchema = t.Unknown()

export const StageNotFoundExceptionSchema = t.Unknown()

export const EnableStageTransitionInputSchema = t.Object(
  {
    pipelineName: t.Intersect([PipelineNameSchema, t.Unknown()]),
    stageName: t.Intersect([StageNameSchema, t.Unknown()]),
    transitionType: t.Intersect([StageTransitionTypeSchema, t.Unknown()]),
  },
  {
    title: 'EnableStageTransitionInput',
    description: 'Represents the input of an <code>EnableStageTransition</code> action.',
  },
)

export const ActionTypeDescriptionSchema = t.String({ minLength: 1, maxLength: 1024 })

export const LambdaFunctionArnSchema = t.String({
  pattern: 'arn:aws(-[\\w]+)*:lambda:.+:[0-9]{12}:function:.+',
  minLength: 1,
  maxLength: 140,
})

export const LambdaExecutorConfigurationSchema = t.Object(
  { lambdaFunctionArn: t.Intersect([LambdaFunctionArnSchema, t.Unknown()]) },
  {
    description:
      'Details about the configuration for the <code>Lambda</code> action engine, or executor.',
  },
)

export const AccountIdSchema = t.String({ pattern: '[0-9]{12}' })

export const PollingAccountListSchema = t.Array(AccountIdSchema, { minItems: 1, maxItems: 1000 })

export const ServicePrincipalSchema = t.String({ minLength: 1, maxLength: 128 })

export const PollingServicePrincipalListSchema = t.Array(ServicePrincipalSchema, {
  minItems: 1,
  maxItems: 10,
})

export const JobWorkerExecutorConfigurationSchema = t.Object(
  {
    pollingAccounts: t.Optional(t.Intersect([PollingAccountListSchema, t.Unknown()])),
    pollingServicePrincipals: t.Optional(
      t.Intersect([PollingServicePrincipalListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Details about the polling configuration for the <code>JobWorker</code> action engine, or executor.',
  },
)

export const ExecutorConfigurationSchema = t.Object(
  {
    lambdaExecutorConfiguration: t.Optional(
      t.Intersect([LambdaExecutorConfigurationSchema, t.Unknown()]),
    ),
    jobWorkerExecutorConfiguration: t.Optional(
      t.Intersect([JobWorkerExecutorConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The action engine, or executor, related to the supported integration model used to create and update the action type. The available executor types are <code>Lambda</code> and <code>JobWorker</code>.',
  },
)

export const ExecutorTypeSchema = t.UnionEnum(['JobWorker', 'Lambda'], { default: undefined })

export const PolicyStatementsTemplateSchema = t.String({ minLength: 1, maxLength: 2048 })

export const JobTimeoutSchema = t.Integer({ minimum: 60, maximum: 43200 })

export const ActionTypeExecutorSchema = t.Object(
  {
    configuration: t.Intersect([ExecutorConfigurationSchema, t.Unknown()]),
    type: t.Intersect([ExecutorTypeSchema, t.Unknown()]),
    policyStatementsTemplate: t.Optional(
      t.Intersect([PolicyStatementsTemplateSchema, t.Unknown()]),
    ),
    jobTimeout: t.Optional(t.Intersect([JobTimeoutSchema, t.Unknown()])),
  },
  {
    description:
      'The action engine, or executor, for an action type created for a provider, where the action is to be used by customers of the provider. The action engine is associated with the model used to create and update the action, such as the Lambda integration model.',
  },
)

export const ActionTypeOwnerSchema = t.String({ pattern: 'AWS|ThirdParty' })

export const ActionTypeIdentifierSchema = t.Object(
  {
    category: t.Intersect([ActionCategorySchema, t.Unknown()]),
    owner: t.Intersect([ActionTypeOwnerSchema, t.Unknown()]),
    provider: t.Intersect([ActionProviderSchema, t.Unknown()]),
    version: t.Intersect([VersionSchema, t.Unknown()]),
  },
  { description: 'Specifies the category, owner, provider, and version of the action type.' },
)

export const MinimumActionTypeArtifactCountSchema = t.Integer({ minimum: 0, maximum: 10 })

export const MaximumActionTypeArtifactCountSchema = t.Integer({ minimum: 0, maximum: 10 })

export const ActionTypeArtifactDetailsSchema = t.Object(
  {
    minimumCount: t.Intersect([MinimumActionTypeArtifactCountSchema, t.Unknown()]),
    maximumCount: t.Intersect([MaximumActionTypeArtifactCountSchema, t.Unknown()]),
  },
  {
    description:
      'Information about parameters for artifacts associated with the action type, such as the minimum and maximum artifacts allowed.',
  },
)

export const AllowedAccountSchema = t.String({ pattern: '[0-9]{12}|\\*' })

export const AllowedAccountsSchema = t.Array(AllowedAccountSchema, { minItems: 1, maxItems: 1000 })

export const ActionTypePermissionsSchema = t.Object(
  { allowedAccounts: t.Intersect([AllowedAccountsSchema, t.Unknown()]) },
  { description: 'Details identifying the users with permissions to use the action type.' },
)

export const ActionTypeUrlsSchema = t.Object(
  {
    configurationUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    entityUrlTemplate: t.Optional(t.Intersect([UrlTemplateSchema, t.Unknown()])),
    executionUrlTemplate: t.Optional(t.Intersect([UrlTemplateSchema, t.Unknown()])),
    revisionUrlTemplate: t.Optional(t.Intersect([UrlTemplateSchema, t.Unknown()])),
  },
  {
    description:
      'Returns information about URLs for web pages that display to customers as links on the pipeline view, such as an external configuration page for the action type.',
  },
)

export const ActionTypeDeclarationSchema = t.Object(
  {
    description: t.Optional(t.Intersect([ActionTypeDescriptionSchema, t.Unknown()])),
    executor: t.Intersect([ActionTypeExecutorSchema, t.Unknown()]),
    id: t.Intersect([ActionTypeIdentifierSchema, t.Unknown()]),
    inputArtifactDetails: t.Intersect([ActionTypeArtifactDetailsSchema, t.Unknown()]),
    outputArtifactDetails: t.Intersect([ActionTypeArtifactDetailsSchema, t.Unknown()]),
    permissions: t.Optional(t.Intersect([ActionTypePermissionsSchema, t.Unknown()])),
    properties: t.Optional(t.Unknown()),
    urls: t.Optional(t.Intersect([ActionTypeUrlsSchema, t.Unknown()])),
  },
  {
    description:
      'The parameters for the action type definition that are provided when the action type is created or updated.',
  },
)

export const GetActionTypeOutputSchema = t.Object({
  actionType: t.Optional(t.Intersect([ActionTypeDeclarationSchema, t.Unknown()])),
})

export const GetActionTypeInputSchema = t.Object(
  {
    category: t.Intersect([ActionCategorySchema, t.Unknown()]),
    owner: t.Intersect([ActionTypeOwnerSchema, t.Unknown()]),
    provider: t.Intersect([ActionProviderSchema, t.Unknown()]),
    version: t.Intersect([VersionSchema, t.Unknown()]),
  },
  { title: 'GetActionTypeInput' },
)

export const ActionTypeNotFoundExceptionSchema = t.Unknown()

export const ActionConfigurationSchema = t.Object(
  { configuration: t.Optional(t.Intersect([ActionConfigurationMapSchema, t.Unknown()])) },
  { description: 'Represents information about an action configuration.' },
)

export const StageContextSchema = t.Object(
  { name: t.Optional(t.Intersect([StageNameSchema, t.Unknown()])) },
  { description: 'Represents information about a stage to a job worker.' },
)

export const ActionExecutionIdSchema = t.String()

export const ActionContextSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ActionNameSchema, t.Unknown()])),
    actionExecutionId: t.Optional(t.Intersect([ActionExecutionIdSchema, t.Unknown()])),
  },
  {
    description: 'Represents the context of an action in the stage of a pipeline to a job worker.',
  },
)

export const PipelineArnSchema = t.String({
  pattern: 'arn:aws(-[\\w]+)*:codepipeline:.+:[0-9]{12}:.+',
})

export const PipelineExecutionIdSchema = t.String({
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})

export const PipelineContextSchema = t.Object(
  {
    pipelineName: t.Optional(t.Intersect([PipelineNameSchema, t.Unknown()])),
    stage: t.Optional(t.Intersect([StageContextSchema, t.Unknown()])),
    action: t.Optional(t.Intersect([ActionContextSchema, t.Unknown()])),
    pipelineArn: t.Optional(t.Intersect([PipelineArnSchema, t.Unknown()])),
    pipelineExecutionId: t.Optional(t.Intersect([PipelineExecutionIdSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents information about a pipeline to a job worker.</p> <note> <p>PipelineContext contains <code>pipelineArn</code> and <code>pipelineExecutionId</code> for custom action jobs. The <code>pipelineArn</code> and <code>pipelineExecutionId</code> fields are not populated for ThirdParty action jobs.</p> </note>',
  },
)

export const RevisionSchema = t.String({ minLength: 1, maxLength: 1500 })

export const ArtifactLocationTypeSchema = t.Literal('S3')

export const S3BucketNameSchema = t.String()

export const S3ObjectKeySchema = t.String()

export const S3ArtifactLocationSchema = t.Object(
  {
    bucketName: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    objectKey: t.Intersect([S3ObjectKeySchema, t.Unknown()]),
  },
  { description: 'The location of the S3 bucket that contains a revision.' },
)

export const ArtifactLocationSchema = t.Object(
  {
    type: t.Optional(t.Intersect([ArtifactLocationTypeSchema, t.Unknown()])),
    s3Location: t.Optional(t.Intersect([S3ArtifactLocationSchema, t.Unknown()])),
  },
  { description: 'Represents information about the location of an artifact.' },
)

export const ArtifactSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ArtifactNameSchema, t.Unknown()])),
    revision: t.Optional(t.Intersect([RevisionSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ArtifactLocationSchema, t.Unknown()])),
  },
  {
    description:
      'Artifacts are the files that are worked on by actions in the pipeline. See the action configuration for each action for details about artifact parameters. For example, the S3 source action artifact is a file name (or file path), and the files are generally provided as a ZIP file. Example artifact name: SampleApp_Windows.zip',
  },
)

export const ArtifactListSchema = t.Array(ArtifactSchema)

export const AccessKeyIdSchema = t.String()

export const SecretAccessKeySchema = t.String()

export const SessionTokenSchema = t.String()

export const AWSSessionCredentialsSchema = t.Object(
  {
    accessKeyId: t.Intersect([AccessKeyIdSchema, t.Unknown()]),
    secretAccessKey: t.Intersect([SecretAccessKeySchema, t.Unknown()]),
    sessionToken: t.Intersect([SessionTokenSchema, t.Unknown()]),
  },
  {
    description:
      'Represents an Amazon Web Services session credentials object. These credentials are temporary credentials that are issued by Amazon Web Services Secure Token Service (STS). They can be used to access input and output artifacts in the S3 bucket used to store artifact for the pipeline in CodePipeline.',
  },
)

export const ContinuationTokenSchema = t.String({ minLength: 1, maxLength: 2048 })

export const JobDataSchema = t.Object(
  {
    actionTypeId: t.Optional(t.Intersect([ActionTypeIdSchema, t.Unknown()])),
    actionConfiguration: t.Optional(t.Intersect([ActionConfigurationSchema, t.Unknown()])),
    pipelineContext: t.Optional(t.Intersect([PipelineContextSchema, t.Unknown()])),
    inputArtifacts: t.Optional(t.Intersect([ArtifactListSchema, t.Unknown()])),
    outputArtifacts: t.Optional(t.Intersect([ArtifactListSchema, t.Unknown()])),
    artifactCredentials: t.Optional(t.Intersect([AWSSessionCredentialsSchema, t.Unknown()])),
    continuationToken: t.Optional(t.Intersect([ContinuationTokenSchema, t.Unknown()])),
    encryptionKey: t.Optional(t.Intersect([EncryptionKeySchema, t.Unknown()])),
  },
  {
    description:
      'Represents other information about a job required for a job worker to complete the job.',
  },
)

export const JobDetailsSchema = t.Object(
  {
    id: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    data: t.Optional(t.Intersect([JobDataSchema, t.Unknown()])),
    accountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  { description: 'Represents information about the details of a job.' },
)

export const GetJobDetailsOutputSchema = t.Object(
  { jobDetails: t.Optional(t.Intersect([JobDetailsSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>GetJobDetails</code> action.' },
)

export const GetJobDetailsInputSchema = t.Object(
  { jobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  {
    title: 'GetJobDetailsInput',
    description: 'Represents the input of a <code>GetJobDetails</code> action.',
  },
)

export const TimestampSchema = t.Date()

export const PipelineMetadataSchema = t.Object(
  {
    pipelineArn: t.Optional(t.Intersect([PipelineArnSchema, t.Unknown()])),
    created: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    updated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    pollingDisabledAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about a pipeline.' },
)

export const GetPipelineOutputSchema = t.Object(
  {
    pipeline: t.Optional(t.Intersect([PipelineDeclarationSchema, t.Unknown()])),
    metadata: t.Optional(t.Intersect([PipelineMetadataSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>GetPipeline</code> action.' },
)

export const GetPipelineInputSchema = t.Object(
  {
    name: t.Intersect([PipelineNameSchema, t.Unknown()]),
    version: t.Optional(t.Intersect([PipelineVersionSchema, t.Unknown()])),
  },
  {
    title: 'GetPipelineInput',
    description: 'Represents the input of a <code>GetPipeline</code> action.',
  },
)

export const PipelineVersionNotFoundExceptionSchema = t.Unknown()

export const PipelineExecutionStatusSchema = t.UnionEnum(
  ['Cancelled', 'InProgress', 'Stopped', 'Stopping', 'Succeeded', 'Superseded', 'Failed'],
  { default: undefined },
)

export const PipelineExecutionStatusSummarySchema = t.String()

export const RevisionChangeIdentifierSchema = t.String({ minLength: 1, maxLength: 100 })

export const RevisionSummarySchema = t.String({ minLength: 1, maxLength: 2048 })

export const ArtifactRevisionSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ArtifactNameSchema, t.Unknown()])),
    revisionId: t.Optional(t.Intersect([RevisionSchema, t.Unknown()])),
    revisionChangeIdentifier: t.Optional(
      t.Intersect([RevisionChangeIdentifierSchema, t.Unknown()]),
    ),
    revisionSummary: t.Optional(t.Intersect([RevisionSummarySchema, t.Unknown()])),
    created: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    revisionUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  },
  { description: 'Represents revision details of an artifact. ' },
)

export const ArtifactRevisionListSchema = t.Array(ArtifactRevisionSchema)

export const PipelineExecutionSchema = t.Object(
  {
    pipelineName: t.Optional(t.Intersect([PipelineNameSchema, t.Unknown()])),
    pipelineVersion: t.Optional(t.Intersect([PipelineVersionSchema, t.Unknown()])),
    pipelineExecutionId: t.Optional(t.Intersect([PipelineExecutionIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([PipelineExecutionStatusSchema, t.Unknown()])),
    statusSummary: t.Optional(t.Intersect([PipelineExecutionStatusSummarySchema, t.Unknown()])),
    artifactRevisions: t.Optional(t.Intersect([ArtifactRevisionListSchema, t.Unknown()])),
  },
  { description: 'Represents information about an execution of a pipeline.' },
)

export const GetPipelineExecutionOutputSchema = t.Object(
  { pipelineExecution: t.Optional(t.Intersect([PipelineExecutionSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>GetPipelineExecution</code> action.' },
)

export const GetPipelineExecutionInputSchema = t.Object(
  {
    pipelineName: t.Intersect([PipelineNameSchema, t.Unknown()]),
    pipelineExecutionId: t.Intersect([PipelineExecutionIdSchema, t.Unknown()]),
  },
  {
    title: 'GetPipelineExecutionInput',
    description: 'Represents the input of a <code>GetPipelineExecution</code> action.',
  },
)

export const PipelineExecutionNotFoundExceptionSchema = t.Unknown()

export const StageExecutionStatusSchema = t.UnionEnum(
  ['Cancelled', 'InProgress', 'Failed', 'Stopped', 'Stopping', 'Succeeded'],
  { default: undefined },
)

export const StageExecutionSchema = t.Object(
  {
    pipelineExecutionId: t.Intersect([PipelineExecutionIdSchema, t.Unknown()]),
    status: t.Intersect([StageExecutionStatusSchema, t.Unknown()]),
  },
  { description: 'Represents information about the run of a stage.' },
)

export const EnabledSchema = t.Boolean()

export const LastChangedBySchema = t.String()

export const LastChangedAtSchema = t.Date()

export const TransitionStateSchema = t.Object(
  {
    enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    lastChangedBy: t.Optional(t.Intersect([LastChangedBySchema, t.Unknown()])),
    lastChangedAt: t.Optional(t.Intersect([LastChangedAtSchema, t.Unknown()])),
    disabledReason: t.Optional(t.Intersect([DisabledReasonSchema, t.Unknown()])),
  },
  {
    description:
      'Represents information about the state of transitions between one stage and another stage.',
  },
)

export const ActionRevisionSchema = t.Object(
  {
    revisionId: t.Intersect([RevisionSchema, t.Unknown()]),
    revisionChangeId: t.Intersect([RevisionChangeIdentifierSchema, t.Unknown()]),
    created: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Represents information about the version (or revision) of an action.' },
)

export const ActionExecutionStatusSchema = t.UnionEnum(
  ['InProgress', 'Abandoned', 'Succeeded', 'Failed'],
  { default: undefined },
)

export const ExecutionSummarySchema = t.String({ minLength: 1, maxLength: 2048 })

export const ActionExecutionTokenSchema = t.String()

export const LastUpdatedBySchema = t.String()

export const ExecutionIdSchema = t.String({ minLength: 1, maxLength: 1500 })

export const PercentageSchema = t.Integer({ minimum: 0, maximum: 100 })

export const CodeSchema = t.String()

export const MessageSchema = t.String({ minLength: 1, maxLength: 5000 })

export const ErrorDetailsSchema = t.Object(
  {
    code: t.Optional(t.Intersect([CodeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  },
  { description: 'Represents information about an error in CodePipeline.' },
)

export const ActionExecutionSchema = t.Object(
  {
    actionExecutionId: t.Optional(t.Intersect([ActionExecutionIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ActionExecutionStatusSchema, t.Unknown()])),
    summary: t.Optional(t.Intersect([ExecutionSummarySchema, t.Unknown()])),
    lastStatusChange: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    token: t.Optional(t.Intersect([ActionExecutionTokenSchema, t.Unknown()])),
    lastUpdatedBy: t.Optional(t.Intersect([LastUpdatedBySchema, t.Unknown()])),
    externalExecutionId: t.Optional(t.Intersect([ExecutionIdSchema, t.Unknown()])),
    externalExecutionUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    percentComplete: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    errorDetails: t.Optional(t.Intersect([ErrorDetailsSchema, t.Unknown()])),
  },
  { description: 'Represents information about the run of an action.' },
)

export const ActionStateSchema = t.Object(
  {
    actionName: t.Optional(t.Intersect([ActionNameSchema, t.Unknown()])),
    currentRevision: t.Optional(t.Intersect([ActionRevisionSchema, t.Unknown()])),
    latestExecution: t.Optional(t.Intersect([ActionExecutionSchema, t.Unknown()])),
    entityUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    revisionUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  },
  { description: 'Represents information about the state of an action.' },
)

export const ActionStateListSchema = t.Array(ActionStateSchema)

export const StageStateSchema = t.Object(
  {
    stageName: t.Optional(t.Intersect([StageNameSchema, t.Unknown()])),
    inboundExecution: t.Optional(StageExecutionSchema),
    inboundTransitionState: t.Optional(t.Intersect([TransitionStateSchema, t.Unknown()])),
    actionStates: t.Optional(t.Intersect([ActionStateListSchema, t.Unknown()])),
    latestExecution: t.Optional(t.Intersect([StageExecutionSchema, t.Unknown()])),
  },
  { description: 'Represents information about the state of the stage.' },
)

export const StageStateListSchema = t.Array(StageStateSchema)

export const GetPipelineStateOutputSchema = t.Object(
  {
    pipelineName: t.Optional(t.Intersect([PipelineNameSchema, t.Unknown()])),
    pipelineVersion: t.Optional(t.Intersect([PipelineVersionSchema, t.Unknown()])),
    stageStates: t.Optional(t.Intersect([StageStateListSchema, t.Unknown()])),
    created: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    updated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>GetPipelineState</code> action.' },
)

export const GetPipelineStateInputSchema = t.Object(
  { name: t.Intersect([PipelineNameSchema, t.Unknown()]) },
  {
    title: 'GetPipelineStateInput',
    description: 'Represents the input of a <code>GetPipelineState</code> action.',
  },
)

export const ThirdPartyJobDataSchema = t.Object(
  {
    actionTypeId: t.Optional(t.Intersect([ActionTypeIdSchema, t.Unknown()])),
    actionConfiguration: t.Optional(t.Intersect([ActionConfigurationSchema, t.Unknown()])),
    pipelineContext: t.Optional(t.Intersect([PipelineContextSchema, t.Unknown()])),
    inputArtifacts: t.Optional(t.Intersect([ArtifactListSchema, t.Unknown()])),
    outputArtifacts: t.Optional(t.Intersect([ArtifactListSchema, t.Unknown()])),
    artifactCredentials: t.Optional(t.Intersect([AWSSessionCredentialsSchema, t.Unknown()])),
    continuationToken: t.Optional(t.Intersect([ContinuationTokenSchema, t.Unknown()])),
    encryptionKey: t.Optional(t.Intersect([EncryptionKeySchema, t.Unknown()])),
  },
  { description: 'Represents information about the job data for a partner action.' },
)

export const ThirdPartyJobDetailsSchema = t.Object(
  {
    id: t.Optional(t.Intersect([ThirdPartyJobIdSchema, t.Unknown()])),
    data: t.Optional(t.Intersect([ThirdPartyJobDataSchema, t.Unknown()])),
    nonce: t.Optional(t.Intersect([NonceSchema, t.Unknown()])),
  },
  {
    description:
      'The details of a job sent in response to a <code>GetThirdPartyJobDetails</code> request.',
  },
)

export const GetThirdPartyJobDetailsOutputSchema = t.Object(
  { jobDetails: t.Optional(t.Intersect([ThirdPartyJobDetailsSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>GetThirdPartyJobDetails</code> action.' },
)

export const GetThirdPartyJobDetailsInputSchema = t.Object(
  {
    jobId: t.Intersect([ThirdPartyJobIdSchema, t.Unknown()]),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  {
    title: 'GetThirdPartyJobDetailsInput',
    description: 'Represents the input of a <code>GetThirdPartyJobDetails</code> action.',
  },
)

export const InvalidJobExceptionSchema = t.Unknown()

export const StringSchema = t.String()

export const ResolvedActionConfigurationMapSchema = t.Record(t.String(), StringSchema)

export const S3BucketSchema = t.String({ minLength: 3, maxLength: 63 })

export const S3KeySchema = t.String({ minLength: 1, maxLength: 100 })

export const S3LocationSchema = t.Object(
  {
    bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
  },
  { description: "The Amazon S3 artifact location for an action's artifacts." },
)

export const ArtifactDetailSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ArtifactNameSchema, t.Unknown()])),
    s3location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
  },
  { description: 'Artifact details for the action execution, such as the artifact location.' },
)

export const ArtifactDetailListSchema = t.Array(ArtifactDetailSchema)

export const ActionExecutionInputSchema = t.Object(
  {
    actionTypeId: t.Optional(ActionTypeIdSchema),
    configuration: t.Optional(t.Intersect([ActionConfigurationMapSchema, t.Unknown()])),
    resolvedConfiguration: t.Optional(
      t.Intersect([ResolvedActionConfigurationMapSchema, t.Unknown()]),
    ),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([AWSRegionNameSchema, t.Unknown()])),
    inputArtifacts: t.Optional(t.Intersect([ArtifactDetailListSchema, t.Unknown()])),
    namespace: t.Optional(t.Intersect([ActionNamespaceSchema, t.Unknown()])),
  },
  { description: 'Input information used for an action execution.' },
)

export const ExternalExecutionIdSchema = t.String()

export const ExternalExecutionSummarySchema = t.String()

export const ActionExecutionResultSchema = t.Object(
  {
    externalExecutionId: t.Optional(t.Intersect([ExternalExecutionIdSchema, t.Unknown()])),
    externalExecutionSummary: t.Optional(
      t.Intersect([ExternalExecutionSummarySchema, t.Unknown()]),
    ),
    externalExecutionUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  },
  { description: 'Execution result information, such as the external execution ID.' },
)

export const OutputVariablesValueSchema = t.String()

export const OutputVariablesMapSchema = t.Record(t.String(), OutputVariablesValueSchema)

export const ActionExecutionOutputSchema = t.Object(
  {
    outputArtifacts: t.Optional(t.Intersect([ArtifactDetailListSchema, t.Unknown()])),
    executionResult: t.Optional(t.Intersect([ActionExecutionResultSchema, t.Unknown()])),
    outputVariables: t.Optional(t.Intersect([OutputVariablesMapSchema, t.Unknown()])),
  },
  {
    description:
      'Output details listed for an action execution, such as the action execution result.',
  },
)

export const ActionExecutionDetailSchema = t.Object(
  {
    pipelineExecutionId: t.Optional(t.Intersect([PipelineExecutionIdSchema, t.Unknown()])),
    actionExecutionId: t.Optional(t.Intersect([ActionExecutionIdSchema, t.Unknown()])),
    pipelineVersion: t.Optional(t.Intersect([PipelineVersionSchema, t.Unknown()])),
    stageName: t.Optional(t.Intersect([StageNameSchema, t.Unknown()])),
    actionName: t.Optional(t.Intersect([ActionNameSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ActionExecutionStatusSchema, t.Unknown()])),
    input: t.Optional(t.Intersect([ActionExecutionInputSchema, t.Unknown()])),
    output: t.Optional(t.Intersect([ActionExecutionOutputSchema, t.Unknown()])),
  },
  {
    description:
      'Returns information about an execution of an action, including the action execution ID, and the name, version, and timing of the action. ',
  },
)

export const ActionExecutionDetailListSchema = t.Array(ActionExecutionDetailSchema)

export const NextTokenSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ListActionExecutionsOutputSchema = t.Object({
  actionExecutionDetails: t.Optional(t.Intersect([ActionExecutionDetailListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ActionExecutionFilterSchema = t.Object(
  { pipelineExecutionId: t.Optional(t.Intersect([PipelineExecutionIdSchema, t.Unknown()])) },
  { description: 'Filter values for the action execution.' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListActionExecutionsInputSchema = t.Object(
  {
    pipelineName: t.Intersect([PipelineNameSchema, t.Unknown()]),
    filter: t.Optional(t.Intersect([ActionExecutionFilterSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListActionExecutionsInput' },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ActionTypeListSchema = t.Array(ActionTypeSchema)

export const ListActionTypesOutputSchema = t.Object(
  {
    actionTypes: t.Intersect([ActionTypeListSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>ListActionTypes</code> action.' },
)

export const ListActionTypesInputSchema = t.Object(
  {
    actionOwnerFilter: t.Optional(t.Intersect([ActionOwnerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    regionFilter: t.Optional(t.Intersect([AWSRegionNameSchema, t.Unknown()])),
  },
  {
    title: 'ListActionTypesInput',
    description: 'Represents the input of a <code>ListActionTypes</code> action.',
  },
)

export const SourceRevisionSchema = t.Object(
  {
    actionName: t.Intersect([ActionNameSchema, t.Unknown()]),
    revisionId: t.Optional(t.Intersect([RevisionSchema, t.Unknown()])),
    revisionSummary: t.Optional(t.Intersect([RevisionSummarySchema, t.Unknown()])),
    revisionUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the version (or revision) of a source artifact that initiated a pipeline execution.',
  },
)

export const SourceRevisionListSchema = t.Array(SourceRevisionSchema)

export const TriggerTypeSchema = t.UnionEnum(
  [
    'CreatePipeline',
    'StartPipelineExecution',
    'PollForSourceChanges',
    'Webhook',
    'CloudWatchEvent',
    'PutActionRevision',
  ],
  { default: undefined },
)

export const TriggerDetailSchema = t.String({ minLength: 0, maxLength: 1024 })

export const ExecutionTriggerSchema = t.Object(
  {
    triggerType: t.Optional(t.Intersect([TriggerTypeSchema, t.Unknown()])),
    triggerDetail: t.Optional(t.Intersect([TriggerDetailSchema, t.Unknown()])),
  },
  { description: 'The interaction or event that started a pipeline execution.' },
)

export const StopPipelineExecutionReasonSchema = t.String({ maxLength: 200 })

export const StopExecutionTriggerSchema = t.Object(
  { reason: t.Optional(t.Intersect([StopPipelineExecutionReasonSchema, t.Unknown()])) },
  { description: 'The interaction that stopped a pipeline execution.' },
)

export const PipelineExecutionSummarySchema = t.Object(
  {
    pipelineExecutionId: t.Optional(t.Intersect([PipelineExecutionIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([PipelineExecutionStatusSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    sourceRevisions: t.Optional(t.Intersect([SourceRevisionListSchema, t.Unknown()])),
    trigger: t.Optional(t.Intersect([ExecutionTriggerSchema, t.Unknown()])),
    stopTrigger: t.Optional(t.Intersect([StopExecutionTriggerSchema, t.Unknown()])),
  },
  { description: 'Summary information about a pipeline execution.' },
)

export const PipelineExecutionSummaryListSchema = t.Array(PipelineExecutionSummarySchema)

export const ListPipelineExecutionsOutputSchema = t.Object(
  {
    pipelineExecutionSummaries: t.Optional(
      t.Intersect([PipelineExecutionSummaryListSchema, t.Unknown()]),
    ),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>ListPipelineExecutions</code> action.' },
)

export const ListPipelineExecutionsInputSchema = t.Object(
  {
    pipelineName: t.Intersect([PipelineNameSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'ListPipelineExecutionsInput',
    description: 'Represents the input of a <code>ListPipelineExecutions</code> action.',
  },
)

export const PipelineSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([PipelineNameSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([PipelineVersionSchema, t.Unknown()])),
    created: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    updated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Returns a summary of a pipeline.' },
)

export const PipelineListSchema = t.Array(PipelineSummarySchema)

export const ListPipelinesOutputSchema = t.Object(
  {
    pipelines: t.Optional(t.Intersect([PipelineListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>ListPipelines</code> action.' },
)

export const MaxPipelinesSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListPipelinesInputSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxPipelinesSchema, t.Unknown()])),
  },
  {
    title: 'ListPipelinesInput',
    description: 'Represents the input of a <code>ListPipelines</code> action.',
  },
)

export const ListTagsForResourceOutputSchema = t.Object({
  tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ResourceArnSchema = t.String({
  pattern: 'arn:aws(-[\\w]+)*:codepipeline:.+:[0-9]{12}:.+',
})

export const ListTagsForResourceInputSchema = t.Object(
  {
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceInput' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InvalidArnExceptionSchema = t.Unknown()

export const JsonPathSchema = t.String({ minLength: 1, maxLength: 150 })

export const MatchEqualsSchema = t.String({ minLength: 1, maxLength: 150 })

export const WebhookFilterRuleSchema = t.Object(
  {
    jsonPath: t.Intersect([JsonPathSchema, t.Unknown()]),
    matchEquals: t.Optional(t.Intersect([MatchEqualsSchema, t.Unknown()])),
  },
  {
    description: 'The event criteria that specify when a webhook notification is sent to your URL.',
  },
)

export const WebhookFiltersSchema = t.Array(WebhookFilterRuleSchema, { maxItems: 5 })

export const WebhookAuthenticationTypeSchema = t.UnionEnum(
  ['GITHUB_HMAC', 'IP', 'UNAUTHENTICATED'],
  { default: undefined },
)

export const WebhookAuthConfigurationAllowedIPRangeSchema = t.String({
  minLength: 1,
  maxLength: 100,
})

export const WebhookAuthConfigurationSecretTokenSchema = t.String({ minLength: 1, maxLength: 100 })

export const WebhookAuthConfigurationSchema = t.Object(
  {
    AllowedIPRange: t.Optional(
      t.Intersect([WebhookAuthConfigurationAllowedIPRangeSchema, t.Unknown()]),
    ),
    SecretToken: t.Optional(t.Intersect([WebhookAuthConfigurationSecretTokenSchema, t.Unknown()])),
  },
  { description: 'The authentication applied to incoming webhook trigger requests.' },
)

export const WebhookDefinitionSchema = t.Object(
  {
    name: t.Intersect([WebhookNameSchema, t.Unknown()]),
    targetPipeline: t.Intersect([PipelineNameSchema, t.Unknown()]),
    targetAction: t.Intersect([ActionNameSchema, t.Unknown()]),
    filters: t.Intersect([WebhookFiltersSchema, t.Unknown()]),
    authentication: t.Intersect([WebhookAuthenticationTypeSchema, t.Unknown()]),
    authenticationConfiguration: t.Intersect([WebhookAuthConfigurationSchema, t.Unknown()]),
  },
  { description: 'Represents information about a webhook and its definition.' },
)

export const WebhookUrlSchema = t.String({ minLength: 1, maxLength: 1000 })

export const WebhookErrorMessageSchema = t.String()

export const WebhookErrorCodeSchema = t.String()

export const WebhookLastTriggeredSchema = t.Date()

export const WebhookArnSchema = t.String()

export const ListWebhookItemSchema = t.Object(
  {
    definition: t.Intersect([WebhookDefinitionSchema, t.Unknown()]),
    url: t.Intersect([WebhookUrlSchema, t.Unknown()]),
    errorMessage: t.Optional(t.Intersect([WebhookErrorMessageSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([WebhookErrorCodeSchema, t.Unknown()])),
    lastTriggered: t.Optional(t.Intersect([WebhookLastTriggeredSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([WebhookArnSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'The detail returned for each webhook after listing webhooks, such as the webhook URL, the webhook name, and the webhook ARN.',
  },
)

export const WebhookListSchema = t.Array(ListWebhookItemSchema)

export const ListWebhooksOutputSchema = t.Object({
  webhooks: t.Optional(t.Intersect([WebhookListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListWebhooksInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListWebhooksInput' },
)

export const JobSchema = t.Object(
  {
    id: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    data: t.Optional(t.Intersect([JobDataSchema, t.Unknown()])),
    nonce: t.Optional(t.Intersect([NonceSchema, t.Unknown()])),
    accountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  { description: 'Represents information about a job.' },
)

export const JobListSchema = t.Array(JobSchema)

export const PollForJobsOutputSchema = t.Object(
  { jobs: t.Optional(t.Intersect([JobListSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>PollForJobs</code> action.' },
)

export const MaxBatchSizeSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ActionConfigurationQueryableValueSchema = t.String({
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 50,
})

export const QueryParamMapSchema = t.Record(t.String(), ActionConfigurationQueryableValueSchema, {
  minProperties: 0,
  maxProperties: 1,
})

export const PollForJobsInputSchema = t.Object(
  {
    actionTypeId: t.Intersect([ActionTypeIdSchema, t.Unknown()]),
    maxBatchSize: t.Optional(t.Intersect([MaxBatchSizeSchema, t.Unknown()])),
    queryParam: t.Optional(t.Intersect([QueryParamMapSchema, t.Unknown()])),
  },
  {
    title: 'PollForJobsInput',
    description: 'Represents the input of a <code>PollForJobs</code> action.',
  },
)

export const ClientIdSchema = t.String({
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})

export const ThirdPartyJobSchema = t.Object(
  {
    clientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
    jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  },
  {
    description:
      'A response to a <code>PollForThirdPartyJobs</code> request returned by CodePipeline when there is a job to be worked on by a partner action.',
  },
)

export const ThirdPartyJobListSchema = t.Array(ThirdPartyJobSchema)

export const PollForThirdPartyJobsOutputSchema = t.Object(
  { jobs: t.Optional(t.Intersect([ThirdPartyJobListSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>PollForThirdPartyJobs</code> action.' },
)

export const PollForThirdPartyJobsInputSchema = t.Object(
  {
    actionTypeId: t.Intersect([ActionTypeIdSchema, t.Unknown()]),
    maxBatchSize: t.Optional(t.Intersect([MaxBatchSizeSchema, t.Unknown()])),
  },
  {
    title: 'PollForThirdPartyJobsInput',
    description: 'Represents the input of a <code>PollForThirdPartyJobs</code> action.',
  },
)

export const PutActionRevisionOutputSchema = t.Object(
  {
    newRevision: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    pipelineExecutionId: t.Optional(t.Intersect([PipelineExecutionIdSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>PutActionRevision</code> action.' },
)

export const PutActionRevisionInputSchema = t.Object(
  {
    pipelineName: t.Intersect([PipelineNameSchema, t.Unknown()]),
    stageName: t.Intersect([StageNameSchema, t.Unknown()]),
    actionName: t.Intersect([ActionNameSchema, t.Unknown()]),
    actionRevision: t.Intersect([ActionRevisionSchema, t.Unknown()]),
  },
  {
    title: 'PutActionRevisionInput',
    description: 'Represents the input of a <code>PutActionRevision</code> action.',
  },
)

export const ActionNotFoundExceptionSchema = t.Unknown()

export const PutApprovalResultOutputSchema = t.Object(
  { approvedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>PutApprovalResult</code> action.' },
)

export const ApprovalSummarySchema = t.String({ minLength: 0, maxLength: 512 })

export const ApprovalStatusSchema = t.UnionEnum(['Approved', 'Rejected'], { default: undefined })

export const ApprovalResultSchema = t.Object(
  {
    summary: t.Intersect([ApprovalSummarySchema, t.Unknown()]),
    status: t.Intersect([ApprovalStatusSchema, t.Unknown()]),
  },
  { description: 'Represents information about the result of an approval request.' },
)

export const ApprovalTokenSchema = t.String({
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})

export const PutApprovalResultInputSchema = t.Object(
  {
    pipelineName: t.Intersect([PipelineNameSchema, t.Unknown()]),
    stageName: t.Intersect([StageNameSchema, t.Unknown()]),
    actionName: t.Intersect([ActionNameSchema, t.Unknown()]),
    result: t.Intersect([ApprovalResultSchema, t.Unknown()]),
    token: t.Intersect([ApprovalTokenSchema, t.Unknown()]),
  },
  {
    title: 'PutApprovalResultInput',
    description: 'Represents the input of a <code>PutApprovalResult</code> action.',
  },
)

export const InvalidApprovalTokenExceptionSchema = t.Unknown()

export const ApprovalAlreadyCompletedExceptionSchema = t.Unknown()

export const FailureTypeSchema = t.UnionEnum(
  [
    'JobFailed',
    'ConfigurationError',
    'PermissionError',
    'RevisionOutOfSync',
    'RevisionUnavailable',
    'SystemUnavailable',
  ],
  { default: undefined },
)

export const FailureDetailsSchema = t.Object(
  {
    type: t.Intersect([FailureTypeSchema, t.Unknown()]),
    message: t.Intersect([MessageSchema, t.Unknown()]),
    externalExecutionId: t.Optional(t.Intersect([ExecutionIdSchema, t.Unknown()])),
  },
  { description: 'Represents information about failure details.' },
)

export const PutJobFailureResultInputSchema = t.Object(
  {
    jobId: t.Intersect([JobIdSchema, t.Unknown()]),
    failureDetails: t.Intersect([FailureDetailsSchema, t.Unknown()]),
  },
  {
    title: 'PutJobFailureResultInput',
    description: 'Represents the input of a <code>PutJobFailureResult</code> action.',
  },
)

export const InvalidJobStateExceptionSchema = t.Unknown()

export const TimeSchema = t.Date()

export const CurrentRevisionSchema = t.Object(
  {
    revision: t.Intersect([RevisionSchema, t.Unknown()]),
    changeIdentifier: t.Intersect([RevisionChangeIdentifierSchema, t.Unknown()]),
    created: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    revisionSummary: t.Optional(t.Intersect([RevisionSummarySchema, t.Unknown()])),
  },
  { description: 'Represents information about a current revision.' },
)

export const ExecutionDetailsSchema = t.Object(
  {
    summary: t.Optional(t.Intersect([ExecutionSummarySchema, t.Unknown()])),
    externalExecutionId: t.Optional(t.Intersect([ExecutionIdSchema, t.Unknown()])),
    percentComplete: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
  },
  {
    description:
      'The details of the actions taken and results produced on an artifact as it passes through stages in the pipeline.',
  },
)

export const PutJobSuccessResultInputSchema = t.Object(
  {
    jobId: t.Intersect([JobIdSchema, t.Unknown()]),
    currentRevision: t.Optional(t.Intersect([CurrentRevisionSchema, t.Unknown()])),
    continuationToken: t.Optional(t.Intersect([ContinuationTokenSchema, t.Unknown()])),
    executionDetails: t.Optional(t.Intersect([ExecutionDetailsSchema, t.Unknown()])),
    outputVariables: t.Optional(t.Intersect([OutputVariablesMapSchema, t.Unknown()])),
  },
  {
    title: 'PutJobSuccessResultInput',
    description: 'Represents the input of a <code>PutJobSuccessResult</code> action.',
  },
)

export const OutputVariablesSizeExceededExceptionSchema = t.Unknown()

export const PutThirdPartyJobFailureResultInputSchema = t.Object(
  {
    jobId: t.Intersect([ThirdPartyJobIdSchema, t.Unknown()]),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    failureDetails: t.Intersect([FailureDetailsSchema, t.Unknown()]),
  },
  {
    title: 'PutThirdPartyJobFailureResultInput',
    description: 'Represents the input of a <code>PutThirdPartyJobFailureResult</code> action.',
  },
)

export const PutThirdPartyJobSuccessResultInputSchema = t.Object(
  {
    jobId: t.Intersect([ThirdPartyJobIdSchema, t.Unknown()]),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    currentRevision: t.Optional(t.Intersect([CurrentRevisionSchema, t.Unknown()])),
    continuationToken: t.Optional(t.Intersect([ContinuationTokenSchema, t.Unknown()])),
    executionDetails: t.Optional(t.Intersect([ExecutionDetailsSchema, t.Unknown()])),
  },
  {
    title: 'PutThirdPartyJobSuccessResultInput',
    description: 'Represents the input of a <code>PutThirdPartyJobSuccessResult</code> action.',
  },
)

export const PutWebhookOutputSchema = t.Object({
  webhook: t.Optional(t.Intersect([ListWebhookItemSchema, t.Unknown()])),
})

export const PutWebhookInputSchema = t.Object(
  {
    webhook: t.Intersect([WebhookDefinitionSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'PutWebhookInput' },
)

export const InvalidWebhookFilterPatternExceptionSchema = t.Unknown()

export const InvalidWebhookAuthenticationParametersExceptionSchema = t.Unknown()

export const RegisterWebhookWithThirdPartyOutputSchema = t.Object({})

export const RegisterWebhookWithThirdPartyInputSchema = t.Object(
  { webhookName: t.Optional(t.Intersect([WebhookNameSchema, t.Unknown()])) },
  { title: 'RegisterWebhookWithThirdPartyInput' },
)

export const RetryStageExecutionOutputSchema = t.Object(
  { pipelineExecutionId: t.Optional(t.Intersect([PipelineExecutionIdSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>RetryStageExecution</code> action.' },
)

export const StageRetryModeSchema = t.Literal('FAILED_ACTIONS')

export const RetryStageExecutionInputSchema = t.Object(
  {
    pipelineName: t.Intersect([PipelineNameSchema, t.Unknown()]),
    stageName: t.Intersect([StageNameSchema, t.Unknown()]),
    pipelineExecutionId: t.Intersect([PipelineExecutionIdSchema, t.Unknown()]),
    retryMode: t.Intersect([StageRetryModeSchema, t.Unknown()]),
  },
  {
    title: 'RetryStageExecutionInput',
    description: 'Represents the input of a <code>RetryStageExecution</code> action.',
  },
)

export const ConflictExceptionSchema = t.Unknown()

export const StageNotRetryableExceptionSchema = t.Unknown()

export const NotLatestPipelineExecutionExceptionSchema = t.Unknown()

export const StartPipelineExecutionOutputSchema = t.Object(
  { pipelineExecutionId: t.Optional(t.Intersect([PipelineExecutionIdSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>StartPipelineExecution</code> action.' },
)

export const ClientRequestTokenSchema = t.String({
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 128,
})

export const StartPipelineExecutionInputSchema = t.Object(
  {
    name: t.Intersect([PipelineNameSchema, t.Unknown()]),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  {
    title: 'StartPipelineExecutionInput',
    description: 'Represents the input of a <code>StartPipelineExecution</code> action.',
  },
)

export const StopPipelineExecutionOutputSchema = t.Object({
  pipelineExecutionId: t.Optional(t.Intersect([PipelineExecutionIdSchema, t.Unknown()])),
})

export const StopPipelineExecutionInputSchema = t.Object(
  {
    pipelineName: t.Intersect([PipelineNameSchema, t.Unknown()]),
    pipelineExecutionId: t.Intersect([PipelineExecutionIdSchema, t.Unknown()]),
    abandon: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([StopPipelineExecutionReasonSchema, t.Unknown()])),
  },
  { title: 'StopPipelineExecutionInput' },
)

export const PipelineExecutionNotStoppableExceptionSchema = t.Unknown()

export const DuplicatedStopRequestExceptionSchema = t.Unknown()

export const TagResourceOutputSchema = t.Object({})

export const TagResourceInputSchema = t.Object(
  {
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceInput' },
)

export const UntagResourceOutputSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema)

export const UntagResourceInputSchema = t.Object(
  {
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    tagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceInput' },
)

export const UpdateActionTypeInputSchema = t.Object(
  { actionType: t.Intersect([ActionTypeDeclarationSchema, t.Unknown()]) },
  { title: 'UpdateActionTypeInput' },
)

export const RequestFailedExceptionSchema = t.Unknown()

export const UpdatePipelineOutputSchema = t.Object(
  { pipeline: t.Optional(t.Intersect([PipelineDeclarationSchema, t.Unknown()])) },
  { description: 'Represents the output of an <code>UpdatePipeline</code> action.' },
)

export const UpdatePipelineInputSchema = t.Object(
  { pipeline: t.Intersect([PipelineDeclarationSchema, t.Unknown()]) },
  {
    title: 'UpdatePipelineInput',
    description: 'Represents the input of an <code>UpdatePipeline</code> action.',
  },
)

export const PropertyDescriptionSchema = t.String({ minLength: 1, maxLength: 250 })

export const ActionTypePropertySchema = t.Object(
  {
    name: t.Intersect([ActionConfigurationKeySchema, t.Unknown()]),
    optional: t.Intersect([BooleanSchema, t.Unknown()]),
    key: t.Intersect([BooleanSchema, t.Unknown()]),
    noEcho: t.Intersect([BooleanSchema, t.Unknown()]),
    queryable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([PropertyDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'Represents information about each property specified in the action configuration, such as the description and key name that display for the customer using the action type.',
  },
)

export const ActionTypePropertiesSchema = t.Array(ActionTypePropertySchema, { maxItems: 10 })

export const OutputVariablesKeySchema = t.String({ pattern: '[A-Za-z0-9@\\-_]+' })
