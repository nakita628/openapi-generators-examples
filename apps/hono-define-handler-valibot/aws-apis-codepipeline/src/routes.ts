import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const JobStatusSchema = v.picklist([
  'Created',
  'Queued',
  'Dispatched',
  'InProgress',
  'TimedOut',
  'Succeeded',
  'Failed',
])

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const AcknowledgeJobOutputSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        JobStatusSchema,
        v.pipe(v.any(), v.description('Whether the job worker has received the specified job.')),
      ]),
    }),
  ),
  v.description('Represents the output of an AcknowledgeJob action.'),
)

export type AcknowledgeJobOutput = v.InferOutput<typeof AcknowledgeJobOutputSchema>

export const JobIdSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const NonceSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))

export type Nonce = v.InferOutput<typeof NonceSchema>

export const AcknowledgeJobInputSchema = v.pipe(
  v.object({
    jobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique system-generated ID of the job for which you want to confirm receipt.',
        ),
      ),
    ]),
    nonce: v.intersect([
      NonceSchema,
      v.pipe(
        v.any(),
        v.description(
          'A system-generated random number that CodePipeline uses to ensure that the job is being worked on by only one job worker. Get this number from the response of the <a>PollForJobs</a> request that returned this job.',
        ),
      ),
    ]),
  }),
  v.description('Represents the input of an AcknowledgeJob action.'),
)

export type AcknowledgeJobInput = v.InferOutput<typeof AcknowledgeJobInputSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InvalidNonceExceptionSchema = v.any()

export type InvalidNonceException = v.InferOutput<typeof InvalidNonceExceptionSchema>

export const JobNotFoundExceptionSchema = v.any()

export type JobNotFoundException = v.InferOutput<typeof JobNotFoundExceptionSchema>

export const AcknowledgeThirdPartyJobOutputSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        JobStatusSchema,
        v.pipe(v.any(), v.description('The status information for the third party job, if any.')),
      ]),
    }),
  ),
  v.description('Represents the output of an AcknowledgeThirdPartyJob action.'),
)

export type AcknowledgeThirdPartyJobOutput = v.InferOutput<
  typeof AcknowledgeThirdPartyJobOutputSchema
>

export const ThirdPartyJobIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type ThirdPartyJobId = v.InferOutput<typeof ThirdPartyJobIdSchema>

export const ClientTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const AcknowledgeThirdPartyJobInputSchema = v.pipe(
  v.object({
    jobId: v.intersect([
      ThirdPartyJobIdSchema,
      v.pipe(v.any(), v.description('The unique system-generated ID of the job.')),
    ]),
    nonce: v.intersect([
      NonceSchema,
      v.pipe(
        v.any(),
        v.description(
          'A system-generated random number that CodePipeline uses to ensure that the job is being worked on by only one job worker. Get this number from the response to a <a>GetThirdPartyJobDetails</a> request.',
        ),
      ),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The clientToken portion of the clientId and clientToken pair used to verify that the calling entity is allowed access to the job and its details.',
        ),
      ),
    ]),
  }),
  v.description('Represents the input of an AcknowledgeThirdPartyJob action.'),
)

export type AcknowledgeThirdPartyJobInput = v.InferOutput<
  typeof AcknowledgeThirdPartyJobInputSchema
>

export const InvalidClientTokenExceptionSchema = v.any()

export type InvalidClientTokenException = v.InferOutput<typeof InvalidClientTokenExceptionSchema>

export const ActionCategorySchema = v.picklist([
  'Source',
  'Build',
  'Deploy',
  'Test',
  'Invoke',
  'Approval',
])

export type ActionCategory = v.InferOutput<typeof ActionCategorySchema>

export const ActionOwnerSchema = v.picklist(['AWS', 'ThirdParty', 'Custom'])

export type ActionOwner = v.InferOutput<typeof ActionOwnerSchema>

export const ActionProviderSchema = v.pipe(
  v.string(),
  v.regex(/[0-9A-Za-z_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(35),
)

export type ActionProvider = v.InferOutput<typeof ActionProviderSchema>

export const VersionSchema = v.pipe(
  v.string(),
  v.regex(/[0-9A-Za-z_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(9),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const ActionTypeIdSchema = v.pipe(
  v.object({
    category: v.intersect([
      ActionCategorySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A category defines what kind of action can be taken in the stage, and constrains the provider type for the action. Valid categories are limited to one of the following values. </p> <ul> <li> <p>Source</p> </li> <li> <p>Build</p> </li> <li> <p>Test</p> </li> <li> <p>Deploy</p> </li> <li> <p>Invoke</p> </li> <li> <p>Approval</p> </li> </ul>',
        ),
      ),
    ]),
    owner: v.intersect([
      ActionOwnerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The creator of the action being called. There are three valid values for the <code>Owner</code> field in the action category section within your pipeline structure: <code>AWS</code>, <code>ThirdParty</code>, and <code>Custom</code>. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html#actions-valid-providers">Valid Action Types and Providers in CodePipeline</a>.',
        ),
      ),
    ]),
    provider: v.intersect([
      ActionProviderSchema,
      v.pipe(
        v.any(),
        v.description(
          'The provider of the service being called by the action. Valid providers are determined by the action category. For example, an action in the Deploy category type might have a provider of CodeDeploy, which would be specified as <code>CodeDeploy</code>. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html#actions-valid-providers">Valid Action Types and Providers in CodePipeline</a>.',
        ),
      ),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('A string that describes the action version.')),
    ]),
  }),
  v.description('Represents information about an action type.'),
)

export type ActionTypeId = v.InferOutput<typeof ActionTypeIdSchema>

export const UrlSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type Url = v.InferOutput<typeof UrlSchema>

export const UrlTemplateSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type UrlTemplate = v.InferOutput<typeof UrlTemplateSchema>

export const ActionTypeSettingsSchema = v.pipe(
  v.partial(
    v.object({
      thirdPartyConfigurationUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of a sign-up page where users can sign up for an external service and perform initial configuration of the action provided by that service.',
          ),
        ),
      ]),
      entityUrlTemplate: v.intersect([
        UrlTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL returned to the CodePipeline console that provides a deep link to the resources of the external system, such as the configuration page for a CodeDeploy deployment group. This link is provided as part of the action display in the pipeline.',
          ),
        ),
      ]),
      executionUrlTemplate: v.intersect([
        UrlTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL returned to the CodePipeline console that contains a link to the top-level landing page for the external system, such as the console page for CodeDeploy. This link is shown on the pipeline view page in the CodePipeline console and provides a link to the execution entity of the external action.',
          ),
        ),
      ]),
      revisionUrlTemplate: v.intersect([
        UrlTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL returned to the CodePipeline console that contains a link to the page where customers can update or change the configuration of the external action.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns information about the settings for an action type.'),
)

export type ActionTypeSettings = v.InferOutput<typeof ActionTypeSettingsSchema>

export const ActionConfigurationKeySchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type ActionConfigurationKey = v.InferOutput<typeof ActionConfigurationKeySchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const DescriptionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(160))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const ActionConfigurationPropertyTypeSchema = v.picklist(['String', 'Number', 'Boolean'])

export type ActionConfigurationPropertyType = v.InferOutput<
  typeof ActionConfigurationPropertyTypeSchema
>

export const ActionConfigurationPropertySchema = v.pipe(
  v.object({
    name: v.intersect([
      ActionConfigurationKeySchema,
      v.pipe(v.any(), v.description('The name of the action configuration property.')),
    ]),
    required: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether the configuration property is a required value.')),
    ]),
    key: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether the configuration property is a key.')),
    ]),
    secret: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Whether the configuration property is secret. Secrets are hidden from all calls except for <code>GetJobDetails</code>, <code>GetThirdPartyJobDetails</code>, <code>PollForJobs</code>, and <code>PollForThirdPartyJobs</code>.</p> <p>When updating a pipeline, passing * * * * * without changing any other values of the action preserves the previous value of the secret.</p>',
        ),
      ),
    ]),
    queryable: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates that the property is used with <code>PollForJobs</code>. When creating a custom action, an action can have up to one queryable property. If it has one, that property must be both required and not secret.</p> <p>If you create a pipeline with a custom action type, and that custom action contains a queryable property, the value for that configuration property is subject to other restrictions. The value must be less than or equal to twenty (20) characters. The value can contain only alphanumeric characters, underscores, and hyphens.</p>',
          ),
        ),
      ]),
    ),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description of the action configuration property that is displayed to users.',
          ),
        ),
      ]),
    ),
    type: v.optional(
      v.intersect([
        ActionConfigurationPropertyTypeSchema,
        v.pipe(v.any(), v.description('The type of the configuration property.')),
      ]),
    ),
  }),
  v.description('Represents information about an action configuration property.'),
)

export type ActionConfigurationProperty = v.InferOutput<typeof ActionConfigurationPropertySchema>

export const ActionConfigurationPropertyListSchema = v.pipe(
  v.array(ActionConfigurationPropertySchema),
  v.maxLength(10),
)

export type ActionConfigurationPropertyList = v.InferOutput<
  typeof ActionConfigurationPropertyListSchema
>

export const MinimumArtifactCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(5),
)

export type MinimumArtifactCount = v.InferOutput<typeof MinimumArtifactCountSchema>

export const MaximumArtifactCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(5),
)

export type MaximumArtifactCount = v.InferOutput<typeof MaximumArtifactCountSchema>

export const ArtifactDetailsSchema = v.pipe(
  v.object({
    minimumCount: v.intersect([
      MinimumArtifactCountSchema,
      v.pipe(
        v.any(),
        v.description('The minimum number of artifacts allowed for the action type.'),
      ),
    ]),
    maximumCount: v.intersect([
      MaximumArtifactCountSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of artifacts allowed for the action type.'),
      ),
    ]),
  }),
  v.description('Returns information about the details of an artifact.'),
)

export type ArtifactDetails = v.InferOutput<typeof ArtifactDetailsSchema>

export const ActionTypeSchema = v.pipe(
  v.object({
    id: v.intersect([
      ActionTypeIdSchema,
      v.pipe(v.any(), v.description('Represents information about an action type.')),
    ]),
    settings: v.optional(
      v.intersect([
        ActionTypeSettingsSchema,
        v.pipe(v.any(), v.description('The settings for the action type.')),
      ]),
    ),
    actionConfigurationProperties: v.optional(
      v.intersect([
        ActionConfigurationPropertyListSchema,
        v.pipe(v.any(), v.description('The configuration properties for the action type.')),
      ]),
    ),
    inputArtifactDetails: v.intersect([
      ArtifactDetailsSchema,
      v.pipe(
        v.any(),
        v.description('The details of the input artifact for the action, such as its commit ID.'),
      ),
    ]),
    outputArtifactDetails: v.intersect([
      ArtifactDetailsSchema,
      v.pipe(
        v.any(),
        v.description('The details of the output artifact of the action, such as its commit ID.'),
      ),
    ]),
  }),
  v.description('Returns information about the details of an action type.'),
)

export type ActionType = v.InferOutput<typeof ActionTypeSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description("The tag's key."))]),
    value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description("The tag's value."))]),
  }),
  v.description('A tag is a key-value pair that is used to manage the resource.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateCustomActionTypeOutputSchema = v.pipe(
  v.object({
    actionType: v.intersect([
      ActionTypeSchema,
      v.pipe(v.any(), v.description('Returns information about the details of an action type.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Specifies the tags applied to the custom action.')),
      ]),
    ),
  }),
  v.description('Represents the output of a <code>CreateCustomActionType</code> operation.'),
)

export type CreateCustomActionTypeOutput = v.InferOutput<typeof CreateCustomActionTypeOutputSchema>

export const CreateCustomActionTypeInputSchema = v.pipe(
  v.object({
    category: v.intersect([
      ActionCategorySchema,
      v.pipe(
        v.any(),
        v.description(
          'The category of the custom action, such as a build action or a test action.',
        ),
      ),
    ]),
    provider: v.intersect([
      ActionProviderSchema,
      v.pipe(
        v.any(),
        v.description('The provider of the service used in the custom action, such as CodeDeploy.'),
      ),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version identifier of the custom action.')),
    ]),
    settings: v.optional(
      v.intersect([
        ActionTypeSettingsSchema,
        v.pipe(
          v.any(),
          v.description('URLs that provide users information about this custom action.'),
        ),
      ]),
    ),
    configurationProperties: v.optional(
      v.intersect([
        ActionConfigurationPropertyListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The configuration properties for the custom action.</p> <note> <p>You can refer to a name in the configuration properties of the custom action within the URL templates by following the format of {Config:name}, as long as the configuration property is both required and not secret. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/how-to-create-custom-action.html">Create a Custom Action for a Pipeline</a>.</p> </note>',
          ),
        ),
      ]),
    ),
    inputArtifactDetails: v.intersect([
      ArtifactDetailsSchema,
      v.pipe(
        v.any(),
        v.description('The details of the input artifact for the action, such as its commit ID.'),
      ),
    ]),
    outputArtifactDetails: v.intersect([
      ArtifactDetailsSchema,
      v.pipe(
        v.any(),
        v.description('The details of the output artifact of the action, such as its commit ID.'),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags for the custom action.')),
      ]),
    ),
  }),
  v.description('Represents the input of a CreateCustomActionType operation.'),
)

export type CreateCustomActionTypeInput = v.InferOutput<typeof CreateCustomActionTypeInputSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const InvalidTagsExceptionSchema = v.any()

export type InvalidTagsException = v.InferOutput<typeof InvalidTagsExceptionSchema>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const PipelineNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9.@\-_]+/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type PipelineName = v.InferOutput<typeof PipelineNameSchema>

export const RoleArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[\w]+)*:iam::[0-9]{12}:role\/.*/),
  v.maxCodePoints(1024),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const ArtifactStoreTypeSchema = v.literal('S3')

export type ArtifactStoreType = v.InferOutput<typeof ArtifactStoreTypeSchema>

export const ArtifactStoreLocationSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\-\.]+/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type ArtifactStoreLocation = v.InferOutput<typeof ArtifactStoreLocationSchema>

export const EncryptionKeyIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400))

export type EncryptionKeyId = v.InferOutput<typeof EncryptionKeyIdSchema>

export const EncryptionKeyTypeSchema = v.literal('KMS')

export type EncryptionKeyType = v.InferOutput<typeof EncryptionKeyTypeSchema>

export const EncryptionKeySchema = v.pipe(
  v.object({
    id: v.intersect([
      EncryptionKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID used to identify the key. For an Amazon Web Services KMS key, you can use the key ID, the key ARN, or the alias ARN.</p> <note> <p>Aliases are recognized only in the account that created the KMS key. For cross-account actions, you can only use the key ID or key ARN to identify the key. Cross-account actions involve using the role from the other account (AccountB), so specifying the key ID will use the key from the other account (AccountB).</p> </note>',
        ),
      ),
    ]),
    type: v.intersect([
      EncryptionKeyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The type of encryption key, such as an Amazon Web Services KMS key. When creating or updating a pipeline, the value must be set to 'KMS'.",
        ),
      ),
    ]),
  }),
  v.description(
    'Represents information about the key used to encrypt data in the artifact store, such as an Amazon Web Services Key Management Service (Key Management Service) key.',
  ),
)

export type EncryptionKey = v.InferOutput<typeof EncryptionKeySchema>

export const ArtifactStoreSchema = v.pipe(
  v.object({
    type: v.intersect([
      ArtifactStoreTypeSchema,
      v.pipe(v.any(), v.description('The type of the artifact store, such as S3.')),
    ]),
    location: v.intersect([
      ArtifactStoreLocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The S3 bucket used for storing the artifacts for a pipeline. You can specify the name of an S3 bucket but not a folder in the bucket. A folder to contain the pipeline artifacts is created for you based on the name of the pipeline. You can use any S3 bucket in the same Amazon Web Services Region as the pipeline to store your pipeline artifacts.',
        ),
      ),
    ]),
    encryptionKey: v.optional(
      v.intersect([
        EncryptionKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The encryption key used to encrypt the data in the artifact store, such as an Amazon Web Services Key Management Service key. If this is undefined, the default key for Amazon S3 is used.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>The S3 bucket where artifacts for the pipeline are stored.</p> <note> <p>You must include either <code>artifactStore</code> or <code>artifactStores</code> in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use <code>artifactStores</code>.</p> </note>',
  ),
)

export type ArtifactStore = v.InferOutput<typeof ArtifactStoreSchema>

export const ArtifactStoreMapSchema = v.record(v.string(), ArtifactStoreSchema)

export type ArtifactStoreMap = v.InferOutput<typeof ArtifactStoreMapSchema>

export const StageNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9.@\-_]+/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type StageName = v.InferOutput<typeof StageNameSchema>

export const BlockerNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type BlockerName = v.InferOutput<typeof BlockerNameSchema>

export const BlockerTypeSchema = v.literal('Schedule')

export type BlockerType = v.InferOutput<typeof BlockerTypeSchema>

export const BlockerDeclarationSchema = v.pipe(
  v.object({
    name: v.intersect([
      BlockerNameSchema,
      v.pipe(v.any(), v.description('Reserved for future use.')),
    ]),
    type: v.intersect([
      BlockerTypeSchema,
      v.pipe(v.any(), v.description('Reserved for future use.')),
    ]),
  }),
  v.description('Reserved for future use.'),
)

export type BlockerDeclaration = v.InferOutput<typeof BlockerDeclarationSchema>

export const StageBlockerDeclarationListSchema = v.array(BlockerDeclarationSchema)

export type StageBlockerDeclarationList = v.InferOutput<typeof StageBlockerDeclarationListSchema>

export const ActionNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9.@\-_]+/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ActionName = v.InferOutput<typeof ActionNameSchema>

