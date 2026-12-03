import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const JobStatusSchema = type(
  "'Created' | 'Queued' | 'Dispatched' | 'InProgress' | 'TimedOut' | 'Succeeded' | 'Failed'",
)

export type JobStatus = typeof JobStatusSchema.infer

export const AcknowledgeJobOutputSchema = type({
  'status?': type(JobStatusSchema).and(
    type('unknown').describe('Whether the job worker has received the specified job.'),
  ),
}).describe('Represents the output of an AcknowledgeJob action.')

export type AcknowledgeJobOutput = typeof AcknowledgeJobOutputSchema.infer

export const JobIdSchema = type('string').and(
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/,
)

export type JobId = typeof JobIdSchema.infer

export const NonceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type Nonce = typeof NonceSchema.infer

export const AcknowledgeJobInputSchema = type({
  jobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The unique system-generated ID of the job for which you want to confirm receipt.',
    ),
  ),
  nonce: type(NonceSchema).and(
    type('unknown').describe(
      'A system-generated random number that CodePipeline uses to ensure that the job is being worked on by only one job worker. Get this number from the response of the <a>PollForJobs</a> request that returned this job.',
    ),
  ),
}).describe('Represents the input of an AcknowledgeJob action.')

export type AcknowledgeJobInput = typeof AcknowledgeJobInputSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const InvalidNonceExceptionSchema = type('unknown')

export type InvalidNonceException = typeof InvalidNonceExceptionSchema.infer

export const JobNotFoundExceptionSchema = type('unknown')

export type JobNotFoundException = typeof JobNotFoundExceptionSchema.infer

export const AcknowledgeThirdPartyJobOutputSchema = type({
  'status?': type(JobStatusSchema).and(
    type('unknown').describe('The status information for the third party job, if any.'),
  ),
}).describe('Represents the output of an AcknowledgeThirdPartyJob action.')

export type AcknowledgeThirdPartyJobOutput = typeof AcknowledgeThirdPartyJobOutputSchema.infer

export const ThirdPartyJobIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ThirdPartyJobId = typeof ThirdPartyJobIdSchema.infer

export const ClientTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ClientToken = typeof ClientTokenSchema.infer

export const AcknowledgeThirdPartyJobInputSchema = type({
  jobId: type(ThirdPartyJobIdSchema).and(
    type('unknown').describe('The unique system-generated ID of the job.'),
  ),
  nonce: type(NonceSchema).and(
    type('unknown').describe(
      'A system-generated random number that CodePipeline uses to ensure that the job is being worked on by only one job worker. Get this number from the response to a <a>GetThirdPartyJobDetails</a> request.',
    ),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'The clientToken portion of the clientId and clientToken pair used to verify that the calling entity is allowed access to the job and its details.',
    ),
  ),
}).describe('Represents the input of an AcknowledgeThirdPartyJob action.')

export type AcknowledgeThirdPartyJobInput = typeof AcknowledgeThirdPartyJobInputSchema.infer

export const InvalidClientTokenExceptionSchema = type('unknown')

export type InvalidClientTokenException = typeof InvalidClientTokenExceptionSchema.infer

export const ActionCategorySchema = type(
  "'Source' | 'Build' | 'Deploy' | 'Test' | 'Invoke' | 'Approval'",
)

export type ActionCategory = typeof ActionCategorySchema.infer

export const ActionOwnerSchema = type("'AWS' | 'ThirdParty' | 'Custom'")

export type ActionOwner = typeof ActionOwnerSchema.infer

export const ActionProviderSchema = type('string')
  .and(/[0-9A-Za-z_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))

export type ActionProvider = typeof ActionProviderSchema.infer

export const VersionSchema = type('string')
  .and(/[0-9A-Za-z_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'))

export type Version = typeof VersionSchema.infer

export const ActionTypeIdSchema = type({
  category: type(ActionCategorySchema).and(
    type('unknown').describe(
      '<p>A category defines what kind of action can be taken in the stage, and constrains the provider type for the action. Valid categories are limited to one of the following values. </p> <ul> <li> <p>Source</p> </li> <li> <p>Build</p> </li> <li> <p>Test</p> </li> <li> <p>Deploy</p> </li> <li> <p>Invoke</p> </li> <li> <p>Approval</p> </li> </ul>',
    ),
  ),
  owner: type(ActionOwnerSchema).and(
    type('unknown').describe(
      'The creator of the action being called. There are three valid values for the <code>Owner</code> field in the action category section within your pipeline structure: <code>AWS</code>, <code>ThirdParty</code>, and <code>Custom</code>. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html#actions-valid-providers">Valid Action Types and Providers in CodePipeline</a>.',
    ),
  ),
  provider: type(ActionProviderSchema).and(
    type('unknown').describe(
      'The provider of the service being called by the action. Valid providers are determined by the action category. For example, an action in the Deploy category type might have a provider of CodeDeploy, which would be specified as <code>CodeDeploy</code>. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html#actions-valid-providers">Valid Action Types and Providers in CodePipeline</a>.',
    ),
  ),
  version: type(VersionSchema).and(
    type('unknown').describe('A string that describes the action version.'),
  ),
}).describe('Represents information about an action type.')

export type ActionTypeId = typeof ActionTypeIdSchema.infer

export const UrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Url = typeof UrlSchema.infer

export const UrlTemplateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type UrlTemplate = typeof UrlTemplateSchema.infer

export const ActionTypeSettingsSchema = type({
  'thirdPartyConfigurationUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'The URL of a sign-up page where users can sign up for an external service and perform initial configuration of the action provided by that service.',
    ),
  ),
  'entityUrlTemplate?': type(UrlTemplateSchema).and(
    type('unknown').describe(
      'The URL returned to the CodePipeline console that provides a deep link to the resources of the external system, such as the configuration page for a CodeDeploy deployment group. This link is provided as part of the action display in the pipeline.',
    ),
  ),
  'executionUrlTemplate?': type(UrlTemplateSchema).and(
    type('unknown').describe(
      'The URL returned to the CodePipeline console that contains a link to the top-level landing page for the external system, such as the console page for CodeDeploy. This link is shown on the pipeline view page in the CodePipeline console and provides a link to the execution entity of the external action.',
    ),
  ),
  'revisionUrlTemplate?': type(UrlTemplateSchema).and(
    type('unknown').describe(
      'The URL returned to the CodePipeline console that contains a link to the page where customers can update or change the configuration of the external action.',
    ),
  ),
}).describe('Returns information about the settings for an action type.')

export type ActionTypeSettings = typeof ActionTypeSettingsSchema.infer

export const ActionConfigurationKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type ActionConfigurationKey = typeof ActionConfigurationKeySchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))

export type Description = typeof DescriptionSchema.infer

export const ActionConfigurationPropertyTypeSchema = type("'String' | 'Number' | 'Boolean'")

export type ActionConfigurationPropertyType = typeof ActionConfigurationPropertyTypeSchema.infer

export const ActionConfigurationPropertySchema = type({
  name: type(ActionConfigurationKeySchema).and(
    type('unknown').describe('The name of the action configuration property.'),
  ),
  required: type(BooleanSchema).and(
    type('unknown').describe('Whether the configuration property is a required value.'),
  ),
  key: type(BooleanSchema).and(
    type('unknown').describe('Whether the configuration property is a key.'),
  ),
  secret: type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether the configuration property is secret. Secrets are hidden from all calls except for <code>GetJobDetails</code>, <code>GetThirdPartyJobDetails</code>, <code>PollForJobs</code>, and <code>PollForThirdPartyJobs</code>.</p> <p>When updating a pipeline, passing * * * * * without changing any other values of the action preserves the previous value of the secret.</p>',
    ),
  ),
  'queryable?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates that the property is used with <code>PollForJobs</code>. When creating a custom action, an action can have up to one queryable property. If it has one, that property must be both required and not secret.</p> <p>If you create a pipeline with a custom action type, and that custom action contains a queryable property, the value for that configuration property is subject to other restrictions. The value must be less than or equal to twenty (20) characters. The value can contain only alphanumeric characters, underscores, and hyphens.</p>',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'The description of the action configuration property that is displayed to users.',
    ),
  ),
  'type?': type(ActionConfigurationPropertyTypeSchema).and(
    type('unknown').describe('The type of the configuration property.'),
  ),
}).describe('Represents information about an action configuration property.')

export type ActionConfigurationProperty = typeof ActionConfigurationPropertySchema.infer

export const ActionConfigurationPropertyListSchema = type(
  type(ActionConfigurationPropertySchema).array(),
).and(type('unknown[] <= 10'))

export type ActionConfigurationPropertyList = typeof ActionConfigurationPropertyListSchema.infer

export const MinimumArtifactCountSchema = type('number.integer >= 0 & number.integer <= 5')

export type MinimumArtifactCount = typeof MinimumArtifactCountSchema.infer

export const MaximumArtifactCountSchema = type('number.integer >= 0 & number.integer <= 5')

export type MaximumArtifactCount = typeof MaximumArtifactCountSchema.infer

export const ArtifactDetailsSchema = type({
  minimumCount: type(MinimumArtifactCountSchema).and(
    type('unknown').describe('The minimum number of artifacts allowed for the action type.'),
  ),
  maximumCount: type(MaximumArtifactCountSchema).and(
    type('unknown').describe('The maximum number of artifacts allowed for the action type.'),
  ),
}).describe('Returns information about the details of an artifact.')

export type ArtifactDetails = typeof ArtifactDetailsSchema.infer

export const ActionTypeSchema = type({
  id: type(ActionTypeIdSchema).and(
    type('unknown').describe('Represents information about an action type.'),
  ),
  'settings?': type(ActionTypeSettingsSchema).and(
    type('unknown').describe('The settings for the action type.'),
  ),
  'actionConfigurationProperties?': type(ActionConfigurationPropertyListSchema).and(
    type('unknown').describe('The configuration properties for the action type.'),
  ),
  inputArtifactDetails: type(ArtifactDetailsSchema).and(
    type('unknown').describe(
      'The details of the input artifact for the action, such as its commit ID.',
    ),
  ),
  outputArtifactDetails: type(ArtifactDetailsSchema).and(
    type('unknown').describe(
      'The details of the output artifact of the action, such as its commit ID.',
    ),
  ),
}).describe('Returns information about the details of an action type.')

export type ActionType = typeof ActionTypeSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  key: type(TagKeySchema).and(type('unknown').describe("The tag's key.")),
  value: type(TagValueSchema).and(type('unknown').describe("The tag's value.")),
}).describe('A tag is a key-value pair that is used to manage the resource.')

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const CreateCustomActionTypeOutputSchema = type({
  actionType: type(ActionTypeSchema).and(
    type('unknown').describe('Returns information about the details of an action type.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Specifies the tags applied to the custom action.'),
  ),
}).describe('Represents the output of a <code>CreateCustomActionType</code> operation.')

export type CreateCustomActionTypeOutput = typeof CreateCustomActionTypeOutputSchema.infer

export const CreateCustomActionTypeInputSchema = type({
  category: type(ActionCategorySchema).and(
    type('unknown').describe(
      'The category of the custom action, such as a build action or a test action.',
    ),
  ),
  provider: type(ActionProviderSchema).and(
    type('unknown').describe(
      'The provider of the service used in the custom action, such as CodeDeploy.',
    ),
  ),
  version: type(VersionSchema).and(
    type('unknown').describe('The version identifier of the custom action.'),
  ),
  'settings?': type(ActionTypeSettingsSchema).and(
    type('unknown').describe('URLs that provide users information about this custom action.'),
  ),
  'configurationProperties?': type(ActionConfigurationPropertyListSchema).and(
    type('unknown').describe(
      '<p>The configuration properties for the custom action.</p> <note> <p>You can refer to a name in the configuration properties of the custom action within the URL templates by following the format of {Config:name}, as long as the configuration property is both required and not secret. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/how-to-create-custom-action.html">Create a Custom Action for a Pipeline</a>.</p> </note>',
    ),
  ),
  inputArtifactDetails: type(ArtifactDetailsSchema).and(
    type('unknown').describe(
      'The details of the input artifact for the action, such as its commit ID.',
    ),
  ),
  outputArtifactDetails: type(ArtifactDetailsSchema).and(
    type('unknown').describe(
      'The details of the output artifact of the action, such as its commit ID.',
    ),
  ),
  'tags?': type(TagListSchema).and(type('unknown').describe('The tags for the custom action.')),
}).describe('Represents the input of a CreateCustomActionType operation.')

export type CreateCustomActionTypeInput = typeof CreateCustomActionTypeInputSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const InvalidTagsExceptionSchema = type('unknown')

