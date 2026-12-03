import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('Created'),
    Type.Literal('Queued'),
    Type.Literal('Dispatched'),
    Type.Literal('InProgress'),
    Type.Literal('TimedOut'),
    Type.Literal('Succeeded'),
    Type.Literal('Failed'),
  ],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const AcknowledgeJobOutputSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: 'Whether the job worker has received the specified job.' }),
      ]),
    ),
  },
  {
    ref: 'AcknowledgeJobOutput',
    description: 'Represents the output of an AcknowledgeJob action.',
  },
)

export type AcknowledgeJobOutput = Static<typeof AcknowledgeJobOutputSchema>

export const JobIdSchema = Type.String({
  ref: 'JobId',
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})

export type JobId = Static<typeof JobIdSchema>

export const NonceSchema = Type.String({ ref: 'Nonce', minLength: 1, maxLength: 50 })

export type Nonce = Static<typeof NonceSchema>

export const AcknowledgeJobInputSchema = Type.Object(
  {
    jobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The unique system-generated ID of the job for which you want to confirm receipt.',
      }),
    ]),
    nonce: Type.Intersect([
      NonceSchema,
      Type.Any({
        description:
          'A system-generated random number that CodePipeline uses to ensure that the job is being worked on by only one job worker. Get this number from the response of the <a>PollForJobs</a> request that returned this job.',
      }),
    ]),
  },
  { ref: 'AcknowledgeJobInput', description: 'Represents the input of an AcknowledgeJob action.' },
)

export type AcknowledgeJobInput = Static<typeof AcknowledgeJobInputSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InvalidNonceExceptionSchema = Type.Any({ ref: 'InvalidNonceException' })

export type InvalidNonceException = Static<typeof InvalidNonceExceptionSchema>

export const JobNotFoundExceptionSchema = Type.Any({ ref: 'JobNotFoundException' })

export type JobNotFoundException = Static<typeof JobNotFoundExceptionSchema>

export const AcknowledgeThirdPartyJobOutputSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: 'The status information for the third party job, if any.' }),
      ]),
    ),
  },
  {
    ref: 'AcknowledgeThirdPartyJobOutput',
    description: 'Represents the output of an AcknowledgeThirdPartyJob action.',
  },
)

export type AcknowledgeThirdPartyJobOutput = Static<typeof AcknowledgeThirdPartyJobOutputSchema>

export const ThirdPartyJobIdSchema = Type.String({
  ref: 'ThirdPartyJobId',
  minLength: 1,
  maxLength: 512,
})

export type ThirdPartyJobId = Static<typeof ThirdPartyJobIdSchema>

export const ClientTokenSchema = Type.String({ ref: 'ClientToken', minLength: 1, maxLength: 256 })

export type ClientToken = Static<typeof ClientTokenSchema>

export const AcknowledgeThirdPartyJobInputSchema = Type.Object(
  {
    jobId: Type.Intersect([
      ThirdPartyJobIdSchema,
      Type.Any({ description: 'The unique system-generated ID of the job.' }),
    ]),
    nonce: Type.Intersect([
      NonceSchema,
      Type.Any({
        description:
          'A system-generated random number that CodePipeline uses to ensure that the job is being worked on by only one job worker. Get this number from the response to a <a>GetThirdPartyJobDetails</a> request.',
      }),
    ]),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'The clientToken portion of the clientId and clientToken pair used to verify that the calling entity is allowed access to the job and its details.',
      }),
    ]),
  },
  {
    ref: 'AcknowledgeThirdPartyJobInput',
    description: 'Represents the input of an AcknowledgeThirdPartyJob action.',
  },
)

export type AcknowledgeThirdPartyJobInput = Static<typeof AcknowledgeThirdPartyJobInputSchema>

export const InvalidClientTokenExceptionSchema = Type.Any({ ref: 'InvalidClientTokenException' })

export type InvalidClientTokenException = Static<typeof InvalidClientTokenExceptionSchema>

export const ActionCategorySchema = Type.Union(
  [
    Type.Literal('Source'),
    Type.Literal('Build'),
    Type.Literal('Deploy'),
    Type.Literal('Test'),
    Type.Literal('Invoke'),
    Type.Literal('Approval'),
  ],
  { ref: 'ActionCategory' },
)

export type ActionCategory = Static<typeof ActionCategorySchema>

export const ActionOwnerSchema = Type.Union(
  [Type.Literal('AWS'), Type.Literal('ThirdParty'), Type.Literal('Custom')],
  { ref: 'ActionOwner' },
)

export type ActionOwner = Static<typeof ActionOwnerSchema>

export const ActionProviderSchema = Type.String({
  ref: 'ActionProvider',
  pattern: '[0-9A-Za-z_-]+',
  minLength: 1,
  maxLength: 35,
})

export type ActionProvider = Static<typeof ActionProviderSchema>

export const VersionSchema = Type.String({
  ref: 'Version',
  pattern: '[0-9A-Za-z_-]+',
  minLength: 1,
  maxLength: 9,
})

export type Version = Static<typeof VersionSchema>

export const ActionTypeIdSchema = Type.Object(
  {
    category: Type.Intersect([
      ActionCategorySchema,
      Type.Any({
        description:
          '<p>A category defines what kind of action can be taken in the stage, and constrains the provider type for the action. Valid categories are limited to one of the following values. </p> <ul> <li> <p>Source</p> </li> <li> <p>Build</p> </li> <li> <p>Test</p> </li> <li> <p>Deploy</p> </li> <li> <p>Invoke</p> </li> <li> <p>Approval</p> </li> </ul>',
      }),
    ]),
    owner: Type.Intersect([
      ActionOwnerSchema,
      Type.Any({
        description:
          'The creator of the action being called. There are three valid values for the <code>Owner</code> field in the action category section within your pipeline structure: <code>AWS</code>, <code>ThirdParty</code>, and <code>Custom</code>. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html#actions-valid-providers">Valid Action Types and Providers in CodePipeline</a>.',
      }),
    ]),
    provider: Type.Intersect([
      ActionProviderSchema,
      Type.Any({
        description:
          'The provider of the service being called by the action. Valid providers are determined by the action category. For example, an action in the Deploy category type might have a provider of CodeDeploy, which would be specified as <code>CodeDeploy</code>. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html#actions-valid-providers">Valid Action Types and Providers in CodePipeline</a>.',
      }),
    ]),
    version: Type.Intersect([
      VersionSchema,
      Type.Any({ description: 'A string that describes the action version.' }),
    ]),
  },
  { ref: 'ActionTypeId', description: 'Represents information about an action type.' },
)

export type ActionTypeId = Static<typeof ActionTypeIdSchema>

export const UrlSchema = Type.String({ ref: 'Url', minLength: 1, maxLength: 2048 })

export type Url = Static<typeof UrlSchema>

export const UrlTemplateSchema = Type.String({ ref: 'UrlTemplate', minLength: 1, maxLength: 2048 })

export type UrlTemplate = Static<typeof UrlTemplateSchema>

export const ActionTypeSettingsSchema = Type.Object(
  {
    thirdPartyConfigurationUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'The URL of a sign-up page where users can sign up for an external service and perform initial configuration of the action provided by that service.',
        }),
      ]),
    ),
    entityUrlTemplate: Type.Optional(
      Type.Intersect([
        UrlTemplateSchema,
        Type.Any({
          description:
            'The URL returned to the CodePipeline console that provides a deep link to the resources of the external system, such as the configuration page for a CodeDeploy deployment group. This link is provided as part of the action display in the pipeline.',
        }),
      ]),
    ),
    executionUrlTemplate: Type.Optional(
      Type.Intersect([
        UrlTemplateSchema,
        Type.Any({
          description:
            'The URL returned to the CodePipeline console that contains a link to the top-level landing page for the external system, such as the console page for CodeDeploy. This link is shown on the pipeline view page in the CodePipeline console and provides a link to the execution entity of the external action.',
        }),
      ]),
    ),
    revisionUrlTemplate: Type.Optional(
      Type.Intersect([
        UrlTemplateSchema,
        Type.Any({
          description:
            'The URL returned to the CodePipeline console that contains a link to the page where customers can update or change the configuration of the external action.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActionTypeSettings',
    description: 'Returns information about the settings for an action type.',
  },
)

export type ActionTypeSettings = Static<typeof ActionTypeSettingsSchema>

export const ActionConfigurationKeySchema = Type.String({
  ref: 'ActionConfigurationKey',
  minLength: 1,
  maxLength: 50,
})

export type ActionConfigurationKey = Static<typeof ActionConfigurationKeySchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const DescriptionSchema = Type.String({ ref: 'Description', minLength: 1, maxLength: 160 })

export type Description = Static<typeof DescriptionSchema>

export const ActionConfigurationPropertyTypeSchema = Type.Union(
  [Type.Literal('String'), Type.Literal('Number'), Type.Literal('Boolean')],
  { ref: 'ActionConfigurationPropertyType' },
)

export type ActionConfigurationPropertyType = Static<typeof ActionConfigurationPropertyTypeSchema>

export const ActionConfigurationPropertySchema = Type.Object(
  {
    name: Type.Intersect([
      ActionConfigurationKeySchema,
      Type.Any({ description: 'The name of the action configuration property.' }),
    ]),
    required: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Whether the configuration property is a required value.' }),
    ]),
    key: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Whether the configuration property is a key.' }),
    ]),
    secret: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          '<p>Whether the configuration property is secret. Secrets are hidden from all calls except for <code>GetJobDetails</code>, <code>GetThirdPartyJobDetails</code>, <code>PollForJobs</code>, and <code>PollForThirdPartyJobs</code>.</p> <p>When updating a pipeline, passing * * * * * without changing any other values of the action preserves the previous value of the secret.</p>',
      }),
    ]),
    queryable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Indicates that the property is used with <code>PollForJobs</code>. When creating a custom action, an action can have up to one queryable property. If it has one, that property must be both required and not secret.</p> <p>If you create a pipeline with a custom action type, and that custom action contains a queryable property, the value for that configuration property is subject to other restrictions. The value must be less than or equal to twenty (20) characters. The value can contain only alphanumeric characters, underscores, and hyphens.</p>',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'The description of the action configuration property that is displayed to users.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ActionConfigurationPropertyTypeSchema,
        Type.Any({ description: 'The type of the configuration property.' }),
      ]),
    ),
  },
  {
    ref: 'ActionConfigurationProperty',
    description: 'Represents information about an action configuration property.',
  },
)

export type ActionConfigurationProperty = Static<typeof ActionConfigurationPropertySchema>

export const ActionConfigurationPropertyListSchema = Type.Array(ActionConfigurationPropertySchema, {
  ref: 'ActionConfigurationPropertyList',
  maxItems: 10,
})

export type ActionConfigurationPropertyList = Static<typeof ActionConfigurationPropertyListSchema>

export const MinimumArtifactCountSchema = Type.Integer({
  ref: 'MinimumArtifactCount',
  minimum: 0,
  maximum: 5,
})

export type MinimumArtifactCount = Static<typeof MinimumArtifactCountSchema>

export const MaximumArtifactCountSchema = Type.Integer({
  ref: 'MaximumArtifactCount',
  minimum: 0,
  maximum: 5,
})

export type MaximumArtifactCount = Static<typeof MaximumArtifactCountSchema>

export const ArtifactDetailsSchema = Type.Object(
  {
    minimumCount: Type.Intersect([
      MinimumArtifactCountSchema,
      Type.Any({ description: 'The minimum number of artifacts allowed for the action type.' }),
    ]),
    maximumCount: Type.Intersect([
      MaximumArtifactCountSchema,
      Type.Any({ description: 'The maximum number of artifacts allowed for the action type.' }),
    ]),
  },
  { ref: 'ArtifactDetails', description: 'Returns information about the details of an artifact.' },
)

export type ArtifactDetails = Static<typeof ArtifactDetailsSchema>

export const ActionTypeSchema = Type.Object(
  {
    id: Type.Intersect([
      ActionTypeIdSchema,
      Type.Any({ description: 'Represents information about an action type.' }),
    ]),
    settings: Type.Optional(
      Type.Intersect([
        ActionTypeSettingsSchema,
        Type.Any({ description: 'The settings for the action type.' }),
      ]),
    ),
    actionConfigurationProperties: Type.Optional(
      Type.Intersect([
        ActionConfigurationPropertyListSchema,
        Type.Any({ description: 'The configuration properties for the action type.' }),
      ]),
    ),
    inputArtifactDetails: Type.Intersect([
      ArtifactDetailsSchema,
      Type.Any({
        description: 'The details of the input artifact for the action, such as its commit ID.',
      }),
    ]),
    outputArtifactDetails: Type.Intersect([
      ArtifactDetailsSchema,
      Type.Any({
        description: 'The details of the output artifact of the action, such as its commit ID.',
      }),
    ]),
  },
  { ref: 'ActionType', description: 'Returns information about the details of an action type.' },
)

export type ActionType = Static<typeof ActionTypeSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Intersect([TagKeySchema, Type.Any({ description: "The tag's key." })]),
    value: Type.Intersect([TagValueSchema, Type.Any({ description: "The tag's value." })]),
  },
  { ref: 'Tag', description: 'A tag is a key-value pair that is used to manage the resource.' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const CreateCustomActionTypeOutputSchema = Type.Object(
  {
    actionType: Type.Intersect([
      ActionTypeSchema,
      Type.Any({ description: 'Returns information about the details of an action type.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Specifies the tags applied to the custom action.' }),
      ]),
    ),
  },
  {
    ref: 'CreateCustomActionTypeOutput',
    description: 'Represents the output of a <code>CreateCustomActionType</code> operation.',
  },
)

export type CreateCustomActionTypeOutput = Static<typeof CreateCustomActionTypeOutputSchema>

export const CreateCustomActionTypeInputSchema = Type.Object(
  {
    category: Type.Intersect([
      ActionCategorySchema,
      Type.Any({
        description: 'The category of the custom action, such as a build action or a test action.',
      }),
    ]),
    provider: Type.Intersect([
      ActionProviderSchema,
      Type.Any({
        description: 'The provider of the service used in the custom action, such as CodeDeploy.',
      }),
    ]),
    version: Type.Intersect([
      VersionSchema,
      Type.Any({ description: 'The version identifier of the custom action.' }),
    ]),
    settings: Type.Optional(
      Type.Intersect([
        ActionTypeSettingsSchema,
        Type.Any({ description: 'URLs that provide users information about this custom action.' }),
      ]),
    ),
    configurationProperties: Type.Optional(
      Type.Intersect([
        ActionConfigurationPropertyListSchema,
        Type.Any({
          description:
            '<p>The configuration properties for the custom action.</p> <note> <p>You can refer to a name in the configuration properties of the custom action within the URL templates by following the format of {Config:name}, as long as the configuration property is both required and not secret. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/how-to-create-custom-action.html">Create a Custom Action for a Pipeline</a>.</p> </note>',
        }),
      ]),
    ),
    inputArtifactDetails: Type.Intersect([
      ArtifactDetailsSchema,
      Type.Any({
        description: 'The details of the input artifact for the action, such as its commit ID.',
      }),
    ]),
    outputArtifactDetails: Type.Intersect([
      ArtifactDetailsSchema,
      Type.Any({
        description: 'The details of the output artifact of the action, such as its commit ID.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the custom action.' })]),
    ),
  },
  {
    ref: 'CreateCustomActionTypeInput',
    description: 'Represents the input of a CreateCustomActionType operation.',
  },
)

export type CreateCustomActionTypeInput = Static<typeof CreateCustomActionTypeInputSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const InvalidTagsExceptionSchema = Type.Any({ ref: 'InvalidTagsException' })

export type InvalidTagsException = Static<typeof InvalidTagsExceptionSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const PipelineNameSchema = Type.String({
  ref: 'PipelineName',
  pattern: '[A-Za-z0-9.@\\-_]+',
  minLength: 1,
  maxLength: 100,
})

export type PipelineName = Static<typeof PipelineNameSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: 'arn:aws(-[\\w]+)*:iam::[0-9]{12}:role/.*',
  maxLength: 1024,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const ArtifactStoreTypeSchema = Type.Literal('S3', { ref: 'ArtifactStoreType' })

export type ArtifactStoreType = Static<typeof ArtifactStoreTypeSchema>

export const ArtifactStoreLocationSchema = Type.String({
  ref: 'ArtifactStoreLocation',
  pattern: '[a-zA-Z0-9\\-\\.]+',
  minLength: 3,
  maxLength: 63,
})

export type ArtifactStoreLocation = Static<typeof ArtifactStoreLocationSchema>

export const EncryptionKeyIdSchema = Type.String({
  ref: 'EncryptionKeyId',
  minLength: 1,
  maxLength: 400,
})

export type EncryptionKeyId = Static<typeof EncryptionKeyIdSchema>

export const EncryptionKeyTypeSchema = Type.Literal('KMS', { ref: 'EncryptionKeyType' })

export type EncryptionKeyType = Static<typeof EncryptionKeyTypeSchema>

export const EncryptionKeySchema = Type.Object(
  {
    id: Type.Intersect([
      EncryptionKeyIdSchema,
      Type.Any({
        description:
          '<p>The ID used to identify the key. For an Amazon Web Services KMS key, you can use the key ID, the key ARN, or the alias ARN.</p> <note> <p>Aliases are recognized only in the account that created the KMS key. For cross-account actions, you can only use the key ID or key ARN to identify the key. Cross-account actions involve using the role from the other account (AccountB), so specifying the key ID will use the key from the other account (AccountB).</p> </note>',
      }),
    ]),
    type: Type.Intersect([
      EncryptionKeyTypeSchema,
      Type.Any({
        description:
          "The type of encryption key, such as an Amazon Web Services KMS key. When creating or updating a pipeline, the value must be set to 'KMS'.",
      }),
    ]),
  },
  {
    ref: 'EncryptionKey',
    description:
      'Represents information about the key used to encrypt data in the artifact store, such as an Amazon Web Services Key Management Service (Key Management Service) key.',
  },
)

export type EncryptionKey = Static<typeof EncryptionKeySchema>

export const ArtifactStoreSchema = Type.Object(
  {
    type: Type.Intersect([
      ArtifactStoreTypeSchema,
      Type.Any({ description: 'The type of the artifact store, such as S3.' }),
    ]),
    location: Type.Intersect([
      ArtifactStoreLocationSchema,
      Type.Any({
        description:
          'The S3 bucket used for storing the artifacts for a pipeline. You can specify the name of an S3 bucket but not a folder in the bucket. A folder to contain the pipeline artifacts is created for you based on the name of the pipeline. You can use any S3 bucket in the same Amazon Web Services Region as the pipeline to store your pipeline artifacts.',
      }),
    ]),
    encryptionKey: Type.Optional(
      Type.Intersect([
        EncryptionKeySchema,
        Type.Any({
          description:
            'The encryption key used to encrypt the data in the artifact store, such as an Amazon Web Services Key Management Service key. If this is undefined, the default key for Amazon S3 is used.',
        }),
      ]),
    ),
  },
  {
    ref: 'ArtifactStore',
    description:
      '<p>The S3 bucket where artifacts for the pipeline are stored.</p> <note> <p>You must include either <code>artifactStore</code> or <code>artifactStores</code> in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use <code>artifactStores</code>.</p> </note>',
  },
)