export const ActionRunOrderSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999))

export type ActionRunOrder = v.InferOutput<typeof ActionRunOrderSchema>

export const ActionConfigurationValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type ActionConfigurationValue = v.InferOutput<typeof ActionConfigurationValueSchema>

export const ActionConfigurationMapSchema = v.record(v.string(), ActionConfigurationValueSchema)

export type ActionConfigurationMap = v.InferOutput<typeof ActionConfigurationMapSchema>

export const ArtifactNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ArtifactName = v.InferOutput<typeof ArtifactNameSchema>

export const OutputArtifactSchema = v.pipe(
  v.object({
    name: v.intersect([
      ArtifactNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the output of an artifact, such as "My App".</p> <p>The input artifact of an action must exactly match the output artifact declared in a preceding action, but the input artifact does not have to be the next action in strict sequence from the action that provided the output artifact. Actions in parallel can declare different output artifacts, which are in turn consumed by different following actions.</p> <p>Output artifact names must be unique within a pipeline.</p>',
        ),
      ),
    ]),
  }),
  v.description('Represents information about the output of an action.'),
)

export type OutputArtifact = v.InferOutput<typeof OutputArtifactSchema>

export const OutputArtifactListSchema = v.array(OutputArtifactSchema)

export type OutputArtifactList = v.InferOutput<typeof OutputArtifactListSchema>

export const InputArtifactSchema = v.pipe(
  v.object({
    name: v.intersect([
      ArtifactNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the artifact to be worked on (for example, "My App").</p> <p>Artifacts are the files that are worked on by actions in the pipeline. See the action configuration for each action for details about artifact parameters. For example, the S3 source action input artifact is a file name (or file path), and the files are generally provided as a ZIP file. Example artifact name: SampleApp_Windows.zip</p> <p>The input artifact of an action must exactly match the output artifact declared in a preceding action, but the input artifact does not have to be the next action in strict sequence from the action that provided the output artifact. Actions in parallel can declare different output artifacts, which are in turn consumed by different following actions.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents information about an artifact to be worked on, such as a test or build artifact.',
  ),
)

export type InputArtifact = v.InferOutput<typeof InputArtifactSchema>

export const InputArtifactListSchema = v.array(InputArtifactSchema)

export type InputArtifactList = v.InferOutput<typeof InputArtifactListSchema>

export const AWSRegionNameSchema = v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(30))

export type AWSRegionName = v.InferOutput<typeof AWSRegionNameSchema>

export const ActionNamespaceSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9@\-_]+/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ActionNamespace = v.InferOutput<typeof ActionNamespaceSchema>

export const ActionDeclarationSchema = v.pipe(
  v.object({
    name: v.intersect([
      ActionNameSchema,
      v.pipe(v.any(), v.description("The action declaration's name.")),
    ]),
    actionTypeId: v.intersect([
      ActionTypeIdSchema,
      v.pipe(v.any(), v.description('Specifies the action type and the provider of the action.')),
    ]),
    runOrder: v.optional(
      v.intersect([
        ActionRunOrderSchema,
        v.pipe(v.any(), v.description('The order in which actions are run.')),
      ]),
    ),
    configuration: v.optional(
      v.intersect([
        ActionConfigurationMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The action\'s configuration. These are key-value pairs that specify input values for an action. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html#action-requirements">Action Structure Requirements in CodePipeline</a>. For the list of configuration properties for the CloudFormation action type in CodePipeline, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/continuous-delivery-codepipeline-action-reference.html">Configuration Properties Reference</a> in the <i>CloudFormation User Guide</i>. For template snippets with examples, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/continuous-delivery-codepipeline-parameter-override-functions.html">Using Parameter Override Functions with CodePipeline Pipelines</a> in the <i>CloudFormation User Guide</i>.</p> <p>The values can be represented in either JSON or YAML format. For example, the JSON configuration item format is as follows: </p> <p> <i>JSON:</i> </p> <p> <code>"Configuration" : { Key : Value },</code> </p>',
          ),
        ),
      ]),
    ),
    outputArtifacts: v.optional(
      v.intersect([
        OutputArtifactListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or ID of the result of the action declaration, such as a test or build artifact.',
          ),
        ),
      ]),
    ),
    inputArtifacts: v.optional(
      v.intersect([
        InputArtifactListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or ID of the artifact consumed by the action, such as a test or build artifact.',
          ),
        ),
      ]),
    ),
    roleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the IAM service role that performs the declared action. This is assumed through the roleArn for the pipeline.',
          ),
        ),
      ]),
    ),
    region: v.optional(
      v.intersect([
        AWSRegionNameSchema,
        v.pipe(
          v.any(),
          v.description("The action declaration's Amazon Web Services Region, such as us-east-1."),
        ),
      ]),
    ),
    namespace: v.optional(
      v.intersect([
        ActionNamespaceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The variable namespace associated with the action. All variables produced as output by this action fall under this namespace.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents information about an action declaration.'),
)

export type ActionDeclaration = v.InferOutput<typeof ActionDeclarationSchema>

export const StageActionDeclarationListSchema = v.array(ActionDeclarationSchema)

export type StageActionDeclarationList = v.InferOutput<typeof StageActionDeclarationListSchema>

export const StageDeclarationSchema = v.pipe(
  v.object({
    name: v.intersect([StageNameSchema, v.pipe(v.any(), v.description('The name of the stage.'))]),
    blockers: v.optional(
      v.intersect([
        StageBlockerDeclarationListSchema,
        v.pipe(v.any(), v.description('Reserved for future use.')),
      ]),
    ),
    actions: v.intersect([
      StageActionDeclarationListSchema,
      v.pipe(v.any(), v.description('The actions included in a stage.')),
    ]),
  }),
  v.description('Represents information about a stage and its definition.'),
)

export type StageDeclaration = v.InferOutput<typeof StageDeclarationSchema>

export const PipelineStageDeclarationListSchema = v.array(StageDeclarationSchema)

export type PipelineStageDeclarationList = v.InferOutput<typeof PipelineStageDeclarationListSchema>

export const PipelineVersionSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type PipelineVersion = v.InferOutput<typeof PipelineVersionSchema>

export const PipelineDeclarationSchema = v.pipe(
  v.object({
    name: v.intersect([
      PipelineNameSchema,
      v.pipe(v.any(), v.description('The name of the pipeline.')),
    ]),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) for CodePipeline to use to either perform actions with no <code>actionRoleArn</code>, or to use to assume roles for actions with an <code>actionRoleArn</code>.',
        ),
      ),
    ]),
    artifactStore: v.optional(
      v.intersect([
        ArtifactStoreSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Represents information about the S3 bucket where artifacts are stored for the pipeline.</p> <note> <p>You must include either <code>artifactStore</code> or <code>artifactStores</code> in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use <code>artifactStores</code>.</p> </note>',
          ),
        ),
      ]),
    ),
    artifactStores: v.optional(
      v.intersect([
        ArtifactStoreMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A mapping of <code>artifactStore</code> objects and their corresponding Amazon Web Services Regions. There must be an artifact store for the pipeline Region and for each cross-region action in the pipeline.</p> <note> <p>You must include either <code>artifactStore</code> or <code>artifactStores</code> in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use <code>artifactStores</code>.</p> </note>',
          ),
        ),
      ]),
    ),
    stages: v.intersect([
      PipelineStageDeclarationListSchema,
      v.pipe(v.any(), v.description('The stage in which to perform the action.')),
    ]),
    version: v.optional(
      v.intersect([
        PipelineVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version number of the pipeline. A new pipeline always has a version number of 1. This number is incremented when a pipeline is updated.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the structure of actions and stages to be performed in the pipeline.'),
)

export type PipelineDeclaration = v.InferOutput<typeof PipelineDeclarationSchema>

export const CreatePipelineOutputSchema = v.pipe(
  v.partial(
    v.object({
      pipeline: v.intersect([
        PipelineDeclarationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the structure of actions and stages to be performed in the pipeline. ',
          ),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Specifies the tags applied to the pipeline.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>CreatePipeline</code> action.'),
)

export type CreatePipelineOutput = v.InferOutput<typeof CreatePipelineOutputSchema>

export const CreatePipelineInputSchema = v.pipe(
  v.object({
    pipeline: v.intersect([
      PipelineDeclarationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the structure of actions and stages to be performed in the pipeline. ',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags for the pipeline.'))]),
    ),
  }),
  v.description('Represents the input of a <code>CreatePipeline</code> action.'),
)

export type CreatePipelineInput = v.InferOutput<typeof CreatePipelineInputSchema>

export const PipelineNameInUseExceptionSchema = v.any()

export type PipelineNameInUseException = v.InferOutput<typeof PipelineNameInUseExceptionSchema>

export const InvalidStageDeclarationExceptionSchema = v.any()

export type InvalidStageDeclarationException = v.InferOutput<
  typeof InvalidStageDeclarationExceptionSchema
>

export const InvalidActionDeclarationExceptionSchema = v.any()

export type InvalidActionDeclarationException = v.InferOutput<
  typeof InvalidActionDeclarationExceptionSchema
>

export const InvalidBlockerDeclarationExceptionSchema = v.any()

export type InvalidBlockerDeclarationException = v.InferOutput<
  typeof InvalidBlockerDeclarationExceptionSchema
>

export const InvalidStructureExceptionSchema = v.any()

export type InvalidStructureException = v.InferOutput<typeof InvalidStructureExceptionSchema>

export const DeleteCustomActionTypeInputSchema = v.pipe(
  v.object({
    category: v.intersect([
      ActionCategorySchema,
      v.pipe(
        v.any(),
        v.description(
          'The category of the custom action that you want to delete, such as source or deploy.',
        ),
      ),
    ]),
    provider: v.intersect([
      ActionProviderSchema,
      v.pipe(
        v.any(),
        v.description('The provider of the service used in the custom action, such as CodeDeploy.'),
      ),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the custom action to delete.')),
    ]),
  }),
  v.description(
    'Represents the input of a <code>DeleteCustomActionType</code> operation. The custom action will be marked as deleted.',
  ),
)

export type DeleteCustomActionTypeInput = v.InferOutput<typeof DeleteCustomActionTypeInputSchema>

export const DeletePipelineInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      PipelineNameSchema,
      v.pipe(v.any(), v.description('The name of the pipeline to be deleted.')),
    ]),
  }),
  v.description('Represents the input of a <code>DeletePipeline</code> action.'),
)

export type DeletePipelineInput = v.InferOutput<typeof DeletePipelineInputSchema>

export const DeleteWebhookOutputSchema = v.partial(v.object({}))

export type DeleteWebhookOutput = v.InferOutput<typeof DeleteWebhookOutputSchema>

export const WebhookNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9.@\-_]+/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type WebhookName = v.InferOutput<typeof WebhookNameSchema>

export const DeleteWebhookInputSchema = v.object({
  name: v.intersect([
    WebhookNameSchema,
    v.pipe(v.any(), v.description('The name of the webhook you want to delete.')),
  ]),
})

export type DeleteWebhookInput = v.InferOutput<typeof DeleteWebhookInputSchema>

export const DeregisterWebhookWithThirdPartyOutputSchema = v.partial(v.object({}))

export type DeregisterWebhookWithThirdPartyOutput = v.InferOutput<
  typeof DeregisterWebhookWithThirdPartyOutputSchema
>

export const DeregisterWebhookWithThirdPartyInputSchema = v.partial(
  v.object({
    webhookName: v.intersect([
      WebhookNameSchema,
      v.pipe(v.any(), v.description('The name of the webhook you want to deregister.')),
    ]),
  }),
)

export type DeregisterWebhookWithThirdPartyInput = v.InferOutput<
  typeof DeregisterWebhookWithThirdPartyInputSchema
>

export const WebhookNotFoundExceptionSchema = v.any()

export type WebhookNotFoundException = v.InferOutput<typeof WebhookNotFoundExceptionSchema>

export const StageTransitionTypeSchema = v.picklist(['Inbound', 'Outbound'])

export type StageTransitionType = v.InferOutput<typeof StageTransitionTypeSchema>

export const DisabledReasonSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9!@ \(\)\.\*\?\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(300),
)

export type DisabledReason = v.InferOutput<typeof DisabledReasonSchema>

export const DisableStageTransitionInputSchema = v.pipe(
  v.object({
    pipelineName: v.intersect([
      PipelineNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the pipeline in which you want to disable the flow of artifacts from one stage to another.',
        ),
      ),
    ]),
    stageName: v.intersect([
      StageNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the stage where you want to disable the inbound or outbound transition of artifacts.',
        ),
      ),
    ]),
    transitionType: v.intersect([
      StageTransitionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether artifacts are prevented from transitioning into the stage and being processed by the actions in that stage (inbound), or prevented from transitioning from the stage after they have been processed by the actions in that stage (outbound).',
        ),
      ),
    ]),
    reason: v.intersect([
      DisabledReasonSchema,
      v.pipe(
        v.any(),
        v.description(
          'The reason given to the user that a stage is disabled, such as waiting for manual approval or manual tests. This message is displayed in the pipeline console UI.',
        ),
      ),
    ]),
  }),
  v.description('Represents the input of a <code>DisableStageTransition</code> action.'),
)

export type DisableStageTransitionInput = v.InferOutput<typeof DisableStageTransitionInputSchema>

export const PipelineNotFoundExceptionSchema = v.any()

export type PipelineNotFoundException = v.InferOutput<typeof PipelineNotFoundExceptionSchema>

export const StageNotFoundExceptionSchema = v.any()

export type StageNotFoundException = v.InferOutput<typeof StageNotFoundExceptionSchema>

export const EnableStageTransitionInputSchema = v.pipe(
  v.object({
    pipelineName: v.intersect([
      PipelineNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the pipeline in which you want to enable the flow of artifacts from one stage to another.',
        ),
      ),
    ]),
    stageName: v.intersect([
      StageNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the stage where you want to enable the transition of artifacts, either into the stage (inbound) or from that stage to the next stage (outbound).',
        ),
      ),
    ]),
    transitionType: v.intersect([
      StageTransitionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether artifacts are allowed to enter the stage and be processed by the actions in that stage (inbound) or whether already processed artifacts are allowed to transition to the next stage (outbound).',
        ),
      ),
    ]),
  }),
  v.description('Represents the input of an <code>EnableStageTransition</code> action.'),
)

export type EnableStageTransitionInput = v.InferOutput<typeof EnableStageTransitionInputSchema>

export const ActionTypeDescriptionSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ActionTypeDescription = v.InferOutput<typeof ActionTypeDescriptionSchema>

export const LambdaFunctionArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[\w]+)*:lambda:.+:[0-9]{12}:function:.+/),
  v.minCodePoints(1),
  v.maxCodePoints(140),
)

export type LambdaFunctionArn = v.InferOutput<typeof LambdaFunctionArnSchema>

export const LambdaExecutorConfigurationSchema = v.pipe(
  v.object({
    lambdaFunctionArn: v.intersect([
      LambdaFunctionArnSchema,
      v.pipe(v.any(), v.description('The ARN of the Lambda function used by the action engine.')),
    ]),
  }),
  v.description(
    'Details about the configuration for the <code>Lambda</code> action engine, or executor.',
  ),
)

export type LambdaExecutorConfiguration = v.InferOutput<typeof LambdaExecutorConfigurationSchema>