export type InvalidTagsException = typeof InvalidTagsExceptionSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const PipelineNameSchema = type('string')
  .and(/[A-Za-z0-9.@\-_]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type PipelineName = typeof PipelineNameSchema.infer

export const RoleArnSchema = type('string')
  .and(/arn:aws(-[\w]+)*:iam::[0-9]{12}:role\/.*/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const ArtifactStoreTypeSchema = type("'S3'")

export type ArtifactStoreType = typeof ArtifactStoreTypeSchema.infer

export const ArtifactStoreLocationSchema = type('string')
  .and(/[a-zA-Z0-9\-\.]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type ArtifactStoreLocation = typeof ArtifactStoreLocationSchema.infer

export const EncryptionKeyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))

export type EncryptionKeyId = typeof EncryptionKeyIdSchema.infer

export const EncryptionKeyTypeSchema = type("'KMS'")

export type EncryptionKeyType = typeof EncryptionKeyTypeSchema.infer

export const EncryptionKeySchema = type({
  id: type(EncryptionKeyIdSchema).and(
    type('unknown').describe(
      '<p>The ID used to identify the key. For an Amazon Web Services KMS key, you can use the key ID, the key ARN, or the alias ARN.</p> <note> <p>Aliases are recognized only in the account that created the KMS key. For cross-account actions, you can only use the key ID or key ARN to identify the key. Cross-account actions involve using the role from the other account (AccountB), so specifying the key ID will use the key from the other account (AccountB).</p> </note>',
    ),
  ),
  type: type(EncryptionKeyTypeSchema).and(
    type('unknown').describe(
      "The type of encryption key, such as an Amazon Web Services KMS key. When creating or updating a pipeline, the value must be set to 'KMS'.",
    ),
  ),
}).describe(
  'Represents information about the key used to encrypt data in the artifact store, such as an Amazon Web Services Key Management Service (Key Management Service) key.',
)

export type EncryptionKey = typeof EncryptionKeySchema.infer

export const ArtifactStoreSchema = type({
  type: type(ArtifactStoreTypeSchema).and(
    type('unknown').describe('The type of the artifact store, such as S3.'),
  ),
  location: type(ArtifactStoreLocationSchema).and(
    type('unknown').describe(
      'The S3 bucket used for storing the artifacts for a pipeline. You can specify the name of an S3 bucket but not a folder in the bucket. A folder to contain the pipeline artifacts is created for you based on the name of the pipeline. You can use any S3 bucket in the same Amazon Web Services Region as the pipeline to store your pipeline artifacts.',
    ),
  ),
  'encryptionKey?': type(EncryptionKeySchema).and(
    type('unknown').describe(
      'The encryption key used to encrypt the data in the artifact store, such as an Amazon Web Services Key Management Service key. If this is undefined, the default key for Amazon S3 is used.',
    ),
  ),
}).describe(
  '<p>The S3 bucket where artifacts for the pipeline are stored.</p> <note> <p>You must include either <code>artifactStore</code> or <code>artifactStores</code> in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use <code>artifactStores</code>.</p> </note>',
)

export type ArtifactStore = typeof ArtifactStoreSchema.infer

export const ArtifactStoreMapSchema = type({ '[string]': ArtifactStoreSchema })

export type ArtifactStoreMap = typeof ArtifactStoreMapSchema.infer

export const StageNameSchema = type('string')
  .and(/[A-Za-z0-9.@\-_]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type StageName = typeof StageNameSchema.infer

export const BlockerNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type BlockerName = typeof BlockerNameSchema.infer

export const BlockerTypeSchema = type("'Schedule'")

export type BlockerType = typeof BlockerTypeSchema.infer

export const BlockerDeclarationSchema = type({
  name: type(BlockerNameSchema).and(type('unknown').describe('Reserved for future use.')),
  type: type(BlockerTypeSchema).and(type('unknown').describe('Reserved for future use.')),
}).describe('Reserved for future use.')

export type BlockerDeclaration = typeof BlockerDeclarationSchema.infer

export const StageBlockerDeclarationListSchema = type(BlockerDeclarationSchema).array()

export type StageBlockerDeclarationList = typeof StageBlockerDeclarationListSchema.infer

export const ActionNameSchema = type('string')
  .and(/[A-Za-z0-9.@\-_]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ActionName = typeof ActionNameSchema.infer

export const ActionRunOrderSchema = type('number.integer >= 1 & number.integer <= 999')

export type ActionRunOrder = typeof ActionRunOrderSchema.infer

export const ActionConfigurationValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type ActionConfigurationValue = typeof ActionConfigurationValueSchema.infer

export const ActionConfigurationMapSchema = type({ '[string]': ActionConfigurationValueSchema })

export type ActionConfigurationMap = typeof ActionConfigurationMapSchema.infer

export const ArtifactNameSchema = type('string')
  .and(/[a-zA-Z0-9_\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ArtifactName = typeof ArtifactNameSchema.infer

export const OutputArtifactSchema = type({
  name: type(ArtifactNameSchema).and(
    type('unknown').describe(
      '<p>The name of the output of an artifact, such as "My App".</p> <p>The input artifact of an action must exactly match the output artifact declared in a preceding action, but the input artifact does not have to be the next action in strict sequence from the action that provided the output artifact. Actions in parallel can declare different output artifacts, which are in turn consumed by different following actions.</p> <p>Output artifact names must be unique within a pipeline.</p>',
    ),
  ),
}).describe('Represents information about the output of an action.')

export type OutputArtifact = typeof OutputArtifactSchema.infer

export const OutputArtifactListSchema = type(OutputArtifactSchema).array()

export type OutputArtifactList = typeof OutputArtifactListSchema.infer

export const InputArtifactSchema = type({
  name: type(ArtifactNameSchema).and(
    type('unknown').describe(
      '<p>The name of the artifact to be worked on (for example, "My App").</p> <p>Artifacts are the files that are worked on by actions in the pipeline. See the action configuration for each action for details about artifact parameters. For example, the S3 source action input artifact is a file name (or file path), and the files are generally provided as a ZIP file. Example artifact name: SampleApp_Windows.zip</p> <p>The input artifact of an action must exactly match the output artifact declared in a preceding action, but the input artifact does not have to be the next action in strict sequence from the action that provided the output artifact. Actions in parallel can declare different output artifacts, which are in turn consumed by different following actions.</p>',
    ),
  ),
}).describe(
  'Represents information about an artifact to be worked on, such as a test or build artifact.',
)

export type InputArtifact = typeof InputArtifactSchema.infer

export const InputArtifactListSchema = type(InputArtifactSchema).array()

export type InputArtifactList = typeof InputArtifactListSchema.infer

export const AWSRegionNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type AWSRegionName = typeof AWSRegionNameSchema.infer

export const ActionNamespaceSchema = type('string')
  .and(/[A-Za-z0-9@\-_]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ActionNamespace = typeof ActionNamespaceSchema.infer

export const ActionDeclarationSchema = type({
  name: type(ActionNameSchema).and(type('unknown').describe("The action declaration's name.")),
  actionTypeId: type(ActionTypeIdSchema).and(
    type('unknown').describe('Specifies the action type and the provider of the action.'),
  ),
  'runOrder?': type(ActionRunOrderSchema).and(
    type('unknown').describe('The order in which actions are run.'),
  ),
  'configuration?': type(ActionConfigurationMapSchema).and(
    type('unknown').describe(
      '<p>The action\'s configuration. These are key-value pairs that specify input values for an action. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html#action-requirements">Action Structure Requirements in CodePipeline</a>. For the list of configuration properties for the CloudFormation action type in CodePipeline, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/continuous-delivery-codepipeline-action-reference.html">Configuration Properties Reference</a> in the <i>CloudFormation User Guide</i>. For template snippets with examples, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/continuous-delivery-codepipeline-parameter-override-functions.html">Using Parameter Override Functions with CodePipeline Pipelines</a> in the <i>CloudFormation User Guide</i>.</p> <p>The values can be represented in either JSON or YAML format. For example, the JSON configuration item format is as follows: </p> <p> <i>JSON:</i> </p> <p> <code>"Configuration" : { Key : Value },</code> </p>',
    ),
  ),
  'outputArtifacts?': type(OutputArtifactListSchema).and(
    type('unknown').describe(
      'The name or ID of the result of the action declaration, such as a test or build artifact.',
    ),
  ),
  'inputArtifacts?': type(InputArtifactListSchema).and(
    type('unknown').describe(
      'The name or ID of the artifact consumed by the action, such as a test or build artifact.',
    ),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM service role that performs the declared action. This is assumed through the roleArn for the pipeline.',
    ),
  ),
  'region?': type(AWSRegionNameSchema).and(
    type('unknown').describe(
      "The action declaration's Amazon Web Services Region, such as us-east-1.",
    ),
  ),
  'namespace?': type(ActionNamespaceSchema).and(
    type('unknown').describe(
      'The variable namespace associated with the action. All variables produced as output by this action fall under this namespace.',
    ),
  ),
}).describe('Represents information about an action declaration.')

export type ActionDeclaration = typeof ActionDeclarationSchema.infer

export const StageActionDeclarationListSchema = type(ActionDeclarationSchema).array()

export type StageActionDeclarationList = typeof StageActionDeclarationListSchema.infer

export const StageDeclarationSchema = type({
  name: type(StageNameSchema).and(type('unknown').describe('The name of the stage.')),
  'blockers?': type(StageBlockerDeclarationListSchema).and(
    type('unknown').describe('Reserved for future use.'),
  ),
  actions: type(StageActionDeclarationListSchema).and(
    type('unknown').describe('The actions included in a stage.'),
  ),
}).describe('Represents information about a stage and its definition.')

export type StageDeclaration = typeof StageDeclarationSchema.infer

export const PipelineStageDeclarationListSchema = type(StageDeclarationSchema).array()

export type PipelineStageDeclarationList = typeof PipelineStageDeclarationListSchema.infer

export const PipelineVersionSchema = type('number.integer >= 1')

export type PipelineVersion = typeof PipelineVersionSchema.infer

export const PipelineDeclarationSchema = type({
  name: type(PipelineNameSchema).and(type('unknown').describe('The name of the pipeline.')),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for CodePipeline to use to either perform actions with no <code>actionRoleArn</code>, or to use to assume roles for actions with an <code>actionRoleArn</code>.',
    ),
  ),
  'artifactStore?': type(ArtifactStoreSchema).and(
    type('unknown').describe(
      '<p>Represents information about the S3 bucket where artifacts are stored for the pipeline.</p> <note> <p>You must include either <code>artifactStore</code> or <code>artifactStores</code> in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use <code>artifactStores</code>.</p> </note>',
    ),
  ),
  'artifactStores?': type(ArtifactStoreMapSchema).and(
    type('unknown').describe(
      '<p>A mapping of <code>artifactStore</code> objects and their corresponding Amazon Web Services Regions. There must be an artifact store for the pipeline Region and for each cross-region action in the pipeline.</p> <note> <p>You must include either <code>artifactStore</code> or <code>artifactStores</code> in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use <code>artifactStores</code>.</p> </note>',
    ),
  ),
  stages: type(PipelineStageDeclarationListSchema).and(
    type('unknown').describe('The stage in which to perform the action.'),
  ),
  'version?': type(PipelineVersionSchema).and(
    type('unknown').describe(
      'The version number of the pipeline. A new pipeline always has a version number of 1. This number is incremented when a pipeline is updated.',
    ),
  ),
}).describe('Represents the structure of actions and stages to be performed in the pipeline.')

export type PipelineDeclaration = typeof PipelineDeclarationSchema.infer

export const CreatePipelineOutputSchema = type({
  'pipeline?': type(PipelineDeclarationSchema).and(
    type('unknown').describe(
      'Represents the structure of actions and stages to be performed in the pipeline. ',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Specifies the tags applied to the pipeline.'),
  ),
}).describe('Represents the output of a <code>CreatePipeline</code> action.')

export type CreatePipelineOutput = typeof CreatePipelineOutputSchema.infer

export const CreatePipelineInputSchema = type({
  pipeline: type(PipelineDeclarationSchema).and(
    type('unknown').describe(
      'Represents the structure of actions and stages to be performed in the pipeline. ',
    ),
  ),
  'tags?': type(TagListSchema).and(type('unknown').describe('The tags for the pipeline.')),
}).describe('Represents the input of a <code>CreatePipeline</code> action.')

export type CreatePipelineInput = typeof CreatePipelineInputSchema.infer

export const PipelineNameInUseExceptionSchema = type('unknown')

export type PipelineNameInUseException = typeof PipelineNameInUseExceptionSchema.infer

export const InvalidStageDeclarationExceptionSchema = type('unknown')

export type InvalidStageDeclarationException = typeof InvalidStageDeclarationExceptionSchema.infer

export const InvalidActionDeclarationExceptionSchema = type('unknown')

export type InvalidActionDeclarationException = typeof InvalidActionDeclarationExceptionSchema.infer

export const InvalidBlockerDeclarationExceptionSchema = type('unknown')

export type InvalidBlockerDeclarationException =
  typeof InvalidBlockerDeclarationExceptionSchema.infer

export const InvalidStructureExceptionSchema = type('unknown')

export type InvalidStructureException = typeof InvalidStructureExceptionSchema.infer

export const DeleteCustomActionTypeInputSchema = type({
  category: type(ActionCategorySchema).and(
    type('unknown').describe(
      'The category of the custom action that you want to delete, such as source or deploy.',
    ),
  ),
  provider: type(ActionProviderSchema).and(
    type('unknown').describe(
      'The provider of the service used in the custom action, such as CodeDeploy.',
    ),
  ),
  version: type(VersionSchema).and(
    type('unknown').describe('The version of the custom action to delete.'),
  ),
}).describe(
  'Represents the input of a <code>DeleteCustomActionType</code> operation. The custom action will be marked as deleted.',
)

export type DeleteCustomActionTypeInput = typeof DeleteCustomActionTypeInputSchema.infer

export const DeletePipelineInputSchema = type({
  name: type(PipelineNameSchema).and(
    type('unknown').describe('The name of the pipeline to be deleted.'),
  ),
}).describe('Represents the input of a <code>DeletePipeline</code> action.')

export type DeletePipelineInput = typeof DeletePipelineInputSchema.infer

export const DeleteWebhookOutputSchema = type({})

export type DeleteWebhookOutput = typeof DeleteWebhookOutputSchema.infer

export const WebhookNameSchema = type('string')
  .and(/[A-Za-z0-9.@\-_]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type WebhookName = typeof WebhookNameSchema.infer

export const DeleteWebhookInputSchema = type({
  name: type(WebhookNameSchema).and(
    type('unknown').describe('The name of the webhook you want to delete.'),
  ),
})

export type DeleteWebhookInput = typeof DeleteWebhookInputSchema.infer

export const DeregisterWebhookWithThirdPartyOutputSchema = type({})

export type DeregisterWebhookWithThirdPartyOutput =
  typeof DeregisterWebhookWithThirdPartyOutputSchema.infer

export const DeregisterWebhookWithThirdPartyInputSchema = type({
  'webhookName?': type(WebhookNameSchema).and(
    type('unknown').describe('The name of the webhook you want to deregister.'),
  ),
})

export type DeregisterWebhookWithThirdPartyInput =
  typeof DeregisterWebhookWithThirdPartyInputSchema.infer

export const WebhookNotFoundExceptionSchema = type('unknown')

export type WebhookNotFoundException = typeof WebhookNotFoundExceptionSchema.infer

export const StageTransitionTypeSchema = type("'Inbound' | 'Outbound'")

export type StageTransitionType = typeof StageTransitionTypeSchema.infer

export const DisabledReasonSchema = type('string')
  .and(/[a-zA-Z0-9!@ \(\)\.\*\?\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type DisabledReason = typeof DisabledReasonSchema.infer

export const DisableStageTransitionInputSchema = type({
  pipelineName: type(PipelineNameSchema).and(
    type('unknown').describe(
      'The name of the pipeline in which you want to disable the flow of artifacts from one stage to another.',
    ),
  ),
  stageName: type(StageNameSchema).and(
    type('unknown').describe(
      'The name of the stage where you want to disable the inbound or outbound transition of artifacts.',
    ),
  ),
  transitionType: type(StageTransitionTypeSchema).and(
    type('unknown').describe(
      'Specifies whether artifacts are prevented from transitioning into the stage and being processed by the actions in that stage (inbound), or prevented from transitioning from the stage after they have been processed by the actions in that stage (outbound).',
    ),
  ),
  reason: type(DisabledReasonSchema).and(
    type('unknown').describe(
      'The reason given to the user that a stage is disabled, such as waiting for manual approval or manual tests. This message is displayed in the pipeline console UI.',
    ),
  ),
}).describe('Represents the input of a <code>DisableStageTransition</code> action.')

export type DisableStageTransitionInput = typeof DisableStageTransitionInputSchema.infer

export const PipelineNotFoundExceptionSchema = type('unknown')

export type PipelineNotFoundException = typeof PipelineNotFoundExceptionSchema.infer

export const StageNotFoundExceptionSchema = type('unknown')

export type StageNotFoundException = typeof StageNotFoundExceptionSchema.infer

export const EnableStageTransitionInputSchema = type({
  pipelineName: type(PipelineNameSchema).and(
    type('unknown').describe(
      'The name of the pipeline in which you want to enable the flow of artifacts from one stage to another.',
    ),
  ),
  stageName: type(StageNameSchema).and(
    type('unknown').describe(
      'The name of the stage where you want to enable the transition of artifacts, either into the stage (inbound) or from that stage to the next stage (outbound).',
    ),
  ),
  transitionType: type(StageTransitionTypeSchema).and(
    type('unknown').describe(
      'Specifies whether artifacts are allowed to enter the stage and be processed by the actions in that stage (inbound) or whether already processed artifacts are allowed to transition to the next stage (outbound).',
    ),
  ),
}).describe('Represents the input of an <code>EnableStageTransition</code> action.')

export type EnableStageTransitionInput = typeof EnableStageTransitionInputSchema.infer

export const ActionTypeDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ActionTypeDescription = typeof ActionTypeDescriptionSchema.infer

export const LambdaFunctionArnSchema = type('string')
  .and(/arn:aws(-[\w]+)*:lambda:.+:[0-9]{12}:function:.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type LambdaFunctionArn = typeof LambdaFunctionArnSchema.infer

export const LambdaExecutorConfigurationSchema = type({
  lambdaFunctionArn: type(LambdaFunctionArnSchema).and(
    type('unknown').describe('The ARN of the Lambda function used by the action engine.'),
  ),
}).describe(
  'Details about the configuration for the <code>Lambda</code> action engine, or executor.',
)

export type LambdaExecutorConfiguration = typeof LambdaExecutorConfigurationSchema.infer

export const AccountIdSchema = type('string').and(/[0-9]{12}/)

export type AccountId = typeof AccountIdSchema.infer

export const PollingAccountListSchema = type(type(AccountIdSchema).array()).and(
  type('1 <= unknown[] <= 1000'),
)

export type PollingAccountList = typeof PollingAccountListSchema.infer

export const ServicePrincipalSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ServicePrincipal = typeof ServicePrincipalSchema.infer

export const PollingServicePrincipalListSchema = type(type(ServicePrincipalSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type PollingServicePrincipalList = typeof PollingServicePrincipalListSchema.infer

export const JobWorkerExecutorConfigurationSchema = type({
  'pollingAccounts?': type(PollingAccountListSchema).and(
    type('unknown').describe(
      'The accounts in which the job worker is configured and might poll for jobs as part of the action execution.',
    ),
  ),
  'pollingServicePrincipals?': type(PollingServicePrincipalListSchema).and(
    type('unknown').describe(
      'The service Principals in which the job worker is configured and might poll for jobs as part of the action execution.',
    ),
  ),
}).describe(
  'Details about the polling configuration for the <code>JobWorker</code> action engine, or executor.',
)

export type JobWorkerExecutorConfiguration = typeof JobWorkerExecutorConfigurationSchema.infer

export const ExecutorConfigurationSchema = type({
  'lambdaExecutorConfiguration?': type(LambdaExecutorConfigurationSchema).and(
    type('unknown').describe('Details about the <code>Lambda</code> executor of the action type.'),
  ),
  'jobWorkerExecutorConfiguration?': type(JobWorkerExecutorConfigurationSchema).and(
    type('unknown').describe(
      'Details about the <code>JobWorker</code> executor of the action type.',
    ),
  ),
}).describe(
  'The action engine, or executor, related to the supported integration model used to create and update the action type. The available executor types are <code>Lambda</code> and <code>JobWorker</code>.',
)

export type ExecutorConfiguration = typeof ExecutorConfigurationSchema.infer

export const ExecutorTypeSchema = type("'JobWorker' | 'Lambda'")

export type ExecutorType = typeof ExecutorTypeSchema.infer

export const PolicyStatementsTemplateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PolicyStatementsTemplate = typeof PolicyStatementsTemplateSchema.infer

export const JobTimeoutSchema = type('number.integer >= 60 & number.integer <= 43200')

export type JobTimeout = typeof JobTimeoutSchema.infer

export const ActionTypeExecutorSchema = type({
  configuration: type(ExecutorConfigurationSchema).and(
    type('unknown').describe(
      'The action configuration properties for the action type. These properties are specified in the action definition when the action type is created.',
    ),
  ),
  type: type(ExecutorTypeSchema).and(
    type('unknown').describe(
      'The integration model used to create and update the action type, <code>Lambda</code> or <code>JobWorker</code>. ',
    ),
  ),
  'policyStatementsTemplate?': type(PolicyStatementsTemplateSchema).and(
    type('unknown').describe(
      '<p>The policy statement that specifies the permissions in the CodePipeline customer account that are needed to successfully run an action.</p> <p>To grant permission to another account, specify the account ID as the Principal, a domain-style identifier defined by the service, for example <code>codepipeline.amazonaws.com</code>.</p> <note> <p>The size of the passed JSON policy document cannot exceed 2048 characters.</p> </note>',
    ),
  ),
  'jobTimeout?': type(JobTimeoutSchema).and(
    type('unknown').describe(
      'The timeout in seconds for the job. An action execution can have multiple jobs. This is the timeout for a single job, not the entire action execution.',
    ),
  ),
}).describe(
  'The action engine, or executor, for an action type created for a provider, where the action is to be used by customers of the provider. The action engine is associated with the model used to create and update the action, such as the Lambda integration model.',
)

export type ActionTypeExecutor = typeof ActionTypeExecutorSchema.infer

export const ActionTypeOwnerSchema = type('string').and(/AWS|ThirdParty/)

export type ActionTypeOwner = typeof ActionTypeOwnerSchema.infer

export const ActionTypeIdentifierSchema = type({
  category: type(ActionCategorySchema).and(
    type('unknown').describe(
      '<p>Defines what kind of action can be taken in the stage, one of the following:</p> <ul> <li> <p> <code>Source</code> </p> </li> <li> <p> <code>Build</code> </p> </li> <li> <p> <code>Test</code> </p> </li> <li> <p> <code>Deploy</code> </p> </li> <li> <p> <code>Approval</code> </p> </li> <li> <p> <code>Invoke</code> </p> </li> </ul>',
    ),
  ),
  owner: type(ActionTypeOwnerSchema).and(
    type('unknown').describe(
      'The creator of the action type being called: <code>AWS</code> or <code>ThirdParty</code>.',
    ),
  ),
  provider: type(ActionProviderSchema).and(
    type('unknown').describe(
      'The provider of the action type being called. The provider name is supplied when the action type is created.',
    ),
  ),
  version: type(VersionSchema).and(
    type('unknown').describe('A string that describes the action type version.'),
  ),
}).describe('Specifies the category, owner, provider, and version of the action type.')

export type ActionTypeIdentifier = typeof ActionTypeIdentifierSchema.infer

export const MinimumActionTypeArtifactCountSchema = type(
  'number.integer >= 0 & number.integer <= 10',
)

export type MinimumActionTypeArtifactCount = typeof MinimumActionTypeArtifactCountSchema.infer

export const MaximumActionTypeArtifactCountSchema = type(
  'number.integer >= 0 & number.integer <= 10',
)

export type MaximumActionTypeArtifactCount = typeof MaximumActionTypeArtifactCountSchema.infer

export const ActionTypeArtifactDetailsSchema = type({
  minimumCount: type(MinimumActionTypeArtifactCountSchema).and(
    type('unknown').describe(
      'The minimum number of artifacts that can be used with the action type. For example, you should specify a minimum and maximum of zero input artifacts for an action type with a category of <code>source</code>.',
    ),
  ),
  maximumCount: type(MaximumActionTypeArtifactCountSchema).and(
    type('unknown').describe(
      'The maximum number of artifacts that can be used with the actiontype. For example, you should specify a minimum and maximum of zero input artifacts for an action type with a category of <code>source</code>.',
    ),
  ),
}).describe(
  'Information about parameters for artifacts associated with the action type, such as the minimum and maximum artifacts allowed.',
)

export type ActionTypeArtifactDetails = typeof ActionTypeArtifactDetailsSchema.infer

export const AllowedAccountSchema = type('string').and(/[0-9]{12}|\*/)

export type AllowedAccount = typeof AllowedAccountSchema.infer

export const AllowedAccountsSchema = type(type(AllowedAccountSchema).array()).and(
  type('1 <= unknown[] <= 1000'),
)

export type AllowedAccounts = typeof AllowedAccountsSchema.infer

export const ActionTypePermissionsSchema = type({
  allowedAccounts: type(AllowedAccountsSchema).and(
    type('unknown').describe(
      'A list of Amazon Web Services account IDs with access to use the action type in their pipelines.',
    ),
  ),
}).describe('Details identifying the users with permissions to use the action type.')

export type ActionTypePermissions = typeof ActionTypePermissionsSchema.infer

export const ActionTypeUrlsSchema = type({
  'configurationUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'The URL returned to the CodePipeline console that contains a link to the page where customers can configure the external action.',
    ),
  ),
  'entityUrlTemplate?': type(UrlTemplateSchema).and(
    type('unknown').describe(
      'The URL returned to the CodePipeline console that provides a deep link to the resources of the external system, such as a status page. This link is provided as part of the action display in the pipeline.',
    ),
  ),
  'executionUrlTemplate?': type(UrlTemplateSchema).and(
    type('unknown').describe(
      'The link to an execution page for the action type in progress. For example, for a CodeDeploy action, this link is shown on the pipeline view page in the CodePipeline console, and it links to a CodeDeploy status page.',
    ),
  ),
  'revisionUrlTemplate?': type(UrlTemplateSchema).and(
    type('unknown').describe(
      'The URL returned to the CodePipeline console that contains a link to the page where customers can update or change the configuration of the external action.',
    ),
  ),
}).describe(
  'Returns information about URLs for web pages that display to customers as links on the pipeline view, such as an external configuration page for the action type.',
)

export type ActionTypeUrls = typeof ActionTypeUrlsSchema.infer

export const ActionTypeDeclarationSchema = type({
  'description?': type(ActionTypeDescriptionSchema).and(
    type('unknown').describe('The description for the action type to be updated.'),
  ),
  executor: type(ActionTypeExecutorSchema).and(
    type('unknown').describe(
      'Information about the executor for an action type that was created with any supported integration model.',
    ),
  ),
  id: type(ActionTypeIdentifierSchema).and(
    type('unknown').describe(
      'The action category, owner, provider, and version of the action type to be updated.',
    ),
  ),
  inputArtifactDetails: type(ActionTypeArtifactDetailsSchema).and(
    type('unknown').describe(
      'Details for the artifacts, such as application files, to be worked on by the action. For example, the minimum and maximum number of input artifacts allowed.',
    ),
  ),
  outputArtifactDetails: type(ActionTypeArtifactDetailsSchema).and(
    type('unknown').describe(
      'Details for the output artifacts, such as a built application, that are the result of the action. For example, the minimum and maximum number of output artifacts allowed.',
    ),
  ),
  'permissions?': type(ActionTypePermissionsSchema).and(
    type('unknown').describe(
      'Details identifying the accounts with permissions to use the action type.',
    ),
  ),
  'properties?': type('unknown').describe('The properties of the action type to be updated.'),
  'urls?': type(ActionTypeUrlsSchema).and(
    type('unknown').describe('The links associated with the action type to be updated.'),
  ),
}).describe(
  'The parameters for the action type definition that are provided when the action type is created or updated.',
)

export type ActionTypeDeclaration = typeof ActionTypeDeclarationSchema.infer

export const GetActionTypeOutputSchema = type({
  'actionType?': type(ActionTypeDeclarationSchema).and(
    type('unknown').describe(
      'The action type information for the requested action type, such as the action type ID.',
    ),
  ),
})

export type GetActionTypeOutput = typeof GetActionTypeOutputSchema.infer

export const GetActionTypeInputSchema = type({
  category: type(ActionCategorySchema).and(
    type('unknown').describe(
      '<p>Defines what kind of action can be taken in the stage. The following are the valid values:</p> <ul> <li> <p> <code>Source</code> </p> </li> <li> <p> <code>Build</code> </p> </li> <li> <p> <code>Test</code> </p> </li> <li> <p> <code>Deploy</code> </p> </li> <li> <p> <code>Approval</code> </p> </li> <li> <p> <code>Invoke</code> </p> </li> </ul>',
    ),
  ),
  owner: type(ActionTypeOwnerSchema).and(
    type('unknown').describe(
      'The creator of an action type that was created with any supported integration model. There are two valid values: <code>AWS</code> and <code>ThirdParty</code>.',
    ),
  ),
  provider: type(ActionProviderSchema).and(
    type('unknown').describe(
      'The provider of the action type being called. The provider name is specified when the action type is created.',
    ),
  ),
  version: type(VersionSchema).and(
    type('unknown').describe('A string that describes the action type version.'),
  ),
})

export type GetActionTypeInput = typeof GetActionTypeInputSchema.infer

export const ActionTypeNotFoundExceptionSchema = type('unknown')

export type ActionTypeNotFoundException = typeof ActionTypeNotFoundExceptionSchema.infer

export const ActionConfigurationSchema = type({
  'configuration?': type(ActionConfigurationMapSchema).and(
    type('unknown').describe('The configuration data for the action.'),
  ),
}).describe('Represents information about an action configuration.')

export type ActionConfiguration = typeof ActionConfigurationSchema.infer

export const StageContextSchema = type({
  'name?': type(StageNameSchema).and(type('unknown').describe('The name of the stage.')),
}).describe('Represents information about a stage to a job worker.')

export type StageContext = typeof StageContextSchema.infer

export const ActionExecutionIdSchema = type('string')

export type ActionExecutionId = typeof ActionExecutionIdSchema.infer

export const ActionContextSchema = type({
  'name?': type(ActionNameSchema).and(
    type('unknown').describe('The name of the action in the context of a job.'),
  ),
  'actionExecutionId?': type(ActionExecutionIdSchema).and(
    type('unknown').describe(
      "The system-generated unique ID that corresponds to an action's execution.",
    ),
  ),
}).describe('Represents the context of an action in the stage of a pipeline to a job worker.')

export type ActionContext = typeof ActionContextSchema.infer

export const PipelineArnSchema = type('string').and(/arn:aws(-[\w]+)*:codepipeline:.+:[0-9]{12}:.+/)

export type PipelineArn = typeof PipelineArnSchema.infer

export const PipelineExecutionIdSchema = type('string').and(
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/,
)

export type PipelineExecutionId = typeof PipelineExecutionIdSchema.infer

export const PipelineContextSchema = type({
  'pipelineName?': type(PipelineNameSchema).and(
    type('unknown').describe(
      'The name of the pipeline. This is a user-specified value. Pipeline names must be unique across all pipeline names under an Amazon Web Services account.',
    ),
  ),
  'stage?': type(StageContextSchema).and(type('unknown').describe('The stage of the pipeline.')),
  'action?': type(ActionContextSchema).and(
    type('unknown').describe(
      'The context of an action to a job worker in the stage of a pipeline.',
    ),
  ),
  'pipelineArn?': type(PipelineArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the pipeline.'),
  ),
  'pipelineExecutionId?': type(PipelineExecutionIdSchema).and(
    type('unknown').describe('The execution ID of the pipeline.'),
  ),
}).describe(
  '<p>Represents information about a pipeline to a job worker.</p> <note> <p>PipelineContext contains <code>pipelineArn</code> and <code>pipelineExecutionId</code> for custom action jobs. The <code>pipelineArn</code> and <code>pipelineExecutionId</code> fields are not populated for ThirdParty action jobs.</p> </note>',
)

export type PipelineContext = typeof PipelineContextSchema.infer

export const RevisionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters'))

export type Revision = typeof RevisionSchema.infer

export const ArtifactLocationTypeSchema = type("'S3'")

export type ArtifactLocationType = typeof ArtifactLocationTypeSchema.infer

export const S3BucketNameSchema = type('string')

export type S3BucketName = typeof S3BucketNameSchema.infer

export const S3ObjectKeySchema = type('string')

export type S3ObjectKey = typeof S3ObjectKeySchema.infer

export const S3ArtifactLocationSchema = type({
  bucketName: type(S3BucketNameSchema).and(type('unknown').describe('The name of the S3 bucket.')),
  objectKey: type(S3ObjectKeySchema).and(
    type('unknown').describe(
      'The key of the object in the S3 bucket, which uniquely identifies the object in the bucket.',
    ),
  ),
}).describe('The location of the S3 bucket that contains a revision.')

export type S3ArtifactLocation = typeof S3ArtifactLocationSchema.infer

export const ArtifactLocationSchema = type({
  'type?': type(ArtifactLocationTypeSchema).and(
    type('unknown').describe('The type of artifact in the location.'),
  ),
  's3Location?': type(S3ArtifactLocationSchema).and(
    type('unknown').describe('The S3 bucket that contains the artifact.'),
  ),
}).describe('Represents information about the location of an artifact.')

export type ArtifactLocation = typeof ArtifactLocationSchema.infer

export const ArtifactSchema = type({
  'name?': type(ArtifactNameSchema).and(type('unknown').describe("The artifact's name.")),
  'revision?': type(RevisionSchema).and(
    type('unknown').describe(
      "The artifact's revision ID. Depending on the type of object, this could be a commit ID (GitHub) or a revision ID (Amazon S3).",
    ),
  ),
  'location?': type(ArtifactLocationSchema).and(
    type('unknown').describe('The location of an artifact.'),
  ),
}).describe(
  'Artifacts are the files that are worked on by actions in the pipeline. See the action configuration for each action for details about artifact parameters. For example, the S3 source action artifact is a file name (or file path), and the files are generally provided as a ZIP file. Example artifact name: SampleApp_Windows.zip',
)

export type Artifact = typeof ArtifactSchema.infer

export const ArtifactListSchema = type(ArtifactSchema).array()

export type ArtifactList = typeof ArtifactListSchema.infer

export const AccessKeyIdSchema = type('string')

export type AccessKeyId = typeof AccessKeyIdSchema.infer

export const SecretAccessKeySchema = type('string')

export type SecretAccessKey = typeof SecretAccessKeySchema.infer

export const SessionTokenSchema = type('string')

export type SessionToken = typeof SessionTokenSchema.infer

export const AWSSessionCredentialsSchema = type({
  accessKeyId: type(AccessKeyIdSchema).and(
    type('unknown').describe('The access key for the session.'),
  ),
  secretAccessKey: type(SecretAccessKeySchema).and(
    type('unknown').describe('The secret access key for the session.'),
  ),
  sessionToken: type(SessionTokenSchema).and(
    type('unknown').describe('The token for the session.'),
  ),
}).describe(
  'Represents an Amazon Web Services session credentials object. These credentials are temporary credentials that are issued by Amazon Web Services Secure Token Service (STS). They can be used to access input and output artifacts in the S3 bucket used to store artifact for the pipeline in CodePipeline.',
)

export type AWSSessionCredentials = typeof AWSSessionCredentialsSchema.infer

export const ContinuationTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ContinuationToken = typeof ContinuationTokenSchema.infer

export const JobDataSchema = type({
  'actionTypeId?': type(ActionTypeIdSchema).and(
    type('unknown').describe('Represents information about an action type.'),
  ),
  'actionConfiguration?': type(ActionConfigurationSchema).and(
    type('unknown').describe('Represents information about an action configuration.'),
  ),
  'pipelineContext?': type(PipelineContextSchema).and(
    type('unknown').describe(
      '<p>Represents information about a pipeline to a job worker.</p> <note> <p>Includes <code>pipelineArn</code> and <code>pipelineExecutionId</code> for custom jobs.</p> </note>',
    ),
  ),
  'inputArtifacts?': type(ArtifactListSchema).and(
    type('unknown').describe('The artifact supplied to the job.'),
  ),
  'outputArtifacts?': type(ArtifactListSchema).and(
    type('unknown').describe('The output of the job.'),
  ),
  'artifactCredentials?': type(AWSSessionCredentialsSchema).and(
    type('unknown').describe(
      'Represents an Amazon Web Services session credentials object. These credentials are temporary credentials that are issued by Amazon Web Services Secure Token Service (STS). They can be used to access input and output artifacts in the S3 bucket used to store artifacts for the pipeline in CodePipeline.',
    ),
  ),
  'continuationToken?': type(ContinuationTokenSchema).and(
    type('unknown').describe(
      'A system-generated token, such as a deployment ID, required by a job to continue the job asynchronously.',
    ),
  ),
  'encryptionKey?': type(EncryptionKeySchema).and(
    type('unknown').describe(
      'Represents information about the key used to encrypt data in the artifact store, such as an KMS key. ',
    ),
  ),
}).describe(
  'Represents other information about a job required for a job worker to complete the job.',
)

export type JobData = typeof JobDataSchema.infer

export const JobDetailsSchema = type({
  'id?': type(JobIdSchema).and(
    type('unknown').describe('The unique system-generated ID of the job.'),
  ),
  'data?': type(JobDataSchema).and(
    type('unknown').describe(
      'Represents other information about a job required for a job worker to complete the job. ',
    ),
  ),
  'accountId?': type(AccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID associated with the job.'),
  ),
}).describe('Represents information about the details of a job.')

export type JobDetails = typeof JobDetailsSchema.infer

export const GetJobDetailsOutputSchema = type({
  'jobDetails?': type(JobDetailsSchema).and(
    type('unknown').describe(
      '<p>The details of the job.</p> <note> <p>If AWSSessionCredentials is used, a long-running job can call <code>GetJobDetails</code> again to obtain new credentials.</p> </note>',
    ),
  ),
}).describe('Represents the output of a <code>GetJobDetails</code> action.')

export type GetJobDetailsOutput = typeof GetJobDetailsOutputSchema.infer

export const GetJobDetailsInputSchema = type({
  jobId: type(JobIdSchema).and(
    type('unknown').describe('The unique system-generated ID for the job.'),
  ),
}).describe('Represents the input of a <code>GetJobDetails</code> action.')

export type GetJobDetailsInput = typeof GetJobDetailsInputSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const PipelineMetadataSchema = type({
  'pipelineArn?': type(PipelineArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the pipeline.'),
  ),
  'created?': type(TimestampSchema).and(
    type('unknown').describe('The date and time the pipeline was created, in timestamp format.'),
  ),
  'updated?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time the pipeline was last updated, in timestamp format.',
    ),
  ),
  'pollingDisabledAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that polling for source changes (periodic checks) was stopped for the pipeline, in timestamp format. You can migrate (update) a polling pipeline to use event-based change detection. For example, for a pipeline with a CodeCommit source, we recommend you migrate (update) your pipeline to use CloudWatch Events. To learn more, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/update-change-detection.html">Migrate polling pipelines to use event-based change detection</a> in the CodePipeline User Guide.',
    ),
  ),
}).describe('Information about a pipeline.')

export type PipelineMetadata = typeof PipelineMetadataSchema.infer

export const GetPipelineOutputSchema = type({
  'pipeline?': type(PipelineDeclarationSchema).and(
    type('unknown').describe(
      'Represents the structure of actions and stages to be performed in the pipeline. ',
    ),
  ),
  'metadata?': type(PipelineMetadataSchema).and(
    type('unknown').describe(
      'Represents the pipeline metadata information returned as part of the output of a <code>GetPipeline</code> action.',
    ),
  ),
}).describe('Represents the output of a <code>GetPipeline</code> action.')

export type GetPipelineOutput = typeof GetPipelineOutputSchema.infer

export const GetPipelineInputSchema = type({
  name: type(PipelineNameSchema).and(
    type('unknown').describe(
      'The name of the pipeline for which you want to get information. Pipeline names must be unique in an Amazon Web Services account.',
    ),
  ),
  'version?': type(PipelineVersionSchema).and(
    type('unknown').describe(
      'The version number of the pipeline. If you do not specify a version, defaults to the current version.',
    ),
  ),
}).describe('Represents the input of a <code>GetPipeline</code> action.')

export type GetPipelineInput = typeof GetPipelineInputSchema.infer

export const PipelineVersionNotFoundExceptionSchema = type('unknown')

export type PipelineVersionNotFoundException = typeof PipelineVersionNotFoundExceptionSchema.infer

export const PipelineExecutionStatusSchema = type(
  "'Cancelled' | 'InProgress' | 'Stopped' | 'Stopping' | 'Succeeded' | 'Superseded' | 'Failed'",
)

export type PipelineExecutionStatus = typeof PipelineExecutionStatusSchema.infer

export const PipelineExecutionStatusSummarySchema = type('string')

export type PipelineExecutionStatusSummary = typeof PipelineExecutionStatusSummarySchema.infer

export const RevisionChangeIdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type RevisionChangeIdentifier = typeof RevisionChangeIdentifierSchema.infer

export const RevisionSummarySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RevisionSummary = typeof RevisionSummarySchema.infer

export const ArtifactRevisionSchema = type({
  'name?': type(ArtifactNameSchema).and(
    type('unknown').describe(
      'The name of an artifact. This name might be system-generated, such as "MyApp", or defined by the user when an action is created.',
    ),
  ),
  'revisionId?': type(RevisionSchema).and(
    type('unknown').describe('The revision ID of the artifact.'),
  ),
  'revisionChangeIdentifier?': type(RevisionChangeIdentifierSchema).and(
    type('unknown').describe(
      'An additional identifier for a revision, such as a commit date or, for artifacts stored in Amazon S3 buckets, the ETag value.',
    ),
  ),
  'revisionSummary?': type(RevisionSummarySchema).and(
    type('unknown').describe(
      'Summary information about the most recent revision of the artifact. For GitHub and CodeCommit repositories, the commit message. For Amazon S3 buckets or actions, the user-provided content of a <code>codepipeline-artifact-revision-summary</code> key specified in the object metadata.',
    ),
  ),
  'created?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when the most recent revision of the artifact was created, in timestamp format.',
    ),
  ),
  'revisionUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'The commit ID for the artifact revision. For artifacts stored in GitHub or CodeCommit repositories, the commit ID is linked to a commit details page.',
    ),
  ),
}).describe('Represents revision details of an artifact. ')