export type ArtifactStore = Static<typeof ArtifactStoreSchema>

export const ArtifactStoreMapSchema = Type.Record(Type.String(), ArtifactStoreSchema, {
  ref: 'ArtifactStoreMap',
})

export type ArtifactStoreMap = Static<typeof ArtifactStoreMapSchema>

export const StageNameSchema = Type.String({
  ref: 'StageName',
  pattern: '[A-Za-z0-9.@\\-_]+',
  minLength: 1,
  maxLength: 100,
})

export type StageName = Static<typeof StageNameSchema>

export const BlockerNameSchema = Type.String({ ref: 'BlockerName', minLength: 1, maxLength: 100 })

export type BlockerName = Static<typeof BlockerNameSchema>

export const BlockerTypeSchema = Type.Literal('Schedule', { ref: 'BlockerType' })

export type BlockerType = Static<typeof BlockerTypeSchema>

export const BlockerDeclarationSchema = Type.Object(
  {
    name: Type.Intersect([
      BlockerNameSchema,
      Type.Any({ description: 'Reserved for future use.' }),
    ]),
    type: Type.Intersect([
      BlockerTypeSchema,
      Type.Any({ description: 'Reserved for future use.' }),
    ]),
  },
  { ref: 'BlockerDeclaration', description: 'Reserved for future use.' },
)

export type BlockerDeclaration = Static<typeof BlockerDeclarationSchema>

export const StageBlockerDeclarationListSchema = Type.Array(BlockerDeclarationSchema, {
  ref: 'StageBlockerDeclarationList',
})

export type StageBlockerDeclarationList = Static<typeof StageBlockerDeclarationListSchema>

export const ActionNameSchema = Type.String({
  ref: 'ActionName',
  pattern: '[A-Za-z0-9.@\\-_]+',
  minLength: 1,
  maxLength: 100,
})

export type ActionName = Static<typeof ActionNameSchema>

export const ActionRunOrderSchema = Type.Integer({
  ref: 'ActionRunOrder',
  minimum: 1,
  maximum: 999,
})

export type ActionRunOrder = Static<typeof ActionRunOrderSchema>

export const ActionConfigurationValueSchema = Type.String({
  ref: 'ActionConfigurationValue',
  minLength: 1,
  maxLength: 1000,
})

export type ActionConfigurationValue = Static<typeof ActionConfigurationValueSchema>

export const ActionConfigurationMapSchema = Type.Record(
  Type.String(),
  ActionConfigurationValueSchema,
  { ref: 'ActionConfigurationMap' },
)

export type ActionConfigurationMap = Static<typeof ActionConfigurationMapSchema>

export const ArtifactNameSchema = Type.String({
  ref: 'ArtifactName',
  pattern: '[a-zA-Z0-9_\\-]+',
  minLength: 1,
  maxLength: 100,
})

export type ArtifactName = Static<typeof ArtifactNameSchema>

export const OutputArtifactSchema = Type.Object(
  {
    name: Type.Intersect([
      ArtifactNameSchema,
      Type.Any({
        description:
          '<p>The name of the output of an artifact, such as "My App".</p> <p>The input artifact of an action must exactly match the output artifact declared in a preceding action, but the input artifact does not have to be the next action in strict sequence from the action that provided the output artifact. Actions in parallel can declare different output artifacts, which are in turn consumed by different following actions.</p> <p>Output artifact names must be unique within a pipeline.</p>',
      }),
    ]),
  },
  { ref: 'OutputArtifact', description: 'Represents information about the output of an action.' },
)

export type OutputArtifact = Static<typeof OutputArtifactSchema>

export const OutputArtifactListSchema = Type.Array(OutputArtifactSchema, {
  ref: 'OutputArtifactList',
})

export type OutputArtifactList = Static<typeof OutputArtifactListSchema>

export const InputArtifactSchema = Type.Object(
  {
    name: Type.Intersect([
      ArtifactNameSchema,
      Type.Any({
        description:
          '<p>The name of the artifact to be worked on (for example, "My App").</p> <p>Artifacts are the files that are worked on by actions in the pipeline. See the action configuration for each action for details about artifact parameters. For example, the S3 source action input artifact is a file name (or file path), and the files are generally provided as a ZIP file. Example artifact name: SampleApp_Windows.zip</p> <p>The input artifact of an action must exactly match the output artifact declared in a preceding action, but the input artifact does not have to be the next action in strict sequence from the action that provided the output artifact. Actions in parallel can declare different output artifacts, which are in turn consumed by different following actions.</p>',
      }),
    ]),
  },
  {
    ref: 'InputArtifact',
    description:
      'Represents information about an artifact to be worked on, such as a test or build artifact.',
  },
)

export type InputArtifact = Static<typeof InputArtifactSchema>

export const InputArtifactListSchema = Type.Array(InputArtifactSchema, { ref: 'InputArtifactList' })

export type InputArtifactList = Static<typeof InputArtifactListSchema>

export const AWSRegionNameSchema = Type.String({
  ref: 'AWSRegionName',
  minLength: 4,
  maxLength: 30,
})

export type AWSRegionName = Static<typeof AWSRegionNameSchema>

export const ActionNamespaceSchema = Type.String({
  ref: 'ActionNamespace',
  pattern: '[A-Za-z0-9@\\-_]+',
  minLength: 1,
  maxLength: 100,
})

export type ActionNamespace = Static<typeof ActionNamespaceSchema>

export const ActionDeclarationSchema = Type.Object(
  {
    name: Type.Intersect([
      ActionNameSchema,
      Type.Any({ description: "The action declaration's name." }),
    ]),
    actionTypeId: Type.Intersect([
      ActionTypeIdSchema,
      Type.Any({ description: 'Specifies the action type and the provider of the action.' }),
    ]),
    runOrder: Type.Optional(
      Type.Intersect([
        ActionRunOrderSchema,
        Type.Any({ description: 'The order in which actions are run.' }),
      ]),
    ),
    configuration: Type.Optional(
      Type.Intersect([
        ActionConfigurationMapSchema,
        Type.Any({
          description:
            '<p>The action\'s configuration. These are key-value pairs that specify input values for an action. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html#action-requirements">Action Structure Requirements in CodePipeline</a>. For the list of configuration properties for the CloudFormation action type in CodePipeline, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/continuous-delivery-codepipeline-action-reference.html">Configuration Properties Reference</a> in the <i>CloudFormation User Guide</i>. For template snippets with examples, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/continuous-delivery-codepipeline-parameter-override-functions.html">Using Parameter Override Functions with CodePipeline Pipelines</a> in the <i>CloudFormation User Guide</i>.</p> <p>The values can be represented in either JSON or YAML format. For example, the JSON configuration item format is as follows: </p> <p> <i>JSON:</i> </p> <p> <code>"Configuration" : { Key : Value },</code> </p>',
        }),
      ]),
    ),
    outputArtifacts: Type.Optional(
      Type.Intersect([
        OutputArtifactListSchema,
        Type.Any({
          description:
            'The name or ID of the result of the action declaration, such as a test or build artifact.',
        }),
      ]),
    ),
    inputArtifacts: Type.Optional(
      Type.Intersect([
        InputArtifactListSchema,
        Type.Any({
          description:
            'The name or ID of the artifact consumed by the action, such as a test or build artifact.',
        }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN of the IAM service role that performs the declared action. This is assumed through the roleArn for the pipeline.',
        }),
      ]),
    ),
    region: Type.Optional(
      Type.Intersect([
        AWSRegionNameSchema,
        Type.Any({
          description: "The action declaration's Amazon Web Services Region, such as us-east-1.",
        }),
      ]),
    ),
    namespace: Type.Optional(
      Type.Intersect([
        ActionNamespaceSchema,
        Type.Any({
          description:
            'The variable namespace associated with the action. All variables produced as output by this action fall under this namespace.',
        }),
      ]),
    ),
  },
  { ref: 'ActionDeclaration', description: 'Represents information about an action declaration.' },
)

export type ActionDeclaration = Static<typeof ActionDeclarationSchema>

export const StageActionDeclarationListSchema = Type.Array(ActionDeclarationSchema, {
  ref: 'StageActionDeclarationList',
})

export type StageActionDeclarationList = Static<typeof StageActionDeclarationListSchema>

export const StageDeclarationSchema = Type.Object(
  {
    name: Type.Intersect([StageNameSchema, Type.Any({ description: 'The name of the stage.' })]),
    blockers: Type.Optional(
      Type.Intersect([
        StageBlockerDeclarationListSchema,
        Type.Any({ description: 'Reserved for future use.' }),
      ]),
    ),
    actions: Type.Intersect([
      StageActionDeclarationListSchema,
      Type.Any({ description: 'The actions included in a stage.' }),
    ]),
  },
  {
    ref: 'StageDeclaration',
    description: 'Represents information about a stage and its definition.',
  },
)

export type StageDeclaration = Static<typeof StageDeclarationSchema>

export const PipelineStageDeclarationListSchema = Type.Array(StageDeclarationSchema, {
  ref: 'PipelineStageDeclarationList',
})

export type PipelineStageDeclarationList = Static<typeof PipelineStageDeclarationListSchema>

export const PipelineVersionSchema = Type.Integer({ ref: 'PipelineVersion', minimum: 1 })

export type PipelineVersion = Static<typeof PipelineVersionSchema>