export const AccountIdSchema = v.pipe(v.string(), v.regex(/[0-9]{12}/))

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const PollingAccountListSchema = v.pipe(
  v.array(AccountIdSchema),
  v.minLength(1),
  v.maxLength(1000),
)

export type PollingAccountList = v.InferOutput<typeof PollingAccountListSchema>

export const ServicePrincipalSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type ServicePrincipal = v.InferOutput<typeof ServicePrincipalSchema>

export const PollingServicePrincipalListSchema = v.pipe(
  v.array(ServicePrincipalSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type PollingServicePrincipalList = v.InferOutput<typeof PollingServicePrincipalListSchema>

export const JobWorkerExecutorConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      pollingAccounts: v.intersect([
        PollingAccountListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The accounts in which the job worker is configured and might poll for jobs as part of the action execution.',
          ),
        ),
      ]),
      pollingServicePrincipals: v.intersect([
        PollingServicePrincipalListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The service Principals in which the job worker is configured and might poll for jobs as part of the action execution.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Details about the polling configuration for the <code>JobWorker</code> action engine, or executor.',
  ),
)

export type JobWorkerExecutorConfiguration = v.InferOutput<
  typeof JobWorkerExecutorConfigurationSchema
>

export const ExecutorConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      lambdaExecutorConfiguration: v.intersect([
        LambdaExecutorConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Details about the <code>Lambda</code> executor of the action type.'),
        ),
      ]),
      jobWorkerExecutorConfiguration: v.intersect([
        JobWorkerExecutorConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Details about the <code>JobWorker</code> executor of the action type.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The action engine, or executor, related to the supported integration model used to create and update the action type. The available executor types are <code>Lambda</code> and <code>JobWorker</code>.',
  ),
)

export type ExecutorConfiguration = v.InferOutput<typeof ExecutorConfigurationSchema>

export const ExecutorTypeSchema = v.picklist(['JobWorker', 'Lambda'])

export type ExecutorType = v.InferOutput<typeof ExecutorTypeSchema>

export const PolicyStatementsTemplateSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type PolicyStatementsTemplate = v.InferOutput<typeof PolicyStatementsTemplateSchema>

export const JobTimeoutSchema = v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(43200))

export type JobTimeout = v.InferOutput<typeof JobTimeoutSchema>

export const ActionTypeExecutorSchema = v.pipe(
  v.object({
    configuration: v.intersect([
      ExecutorConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The action configuration properties for the action type. These properties are specified in the action definition when the action type is created.',
        ),
      ),
    ]),
    type: v.intersect([
      ExecutorTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The integration model used to create and update the action type, <code>Lambda</code> or <code>JobWorker</code>. ',
        ),
      ),
    ]),
    policyStatementsTemplate: v.optional(
      v.intersect([
        PolicyStatementsTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The policy statement that specifies the permissions in the CodePipeline customer account that are needed to successfully run an action.</p> <p>To grant permission to another account, specify the account ID as the Principal, a domain-style identifier defined by the service, for example <code>codepipeline.amazonaws.com</code>.</p> <note> <p>The size of the passed JSON policy document cannot exceed 2048 characters.</p> </note>',
          ),
        ),
      ]),
    ),
    jobTimeout: v.optional(
      v.intersect([
        JobTimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timeout in seconds for the job. An action execution can have multiple jobs. This is the timeout for a single job, not the entire action execution.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The action engine, or executor, for an action type created for a provider, where the action is to be used by customers of the provider. The action engine is associated with the model used to create and update the action, such as the Lambda integration model.',
  ),
)

export type ActionTypeExecutor = v.InferOutput<typeof ActionTypeExecutorSchema>

export const ActionTypeOwnerSchema = v.pipe(v.string(), v.regex(/AWS|ThirdParty/))

export type ActionTypeOwner = v.InferOutput<typeof ActionTypeOwnerSchema>

export const ActionTypeIdentifierSchema = v.pipe(
  v.object({
    category: v.intersect([
      ActionCategorySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Defines what kind of action can be taken in the stage, one of the following:</p> <ul> <li> <p> <code>Source</code> </p> </li> <li> <p> <code>Build</code> </p> </li> <li> <p> <code>Test</code> </p> </li> <li> <p> <code>Deploy</code> </p> </li> <li> <p> <code>Approval</code> </p> </li> <li> <p> <code>Invoke</code> </p> </li> </ul>',
        ),
      ),
    ]),
    owner: v.intersect([
      ActionTypeOwnerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The creator of the action type being called: <code>AWS</code> or <code>ThirdParty</code>.',
        ),
      ),
    ]),
    provider: v.intersect([
      ActionProviderSchema,
      v.pipe(
        v.any(),
        v.description(
          'The provider of the action type being called. The provider name is supplied when the action type is created.',
        ),
      ),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('A string that describes the action type version.')),
    ]),
  }),
  v.description('Specifies the category, owner, provider, and version of the action type.'),
)

export type ActionTypeIdentifier = v.InferOutput<typeof ActionTypeIdentifierSchema>

export const MinimumActionTypeArtifactCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(10),
)

export type MinimumActionTypeArtifactCount = v.InferOutput<
  typeof MinimumActionTypeArtifactCountSchema
>

export const MaximumActionTypeArtifactCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(10),
)

export type MaximumActionTypeArtifactCount = v.InferOutput<
  typeof MaximumActionTypeArtifactCountSchema
>

export const ActionTypeArtifactDetailsSchema = v.pipe(
  v.object({
    minimumCount: v.intersect([
      MinimumActionTypeArtifactCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The minimum number of artifacts that can be used with the action type. For example, you should specify a minimum and maximum of zero input artifacts for an action type with a category of <code>source</code>.',
        ),
      ),
    ]),
    maximumCount: v.intersect([
      MaximumActionTypeArtifactCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of artifacts that can be used with the actiontype. For example, you should specify a minimum and maximum of zero input artifacts for an action type with a category of <code>source</code>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Information about parameters for artifacts associated with the action type, such as the minimum and maximum artifacts allowed.',
  ),
)

export type ActionTypeArtifactDetails = v.InferOutput<typeof ActionTypeArtifactDetailsSchema>

export const AllowedAccountSchema = v.pipe(v.string(), v.regex(/[0-9]{12}|\*/))

export type AllowedAccount = v.InferOutput<typeof AllowedAccountSchema>

export const AllowedAccountsSchema = v.pipe(
  v.array(AllowedAccountSchema),
  v.minLength(1),
  v.maxLength(1000),
)

export type AllowedAccounts = v.InferOutput<typeof AllowedAccountsSchema>

export const ActionTypePermissionsSchema = v.pipe(
  v.object({
    allowedAccounts: v.intersect([
      AllowedAccountsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of Amazon Web Services account IDs with access to use the action type in their pipelines.',
        ),
      ),
    ]),
  }),
  v.description('Details identifying the users with permissions to use the action type.'),
)

export type ActionTypePermissions = v.InferOutput<typeof ActionTypePermissionsSchema>

export const ActionTypeUrlsSchema = v.pipe(
  v.partial(
    v.object({
      configurationUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL returned to the CodePipeline console that contains a link to the page where customers can configure the external action.',
          ),
        ),
      ]),
      entityUrlTemplate: v.intersect([
        UrlTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL returned to the CodePipeline console that provides a deep link to the resources of the external system, such as a status page. This link is provided as part of the action display in the pipeline.',
          ),
        ),
      ]),
      executionUrlTemplate: v.intersect([
        UrlTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The link to an execution page for the action type in progress. For example, for a CodeDeploy action, this link is shown on the pipeline view page in the CodePipeline console, and it links to a CodeDeploy status page.',
          ),
        ),
      ]),
      revisionUrlTemplate: v.intersect([
        UrlTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL returned to the CodePipeline console that contains a link to the page where customers can update or change the configuration of the external action.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Returns information about URLs for web pages that display to customers as links on the pipeline view, such as an external configuration page for the action type.',
  ),
)

export type ActionTypeUrls = v.InferOutput<typeof ActionTypeUrlsSchema>

export const ActionTypeDeclarationSchema = v.pipe(
  v.object({
    description: v.optional(
      v.intersect([
        ActionTypeDescriptionSchema,
        v.pipe(v.any(), v.description('The description for the action type to be updated.')),
      ]),
    ),
    executor: v.intersect([
      ActionTypeExecutorSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the executor for an action type that was created with any supported integration model.',
        ),
      ),
    ]),
    id: v.intersect([
      ActionTypeIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'The action category, owner, provider, and version of the action type to be updated.',
        ),
      ),
    ]),
    inputArtifactDetails: v.intersect([
      ActionTypeArtifactDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Details for the artifacts, such as application files, to be worked on by the action. For example, the minimum and maximum number of input artifacts allowed.',
        ),
      ),
    ]),
    outputArtifactDetails: v.intersect([
      ActionTypeArtifactDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Details for the output artifacts, such as a built application, that are the result of the action. For example, the minimum and maximum number of output artifacts allowed.',
        ),
      ),
    ]),
    permissions: v.optional(
      v.intersect([
        ActionTypePermissionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details identifying the accounts with permissions to use the action type.',
          ),
        ),
      ]),
    ),
    properties: v.optional(
      v.pipe(v.any(), v.description('The properties of the action type to be updated.')),
    ),
    urls: v.optional(
      v.intersect([
        ActionTypeUrlsSchema,
        v.pipe(v.any(), v.description('The links associated with the action type to be updated.')),
      ]),
    ),
  }),
  v.description(
    'The parameters for the action type definition that are provided when the action type is created or updated.',
  ),
)

export type ActionTypeDeclaration = v.InferOutput<typeof ActionTypeDeclarationSchema>

export const GetActionTypeOutputSchema = v.partial(
  v.object({
    actionType: v.intersect([
      ActionTypeDeclarationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The action type information for the requested action type, such as the action type ID.',
        ),
      ),
    ]),
  }),
)

export type GetActionTypeOutput = v.InferOutput<typeof GetActionTypeOutputSchema>

export const GetActionTypeInputSchema = v.object({
  category: v.intersect([
    ActionCategorySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Defines what kind of action can be taken in the stage. The following are the valid values:</p> <ul> <li> <p> <code>Source</code> </p> </li> <li> <p> <code>Build</code> </p> </li> <li> <p> <code>Test</code> </p> </li> <li> <p> <code>Deploy</code> </p> </li> <li> <p> <code>Approval</code> </p> </li> <li> <p> <code>Invoke</code> </p> </li> </ul>',
      ),
    ),
  ]),
  owner: v.intersect([
    ActionTypeOwnerSchema,
    v.pipe(
      v.any(),
      v.description(
        'The creator of an action type that was created with any supported integration model. There are two valid values: <code>AWS</code> and <code>ThirdParty</code>.',
      ),
    ),
  ]),
  provider: v.intersect([
    ActionProviderSchema,
    v.pipe(
      v.any(),
      v.description(
        'The provider of the action type being called. The provider name is specified when the action type is created.',
      ),
    ),
  ]),
  version: v.intersect([
    VersionSchema,
    v.pipe(v.any(), v.description('A string that describes the action type version.')),
  ]),
})

export type GetActionTypeInput = v.InferOutput<typeof GetActionTypeInputSchema>

export const ActionTypeNotFoundExceptionSchema = v.any()

export type ActionTypeNotFoundException = v.InferOutput<typeof ActionTypeNotFoundExceptionSchema>

export const ActionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      configuration: v.intersect([
        ActionConfigurationMapSchema,
        v.pipe(v.any(), v.description('The configuration data for the action.')),
      ]),
    }),
  ),
  v.description('Represents information about an action configuration.'),
)

export type ActionConfiguration = v.InferOutput<typeof ActionConfigurationSchema>

export const StageContextSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        StageNameSchema,
        v.pipe(v.any(), v.description('The name of the stage.')),
      ]),
    }),
  ),
  v.description('Represents information about a stage to a job worker.'),
)

export type StageContext = v.InferOutput<typeof StageContextSchema>

export const ActionExecutionIdSchema = v.string()

export type ActionExecutionId = v.InferOutput<typeof ActionExecutionIdSchema>

export const ActionContextSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ActionNameSchema,
        v.pipe(v.any(), v.description('The name of the action in the context of a job.')),
      ]),
      actionExecutionId: v.intersect([
        ActionExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The system-generated unique ID that corresponds to an action's execution.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the context of an action in the stage of a pipeline to a job worker.'),
)

export type ActionContext = v.InferOutput<typeof ActionContextSchema>

export const PipelineArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[\w]+)*:codepipeline:.+:[0-9]{12}:.+/),
)

export type PipelineArn = v.InferOutput<typeof PipelineArnSchema>

export const PipelineExecutionIdSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
)

export type PipelineExecutionId = v.InferOutput<typeof PipelineExecutionIdSchema>

export const PipelineContextSchema = v.pipe(
  v.partial(
    v.object({
      pipelineName: v.intersect([
        PipelineNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the pipeline. This is a user-specified value. Pipeline names must be unique across all pipeline names under an Amazon Web Services account.',
          ),
        ),
      ]),
      stage: v.intersect([
        StageContextSchema,
        v.pipe(v.any(), v.description('The stage of the pipeline.')),
      ]),
      action: v.intersect([
        ActionContextSchema,
        v.pipe(
          v.any(),
          v.description('The context of an action to a job worker in the stage of a pipeline.'),
        ),
      ]),
      pipelineArn: v.intersect([
        PipelineArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the pipeline.')),
      ]),
      pipelineExecutionId: v.intersect([
        PipelineExecutionIdSchema,
        v.pipe(v.any(), v.description('The execution ID of the pipeline.')),
      ]),
    }),
  ),
  v.description(
    '<p>Represents information about a pipeline to a job worker.</p> <note> <p>PipelineContext contains <code>pipelineArn</code> and <code>pipelineExecutionId</code> for custom action jobs. The <code>pipelineArn</code> and <code>pipelineExecutionId</code> fields are not populated for ThirdParty action jobs.</p> </note>',
  ),
)

export type PipelineContext = v.InferOutput<typeof PipelineContextSchema>

export const RevisionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1500))

export type Revision = v.InferOutput<typeof RevisionSchema>

export const ArtifactLocationTypeSchema = v.literal('S3')

export type ArtifactLocationType = v.InferOutput<typeof ArtifactLocationTypeSchema>

export const S3BucketNameSchema = v.string()

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = v.string()

export type S3ObjectKey = v.InferOutput<typeof S3ObjectKeySchema>

export const S3ArtifactLocationSchema = v.pipe(
  v.object({
    bucketName: v.intersect([
      S3BucketNameSchema,
      v.pipe(v.any(), v.description('The name of the S3 bucket.')),
    ]),
    objectKey: v.intersect([
      S3ObjectKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The key of the object in the S3 bucket, which uniquely identifies the object in the bucket.',
        ),
      ),
    ]),
  }),
  v.description('The location of the S3 bucket that contains a revision.'),
)

export type S3ArtifactLocation = v.InferOutput<typeof S3ArtifactLocationSchema>

export const ArtifactLocationSchema = v.pipe(
  v.partial(
    v.object({
      type: v.intersect([
        ArtifactLocationTypeSchema,
        v.pipe(v.any(), v.description('The type of artifact in the location.')),
      ]),
      s3Location: v.intersect([
        S3ArtifactLocationSchema,
        v.pipe(v.any(), v.description('The S3 bucket that contains the artifact.')),
      ]),
    }),
  ),
  v.description('Represents information about the location of an artifact.'),
)

export type ArtifactLocation = v.InferOutput<typeof ArtifactLocationSchema>

export const ArtifactSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ArtifactNameSchema,
        v.pipe(v.any(), v.description("The artifact's name.")),
      ]),
      revision: v.intersect([
        RevisionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The artifact's revision ID. Depending on the type of object, this could be a commit ID (GitHub) or a revision ID (Amazon S3).",
          ),
        ),
      ]),
      location: v.intersect([
        ArtifactLocationSchema,
        v.pipe(v.any(), v.description('The location of an artifact.')),
      ]),
    }),
  ),
  v.description(
    'Artifacts are the files that are worked on by actions in the pipeline. See the action configuration for each action for details about artifact parameters. For example, the S3 source action artifact is a file name (or file path), and the files are generally provided as a ZIP file. Example artifact name: SampleApp_Windows.zip',
  ),
)

export type Artifact = v.InferOutput<typeof ArtifactSchema>

export const ArtifactListSchema = v.array(ArtifactSchema)

export type ArtifactList = v.InferOutput<typeof ArtifactListSchema>