export type ArtifactRevision = typeof ArtifactRevisionSchema.infer

export const ArtifactRevisionListSchema = type(ArtifactRevisionSchema).array()

export type ArtifactRevisionList = typeof ArtifactRevisionListSchema.infer

export const PipelineExecutionSchema = type({
  'pipelineName?': type(PipelineNameSchema).and(
    type('unknown').describe('The name of the pipeline with the specified pipeline execution.'),
  ),
  'pipelineVersion?': type(PipelineVersionSchema).and(
    type('unknown').describe(
      'The version number of the pipeline with the specified pipeline execution.',
    ),
  ),
  'pipelineExecutionId?': type(PipelineExecutionIdSchema).and(
    type('unknown').describe('The ID of the pipeline execution.'),
  ),
  'status?': type(PipelineExecutionStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the pipeline execution.</p> <ul> <li> <p>Cancelled: The pipeline’s definition was updated before the pipeline execution could be completed.</p> </li> <li> <p>InProgress: The pipeline execution is currently running.</p> </li> <li> <p>Stopped: The pipeline execution was manually stopped. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-executions-stopped">Stopped Executions</a>.</p> </li> <li> <p>Stopping: The pipeline execution received a request to be manually stopped. Depending on the selected stop mode, the execution is either completing or abandoning in-progress actions. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-executions-stopped">Stopped Executions</a>.</p> </li> <li> <p>Succeeded: The pipeline execution was completed successfully. </p> </li> <li> <p>Superseded: While this pipeline execution was waiting for the next stage to be completed, a newer pipeline execution advanced and continued through the pipeline instead. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-superseded">Superseded Executions</a>.</p> </li> <li> <p>Failed: The pipeline execution was not completed successfully.</p> </li> </ul>',
    ),
  ),
  'statusSummary?': type(PipelineExecutionStatusSummarySchema).and(
    type('unknown').describe(
      'A summary that contains a description of the pipeline execution status.',
    ),
  ),
  'artifactRevisions?': type(ArtifactRevisionListSchema).and(
    type('unknown').describe(
      'A list of <code>ArtifactRevision</code> objects included in a pipeline execution.',
    ),
  ),
}).describe('Represents information about an execution of a pipeline.')