export const PipelineDeclarationSchema = Type.Object(
  {
    name: Type.Intersect([
      PipelineNameSchema,
      Type.Any({ description: 'The name of the pipeline.' }),
    ]),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for CodePipeline to use to either perform actions with no <code>actionRoleArn</code>, or to use to assume roles for actions with an <code>actionRoleArn</code>.',
      }),
    ]),
    artifactStore: Type.Optional(
      Type.Intersect([
        ArtifactStoreSchema,
        Type.Any({
          description:
            '<p>Represents information about the S3 bucket where artifacts are stored for the pipeline.</p> <note> <p>You must include either <code>artifactStore</code> or <code>artifactStores</code> in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use <code>artifactStores</code>.</p> </note>',
        }),
      ]),
    ),
    artifactStores: Type.Optional(
      Type.Intersect([
        ArtifactStoreMapSchema,
        Type.Any({
          description:
            '<p>A mapping of <code>artifactStore</code> objects and their corresponding Amazon Web Services Regions. There must be an artifact store for the pipeline Region and for each cross-region action in the pipeline.</p> <note> <p>You must include either <code>artifactStore</code> or <code>artifactStores</code> in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use <code>artifactStores</code>.</p> </note>',
        }),
      ]),
    ),
    stages: Type.Intersect([
      PipelineStageDeclarationListSchema,
      Type.Any({ description: 'The stage in which to perform the action.' }),
    ]),
    version: Type.Optional(
      Type.Intersect([
        PipelineVersionSchema,
        Type.Any({
          description:
            'The version number of the pipeline. A new pipeline always has a version number of 1. This number is incremented when a pipeline is updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'PipelineDeclaration',
    description: 'Represents the structure of actions and stages to be performed in the pipeline.',
  },
)

export type PipelineDeclaration = Static<typeof PipelineDeclarationSchema>

export const CreatePipelineOutputSchema = Type.Object(
  {
    pipeline: Type.Optional(
      Type.Intersect([
        PipelineDeclarationSchema,
        Type.Any({
          description:
            'Represents the structure of actions and stages to be performed in the pipeline. ',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Specifies the tags applied to the pipeline.' }),
      ]),
    ),
  },
  {
    ref: 'CreatePipelineOutput',
    description: 'Represents the output of a <code>CreatePipeline</code> action.',
  },
)

export type CreatePipelineOutput = Static<typeof CreatePipelineOutputSchema>

export const CreatePipelineInputSchema = Type.Object(
  {
    pipeline: Type.Intersect([
      PipelineDeclarationSchema,
      Type.Any({
        description:
          'Represents the structure of actions and stages to be performed in the pipeline. ',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the pipeline.' })]),
    ),
  },
  {
    ref: 'CreatePipelineInput',
    description: 'Represents the input of a <code>CreatePipeline</code> action.',
  },
)

export type CreatePipelineInput = Static<typeof CreatePipelineInputSchema>

export const PipelineNameInUseExceptionSchema = Type.Any({ ref: 'PipelineNameInUseException' })

export type PipelineNameInUseException = Static<typeof PipelineNameInUseExceptionSchema>

export const InvalidStageDeclarationExceptionSchema = Type.Any({
  ref: 'InvalidStageDeclarationException',
})

export type InvalidStageDeclarationException = Static<typeof InvalidStageDeclarationExceptionSchema>

export const InvalidActionDeclarationExceptionSchema = Type.Any({
  ref: 'InvalidActionDeclarationException',
})

export type InvalidActionDeclarationException = Static<
  typeof InvalidActionDeclarationExceptionSchema
>

export const InvalidBlockerDeclarationExceptionSchema = Type.Any({
  ref: 'InvalidBlockerDeclarationException',
})

export type InvalidBlockerDeclarationException = Static<
  typeof InvalidBlockerDeclarationExceptionSchema
>

export const InvalidStructureExceptionSchema = Type.Any({ ref: 'InvalidStructureException' })

export type InvalidStructureException = Static<typeof InvalidStructureExceptionSchema>

export const DeleteCustomActionTypeInputSchema = Type.Object(
  {
    category: Type.Intersect([
      ActionCategorySchema,
      Type.Any({
        description:
          'The category of the custom action that you want to delete, such as source or deploy.',
      }),
    ]),
    provider: Type.Intersect([
      ActionProviderSchema,
      Type.Any({
        description: 'The provider of the service used in the custom action, such as CodeDeploy.',
      }),
    ]),
    version: Type.Intersect([
      VersionSchema,
      Type.Any({ description: 'The version of the custom action to delete.' }),
    ]),
  },
  {
    ref: 'DeleteCustomActionTypeInput',
    description:
      'Represents the input of a <code>DeleteCustomActionType</code> operation. The custom action will be marked as deleted.',
  },
)

export type DeleteCustomActionTypeInput = Static<typeof DeleteCustomActionTypeInputSchema>

export const DeletePipelineInputSchema = Type.Object(
  {
    name: Type.Intersect([
      PipelineNameSchema,
      Type.Any({ description: 'The name of the pipeline to be deleted.' }),
    ]),
  },
  {
    ref: 'DeletePipelineInput',
    description: 'Represents the input of a <code>DeletePipeline</code> action.',
  },
)

export type DeletePipelineInput = Static<typeof DeletePipelineInputSchema>

export const DeleteWebhookOutputSchema = Type.Object({}, { ref: 'DeleteWebhookOutput' })

export type DeleteWebhookOutput = Static<typeof DeleteWebhookOutputSchema>

export const WebhookNameSchema = Type.String({
  ref: 'WebhookName',
  pattern: '[A-Za-z0-9.@\\-_]+',
  minLength: 1,
  maxLength: 100,
})

export type WebhookName = Static<typeof WebhookNameSchema>

export const DeleteWebhookInputSchema = Type.Object(
  {
    name: Type.Intersect([
      WebhookNameSchema,
      Type.Any({ description: 'The name of the webhook you want to delete.' }),
    ]),
  },
  { ref: 'DeleteWebhookInput' },
)

export type DeleteWebhookInput = Static<typeof DeleteWebhookInputSchema>

export const DeregisterWebhookWithThirdPartyOutputSchema = Type.Object(
  {},
  { ref: 'DeregisterWebhookWithThirdPartyOutput' },
)

export type DeregisterWebhookWithThirdPartyOutput = Static<
  typeof DeregisterWebhookWithThirdPartyOutputSchema
>

export const DeregisterWebhookWithThirdPartyInputSchema = Type.Object(
  {
    webhookName: Type.Optional(
      Type.Intersect([
        WebhookNameSchema,
        Type.Any({ description: 'The name of the webhook you want to deregister.' }),
      ]),
    ),
  },
  { ref: 'DeregisterWebhookWithThirdPartyInput' },
)

export type DeregisterWebhookWithThirdPartyInput = Static<
  typeof DeregisterWebhookWithThirdPartyInputSchema
>

export const WebhookNotFoundExceptionSchema = Type.Any({ ref: 'WebhookNotFoundException' })

export type WebhookNotFoundException = Static<typeof WebhookNotFoundExceptionSchema>

export const StageTransitionTypeSchema = Type.Union(
  [Type.Literal('Inbound'), Type.Literal('Outbound')],
  { ref: 'StageTransitionType' },
)

export type StageTransitionType = Static<typeof StageTransitionTypeSchema>

export const DisabledReasonSchema = Type.String({
  ref: 'DisabledReason',
  pattern: '[a-zA-Z0-9!@ \\(\\)\\.\\*\\?\\-]+',
  minLength: 1,
  maxLength: 300,
})

export type DisabledReason = Static<typeof DisabledReasonSchema>

export const DisableStageTransitionInputSchema = Type.Object(
  {
    pipelineName: Type.Intersect([
      PipelineNameSchema,
      Type.Any({
        description:
          'The name of the pipeline in which you want to disable the flow of artifacts from one stage to another.',
      }),
    ]),
    stageName: Type.Intersect([
      StageNameSchema,
      Type.Any({
        description:
          'The name of the stage where you want to disable the inbound or outbound transition of artifacts.',
      }),
    ]),
    transitionType: Type.Intersect([
      StageTransitionTypeSchema,
      Type.Any({
        description:
          'Specifies whether artifacts are prevented from transitioning into the stage and being processed by the actions in that stage (inbound), or prevented from transitioning from the stage after they have been processed by the actions in that stage (outbound).',
      }),
    ]),
    reason: Type.Intersect([
      DisabledReasonSchema,
      Type.Any({
        description:
          'The reason given to the user that a stage is disabled, such as waiting for manual approval or manual tests. This message is displayed in the pipeline console UI.',
      }),
    ]),
  },
  {
    ref: 'DisableStageTransitionInput',
    description: 'Represents the input of a <code>DisableStageTransition</code> action.',
  },
)

export type DisableStageTransitionInput = Static<typeof DisableStageTransitionInputSchema>

export const PipelineNotFoundExceptionSchema = Type.Any({ ref: 'PipelineNotFoundException' })

export type PipelineNotFoundException = Static<typeof PipelineNotFoundExceptionSchema>

export const StageNotFoundExceptionSchema = Type.Any({ ref: 'StageNotFoundException' })

export type StageNotFoundException = Static<typeof StageNotFoundExceptionSchema>

export const EnableStageTransitionInputSchema = Type.Object(
  {
    pipelineName: Type.Intersect([
      PipelineNameSchema,
      Type.Any({
        description:
          'The name of the pipeline in which you want to enable the flow of artifacts from one stage to another.',
      }),
    ]),
    stageName: Type.Intersect([
      StageNameSchema,
      Type.Any({
        description:
          'The name of the stage where you want to enable the transition of artifacts, either into the stage (inbound) or from that stage to the next stage (outbound).',
      }),
    ]),
    transitionType: Type.Intersect([
      StageTransitionTypeSchema,
      Type.Any({
        description:
          'Specifies whether artifacts are allowed to enter the stage and be processed by the actions in that stage (inbound) or whether already processed artifacts are allowed to transition to the next stage (outbound).',
      }),
    ]),
  },
  {
    ref: 'EnableStageTransitionInput',
    description: 'Represents the input of an <code>EnableStageTransition</code> action.',
  },
)

export type EnableStageTransitionInput = Static<typeof EnableStageTransitionInputSchema>

export const ActionTypeDescriptionSchema = Type.String({
  ref: 'ActionTypeDescription',
  minLength: 1,
  maxLength: 1024,
})

export type ActionTypeDescription = Static<typeof ActionTypeDescriptionSchema>

export const LambdaFunctionArnSchema = Type.String({
  ref: 'LambdaFunctionArn',
  pattern: 'arn:aws(-[\\w]+)*:lambda:.+:[0-9]{12}:function:.+',
  minLength: 1,
  maxLength: 140,
})

export type LambdaFunctionArn = Static<typeof LambdaFunctionArnSchema>

export const LambdaExecutorConfigurationSchema = Type.Object(
  {
    lambdaFunctionArn: Type.Intersect([
      LambdaFunctionArnSchema,
      Type.Any({ description: 'The ARN of the Lambda function used by the action engine.' }),
    ]),
  },
  {
    ref: 'LambdaExecutorConfiguration',
    description:
      'Details about the configuration for the <code>Lambda</code> action engine, or executor.',
  },
)

export type LambdaExecutorConfiguration = Static<typeof LambdaExecutorConfigurationSchema>

export const AccountIdSchema = Type.String({ ref: 'AccountId', pattern: '[0-9]{12}' })

export type AccountId = Static<typeof AccountIdSchema>

export const PollingAccountListSchema = Type.Array(AccountIdSchema, {
  ref: 'PollingAccountList',
  minItems: 1,
  maxItems: 1000,
})

export type PollingAccountList = Static<typeof PollingAccountListSchema>

export const ServicePrincipalSchema = Type.String({
  ref: 'ServicePrincipal',
  minLength: 1,
  maxLength: 128,
})

export type ServicePrincipal = Static<typeof ServicePrincipalSchema>

export const PollingServicePrincipalListSchema = Type.Array(ServicePrincipalSchema, {
  ref: 'PollingServicePrincipalList',
  minItems: 1,
  maxItems: 10,
})

export type PollingServicePrincipalList = Static<typeof PollingServicePrincipalListSchema>

export const JobWorkerExecutorConfigurationSchema = Type.Object(
  {
    pollingAccounts: Type.Optional(
      Type.Intersect([
        PollingAccountListSchema,
        Type.Any({
          description:
            'The accounts in which the job worker is configured and might poll for jobs as part of the action execution.',
        }),
      ]),
    ),
    pollingServicePrincipals: Type.Optional(
      Type.Intersect([
        PollingServicePrincipalListSchema,
        Type.Any({
          description:
            'The service Principals in which the job worker is configured and might poll for jobs as part of the action execution.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobWorkerExecutorConfiguration',
    description:
      'Details about the polling configuration for the <code>JobWorker</code> action engine, or executor.',
  },
)

export type JobWorkerExecutorConfiguration = Static<typeof JobWorkerExecutorConfigurationSchema>

export const ExecutorConfigurationSchema = Type.Object(
  {
    lambdaExecutorConfiguration: Type.Optional(
      Type.Intersect([
        LambdaExecutorConfigurationSchema,
        Type.Any({
          description: 'Details about the <code>Lambda</code> executor of the action type.',
        }),
      ]),
    ),
    jobWorkerExecutorConfiguration: Type.Optional(
      Type.Intersect([
        JobWorkerExecutorConfigurationSchema,
        Type.Any({
          description: 'Details about the <code>JobWorker</code> executor of the action type.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExecutorConfiguration',
    description:
      'The action engine, or executor, related to the supported integration model used to create and update the action type. The available executor types are <code>Lambda</code> and <code>JobWorker</code>.',
  },
)

export type ExecutorConfiguration = Static<typeof ExecutorConfigurationSchema>

export const ExecutorTypeSchema = Type.Union([Type.Literal('JobWorker'), Type.Literal('Lambda')], {
  ref: 'ExecutorType',
})

export type ExecutorType = Static<typeof ExecutorTypeSchema>

export const PolicyStatementsTemplateSchema = Type.String({
  ref: 'PolicyStatementsTemplate',
  minLength: 1,
  maxLength: 2048,
})

export type PolicyStatementsTemplate = Static<typeof PolicyStatementsTemplateSchema>

export const JobTimeoutSchema = Type.Integer({ ref: 'JobTimeout', minimum: 60, maximum: 43200 })

export type JobTimeout = Static<typeof JobTimeoutSchema>

export const ActionTypeExecutorSchema = Type.Object(
  {
    configuration: Type.Intersect([
      ExecutorConfigurationSchema,
      Type.Any({
        description:
          'The action configuration properties for the action type. These properties are specified in the action definition when the action type is created.',
      }),
    ]),
    type: Type.Intersect([
      ExecutorTypeSchema,
      Type.Any({
        description:
          'The integration model used to create and update the action type, <code>Lambda</code> or <code>JobWorker</code>. ',
      }),
    ]),
    policyStatementsTemplate: Type.Optional(
      Type.Intersect([
        PolicyStatementsTemplateSchema,
        Type.Any({
          description:
            '<p>The policy statement that specifies the permissions in the CodePipeline customer account that are needed to successfully run an action.</p> <p>To grant permission to another account, specify the account ID as the Principal, a domain-style identifier defined by the service, for example <code>codepipeline.amazonaws.com</code>.</p> <note> <p>The size of the passed JSON policy document cannot exceed 2048 characters.</p> </note>',
        }),
      ]),
    ),
    jobTimeout: Type.Optional(
      Type.Intersect([
        JobTimeoutSchema,
        Type.Any({
          description:
            'The timeout in seconds for the job. An action execution can have multiple jobs. This is the timeout for a single job, not the entire action execution.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActionTypeExecutor',
    description:
      'The action engine, or executor, for an action type created for a provider, where the action is to be used by customers of the provider. The action engine is associated with the model used to create and update the action, such as the Lambda integration model.',
  },
)

export type ActionTypeExecutor = Static<typeof ActionTypeExecutorSchema>

export const ActionTypeOwnerSchema = Type.String({
  ref: 'ActionTypeOwner',
  pattern: 'AWS|ThirdParty',
})

export type ActionTypeOwner = Static<typeof ActionTypeOwnerSchema>

export const ActionTypeIdentifierSchema = Type.Object(
  {
    category: Type.Intersect([
      ActionCategorySchema,
      Type.Any({
        description:
          '<p>Defines what kind of action can be taken in the stage, one of the following:</p> <ul> <li> <p> <code>Source</code> </p> </li> <li> <p> <code>Build</code> </p> </li> <li> <p> <code>Test</code> </p> </li> <li> <p> <code>Deploy</code> </p> </li> <li> <p> <code>Approval</code> </p> </li> <li> <p> <code>Invoke</code> </p> </li> </ul>',
      }),
    ]),
    owner: Type.Intersect([
      ActionTypeOwnerSchema,
      Type.Any({
        description:
          'The creator of the action type being called: <code>AWS</code> or <code>ThirdParty</code>.',
      }),
    ]),
    provider: Type.Intersect([
      ActionProviderSchema,
      Type.Any({
        description:
          'The provider of the action type being called. The provider name is supplied when the action type is created.',
      }),
    ]),
    version: Type.Intersect([
      VersionSchema,
      Type.Any({ description: 'A string that describes the action type version.' }),
    ]),
  },
  {
    ref: 'ActionTypeIdentifier',
    description: 'Specifies the category, owner, provider, and version of the action type.',
  },
)

export type ActionTypeIdentifier = Static<typeof ActionTypeIdentifierSchema>

export const MinimumActionTypeArtifactCountSchema = Type.Integer({
  ref: 'MinimumActionTypeArtifactCount',
  minimum: 0,
  maximum: 10,
})

export type MinimumActionTypeArtifactCount = Static<typeof MinimumActionTypeArtifactCountSchema>

export const MaximumActionTypeArtifactCountSchema = Type.Integer({
  ref: 'MaximumActionTypeArtifactCount',
  minimum: 0,
  maximum: 10,
})

export type MaximumActionTypeArtifactCount = Static<typeof MaximumActionTypeArtifactCountSchema>

export const ActionTypeArtifactDetailsSchema = Type.Object(
  {
    minimumCount: Type.Intersect([
      MinimumActionTypeArtifactCountSchema,
      Type.Any({
        description:
          'The minimum number of artifacts that can be used with the action type. For example, you should specify a minimum and maximum of zero input artifacts for an action type with a category of <code>source</code>.',
      }),
    ]),
    maximumCount: Type.Intersect([
      MaximumActionTypeArtifactCountSchema,
      Type.Any({
        description:
          'The maximum number of artifacts that can be used with the actiontype. For example, you should specify a minimum and maximum of zero input artifacts for an action type with a category of <code>source</code>.',
      }),
    ]),
  },
  {
    ref: 'ActionTypeArtifactDetails',
    description:
      'Information about parameters for artifacts associated with the action type, such as the minimum and maximum artifacts allowed.',
  },
)

export type ActionTypeArtifactDetails = Static<typeof ActionTypeArtifactDetailsSchema>

export const AllowedAccountSchema = Type.String({ ref: 'AllowedAccount', pattern: '[0-9]{12}|\\*' })

export type AllowedAccount = Static<typeof AllowedAccountSchema>

export const AllowedAccountsSchema = Type.Array(AllowedAccountSchema, {
  ref: 'AllowedAccounts',
  minItems: 1,
  maxItems: 1000,
})

export type AllowedAccounts = Static<typeof AllowedAccountsSchema>

export const ActionTypePermissionsSchema = Type.Object(
  {
    allowedAccounts: Type.Intersect([
      AllowedAccountsSchema,
      Type.Any({
        description:
          'A list of Amazon Web Services account IDs with access to use the action type in their pipelines.',
      }),
    ]),
  },
  {
    ref: 'ActionTypePermissions',
    description: 'Details identifying the users with permissions to use the action type.',
  },
)

export type ActionTypePermissions = Static<typeof ActionTypePermissionsSchema>

export const ActionTypeUrlsSchema = Type.Object(
  {
    configurationUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'The URL returned to the CodePipeline console that contains a link to the page where customers can configure the external action.',
        }),
      ]),
    ),
    entityUrlTemplate: Type.Optional(
      Type.Intersect([
        UrlTemplateSchema,
        Type.Any({
          description:
            'The URL returned to the CodePipeline console that provides a deep link to the resources of the external system, such as a status page. This link is provided as part of the action display in the pipeline.',
        }),
      ]),
    ),
    executionUrlTemplate: Type.Optional(
      Type.Intersect([
        UrlTemplateSchema,
        Type.Any({
          description:
            'The link to an execution page for the action type in progress. For example, for a CodeDeploy action, this link is shown on the pipeline view page in the CodePipeline console, and it links to a CodeDeploy status page.',
        }),
      ]),
    ),
    revisionUrlTemplate: Type.Optional(
      Type.Intersect([
        UrlTemplateSchema,
        Type.Any({
          description:
            'The URL returned to the CodePipeline console that contains a link to the page where customers can update or change the configuration of the external action.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActionTypeUrls',
    description:
      'Returns information about URLs for web pages that display to customers as links on the pipeline view, such as an external configuration page for the action type.',
  },
)

export type ActionTypeUrls = Static<typeof ActionTypeUrlsSchema>

export const ActionTypeDeclarationSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        ActionTypeDescriptionSchema,
        Type.Any({ description: 'The description for the action type to be updated.' }),
      ]),
    ),
    executor: Type.Intersect([
      ActionTypeExecutorSchema,
      Type.Any({
        description:
          'Information about the executor for an action type that was created with any supported integration model.',
      }),
    ]),
    id: Type.Intersect([
      ActionTypeIdentifierSchema,
      Type.Any({
        description:
          'The action category, owner, provider, and version of the action type to be updated.',
      }),
    ]),
    inputArtifactDetails: Type.Intersect([
      ActionTypeArtifactDetailsSchema,
      Type.Any({
        description:
          'Details for the artifacts, such as application files, to be worked on by the action. For example, the minimum and maximum number of input artifacts allowed.',
      }),
    ]),
    outputArtifactDetails: Type.Intersect([
      ActionTypeArtifactDetailsSchema,
      Type.Any({
        description:
          'Details for the output artifacts, such as a built application, that are the result of the action. For example, the minimum and maximum number of output artifacts allowed.',
      }),
    ]),
    permissions: Type.Optional(
      Type.Intersect([
        ActionTypePermissionsSchema,
        Type.Any({
          description: 'Details identifying the accounts with permissions to use the action type.',
        }),
      ]),
    ),
    properties: Type.Optional(
      Type.Any({ description: 'The properties of the action type to be updated.' }),
    ),
    urls: Type.Optional(
      Type.Intersect([
        ActionTypeUrlsSchema,
        Type.Any({ description: 'The links associated with the action type to be updated.' }),
      ]),
    ),
  },
  {
    ref: 'ActionTypeDeclaration',
    description:
      'The parameters for the action type definition that are provided when the action type is created or updated.',
  },
)

export type ActionTypeDeclaration = Static<typeof ActionTypeDeclarationSchema>

export const GetActionTypeOutputSchema = Type.Object(
  {
    actionType: Type.Optional(
      Type.Intersect([
        ActionTypeDeclarationSchema,
        Type.Any({
          description:
            'The action type information for the requested action type, such as the action type ID.',
        }),
      ]),
    ),
  },
  { ref: 'GetActionTypeOutput' },
)

export type GetActionTypeOutput = Static<typeof GetActionTypeOutputSchema>

export const GetActionTypeInputSchema = Type.Object(
  {
    category: Type.Intersect([
      ActionCategorySchema,
      Type.Any({
        description:
          '<p>Defines what kind of action can be taken in the stage. The following are the valid values:</p> <ul> <li> <p> <code>Source</code> </p> </li> <li> <p> <code>Build</code> </p> </li> <li> <p> <code>Test</code> </p> </li> <li> <p> <code>Deploy</code> </p> </li> <li> <p> <code>Approval</code> </p> </li> <li> <p> <code>Invoke</code> </p> </li> </ul>',
      }),
    ]),
    owner: Type.Intersect([
      ActionTypeOwnerSchema,
      Type.Any({
        description:
          'The creator of an action type that was created with any supported integration model. There are two valid values: <code>AWS</code> and <code>ThirdParty</code>.',
      }),
    ]),
    provider: Type.Intersect([
      ActionProviderSchema,
      Type.Any({
        description:
          'The provider of the action type being called. The provider name is specified when the action type is created.',
      }),
    ]),
    version: Type.Intersect([
      VersionSchema,
      Type.Any({ description: 'A string that describes the action type version.' }),
    ]),
  },
  { ref: 'GetActionTypeInput' },
)

export type GetActionTypeInput = Static<typeof GetActionTypeInputSchema>

export const ActionTypeNotFoundExceptionSchema = Type.Any({ ref: 'ActionTypeNotFoundException' })

export type ActionTypeNotFoundException = Static<typeof ActionTypeNotFoundExceptionSchema>

export const ActionConfigurationSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.Intersect([
        ActionConfigurationMapSchema,
        Type.Any({ description: 'The configuration data for the action.' }),
      ]),
    ),
  },
  {
    ref: 'ActionConfiguration',
    description: 'Represents information about an action configuration.',
  },
)

export type ActionConfiguration = Static<typeof ActionConfigurationSchema>

export const StageContextSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StageNameSchema, Type.Any({ description: 'The name of the stage.' })]),
    ),
  },
  { ref: 'StageContext', description: 'Represents information about a stage to a job worker.' },
)

export type StageContext = Static<typeof StageContextSchema>

export const ActionExecutionIdSchema = Type.String({ ref: 'ActionExecutionId' })

export type ActionExecutionId = Static<typeof ActionExecutionIdSchema>

export const ActionContextSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ActionNameSchema,
        Type.Any({ description: 'The name of the action in the context of a job.' }),
      ]),
    ),
    actionExecutionId: Type.Optional(
      Type.Intersect([
        ActionExecutionIdSchema,
        Type.Any({
          description: "The system-generated unique ID that corresponds to an action's execution.",
        }),
      ]),
    ),
  },
  {
    ref: 'ActionContext',
    description: 'Represents the context of an action in the stage of a pipeline to a job worker.',
  },
)

export type ActionContext = Static<typeof ActionContextSchema>

export const PipelineArnSchema = Type.String({
  ref: 'PipelineArn',
  pattern: 'arn:aws(-[\\w]+)*:codepipeline:.+:[0-9]{12}:.+',
})

export type PipelineArn = Static<typeof PipelineArnSchema>

export const PipelineExecutionIdSchema = Type.String({
  ref: 'PipelineExecutionId',
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})

export type PipelineExecutionId = Static<typeof PipelineExecutionIdSchema>

export const PipelineContextSchema = Type.Object(
  {
    pipelineName: Type.Optional(
      Type.Intersect([
        PipelineNameSchema,
        Type.Any({
          description:
            'The name of the pipeline. This is a user-specified value. Pipeline names must be unique across all pipeline names under an Amazon Web Services account.',
        }),
      ]),
    ),
    stage: Type.Optional(
      Type.Intersect([StageContextSchema, Type.Any({ description: 'The stage of the pipeline.' })]),
    ),
    action: Type.Optional(
      Type.Intersect([
        ActionContextSchema,
        Type.Any({
          description: 'The context of an action to a job worker in the stage of a pipeline.',
        }),
      ]),
    ),
    pipelineArn: Type.Optional(
      Type.Intersect([
        PipelineArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the pipeline.' }),
      ]),
    ),
    pipelineExecutionId: Type.Optional(
      Type.Intersect([
        PipelineExecutionIdSchema,
        Type.Any({ description: 'The execution ID of the pipeline.' }),
      ]),
    ),
  },
  {
    ref: 'PipelineContext',
    description:
      '<p>Represents information about a pipeline to a job worker.</p> <note> <p>PipelineContext contains <code>pipelineArn</code> and <code>pipelineExecutionId</code> for custom action jobs. The <code>pipelineArn</code> and <code>pipelineExecutionId</code> fields are not populated for ThirdParty action jobs.</p> </note>',
  },
)

export type PipelineContext = Static<typeof PipelineContextSchema>

export const RevisionSchema = Type.String({ ref: 'Revision', minLength: 1, maxLength: 1500 })

export type Revision = Static<typeof RevisionSchema>

export const ArtifactLocationTypeSchema = Type.Literal('S3', { ref: 'ArtifactLocationType' })

export type ArtifactLocationType = Static<typeof ArtifactLocationTypeSchema>

export const S3BucketNameSchema = Type.String({ ref: 'S3BucketName' })

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = Type.String({ ref: 'S3ObjectKey' })

export type S3ObjectKey = Static<typeof S3ObjectKeySchema>

export const S3ArtifactLocationSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({ description: 'The name of the S3 bucket.' }),
    ]),
    objectKey: Type.Intersect([
      S3ObjectKeySchema,
      Type.Any({
        description:
          'The key of the object in the S3 bucket, which uniquely identifies the object in the bucket.',
      }),
    ]),
  },
  {
    ref: 'S3ArtifactLocation',
    description: 'The location of the S3 bucket that contains a revision.',
  },
)

export type S3ArtifactLocation = Static<typeof S3ArtifactLocationSchema>

export const ArtifactLocationSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        ArtifactLocationTypeSchema,
        Type.Any({ description: 'The type of artifact in the location.' }),
      ]),
    ),
    s3Location: Type.Optional(
      Type.Intersect([
        S3ArtifactLocationSchema,
        Type.Any({ description: 'The S3 bucket that contains the artifact.' }),
      ]),
    ),
  },
  {
    ref: 'ArtifactLocation',
    description: 'Represents information about the location of an artifact.',
  },
)