export const AccessKeyIdSchema = v.string()

export type AccessKeyId = v.InferOutput<typeof AccessKeyIdSchema>

export const SecretAccessKeySchema = v.string()

export type SecretAccessKey = v.InferOutput<typeof SecretAccessKeySchema>

export const SessionTokenSchema = v.string()

export type SessionToken = v.InferOutput<typeof SessionTokenSchema>

export const AWSSessionCredentialsSchema = v.pipe(
  v.object({
    accessKeyId: v.intersect([
      AccessKeyIdSchema,
      v.pipe(v.any(), v.description('The access key for the session.')),
    ]),
    secretAccessKey: v.intersect([
      SecretAccessKeySchema,
      v.pipe(v.any(), v.description('The secret access key for the session.')),
    ]),
    sessionToken: v.intersect([
      SessionTokenSchema,
      v.pipe(v.any(), v.description('The token for the session.')),
    ]),
  }),
  v.description(
    'Represents an Amazon Web Services session credentials object. These credentials are temporary credentials that are issued by Amazon Web Services Secure Token Service (STS). They can be used to access input and output artifacts in the S3 bucket used to store artifact for the pipeline in CodePipeline.',
  ),
)

export type AWSSessionCredentials = v.InferOutput<typeof AWSSessionCredentialsSchema>

export const ContinuationTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type ContinuationToken = v.InferOutput<typeof ContinuationTokenSchema>

export const JobDataSchema = v.pipe(
  v.partial(
    v.object({
      actionTypeId: v.intersect([
        ActionTypeIdSchema,
        v.pipe(v.any(), v.description('Represents information about an action type.')),
      ]),
      actionConfiguration: v.intersect([
        ActionConfigurationSchema,
        v.pipe(v.any(), v.description('Represents information about an action configuration.')),
      ]),
      pipelineContext: v.intersect([
        PipelineContextSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Represents information about a pipeline to a job worker.</p> <note> <p>Includes <code>pipelineArn</code> and <code>pipelineExecutionId</code> for custom jobs.</p> </note>',
          ),
        ),
      ]),
      inputArtifacts: v.intersect([
        ArtifactListSchema,
        v.pipe(v.any(), v.description('The artifact supplied to the job.')),
      ]),
      outputArtifacts: v.intersect([
        ArtifactListSchema,
        v.pipe(v.any(), v.description('The output of the job.')),
      ]),
      artifactCredentials: v.intersect([
        AWSSessionCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents an Amazon Web Services session credentials object. These credentials are temporary credentials that are issued by Amazon Web Services Secure Token Service (STS). They can be used to access input and output artifacts in the S3 bucket used to store artifacts for the pipeline in CodePipeline.',
          ),
        ),
      ]),
      continuationToken: v.intersect([
        ContinuationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A system-generated token, such as a deployment ID, required by a job to continue the job asynchronously.',
          ),
        ),
      ]),
      encryptionKey: v.intersect([
        EncryptionKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents information about the key used to encrypt data in the artifact store, such as an KMS key. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents other information about a job required for a job worker to complete the job.',
  ),
)

export type JobData = v.InferOutput<typeof JobDataSchema>

export const JobDetailsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('The unique system-generated ID of the job.')),
      ]),
      data: v.intersect([
        JobDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents other information about a job required for a job worker to complete the job. ',
          ),
        ),
      ]),
      accountId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services account ID associated with the job.'),
        ),
      ]),
    }),
  ),
  v.description('Represents information about the details of a job.'),
)

export type JobDetails = v.InferOutput<typeof JobDetailsSchema>

export const GetJobDetailsOutputSchema = v.pipe(
  v.partial(
    v.object({
      jobDetails: v.intersect([
        JobDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The details of the job.</p> <note> <p>If AWSSessionCredentials is used, a long-running job can call <code>GetJobDetails</code> again to obtain new credentials.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>GetJobDetails</code> action.'),
)

export type GetJobDetailsOutput = v.InferOutput<typeof GetJobDetailsOutputSchema>

export const GetJobDetailsInputSchema = v.pipe(
  v.object({
    jobId: v.intersect([
      JobIdSchema,
      v.pipe(v.any(), v.description('The unique system-generated ID for the job.')),
    ]),
  }),
  v.description('Represents the input of a <code>GetJobDetails</code> action.'),
)

export type GetJobDetailsInput = v.InferOutput<typeof GetJobDetailsInputSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const PipelineMetadataSchema = v.pipe(
  v.partial(
    v.object({
      pipelineArn: v.intersect([
        PipelineArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the pipeline.')),
      ]),
      created: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time the pipeline was created, in timestamp format.'),
        ),
      ]),
      updated: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time the pipeline was last updated, in timestamp format.'),
        ),
      ]),
      pollingDisabledAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that polling for source changes (periodic checks) was stopped for the pipeline, in timestamp format. You can migrate (update) a polling pipeline to use event-based change detection. For example, for a pipeline with a CodeCommit source, we recommend you migrate (update) your pipeline to use CloudWatch Events. To learn more, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/update-change-detection.html">Migrate polling pipelines to use event-based change detection</a> in the CodePipeline User Guide.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a pipeline.'),
)

export type PipelineMetadata = v.InferOutput<typeof PipelineMetadataSchema>

export const GetPipelineOutputSchema = v.pipe(
  v.partial(
    v.object({
      pipeline: v.intersect([
        PipelineDeclarationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the structure of actions and stages to be performed in the pipeline. ',
          ),
        ),
      ]),
      metadata: v.intersect([
        PipelineMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the pipeline metadata information returned as part of the output of a <code>GetPipeline</code> action.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>GetPipeline</code> action.'),
)

export type GetPipelineOutput = v.InferOutput<typeof GetPipelineOutputSchema>

export const GetPipelineInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      PipelineNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the pipeline for which you want to get information. Pipeline names must be unique in an Amazon Web Services account.',
        ),
      ),
    ]),
    version: v.optional(
      v.intersect([
        PipelineVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version number of the pipeline. If you do not specify a version, defaults to the current version.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input of a <code>GetPipeline</code> action.'),
)

export type GetPipelineInput = v.InferOutput<typeof GetPipelineInputSchema>

export const PipelineVersionNotFoundExceptionSchema = v.any()

export type PipelineVersionNotFoundException = v.InferOutput<
  typeof PipelineVersionNotFoundExceptionSchema
>

export const PipelineExecutionStatusSchema = v.picklist([
  'Cancelled',
  'InProgress',
  'Stopped',
  'Stopping',
  'Succeeded',
  'Superseded',
  'Failed',
])

export type PipelineExecutionStatus = v.InferOutput<typeof PipelineExecutionStatusSchema>

export const PipelineExecutionStatusSummarySchema = v.string()

export type PipelineExecutionStatusSummary = v.InferOutput<
  typeof PipelineExecutionStatusSummarySchema
>

export const RevisionChangeIdentifierSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type RevisionChangeIdentifier = v.InferOutput<typeof RevisionChangeIdentifierSchema>

export const RevisionSummarySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type RevisionSummary = v.InferOutput<typeof RevisionSummarySchema>

export const ArtifactRevisionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ArtifactNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an artifact. This name might be system-generated, such as "MyApp", or defined by the user when an action is created.',
          ),
        ),
      ]),
      revisionId: v.intersect([
        RevisionSchema,
        v.pipe(v.any(), v.description('The revision ID of the artifact.')),
      ]),
      revisionChangeIdentifier: v.intersect([
        RevisionChangeIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'An additional identifier for a revision, such as a commit date or, for artifacts stored in Amazon S3 buckets, the ETag value.',
          ),
        ),
      ]),
      revisionSummary: v.intersect([
        RevisionSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'Summary information about the most recent revision of the artifact. For GitHub and CodeCommit repositories, the commit message. For Amazon S3 buckets or actions, the user-provided content of a <code>codepipeline-artifact-revision-summary</code> key specified in the object metadata.',
          ),
        ),
      ]),
      created: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the most recent revision of the artifact was created, in timestamp format.',
          ),
        ),
      ]),
      revisionUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The commit ID for the artifact revision. For artifacts stored in GitHub or CodeCommit repositories, the commit ID is linked to a commit details page.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents revision details of an artifact. '),
)

export type ArtifactRevision = v.InferOutput<typeof ArtifactRevisionSchema>

export const ArtifactRevisionListSchema = v.array(ArtifactRevisionSchema)

export type ArtifactRevisionList = v.InferOutput<typeof ArtifactRevisionListSchema>

export const PipelineExecutionSchema = v.pipe(
  v.partial(
    v.object({
      pipelineName: v.intersect([
        PipelineNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the pipeline with the specified pipeline execution.'),
        ),
      ]),
      pipelineVersion: v.intersect([
        PipelineVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version number of the pipeline with the specified pipeline execution.',
          ),
        ),
      ]),
      pipelineExecutionId: v.intersect([
        PipelineExecutionIdSchema,
        v.pipe(v.any(), v.description('The ID of the pipeline execution.')),
      ]),
      status: v.intersect([
        PipelineExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the pipeline execution.</p> <ul> <li> <p>Cancelled: The pipeline’s definition was updated before the pipeline execution could be completed.</p> </li> <li> <p>InProgress: The pipeline execution is currently running.</p> </li> <li> <p>Stopped: The pipeline execution was manually stopped. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-executions-stopped">Stopped Executions</a>.</p> </li> <li> <p>Stopping: The pipeline execution received a request to be manually stopped. Depending on the selected stop mode, the execution is either completing or abandoning in-progress actions. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-executions-stopped">Stopped Executions</a>.</p> </li> <li> <p>Succeeded: The pipeline execution was completed successfully. </p> </li> <li> <p>Superseded: While this pipeline execution was waiting for the next stage to be completed, a newer pipeline execution advanced and continued through the pipeline instead. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-superseded">Superseded Executions</a>.</p> </li> <li> <p>Failed: The pipeline execution was not completed successfully.</p> </li> </ul>',
          ),
        ),
      ]),
      statusSummary: v.intersect([
        PipelineExecutionStatusSummarySchema,
        v.pipe(
          v.any(),
          v.description('A summary that contains a description of the pipeline execution status.'),
        ),
      ]),
      artifactRevisions: v.intersect([
        ArtifactRevisionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>ArtifactRevision</code> objects included in a pipeline execution.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents information about an execution of a pipeline.'),
)

export type PipelineExecution = v.InferOutput<typeof PipelineExecutionSchema>

export const GetPipelineExecutionOutputSchema = v.pipe(
  v.partial(
    v.object({
      pipelineExecution: v.intersect([
        PipelineExecutionSchema,
        v.pipe(v.any(), v.description('Represents information about the execution of a pipeline.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>GetPipelineExecution</code> action.'),
)

export type GetPipelineExecutionOutput = v.InferOutput<typeof GetPipelineExecutionOutputSchema>

export const GetPipelineExecutionInputSchema = v.pipe(
  v.object({
    pipelineName: v.intersect([
      PipelineNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the pipeline about which you want to get execution details.'),
      ),
    ]),
    pipelineExecutionId: v.intersect([
      PipelineExecutionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the pipeline execution about which you want to get execution details.',
        ),
      ),
    ]),
  }),
  v.description('Represents the input of a <code>GetPipelineExecution</code> action.'),
)

export type GetPipelineExecutionInput = v.InferOutput<typeof GetPipelineExecutionInputSchema>

export const PipelineExecutionNotFoundExceptionSchema = v.any()

export type PipelineExecutionNotFoundException = v.InferOutput<
  typeof PipelineExecutionNotFoundExceptionSchema
>

export const StageExecutionStatusSchema = v.picklist([
  'Cancelled',
  'InProgress',
  'Failed',
  'Stopped',
  'Stopping',
  'Succeeded',
])

export type StageExecutionStatus = v.InferOutput<typeof StageExecutionStatusSchema>

export const StageExecutionSchema = v.pipe(
  v.object({
    pipelineExecutionId: v.intersect([
      PipelineExecutionIdSchema,
      v.pipe(v.any(), v.description('The ID of the pipeline execution associated with the stage.')),
    ]),
    status: v.intersect([
      StageExecutionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the stage, or for a completed stage, the last status of the stage.</p> <note> <p>A status of cancelled means that the pipeline’s definition was updated before the stage execution could be completed.</p> </note>',
        ),
      ),
    ]),
  }),
  v.description('Represents information about the run of a stage.'),
)

export type StageExecution = v.InferOutput<typeof StageExecutionSchema>

export const EnabledSchema = v.boolean()

export type Enabled = v.InferOutput<typeof EnabledSchema>

export const LastChangedBySchema = v.string()

export type LastChangedBy = v.InferOutput<typeof LastChangedBySchema>

export const LastChangedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastChangedAt = v.InferOutput<typeof LastChangedAtSchema>

export const TransitionStateSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the transition between stages is enabled (true) or disabled (false).',
          ),
        ),
      ]),
      lastChangedBy: v.intersect([
        LastChangedBySchema,
        v.pipe(v.any(), v.description('The ID of the user who last changed the transition state.')),
      ]),
      lastChangedAt: v.intersect([
        LastChangedAtSchema,
        v.pipe(v.any(), v.description('The timestamp when the transition state was last changed.')),
      ]),
      disabledReason: v.intersect([
        DisabledReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user-specified reason why the transition between two stages of a pipeline was disabled.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents information about the state of transitions between one stage and another stage.',
  ),
)

export type TransitionState = v.InferOutput<typeof TransitionStateSchema>

export const ActionRevisionSchema = v.pipe(
  v.object({
    revisionId: v.intersect([
      RevisionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated unique ID that identifies the revision number of the action.',
        ),
      ),
    ]),
    revisionChangeId: v.intersect([
      RevisionChangeIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of the change that set the state to this revision (for example, a deployment ID or timestamp).',
        ),
      ),
    ]),
    created: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time when the most recent version of the action was created, in timestamp format.',
        ),
      ),
    ]),
  }),
  v.description('Represents information about the version (or revision) of an action.'),
)

export type ActionRevision = v.InferOutput<typeof ActionRevisionSchema>

export const ActionExecutionStatusSchema = v.picklist([
  'InProgress',
  'Abandoned',
  'Succeeded',
  'Failed',
])

export type ActionExecutionStatus = v.InferOutput<typeof ActionExecutionStatusSchema>

export const ExecutionSummarySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type ExecutionSummary = v.InferOutput<typeof ExecutionSummarySchema>

export const ActionExecutionTokenSchema = v.string()

export type ActionExecutionToken = v.InferOutput<typeof ActionExecutionTokenSchema>

export const LastUpdatedBySchema = v.string()

export type LastUpdatedBy = v.InferOutput<typeof LastUpdatedBySchema>

export const ExecutionIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1500))

export type ExecutionId = v.InferOutput<typeof ExecutionIdSchema>

export const PercentageSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const CodeSchema = v.string()

export type Code = v.InferOutput<typeof CodeSchema>

export const MessageSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000))

export type Message = v.InferOutput<typeof MessageSchema>

export const ErrorDetailsSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        CodeSchema,
        v.pipe(v.any(), v.description('The system ID or number code of the error.')),
      ]),
      message: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('The text of the error message.')),
      ]),
    }),
  ),
  v.description('Represents information about an error in CodePipeline.'),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const ActionExecutionSchema = v.pipe(
  v.partial(
    v.object({
      actionExecutionId: v.intersect([
        ActionExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>ID of the workflow action execution in the current stage. Use the <a>GetPipelineState</a> action to retrieve the current action execution details of the current stage.</p> <note> <p>For older executions, this field might be empty. The action execution ID is available for executions run on or after March 2020.</p> </note>',
          ),
        ),
      ]),
      status: v.intersect([
        ActionExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the action, or for a completed action, the last status of the action.',
          ),
        ),
      ]),
      summary: v.intersect([
        ExecutionSummarySchema,
        v.pipe(v.any(), v.description('A summary of the run of the action.')),
      ]),
      lastStatusChange: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last status change of the action.')),
      ]),
      token: v.intersect([
        ActionExecutionTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The system-generated token used to identify a unique approval request. The token for each open approval request can be obtained using the <code>GetPipelineState</code> command. It is used to validate that the approval request corresponding to this token is still valid.',
          ),
        ),
      ]),
      lastUpdatedBy: v.intersect([
        LastUpdatedBySchema,
        v.pipe(v.any(), v.description('The ARN of the user who last changed the pipeline.')),
      ]),
      externalExecutionId: v.intersect([
        ExecutionIdSchema,
        v.pipe(v.any(), v.description('The external ID of the run of the action.')),
      ]),
      externalExecutionUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of a resource external to Amazon Web Services that is used when running the action (for example, an external repository URL).',
          ),
        ),
      ]),
      percentComplete: v.intersect([
        PercentageSchema,
        v.pipe(v.any(), v.description('A percentage of completeness of the action as it runs.')),
      ]),
      errorDetails: v.intersect([
        ErrorDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details of an error returned by a URL external to Amazon Web Services.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents information about the run of an action.'),
)

export type ActionExecution = v.InferOutput<typeof ActionExecutionSchema>

export const ActionStateSchema = v.pipe(
  v.partial(
    v.object({
      actionName: v.intersect([
        ActionNameSchema,
        v.pipe(v.any(), v.description('The name of the action.')),
      ]),
      currentRevision: v.intersect([
        ActionRevisionSchema,
        v.pipe(
          v.any(),
          v.description('Represents information about the version (or revision) of an action.'),
        ),
      ]),
      latestExecution: v.intersect([
        ActionExecutionSchema,
        v.pipe(v.any(), v.description('Represents information about the run of an action.')),
      ]),
      entityUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A URL link for more information about the state of the action, such as a deployment group details page.',
          ),
        ),
      ]),
      revisionUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A URL link for more information about the revision, such as a commit details page.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents information about the state of an action.'),
)