export type PipelineExecution = typeof PipelineExecutionSchema.infer

export const GetPipelineExecutionOutputSchema = type({
  'pipelineExecution?': type(PipelineExecutionSchema).and(
    type('unknown').describe('Represents information about the execution of a pipeline.'),
  ),
}).describe('Represents the output of a <code>GetPipelineExecution</code> action.')

export type GetPipelineExecutionOutput = typeof GetPipelineExecutionOutputSchema.infer

export const GetPipelineExecutionInputSchema = type({
  pipelineName: type(PipelineNameSchema).and(
    type('unknown').describe(
      'The name of the pipeline about which you want to get execution details.',
    ),
  ),
  pipelineExecutionId: type(PipelineExecutionIdSchema).and(
    type('unknown').describe(
      'The ID of the pipeline execution about which you want to get execution details.',
    ),
  ),
}).describe('Represents the input of a <code>GetPipelineExecution</code> action.')

export type GetPipelineExecutionInput = typeof GetPipelineExecutionInputSchema.infer

export const PipelineExecutionNotFoundExceptionSchema = type('unknown')

export type PipelineExecutionNotFoundException =
  typeof PipelineExecutionNotFoundExceptionSchema.infer

export const StageExecutionStatusSchema = type(
  "'Cancelled' | 'InProgress' | 'Failed' | 'Stopped' | 'Stopping' | 'Succeeded'",
)

export type StageExecutionStatus = typeof StageExecutionStatusSchema.infer

export const StageExecutionSchema = type({
  pipelineExecutionId: type(PipelineExecutionIdSchema).and(
    type('unknown').describe('The ID of the pipeline execution associated with the stage.'),
  ),
  status: type(StageExecutionStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the stage, or for a completed stage, the last status of the stage.</p> <note> <p>A status of cancelled means that the pipeline’s definition was updated before the stage execution could be completed.</p> </note>',
    ),
  ),
}).describe('Represents information about the run of a stage.')

export type StageExecution = typeof StageExecutionSchema.infer

export const EnabledSchema = type('boolean')

export type Enabled = typeof EnabledSchema.infer

export const LastChangedBySchema = type('string')

export type LastChangedBy = typeof LastChangedBySchema.infer

export const LastChangedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastChangedAt = typeof LastChangedAtSchema.infer

export const TransitionStateSchema = type({
  'enabled?': type(EnabledSchema).and(
    type('unknown').describe(
      'Whether the transition between stages is enabled (true) or disabled (false).',
    ),
  ),
  'lastChangedBy?': type(LastChangedBySchema).and(
    type('unknown').describe('The ID of the user who last changed the transition state.'),
  ),
  'lastChangedAt?': type(LastChangedAtSchema).and(
    type('unknown').describe('The timestamp when the transition state was last changed.'),
  ),
  'disabledReason?': type(DisabledReasonSchema).and(
    type('unknown').describe(
      'The user-specified reason why the transition between two stages of a pipeline was disabled.',
    ),
  ),
}).describe(
  'Represents information about the state of transitions between one stage and another stage.',
)

export type TransitionState = typeof TransitionStateSchema.infer

export const ActionRevisionSchema = type({
  revisionId: type(RevisionSchema).and(
    type('unknown').describe(
      'The system-generated unique ID that identifies the revision number of the action.',
    ),
  ),
  revisionChangeId: type(RevisionChangeIdentifierSchema).and(
    type('unknown').describe(
      'The unique identifier of the change that set the state to this revision (for example, a deployment ID or timestamp).',
    ),
  ),
  created: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when the most recent version of the action was created, in timestamp format.',
    ),
  ),
}).describe('Represents information about the version (or revision) of an action.')

export type ActionRevision = typeof ActionRevisionSchema.infer

export const ActionExecutionStatusSchema = type(
  "'InProgress' | 'Abandoned' | 'Succeeded' | 'Failed'",
)

export type ActionExecutionStatus = typeof ActionExecutionStatusSchema.infer

export const ExecutionSummarySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ExecutionSummary = typeof ExecutionSummarySchema.infer

export const ActionExecutionTokenSchema = type('string')

export type ActionExecutionToken = typeof ActionExecutionTokenSchema.infer

export const LastUpdatedBySchema = type('string')

export type LastUpdatedBy = typeof LastUpdatedBySchema.infer

export const ExecutionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters'))

export type ExecutionId = typeof ExecutionIdSchema.infer

export const PercentageSchema = type('number.integer >= 0 & number.integer <= 100')

export type Percentage = typeof PercentageSchema.infer

export const CodeSchema = type('string')

export type Code = typeof CodeSchema.infer

export const MessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))

export type Message = typeof MessageSchema.infer

export const ErrorDetailsSchema = type({
  'code?': type(CodeSchema).and(
    type('unknown').describe('The system ID or number code of the error.'),
  ),
  'message?': type(MessageSchema).and(type('unknown').describe('The text of the error message.')),
}).describe('Represents information about an error in CodePipeline.')

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const ActionExecutionSchema = type({
  'actionExecutionId?': type(ActionExecutionIdSchema).and(
    type('unknown').describe(
      '<p>ID of the workflow action execution in the current stage. Use the <a>GetPipelineState</a> action to retrieve the current action execution details of the current stage.</p> <note> <p>For older executions, this field might be empty. The action execution ID is available for executions run on or after March 2020.</p> </note>',
    ),
  ),
  'status?': type(ActionExecutionStatusSchema).and(
    type('unknown').describe(
      'The status of the action, or for a completed action, the last status of the action.',
    ),
  ),
  'summary?': type(ExecutionSummarySchema).and(
    type('unknown').describe('A summary of the run of the action.'),
  ),
  'lastStatusChange?': type(TimestampSchema).and(
    type('unknown').describe('The last status change of the action.'),
  ),
  'token?': type(ActionExecutionTokenSchema).and(
    type('unknown').describe(
      'The system-generated token used to identify a unique approval request. The token for each open approval request can be obtained using the <code>GetPipelineState</code> command. It is used to validate that the approval request corresponding to this token is still valid.',
    ),
  ),
  'lastUpdatedBy?': type(LastUpdatedBySchema).and(
    type('unknown').describe('The ARN of the user who last changed the pipeline.'),
  ),
  'externalExecutionId?': type(ExecutionIdSchema).and(
    type('unknown').describe('The external ID of the run of the action.'),
  ),
  'externalExecutionUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'The URL of a resource external to Amazon Web Services that is used when running the action (for example, an external repository URL).',
    ),
  ),
  'percentComplete?': type(PercentageSchema).and(
    type('unknown').describe('A percentage of completeness of the action as it runs.'),
  ),
  'errorDetails?': type(ErrorDetailsSchema).and(
    type('unknown').describe(
      'The details of an error returned by a URL external to Amazon Web Services.',
    ),
  ),
}).describe('Represents information about the run of an action.')