export type ArtifactLocation = Static<typeof ArtifactLocationSchema>

export const ArtifactSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([ArtifactNameSchema, Type.Any({ description: "The artifact's name." })]),
    ),
    revision: Type.Optional(
      Type.Intersect([
        RevisionSchema,
        Type.Any({
          description:
            "The artifact's revision ID. Depending on the type of object, this could be a commit ID (GitHub) or a revision ID (Amazon S3).",
        }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ArtifactLocationSchema,
        Type.Any({ description: 'The location of an artifact.' }),
      ]),
    ),
  },
  {
    ref: 'Artifact',
    description:
      'Artifacts are the files that are worked on by actions in the pipeline. See the action configuration for each action for details about artifact parameters. For example, the S3 source action artifact is a file name (or file path), and the files are generally provided as a ZIP file. Example artifact name: SampleApp_Windows.zip',
  },
)

export type Artifact = Static<typeof ArtifactSchema>

export const ArtifactListSchema = Type.Array(ArtifactSchema, { ref: 'ArtifactList' })

export type ArtifactList = Static<typeof ArtifactListSchema>

export const AccessKeyIdSchema = Type.String({ ref: 'AccessKeyId' })

export type AccessKeyId = Static<typeof AccessKeyIdSchema>

export const SecretAccessKeySchema = Type.String({ ref: 'SecretAccessKey' })

export type SecretAccessKey = Static<typeof SecretAccessKeySchema>

export const SessionTokenSchema = Type.String({ ref: 'SessionToken' })

export type SessionToken = Static<typeof SessionTokenSchema>

export const AWSSessionCredentialsSchema = Type.Object(
  {
    accessKeyId: Type.Intersect([
      AccessKeyIdSchema,
      Type.Any({ description: 'The access key for the session.' }),
    ]),
    secretAccessKey: Type.Intersect([
      SecretAccessKeySchema,
      Type.Any({ description: 'The secret access key for the session.' }),
    ]),
    sessionToken: Type.Intersect([
      SessionTokenSchema,
      Type.Any({ description: 'The token for the session.' }),
    ]),
  },
  {
    ref: 'AWSSessionCredentials',
    description:
      'Represents an Amazon Web Services session credentials object. These credentials are temporary credentials that are issued by Amazon Web Services Secure Token Service (STS). They can be used to access input and output artifacts in the S3 bucket used to store artifact for the pipeline in CodePipeline.',
  },
)

export type AWSSessionCredentials = Static<typeof AWSSessionCredentialsSchema>

export const ContinuationTokenSchema = Type.String({
  ref: 'ContinuationToken',
  minLength: 1,
  maxLength: 2048,
})

export type ContinuationToken = Static<typeof ContinuationTokenSchema>

export const JobDataSchema = Type.Object(
  {
    actionTypeId: Type.Optional(
      Type.Intersect([
        ActionTypeIdSchema,
        Type.Any({ description: 'Represents information about an action type.' }),
      ]),
    ),
    actionConfiguration: Type.Optional(
      Type.Intersect([
        ActionConfigurationSchema,
        Type.Any({ description: 'Represents information about an action configuration.' }),
      ]),
    ),
    pipelineContext: Type.Optional(
      Type.Intersect([
        PipelineContextSchema,
        Type.Any({
          description:
            '<p>Represents information about a pipeline to a job worker.</p> <note> <p>Includes <code>pipelineArn</code> and <code>pipelineExecutionId</code> for custom jobs.</p> </note>',
        }),
      ]),
    ),
    inputArtifacts: Type.Optional(
      Type.Intersect([
        ArtifactListSchema,
        Type.Any({ description: 'The artifact supplied to the job.' }),
      ]),
    ),
    outputArtifacts: Type.Optional(
      Type.Intersect([ArtifactListSchema, Type.Any({ description: 'The output of the job.' })]),
    ),
    artifactCredentials: Type.Optional(
      Type.Intersect([
        AWSSessionCredentialsSchema,
        Type.Any({
          description:
            'Represents an Amazon Web Services session credentials object. These credentials are temporary credentials that are issued by Amazon Web Services Secure Token Service (STS). They can be used to access input and output artifacts in the S3 bucket used to store artifacts for the pipeline in CodePipeline.',
        }),
      ]),
    ),
    continuationToken: Type.Optional(
      Type.Intersect([
        ContinuationTokenSchema,
        Type.Any({
          description:
            'A system-generated token, such as a deployment ID, required by a job to continue the job asynchronously.',
        }),
      ]),
    ),
    encryptionKey: Type.Optional(
      Type.Intersect([
        EncryptionKeySchema,
        Type.Any({
          description:
            'Represents information about the key used to encrypt data in the artifact store, such as an KMS key. ',
        }),
      ]),
    ),
  },
  {
    ref: 'JobData',
    description:
      'Represents other information about a job required for a job worker to complete the job.',
  },
)

export type JobData = Static<typeof JobDataSchema>

export const JobDetailsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The unique system-generated ID of the job.' }),
      ]),
    ),
    data: Type.Optional(
      Type.Intersect([
        JobDataSchema,
        Type.Any({
          description:
            'Represents other information about a job required for a job worker to complete the job. ',
        }),
      ]),
    ),
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The Amazon Web Services account ID associated with the job.' }),
      ]),
    ),
  },
  { ref: 'JobDetails', description: 'Represents information about the details of a job.' },
)

export type JobDetails = Static<typeof JobDetailsSchema>

export const GetJobDetailsOutputSchema = Type.Object(
  {
    jobDetails: Type.Optional(
      Type.Intersect([
        JobDetailsSchema,
        Type.Any({
          description:
            '<p>The details of the job.</p> <note> <p>If AWSSessionCredentials is used, a long-running job can call <code>GetJobDetails</code> again to obtain new credentials.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'GetJobDetailsOutput',
    description: 'Represents the output of a <code>GetJobDetails</code> action.',
  },
)

export type GetJobDetailsOutput = Static<typeof GetJobDetailsOutputSchema>

export const GetJobDetailsInputSchema = Type.Object(
  {
    jobId: Type.Intersect([
      JobIdSchema,
      Type.Any({ description: 'The unique system-generated ID for the job.' }),
    ]),
  },
  {
    ref: 'GetJobDetailsInput',
    description: 'Represents the input of a <code>GetJobDetails</code> action.',
  },
)

export type GetJobDetailsInput = Static<typeof GetJobDetailsInputSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const PipelineMetadataSchema = Type.Object(
  {
    pipelineArn: Type.Optional(
      Type.Intersect([
        PipelineArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the pipeline.' }),
      ]),
    ),
    created: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time the pipeline was created, in timestamp format.',
        }),
      ]),
    ),
    updated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time the pipeline was last updated, in timestamp format.',
        }),
      ]),
    ),
    pollingDisabledAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that polling for source changes (periodic checks) was stopped for the pipeline, in timestamp format. You can migrate (update) a polling pipeline to use event-based change detection. For example, for a pipeline with a CodeCommit source, we recommend you migrate (update) your pipeline to use CloudWatch Events. To learn more, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/update-change-detection.html">Migrate polling pipelines to use event-based change detection</a> in the CodePipeline User Guide.',
        }),
      ]),
    ),
  },
  { ref: 'PipelineMetadata', description: 'Information about a pipeline.' },
)

export type PipelineMetadata = Static<typeof PipelineMetadataSchema>

export const GetPipelineOutputSchema = Type.Object(
  {
    pipeline: Type.Optional(
      Type.Intersect([
        PipelineDeclarationSchema,
        Type.Any({
          description:
            'Represents the structure of actions and stages to be performed in the pipeline. ',
        }),
      ]),
    ),
    metadata: Type.Optional(
      Type.Intersect([
        PipelineMetadataSchema,
        Type.Any({
          description:
            'Represents the pipeline metadata information returned as part of the output of a <code>GetPipeline</code> action.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetPipelineOutput',
    description: 'Represents the output of a <code>GetPipeline</code> action.',
  },
)

export type GetPipelineOutput = Static<typeof GetPipelineOutputSchema>

export const GetPipelineInputSchema = Type.Object(
  {
    name: Type.Intersect([
      PipelineNameSchema,
      Type.Any({
        description:
          'The name of the pipeline for which you want to get information. Pipeline names must be unique in an Amazon Web Services account.',
      }),
    ]),
    version: Type.Optional(
      Type.Intersect([
        PipelineVersionSchema,
        Type.Any({
          description:
            'The version number of the pipeline. If you do not specify a version, defaults to the current version.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetPipelineInput',
    description: 'Represents the input of a <code>GetPipeline</code> action.',
  },
)

export type GetPipelineInput = Static<typeof GetPipelineInputSchema>

export const PipelineVersionNotFoundExceptionSchema = Type.Any({
  ref: 'PipelineVersionNotFoundException',
})

export type PipelineVersionNotFoundException = Static<typeof PipelineVersionNotFoundExceptionSchema>

export const PipelineExecutionStatusSchema = Type.Union(
  [
    Type.Literal('Cancelled'),
    Type.Literal('InProgress'),
    Type.Literal('Stopped'),
    Type.Literal('Stopping'),
    Type.Literal('Succeeded'),
    Type.Literal('Superseded'),
    Type.Literal('Failed'),
  ],
  { ref: 'PipelineExecutionStatus' },
)

export type PipelineExecutionStatus = Static<typeof PipelineExecutionStatusSchema>

export const PipelineExecutionStatusSummarySchema = Type.String({
  ref: 'PipelineExecutionStatusSummary',
})

export type PipelineExecutionStatusSummary = Static<typeof PipelineExecutionStatusSummarySchema>

export const RevisionChangeIdentifierSchema = Type.String({
  ref: 'RevisionChangeIdentifier',
  minLength: 1,
  maxLength: 100,
})

export type RevisionChangeIdentifier = Static<typeof RevisionChangeIdentifierSchema>

export const RevisionSummarySchema = Type.String({
  ref: 'RevisionSummary',
  minLength: 1,
  maxLength: 2048,
})

export type RevisionSummary = Static<typeof RevisionSummarySchema>

export const ArtifactRevisionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ArtifactNameSchema,
        Type.Any({
          description:
            'The name of an artifact. This name might be system-generated, such as "MyApp", or defined by the user when an action is created.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionSchema,
        Type.Any({ description: 'The revision ID of the artifact.' }),
      ]),
    ),
    revisionChangeIdentifier: Type.Optional(
      Type.Intersect([
        RevisionChangeIdentifierSchema,
        Type.Any({
          description:
            'An additional identifier for a revision, such as a commit date or, for artifacts stored in Amazon S3 buckets, the ETag value.',
        }),
      ]),
    ),
    revisionSummary: Type.Optional(
      Type.Intersect([
        RevisionSummarySchema,
        Type.Any({
          description:
            'Summary information about the most recent revision of the artifact. For GitHub and CodeCommit repositories, the commit message. For Amazon S3 buckets or actions, the user-provided content of a <code>codepipeline-artifact-revision-summary</code> key specified in the object metadata.',
        }),
      ]),
    ),
    created: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time when the most recent revision of the artifact was created, in timestamp format.',
        }),
      ]),
    ),
    revisionUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'The commit ID for the artifact revision. For artifacts stored in GitHub or CodeCommit repositories, the commit ID is linked to a commit details page.',
        }),
      ]),
    ),
  },
  { ref: 'ArtifactRevision', description: 'Represents revision details of an artifact. ' },
)

export type ArtifactRevision = Static<typeof ArtifactRevisionSchema>

export const ArtifactRevisionListSchema = Type.Array(ArtifactRevisionSchema, {
  ref: 'ArtifactRevisionList',
})

export type ArtifactRevisionList = Static<typeof ArtifactRevisionListSchema>

export const PipelineExecutionSchema = Type.Object(
  {
    pipelineName: Type.Optional(
      Type.Intersect([
        PipelineNameSchema,
        Type.Any({
          description: 'The name of the pipeline with the specified pipeline execution.',
        }),
      ]),
    ),
    pipelineVersion: Type.Optional(
      Type.Intersect([
        PipelineVersionSchema,
        Type.Any({
          description: 'The version number of the pipeline with the specified pipeline execution.',
        }),
      ]),
    ),
    pipelineExecutionId: Type.Optional(
      Type.Intersect([
        PipelineExecutionIdSchema,
        Type.Any({ description: 'The ID of the pipeline execution.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        PipelineExecutionStatusSchema,
        Type.Any({
          description:
            '<p>The status of the pipeline execution.</p> <ul> <li> <p>Cancelled: The pipeline’s definition was updated before the pipeline execution could be completed.</p> </li> <li> <p>InProgress: The pipeline execution is currently running.</p> </li> <li> <p>Stopped: The pipeline execution was manually stopped. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-executions-stopped">Stopped Executions</a>.</p> </li> <li> <p>Stopping: The pipeline execution received a request to be manually stopped. Depending on the selected stop mode, the execution is either completing or abandoning in-progress actions. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-executions-stopped">Stopped Executions</a>.</p> </li> <li> <p>Succeeded: The pipeline execution was completed successfully. </p> </li> <li> <p>Superseded: While this pipeline execution was waiting for the next stage to be completed, a newer pipeline execution advanced and continued through the pipeline instead. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-superseded">Superseded Executions</a>.</p> </li> <li> <p>Failed: The pipeline execution was not completed successfully.</p> </li> </ul>',
        }),
      ]),
    ),
    statusSummary: Type.Optional(
      Type.Intersect([
        PipelineExecutionStatusSummarySchema,
        Type.Any({
          description: 'A summary that contains a description of the pipeline execution status.',
        }),
      ]),
    ),
    artifactRevisions: Type.Optional(
      Type.Intersect([
        ArtifactRevisionListSchema,
        Type.Any({
          description:
            'A list of <code>ArtifactRevision</code> objects included in a pipeline execution.',
        }),
      ]),
    ),
  },
  {
    ref: 'PipelineExecution',
    description: 'Represents information about an execution of a pipeline.',
  },
)

export type PipelineExecution = Static<typeof PipelineExecutionSchema>

export const GetPipelineExecutionOutputSchema = Type.Object(
  {
    pipelineExecution: Type.Optional(
      Type.Intersect([
        PipelineExecutionSchema,
        Type.Any({ description: 'Represents information about the execution of a pipeline.' }),
      ]),
    ),
  },
  {
    ref: 'GetPipelineExecutionOutput',
    description: 'Represents the output of a <code>GetPipelineExecution</code> action.',
  },
)

export type GetPipelineExecutionOutput = Static<typeof GetPipelineExecutionOutputSchema>

export const GetPipelineExecutionInputSchema = Type.Object(
  {
    pipelineName: Type.Intersect([
      PipelineNameSchema,
      Type.Any({
        description: 'The name of the pipeline about which you want to get execution details.',
      }),
    ]),
    pipelineExecutionId: Type.Intersect([
      PipelineExecutionIdSchema,
      Type.Any({
        description:
          'The ID of the pipeline execution about which you want to get execution details.',
      }),
    ]),
  },
  {
    ref: 'GetPipelineExecutionInput',
    description: 'Represents the input of a <code>GetPipelineExecution</code> action.',
  },
)

export type GetPipelineExecutionInput = Static<typeof GetPipelineExecutionInputSchema>

export const PipelineExecutionNotFoundExceptionSchema = Type.Any({
  ref: 'PipelineExecutionNotFoundException',
})

export type PipelineExecutionNotFoundException = Static<
  typeof PipelineExecutionNotFoundExceptionSchema
>

export const StageExecutionStatusSchema = Type.Union(
  [
    Type.Literal('Cancelled'),
    Type.Literal('InProgress'),
    Type.Literal('Failed'),
    Type.Literal('Stopped'),
    Type.Literal('Stopping'),
    Type.Literal('Succeeded'),
  ],
  { ref: 'StageExecutionStatus' },
)

export type StageExecutionStatus = Static<typeof StageExecutionStatusSchema>

export const StageExecutionSchema = Type.Object(
  {
    pipelineExecutionId: Type.Intersect([
      PipelineExecutionIdSchema,
      Type.Any({ description: 'The ID of the pipeline execution associated with the stage.' }),
    ]),
    status: Type.Intersect([
      StageExecutionStatusSchema,
      Type.Any({
        description:
          '<p>The status of the stage, or for a completed stage, the last status of the stage.</p> <note> <p>A status of cancelled means that the pipeline’s definition was updated before the stage execution could be completed.</p> </note>',
      }),
    ]),
  },
  { ref: 'StageExecution', description: 'Represents information about the run of a stage.' },
)

export type StageExecution = Static<typeof StageExecutionSchema>

export const EnabledSchema = Type.Boolean({ ref: 'Enabled' })

export type Enabled = Static<typeof EnabledSchema>

export const LastChangedBySchema = Type.String({ ref: 'LastChangedBy' })

export type LastChangedBy = Static<typeof LastChangedBySchema>

export const LastChangedAtSchema = Type.String({ ref: 'LastChangedAt', format: 'date-time' })

export type LastChangedAt = Static<typeof LastChangedAtSchema>

export const TransitionStateSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            'Whether the transition between stages is enabled (true) or disabled (false).',
        }),
      ]),
    ),
    lastChangedBy: Type.Optional(
      Type.Intersect([
        LastChangedBySchema,
        Type.Any({ description: 'The ID of the user who last changed the transition state.' }),
      ]),
    ),
    lastChangedAt: Type.Optional(
      Type.Intersect([
        LastChangedAtSchema,
        Type.Any({ description: 'The timestamp when the transition state was last changed.' }),
      ]),
    ),
    disabledReason: Type.Optional(
      Type.Intersect([
        DisabledReasonSchema,
        Type.Any({
          description:
            'The user-specified reason why the transition between two stages of a pipeline was disabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'TransitionState',
    description:
      'Represents information about the state of transitions between one stage and another stage.',
  },
)

export type TransitionState = Static<typeof TransitionStateSchema>

export const ActionRevisionSchema = Type.Object(
  {
    revisionId: Type.Intersect([
      RevisionSchema,
      Type.Any({
        description:
          'The system-generated unique ID that identifies the revision number of the action.',
      }),
    ]),
    revisionChangeId: Type.Intersect([
      RevisionChangeIdentifierSchema,
      Type.Any({
        description:
          'The unique identifier of the change that set the state to this revision (for example, a deployment ID or timestamp).',
      }),
    ]),
    created: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The date and time when the most recent version of the action was created, in timestamp format.',
      }),
    ]),
  },
  {
    ref: 'ActionRevision',
    description: 'Represents information about the version (or revision) of an action.',
  },
)