export type ActionState = v.InferOutput<typeof ActionStateSchema>

export const ActionStateListSchema = v.array(ActionStateSchema)

export type ActionStateList = v.InferOutput<typeof ActionStateListSchema>

export const StageStateSchema = v.pipe(
  v.partial(
    v.object({
      stageName: v.intersect([
        StageNameSchema,
        v.pipe(v.any(), v.description('The name of the stage.')),
      ]),
      inboundExecution: StageExecutionSchema,
      inboundTransitionState: v.intersect([
        TransitionStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The state of the inbound transition, which is either enabled or disabled.',
          ),
        ),
      ]),
      actionStates: v.intersect([
        ActionStateListSchema,
        v.pipe(v.any(), v.description('The state of the stage.')),
      ]),
      latestExecution: v.intersect([
        StageExecutionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the latest execution in the stage, including its ID and status.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents information about the state of the stage.'),
)

export type StageState = v.InferOutput<typeof StageStateSchema>

export const StageStateListSchema = v.array(StageStateSchema)

export type StageStateList = v.InferOutput<typeof StageStateListSchema>

export const GetPipelineStateOutputSchema = v.pipe(
  v.partial(
    v.object({
      pipelineName: v.intersect([
        PipelineNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the pipeline for which you want to get the state.'),
        ),
      ]),
      pipelineVersion: v.intersect([
        PipelineVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The version number of the pipeline.</p> <note> <p>A newly created pipeline is always assigned a version number of <code>1</code>.</p> </note>',
          ),
        ),
      ]),
      stageStates: v.intersect([
        StageStateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the pipeline stage output information, including stage name, state, most recent run details, whether the stage is disabled, and other data.',
          ),
        ),
      ]),
      created: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time the pipeline was created, in timestamp format.'),
        ),
      ]),
      updated: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time the pipeline was last updated, in timestamp format.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>GetPipelineState</code> action.'),
)

export type GetPipelineStateOutput = v.InferOutput<typeof GetPipelineStateOutputSchema>

export const GetPipelineStateInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      PipelineNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the pipeline about which you want to get information.'),
      ),
    ]),
  }),
  v.description('Represents the input of a <code>GetPipelineState</code> action.'),
)

export type GetPipelineStateInput = v.InferOutput<typeof GetPipelineStateInputSchema>

export const ThirdPartyJobDataSchema = v.pipe(
  v.partial(
    v.object({
      actionTypeId: v.intersect([
        ActionTypeIdSchema,
        v.pipe(v.any(), v.description('Represents information about an action type.')),
      ]),
      actionConfiguration: v.intersect([
        ActionConfigurationSchema,
        v.pipe(v.any(), v.description('Represents information about an action configuration.')),
      ]),
      pipelineContext: v.intersect([
        PipelineContextSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Represents information about a pipeline to a job worker.</p> <note> <p>Does not include <code>pipelineArn</code> and <code>pipelineExecutionId</code> for ThirdParty jobs.</p> </note>',
          ),
        ),
      ]),
      inputArtifacts: v.intersect([
        ArtifactListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the artifact that is worked on by the action, if any. This name might be system-generated, such as "MyApp", or it might be defined by the user when the action is created. The input artifact name must match the name of an output artifact generated by an action in an earlier action or stage of the pipeline.',
          ),
        ),
      ]),
      outputArtifacts: v.intersect([
        ArtifactListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the artifact that is the result of the action, if any. This name might be system-generated, such as "MyBuiltApp", or it might be defined by the user when the action is created.',
          ),
        ),
      ]),
      artifactCredentials: v.intersect([
        AWSSessionCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents an Amazon Web Services session credentials object. These credentials are temporary credentials that are issued by Amazon Web Services Secure Token Service (STS). They can be used to access input and output artifacts in the S3 bucket used to store artifact for the pipeline in CodePipeline. ',
          ),
        ),
      ]),
      continuationToken: v.intersect([
        ContinuationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A system-generated token, such as a CodeDeploy deployment ID, that a job requires to continue the job asynchronously.',
          ),
        ),
      ]),
      encryptionKey: v.intersect([
        EncryptionKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The encryption key used to encrypt and decrypt data in the artifact store for the pipeline, such as an Amazon Web Services Key Management Service (Amazon Web Services KMS) key. This is optional and might not be present.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents information about the job data for a partner action.'),
)

export type ThirdPartyJobData = v.InferOutput<typeof ThirdPartyJobDataSchema>

export const ThirdPartyJobDetailsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        ThirdPartyJobIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier used to identify the job details in CodePipeline.'),
        ),
      ]),
      data: v.intersect([
        ThirdPartyJobDataSchema,
        v.pipe(v.any(), v.description('The data to be returned by the third party job worker.')),
      ]),
      nonce: v.intersect([
        NonceSchema,
        v.pipe(
          v.any(),
          v.description(
            'A system-generated random number that CodePipeline uses to ensure that the job is being worked on by only one job worker. Use this number in an <a>AcknowledgeThirdPartyJob</a> request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The details of a job sent in response to a <code>GetThirdPartyJobDetails</code> request.',
  ),
)

export type ThirdPartyJobDetails = v.InferOutput<typeof ThirdPartyJobDetailsSchema>

export const GetThirdPartyJobDetailsOutputSchema = v.pipe(
  v.partial(
    v.object({
      jobDetails: v.intersect([
        ThirdPartyJobDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details of the job, including any protected values defined for the job.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>GetThirdPartyJobDetails</code> action.'),
)

export type GetThirdPartyJobDetailsOutput = v.InferOutput<
  typeof GetThirdPartyJobDetailsOutputSchema
>

export const GetThirdPartyJobDetailsInputSchema = v.pipe(
  v.object({
    jobId: v.intersect([
      ThirdPartyJobIdSchema,
      v.pipe(
        v.any(),
        v.description('The unique system-generated ID used for identifying the job.'),
      ),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The clientToken portion of the clientId and clientToken pair used to verify that the calling entity is allowed access to the job and its details.',
        ),
      ),
    ]),
  }),
  v.description('Represents the input of a <code>GetThirdPartyJobDetails</code> action.'),
)

export type GetThirdPartyJobDetailsInput = v.InferOutput<typeof GetThirdPartyJobDetailsInputSchema>

export const InvalidJobExceptionSchema = v.any()

export type InvalidJobException = v.InferOutput<typeof InvalidJobExceptionSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const ResolvedActionConfigurationMapSchema = v.record(v.string(), StringSchema)

export type ResolvedActionConfigurationMap = v.InferOutput<
  typeof ResolvedActionConfigurationMapSchema
>

export const S3BucketSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63))

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3KeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const S3LocationSchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.intersect([
        S3BucketSchema,
        v.pipe(v.any(), v.description("The Amazon S3 artifact bucket for an action's artifacts.")),
      ]),
      key: v.intersect([S3KeySchema, v.pipe(v.any(), v.description('The artifact name.'))]),
    }),
  ),
  v.description("The Amazon S3 artifact location for an action's artifacts."),
)

export type S3Location = v.InferOutput<typeof S3LocationSchema>

export const ArtifactDetailSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ArtifactNameSchema,
        v.pipe(v.any(), v.description('The artifact object name for the action execution.')),
      ]),
      s3location: v.intersect([
        S3LocationSchema,
        v.pipe(v.any(), v.description('The Amazon S3 artifact location for the action execution.')),
      ]),
    }),
  ),
  v.description('Artifact details for the action execution, such as the artifact location.'),
)

export type ArtifactDetail = v.InferOutput<typeof ArtifactDetailSchema>

export const ArtifactDetailListSchema = v.array(ArtifactDetailSchema)

export type ArtifactDetailList = v.InferOutput<typeof ArtifactDetailListSchema>

export const ActionExecutionInputSchema = v.pipe(
  v.partial(
    v.object({
      actionTypeId: ActionTypeIdSchema,
      configuration: v.intersect([
        ActionConfigurationMapSchema,
        v.pipe(v.any(), v.description('Configuration data for an action execution.')),
      ]),
      resolvedConfiguration: v.intersect([
        ResolvedActionConfigurationMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration data for an action execution with all variable references replaced with their real values for the execution.',
          ),
        ),
      ]),
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the IAM service role that performs the declared action. This is assumed through the roleArn for the pipeline. ',
          ),
        ),
      ]),
      region: v.intersect([
        AWSRegionNameSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region for the action, such as us-east-1.'),
        ),
      ]),
      inputArtifacts: v.intersect([
        ArtifactDetailListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details of input artifacts of the action that correspond to the action execution.',
          ),
        ),
      ]),
      namespace: v.intersect([
        ActionNamespaceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The variable namespace associated with the action. All variables produced as output by this action fall under this namespace.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Input information used for an action execution.'),
)

export type ActionExecutionInput = v.InferOutput<typeof ActionExecutionInputSchema>

export const ExternalExecutionIdSchema = v.string()

export type ExternalExecutionId = v.InferOutput<typeof ExternalExecutionIdSchema>

export const ExternalExecutionSummarySchema = v.string()

export type ExternalExecutionSummary = v.InferOutput<typeof ExternalExecutionSummarySchema>

export const ActionExecutionResultSchema = v.pipe(
  v.partial(
    v.object({
      externalExecutionId: v.intersect([
        ExternalExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description("The action provider's external ID for the action execution."),
        ),
      ]),
      externalExecutionSummary: v.intersect([
        ExternalExecutionSummarySchema,
        v.pipe(v.any(), v.description("The action provider's summary for the action execution.")),
      ]),
      externalExecutionUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The deepest external link to the external resource (for example, a repository URL or deployment endpoint) that is used when running the action.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Execution result information, such as the external execution ID.'),
)

export type ActionExecutionResult = v.InferOutput<typeof ActionExecutionResultSchema>

export const OutputVariablesValueSchema = v.string()

export type OutputVariablesValue = v.InferOutput<typeof OutputVariablesValueSchema>

export const OutputVariablesMapSchema = v.record(v.string(), OutputVariablesValueSchema)

export type OutputVariablesMap = v.InferOutput<typeof OutputVariablesMapSchema>

export const ActionExecutionOutputSchema = v.pipe(
  v.partial(
    v.object({
      outputArtifacts: v.intersect([
        ArtifactDetailListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details of output artifacts of the action that correspond to the action execution.',
          ),
        ),
      ]),
      executionResult: v.intersect([
        ActionExecutionResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'Execution result information listed in the output details for an action execution.',
          ),
        ),
      ]),
      outputVariables: v.intersect([
        OutputVariablesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The outputVariables field shows the key-value pairs that were output as part of that execution.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Output details listed for an action execution, such as the action execution result.',
  ),
)

export type ActionExecutionOutput = v.InferOutput<typeof ActionExecutionOutputSchema>

export const ActionExecutionDetailSchema = v.pipe(
  v.partial(
    v.object({
      pipelineExecutionId: v.intersect([
        PipelineExecutionIdSchema,
        v.pipe(v.any(), v.description('The pipeline execution ID for the action execution.')),
      ]),
      actionExecutionId: v.intersect([
        ActionExecutionIdSchema,
        v.pipe(v.any(), v.description('The action execution ID.')),
      ]),
      pipelineVersion: v.intersect([
        PipelineVersionSchema,
        v.pipe(v.any(), v.description('The version of the pipeline where the action was run.')),
      ]),
      stageName: v.intersect([
        StageNameSchema,
        v.pipe(v.any(), v.description('The name of the stage that contains the action.')),
      ]),
      actionName: v.intersect([
        ActionNameSchema,
        v.pipe(v.any(), v.description('The name of the action.')),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The start time of the action execution.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last update time of the action execution.')),
      ]),
      status: v.intersect([
        ActionExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The status of the action execution. Status categories are <code>InProgress</code>, <code>Succeeded</code>, and <code>Failed</code>.',
          ),
        ),
      ]),
      input: v.intersect([
        ActionExecutionInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'Input details for the action execution, such as role ARN, Region, and input artifacts.',
          ),
        ),
      ]),
      output: v.intersect([
        ActionExecutionOutputSchema,
        v.pipe(
          v.any(),
          v.description(
            'Output details for the action execution, such as the action execution result.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Returns information about an execution of an action, including the action execution ID, and the name, version, and timing of the action. ',
  ),
)

export type ActionExecutionDetail = v.InferOutput<typeof ActionExecutionDetailSchema>

export const ActionExecutionDetailListSchema = v.array(ActionExecutionDetailSchema)

export type ActionExecutionDetailList = v.InferOutput<typeof ActionExecutionDetailListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListActionExecutionsOutputSchema = v.partial(
  v.object({
    actionExecutionDetails: v.intersect([
      ActionExecutionDetailListSchema,
      v.pipe(
        v.any(),
        v.description('The details for a list of recent executions, such as action execution ID.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the amount of returned information is significantly large, an identifier is also returned and can be used in a subsequent <code>ListActionExecutions</code> call to return the next set of action executions in the list.',
        ),
      ),
    ]),
  }),
)

export type ListActionExecutionsOutput = v.InferOutput<typeof ListActionExecutionsOutputSchema>

export const ActionExecutionFilterSchema = v.pipe(
  v.partial(
    v.object({
      pipelineExecutionId: v.intersect([
        PipelineExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description('The pipeline execution ID used to filter action execution history.'),
        ),
      ]),
    }),
  ),
  v.description('Filter values for the action execution.'),
)

export type ActionExecutionFilter = v.InferOutput<typeof ActionExecutionFilterSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListActionExecutionsInputSchema = v.object({
  pipelineName: v.intersect([
    PipelineNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The name of the pipeline for which you want to list action execution history.',
      ),
    ),
  ]),
  filter: v.optional(
    v.intersect([
      ActionExecutionFilterSchema,
      v.pipe(v.any(), v.description('Input information used to filter action execution history.')),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned nextToken value. Action execution history is retained for up to 12 months, based on action execution start times. Default value is 100. </p> <note> <p>Detailed execution history is available for executions run on or after February 21, 2019.</p> </note>',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that was returned from the previous <code>ListActionExecutions</code> call, which can be used to return the next set of action executions in the list.',
        ),
      ),
    ]),
  ),
})

export type ListActionExecutionsInput = v.InferOutput<typeof ListActionExecutionsInputSchema>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ActionTypeListSchema = v.array(ActionTypeSchema)

export type ActionTypeList = v.InferOutput<typeof ActionTypeListSchema>