export type ActionExecution = typeof ActionExecutionSchema.infer

export const ActionStateSchema = type({
  'actionName?': type(ActionNameSchema).and(type('unknown').describe('The name of the action.')),
  'currentRevision?': type(ActionRevisionSchema).and(
    type('unknown').describe(
      'Represents information about the version (or revision) of an action.',
    ),
  ),
  'latestExecution?': type(ActionExecutionSchema).and(
    type('unknown').describe('Represents information about the run of an action.'),
  ),
  'entityUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'A URL link for more information about the state of the action, such as a deployment group details page.',
    ),
  ),
  'revisionUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'A URL link for more information about the revision, such as a commit details page.',
    ),
  ),
}).describe('Represents information about the state of an action.')

export type ActionState = typeof ActionStateSchema.infer

export const ActionStateListSchema = type(ActionStateSchema).array()

export type ActionStateList = typeof ActionStateListSchema.infer

export const StageStateSchema = type({
  'stageName?': type(StageNameSchema).and(type('unknown').describe('The name of the stage.')),
  'inboundExecution?': StageExecutionSchema,
  'inboundTransitionState?': type(TransitionStateSchema).and(
    type('unknown').describe(
      'The state of the inbound transition, which is either enabled or disabled.',
    ),
  ),
  'actionStates?': type(ActionStateListSchema).and(
    type('unknown').describe('The state of the stage.'),
  ),
  'latestExecution?': type(StageExecutionSchema).and(
    type('unknown').describe(
      'Information about the latest execution in the stage, including its ID and status.',
    ),
  ),
}).describe('Represents information about the state of the stage.')

export type StageState = typeof StageStateSchema.infer

export const StageStateListSchema = type(StageStateSchema).array()

export type StageStateList = typeof StageStateListSchema.infer

export const GetPipelineStateOutputSchema = type({
  'pipelineName?': type(PipelineNameSchema).and(
    type('unknown').describe('The name of the pipeline for which you want to get the state.'),
  ),
  'pipelineVersion?': type(PipelineVersionSchema).and(
    type('unknown').describe(
      '<p>The version number of the pipeline.</p> <note> <p>A newly created pipeline is always assigned a version number of <code>1</code>.</p> </note>',
    ),
  ),
  'stageStates?': type(StageStateListSchema).and(
    type('unknown').describe(
      'A list of the pipeline stage output information, including stage name, state, most recent run details, whether the stage is disabled, and other data.',
    ),
  ),
  'created?': type(TimestampSchema).and(
    type('unknown').describe('The date and time the pipeline was created, in timestamp format.'),
  ),
  'updated?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time the pipeline was last updated, in timestamp format.',
    ),
  ),
}).describe('Represents the output of a <code>GetPipelineState</code> action.')

export type GetPipelineStateOutput = typeof GetPipelineStateOutputSchema.infer

export const GetPipelineStateInputSchema = type({
  name: type(PipelineNameSchema).and(
    type('unknown').describe('The name of the pipeline about which you want to get information.'),
  ),
}).describe('Represents the input of a <code>GetPipelineState</code> action.')

export type GetPipelineStateInput = typeof GetPipelineStateInputSchema.infer

export const ThirdPartyJobDataSchema = type({
  'actionTypeId?': type(ActionTypeIdSchema).and(
    type('unknown').describe('Represents information about an action type.'),
  ),
  'actionConfiguration?': type(ActionConfigurationSchema).and(
    type('unknown').describe('Represents information about an action configuration.'),
  ),
  'pipelineContext?': type(PipelineContextSchema).and(
    type('unknown').describe(
      '<p>Represents information about a pipeline to a job worker.</p> <note> <p>Does not include <code>pipelineArn</code> and <code>pipelineExecutionId</code> for ThirdParty jobs.</p> </note>',
    ),
  ),
  'inputArtifacts?': type(ArtifactListSchema).and(
    type('unknown').describe(
      'The name of the artifact that is worked on by the action, if any. This name might be system-generated, such as "MyApp", or it might be defined by the user when the action is created. The input artifact name must match the name of an output artifact generated by an action in an earlier action or stage of the pipeline.',
    ),
  ),
  'outputArtifacts?': type(ArtifactListSchema).and(
    type('unknown').describe(
      'The name of the artifact that is the result of the action, if any. This name might be system-generated, such as "MyBuiltApp", or it might be defined by the user when the action is created.',
    ),
  ),
  'artifactCredentials?': type(AWSSessionCredentialsSchema).and(
    type('unknown').describe(
      'Represents an Amazon Web Services session credentials object. These credentials are temporary credentials that are issued by Amazon Web Services Secure Token Service (STS). They can be used to access input and output artifacts in the S3 bucket used to store artifact for the pipeline in CodePipeline. ',
    ),
  ),
  'continuationToken?': type(ContinuationTokenSchema).and(
    type('unknown').describe(
      'A system-generated token, such as a CodeDeploy deployment ID, that a job requires to continue the job asynchronously.',
    ),
  ),
  'encryptionKey?': type(EncryptionKeySchema).and(
    type('unknown').describe(
      'The encryption key used to encrypt and decrypt data in the artifact store for the pipeline, such as an Amazon Web Services Key Management Service (Amazon Web Services KMS) key. This is optional and might not be present.',
    ),
  ),
}).describe('Represents information about the job data for a partner action.')

export type ThirdPartyJobData = typeof ThirdPartyJobDataSchema.infer

export const ThirdPartyJobDetailsSchema = type({
  'id?': type(ThirdPartyJobIdSchema).and(
    type('unknown').describe('The identifier used to identify the job details in CodePipeline.'),
  ),
  'data?': type(ThirdPartyJobDataSchema).and(
    type('unknown').describe('The data to be returned by the third party job worker.'),
  ),
  'nonce?': type(NonceSchema).and(
    type('unknown').describe(
      'A system-generated random number that CodePipeline uses to ensure that the job is being worked on by only one job worker. Use this number in an <a>AcknowledgeThirdPartyJob</a> request.',
    ),
  ),
}).describe(
  'The details of a job sent in response to a <code>GetThirdPartyJobDetails</code> request.',
)

export type ThirdPartyJobDetails = typeof ThirdPartyJobDetailsSchema.infer

export const GetThirdPartyJobDetailsOutputSchema = type({
  'jobDetails?': type(ThirdPartyJobDetailsSchema).and(
    type('unknown').describe(
      'The details of the job, including any protected values defined for the job.',
    ),
  ),
}).describe('Represents the output of a <code>GetThirdPartyJobDetails</code> action.')

export type GetThirdPartyJobDetailsOutput = typeof GetThirdPartyJobDetailsOutputSchema.infer

export const GetThirdPartyJobDetailsInputSchema = type({
  jobId: type(ThirdPartyJobIdSchema).and(
    type('unknown').describe('The unique system-generated ID used for identifying the job.'),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'The clientToken portion of the clientId and clientToken pair used to verify that the calling entity is allowed access to the job and its details.',
    ),
  ),
}).describe('Represents the input of a <code>GetThirdPartyJobDetails</code> action.')

export type GetThirdPartyJobDetailsInput = typeof GetThirdPartyJobDetailsInputSchema.infer

export const InvalidJobExceptionSchema = type('unknown')

export type InvalidJobException = typeof InvalidJobExceptionSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const ResolvedActionConfigurationMapSchema = type({ '[string]': StringSchema })

export type ResolvedActionConfigurationMap = typeof ResolvedActionConfigurationMapSchema.infer

export const S3BucketSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3Bucket = typeof S3BucketSchema.infer

export const S3KeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type S3Key = typeof S3KeySchema.infer

export const S3LocationSchema = type({
  'bucket?': type(S3BucketSchema).and(
    type('unknown').describe("The Amazon S3 artifact bucket for an action's artifacts."),
  ),
  'key?': type(S3KeySchema).and(type('unknown').describe('The artifact name.')),
}).describe("The Amazon S3 artifact location for an action's artifacts.")

export type S3Location = typeof S3LocationSchema.infer

export const ArtifactDetailSchema = type({
  'name?': type(ArtifactNameSchema).and(
    type('unknown').describe('The artifact object name for the action execution.'),
  ),
  's3location?': type(S3LocationSchema).and(
    type('unknown').describe('The Amazon S3 artifact location for the action execution.'),
  ),
}).describe('Artifact details for the action execution, such as the artifact location.')

export type ArtifactDetail = typeof ArtifactDetailSchema.infer

export const ArtifactDetailListSchema = type(ArtifactDetailSchema).array()

export type ArtifactDetailList = typeof ArtifactDetailListSchema.infer

export const ActionExecutionInputSchema = type({
  'actionTypeId?': ActionTypeIdSchema,
  'configuration?': type(ActionConfigurationMapSchema).and(
    type('unknown').describe('Configuration data for an action execution.'),
  ),
  'resolvedConfiguration?': type(ResolvedActionConfigurationMapSchema).and(
    type('unknown').describe(
      'Configuration data for an action execution with all variable references replaced with their real values for the execution.',
    ),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM service role that performs the declared action. This is assumed through the roleArn for the pipeline. ',
    ),
  ),
  'region?': type(AWSRegionNameSchema).and(
    type('unknown').describe('The Amazon Web Services Region for the action, such as us-east-1.'),
  ),
  'inputArtifacts?': type(ArtifactDetailListSchema).and(
    type('unknown').describe(
      'Details of input artifacts of the action that correspond to the action execution.',
    ),
  ),
  'namespace?': type(ActionNamespaceSchema).and(
    type('unknown').describe(
      'The variable namespace associated with the action. All variables produced as output by this action fall under this namespace.',
    ),
  ),
}).describe('Input information used for an action execution.')

export type ActionExecutionInput = typeof ActionExecutionInputSchema.infer

export const ExternalExecutionIdSchema = type('string')

export type ExternalExecutionId = typeof ExternalExecutionIdSchema.infer

export const ExternalExecutionSummarySchema = type('string')

export type ExternalExecutionSummary = typeof ExternalExecutionSummarySchema.infer

export const ActionExecutionResultSchema = type({
  'externalExecutionId?': type(ExternalExecutionIdSchema).and(
    type('unknown').describe("The action provider's external ID for the action execution."),
  ),
  'externalExecutionSummary?': type(ExternalExecutionSummarySchema).and(
    type('unknown').describe("The action provider's summary for the action execution."),
  ),
  'externalExecutionUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'The deepest external link to the external resource (for example, a repository URL or deployment endpoint) that is used when running the action.',
    ),
  ),
}).describe('Execution result information, such as the external execution ID.')

export type ActionExecutionResult = typeof ActionExecutionResultSchema.infer

export const OutputVariablesValueSchema = type('string')

export type OutputVariablesValue = typeof OutputVariablesValueSchema.infer

export const OutputVariablesMapSchema = type({ '[string]': OutputVariablesValueSchema })

export type OutputVariablesMap = typeof OutputVariablesMapSchema.infer

export const ActionExecutionOutputSchema = type({
  'outputArtifacts?': type(ArtifactDetailListSchema).and(
    type('unknown').describe(
      'Details of output artifacts of the action that correspond to the action execution.',
    ),
  ),
  'executionResult?': type(ActionExecutionResultSchema).and(
    type('unknown').describe(
      'Execution result information listed in the output details for an action execution.',
    ),
  ),
  'outputVariables?': type(OutputVariablesMapSchema).and(
    type('unknown').describe(
      'The outputVariables field shows the key-value pairs that were output as part of that execution.',
    ),
  ),
}).describe('Output details listed for an action execution, such as the action execution result.')

export type ActionExecutionOutput = typeof ActionExecutionOutputSchema.infer

export const ActionExecutionDetailSchema = type({
  'pipelineExecutionId?': type(PipelineExecutionIdSchema).and(
    type('unknown').describe('The pipeline execution ID for the action execution.'),
  ),
  'actionExecutionId?': type(ActionExecutionIdSchema).and(
    type('unknown').describe('The action execution ID.'),
  ),
  'pipelineVersion?': type(PipelineVersionSchema).and(
    type('unknown').describe('The version of the pipeline where the action was run.'),
  ),
  'stageName?': type(StageNameSchema).and(
    type('unknown').describe('The name of the stage that contains the action.'),
  ),
  'actionName?': type(ActionNameSchema).and(type('unknown').describe('The name of the action.')),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe('The start time of the action execution.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The last update time of the action execution.'),
  ),
  'status?': type(ActionExecutionStatusSchema).and(
    type('unknown').describe(
      ' The status of the action execution. Status categories are <code>InProgress</code>, <code>Succeeded</code>, and <code>Failed</code>.',
    ),
  ),
  'input?': type(ActionExecutionInputSchema).and(
    type('unknown').describe(
      'Input details for the action execution, such as role ARN, Region, and input artifacts.',
    ),
  ),
  'output?': type(ActionExecutionOutputSchema).and(
    type('unknown').describe(
      'Output details for the action execution, such as the action execution result.',
    ),
  ),
}).describe(
  'Returns information about an execution of an action, including the action execution ID, and the name, version, and timing of the action. ',
)

export type ActionExecutionDetail = typeof ActionExecutionDetailSchema.infer

export const ActionExecutionDetailListSchema = type(ActionExecutionDetailSchema).array()

export type ActionExecutionDetailList = typeof ActionExecutionDetailListSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListActionExecutionsOutputSchema = type({
  'actionExecutionDetails?': type(ActionExecutionDetailListSchema).and(
    type('unknown').describe(
      'The details for a list of recent executions, such as action execution ID.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the amount of returned information is significantly large, an identifier is also returned and can be used in a subsequent <code>ListActionExecutions</code> call to return the next set of action executions in the list.',
    ),
  ),
})

export type ListActionExecutionsOutput = typeof ListActionExecutionsOutputSchema.infer

export const ActionExecutionFilterSchema = type({
  'pipelineExecutionId?': type(PipelineExecutionIdSchema).and(
    type('unknown').describe('The pipeline execution ID used to filter action execution history.'),
  ),
}).describe('Filter values for the action execution.')

export type ActionExecutionFilter = typeof ActionExecutionFilterSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListActionExecutionsInputSchema = type({
  pipelineName: type(PipelineNameSchema).and(
    type('unknown').describe(
      ' The name of the pipeline for which you want to list action execution history.',
    ),
  ),
  'filter?': type(ActionExecutionFilterSchema).and(
    type('unknown').describe('Input information used to filter action execution history.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned nextToken value. Action execution history is retained for up to 12 months, based on action execution start times. Default value is 100. </p> <note> <p>Detailed execution history is available for executions run on or after February 21, 2019.</p> </note>',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token that was returned from the previous <code>ListActionExecutions</code> call, which can be used to return the next set of action executions in the list.',
    ),
  ),
})

export type ListActionExecutionsInput = typeof ListActionExecutionsInputSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const ActionTypeListSchema = type(ActionTypeSchema).array()

export type ActionTypeList = typeof ActionTypeListSchema.infer

export const ListActionTypesOutputSchema = type({
  actionTypes: type(ActionTypeListSchema).and(
    type('unknown').describe('Provides details of the action types.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the amount of returned information is significantly large, an identifier is also returned. It can be used in a subsequent list action types call to return the next set of action types in the list.',
    ),
  ),
}).describe('Represents the output of a <code>ListActionTypes</code> action.')

export type ListActionTypesOutput = typeof ListActionTypesOutputSchema.infer