export type ActionRevision = Static<typeof ActionRevisionSchema>

export const ActionExecutionStatusSchema = Type.Union(
  [
    Type.Literal('InProgress'),
    Type.Literal('Abandoned'),
    Type.Literal('Succeeded'),
    Type.Literal('Failed'),
  ],
  { ref: 'ActionExecutionStatus' },
)

export type ActionExecutionStatus = Static<typeof ActionExecutionStatusSchema>

export const ExecutionSummarySchema = Type.String({
  ref: 'ExecutionSummary',
  minLength: 1,
  maxLength: 2048,
})

export type ExecutionSummary = Static<typeof ExecutionSummarySchema>

export const ActionExecutionTokenSchema = Type.String({ ref: 'ActionExecutionToken' })

export type ActionExecutionToken = Static<typeof ActionExecutionTokenSchema>

export const LastUpdatedBySchema = Type.String({ ref: 'LastUpdatedBy' })

export type LastUpdatedBy = Static<typeof LastUpdatedBySchema>

export const ExecutionIdSchema = Type.String({ ref: 'ExecutionId', minLength: 1, maxLength: 1500 })

export type ExecutionId = Static<typeof ExecutionIdSchema>

export const PercentageSchema = Type.Integer({ ref: 'Percentage', minimum: 0, maximum: 100 })

export type Percentage = Static<typeof PercentageSchema>

export const CodeSchema = Type.String({ ref: 'Code' })

export type Code = Static<typeof CodeSchema>

export const MessageSchema = Type.String({ ref: 'Message', minLength: 1, maxLength: 5000 })

export type Message = Static<typeof MessageSchema>

export const ErrorDetailsSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        CodeSchema,
        Type.Any({ description: 'The system ID or number code of the error.' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([MessageSchema, Type.Any({ description: 'The text of the error message.' })]),
    ),
  },
  { ref: 'ErrorDetails', description: 'Represents information about an error in CodePipeline.' },
)

export type ErrorDetails = Static<typeof ErrorDetailsSchema>

export const ActionExecutionSchema = Type.Object(
  {
    actionExecutionId: Type.Optional(
      Type.Intersect([
        ActionExecutionIdSchema,
        Type.Any({
          description:
            '<p>ID of the workflow action execution in the current stage. Use the <a>GetPipelineState</a> action to retrieve the current action execution details of the current stage.</p> <note> <p>For older executions, this field might be empty. The action execution ID is available for executions run on or after March 2020.</p> </note>',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ActionExecutionStatusSchema,
        Type.Any({
          description:
            'The status of the action, or for a completed action, the last status of the action.',
        }),
      ]),
    ),
    summary: Type.Optional(
      Type.Intersect([
        ExecutionSummarySchema,
        Type.Any({ description: 'A summary of the run of the action.' }),
      ]),
    ),
    lastStatusChange: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last status change of the action.' }),
      ]),
    ),
    token: Type.Optional(
      Type.Intersect([
        ActionExecutionTokenSchema,
        Type.Any({
          description:
            'The system-generated token used to identify a unique approval request. The token for each open approval request can be obtained using the <code>GetPipelineState</code> command. It is used to validate that the approval request corresponding to this token is still valid.',
        }),
      ]),
    ),
    lastUpdatedBy: Type.Optional(
      Type.Intersect([
        LastUpdatedBySchema,
        Type.Any({ description: 'The ARN of the user who last changed the pipeline.' }),
      ]),
    ),
    externalExecutionId: Type.Optional(
      Type.Intersect([
        ExecutionIdSchema,
        Type.Any({ description: 'The external ID of the run of the action.' }),
      ]),
    ),
    externalExecutionUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'The URL of a resource external to Amazon Web Services that is used when running the action (for example, an external repository URL).',
        }),
      ]),
    ),
    percentComplete: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({ description: 'A percentage of completeness of the action as it runs.' }),
      ]),
    ),
    errorDetails: Type.Optional(
      Type.Intersect([
        ErrorDetailsSchema,
        Type.Any({
          description: 'The details of an error returned by a URL external to Amazon Web Services.',
        }),
      ]),
    ),
  },
  { ref: 'ActionExecution', description: 'Represents information about the run of an action.' },
)

export type ActionExecution = Static<typeof ActionExecutionSchema>

export const ActionStateSchema = Type.Object(
  {
    actionName: Type.Optional(
      Type.Intersect([ActionNameSchema, Type.Any({ description: 'The name of the action.' })]),
    ),
    currentRevision: Type.Optional(
      Type.Intersect([
        ActionRevisionSchema,
        Type.Any({
          description: 'Represents information about the version (or revision) of an action.',
        }),
      ]),
    ),
    latestExecution: Type.Optional(
      Type.Intersect([
        ActionExecutionSchema,
        Type.Any({ description: 'Represents information about the run of an action.' }),
      ]),
    ),
    entityUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'A URL link for more information about the state of the action, such as a deployment group details page.',
        }),
      ]),
    ),
    revisionUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'A URL link for more information about the revision, such as a commit details page.',
        }),
      ]),
    ),
  },
  { ref: 'ActionState', description: 'Represents information about the state of an action.' },
)

export type ActionState = Static<typeof ActionStateSchema>

export const ActionStateListSchema = Type.Array(ActionStateSchema, { ref: 'ActionStateList' })

export type ActionStateList = Static<typeof ActionStateListSchema>

export const StageStateSchema = Type.Object(
  {
    stageName: Type.Optional(
      Type.Intersect([StageNameSchema, Type.Any({ description: 'The name of the stage.' })]),
    ),
    inboundExecution: Type.Optional(StageExecutionSchema),
    inboundTransitionState: Type.Optional(
      Type.Intersect([
        TransitionStateSchema,
        Type.Any({
          description: 'The state of the inbound transition, which is either enabled or disabled.',
        }),
      ]),
    ),
    actionStates: Type.Optional(
      Type.Intersect([ActionStateListSchema, Type.Any({ description: 'The state of the stage.' })]),
    ),
    latestExecution: Type.Optional(
      Type.Intersect([
        StageExecutionSchema,
        Type.Any({
          description:
            'Information about the latest execution in the stage, including its ID and status.',
        }),
      ]),
    ),
  },
  { ref: 'StageState', description: 'Represents information about the state of the stage.' },
)

export type StageState = Static<typeof StageStateSchema>

export const StageStateListSchema = Type.Array(StageStateSchema, { ref: 'StageStateList' })

export type StageStateList = Static<typeof StageStateListSchema>

export const GetPipelineStateOutputSchema = Type.Object(
  {
    pipelineName: Type.Optional(
      Type.Intersect([
        PipelineNameSchema,
        Type.Any({ description: 'The name of the pipeline for which you want to get the state.' }),
      ]),
    ),
    pipelineVersion: Type.Optional(
      Type.Intersect([
        PipelineVersionSchema,
        Type.Any({
          description:
            '<p>The version number of the pipeline.</p> <note> <p>A newly created pipeline is always assigned a version number of <code>1</code>.</p> </note>',
        }),
      ]),
    ),
    stageStates: Type.Optional(
      Type.Intersect([
        StageStateListSchema,
        Type.Any({
          description:
            'A list of the pipeline stage output information, including stage name, state, most recent run details, whether the stage is disabled, and other data.',
        }),
      ]),
    ),
    created: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time the pipeline was created, in timestamp format.',
        }),
      ]),
    ),
    updated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time the pipeline was last updated, in timestamp format.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetPipelineStateOutput',
    description: 'Represents the output of a <code>GetPipelineState</code> action.',
  },
)

export type GetPipelineStateOutput = Static<typeof GetPipelineStateOutputSchema>

export const GetPipelineStateInputSchema = Type.Object(
  {
    name: Type.Intersect([
      PipelineNameSchema,
      Type.Any({
        description: 'The name of the pipeline about which you want to get information.',
      }),
    ]),
  },
  {
    ref: 'GetPipelineStateInput',
    description: 'Represents the input of a <code>GetPipelineState</code> action.',
  },
)

export type GetPipelineStateInput = Static<typeof GetPipelineStateInputSchema>

export const ThirdPartyJobDataSchema = Type.Object(
  {
    actionTypeId: Type.Optional(
      Type.Intersect([
        ActionTypeIdSchema,
        Type.Any({ description: 'Represents information about an action type.' }),
      ]),
    ),
    actionConfiguration: Type.Optional(
      Type.Intersect([
        ActionConfigurationSchema,
        Type.Any({ description: 'Represents information about an action configuration.' }),
      ]),
    ),
    pipelineContext: Type.Optional(
      Type.Intersect([
        PipelineContextSchema,
        Type.Any({
          description:
            '<p>Represents information about a pipeline to a job worker.</p> <note> <p>Does not include <code>pipelineArn</code> and <code>pipelineExecutionId</code> for ThirdParty jobs.</p> </note>',
        }),
      ]),
    ),
    inputArtifacts: Type.Optional(
      Type.Intersect([
        ArtifactListSchema,
        Type.Any({
          description:
            'The name of the artifact that is worked on by the action, if any. This name might be system-generated, such as "MyApp", or it might be defined by the user when the action is created. The input artifact name must match the name of an output artifact generated by an action in an earlier action or stage of the pipeline.',
        }),
      ]),
    ),
    outputArtifacts: Type.Optional(
      Type.Intersect([
        ArtifactListSchema,
        Type.Any({
          description:
            'The name of the artifact that is the result of the action, if any. This name might be system-generated, such as "MyBuiltApp", or it might be defined by the user when the action is created.',
        }),
      ]),
    ),
    artifactCredentials: Type.Optional(
      Type.Intersect([
        AWSSessionCredentialsSchema,
        Type.Any({
          description:
            'Represents an Amazon Web Services session credentials object. These credentials are temporary credentials that are issued by Amazon Web Services Secure Token Service (STS). They can be used to access input and output artifacts in the S3 bucket used to store artifact for the pipeline in CodePipeline. ',
        }),
      ]),
    ),
    continuationToken: Type.Optional(
      Type.Intersect([
        ContinuationTokenSchema,
        Type.Any({
          description:
            'A system-generated token, such as a CodeDeploy deployment ID, that a job requires to continue the job asynchronously.',
        }),
      ]),
    ),
    encryptionKey: Type.Optional(
      Type.Intersect([
        EncryptionKeySchema,
        Type.Any({
          description:
            'The encryption key used to encrypt and decrypt data in the artifact store for the pipeline, such as an Amazon Web Services Key Management Service (Amazon Web Services KMS) key. This is optional and might not be present.',
        }),
      ]),
    ),
  },
  {
    ref: 'ThirdPartyJobData',
    description: 'Represents information about the job data for a partner action.',
  },
)

export type ThirdPartyJobData = Static<typeof ThirdPartyJobDataSchema>

export const ThirdPartyJobDetailsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        ThirdPartyJobIdSchema,
        Type.Any({
          description: 'The identifier used to identify the job details in CodePipeline.',
        }),
      ]),
    ),
    data: Type.Optional(
      Type.Intersect([
        ThirdPartyJobDataSchema,
        Type.Any({ description: 'The data to be returned by the third party job worker.' }),
      ]),
    ),
    nonce: Type.Optional(
      Type.Intersect([
        NonceSchema,
        Type.Any({
          description:
            'A system-generated random number that CodePipeline uses to ensure that the job is being worked on by only one job worker. Use this number in an <a>AcknowledgeThirdPartyJob</a> request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ThirdPartyJobDetails',
    description:
      'The details of a job sent in response to a <code>GetThirdPartyJobDetails</code> request.',
  },
)

export type ThirdPartyJobDetails = Static<typeof ThirdPartyJobDetailsSchema>

export const GetThirdPartyJobDetailsOutputSchema = Type.Object(
  {
    jobDetails: Type.Optional(
      Type.Intersect([
        ThirdPartyJobDetailsSchema,
        Type.Any({
          description:
            'The details of the job, including any protected values defined for the job.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetThirdPartyJobDetailsOutput',
    description: 'Represents the output of a <code>GetThirdPartyJobDetails</code> action.',
  },
)

export type GetThirdPartyJobDetailsOutput = Static<typeof GetThirdPartyJobDetailsOutputSchema>

export const GetThirdPartyJobDetailsInputSchema = Type.Object(
  {
    jobId: Type.Intersect([
      ThirdPartyJobIdSchema,
      Type.Any({ description: 'The unique system-generated ID used for identifying the job.' }),
    ]),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'The clientToken portion of the clientId and clientToken pair used to verify that the calling entity is allowed access to the job and its details.',
      }),
    ]),
  },
  {
    ref: 'GetThirdPartyJobDetailsInput',
    description: 'Represents the input of a <code>GetThirdPartyJobDetails</code> action.',
  },
)

export type GetThirdPartyJobDetailsInput = Static<typeof GetThirdPartyJobDetailsInputSchema>

export const InvalidJobExceptionSchema = Type.Any({ ref: 'InvalidJobException' })

export type InvalidJobException = Static<typeof InvalidJobExceptionSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const ResolvedActionConfigurationMapSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'ResolvedActionConfigurationMap',
})

export type ResolvedActionConfigurationMap = Static<typeof ResolvedActionConfigurationMapSchema>

export const S3BucketSchema = Type.String({ ref: 'S3Bucket', minLength: 3, maxLength: 63 })

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3KeySchema = Type.String({ ref: 'S3Key', minLength: 1, maxLength: 100 })

export type S3Key = Static<typeof S3KeySchema>

export const S3LocationSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({ description: "The Amazon S3 artifact bucket for an action's artifacts." }),
      ]),
    ),
    key: Type.Optional(
      Type.Intersect([S3KeySchema, Type.Any({ description: 'The artifact name.' })]),
    ),
  },
  { ref: 'S3Location', description: "The Amazon S3 artifact location for an action's artifacts." },
)

export type S3Location = Static<typeof S3LocationSchema>

export const ArtifactDetailSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ArtifactNameSchema,
        Type.Any({ description: 'The artifact object name for the action execution.' }),
      ]),
    ),
    s3location: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({ description: 'The Amazon S3 artifact location for the action execution.' }),
      ]),
    ),
  },
  {
    ref: 'ArtifactDetail',
    description: 'Artifact details for the action execution, such as the artifact location.',
  },
)

export type ArtifactDetail = Static<typeof ArtifactDetailSchema>

export const ArtifactDetailListSchema = Type.Array(ArtifactDetailSchema, {
  ref: 'ArtifactDetailList',
})

export type ArtifactDetailList = Static<typeof ArtifactDetailListSchema>

export const ActionExecutionInputSchema = Type.Object(
  {
    actionTypeId: Type.Optional(ActionTypeIdSchema),
    configuration: Type.Optional(
      Type.Intersect([
        ActionConfigurationMapSchema,
        Type.Any({ description: 'Configuration data for an action execution.' }),
      ]),
    ),
    resolvedConfiguration: Type.Optional(
      Type.Intersect([
        ResolvedActionConfigurationMapSchema,
        Type.Any({
          description:
            'Configuration data for an action execution with all variable references replaced with their real values for the execution.',
        }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN of the IAM service role that performs the declared action. This is assumed through the roleArn for the pipeline. ',
        }),
      ]),
    ),
    region: Type.Optional(
      Type.Intersect([
        AWSRegionNameSchema,
        Type.Any({
          description: 'The Amazon Web Services Region for the action, such as us-east-1.',
        }),
      ]),
    ),
    inputArtifacts: Type.Optional(
      Type.Intersect([
        ArtifactDetailListSchema,
        Type.Any({
          description:
            'Details of input artifacts of the action that correspond to the action execution.',
        }),
      ]),
    ),
    namespace: Type.Optional(
      Type.Intersect([
        ActionNamespaceSchema,
        Type.Any({
          description:
            'The variable namespace associated with the action. All variables produced as output by this action fall under this namespace.',
        }),
      ]),
    ),
  },
  { ref: 'ActionExecutionInput', description: 'Input information used for an action execution.' },
)

export type ActionExecutionInput = Static<typeof ActionExecutionInputSchema>

export const ExternalExecutionIdSchema = Type.String({ ref: 'ExternalExecutionId' })

export type ExternalExecutionId = Static<typeof ExternalExecutionIdSchema>

export const ExternalExecutionSummarySchema = Type.String({ ref: 'ExternalExecutionSummary' })

export type ExternalExecutionSummary = Static<typeof ExternalExecutionSummarySchema>