export const ListActionTypesOutputSchema = v.pipe(
  v.object({
    actionTypes: v.intersect([
      ActionTypeListSchema,
      v.pipe(v.any(), v.description('Provides details of the action types.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the amount of returned information is significantly large, an identifier is also returned. It can be used in a subsequent list action types call to return the next set of action types in the list.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the output of a <code>ListActionTypes</code> action.'),
)

export type ListActionTypesOutput = v.InferOutput<typeof ListActionTypesOutputSchema>

export const ListActionTypesInputSchema = v.pipe(
  v.partial(
    v.object({
      actionOwnerFilter: v.intersect([
        ActionOwnerSchema,
        v.pipe(
          v.any(),
          v.description('Filters the list of action types to those created by a specified entity.'),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous list action types call, which can be used to return the next set of action types in the list.',
          ),
        ),
      ]),
      regionFilter: v.intersect([
        AWSRegionNameSchema,
        v.pipe(v.any(), v.description('The Region to filter on for the list of action types.')),
      ]),
    }),
  ),
  v.description('Represents the input of a <code>ListActionTypes</code> action.'),
)

export type ListActionTypesInput = v.InferOutput<typeof ListActionTypesInputSchema>

export const SourceRevisionSchema = v.pipe(
  v.object({
    actionName: v.intersect([
      ActionNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the action that processed the revision to the source artifact.'),
      ),
    ]),
    revisionId: v.optional(
      v.intersect([
        RevisionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The system-generated unique ID that identifies the revision number of the artifact.',
          ),
        ),
      ]),
    ),
    revisionSummary: v.optional(
      v.intersect([
        RevisionSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'Summary information about the most recent revision of the artifact. For GitHub and CodeCommit repositories, the commit message. For Amazon S3 buckets or actions, the user-provided content of a <code>codepipeline-artifact-revision-summary</code> key specified in the object metadata.',
          ),
        ),
      ]),
    ),
    revisionUrl: v.optional(
      v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The commit ID for the artifact revision. For artifacts stored in GitHub or CodeCommit repositories, the commit ID is linked to a commit details page.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Information about the version (or revision) of a source artifact that initiated a pipeline execution.',
  ),
)

export type SourceRevision = v.InferOutput<typeof SourceRevisionSchema>

export const SourceRevisionListSchema = v.array(SourceRevisionSchema)

export type SourceRevisionList = v.InferOutput<typeof SourceRevisionListSchema>

export const TriggerTypeSchema = v.picklist([
  'CreatePipeline',
  'StartPipelineExecution',
  'PollForSourceChanges',
  'Webhook',
  'CloudWatchEvent',
  'PutActionRevision',
])

export type TriggerType = v.InferOutput<typeof TriggerTypeSchema>

export const TriggerDetailSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))

export type TriggerDetail = v.InferOutput<typeof TriggerDetailSchema>

export const ExecutionTriggerSchema = v.pipe(
  v.partial(
    v.object({
      triggerType: v.intersect([
        TriggerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of change-detection method, command, or user interaction that started a pipeline execution.',
          ),
        ),
      ]),
      triggerDetail: v.intersect([
        TriggerDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            'Detail related to the event that started a pipeline execution, such as the webhook ARN of the webhook that triggered the pipeline execution or the user ARN for a user-initiated <code>start-pipeline-execution</code> CLI command.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The interaction or event that started a pipeline execution.'),
)

export type ExecutionTrigger = v.InferOutput<typeof ExecutionTriggerSchema>

export const StopPipelineExecutionReasonSchema = v.pipe(v.string(), v.maxCodePoints(200))

export type StopPipelineExecutionReason = v.InferOutput<typeof StopPipelineExecutionReasonSchema>

export const StopExecutionTriggerSchema = v.pipe(
  v.partial(
    v.object({
      reason: v.intersect([
        StopPipelineExecutionReasonSchema,
        v.pipe(v.any(), v.description('The user-specified reason the pipeline was stopped.')),
      ]),
    }),
  ),
  v.description('The interaction that stopped a pipeline execution.'),
)

export type StopExecutionTrigger = v.InferOutput<typeof StopExecutionTriggerSchema>

export const PipelineExecutionSummarySchema = v.pipe(
  v.partial(
    v.object({
      pipelineExecutionId: v.intersect([
        PipelineExecutionIdSchema,
        v.pipe(v.any(), v.description('The ID of the pipeline execution.')),
      ]),
      status: v.intersect([
        PipelineExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the pipeline execution.</p> <ul> <li> <p>InProgress: The pipeline execution is currently running.</p> </li> <li> <p>Stopped: The pipeline execution was manually stopped. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-executions-stopped">Stopped Executions</a>.</p> </li> <li> <p>Stopping: The pipeline execution received a request to be manually stopped. Depending on the selected stop mode, the execution is either completing or abandoning in-progress actions. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-executions-stopped">Stopped Executions</a>.</p> </li> <li> <p>Succeeded: The pipeline execution was completed successfully. </p> </li> <li> <p>Superseded: While this pipeline execution was waiting for the next stage to be completed, a newer pipeline execution advanced and continued through the pipeline instead. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-superseded">Superseded Executions</a>.</p> </li> <li> <p>Failed: The pipeline execution was not completed successfully.</p> </li> </ul>',
          ),
        ),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the pipeline execution began, in timestamp format.',
          ),
        ),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time of the last change to the pipeline execution, in timestamp format.',
          ),
        ),
      ]),
      sourceRevisions: v.intersect([
        SourceRevisionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the source artifact revisions that initiated a pipeline execution.',
          ),
        ),
      ]),
      trigger: v.intersect([
        ExecutionTriggerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The interaction or event that started a pipeline execution, such as automated change detection or a <code>StartPipelineExecution</code> API call.',
          ),
        ),
      ]),
      stopTrigger: v.intersect([
        StopExecutionTriggerSchema,
        v.pipe(v.any(), v.description('The interaction that stopped a pipeline execution.')),
      ]),
    }),
  ),
  v.description('Summary information about a pipeline execution.'),
)

export type PipelineExecutionSummary = v.InferOutput<typeof PipelineExecutionSummarySchema>

export const PipelineExecutionSummaryListSchema = v.array(PipelineExecutionSummarySchema)

export type PipelineExecutionSummaryList = v.InferOutput<typeof PipelineExecutionSummaryListSchema>

export const ListPipelineExecutionsOutputSchema = v.pipe(
  v.partial(
    v.object({
      pipelineExecutionSummaries: v.intersect([
        PipelineExecutionSummaryListSchema,
        v.pipe(v.any(), v.description('A list of executions in the history of a pipeline.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that can be used in the next <code>ListPipelineExecutions</code> call. To view all items in the list, continue to call this operation with each subsequent token until no more nextToken values are returned.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>ListPipelineExecutions</code> action.'),
)

export type ListPipelineExecutionsOutput = v.InferOutput<typeof ListPipelineExecutionsOutputSchema>

export const ListPipelineExecutionsInputSchema = v.pipe(
  v.object({
    pipelineName: v.intersect([
      PipelineNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the pipeline for which you want to get execution summary information.',
        ),
      ),
    ]),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned nextToken value. Pipeline history is limited to the most recent 12 months, based on pipeline execution start times. Default value is 100.',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that was returned from the previous <code>ListPipelineExecutions</code> call, which can be used to return the next set of pipeline executions in the list.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input of a <code>ListPipelineExecutions</code> action.'),
)

export type ListPipelineExecutionsInput = v.InferOutput<typeof ListPipelineExecutionsInputSchema>

export const PipelineSummarySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        PipelineNameSchema,
        v.pipe(v.any(), v.description('The name of the pipeline.')),
      ]),
      version: v.intersect([
        PipelineVersionSchema,
        v.pipe(v.any(), v.description('The version number of the pipeline.')),
      ]),
      created: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time the pipeline was created, in timestamp format.'),
        ),
      ]),
      updated: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time of the last update to the pipeline, in timestamp format.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns a summary of a pipeline.'),
)

export type PipelineSummary = v.InferOutput<typeof PipelineSummarySchema>

export const PipelineListSchema = v.array(PipelineSummarySchema)

export type PipelineList = v.InferOutput<typeof PipelineListSchema>

export const ListPipelinesOutputSchema = v.pipe(
  v.partial(
    v.object({
      pipelines: v.intersect([
        PipelineListSchema,
        v.pipe(v.any(), v.description('The list of pipelines.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the amount of returned information is significantly large, an identifier is also returned. It can be used in a subsequent list pipelines call to return the next set of pipelines in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>ListPipelines</code> action.'),
)

export type ListPipelinesOutput = v.InferOutput<typeof ListPipelinesOutputSchema>

export const MaxPipelinesSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))

export type MaxPipelines = v.InferOutput<typeof MaxPipelinesSchema>

export const ListPipelinesInputSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous list pipelines call. It can be used to return the next set of pipelines in the list.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxPipelinesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of pipelines to return in a single call. To retrieve the remaining pipelines, make another call with the returned nextToken value. The minimum value you can specify is 1. The maximum accepted value is 1000.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the input of a <code>ListPipelines</code> action.'),
)

export type ListPipelinesInput = v.InferOutput<typeof ListPipelinesInputSchema>

export const ListTagsForResourceOutputSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags for the resource.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the amount of returned information is significantly large, an identifier is also returned and can be used in a subsequent API call to return the next page of the list. The ListTagsforResource call lists all available tags in one call and does not use pagination.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const ResourceArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[\w]+)*:codepipeline:.+:[0-9]{12}:.+/),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ListTagsForResourceInputSchema = v.object({
  resourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the resource to get tags for.'),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that was returned from the previous API call, which would be used to return the next page of the list. The ListTagsforResource call lists all available tags in one call and does not use pagination.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in a single call.')),
    ]),
  ),
})

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InvalidArnExceptionSchema = v.any()

export type InvalidArnException = v.InferOutput<typeof InvalidArnExceptionSchema>

export const JsonPathSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150))

export type JsonPath = v.InferOutput<typeof JsonPathSchema>

export const MatchEqualsSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150))

export type MatchEquals = v.InferOutput<typeof MatchEqualsSchema>

export const WebhookFilterRuleSchema = v.pipe(
  v.object({
    jsonPath: v.intersect([
      JsonPathSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JsonPath expression that is applied to the body/payload of the webhook. The value selected by the JsonPath expression must match the value specified in the <code>MatchEquals</code> field. Otherwise, the request is ignored. For more information, see <a href="https://github.com/json-path/JsonPath">Java JsonPath implementation</a> in GitHub.',
        ),
      ),
    ]),
    matchEquals: v.optional(
      v.intersect([
        MatchEqualsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value selected by the <code>JsonPath</code> expression must match what is supplied in the <code>MatchEquals</code> field. Otherwise, the request is ignored. Properties from the target action configuration can be included as placeholders in this value by surrounding the action configuration key with curly brackets. For example, if the value supplied here is "refs/heads/{Branch}" and the target action has an action configuration property called "Branch" with a value of "main", the <code>MatchEquals</code> value is evaluated as "refs/heads/main". For a list of action configuration properties for built-in action types, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html#action-requirements">Pipeline Structure Reference Action Requirements</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The event criteria that specify when a webhook notification is sent to your URL.'),
)

export type WebhookFilterRule = v.InferOutput<typeof WebhookFilterRuleSchema>

export const WebhookFiltersSchema = v.pipe(v.array(WebhookFilterRuleSchema), v.maxLength(5))

export type WebhookFilters = v.InferOutput<typeof WebhookFiltersSchema>

export const WebhookAuthenticationTypeSchema = v.picklist(['GITHUB_HMAC', 'IP', 'UNAUTHENTICATED'])

export type WebhookAuthenticationType = v.InferOutput<typeof WebhookAuthenticationTypeSchema>

export const WebhookAuthConfigurationAllowedIPRangeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type WebhookAuthConfigurationAllowedIPRange = v.InferOutput<
  typeof WebhookAuthConfigurationAllowedIPRangeSchema
>

export const WebhookAuthConfigurationSecretTokenSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type WebhookAuthConfigurationSecretToken = v.InferOutput<
  typeof WebhookAuthConfigurationSecretTokenSchema
>

export const WebhookAuthConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      AllowedIPRange: v.intersect([
        WebhookAuthConfigurationAllowedIPRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The property used to configure acceptance of webhooks in an IP address range. For IP, only the <code>AllowedIPRange</code> property must be set. This property must be set to a valid CIDR range.',
          ),
        ),
      ]),
      SecretToken: v.intersect([
        WebhookAuthConfigurationSecretTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The property used to configure GitHub authentication. For GITHUB_HMAC, only the <code>SecretToken</code> property must be set.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The authentication applied to incoming webhook trigger requests.'),
)

export type WebhookAuthConfiguration = v.InferOutput<typeof WebhookAuthConfigurationSchema>

export const WebhookDefinitionSchema = v.pipe(
  v.object({
    name: v.intersect([
      WebhookNameSchema,
      v.pipe(v.any(), v.description('The name of the webhook.')),
    ]),
    targetPipeline: v.intersect([
      PipelineNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the pipeline you want to connect to the webhook.'),
      ),
    ]),
    targetAction: v.intersect([
      ActionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the action in a pipeline you want to connect to the webhook. The action must be from the source (first) stage of the pipeline.',
        ),
      ),
    ]),
    filters: v.intersect([
      WebhookFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of rules applied to the body/payload sent in the POST request to a webhook URL. All defined rules must pass for the request to be accepted and the pipeline started.',
        ),
      ),
    ]),
    authentication: v.intersect([
      WebhookAuthenticationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Supported options are GITHUB_HMAC, IP, and UNAUTHENTICATED.</p> <ul> <li> <p>For information about the authentication scheme implemented by GITHUB_HMAC, see <a href="https://developer.github.com/webhooks/securing/">Securing your webhooks</a> on the GitHub Developer website.</p> </li> <li> <p> IP rejects webhooks trigger requests unless they originate from an IP address in the IP range whitelisted in the authentication configuration.</p> </li> <li> <p> UNAUTHENTICATED accepts all webhook trigger requests regardless of origin.</p> </li> </ul>',
        ),
      ),
    ]),
    authenticationConfiguration: v.intersect([
      WebhookAuthConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Properties that configure the authentication applied to incoming webhook trigger requests. The required properties depend on the authentication type. For GITHUB_HMAC, only the <code>SecretToken </code>property must be set. For IP, only the <code>AllowedIPRange </code>property must be set to a valid CIDR range. For UNAUTHENTICATED, no properties can be set.',
        ),
      ),
    ]),
  }),
  v.description('Represents information about a webhook and its definition.'),
)

export type WebhookDefinition = v.InferOutput<typeof WebhookDefinitionSchema>

export const WebhookUrlSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000))

export type WebhookUrl = v.InferOutput<typeof WebhookUrlSchema>

export const WebhookErrorMessageSchema = v.string()

export type WebhookErrorMessage = v.InferOutput<typeof WebhookErrorMessageSchema>

export const WebhookErrorCodeSchema = v.string()

export type WebhookErrorCode = v.InferOutput<typeof WebhookErrorCodeSchema>

export const WebhookLastTriggeredSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type WebhookLastTriggered = v.InferOutput<typeof WebhookLastTriggeredSchema>

export const WebhookArnSchema = v.string()

export type WebhookArn = v.InferOutput<typeof WebhookArnSchema>

export const ListWebhookItemSchema = v.pipe(
  v.object({
    definition: v.intersect([
      WebhookDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The detail returned for each webhook, such as the webhook authentication type and filter rules.',
        ),
      ),
    ]),
    url: v.intersect([
      WebhookUrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique URL generated by CodePipeline. When a POST request is made to this URL, the defined pipeline is started as long as the body of the post request satisfies the defined authentication and filtering conditions. Deleting and re-creating a webhook makes the old URL invalid and generates a new one.',
        ),
      ),
    ]),
    errorMessage: v.optional(
      v.intersect([
        WebhookErrorMessageSchema,
        v.pipe(v.any(), v.description('The text of the error message about the webhook.')),
      ]),
    ),
    errorCode: v.optional(
      v.intersect([
        WebhookErrorCodeSchema,
        v.pipe(v.any(), v.description('The number code of the error.')),
      ]),
    ),
    lastTriggered: v.optional(
      v.intersect([
        WebhookLastTriggeredSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time a webhook was last successfully triggered, in timestamp format.',
          ),
        ),
      ]),
    ),
    arn: v.optional(
      v.intersect([
        WebhookArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the webhook.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Specifies the tags applied to the webhook.')),
      ]),
    ),
  }),
  v.description(
    'The detail returned for each webhook after listing webhooks, such as the webhook URL, the webhook name, and the webhook ARN.',
  ),
)

export type ListWebhookItem = v.InferOutput<typeof ListWebhookItemSchema>

export const WebhookListSchema = v.array(ListWebhookItemSchema)

export type WebhookList = v.InferOutput<typeof WebhookListSchema>

export const ListWebhooksOutputSchema = v.partial(
  v.object({
    webhooks: v.intersect([
      WebhookListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The JSON detail returned for each webhook in the list output for the ListWebhooks call.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the amount of returned information is significantly large, an identifier is also returned and can be used in a subsequent ListWebhooks call to return the next set of webhooks in the list. ',
        ),
      ),
    ]),
  }),
)