export const ListActionTypesInputSchema = type({
  'actionOwnerFilter?': type(ActionOwnerSchema).and(
    type('unknown').describe(
      'Filters the list of action types to those created by a specified entity.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous list action types call, which can be used to return the next set of action types in the list.',
    ),
  ),
  'regionFilter?': type(AWSRegionNameSchema).and(
    type('unknown').describe('The Region to filter on for the list of action types.'),
  ),
}).describe('Represents the input of a <code>ListActionTypes</code> action.')

export type ListActionTypesInput = typeof ListActionTypesInputSchema.infer

export const SourceRevisionSchema = type({
  actionName: type(ActionNameSchema).and(
    type('unknown').describe(
      'The name of the action that processed the revision to the source artifact.',
    ),
  ),
  'revisionId?': type(RevisionSchema).and(
    type('unknown').describe(
      'The system-generated unique ID that identifies the revision number of the artifact.',
    ),
  ),
  'revisionSummary?': type(RevisionSummarySchema).and(
    type('unknown').describe(
      'Summary information about the most recent revision of the artifact. For GitHub and CodeCommit repositories, the commit message. For Amazon S3 buckets or actions, the user-provided content of a <code>codepipeline-artifact-revision-summary</code> key specified in the object metadata.',
    ),
  ),
  'revisionUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'The commit ID for the artifact revision. For artifacts stored in GitHub or CodeCommit repositories, the commit ID is linked to a commit details page.',
    ),
  ),
}).describe(
  'Information about the version (or revision) of a source artifact that initiated a pipeline execution.',
)

export type SourceRevision = typeof SourceRevisionSchema.infer

export const SourceRevisionListSchema = type(SourceRevisionSchema).array()

export type SourceRevisionList = typeof SourceRevisionListSchema.infer

export const TriggerTypeSchema = type(
  "'CreatePipeline' | 'StartPipelineExecution' | 'PollForSourceChanges' | 'Webhook' | 'CloudWatchEvent' | 'PutActionRevision'",
)

export type TriggerType = typeof TriggerTypeSchema.infer

export const TriggerDetailSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type TriggerDetail = typeof TriggerDetailSchema.infer

export const ExecutionTriggerSchema = type({
  'triggerType?': type(TriggerTypeSchema).and(
    type('unknown').describe(
      'The type of change-detection method, command, or user interaction that started a pipeline execution.',
    ),
  ),
  'triggerDetail?': type(TriggerDetailSchema).and(
    type('unknown').describe(
      'Detail related to the event that started a pipeline execution, such as the webhook ARN of the webhook that triggered the pipeline execution or the user ARN for a user-initiated <code>start-pipeline-execution</code> CLI command.',
    ),
  ),
}).describe('The interaction or event that started a pipeline execution.')

export type ExecutionTrigger = typeof ExecutionTriggerSchema.infer

export const StopPipelineExecutionReasonSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
)

export type StopPipelineExecutionReason = typeof StopPipelineExecutionReasonSchema.infer

export const StopExecutionTriggerSchema = type({
  'reason?': type(StopPipelineExecutionReasonSchema).and(
    type('unknown').describe('The user-specified reason the pipeline was stopped.'),
  ),
}).describe('The interaction that stopped a pipeline execution.')

export type StopExecutionTrigger = typeof StopExecutionTriggerSchema.infer

export const PipelineExecutionSummarySchema = type({
  'pipelineExecutionId?': type(PipelineExecutionIdSchema).and(
    type('unknown').describe('The ID of the pipeline execution.'),
  ),
  'status?': type(PipelineExecutionStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the pipeline execution.</p> <ul> <li> <p>InProgress: The pipeline execution is currently running.</p> </li> <li> <p>Stopped: The pipeline execution was manually stopped. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-executions-stopped">Stopped Executions</a>.</p> </li> <li> <p>Stopping: The pipeline execution received a request to be manually stopped. Depending on the selected stop mode, the execution is either completing or abandoning in-progress actions. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-executions-stopped">Stopped Executions</a>.</p> </li> <li> <p>Succeeded: The pipeline execution was completed successfully. </p> </li> <li> <p>Superseded: While this pipeline execution was waiting for the next stage to be completed, a newer pipeline execution advanced and continued through the pipeline instead. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-superseded">Superseded Executions</a>.</p> </li> <li> <p>Failed: The pipeline execution was not completed successfully.</p> </li> </ul>',
    ),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when the pipeline execution began, in timestamp format.',
    ),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time of the last change to the pipeline execution, in timestamp format.',
    ),
  ),
  'sourceRevisions?': type(SourceRevisionListSchema).and(
    type('unknown').describe(
      'A list of the source artifact revisions that initiated a pipeline execution.',
    ),
  ),
  'trigger?': type(ExecutionTriggerSchema).and(
    type('unknown').describe(
      'The interaction or event that started a pipeline execution, such as automated change detection or a <code>StartPipelineExecution</code> API call.',
    ),
  ),
  'stopTrigger?': type(StopExecutionTriggerSchema).and(
    type('unknown').describe('The interaction that stopped a pipeline execution.'),
  ),
}).describe('Summary information about a pipeline execution.')

export type PipelineExecutionSummary = typeof PipelineExecutionSummarySchema.infer

export const PipelineExecutionSummaryListSchema = type(PipelineExecutionSummarySchema).array()

export type PipelineExecutionSummaryList = typeof PipelineExecutionSummaryListSchema.infer

export const ListPipelineExecutionsOutputSchema = type({
  'pipelineExecutionSummaries?': type(PipelineExecutionSummaryListSchema).and(
    type('unknown').describe('A list of executions in the history of a pipeline.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that can be used in the next <code>ListPipelineExecutions</code> call. To view all items in the list, continue to call this operation with each subsequent token until no more nextToken values are returned.',
    ),
  ),
}).describe('Represents the output of a <code>ListPipelineExecutions</code> action.')

export type ListPipelineExecutionsOutput = typeof ListPipelineExecutionsOutputSchema.infer

export const ListPipelineExecutionsInputSchema = type({
  pipelineName: type(PipelineNameSchema).and(
    type('unknown').describe(
      'The name of the pipeline for which you want to get execution summary information.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned nextToken value. Pipeline history is limited to the most recent 12 months, based on pipeline execution start times. Default value is 100.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token that was returned from the previous <code>ListPipelineExecutions</code> call, which can be used to return the next set of pipeline executions in the list.',
    ),
  ),
}).describe('Represents the input of a <code>ListPipelineExecutions</code> action.')

export type ListPipelineExecutionsInput = typeof ListPipelineExecutionsInputSchema.infer

export const PipelineSummarySchema = type({
  'name?': type(PipelineNameSchema).and(type('unknown').describe('The name of the pipeline.')),
  'version?': type(PipelineVersionSchema).and(
    type('unknown').describe('The version number of the pipeline.'),
  ),
  'created?': type(TimestampSchema).and(
    type('unknown').describe('The date and time the pipeline was created, in timestamp format.'),
  ),
  'updated?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time of the last update to the pipeline, in timestamp format.',
    ),
  ),
}).describe('Returns a summary of a pipeline.')

export type PipelineSummary = typeof PipelineSummarySchema.infer

export const PipelineListSchema = type(PipelineSummarySchema).array()

export type PipelineList = typeof PipelineListSchema.infer

export const ListPipelinesOutputSchema = type({
  'pipelines?': type(PipelineListSchema).and(type('unknown').describe('The list of pipelines.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the amount of returned information is significantly large, an identifier is also returned. It can be used in a subsequent list pipelines call to return the next set of pipelines in the list.',
    ),
  ),
}).describe('Represents the output of a <code>ListPipelines</code> action.')

export type ListPipelinesOutput = typeof ListPipelinesOutputSchema.infer

export const MaxPipelinesSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxPipelines = typeof MaxPipelinesSchema.infer

export const ListPipelinesInputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous list pipelines call. It can be used to return the next set of pipelines in the list.',
    ),
  ),
  'maxResults?': type(MaxPipelinesSchema).and(
    type('unknown').describe(
      'The maximum number of pipelines to return in a single call. To retrieve the remaining pipelines, make another call with the returned nextToken value. The minimum value you can specify is 1. The maximum accepted value is 1000.',
    ),
  ),
}).describe('Represents the input of a <code>ListPipelines</code> action.')

export type ListPipelinesInput = typeof ListPipelinesInputSchema.infer

export const ListTagsForResourceOutputSchema = type({
  'tags?': type(TagListSchema).and(type('unknown').describe('The tags for the resource.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the amount of returned information is significantly large, an identifier is also returned and can be used in a subsequent API call to return the next page of the list. The ListTagsforResource call lists all available tags in one call and does not use pagination.',
    ),
  ),
})

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutputSchema.infer

export const ResourceArnSchema = type('string').and(/arn:aws(-[\w]+)*:codepipeline:.+:[0-9]{12}:.+/)

export type ResourceArn = typeof ResourceArnSchema.infer

export const ListTagsForResourceInputSchema = type({
  resourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource to get tags for.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token that was returned from the previous API call, which would be used to return the next page of the list. The ListTagsforResource call lists all available tags in one call and does not use pagination.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListTagsForResourceInput = typeof ListTagsForResourceInputSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InvalidArnExceptionSchema = type('unknown')

export type InvalidArnException = typeof InvalidArnExceptionSchema.infer

export const JsonPathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))

export type JsonPath = typeof JsonPathSchema.infer

export const MatchEqualsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))

export type MatchEquals = typeof MatchEqualsSchema.infer

export const WebhookFilterRuleSchema = type({
  jsonPath: type(JsonPathSchema).and(
    type('unknown').describe(
      'A JsonPath expression that is applied to the body/payload of the webhook. The value selected by the JsonPath expression must match the value specified in the <code>MatchEquals</code> field. Otherwise, the request is ignored. For more information, see <a href="https://github.com/json-path/JsonPath">Java JsonPath implementation</a> in GitHub.',
    ),
  ),
  'matchEquals?': type(MatchEqualsSchema).and(
    type('unknown').describe(
      'The value selected by the <code>JsonPath</code> expression must match what is supplied in the <code>MatchEquals</code> field. Otherwise, the request is ignored. Properties from the target action configuration can be included as placeholders in this value by surrounding the action configuration key with curly brackets. For example, if the value supplied here is "refs/heads/{Branch}" and the target action has an action configuration property called "Branch" with a value of "main", the <code>MatchEquals</code> value is evaluated as "refs/heads/main". For a list of action configuration properties for built-in action types, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html#action-requirements">Pipeline Structure Reference Action Requirements</a>.',
    ),
  ),
}).describe('The event criteria that specify when a webhook notification is sent to your URL.')

export type WebhookFilterRule = typeof WebhookFilterRuleSchema.infer

export const WebhookFiltersSchema = type(type(WebhookFilterRuleSchema).array()).and(
  type('unknown[] <= 5'),
)

export type WebhookFilters = typeof WebhookFiltersSchema.infer

export const WebhookAuthenticationTypeSchema = type("'GITHUB_HMAC' | 'IP' | 'UNAUTHENTICATED'")

export type WebhookAuthenticationType = typeof WebhookAuthenticationTypeSchema.infer

export const WebhookAuthConfigurationAllowedIPRangeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type WebhookAuthConfigurationAllowedIPRange =
  typeof WebhookAuthConfigurationAllowedIPRangeSchema.infer

export const WebhookAuthConfigurationSecretTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type WebhookAuthConfigurationSecretToken =
  typeof WebhookAuthConfigurationSecretTokenSchema.infer

export const WebhookAuthConfigurationSchema = type({
  'AllowedIPRange?': type(WebhookAuthConfigurationAllowedIPRangeSchema).and(
    type('unknown').describe(
      'The property used to configure acceptance of webhooks in an IP address range. For IP, only the <code>AllowedIPRange</code> property must be set. This property must be set to a valid CIDR range.',
    ),
  ),
  'SecretToken?': type(WebhookAuthConfigurationSecretTokenSchema).and(
    type('unknown').describe(
      'The property used to configure GitHub authentication. For GITHUB_HMAC, only the <code>SecretToken</code> property must be set.',
    ),
  ),
}).describe('The authentication applied to incoming webhook trigger requests.')

export type WebhookAuthConfiguration = typeof WebhookAuthConfigurationSchema.infer

export const WebhookDefinitionSchema = type({
  name: type(WebhookNameSchema).and(type('unknown').describe('The name of the webhook.')),
  targetPipeline: type(PipelineNameSchema).and(
    type('unknown').describe('The name of the pipeline you want to connect to the webhook.'),
  ),
  targetAction: type(ActionNameSchema).and(
    type('unknown').describe(
      'The name of the action in a pipeline you want to connect to the webhook. The action must be from the source (first) stage of the pipeline.',
    ),
  ),
  filters: type(WebhookFiltersSchema).and(
    type('unknown').describe(
      'A list of rules applied to the body/payload sent in the POST request to a webhook URL. All defined rules must pass for the request to be accepted and the pipeline started.',
    ),
  ),
  authentication: type(WebhookAuthenticationTypeSchema).and(
    type('unknown').describe(
      '<p>Supported options are GITHUB_HMAC, IP, and UNAUTHENTICATED.</p> <ul> <li> <p>For information about the authentication scheme implemented by GITHUB_HMAC, see <a href="https://developer.github.com/webhooks/securing/">Securing your webhooks</a> on the GitHub Developer website.</p> </li> <li> <p> IP rejects webhooks trigger requests unless they originate from an IP address in the IP range whitelisted in the authentication configuration.</p> </li> <li> <p> UNAUTHENTICATED accepts all webhook trigger requests regardless of origin.</p> </li> </ul>',
    ),
  ),
  authenticationConfiguration: type(WebhookAuthConfigurationSchema).and(
    type('unknown').describe(
      'Properties that configure the authentication applied to incoming webhook trigger requests. The required properties depend on the authentication type. For GITHUB_HMAC, only the <code>SecretToken </code>property must be set. For IP, only the <code>AllowedIPRange </code>property must be set to a valid CIDR range. For UNAUTHENTICATED, no properties can be set.',
    ),
  ),
}).describe('Represents information about a webhook and its definition.')

export type WebhookDefinition = typeof WebhookDefinitionSchema.infer

export const WebhookUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type WebhookUrl = typeof WebhookUrlSchema.infer

export const WebhookErrorMessageSchema = type('string')

export type WebhookErrorMessage = typeof WebhookErrorMessageSchema.infer

export const WebhookErrorCodeSchema = type('string')

export type WebhookErrorCode = typeof WebhookErrorCodeSchema.infer

export const WebhookLastTriggeredSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type WebhookLastTriggered = typeof WebhookLastTriggeredSchema.infer

export const WebhookArnSchema = type('string')

export type WebhookArn = typeof WebhookArnSchema.infer

export const ListWebhookItemSchema = type({
  definition: type(WebhookDefinitionSchema).and(
    type('unknown').describe(
      'The detail returned for each webhook, such as the webhook authentication type and filter rules.',
    ),
  ),
  url: type(WebhookUrlSchema).and(
    type('unknown').describe(
      'A unique URL generated by CodePipeline. When a POST request is made to this URL, the defined pipeline is started as long as the body of the post request satisfies the defined authentication and filtering conditions. Deleting and re-creating a webhook makes the old URL invalid and generates a new one.',
    ),
  ),
  'errorMessage?': type(WebhookErrorMessageSchema).and(
    type('unknown').describe('The text of the error message about the webhook.'),
  ),
  'errorCode?': type(WebhookErrorCodeSchema).and(
    type('unknown').describe('The number code of the error.'),
  ),
  'lastTriggered?': type(WebhookLastTriggeredSchema).and(
    type('unknown').describe(
      'The date and time a webhook was last successfully triggered, in timestamp format.',
    ),
  ),
  'arn?': type(WebhookArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the webhook.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Specifies the tags applied to the webhook.'),
  ),
}).describe(
  'The detail returned for each webhook after listing webhooks, such as the webhook URL, the webhook name, and the webhook ARN.',
)

export type ListWebhookItem = typeof ListWebhookItemSchema.infer

export const WebhookListSchema = type(ListWebhookItemSchema).array()