export const ActionExecutionResultSchema = Type.Object(
  {
    externalExecutionId: Type.Optional(
      Type.Intersect([
        ExternalExecutionIdSchema,
        Type.Any({ description: "The action provider's external ID for the action execution." }),
      ]),
    ),
    externalExecutionSummary: Type.Optional(
      Type.Intersect([
        ExternalExecutionSummarySchema,
        Type.Any({ description: "The action provider's summary for the action execution." }),
      ]),
    ),
    externalExecutionUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'The deepest external link to the external resource (for example, a repository URL or deployment endpoint) that is used when running the action.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActionExecutionResult',
    description: 'Execution result information, such as the external execution ID.',
  },
)

export type ActionExecutionResult = Static<typeof ActionExecutionResultSchema>

export const OutputVariablesValueSchema = Type.String({ ref: 'OutputVariablesValue' })

export type OutputVariablesValue = Static<typeof OutputVariablesValueSchema>

export const OutputVariablesMapSchema = Type.Record(Type.String(), OutputVariablesValueSchema, {
  ref: 'OutputVariablesMap',
})

export type OutputVariablesMap = Static<typeof OutputVariablesMapSchema>

export const ActionExecutionOutputSchema = Type.Object(
  {
    outputArtifacts: Type.Optional(
      Type.Intersect([
        ArtifactDetailListSchema,
        Type.Any({
          description:
            'Details of output artifacts of the action that correspond to the action execution.',
        }),
      ]),
    ),
    executionResult: Type.Optional(
      Type.Intersect([
        ActionExecutionResultSchema,
        Type.Any({
          description:
            'Execution result information listed in the output details for an action execution.',
        }),
      ]),
    ),
    outputVariables: Type.Optional(
      Type.Intersect([
        OutputVariablesMapSchema,
        Type.Any({
          description:
            'The outputVariables field shows the key-value pairs that were output as part of that execution.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActionExecutionOutput',
    description:
      'Output details listed for an action execution, such as the action execution result.',
  },
)

export type ActionExecutionOutput = Static<typeof ActionExecutionOutputSchema>

export const ActionExecutionDetailSchema = Type.Object(
  {
    pipelineExecutionId: Type.Optional(
      Type.Intersect([
        PipelineExecutionIdSchema,
        Type.Any({ description: 'The pipeline execution ID for the action execution.' }),
      ]),
    ),
    actionExecutionId: Type.Optional(
      Type.Intersect([
        ActionExecutionIdSchema,
        Type.Any({ description: 'The action execution ID.' }),
      ]),
    ),
    pipelineVersion: Type.Optional(
      Type.Intersect([
        PipelineVersionSchema,
        Type.Any({ description: 'The version of the pipeline where the action was run.' }),
      ]),
    ),
    stageName: Type.Optional(
      Type.Intersect([
        StageNameSchema,
        Type.Any({ description: 'The name of the stage that contains the action.' }),
      ]),
    ),
    actionName: Type.Optional(
      Type.Intersect([ActionNameSchema, Type.Any({ description: 'The name of the action.' })]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The start time of the action execution.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last update time of the action execution.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ActionExecutionStatusSchema,
        Type.Any({
          description:
            ' The status of the action execution. Status categories are <code>InProgress</code>, <code>Succeeded</code>, and <code>Failed</code>.',
        }),
      ]),
    ),
    input: Type.Optional(
      Type.Intersect([
        ActionExecutionInputSchema,
        Type.Any({
          description:
            'Input details for the action execution, such as role ARN, Region, and input artifacts.',
        }),
      ]),
    ),
    output: Type.Optional(
      Type.Intersect([
        ActionExecutionOutputSchema,
        Type.Any({
          description:
            'Output details for the action execution, such as the action execution result.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActionExecutionDetail',
    description:
      'Returns information about an execution of an action, including the action execution ID, and the name, version, and timing of the action. ',
  },
)

export type ActionExecutionDetail = Static<typeof ActionExecutionDetailSchema>

export const ActionExecutionDetailListSchema = Type.Array(ActionExecutionDetailSchema, {
  ref: 'ActionExecutionDetailList',
})

export type ActionExecutionDetailList = Static<typeof ActionExecutionDetailListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 1, maxLength: 2048 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListActionExecutionsOutputSchema = Type.Object(
  {
    actionExecutionDetails: Type.Optional(
      Type.Intersect([
        ActionExecutionDetailListSchema,
        Type.Any({
          description: 'The details for a list of recent executions, such as action execution ID.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the amount of returned information is significantly large, an identifier is also returned and can be used in a subsequent <code>ListActionExecutions</code> call to return the next set of action executions in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListActionExecutionsOutput' },
)

export type ListActionExecutionsOutput = Static<typeof ListActionExecutionsOutputSchema>

export const ActionExecutionFilterSchema = Type.Object(
  {
    pipelineExecutionId: Type.Optional(
      Type.Intersect([
        PipelineExecutionIdSchema,
        Type.Any({
          description: 'The pipeline execution ID used to filter action execution history.',
        }),
      ]),
    ),
  },
  { ref: 'ActionExecutionFilter', description: 'Filter values for the action execution.' },
)

export type ActionExecutionFilter = Static<typeof ActionExecutionFilterSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListActionExecutionsInputSchema = Type.Object(
  {
    pipelineName: Type.Intersect([
      PipelineNameSchema,
      Type.Any({
        description:
          ' The name of the pipeline for which you want to list action execution history.',
      }),
    ]),
    filter: Type.Optional(
      Type.Intersect([
        ActionExecutionFilterSchema,
        Type.Any({ description: 'Input information used to filter action execution history.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '<p>The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned nextToken value. Action execution history is retained for up to 12 months, based on action execution start times. Default value is 100. </p> <note> <p>Detailed execution history is available for executions run on or after February 21, 2019.</p> </note>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token that was returned from the previous <code>ListActionExecutions</code> call, which can be used to return the next set of action executions in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListActionExecutionsInput' },
)

export type ListActionExecutionsInput = Static<typeof ListActionExecutionsInputSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const ActionTypeListSchema = Type.Array(ActionTypeSchema, { ref: 'ActionTypeList' })

export type ActionTypeList = Static<typeof ActionTypeListSchema>

export const ListActionTypesOutputSchema = Type.Object(
  {
    actionTypes: Type.Intersect([
      ActionTypeListSchema,
      Type.Any({ description: 'Provides details of the action types.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the amount of returned information is significantly large, an identifier is also returned. It can be used in a subsequent list action types call to return the next set of action types in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListActionTypesOutput',
    description: 'Represents the output of a <code>ListActionTypes</code> action.',
  },
)

export type ListActionTypesOutput = Static<typeof ListActionTypesOutputSchema>

export const ListActionTypesInputSchema = Type.Object(
  {
    actionOwnerFilter: Type.Optional(
      Type.Intersect([
        ActionOwnerSchema,
        Type.Any({
          description: 'Filters the list of action types to those created by a specified entity.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous list action types call, which can be used to return the next set of action types in the list.',
        }),
      ]),
    ),
    regionFilter: Type.Optional(
      Type.Intersect([
        AWSRegionNameSchema,
        Type.Any({ description: 'The Region to filter on for the list of action types.' }),
      ]),
    ),
  },
  {
    ref: 'ListActionTypesInput',
    description: 'Represents the input of a <code>ListActionTypes</code> action.',
  },
)

export type ListActionTypesInput = Static<typeof ListActionTypesInputSchema>

export const SourceRevisionSchema = Type.Object(
  {
    actionName: Type.Intersect([
      ActionNameSchema,
      Type.Any({
        description: 'The name of the action that processed the revision to the source artifact.',
      }),
    ]),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionSchema,
        Type.Any({
          description:
            'The system-generated unique ID that identifies the revision number of the artifact.',
        }),
      ]),
    ),
    revisionSummary: Type.Optional(
      Type.Intersect([
        RevisionSummarySchema,
        Type.Any({
          description:
            'Summary information about the most recent revision of the artifact. For GitHub and CodeCommit repositories, the commit message. For Amazon S3 buckets or actions, the user-provided content of a <code>codepipeline-artifact-revision-summary</code> key specified in the object metadata.',
        }),
      ]),
    ),
    revisionUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'The commit ID for the artifact revision. For artifacts stored in GitHub or CodeCommit repositories, the commit ID is linked to a commit details page.',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceRevision',
    description:
      'Information about the version (or revision) of a source artifact that initiated a pipeline execution.',
  },
)

export type SourceRevision = Static<typeof SourceRevisionSchema>

export const SourceRevisionListSchema = Type.Array(SourceRevisionSchema, {
  ref: 'SourceRevisionList',
})

export type SourceRevisionList = Static<typeof SourceRevisionListSchema>

export const TriggerTypeSchema = Type.Union(
  [
    Type.Literal('CreatePipeline'),
    Type.Literal('StartPipelineExecution'),
    Type.Literal('PollForSourceChanges'),
    Type.Literal('Webhook'),
    Type.Literal('CloudWatchEvent'),
    Type.Literal('PutActionRevision'),
  ],
  { ref: 'TriggerType' },
)

export type TriggerType = Static<typeof TriggerTypeSchema>

export const TriggerDetailSchema = Type.String({
  ref: 'TriggerDetail',
  minLength: 0,
  maxLength: 1024,
})

export type TriggerDetail = Static<typeof TriggerDetailSchema>

export const ExecutionTriggerSchema = Type.Object(
  {
    triggerType: Type.Optional(
      Type.Intersect([
        TriggerTypeSchema,
        Type.Any({
          description:
            'The type of change-detection method, command, or user interaction that started a pipeline execution.',
        }),
      ]),
    ),
    triggerDetail: Type.Optional(
      Type.Intersect([
        TriggerDetailSchema,
        Type.Any({
          description:
            'Detail related to the event that started a pipeline execution, such as the webhook ARN of the webhook that triggered the pipeline execution or the user ARN for a user-initiated <code>start-pipeline-execution</code> CLI command.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExecutionTrigger',
    description: 'The interaction or event that started a pipeline execution.',
  },
)

export type ExecutionTrigger = Static<typeof ExecutionTriggerSchema>

export const StopPipelineExecutionReasonSchema = Type.String({
  ref: 'StopPipelineExecutionReason',
  maxLength: 200,
})

export type StopPipelineExecutionReason = Static<typeof StopPipelineExecutionReasonSchema>

export const StopExecutionTriggerSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Intersect([
        StopPipelineExecutionReasonSchema,
        Type.Any({ description: 'The user-specified reason the pipeline was stopped.' }),
      ]),
    ),
  },
  {
    ref: 'StopExecutionTrigger',
    description: 'The interaction that stopped a pipeline execution.',
  },
)

export type StopExecutionTrigger = Static<typeof StopExecutionTriggerSchema>

export const PipelineExecutionSummarySchema = Type.Object(
  {
    pipelineExecutionId: Type.Optional(
      Type.Intersect([
        PipelineExecutionIdSchema,
        Type.Any({ description: 'The ID of the pipeline execution.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        PipelineExecutionStatusSchema,
        Type.Any({
          description:
            '<p>The status of the pipeline execution.</p> <ul> <li> <p>InProgress: The pipeline execution is currently running.</p> </li> <li> <p>Stopped: The pipeline execution was manually stopped. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-executions-stopped">Stopped Executions</a>.</p> </li> <li> <p>Stopping: The pipeline execution received a request to be manually stopped. Depending on the selected stop mode, the execution is either completing or abandoning in-progress actions. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-executions-stopped">Stopped Executions</a>.</p> </li> <li> <p>Succeeded: The pipeline execution was completed successfully. </p> </li> <li> <p>Superseded: While this pipeline execution was waiting for the next stage to be completed, a newer pipeline execution advanced and continued through the pipeline instead. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-superseded">Superseded Executions</a>.</p> </li> <li> <p>Failed: The pipeline execution was not completed successfully.</p> </li> </ul>',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time when the pipeline execution began, in timestamp format.',
        }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time of the last change to the pipeline execution, in timestamp format.',
        }),
      ]),
    ),
    sourceRevisions: Type.Optional(
      Type.Intersect([
        SourceRevisionListSchema,
        Type.Any({
          description:
            'A list of the source artifact revisions that initiated a pipeline execution.',
        }),
      ]),
    ),
    trigger: Type.Optional(
      Type.Intersect([
        ExecutionTriggerSchema,
        Type.Any({
          description:
            'The interaction or event that started a pipeline execution, such as automated change detection or a <code>StartPipelineExecution</code> API call.',
        }),
      ]),
    ),
    stopTrigger: Type.Optional(
      Type.Intersect([
        StopExecutionTriggerSchema,
        Type.Any({ description: 'The interaction that stopped a pipeline execution.' }),
      ]),
    ),
  },
  {
    ref: 'PipelineExecutionSummary',
    description: 'Summary information about a pipeline execution.',
  },
)

export type PipelineExecutionSummary = Static<typeof PipelineExecutionSummarySchema>

export const PipelineExecutionSummaryListSchema = Type.Array(PipelineExecutionSummarySchema, {
  ref: 'PipelineExecutionSummaryList',
})

export type PipelineExecutionSummaryList = Static<typeof PipelineExecutionSummaryListSchema>

export const ListPipelineExecutionsOutputSchema = Type.Object(
  {
    pipelineExecutionSummaries: Type.Optional(
      Type.Intersect([
        PipelineExecutionSummaryListSchema,
        Type.Any({ description: 'A list of executions in the history of a pipeline.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that can be used in the next <code>ListPipelineExecutions</code> call. To view all items in the list, continue to call this operation with each subsequent token until no more nextToken values are returned.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPipelineExecutionsOutput',
    description: 'Represents the output of a <code>ListPipelineExecutions</code> action.',
  },
)

export type ListPipelineExecutionsOutput = Static<typeof ListPipelineExecutionsOutputSchema>

export const ListPipelineExecutionsInputSchema = Type.Object(
  {
    pipelineName: Type.Intersect([
      PipelineNameSchema,
      Type.Any({
        description:
          'The name of the pipeline for which you want to get execution summary information.',
      }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned nextToken value. Pipeline history is limited to the most recent 12 months, based on pipeline execution start times. Default value is 100.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token that was returned from the previous <code>ListPipelineExecutions</code> call, which can be used to return the next set of pipeline executions in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPipelineExecutionsInput',
    description: 'Represents the input of a <code>ListPipelineExecutions</code> action.',
  },
)

export type ListPipelineExecutionsInput = Static<typeof ListPipelineExecutionsInputSchema>

export const PipelineSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([PipelineNameSchema, Type.Any({ description: 'The name of the pipeline.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([
        PipelineVersionSchema,
        Type.Any({ description: 'The version number of the pipeline.' }),
      ]),
    ),
    created: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time the pipeline was created, in timestamp format.',
        }),
      ]),
    ),
    updated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time of the last update to the pipeline, in timestamp format.',
        }),
      ]),
    ),
  },
  { ref: 'PipelineSummary', description: 'Returns a summary of a pipeline.' },
)

export type PipelineSummary = Static<typeof PipelineSummarySchema>

export const PipelineListSchema = Type.Array(PipelineSummarySchema, { ref: 'PipelineList' })

export type PipelineList = Static<typeof PipelineListSchema>

export const ListPipelinesOutputSchema = Type.Object(
  {
    pipelines: Type.Optional(
      Type.Intersect([PipelineListSchema, Type.Any({ description: 'The list of pipelines.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the amount of returned information is significantly large, an identifier is also returned. It can be used in a subsequent list pipelines call to return the next set of pipelines in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPipelinesOutput',
    description: 'Represents the output of a <code>ListPipelines</code> action.',
  },
)

export type ListPipelinesOutput = Static<typeof ListPipelinesOutputSchema>

export const MaxPipelinesSchema = Type.Integer({ ref: 'MaxPipelines', minimum: 1, maximum: 1000 })

export type MaxPipelines = Static<typeof MaxPipelinesSchema>

export const ListPipelinesInputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous list pipelines call. It can be used to return the next set of pipelines in the list.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxPipelinesSchema,
        Type.Any({
          description:
            'The maximum number of pipelines to return in a single call. To retrieve the remaining pipelines, make another call with the returned nextToken value. The minimum value you can specify is 1. The maximum accepted value is 1000.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPipelinesInput',
    description: 'Represents the input of a <code>ListPipelines</code> action.',
  },
)

export type ListPipelinesInput = Static<typeof ListPipelinesInputSchema>

export const ListTagsForResourceOutputSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the resource.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the amount of returned information is significantly large, an identifier is also returned and can be used in a subsequent API call to return the next page of the list. The ListTagsforResource call lists all available tags in one call and does not use pagination.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceOutput' },
)

export type ListTagsForResourceOutput = Static<typeof ListTagsForResourceOutputSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern: 'arn:aws(-[\\w]+)*:codepipeline:.+:[0-9]{12}:.+',
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ListTagsForResourceInputSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource to get tags for.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token that was returned from the previous API call, which would be used to return the next page of the list. The ListTagsforResource call lists all available tags in one call and does not use pagination.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceInput' },
)

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InvalidArnExceptionSchema = Type.Any({ ref: 'InvalidArnException' })

export type InvalidArnException = Static<typeof InvalidArnExceptionSchema>

export const JsonPathSchema = Type.String({ ref: 'JsonPath', minLength: 1, maxLength: 150 })

export type JsonPath = Static<typeof JsonPathSchema>

export const MatchEqualsSchema = Type.String({ ref: 'MatchEquals', minLength: 1, maxLength: 150 })

export type MatchEquals = Static<typeof MatchEqualsSchema>

export const WebhookFilterRuleSchema = Type.Object(
  {
    jsonPath: Type.Intersect([
      JsonPathSchema,
      Type.Any({
        description:
          'A JsonPath expression that is applied to the body/payload of the webhook. The value selected by the JsonPath expression must match the value specified in the <code>MatchEquals</code> field. Otherwise, the request is ignored. For more information, see <a href="https://github.com/json-path/JsonPath">Java JsonPath implementation</a> in GitHub.',
      }),
    ]),
    matchEquals: Type.Optional(
      Type.Intersect([
        MatchEqualsSchema,
        Type.Any({
          description:
            'The value selected by the <code>JsonPath</code> expression must match what is supplied in the <code>MatchEquals</code> field. Otherwise, the request is ignored. Properties from the target action configuration can be included as placeholders in this value by surrounding the action configuration key with curly brackets. For example, if the value supplied here is "refs/heads/{Branch}" and the target action has an action configuration property called "Branch" with a value of "main", the <code>MatchEquals</code> value is evaluated as "refs/heads/main". For a list of action configuration properties for built-in action types, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html#action-requirements">Pipeline Structure Reference Action Requirements</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'WebhookFilterRule',
    description: 'The event criteria that specify when a webhook notification is sent to your URL.',
  },
)

export type WebhookFilterRule = Static<typeof WebhookFilterRuleSchema>

export const WebhookFiltersSchema = Type.Array(WebhookFilterRuleSchema, {
  ref: 'WebhookFilters',
  maxItems: 5,
})

export type WebhookFilters = Static<typeof WebhookFiltersSchema>

export const WebhookAuthenticationTypeSchema = Type.Union(
  [Type.Literal('GITHUB_HMAC'), Type.Literal('IP'), Type.Literal('UNAUTHENTICATED')],
  { ref: 'WebhookAuthenticationType' },
)

export type WebhookAuthenticationType = Static<typeof WebhookAuthenticationTypeSchema>

export const WebhookAuthConfigurationAllowedIPRangeSchema = Type.String({
  ref: 'WebhookAuthConfigurationAllowedIPRange',
  minLength: 1,
  maxLength: 100,
})

export type WebhookAuthConfigurationAllowedIPRange = Static<
  typeof WebhookAuthConfigurationAllowedIPRangeSchema
>

export const WebhookAuthConfigurationSecretTokenSchema = Type.String({
  ref: 'WebhookAuthConfigurationSecretToken',
  minLength: 1,
  maxLength: 100,
})

export type WebhookAuthConfigurationSecretToken = Static<
  typeof WebhookAuthConfigurationSecretTokenSchema
>

export const WebhookAuthConfigurationSchema = Type.Object(
  {
    AllowedIPRange: Type.Optional(
      Type.Intersect([
        WebhookAuthConfigurationAllowedIPRangeSchema,
        Type.Any({
          description:
            'The property used to configure acceptance of webhooks in an IP address range. For IP, only the <code>AllowedIPRange</code> property must be set. This property must be set to a valid CIDR range.',
        }),
      ]),
    ),
    SecretToken: Type.Optional(
      Type.Intersect([
        WebhookAuthConfigurationSecretTokenSchema,
        Type.Any({
          description:
            'The property used to configure GitHub authentication. For GITHUB_HMAC, only the <code>SecretToken</code> property must be set.',
        }),
      ]),
    ),
  },
  {
    ref: 'WebhookAuthConfiguration',
    description: 'The authentication applied to incoming webhook trigger requests.',
  },
)

export type WebhookAuthConfiguration = Static<typeof WebhookAuthConfigurationSchema>

export const WebhookDefinitionSchema = Type.Object(
  {
    name: Type.Intersect([
      WebhookNameSchema,
      Type.Any({ description: 'The name of the webhook.' }),
    ]),
    targetPipeline: Type.Intersect([
      PipelineNameSchema,
      Type.Any({ description: 'The name of the pipeline you want to connect to the webhook.' }),
    ]),
    targetAction: Type.Intersect([
      ActionNameSchema,
      Type.Any({
        description:
          'The name of the action in a pipeline you want to connect to the webhook. The action must be from the source (first) stage of the pipeline.',
      }),
    ]),
    filters: Type.Intersect([
      WebhookFiltersSchema,
      Type.Any({
        description:
          'A list of rules applied to the body/payload sent in the POST request to a webhook URL. All defined rules must pass for the request to be accepted and the pipeline started.',
      }),
    ]),
    authentication: Type.Intersect([
      WebhookAuthenticationTypeSchema,
      Type.Any({
        description:
          '<p>Supported options are GITHUB_HMAC, IP, and UNAUTHENTICATED.</p> <ul> <li> <p>For information about the authentication scheme implemented by GITHUB_HMAC, see <a href="https://developer.github.com/webhooks/securing/">Securing your webhooks</a> on the GitHub Developer website.</p> </li> <li> <p> IP rejects webhooks trigger requests unless they originate from an IP address in the IP range whitelisted in the authentication configuration.</p> </li> <li> <p> UNAUTHENTICATED accepts all webhook trigger requests regardless of origin.</p> </li> </ul>',
      }),
    ]),
    authenticationConfiguration: Type.Intersect([
      WebhookAuthConfigurationSchema,
      Type.Any({
        description:
          'Properties that configure the authentication applied to incoming webhook trigger requests. The required properties depend on the authentication type. For GITHUB_HMAC, only the <code>SecretToken </code>property must be set. For IP, only the <code>AllowedIPRange </code>property must be set to a valid CIDR range. For UNAUTHENTICATED, no properties can be set.',
      }),
    ]),
  },
  {
    ref: 'WebhookDefinition',
    description: 'Represents information about a webhook and its definition.',
  },
)

export type WebhookDefinition = Static<typeof WebhookDefinitionSchema>

export const WebhookUrlSchema = Type.String({ ref: 'WebhookUrl', minLength: 1, maxLength: 1000 })

export type WebhookUrl = Static<typeof WebhookUrlSchema>

export const WebhookErrorMessageSchema = Type.String({ ref: 'WebhookErrorMessage' })

export type WebhookErrorMessage = Static<typeof WebhookErrorMessageSchema>

export const WebhookErrorCodeSchema = Type.String({ ref: 'WebhookErrorCode' })

export type WebhookErrorCode = Static<typeof WebhookErrorCodeSchema>

export const WebhookLastTriggeredSchema = Type.String({
  ref: 'WebhookLastTriggered',
  format: 'date-time',
})

export type WebhookLastTriggered = Static<typeof WebhookLastTriggeredSchema>

export const WebhookArnSchema = Type.String({ ref: 'WebhookArn' })

export type WebhookArn = Static<typeof WebhookArnSchema>

export const ListWebhookItemSchema = Type.Object(
  {
    definition: Type.Intersect([
      WebhookDefinitionSchema,
      Type.Any({
        description:
          'The detail returned for each webhook, such as the webhook authentication type and filter rules.',
      }),
    ]),
    url: Type.Intersect([
      WebhookUrlSchema,
      Type.Any({
        description:
          'A unique URL generated by CodePipeline. When a POST request is made to this URL, the defined pipeline is started as long as the body of the post request satisfies the defined authentication and filtering conditions. Deleting and re-creating a webhook makes the old URL invalid and generates a new one.',
      }),
    ]),
    errorMessage: Type.Optional(
      Type.Intersect([
        WebhookErrorMessageSchema,
        Type.Any({ description: 'The text of the error message about the webhook.' }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        WebhookErrorCodeSchema,
        Type.Any({ description: 'The number code of the error.' }),
      ]),
    ),
    lastTriggered: Type.Optional(
      Type.Intersect([
        WebhookLastTriggeredSchema,
        Type.Any({
          description:
            'The date and time a webhook was last successfully triggered, in timestamp format.',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        WebhookArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the webhook.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Specifies the tags applied to the webhook.' }),
      ]),
    ),
  },
  {
    ref: 'ListWebhookItem',
    description:
      'The detail returned for each webhook after listing webhooks, such as the webhook URL, the webhook name, and the webhook ARN.',
  },
)

export type ListWebhookItem = Static<typeof ListWebhookItemSchema>

export const WebhookListSchema = Type.Array(ListWebhookItemSchema, { ref: 'WebhookList' })

export type WebhookList = Static<typeof WebhookListSchema>

export const ListWebhooksOutputSchema = Type.Object(
  {
    webhooks: Type.Optional(
      Type.Intersect([
        WebhookListSchema,
        Type.Any({
          description:
            'The JSON detail returned for each webhook in the list output for the ListWebhooks call.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the amount of returned information is significantly large, an identifier is also returned and can be used in a subsequent ListWebhooks call to return the next set of webhooks in the list. ',
        }),
      ]),
    ),
  },
  { ref: 'ListWebhooksOutput' },
)

export type ListWebhooksOutput = Static<typeof ListWebhooksOutputSchema>

export const ListWebhooksInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token that was returned from the previous ListWebhooks call, which can be used to return the next set of webhooks in the list.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned nextToken value.',
        }),
      ]),
    ),
  },
  { ref: 'ListWebhooksInput' },
)

export type ListWebhooksInput = Static<typeof ListWebhooksInputSchema>

export const JobSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The unique system-generated ID of the job.' }),
      ]),
    ),
    data: Type.Optional(
      Type.Intersect([JobDataSchema, Type.Any({ description: 'Other data about a job.' })]),
    ),
    nonce: Type.Optional(
      Type.Intersect([
        NonceSchema,
        Type.Any({
          description:
            'A system-generated random number that CodePipeline uses to ensure that the job is being worked on by only one job worker. Use this number in an <a>AcknowledgeJob</a> request.',
        }),
      ]),
    ),
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The ID of the Amazon Web Services account to use when performing the job.',
        }),
      ]),
    ),
  },
  { ref: 'Job', description: 'Represents information about a job.' },
)

export type Job = Static<typeof JobSchema>

export const JobListSchema = Type.Array(JobSchema, { ref: 'JobList' })

export type JobList = Static<typeof JobListSchema>

export const PollForJobsOutputSchema = Type.Object(
  {
    jobs: Type.Optional(
      Type.Intersect([
        JobListSchema,
        Type.Any({ description: 'Information about the jobs to take action on.' }),
      ]),
    ),
  },
  {
    ref: 'PollForJobsOutput',
    description: 'Represents the output of a <code>PollForJobs</code> action.',
  },
)

export type PollForJobsOutput = Static<typeof PollForJobsOutputSchema>

export const MaxBatchSizeSchema = Type.Integer({ ref: 'MaxBatchSize', minimum: 1 })

export type MaxBatchSize = Static<typeof MaxBatchSizeSchema>

export const ActionConfigurationQueryableValueSchema = Type.String({
  ref: 'ActionConfigurationQueryableValue',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 50,
})

export type ActionConfigurationQueryableValue = Static<
  typeof ActionConfigurationQueryableValueSchema
>

export const QueryParamMapSchema = Type.Record(
  Type.String(),
  ActionConfigurationQueryableValueSchema,
  { ref: 'QueryParamMap', minProperties: 0, maxProperties: 1 },
)

export type QueryParamMap = Static<typeof QueryParamMapSchema>

export const PollForJobsInputSchema = Type.Object(
  {
    actionTypeId: Type.Intersect([
      ActionTypeIdSchema,
      Type.Any({ description: 'Represents information about an action type.' }),
    ]),
    maxBatchSize: Type.Optional(
      Type.Intersect([
        MaxBatchSizeSchema,
        Type.Any({ description: 'The maximum number of jobs to return in a poll for jobs call.' }),
      ]),
    ),
    queryParam: Type.Optional(
      Type.Intersect([
        QueryParamMapSchema,
        Type.Any({
          description:
            'A map of property names and values. For an action type with no queryable properties, this value must be null or an empty map. For an action type with a queryable property, you must supply that property as a key in the map. Only jobs whose action configuration matches the mapped value are returned.',
        }),
      ]),
    ),
  },
  {
    ref: 'PollForJobsInput',
    description: 'Represents the input of a <code>PollForJobs</code> action.',
  },
)

export type PollForJobsInput = Static<typeof PollForJobsInputSchema>

export const ClientIdSchema = Type.String({
  ref: 'ClientId',
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})

export type ClientId = Static<typeof ClientIdSchema>

export const ThirdPartyJobSchema = Type.Object(
  {
    clientId: Type.Optional(
      Type.Intersect([
        ClientIdSchema,
        Type.Any({
          description:
            'The <code>clientToken</code> portion of the <code>clientId</code> and <code>clientToken</code> pair used to verify that the calling entity is allowed access to the job and its details.',
        }),
      ]),
    ),
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier used to identify the job in CodePipeline.' }),
      ]),
    ),
  },
  {
    ref: 'ThirdPartyJob',
    description:
      'A response to a <code>PollForThirdPartyJobs</code> request returned by CodePipeline when there is a job to be worked on by a partner action.',
  },
)

export type ThirdPartyJob = Static<typeof ThirdPartyJobSchema>

export const ThirdPartyJobListSchema = Type.Array(ThirdPartyJobSchema, { ref: 'ThirdPartyJobList' })

export type ThirdPartyJobList = Static<typeof ThirdPartyJobListSchema>

export const PollForThirdPartyJobsOutputSchema = Type.Object(
  {
    jobs: Type.Optional(
      Type.Intersect([
        ThirdPartyJobListSchema,
        Type.Any({ description: 'Information about the jobs to take action on.' }),
      ]),
    ),
  },
  {
    ref: 'PollForThirdPartyJobsOutput',
    description: 'Represents the output of a <code>PollForThirdPartyJobs</code> action.',
  },
)

export type PollForThirdPartyJobsOutput = Static<typeof PollForThirdPartyJobsOutputSchema>

export const PollForThirdPartyJobsInputSchema = Type.Object(
  {
    actionTypeId: Type.Intersect([
      ActionTypeIdSchema,
      Type.Any({ description: 'Represents information about an action type.' }),
    ]),
    maxBatchSize: Type.Optional(
      Type.Intersect([
        MaxBatchSizeSchema,
        Type.Any({ description: 'The maximum number of jobs to return in a poll for jobs call.' }),
      ]),
    ),
  },
  {
    ref: 'PollForThirdPartyJobsInput',
    description: 'Represents the input of a <code>PollForThirdPartyJobs</code> action.',
  },
)

export type PollForThirdPartyJobsInput = Static<typeof PollForThirdPartyJobsInputSchema>

export const PutActionRevisionOutputSchema = Type.Object(
  {
    newRevision: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the artifact revision was previously used in an execution of the specified pipeline.',
        }),
      ]),
    ),
    pipelineExecutionId: Type.Optional(
      Type.Intersect([
        PipelineExecutionIdSchema,
        Type.Any({ description: 'The ID of the current workflow state of the pipeline.' }),
      ]),
    ),
  },
  {
    ref: 'PutActionRevisionOutput',
    description: 'Represents the output of a <code>PutActionRevision</code> action.',
  },
)

export type PutActionRevisionOutput = Static<typeof PutActionRevisionOutputSchema>

export const PutActionRevisionInputSchema = Type.Object(
  {
    pipelineName: Type.Intersect([
      PipelineNameSchema,
      Type.Any({
        description: 'The name of the pipeline that starts processing the revision to the source.',
      }),
    ]),
    stageName: Type.Intersect([
      StageNameSchema,
      Type.Any({
        description: 'The name of the stage that contains the action that acts on the revision.',
      }),
    ]),
    actionName: Type.Intersect([
      ActionNameSchema,
      Type.Any({ description: 'The name of the action that processes the revision.' }),
    ]),
    actionRevision: Type.Intersect([
      ActionRevisionSchema,
      Type.Any({
        description: 'Represents information about the version (or revision) of an action.',
      }),
    ]),
  },
  {
    ref: 'PutActionRevisionInput',
    description: 'Represents the input of a <code>PutActionRevision</code> action.',
  },
)

export type PutActionRevisionInput = Static<typeof PutActionRevisionInputSchema>

export const ActionNotFoundExceptionSchema = Type.Any({ ref: 'ActionNotFoundException' })

export type ActionNotFoundException = Static<typeof ActionNotFoundExceptionSchema>

export const PutApprovalResultOutputSchema = Type.Object(
  {
    approvedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The timestamp showing when the approval or rejection was submitted.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutApprovalResultOutput',
    description: 'Represents the output of a <code>PutApprovalResult</code> action.',
  },
)

export type PutApprovalResultOutput = Static<typeof PutApprovalResultOutputSchema>

export const ApprovalSummarySchema = Type.String({
  ref: 'ApprovalSummary',
  minLength: 0,
  maxLength: 512,
})

export type ApprovalSummary = Static<typeof ApprovalSummarySchema>

export const ApprovalStatusSchema = Type.Union(
  [Type.Literal('Approved'), Type.Literal('Rejected')],
  { ref: 'ApprovalStatus' },
)

export type ApprovalStatus = Static<typeof ApprovalStatusSchema>

export const ApprovalResultSchema = Type.Object(
  {
    summary: Type.Intersect([
      ApprovalSummarySchema,
      Type.Any({ description: 'The summary of the current status of the approval request.' }),
    ]),
    status: Type.Intersect([
      ApprovalStatusSchema,
      Type.Any({
        description: 'The response submitted by a reviewer assigned to an approval action request.',
      }),
    ]),
  },
  {
    ref: 'ApprovalResult',
    description: 'Represents information about the result of an approval request.',
  },
)

export type ApprovalResult = Static<typeof ApprovalResultSchema>

export const ApprovalTokenSchema = Type.String({
  ref: 'ApprovalToken',
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})

export type ApprovalToken = Static<typeof ApprovalTokenSchema>

export const PutApprovalResultInputSchema = Type.Object(
  {
    pipelineName: Type.Intersect([
      PipelineNameSchema,
      Type.Any({ description: 'The name of the pipeline that contains the action. ' }),
    ]),
    stageName: Type.Intersect([
      StageNameSchema,
      Type.Any({ description: 'The name of the stage that contains the action.' }),
    ]),
    actionName: Type.Intersect([
      ActionNameSchema,
      Type.Any({ description: 'The name of the action for which approval is requested.' }),
    ]),
    result: Type.Intersect([
      ApprovalResultSchema,
      Type.Any({ description: 'Represents information about the result of the approval request.' }),
    ]),
    token: Type.Intersect([
      ApprovalTokenSchema,
      Type.Any({
        description:
          'The system-generated token used to identify a unique approval request. The token for each open approval request can be obtained using the <a>GetPipelineState</a> action. It is used to validate that the approval request corresponding to this token is still valid.',
      }),
    ]),
  },
  {
    ref: 'PutApprovalResultInput',
    description: 'Represents the input of a <code>PutApprovalResult</code> action.',
  },
)

export type PutApprovalResultInput = Static<typeof PutApprovalResultInputSchema>

export const InvalidApprovalTokenExceptionSchema = Type.Any({
  ref: 'InvalidApprovalTokenException',
})

export type InvalidApprovalTokenException = Static<typeof InvalidApprovalTokenExceptionSchema>

export const ApprovalAlreadyCompletedExceptionSchema = Type.Any({
  ref: 'ApprovalAlreadyCompletedException',
})

export type ApprovalAlreadyCompletedException = Static<
  typeof ApprovalAlreadyCompletedExceptionSchema
>

export const FailureTypeSchema = Type.Union(
  [
    Type.Literal('JobFailed'),
    Type.Literal('ConfigurationError'),
    Type.Literal('PermissionError'),
    Type.Literal('RevisionOutOfSync'),
    Type.Literal('RevisionUnavailable'),
    Type.Literal('SystemUnavailable'),
  ],
  { ref: 'FailureType' },
)

export type FailureType = Static<typeof FailureTypeSchema>

export const FailureDetailsSchema = Type.Object(
  {
    type: Type.Intersect([
      FailureTypeSchema,
      Type.Any({ description: 'The type of the failure.' }),
    ]),
    message: Type.Intersect([
      MessageSchema,
      Type.Any({ description: 'The message about the failure.' }),
    ]),
    externalExecutionId: Type.Optional(
      Type.Intersect([
        ExecutionIdSchema,
        Type.Any({ description: 'The external ID of the run of the action that failed.' }),
      ]),
    ),
  },
  { ref: 'FailureDetails', description: 'Represents information about failure details.' },
)

export type FailureDetails = Static<typeof FailureDetailsSchema>

export const PutJobFailureResultInputSchema = Type.Object(
  {
    jobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The unique system-generated ID of the job that failed. This is the same ID returned from <code>PollForJobs</code>.',
      }),
    ]),
    failureDetails: Type.Intersect([
      FailureDetailsSchema,
      Type.Any({ description: 'The details about the failure of a job.' }),
    ]),
  },
  {
    ref: 'PutJobFailureResultInput',
    description: 'Represents the input of a <code>PutJobFailureResult</code> action.',
  },
)

export type PutJobFailureResultInput = Static<typeof PutJobFailureResultInputSchema>

export const InvalidJobStateExceptionSchema = Type.Any({ ref: 'InvalidJobStateException' })

export type InvalidJobStateException = Static<typeof InvalidJobStateExceptionSchema>

export const TimeSchema = Type.String({ ref: 'Time', format: 'date-time' })

export type Time = Static<typeof TimeSchema>

export const CurrentRevisionSchema = Type.Object(
  {
    revision: Type.Intersect([
      RevisionSchema,
      Type.Any({ description: 'The revision ID of the current version of an artifact.' }),
    ]),
    changeIdentifier: Type.Intersect([
      RevisionChangeIdentifierSchema,
      Type.Any({ description: 'The change identifier for the current revision.' }),
    ]),
    created: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            'The date and time when the most recent revision of the artifact was created, in timestamp format.',
        }),
      ]),
    ),
    revisionSummary: Type.Optional(
      Type.Intersect([
        RevisionSummarySchema,
        Type.Any({ description: 'The summary of the most recent revision of the artifact.' }),
      ]),
    ),
  },
  { ref: 'CurrentRevision', description: 'Represents information about a current revision.' },
)