export type ListWebhooksOutput = v.InferOutput<typeof ListWebhooksOutputSchema>

export const ListWebhooksInputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that was returned from the previous ListWebhooks call, which can be used to return the next set of webhooks in the list.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned nextToken value.',
        ),
      ),
    ]),
  }),
)

export type ListWebhooksInput = v.InferOutput<typeof ListWebhooksInputSchema>

export const JobSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('The unique system-generated ID of the job.')),
      ]),
      data: v.intersect([JobDataSchema, v.pipe(v.any(), v.description('Other data about a job.'))]),
      nonce: v.intersect([
        NonceSchema,
        v.pipe(
          v.any(),
          v.description(
            'A system-generated random number that CodePipeline uses to ensure that the job is being worked on by only one job worker. Use this number in an <a>AcknowledgeJob</a> request.',
          ),
        ),
      ]),
      accountId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Amazon Web Services account to use when performing the job.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents information about a job.'),
)

export type Job = v.InferOutput<typeof JobSchema>

export const JobListSchema = v.array(JobSchema)

export type JobList = v.InferOutput<typeof JobListSchema>

export const PollForJobsOutputSchema = v.pipe(
  v.partial(
    v.object({
      jobs: v.intersect([
        JobListSchema,
        v.pipe(v.any(), v.description('Information about the jobs to take action on.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>PollForJobs</code> action.'),
)

export type PollForJobsOutput = v.InferOutput<typeof PollForJobsOutputSchema>

export const MaxBatchSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MaxBatchSize = v.InferOutput<typeof MaxBatchSizeSchema>

export const ActionConfigurationQueryableValueSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type ActionConfigurationQueryableValue = v.InferOutput<
  typeof ActionConfigurationQueryableValueSchema
>

export const QueryParamMapSchema = v.record(v.string(), ActionConfigurationQueryableValueSchema)

export type QueryParamMap = v.InferOutput<typeof QueryParamMapSchema>

export const PollForJobsInputSchema = v.pipe(
  v.object({
    actionTypeId: v.intersect([
      ActionTypeIdSchema,
      v.pipe(v.any(), v.description('Represents information about an action type.')),
    ]),
    maxBatchSize: v.optional(
      v.intersect([
        MaxBatchSizeSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of jobs to return in a poll for jobs call.'),
        ),
      ]),
    ),
    queryParam: v.optional(
      v.intersect([
        QueryParamMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of property names and values. For an action type with no queryable properties, this value must be null or an empty map. For an action type with a queryable property, you must supply that property as a key in the map. Only jobs whose action configuration matches the mapped value are returned.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input of a <code>PollForJobs</code> action.'),
)

export type PollForJobsInput = v.InferOutput<typeof PollForJobsInputSchema>

export const ClientIdSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
)

export type ClientId = v.InferOutput<typeof ClientIdSchema>

export const ThirdPartyJobSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.intersect([
        ClientIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>clientToken</code> portion of the <code>clientId</code> and <code>clientToken</code> pair used to verify that the calling entity is allowed access to the job and its details.',
          ),
        ),
      ]),
      jobId: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('The identifier used to identify the job in CodePipeline.')),
      ]),
    }),
  ),
  v.description(
    'A response to a <code>PollForThirdPartyJobs</code> request returned by CodePipeline when there is a job to be worked on by a partner action.',
  ),
)

export type ThirdPartyJob = v.InferOutput<typeof ThirdPartyJobSchema>

export const ThirdPartyJobListSchema = v.array(ThirdPartyJobSchema)

export type ThirdPartyJobList = v.InferOutput<typeof ThirdPartyJobListSchema>

export const PollForThirdPartyJobsOutputSchema = v.pipe(
  v.partial(
    v.object({
      jobs: v.intersect([
        ThirdPartyJobListSchema,
        v.pipe(v.any(), v.description('Information about the jobs to take action on.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>PollForThirdPartyJobs</code> action.'),
)

export type PollForThirdPartyJobsOutput = v.InferOutput<typeof PollForThirdPartyJobsOutputSchema>

export const PollForThirdPartyJobsInputSchema = v.pipe(
  v.object({
    actionTypeId: v.intersect([
      ActionTypeIdSchema,
      v.pipe(v.any(), v.description('Represents information about an action type.')),
    ]),
    maxBatchSize: v.optional(
      v.intersect([
        MaxBatchSizeSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of jobs to return in a poll for jobs call.'),
        ),
      ]),
    ),
  }),
  v.description('Represents the input of a <code>PollForThirdPartyJobs</code> action.'),
)

export type PollForThirdPartyJobsInput = v.InferOutput<typeof PollForThirdPartyJobsInputSchema>

export const PutActionRevisionOutputSchema = v.pipe(
  v.partial(
    v.object({
      newRevision: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the artifact revision was previously used in an execution of the specified pipeline.',
          ),
        ),
      ]),
      pipelineExecutionId: v.intersect([
        PipelineExecutionIdSchema,
        v.pipe(v.any(), v.description('The ID of the current workflow state of the pipeline.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>PutActionRevision</code> action.'),
)

export type PutActionRevisionOutput = v.InferOutput<typeof PutActionRevisionOutputSchema>

export const PutActionRevisionInputSchema = v.pipe(
  v.object({
    pipelineName: v.intersect([
      PipelineNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the pipeline that starts processing the revision to the source.',
        ),
      ),
    ]),
    stageName: v.intersect([
      StageNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the stage that contains the action that acts on the revision.'),
      ),
    ]),
    actionName: v.intersect([
      ActionNameSchema,
      v.pipe(v.any(), v.description('The name of the action that processes the revision.')),
    ]),
    actionRevision: v.intersect([
      ActionRevisionSchema,
      v.pipe(
        v.any(),
        v.description('Represents information about the version (or revision) of an action.'),
      ),
    ]),
  }),
  v.description('Represents the input of a <code>PutActionRevision</code> action.'),
)

export type PutActionRevisionInput = v.InferOutput<typeof PutActionRevisionInputSchema>

export const ActionNotFoundExceptionSchema = v.any()

export type ActionNotFoundException = v.InferOutput<typeof ActionNotFoundExceptionSchema>

export const PutApprovalResultOutputSchema = v.pipe(
  v.partial(
    v.object({
      approvedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp showing when the approval or rejection was submitted.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>PutApprovalResult</code> action.'),
)

export type PutApprovalResultOutput = v.InferOutput<typeof PutApprovalResultOutputSchema>

export const ApprovalSummarySchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512))

export type ApprovalSummary = v.InferOutput<typeof ApprovalSummarySchema>

export const ApprovalStatusSchema = v.picklist(['Approved', 'Rejected'])

export type ApprovalStatus = v.InferOutput<typeof ApprovalStatusSchema>

export const ApprovalResultSchema = v.pipe(
  v.object({
    summary: v.intersect([
      ApprovalSummarySchema,
      v.pipe(v.any(), v.description('The summary of the current status of the approval request.')),
    ]),
    status: v.intersect([
      ApprovalStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The response submitted by a reviewer assigned to an approval action request.',
        ),
      ),
    ]),
  }),
  v.description('Represents information about the result of an approval request.'),
)

export type ApprovalResult = v.InferOutput<typeof ApprovalResultSchema>

export const ApprovalTokenSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
)

export type ApprovalToken = v.InferOutput<typeof ApprovalTokenSchema>

export const PutApprovalResultInputSchema = v.pipe(
  v.object({
    pipelineName: v.intersect([
      PipelineNameSchema,
      v.pipe(v.any(), v.description('The name of the pipeline that contains the action. ')),
    ]),
    stageName: v.intersect([
      StageNameSchema,
      v.pipe(v.any(), v.description('The name of the stage that contains the action.')),
    ]),
    actionName: v.intersect([
      ActionNameSchema,
      v.pipe(v.any(), v.description('The name of the action for which approval is requested.')),
    ]),
    result: v.intersect([
      ApprovalResultSchema,
      v.pipe(
        v.any(),
        v.description('Represents information about the result of the approval request.'),
      ),
    ]),
    token: v.intersect([
      ApprovalTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated token used to identify a unique approval request. The token for each open approval request can be obtained using the <a>GetPipelineState</a> action. It is used to validate that the approval request corresponding to this token is still valid.',
        ),
      ),
    ]),
  }),
  v.description('Represents the input of a <code>PutApprovalResult</code> action.'),
)

export type PutApprovalResultInput = v.InferOutput<typeof PutApprovalResultInputSchema>

export const InvalidApprovalTokenExceptionSchema = v.any()

export type InvalidApprovalTokenException = v.InferOutput<
  typeof InvalidApprovalTokenExceptionSchema
>

export const ApprovalAlreadyCompletedExceptionSchema = v.any()

export type ApprovalAlreadyCompletedException = v.InferOutput<
  typeof ApprovalAlreadyCompletedExceptionSchema
>

export const FailureTypeSchema = v.picklist([
  'JobFailed',
  'ConfigurationError',
  'PermissionError',
  'RevisionOutOfSync',
  'RevisionUnavailable',
  'SystemUnavailable',
])

export type FailureType = v.InferOutput<typeof FailureTypeSchema>

export const FailureDetailsSchema = v.pipe(
  v.object({
    type: v.intersect([
      FailureTypeSchema,
      v.pipe(v.any(), v.description('The type of the failure.')),
    ]),
    message: v.intersect([
      MessageSchema,
      v.pipe(v.any(), v.description('The message about the failure.')),
    ]),
    externalExecutionId: v.optional(
      v.intersect([
        ExecutionIdSchema,
        v.pipe(v.any(), v.description('The external ID of the run of the action that failed.')),
      ]),
    ),
  }),
  v.description('Represents information about failure details.'),
)

export type FailureDetails = v.InferOutput<typeof FailureDetailsSchema>

export const PutJobFailureResultInputSchema = v.pipe(
  v.object({
    jobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique system-generated ID of the job that failed. This is the same ID returned from <code>PollForJobs</code>.',
        ),
      ),
    ]),
    failureDetails: v.intersect([
      FailureDetailsSchema,
      v.pipe(v.any(), v.description('The details about the failure of a job.')),
    ]),
  }),
  v.description('Represents the input of a <code>PutJobFailureResult</code> action.'),
)

export type PutJobFailureResultInput = v.InferOutput<typeof PutJobFailureResultInputSchema>

export const InvalidJobStateExceptionSchema = v.any()

export type InvalidJobStateException = v.InferOutput<typeof InvalidJobStateExceptionSchema>

export const TimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const CurrentRevisionSchema = v.pipe(
  v.object({
    revision: v.intersect([
      RevisionSchema,
      v.pipe(v.any(), v.description('The revision ID of the current version of an artifact.')),
    ]),
    changeIdentifier: v.intersect([
      RevisionChangeIdentifierSchema,
      v.pipe(v.any(), v.description('The change identifier for the current revision.')),
    ]),
    created: v.optional(
      v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the most recent revision of the artifact was created, in timestamp format.',
          ),
        ),
      ]),
    ),
    revisionSummary: v.optional(
      v.intersect([
        RevisionSummarySchema,
        v.pipe(v.any(), v.description('The summary of the most recent revision of the artifact.')),
      ]),
    ),
  }),
  v.description('Represents information about a current revision.'),
)

export type CurrentRevision = v.InferOutput<typeof CurrentRevisionSchema>

export const ExecutionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      summary: v.intersect([
        ExecutionSummarySchema,
        v.pipe(v.any(), v.description('The summary of the current status of the actions.')),
      ]),
      externalExecutionId: v.intersect([
        ExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The system-generated unique ID of this action used to identify this job worker in any external systems, such as CodeDeploy.',
          ),
        ),
      ]),
      percentComplete: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of work completed on the action, represented on a scale of 0 to 100 percent.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The details of the actions taken and results produced on an artifact as it passes through stages in the pipeline.',
  ),
)

export type ExecutionDetails = v.InferOutput<typeof ExecutionDetailsSchema>

export const PutJobSuccessResultInputSchema = v.pipe(
  v.object({
    jobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique system-generated ID of the job that succeeded. This is the same ID returned from <code>PollForJobs</code>.',
        ),
      ),
    ]),
    currentRevision: v.optional(
      v.intersect([
        CurrentRevisionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the current revision of the artifact successfully worked on by the job.',
          ),
        ),
      ]),
    ),
    continuationToken: v.optional(
      v.intersect([
        ContinuationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token generated by a job worker, such as a CodeDeploy deployment ID, that a successful job provides to identify a custom action in progress. Future jobs use this token to identify the running instance of the action. It can be reused to return more information about the progress of the custom action. When the action is complete, no continuation token should be supplied.',
          ),
        ),
      ]),
    ),
    executionDetails: v.optional(
      v.intersect([
        ExecutionDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The execution details of the successful job, such as the actions taken by the job worker.',
          ),
        ),
      ]),
    ),
    outputVariables: v.optional(
      v.intersect([
        OutputVariablesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Key-value pairs produced as output by a job worker that can be made available to a downstream action configuration. <code>outputVariables</code> can be included only when there is no continuation token on the request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input of a <code>PutJobSuccessResult</code> action.'),
)

export type PutJobSuccessResultInput = v.InferOutput<typeof PutJobSuccessResultInputSchema>

export const OutputVariablesSizeExceededExceptionSchema = v.any()

export type OutputVariablesSizeExceededException = v.InferOutput<
  typeof OutputVariablesSizeExceededExceptionSchema
>

export const PutThirdPartyJobFailureResultInputSchema = v.pipe(
  v.object({
    jobId: v.intersect([
      ThirdPartyJobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the job that failed. This is the same ID returned from <code>PollForThirdPartyJobs</code>.',
        ),
      ),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The clientToken portion of the clientId and clientToken pair used to verify that the calling entity is allowed access to the job and its details.',
        ),
      ),
    ]),
    failureDetails: v.intersect([
      FailureDetailsSchema,
      v.pipe(v.any(), v.description('Represents information about failure details.')),
    ]),
  }),
  v.description('Represents the input of a <code>PutThirdPartyJobFailureResult</code> action.'),
)

export type PutThirdPartyJobFailureResultInput = v.InferOutput<
  typeof PutThirdPartyJobFailureResultInputSchema
>