export type WebhookList = typeof WebhookListSchema.infer

export const ListWebhooksOutputSchema = type({
  'webhooks?': type(WebhookListSchema).and(
    type('unknown').describe(
      'The JSON detail returned for each webhook in the list output for the ListWebhooks call.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the amount of returned information is significantly large, an identifier is also returned and can be used in a subsequent ListWebhooks call to return the next set of webhooks in the list. ',
    ),
  ),
})

export type ListWebhooksOutput = typeof ListWebhooksOutputSchema.infer

export const ListWebhooksInputSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token that was returned from the previous ListWebhooks call, which can be used to return the next set of webhooks in the list.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned nextToken value.',
    ),
  ),
})

export type ListWebhooksInput = typeof ListWebhooksInputSchema.infer

export const JobSchema = type({
  'id?': type(JobIdSchema).and(
    type('unknown').describe('The unique system-generated ID of the job.'),
  ),
  'data?': type(JobDataSchema).and(type('unknown').describe('Other data about a job.')),
  'nonce?': type(NonceSchema).and(
    type('unknown').describe(
      'A system-generated random number that CodePipeline uses to ensure that the job is being worked on by only one job worker. Use this number in an <a>AcknowledgeJob</a> request.',
    ),
  ),
  'accountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account to use when performing the job.',
    ),
  ),
}).describe('Represents information about a job.')

export type Job = typeof JobSchema.infer

export const JobListSchema = type(JobSchema).array()

export type JobList = typeof JobListSchema.infer

export const PollForJobsOutputSchema = type({
  'jobs?': type(JobListSchema).and(
    type('unknown').describe('Information about the jobs to take action on.'),
  ),
}).describe('Represents the output of a <code>PollForJobs</code> action.')

export type PollForJobsOutput = typeof PollForJobsOutputSchema.infer

export const MaxBatchSizeSchema = type('number.integer >= 1')

export type MaxBatchSize = typeof MaxBatchSizeSchema.infer

export const ActionConfigurationQueryableValueSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type ActionConfigurationQueryableValue = typeof ActionConfigurationQueryableValueSchema.infer

export const QueryParamMapSchema = type({ '[string]': ActionConfigurationQueryableValueSchema })

export type QueryParamMap = typeof QueryParamMapSchema.infer

export const PollForJobsInputSchema = type({
  actionTypeId: type(ActionTypeIdSchema).and(
    type('unknown').describe('Represents information about an action type.'),
  ),
  'maxBatchSize?': type(MaxBatchSizeSchema).and(
    type('unknown').describe('The maximum number of jobs to return in a poll for jobs call.'),
  ),
  'queryParam?': type(QueryParamMapSchema).and(
    type('unknown').describe(
      'A map of property names and values. For an action type with no queryable properties, this value must be null or an empty map. For an action type with a queryable property, you must supply that property as a key in the map. Only jobs whose action configuration matches the mapped value are returned.',
    ),
  ),
}).describe('Represents the input of a <code>PollForJobs</code> action.')

export type PollForJobsInput = typeof PollForJobsInputSchema.infer

export const ClientIdSchema = type('string').and(
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/,
)

export type ClientId = typeof ClientIdSchema.infer

export const ThirdPartyJobSchema = type({
  'clientId?': type(ClientIdSchema).and(
    type('unknown').describe(
      'The <code>clientToken</code> portion of the <code>clientId</code> and <code>clientToken</code> pair used to verify that the calling entity is allowed access to the job and its details.',
    ),
  ),
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier used to identify the job in CodePipeline.'),
  ),
}).describe(
  'A response to a <code>PollForThirdPartyJobs</code> request returned by CodePipeline when there is a job to be worked on by a partner action.',
)

export type ThirdPartyJob = typeof ThirdPartyJobSchema.infer

export const ThirdPartyJobListSchema = type(ThirdPartyJobSchema).array()

export type ThirdPartyJobList = typeof ThirdPartyJobListSchema.infer

export const PollForThirdPartyJobsOutputSchema = type({
  'jobs?': type(ThirdPartyJobListSchema).and(
    type('unknown').describe('Information about the jobs to take action on.'),
  ),
}).describe('Represents the output of a <code>PollForThirdPartyJobs</code> action.')

export type PollForThirdPartyJobsOutput = typeof PollForThirdPartyJobsOutputSchema.infer

export const PollForThirdPartyJobsInputSchema = type({
  actionTypeId: type(ActionTypeIdSchema).and(
    type('unknown').describe('Represents information about an action type.'),
  ),
  'maxBatchSize?': type(MaxBatchSizeSchema).and(
    type('unknown').describe('The maximum number of jobs to return in a poll for jobs call.'),
  ),
}).describe('Represents the input of a <code>PollForThirdPartyJobs</code> action.')

export type PollForThirdPartyJobsInput = typeof PollForThirdPartyJobsInputSchema.infer

export const PutActionRevisionOutputSchema = type({
  'newRevision?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the artifact revision was previously used in an execution of the specified pipeline.',
    ),
  ),
  'pipelineExecutionId?': type(PipelineExecutionIdSchema).and(
    type('unknown').describe('The ID of the current workflow state of the pipeline.'),
  ),
}).describe('Represents the output of a <code>PutActionRevision</code> action.')

export type PutActionRevisionOutput = typeof PutActionRevisionOutputSchema.infer

export const PutActionRevisionInputSchema = type({
  pipelineName: type(PipelineNameSchema).and(
    type('unknown').describe(
      'The name of the pipeline that starts processing the revision to the source.',
    ),
  ),
  stageName: type(StageNameSchema).and(
    type('unknown').describe(
      'The name of the stage that contains the action that acts on the revision.',
    ),
  ),
  actionName: type(ActionNameSchema).and(
    type('unknown').describe('The name of the action that processes the revision.'),
  ),
  actionRevision: type(ActionRevisionSchema).and(
    type('unknown').describe(
      'Represents information about the version (or revision) of an action.',
    ),
  ),
}).describe('Represents the input of a <code>PutActionRevision</code> action.')

export type PutActionRevisionInput = typeof PutActionRevisionInputSchema.infer

export const ActionNotFoundExceptionSchema = type('unknown')

export type ActionNotFoundException = typeof ActionNotFoundExceptionSchema.infer

export const PutApprovalResultOutputSchema = type({
  'approvedAt?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp showing when the approval or rejection was submitted.'),
  ),
}).describe('Represents the output of a <code>PutApprovalResult</code> action.')

export type PutApprovalResultOutput = typeof PutApprovalResultOutputSchema.infer

export const ApprovalSummarySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ApprovalSummary = typeof ApprovalSummarySchema.infer

export const ApprovalStatusSchema = type("'Approved' | 'Rejected'")

export type ApprovalStatus = typeof ApprovalStatusSchema.infer

export const ApprovalResultSchema = type({
  summary: type(ApprovalSummarySchema).and(
    type('unknown').describe('The summary of the current status of the approval request.'),
  ),
  status: type(ApprovalStatusSchema).and(
    type('unknown').describe(
      'The response submitted by a reviewer assigned to an approval action request.',
    ),
  ),
}).describe('Represents information about the result of an approval request.')

export type ApprovalResult = typeof ApprovalResultSchema.infer

export const ApprovalTokenSchema = type('string').and(
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/,
)

export type ApprovalToken = typeof ApprovalTokenSchema.infer

export const PutApprovalResultInputSchema = type({
  pipelineName: type(PipelineNameSchema).and(
    type('unknown').describe('The name of the pipeline that contains the action. '),
  ),
  stageName: type(StageNameSchema).and(
    type('unknown').describe('The name of the stage that contains the action.'),
  ),
  actionName: type(ActionNameSchema).and(
    type('unknown').describe('The name of the action for which approval is requested.'),
  ),
  result: type(ApprovalResultSchema).and(
    type('unknown').describe('Represents information about the result of the approval request.'),
  ),
  token: type(ApprovalTokenSchema).and(
    type('unknown').describe(
      'The system-generated token used to identify a unique approval request. The token for each open approval request can be obtained using the <a>GetPipelineState</a> action. It is used to validate that the approval request corresponding to this token is still valid.',
    ),
  ),
}).describe('Represents the input of a <code>PutApprovalResult</code> action.')

export type PutApprovalResultInput = typeof PutApprovalResultInputSchema.infer

export const InvalidApprovalTokenExceptionSchema = type('unknown')

export type InvalidApprovalTokenException = typeof InvalidApprovalTokenExceptionSchema.infer

export const ApprovalAlreadyCompletedExceptionSchema = type('unknown')

export type ApprovalAlreadyCompletedException = typeof ApprovalAlreadyCompletedExceptionSchema.infer

export const FailureTypeSchema = type(
  "'JobFailed' | 'ConfigurationError' | 'PermissionError' | 'RevisionOutOfSync' | 'RevisionUnavailable' | 'SystemUnavailable'",
)

export type FailureType = typeof FailureTypeSchema.infer

export const FailureDetailsSchema = type({
  type: type(FailureTypeSchema).and(type('unknown').describe('The type of the failure.')),
  message: type(MessageSchema).and(type('unknown').describe('The message about the failure.')),
  'externalExecutionId?': type(ExecutionIdSchema).and(
    type('unknown').describe('The external ID of the run of the action that failed.'),
  ),
}).describe('Represents information about failure details.')

export type FailureDetails = typeof FailureDetailsSchema.infer

export const PutJobFailureResultInputSchema = type({
  jobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The unique system-generated ID of the job that failed. This is the same ID returned from <code>PollForJobs</code>.',
    ),
  ),
  failureDetails: type(FailureDetailsSchema).and(
    type('unknown').describe('The details about the failure of a job.'),
  ),
}).describe('Represents the input of a <code>PutJobFailureResult</code> action.')

export type PutJobFailureResultInput = typeof PutJobFailureResultInputSchema.infer

export const InvalidJobStateExceptionSchema = type('unknown')

export type InvalidJobStateException = typeof InvalidJobStateExceptionSchema.infer

export const TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Time = typeof TimeSchema.infer

export const CurrentRevisionSchema = type({
  revision: type(RevisionSchema).and(
    type('unknown').describe('The revision ID of the current version of an artifact.'),
  ),
  changeIdentifier: type(RevisionChangeIdentifierSchema).and(
    type('unknown').describe('The change identifier for the current revision.'),
  ),
  'created?': type(TimeSchema).and(
    type('unknown').describe(
      'The date and time when the most recent revision of the artifact was created, in timestamp format.',
    ),
  ),
  'revisionSummary?': type(RevisionSummarySchema).and(
    type('unknown').describe('The summary of the most recent revision of the artifact.'),
  ),
}).describe('Represents information about a current revision.')

export type CurrentRevision = typeof CurrentRevisionSchema.infer

export const ExecutionDetailsSchema = type({
  'summary?': type(ExecutionSummarySchema).and(
    type('unknown').describe('The summary of the current status of the actions.'),
  ),
  'externalExecutionId?': type(ExecutionIdSchema).and(
    type('unknown').describe(
      'The system-generated unique ID of this action used to identify this job worker in any external systems, such as CodeDeploy.',
    ),
  ),
  'percentComplete?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of work completed on the action, represented on a scale of 0 to 100 percent.',
    ),
  ),
}).describe(
  'The details of the actions taken and results produced on an artifact as it passes through stages in the pipeline.',
)

export type ExecutionDetails = typeof ExecutionDetailsSchema.infer

export const PutJobSuccessResultInputSchema = type({
  jobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The unique system-generated ID of the job that succeeded. This is the same ID returned from <code>PollForJobs</code>.',
    ),
  ),
  'currentRevision?': type(CurrentRevisionSchema).and(
    type('unknown').describe(
      'The ID of the current revision of the artifact successfully worked on by the job.',
    ),
  ),
  'continuationToken?': type(ContinuationTokenSchema).and(
    type('unknown').describe(
      'A token generated by a job worker, such as a CodeDeploy deployment ID, that a successful job provides to identify a custom action in progress. Future jobs use this token to identify the running instance of the action. It can be reused to return more information about the progress of the custom action. When the action is complete, no continuation token should be supplied.',
    ),
  ),
  'executionDetails?': type(ExecutionDetailsSchema).and(
    type('unknown').describe(
      'The execution details of the successful job, such as the actions taken by the job worker.',
    ),
  ),
  'outputVariables?': type(OutputVariablesMapSchema).and(
    type('unknown').describe(
      'Key-value pairs produced as output by a job worker that can be made available to a downstream action configuration. <code>outputVariables</code> can be included only when there is no continuation token on the request.',
    ),
  ),
}).describe('Represents the input of a <code>PutJobSuccessResult</code> action.')

export type PutJobSuccessResultInput = typeof PutJobSuccessResultInputSchema.infer

export const OutputVariablesSizeExceededExceptionSchema = type('unknown')

export type OutputVariablesSizeExceededException =
  typeof OutputVariablesSizeExceededExceptionSchema.infer

export const PutThirdPartyJobFailureResultInputSchema = type({
  jobId: type(ThirdPartyJobIdSchema).and(
    type('unknown').describe(
      'The ID of the job that failed. This is the same ID returned from <code>PollForThirdPartyJobs</code>.',
    ),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'The clientToken portion of the clientId and clientToken pair used to verify that the calling entity is allowed access to the job and its details.',
    ),
  ),
  failureDetails: type(FailureDetailsSchema).and(
    type('unknown').describe('Represents information about failure details.'),
  ),
}).describe('Represents the input of a <code>PutThirdPartyJobFailureResult</code> action.')

export type PutThirdPartyJobFailureResultInput =
  typeof PutThirdPartyJobFailureResultInputSchema.infer

export const PutThirdPartyJobSuccessResultInputSchema = type({
  jobId: type(ThirdPartyJobIdSchema).and(
    type('unknown').describe(
      'The ID of the job that successfully completed. This is the same ID returned from <code>PollForThirdPartyJobs</code>.',
    ),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'The clientToken portion of the clientId and clientToken pair used to verify that the calling entity is allowed access to the job and its details.',
    ),
  ),
  'currentRevision?': type(CurrentRevisionSchema).and(
    type('unknown').describe('Represents information about a current revision.'),
  ),
  'continuationToken?': type(ContinuationTokenSchema).and(
    type('unknown').describe(
      'A token generated by a job worker, such as a CodeDeploy deployment ID, that a successful job provides to identify a partner action in progress. Future jobs use this token to identify the running instance of the action. It can be reused to return more information about the progress of the partner action. When the action is complete, no continuation token should be supplied.',
    ),
  ),
  'executionDetails?': type(ExecutionDetailsSchema).and(
    type('unknown').describe(
      'The details of the actions taken and results produced on an artifact as it passes through stages in the pipeline. ',
    ),
  ),
}).describe('Represents the input of a <code>PutThirdPartyJobSuccessResult</code> action.')

export type PutThirdPartyJobSuccessResultInput =
  typeof PutThirdPartyJobSuccessResultInputSchema.infer

export const PutWebhookOutputSchema = type({
  'webhook?': type(ListWebhookItemSchema).and(
    type('unknown').describe(
      'The detail returned from creating the webhook, such as the webhook name, webhook URL, and webhook ARN.',
    ),
  ),
})

export type PutWebhookOutput = typeof PutWebhookOutputSchema.infer

export const PutWebhookInputSchema = type({
  webhook: type(WebhookDefinitionSchema).and(
    type('unknown').describe(
      "The detail provided in an input file to create the webhook, such as the webhook name, the pipeline name, and the action name. Give the webhook a unique name that helps you identify it. You might name the webhook after the pipeline and action it targets so that you can easily recognize what it's used for later.",
    ),
  ),
  'tags?': type(TagListSchema).and(type('unknown').describe('The tags for the webhook.')),
})

export type PutWebhookInput = typeof PutWebhookInputSchema.infer

export const InvalidWebhookFilterPatternExceptionSchema = type('unknown')

export type InvalidWebhookFilterPatternException =
  typeof InvalidWebhookFilterPatternExceptionSchema.infer

export const InvalidWebhookAuthenticationParametersExceptionSchema = type('unknown')