export type CurrentRevision = Static<typeof CurrentRevisionSchema>

export const ExecutionDetailsSchema = Type.Object(
  {
    summary: Type.Optional(
      Type.Intersect([
        ExecutionSummarySchema,
        Type.Any({ description: 'The summary of the current status of the actions.' }),
      ]),
    ),
    externalExecutionId: Type.Optional(
      Type.Intersect([
        ExecutionIdSchema,
        Type.Any({
          description:
            'The system-generated unique ID of this action used to identify this job worker in any external systems, such as CodeDeploy.',
        }),
      ]),
    ),
    percentComplete: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of work completed on the action, represented on a scale of 0 to 100 percent.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExecutionDetails',
    description:
      'The details of the actions taken and results produced on an artifact as it passes through stages in the pipeline.',
  },
)

export type ExecutionDetails = Static<typeof ExecutionDetailsSchema>

export const PutJobSuccessResultInputSchema = Type.Object(
  {
    jobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The unique system-generated ID of the job that succeeded. This is the same ID returned from <code>PollForJobs</code>.',
      }),
    ]),
    currentRevision: Type.Optional(
      Type.Intersect([
        CurrentRevisionSchema,
        Type.Any({
          description:
            'The ID of the current revision of the artifact successfully worked on by the job.',
        }),
      ]),
    ),
    continuationToken: Type.Optional(
      Type.Intersect([
        ContinuationTokenSchema,
        Type.Any({
          description:
            'A token generated by a job worker, such as a CodeDeploy deployment ID, that a successful job provides to identify a custom action in progress. Future jobs use this token to identify the running instance of the action. It can be reused to return more information about the progress of the custom action. When the action is complete, no continuation token should be supplied.',
        }),
      ]),
    ),
    executionDetails: Type.Optional(
      Type.Intersect([
        ExecutionDetailsSchema,
        Type.Any({
          description:
            'The execution details of the successful job, such as the actions taken by the job worker.',
        }),
      ]),
    ),
    outputVariables: Type.Optional(
      Type.Intersect([
        OutputVariablesMapSchema,
        Type.Any({
          description:
            'Key-value pairs produced as output by a job worker that can be made available to a downstream action configuration. <code>outputVariables</code> can be included only when there is no continuation token on the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutJobSuccessResultInput',
    description: 'Represents the input of a <code>PutJobSuccessResult</code> action.',
  },
)

export type PutJobSuccessResultInput = Static<typeof PutJobSuccessResultInputSchema>

export const OutputVariablesSizeExceededExceptionSchema = Type.Any({
  ref: 'OutputVariablesSizeExceededException',
})

export type OutputVariablesSizeExceededException = Static<
  typeof OutputVariablesSizeExceededExceptionSchema
>

export const PutThirdPartyJobFailureResultInputSchema = Type.Object(
  {
    jobId: Type.Intersect([
      ThirdPartyJobIdSchema,
      Type.Any({
        description:
          'The ID of the job that failed. This is the same ID returned from <code>PollForThirdPartyJobs</code>.',
      }),
    ]),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'The clientToken portion of the clientId and clientToken pair used to verify that the calling entity is allowed access to the job and its details.',
      }),
    ]),
    failureDetails: Type.Intersect([
      FailureDetailsSchema,
      Type.Any({ description: 'Represents information about failure details.' }),
    ]),
  },
  {
    ref: 'PutThirdPartyJobFailureResultInput',
    description: 'Represents the input of a <code>PutThirdPartyJobFailureResult</code> action.',
  },
)