export const PutThirdPartyJobSuccessResultInputSchema = v.pipe(
  v.object({
    jobId: v.intersect([
      ThirdPartyJobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the job that successfully completed. This is the same ID returned from <code>PollForThirdPartyJobs</code>.',
        ),
      ),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The clientToken portion of the clientId and clientToken pair used to verify that the calling entity is allowed access to the job and its details.',
        ),
      ),
    ]),
    currentRevision: v.optional(
      v.intersect([
        CurrentRevisionSchema,
        v.pipe(v.any(), v.description('Represents information about a current revision.')),
      ]),
    ),
    continuationToken: v.optional(
      v.intersect([
        ContinuationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token generated by a job worker, such as a CodeDeploy deployment ID, that a successful job provides to identify a partner action in progress. Future jobs use this token to identify the running instance of the action. It can be reused to return more information about the progress of the partner action. When the action is complete, no continuation token should be supplied.',
          ),
        ),
      ]),
    ),
    executionDetails: v.optional(
      v.intersect([
        ExecutionDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details of the actions taken and results produced on an artifact as it passes through stages in the pipeline. ',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input of a <code>PutThirdPartyJobSuccessResult</code> action.'),
)

export type PutThirdPartyJobSuccessResultInput = v.InferOutput<
  typeof PutThirdPartyJobSuccessResultInputSchema
>

export const PutWebhookOutputSchema = v.partial(
  v.object({
    webhook: v.intersect([
      ListWebhookItemSchema,
      v.pipe(
        v.any(),
        v.description(
          'The detail returned from creating the webhook, such as the webhook name, webhook URL, and webhook ARN.',
        ),
      ),
    ]),
  }),
)

export type PutWebhookOutput = v.InferOutput<typeof PutWebhookOutputSchema>

export const PutWebhookInputSchema = v.object({
  webhook: v.intersect([
    WebhookDefinitionSchema,
    v.pipe(
      v.any(),
      v.description(
        "The detail provided in an input file to create the webhook, such as the webhook name, the pipeline name, and the action name. Give the webhook a unique name that helps you identify it. You might name the webhook after the pipeline and action it targets so that you can easily recognize what it's used for later.",
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags for the webhook.'))]),
  ),
})

export type PutWebhookInput = v.InferOutput<typeof PutWebhookInputSchema>

export const InvalidWebhookFilterPatternExceptionSchema = v.any()

export type InvalidWebhookFilterPatternException = v.InferOutput<
  typeof InvalidWebhookFilterPatternExceptionSchema
>

export const InvalidWebhookAuthenticationParametersExceptionSchema = v.any()

export type InvalidWebhookAuthenticationParametersException = v.InferOutput<
  typeof InvalidWebhookAuthenticationParametersExceptionSchema
>

export const RegisterWebhookWithThirdPartyOutputSchema = v.partial(v.object({}))

export type RegisterWebhookWithThirdPartyOutput = v.InferOutput<
  typeof RegisterWebhookWithThirdPartyOutputSchema
>

export const RegisterWebhookWithThirdPartyInputSchema = v.partial(
  v.object({
    webhookName: v.intersect([
      WebhookNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of an existing webhook created with PutWebhook to register with a supported third party. ',
        ),
      ),
    ]),
  }),
)

export type RegisterWebhookWithThirdPartyInput = v.InferOutput<
  typeof RegisterWebhookWithThirdPartyInputSchema
>

export const RetryStageExecutionOutputSchema = v.pipe(
  v.partial(
    v.object({
      pipelineExecutionId: v.intersect([
        PipelineExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the current workflow execution in the failed stage.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>RetryStageExecution</code> action.'),
)

export type RetryStageExecutionOutput = v.InferOutput<typeof RetryStageExecutionOutputSchema>

export const StageRetryModeSchema = v.literal('FAILED_ACTIONS')

export type StageRetryMode = v.InferOutput<typeof StageRetryModeSchema>

export const RetryStageExecutionInputSchema = v.pipe(
  v.object({
    pipelineName: v.intersect([
      PipelineNameSchema,
      v.pipe(v.any(), v.description('The name of the pipeline that contains the failed stage.')),
    ]),
    stageName: v.intersect([
      StageNameSchema,
      v.pipe(v.any(), v.description('The name of the failed stage to be retried.')),
    ]),
    pipelineExecutionId: v.intersect([
      PipelineExecutionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the pipeline execution in the failed stage to be retried. Use the <a>GetPipelineState</a> action to retrieve the current pipelineExecutionId of the failed stage',
        ),
      ),
    ]),
    retryMode: v.intersect([
      StageRetryModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The scope of the retry attempt. Currently, the only supported value is FAILED_ACTIONS.',
        ),
      ),
    ]),
  }),
  v.description('Represents the input of a <code>RetryStageExecution</code> action.'),
)

export type RetryStageExecutionInput = v.InferOutput<typeof RetryStageExecutionInputSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const StageNotRetryableExceptionSchema = v.any()

export type StageNotRetryableException = v.InferOutput<typeof StageNotRetryableExceptionSchema>

export const NotLatestPipelineExecutionExceptionSchema = v.any()

export type NotLatestPipelineExecutionException = v.InferOutput<
  typeof NotLatestPipelineExecutionExceptionSchema
>

export const StartPipelineExecutionOutputSchema = v.pipe(
  v.partial(
    v.object({
      pipelineExecutionId: v.intersect([
        PipelineExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique system-generated ID of the pipeline execution that was started.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>StartPipelineExecution</code> action.'),
)

export type StartPipelineExecutionOutput = v.InferOutput<typeof StartPipelineExecutionOutputSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const StartPipelineExecutionInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      PipelineNameSchema,
      v.pipe(v.any(), v.description('The name of the pipeline to start.')),
    ]),
    clientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The system-generated unique ID used to identify a unique execution request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input of a <code>StartPipelineExecution</code> action.'),
)

export type StartPipelineExecutionInput = v.InferOutput<typeof StartPipelineExecutionInputSchema>

export const StopPipelineExecutionOutputSchema = v.partial(
  v.object({
    pipelineExecutionId: v.intersect([
      PipelineExecutionIdSchema,
      v.pipe(
        v.any(),
        v.description('The unique system-generated ID of the pipeline execution that was stopped.'),
      ),
    ]),
  }),
)

export type StopPipelineExecutionOutput = v.InferOutput<typeof StopPipelineExecutionOutputSchema>

export const StopPipelineExecutionInputSchema = v.object({
  pipelineName: v.intersect([
    PipelineNameSchema,
    v.pipe(v.any(), v.description('The name of the pipeline to stop.')),
  ]),
  pipelineExecutionId: v.intersect([
    PipelineExecutionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the pipeline execution to be stopped in the current stage. Use the <code>GetPipelineState</code> action to retrieve the current pipelineExecutionId.',
      ),
    ),
  ]),
  abandon: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this option to stop the pipeline execution by abandoning, rather than finishing, in-progress actions.</p> <note> <p>This option can lead to failed or out-of-sequence tasks.</p> </note>',
        ),
      ),
    ]),
  ),
  reason: v.optional(
    v.intersect([
      StopPipelineExecutionReasonSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this option to enter comments, such as the reason the pipeline was stopped.',
        ),
      ),
    ]),
  ),
})

export type StopPipelineExecutionInput = v.InferOutput<typeof StopPipelineExecutionInputSchema>

export const PipelineExecutionNotStoppableExceptionSchema = v.any()

export type PipelineExecutionNotStoppableException = v.InferOutput<
  typeof PipelineExecutionNotStoppableExceptionSchema
>

export const DuplicatedStopRequestExceptionSchema = v.any()

export type DuplicatedStopRequestException = v.InferOutput<
  typeof DuplicatedStopRequestExceptionSchema
>

export const TagResourceOutputSchema = v.partial(v.object({}))

export type TagResourceOutput = v.InferOutput<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = v.object({
  resourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the resource you want to add tags to.'),
    ),
  ]),
  tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('The tags you want to modify or add to the resource.')),
  ]),
})

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = v.partial(v.object({}))

export type UntagResourceOutput = v.InferOutput<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceInputSchema = v.object({
  resourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(' The Amazon Resource Name (ARN) of the resource to remove tags from.'),
    ),
  ]),
  tagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description('The list of keys for the tags to be removed from the resource.'),
    ),
  ]),
})

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

export const UpdateActionTypeInputSchema = v.object({
  actionType: v.intersect([
    ActionTypeDeclarationSchema,
    v.pipe(v.any(), v.description('The action type definition for the action type to be updated.')),
  ]),
})

export type UpdateActionTypeInput = v.InferOutput<typeof UpdateActionTypeInputSchema>

export const RequestFailedExceptionSchema = v.any()

export type RequestFailedException = v.InferOutput<typeof RequestFailedExceptionSchema>

export const UpdatePipelineOutputSchema = v.pipe(
  v.partial(
    v.object({
      pipeline: v.intersect([
        PipelineDeclarationSchema,
        v.pipe(v.any(), v.description('The structure of the updated pipeline.')),
      ]),
    }),
  ),
  v.description('Represents the output of an <code>UpdatePipeline</code> action.'),
)

export type UpdatePipelineOutput = v.InferOutput<typeof UpdatePipelineOutputSchema>

export const UpdatePipelineInputSchema = v.pipe(
  v.object({
    pipeline: v.intersect([
      PipelineDeclarationSchema,
      v.pipe(v.any(), v.description('The name of the pipeline to be updated.')),
    ]),
  }),
  v.description('Represents the input of an <code>UpdatePipeline</code> action.'),
)

export type UpdatePipelineInput = v.InferOutput<typeof UpdatePipelineInputSchema>

export const PropertyDescriptionSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(250),
)

export type PropertyDescription = v.InferOutput<typeof PropertyDescriptionSchema>

export const ActionTypePropertySchema = v.pipe(
  v.object({
    name: v.intersect([
      ActionConfigurationKeySchema,
      v.pipe(v.any(), v.description('The property name that is displayed to users.')),
    ]),
    optional: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether the configuration property is an optional value.')),
    ]),
    key: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether the configuration property is a key.')),
    ]),
    noEcho: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether to omit the field value entered by the customer in the log. If <code>true</code>, the value is not saved in CloudTrail logs for the action execution.',
        ),
      ),
    ]),
    queryable: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates that the property is used with polling. An action type can have up to one queryable property. If it has one, that property must be both required and not secret.',
          ),
        ),
      ]),
    ),
    description: v.optional(
      v.intersect([
        PropertyDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('The description of the property that is displayed to users.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents information about each property specified in the action configuration, such as the description and key name that display for the customer using the action type.',
  ),
)

export type ActionTypeProperty = v.InferOutput<typeof ActionTypePropertySchema>

export const ActionTypePropertiesSchema = v.pipe(v.array(ActionTypePropertySchema), v.maxLength(10))

export type ActionTypeProperties = v.InferOutput<typeof ActionTypePropertiesSchema>

export const OutputVariablesKeySchema = v.pipe(v.string(), v.regex(/[A-Za-z0-9@\-_]+/))

export type OutputVariablesKey = v.InferOutput<typeof OutputVariablesKeySchema>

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

export const postXAmzTargetCodePipeline20150709AcknowledgeJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.AcknowledgeJob'),
  }),
  json: AcknowledgeJobInputSchema,
  response: AcknowledgeJobOutputSchema,
})

export const postXAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.AcknowledgeThirdPartyJob'),
  }),
  json: AcknowledgeThirdPartyJobInputSchema,
  response: AcknowledgeThirdPartyJobOutputSchema,
})

export const postXAmzTargetCodePipeline20150709CreateCustomActionTypeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.CreateCustomActionType'),
  }),
  json: CreateCustomActionTypeInputSchema,
  response: CreateCustomActionTypeOutputSchema,
})

export const postXAmzTargetCodePipeline20150709CreatePipelineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.CreatePipeline'),
  }),
  json: CreatePipelineInputSchema,
  response: CreatePipelineOutputSchema,
})

export const postXAmzTargetCodePipeline20150709DeleteCustomActionTypeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.DeleteCustomActionType'),
  }),
  json: DeleteCustomActionTypeInputSchema,
})

export const postXAmzTargetCodePipeline20150709DeletePipelineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.DeletePipeline'),
  }),
  json: DeletePipelineInputSchema,
})

export const postXAmzTargetCodePipeline20150709DeleteWebhookHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.DeleteWebhook'),
  }),
  json: DeleteWebhookInputSchema,
  response: DeleteWebhookOutputSchema,
})

export const postXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdPartyHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodePipeline_20150709.DeregisterWebhookWithThirdParty'),
    }),
    json: DeregisterWebhookWithThirdPartyInputSchema,
    response: DeregisterWebhookWithThirdPartyOutputSchema,
  })

export const postXAmzTargetCodePipeline20150709DisableStageTransitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.DisableStageTransition'),
  }),
  json: DisableStageTransitionInputSchema,
})

export const postXAmzTargetCodePipeline20150709EnableStageTransitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.EnableStageTransition'),
  }),
  json: EnableStageTransitionInputSchema,
})

export const postXAmzTargetCodePipeline20150709GetActionTypeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.GetActionType'),
  }),
  json: GetActionTypeInputSchema,
  response: GetActionTypeOutputSchema,
})

export const postXAmzTargetCodePipeline20150709GetJobDetailsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.GetJobDetails'),
  }),
  json: GetJobDetailsInputSchema,
  response: GetJobDetailsOutputSchema,
})

export const postXAmzTargetCodePipeline20150709GetPipelineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.GetPipeline'),
  }),
  json: GetPipelineInputSchema,
  response: GetPipelineOutputSchema,
})

export const postXAmzTargetCodePipeline20150709GetPipelineExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.GetPipelineExecution'),
  }),
  json: GetPipelineExecutionInputSchema,
  response: GetPipelineExecutionOutputSchema,
})

export const postXAmzTargetCodePipeline20150709GetPipelineStateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.GetPipelineState'),
  }),
  json: GetPipelineStateInputSchema,
  response: GetPipelineStateOutputSchema,
})

export const postXAmzTargetCodePipeline20150709GetThirdPartyJobDetailsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.GetThirdPartyJobDetails'),
  }),
  json: GetThirdPartyJobDetailsInputSchema,
  response: GetThirdPartyJobDetailsOutputSchema,
})

export const postXAmzTargetCodePipeline20150709ListActionExecutionsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.ListActionExecutions'),
  }),
  json: ListActionExecutionsInputSchema,
  response: ListActionExecutionsOutputSchema,
})

export const postXAmzTargetCodePipeline20150709ListActionTypesHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.ListActionTypes'),
  }),
  json: ListActionTypesInputSchema,
  response: ListActionTypesOutputSchema,
})

export const postXAmzTargetCodePipeline20150709ListPipelineExecutionsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.ListPipelineExecutions'),
  }),
  json: ListPipelineExecutionsInputSchema,
  response: ListPipelineExecutionsOutputSchema,
})

export const postXAmzTargetCodePipeline20150709ListPipelinesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.ListPipelines'),
  }),
  json: ListPipelinesInputSchema,
  response: ListPipelinesOutputSchema,
})

export const postXAmzTargetCodePipeline20150709ListTagsForResourceHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.ListTagsForResource'),
  }),
  json: ListTagsForResourceInputSchema,
  response: ListTagsForResourceOutputSchema,
})

export const postXAmzTargetCodePipeline20150709ListWebhooksHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.ListWebhooks'),
  }),
  json: ListWebhooksInputSchema,
  response: ListWebhooksOutputSchema,
})

export const postXAmzTargetCodePipeline20150709PollForJobsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.PollForJobs'),
  }),
  json: PollForJobsInputSchema,
  response: PollForJobsOutputSchema,
})

export const postXAmzTargetCodePipeline20150709PollForThirdPartyJobsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.PollForThirdPartyJobs'),
  }),
  json: PollForThirdPartyJobsInputSchema,
  response: PollForThirdPartyJobsOutputSchema,
})

export const postXAmzTargetCodePipeline20150709PutActionRevisionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.PutActionRevision'),
  }),
  json: PutActionRevisionInputSchema,
  response: PutActionRevisionOutputSchema,
})

export const postXAmzTargetCodePipeline20150709PutApprovalResultHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.PutApprovalResult'),
  }),
  json: PutApprovalResultInputSchema,
  response: PutApprovalResultOutputSchema,
})

export const postXAmzTargetCodePipeline20150709PutJobFailureResultHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.PutJobFailureResult'),
  }),
  json: PutJobFailureResultInputSchema,
})

export const postXAmzTargetCodePipeline20150709PutJobSuccessResultHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.PutJobSuccessResult'),
  }),
  json: PutJobSuccessResultInputSchema,
})

export const postXAmzTargetCodePipeline20150709PutThirdPartyJobFailureResultHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodePipeline_20150709.PutThirdPartyJobFailureResult'),
    }),
    json: PutThirdPartyJobFailureResultInputSchema,
  },
)

export const postXAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResultHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodePipeline_20150709.PutThirdPartyJobSuccessResult'),
    }),
    json: PutThirdPartyJobSuccessResultInputSchema,
  },
)

export const postXAmzTargetCodePipeline20150709PutWebhookHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.PutWebhook'),
  }),
  json: PutWebhookInputSchema,
  response: PutWebhookOutputSchema,
})

export const postXAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodePipeline_20150709.RegisterWebhookWithThirdParty'),
    }),
    json: RegisterWebhookWithThirdPartyInputSchema,
    response: RegisterWebhookWithThirdPartyOutputSchema,
  },
)

export const postXAmzTargetCodePipeline20150709RetryStageExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.RetryStageExecution'),
  }),
  json: RetryStageExecutionInputSchema,
  response: RetryStageExecutionOutputSchema,
})

export const postXAmzTargetCodePipeline20150709StartPipelineExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.StartPipelineExecution'),
  }),
  json: StartPipelineExecutionInputSchema,
  response: StartPipelineExecutionOutputSchema,
})

export const postXAmzTargetCodePipeline20150709StopPipelineExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.StopPipelineExecution'),
  }),
  json: StopPipelineExecutionInputSchema,
  response: StopPipelineExecutionOutputSchema,
})

export const postXAmzTargetCodePipeline20150709TagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.TagResource'),
  }),
  json: TagResourceInputSchema,
  response: TagResourceOutputSchema,
})

export const postXAmzTargetCodePipeline20150709UntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.UntagResource'),
  }),
  json: UntagResourceInputSchema,
  response: UntagResourceOutputSchema,
})

export const postXAmzTargetCodePipeline20150709UpdateActionTypeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.UpdateActionType'),
  }),
  json: UpdateActionTypeInputSchema,
})

export const postXAmzTargetCodePipeline20150709UpdatePipelineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodePipeline_20150709.UpdatePipeline'),
  }),
  json: UpdatePipelineInputSchema,
  response: UpdatePipelineOutputSchema,
})