export type InvalidWebhookAuthenticationParametersException =
  typeof InvalidWebhookAuthenticationParametersExceptionSchema.infer

export const RegisterWebhookWithThirdPartyOutputSchema = type({})

export type RegisterWebhookWithThirdPartyOutput =
  typeof RegisterWebhookWithThirdPartyOutputSchema.infer

export const RegisterWebhookWithThirdPartyInputSchema = type({
  'webhookName?': type(WebhookNameSchema).and(
    type('unknown').describe(
      'The name of an existing webhook created with PutWebhook to register with a supported third party. ',
    ),
  ),
})

export type RegisterWebhookWithThirdPartyInput =
  typeof RegisterWebhookWithThirdPartyInputSchema.infer

export const RetryStageExecutionOutputSchema = type({
  'pipelineExecutionId?': type(PipelineExecutionIdSchema).and(
    type('unknown').describe('The ID of the current workflow execution in the failed stage.'),
  ),
}).describe('Represents the output of a <code>RetryStageExecution</code> action.')

export type RetryStageExecutionOutput = typeof RetryStageExecutionOutputSchema.infer

export const StageRetryModeSchema = type("'FAILED_ACTIONS'")

export type StageRetryMode = typeof StageRetryModeSchema.infer

export const RetryStageExecutionInputSchema = type({
  pipelineName: type(PipelineNameSchema).and(
    type('unknown').describe('The name of the pipeline that contains the failed stage.'),
  ),
  stageName: type(StageNameSchema).and(
    type('unknown').describe('The name of the failed stage to be retried.'),
  ),
  pipelineExecutionId: type(PipelineExecutionIdSchema).and(
    type('unknown').describe(
      'The ID of the pipeline execution in the failed stage to be retried. Use the <a>GetPipelineState</a> action to retrieve the current pipelineExecutionId of the failed stage',
    ),
  ),
  retryMode: type(StageRetryModeSchema).and(
    type('unknown').describe(
      'The scope of the retry attempt. Currently, the only supported value is FAILED_ACTIONS.',
    ),
  ),
}).describe('Represents the input of a <code>RetryStageExecution</code> action.')

export type RetryStageExecutionInput = typeof RetryStageExecutionInputSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const StageNotRetryableExceptionSchema = type('unknown')

export type StageNotRetryableException = typeof StageNotRetryableExceptionSchema.infer

export const NotLatestPipelineExecutionExceptionSchema = type('unknown')

export type NotLatestPipelineExecutionException =
  typeof NotLatestPipelineExecutionExceptionSchema.infer

export const StartPipelineExecutionOutputSchema = type({
  'pipelineExecutionId?': type(PipelineExecutionIdSchema).and(
    type('unknown').describe(
      'The unique system-generated ID of the pipeline execution that was started.',
    ),
  ),
}).describe('Represents the output of a <code>StartPipelineExecution</code> action.')

export type StartPipelineExecutionOutput = typeof StartPipelineExecutionOutputSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/^[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const StartPipelineExecutionInputSchema = type({
  name: type(PipelineNameSchema).and(
    type('unknown').describe('The name of the pipeline to start.'),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'The system-generated unique ID used to identify a unique execution request.',
    ),
  ),
}).describe('Represents the input of a <code>StartPipelineExecution</code> action.')

export type StartPipelineExecutionInput = typeof StartPipelineExecutionInputSchema.infer

export const StopPipelineExecutionOutputSchema = type({
  'pipelineExecutionId?': type(PipelineExecutionIdSchema).and(
    type('unknown').describe(
      'The unique system-generated ID of the pipeline execution that was stopped.',
    ),
  ),
})

export type StopPipelineExecutionOutput = typeof StopPipelineExecutionOutputSchema.infer

export const StopPipelineExecutionInputSchema = type({
  pipelineName: type(PipelineNameSchema).and(
    type('unknown').describe('The name of the pipeline to stop.'),
  ),
  pipelineExecutionId: type(PipelineExecutionIdSchema).and(
    type('unknown').describe(
      'The ID of the pipeline execution to be stopped in the current stage. Use the <code>GetPipelineState</code> action to retrieve the current pipelineExecutionId.',
    ),
  ),
  'abandon?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Use this option to stop the pipeline execution by abandoning, rather than finishing, in-progress actions.</p> <note> <p>This option can lead to failed or out-of-sequence tasks.</p> </note>',
    ),
  ),
  'reason?': type(StopPipelineExecutionReasonSchema).and(
    type('unknown').describe(
      'Use this option to enter comments, such as the reason the pipeline was stopped.',
    ),
  ),
})

export type StopPipelineExecutionInput = typeof StopPipelineExecutionInputSchema.infer

export const PipelineExecutionNotStoppableExceptionSchema = type('unknown')

export type PipelineExecutionNotStoppableException =
  typeof PipelineExecutionNotStoppableExceptionSchema.infer

export const DuplicatedStopRequestExceptionSchema = type('unknown')

export type DuplicatedStopRequestException = typeof DuplicatedStopRequestExceptionSchema.infer

export const TagResourceOutputSchema = type({})

export type TagResourceOutput = typeof TagResourceOutputSchema.infer

export const TagResourceInputSchema = type({
  resourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource you want to add tags to.',
    ),
  ),
  tags: type(TagListSchema).and(
    type('unknown').describe('The tags you want to modify or add to the resource.'),
  ),
})

export type TagResourceInput = typeof TagResourceInputSchema.infer

export const UntagResourceOutputSchema = type({})

export type UntagResourceOutput = typeof UntagResourceOutputSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceInputSchema = type({
  resourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the resource to remove tags from.',
    ),
  ),
  tagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The list of keys for the tags to be removed from the resource.'),
  ),
})

export type UntagResourceInput = typeof UntagResourceInputSchema.infer

export const UpdateActionTypeInputSchema = type({
  actionType: type(ActionTypeDeclarationSchema).and(
    type('unknown').describe('The action type definition for the action type to be updated.'),
  ),
})

export type UpdateActionTypeInput = typeof UpdateActionTypeInputSchema.infer

export const RequestFailedExceptionSchema = type('unknown')

export type RequestFailedException = typeof RequestFailedExceptionSchema.infer

export const UpdatePipelineOutputSchema = type({
  'pipeline?': type(PipelineDeclarationSchema).and(
    type('unknown').describe('The structure of the updated pipeline.'),
  ),
}).describe('Represents the output of an <code>UpdatePipeline</code> action.')

export type UpdatePipelineOutput = typeof UpdatePipelineOutputSchema.infer

export const UpdatePipelineInputSchema = type({
  pipeline: type(PipelineDeclarationSchema).and(
    type('unknown').describe('The name of the pipeline to be updated.'),
  ),
}).describe('Represents the input of an <code>UpdatePipeline</code> action.')

export type UpdatePipelineInput = typeof UpdatePipelineInputSchema.infer

export const PropertyDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type PropertyDescription = typeof PropertyDescriptionSchema.infer

export const ActionTypePropertySchema = type({
  name: type(ActionConfigurationKeySchema).and(
    type('unknown').describe('The property name that is displayed to users.'),
  ),
  optional: type(BooleanSchema).and(
    type('unknown').describe('Whether the configuration property is an optional value.'),
  ),
  key: type(BooleanSchema).and(
    type('unknown').describe('Whether the configuration property is a key.'),
  ),
  noEcho: type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to omit the field value entered by the customer in the log. If <code>true</code>, the value is not saved in CloudTrail logs for the action execution.',
    ),
  ),
  'queryable?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates that the property is used with polling. An action type can have up to one queryable property. If it has one, that property must be both required and not secret.',
    ),
  ),
  'description?': type(PropertyDescriptionSchema).and(
    type('unknown').describe('The description of the property that is displayed to users.'),
  ),
}).describe(
  'Represents information about each property specified in the action configuration, such as the description and key name that display for the customer using the action type.',
)

export type ActionTypeProperty = typeof ActionTypePropertySchema.infer

export const ActionTypePropertiesSchema = type(type(ActionTypePropertySchema).array()).and(
  type('unknown[] <= 10'),
)

export type ActionTypeProperties = typeof ActionTypePropertiesSchema.infer

export const OutputVariablesKeySchema = type('string').and(/[A-Za-z0-9@\-_]+/)

export type OutputVariablesKey = typeof OutputVariablesKeySchema.infer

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

export const postXAmzTargetCodePipeline20150709AcknowledgeJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.AcknowledgeJob'",
    })['~standard'],
  },
  json: { '~standard': AcknowledgeJobInputSchema['~standard'] },
  response: { '~standard': AcknowledgeJobOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.AcknowledgeThirdPartyJob'",
    })['~standard'],
  },
  json: { '~standard': AcknowledgeThirdPartyJobInputSchema['~standard'] },
  response: { '~standard': AcknowledgeThirdPartyJobOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709CreateCustomActionTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.CreateCustomActionType'",
    })['~standard'],
  },
  json: { '~standard': CreateCustomActionTypeInputSchema['~standard'] },
  response: { '~standard': CreateCustomActionTypeOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709CreatePipelineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.CreatePipeline'",
    })['~standard'],
  },
  json: { '~standard': CreatePipelineInputSchema['~standard'] },
  response: { '~standard': CreatePipelineOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709DeleteCustomActionTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.DeleteCustomActionType'",
    })['~standard'],
  },
  json: { '~standard': DeleteCustomActionTypeInputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709DeletePipelineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.DeletePipeline'",
    })['~standard'],
  },
  json: { '~standard': DeletePipelineInputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709DeleteWebhookHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.DeleteWebhook'",
    })['~standard'],
  },
  json: { '~standard': DeleteWebhookInputSchema['~standard'] },
  response: { '~standard': DeleteWebhookOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdPartyHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'CodePipeline_20150709.DeregisterWebhookWithThirdParty'",
      })['~standard'],
    },
    json: { '~standard': DeregisterWebhookWithThirdPartyInputSchema['~standard'] },
    response: { '~standard': DeregisterWebhookWithThirdPartyOutputSchema['~standard'] },
  })

export const postXAmzTargetCodePipeline20150709DisableStageTransitionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.DisableStageTransition'",
    })['~standard'],
  },
  json: { '~standard': DisableStageTransitionInputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709EnableStageTransitionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.EnableStageTransition'",
    })['~standard'],
  },
  json: { '~standard': EnableStageTransitionInputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709GetActionTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.GetActionType'",
    })['~standard'],
  },
  json: { '~standard': GetActionTypeInputSchema['~standard'] },
  response: { '~standard': GetActionTypeOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709GetJobDetailsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.GetJobDetails'",
    })['~standard'],
  },
  json: { '~standard': GetJobDetailsInputSchema['~standard'] },
  response: { '~standard': GetJobDetailsOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709GetPipelineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.GetPipeline'",
    })['~standard'],
  },
  json: { '~standard': GetPipelineInputSchema['~standard'] },
  response: { '~standard': GetPipelineOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709GetPipelineExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.GetPipelineExecution'",
    })['~standard'],
  },
  json: { '~standard': GetPipelineExecutionInputSchema['~standard'] },
  response: { '~standard': GetPipelineExecutionOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709GetPipelineStateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.GetPipelineState'",
    })['~standard'],
  },
  json: { '~standard': GetPipelineStateInputSchema['~standard'] },
  response: { '~standard': GetPipelineStateOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709GetThirdPartyJobDetailsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.GetThirdPartyJobDetails'",
    })['~standard'],
  },
  json: { '~standard': GetThirdPartyJobDetailsInputSchema['~standard'] },
  response: { '~standard': GetThirdPartyJobDetailsOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709ListActionExecutionsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.ListActionExecutions'",
    })['~standard'],
  },
  json: { '~standard': ListActionExecutionsInputSchema['~standard'] },
  response: { '~standard': ListActionExecutionsOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709ListActionTypesHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.ListActionTypes'",
    })['~standard'],
  },
  json: { '~standard': ListActionTypesInputSchema['~standard'] },
  response: { '~standard': ListActionTypesOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709ListPipelineExecutionsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.ListPipelineExecutions'",
    })['~standard'],
  },
  json: { '~standard': ListPipelineExecutionsInputSchema['~standard'] },
  response: { '~standard': ListPipelineExecutionsOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709ListPipelinesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.ListPipelines'",
    })['~standard'],
  },
  json: { '~standard': ListPipelinesInputSchema['~standard'] },
  response: { '~standard': ListPipelinesOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709ListTagsForResourceHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceInputSchema['~standard'] },
  response: { '~standard': ListTagsForResourceOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709ListWebhooksHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.ListWebhooks'",
    })['~standard'],
  },
  json: { '~standard': ListWebhooksInputSchema['~standard'] },
  response: { '~standard': ListWebhooksOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709PollForJobsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.PollForJobs'",
    })['~standard'],
  },
  json: { '~standard': PollForJobsInputSchema['~standard'] },
  response: { '~standard': PollForJobsOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709PollForThirdPartyJobsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.PollForThirdPartyJobs'",
    })['~standard'],
  },
  json: { '~standard': PollForThirdPartyJobsInputSchema['~standard'] },
  response: { '~standard': PollForThirdPartyJobsOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709PutActionRevisionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.PutActionRevision'",
    })['~standard'],
  },
  json: { '~standard': PutActionRevisionInputSchema['~standard'] },
  response: { '~standard': PutActionRevisionOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709PutApprovalResultHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.PutApprovalResult'",
    })['~standard'],
  },
  json: { '~standard': PutApprovalResultInputSchema['~standard'] },
  response: { '~standard': PutApprovalResultOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709PutJobFailureResultHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.PutJobFailureResult'",
    })['~standard'],
  },
  json: { '~standard': PutJobFailureResultInputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709PutJobSuccessResultHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.PutJobSuccessResult'",
    })['~standard'],
  },
  json: { '~standard': PutJobSuccessResultInputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709PutThirdPartyJobFailureResultHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'CodePipeline_20150709.PutThirdPartyJobFailureResult'",
      })['~standard'],
    },
    json: { '~standard': PutThirdPartyJobFailureResultInputSchema['~standard'] },
  },
)

export const postXAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResultHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'CodePipeline_20150709.PutThirdPartyJobSuccessResult'",
      })['~standard'],
    },
    json: { '~standard': PutThirdPartyJobSuccessResultInputSchema['~standard'] },
  },
)

export const postXAmzTargetCodePipeline20150709PutWebhookHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.PutWebhook'",
    })['~standard'],
  },
  json: { '~standard': PutWebhookInputSchema['~standard'] },
  response: { '~standard': PutWebhookOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'CodePipeline_20150709.RegisterWebhookWithThirdParty'",
      })['~standard'],
    },
    json: { '~standard': RegisterWebhookWithThirdPartyInputSchema['~standard'] },
    response: { '~standard': RegisterWebhookWithThirdPartyOutputSchema['~standard'] },
  },
)

export const postXAmzTargetCodePipeline20150709RetryStageExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.RetryStageExecution'",
    })['~standard'],
  },
  json: { '~standard': RetryStageExecutionInputSchema['~standard'] },
  response: { '~standard': RetryStageExecutionOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709StartPipelineExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.StartPipelineExecution'",
    })['~standard'],
  },
  json: { '~standard': StartPipelineExecutionInputSchema['~standard'] },
  response: { '~standard': StartPipelineExecutionOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709StopPipelineExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.StopPipelineExecution'",
    })['~standard'],
  },
  json: { '~standard': StopPipelineExecutionInputSchema['~standard'] },
  response: { '~standard': StopPipelineExecutionOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceInputSchema['~standard'] },
  response: { '~standard': TagResourceOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceInputSchema['~standard'] },
  response: { '~standard': UntagResourceOutputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709UpdateActionTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.UpdateActionType'",
    })['~standard'],
  },
  json: { '~standard': UpdateActionTypeInputSchema['~standard'] },
})

export const postXAmzTargetCodePipeline20150709UpdatePipelineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.UpdatePipeline'",
    })['~standard'],
  },
  json: { '~standard': UpdatePipelineInputSchema['~standard'] },
  response: { '~standard': UpdatePipelineOutputSchema['~standard'] },
})