export type PutThirdPartyJobFailureResultInput = Static<
  typeof PutThirdPartyJobFailureResultInputSchema
>

export const PutThirdPartyJobSuccessResultInputSchema = Type.Object(
  {
    jobId: Type.Intersect([
      ThirdPartyJobIdSchema,
      Type.Any({
        description:
          'The ID of the job that successfully completed. This is the same ID returned from <code>PollForThirdPartyJobs</code>.',
      }),
    ]),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'The clientToken portion of the clientId and clientToken pair used to verify that the calling entity is allowed access to the job and its details.',
      }),
    ]),
    currentRevision: Type.Optional(
      Type.Intersect([
        CurrentRevisionSchema,
        Type.Any({ description: 'Represents information about a current revision.' }),
      ]),
    ),
    continuationToken: Type.Optional(
      Type.Intersect([
        ContinuationTokenSchema,
        Type.Any({
          description:
            'A token generated by a job worker, such as a CodeDeploy deployment ID, that a successful job provides to identify a partner action in progress. Future jobs use this token to identify the running instance of the action. It can be reused to return more information about the progress of the partner action. When the action is complete, no continuation token should be supplied.',
        }),
      ]),
    ),
    executionDetails: Type.Optional(
      Type.Intersect([
        ExecutionDetailsSchema,
        Type.Any({
          description:
            'The details of the actions taken and results produced on an artifact as it passes through stages in the pipeline. ',
        }),
      ]),
    ),
  },
  {
    ref: 'PutThirdPartyJobSuccessResultInput',
    description: 'Represents the input of a <code>PutThirdPartyJobSuccessResult</code> action.',
  },
)

export type PutThirdPartyJobSuccessResultInput = Static<
  typeof PutThirdPartyJobSuccessResultInputSchema
>

export const PutWebhookOutputSchema = Type.Object(
  {
    webhook: Type.Optional(
      Type.Intersect([
        ListWebhookItemSchema,
        Type.Any({
          description:
            'The detail returned from creating the webhook, such as the webhook name, webhook URL, and webhook ARN.',
        }),
      ]),
    ),
  },
  { ref: 'PutWebhookOutput' },
)

export type PutWebhookOutput = Static<typeof PutWebhookOutputSchema>

export const PutWebhookInputSchema = Type.Object(
  {
    webhook: Type.Intersect([
      WebhookDefinitionSchema,
      Type.Any({
        description:
          "The detail provided in an input file to create the webhook, such as the webhook name, the pipeline name, and the action name. Give the webhook a unique name that helps you identify it. You might name the webhook after the pipeline and action it targets so that you can easily recognize what it's used for later.",
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the webhook.' })]),
    ),
  },
  { ref: 'PutWebhookInput' },
)

export type PutWebhookInput = Static<typeof PutWebhookInputSchema>

export const InvalidWebhookFilterPatternExceptionSchema = Type.Any({
  ref: 'InvalidWebhookFilterPatternException',
})

export type InvalidWebhookFilterPatternException = Static<
  typeof InvalidWebhookFilterPatternExceptionSchema
>

export const InvalidWebhookAuthenticationParametersExceptionSchema = Type.Any({
  ref: 'InvalidWebhookAuthenticationParametersException',
})

export type InvalidWebhookAuthenticationParametersException = Static<
  typeof InvalidWebhookAuthenticationParametersExceptionSchema
>

export const RegisterWebhookWithThirdPartyOutputSchema = Type.Object(
  {},
  { ref: 'RegisterWebhookWithThirdPartyOutput' },
)

export type RegisterWebhookWithThirdPartyOutput = Static<
  typeof RegisterWebhookWithThirdPartyOutputSchema
>

export const RegisterWebhookWithThirdPartyInputSchema = Type.Object(
  {
    webhookName: Type.Optional(
      Type.Intersect([
        WebhookNameSchema,
        Type.Any({
          description:
            'The name of an existing webhook created with PutWebhook to register with a supported third party. ',
        }),
      ]),
    ),
  },
  { ref: 'RegisterWebhookWithThirdPartyInput' },
)

export type RegisterWebhookWithThirdPartyInput = Static<
  typeof RegisterWebhookWithThirdPartyInputSchema
>

export const RetryStageExecutionOutputSchema = Type.Object(
  {
    pipelineExecutionId: Type.Optional(
      Type.Intersect([
        PipelineExecutionIdSchema,
        Type.Any({ description: 'The ID of the current workflow execution in the failed stage.' }),
      ]),
    ),
  },
  {
    ref: 'RetryStageExecutionOutput',
    description: 'Represents the output of a <code>RetryStageExecution</code> action.',
  },
)

export type RetryStageExecutionOutput = Static<typeof RetryStageExecutionOutputSchema>

export const StageRetryModeSchema = Type.Literal('FAILED_ACTIONS', { ref: 'StageRetryMode' })

export type StageRetryMode = Static<typeof StageRetryModeSchema>

export const RetryStageExecutionInputSchema = Type.Object(
  {
    pipelineName: Type.Intersect([
      PipelineNameSchema,
      Type.Any({ description: 'The name of the pipeline that contains the failed stage.' }),
    ]),
    stageName: Type.Intersect([
      StageNameSchema,
      Type.Any({ description: 'The name of the failed stage to be retried.' }),
    ]),
    pipelineExecutionId: Type.Intersect([
      PipelineExecutionIdSchema,
      Type.Any({
        description:
          'The ID of the pipeline execution in the failed stage to be retried. Use the <a>GetPipelineState</a> action to retrieve the current pipelineExecutionId of the failed stage',
      }),
    ]),
    retryMode: Type.Intersect([
      StageRetryModeSchema,
      Type.Any({
        description:
          'The scope of the retry attempt. Currently, the only supported value is FAILED_ACTIONS.',
      }),
    ]),
  },
  {
    ref: 'RetryStageExecutionInput',
    description: 'Represents the input of a <code>RetryStageExecution</code> action.',
  },
)

export type RetryStageExecutionInput = Static<typeof RetryStageExecutionInputSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const StageNotRetryableExceptionSchema = Type.Any({ ref: 'StageNotRetryableException' })

export type StageNotRetryableException = Static<typeof StageNotRetryableExceptionSchema>

export const NotLatestPipelineExecutionExceptionSchema = Type.Any({
  ref: 'NotLatestPipelineExecutionException',
})

export type NotLatestPipelineExecutionException = Static<
  typeof NotLatestPipelineExecutionExceptionSchema
>

export const StartPipelineExecutionOutputSchema = Type.Object(
  {
    pipelineExecutionId: Type.Optional(
      Type.Intersect([
        PipelineExecutionIdSchema,
        Type.Any({
          description: 'The unique system-generated ID of the pipeline execution that was started.',
        }),
      ]),
    ),
  },
  {
    ref: 'StartPipelineExecutionOutput',
    description: 'Represents the output of a <code>StartPipelineExecution</code> action.',
  },
)

export type StartPipelineExecutionOutput = Static<typeof StartPipelineExecutionOutputSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 128,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const StartPipelineExecutionInputSchema = Type.Object(
  {
    name: Type.Intersect([
      PipelineNameSchema,
      Type.Any({ description: 'The name of the pipeline to start.' }),
    ]),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'The system-generated unique ID used to identify a unique execution request.',
        }),
      ]),
    ),
  },
  {
    ref: 'StartPipelineExecutionInput',
    description: 'Represents the input of a <code>StartPipelineExecution</code> action.',
  },
)

export type StartPipelineExecutionInput = Static<typeof StartPipelineExecutionInputSchema>

export const StopPipelineExecutionOutputSchema = Type.Object(
  {
    pipelineExecutionId: Type.Optional(
      Type.Intersect([
        PipelineExecutionIdSchema,
        Type.Any({
          description: 'The unique system-generated ID of the pipeline execution that was stopped.',
        }),
      ]),
    ),
  },
  { ref: 'StopPipelineExecutionOutput' },
)

export type StopPipelineExecutionOutput = Static<typeof StopPipelineExecutionOutputSchema>

export const StopPipelineExecutionInputSchema = Type.Object(
  {
    pipelineName: Type.Intersect([
      PipelineNameSchema,
      Type.Any({ description: 'The name of the pipeline to stop.' }),
    ]),
    pipelineExecutionId: Type.Intersect([
      PipelineExecutionIdSchema,
      Type.Any({
        description:
          'The ID of the pipeline execution to be stopped in the current stage. Use the <code>GetPipelineState</code> action to retrieve the current pipelineExecutionId.',
      }),
    ]),
    abandon: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Use this option to stop the pipeline execution by abandoning, rather than finishing, in-progress actions.</p> <note> <p>This option can lead to failed or out-of-sequence tasks.</p> </note>',
        }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        StopPipelineExecutionReasonSchema,
        Type.Any({
          description:
            'Use this option to enter comments, such as the reason the pipeline was stopped.',
        }),
      ]),
    ),
  },
  { ref: 'StopPipelineExecutionInput' },
)

export type StopPipelineExecutionInput = Static<typeof StopPipelineExecutionInputSchema>

export const PipelineExecutionNotStoppableExceptionSchema = Type.Any({
  ref: 'PipelineExecutionNotStoppableException',
})

export type PipelineExecutionNotStoppableException = Static<
  typeof PipelineExecutionNotStoppableExceptionSchema
>

export const DuplicatedStopRequestExceptionSchema = Type.Any({
  ref: 'DuplicatedStopRequestException',
})

export type DuplicatedStopRequestException = Static<typeof DuplicatedStopRequestExceptionSchema>

export const TagResourceOutputSchema = Type.Object({}, { ref: 'TagResourceOutput' })

export type TagResourceOutput = Static<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the resource you want to add tags to.',
      }),
    ]),
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags you want to modify or add to the resource.' }),
    ]),
  },
  { ref: 'TagResourceInput' },
)

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = Type.Object({}, { ref: 'UntagResourceOutput' })

export type UntagResourceOutput = Static<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceInputSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description: ' The Amazon Resource Name (ARN) of the resource to remove tags from.',
      }),
    ]),
    tagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The list of keys for the tags to be removed from the resource.' }),
    ]),
  },
  { ref: 'UntagResourceInput' },
)

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

export const UpdateActionTypeInputSchema = Type.Object(
  {
    actionType: Type.Intersect([
      ActionTypeDeclarationSchema,
      Type.Any({ description: 'The action type definition for the action type to be updated.' }),
    ]),
  },
  { ref: 'UpdateActionTypeInput' },
)

export type UpdateActionTypeInput = Static<typeof UpdateActionTypeInputSchema>

export const RequestFailedExceptionSchema = Type.Any({ ref: 'RequestFailedException' })

export type RequestFailedException = Static<typeof RequestFailedExceptionSchema>

export const UpdatePipelineOutputSchema = Type.Object(
  {
    pipeline: Type.Optional(
      Type.Intersect([
        PipelineDeclarationSchema,
        Type.Any({ description: 'The structure of the updated pipeline.' }),
      ]),
    ),
  },
  {
    ref: 'UpdatePipelineOutput',
    description: 'Represents the output of an <code>UpdatePipeline</code> action.',
  },
)

export type UpdatePipelineOutput = Static<typeof UpdatePipelineOutputSchema>

export const UpdatePipelineInputSchema = Type.Object(
  {
    pipeline: Type.Intersect([
      PipelineDeclarationSchema,
      Type.Any({ description: 'The name of the pipeline to be updated.' }),
    ]),
  },
  {
    ref: 'UpdatePipelineInput',
    description: 'Represents the input of an <code>UpdatePipeline</code> action.',
  },
)

export type UpdatePipelineInput = Static<typeof UpdatePipelineInputSchema>

export const PropertyDescriptionSchema = Type.String({
  ref: 'PropertyDescription',
  minLength: 1,
  maxLength: 250,
})

export type PropertyDescription = Static<typeof PropertyDescriptionSchema>

export const ActionTypePropertySchema = Type.Object(
  {
    name: Type.Intersect([
      ActionConfigurationKeySchema,
      Type.Any({ description: 'The property name that is displayed to users.' }),
    ]),
    optional: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Whether the configuration property is an optional value.' }),
    ]),
    key: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Whether the configuration property is a key.' }),
    ]),
    noEcho: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Whether to omit the field value entered by the customer in the log. If <code>true</code>, the value is not saved in CloudTrail logs for the action execution.',
      }),
    ]),
    queryable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates that the property is used with polling. An action type can have up to one queryable property. If it has one, that property must be both required and not secret.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        PropertyDescriptionSchema,
        Type.Any({ description: 'The description of the property that is displayed to users.' }),
      ]),
    ),
  },
  {
    ref: 'ActionTypeProperty',
    description:
      'Represents information about each property specified in the action configuration, such as the description and key name that display for the customer using the action type.',
  },
)

export type ActionTypeProperty = Static<typeof ActionTypePropertySchema>

export const ActionTypePropertiesSchema = Type.Array(ActionTypePropertySchema, {
  ref: 'ActionTypeProperties',
  maxItems: 10,
})

export type ActionTypeProperties = Static<typeof ActionTypePropertiesSchema>

export const OutputVariablesKeySchema = Type.String({
  ref: 'OutputVariablesKey',
  pattern: '[A-Za-z0-9@\\-_]+',
})

export type OutputVariablesKey = Static<typeof OutputVariablesKeySchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
