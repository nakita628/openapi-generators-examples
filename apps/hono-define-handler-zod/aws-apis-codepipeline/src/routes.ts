import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const JobStatusSchema = z.enum([
  'Created',
  'Queued',
  'Dispatched',
  'InProgress',
  'TimedOut',
  'Succeeded',
  'Failed',
])

export type JobStatus = z.infer<typeof JobStatusSchema>

export const AcknowledgeJobOutputSchema = z
  .object({
    status: z
      .intersection(
        JobStatusSchema,
        z.any().meta({ description: 'Whether the job worker has received the specified job.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of an AcknowledgeJob action.' })

export type AcknowledgeJobOutput = z.infer<typeof AcknowledgeJobOutputSchema>

export const JobIdSchema = z
  .string()
  .regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)

export type JobId = z.infer<typeof JobIdSchema>

export const NonceSchema = z.string().min(1).max(50)

export type Nonce = z.infer<typeof NonceSchema>

export const AcknowledgeJobInputSchema = z
  .object({
    jobId: z.intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique system-generated ID of the job for which you want to confirm receipt.',
        }),
    ),
    nonce: z.intersection(
      NonceSchema,
      z
        .any()
        .meta({
          description:
            'A system-generated random number that CodePipeline uses to ensure that the job is being worked on by only one job worker. Get this number from the response of the <a>PollForJobs</a> request that returned this job.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of an AcknowledgeJob action.' })

export type AcknowledgeJobInput = z.infer<typeof AcknowledgeJobInputSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const InvalidNonceExceptionSchema = z.any()

export type InvalidNonceException = z.infer<typeof InvalidNonceExceptionSchema>

export const JobNotFoundExceptionSchema = z.any()

export type JobNotFoundException = z.infer<typeof JobNotFoundExceptionSchema>

export const AcknowledgeThirdPartyJobOutputSchema = z
  .object({
    status: z
      .intersection(
        JobStatusSchema,
        z.any().meta({ description: 'The status information for the third party job, if any.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of an AcknowledgeThirdPartyJob action.' })

export type AcknowledgeThirdPartyJobOutput = z.infer<typeof AcknowledgeThirdPartyJobOutputSchema>

export const ThirdPartyJobIdSchema = z.string().min(1).max(512)

export type ThirdPartyJobId = z.infer<typeof ThirdPartyJobIdSchema>

export const ClientTokenSchema = z.string().min(1).max(256)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const AcknowledgeThirdPartyJobInputSchema = z
  .object({
    jobId: z.intersection(
      ThirdPartyJobIdSchema,
      z.any().meta({ description: 'The unique system-generated ID of the job.' }),
    ),
    nonce: z.intersection(
      NonceSchema,
      z
        .any()
        .meta({
          description:
            'A system-generated random number that CodePipeline uses to ensure that the job is being worked on by only one job worker. Get this number from the response to a <a>GetThirdPartyJobDetails</a> request.',
        }),
    ),
    clientToken: z.intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'The clientToken portion of the clientId and clientToken pair used to verify that the calling entity is allowed access to the job and its details.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of an AcknowledgeThirdPartyJob action.' })

export type AcknowledgeThirdPartyJobInput = z.infer<typeof AcknowledgeThirdPartyJobInputSchema>

export const InvalidClientTokenExceptionSchema = z.any()

export type InvalidClientTokenException = z.infer<typeof InvalidClientTokenExceptionSchema>

export const ActionCategorySchema = z.enum([
  'Source',
  'Build',
  'Deploy',
  'Test',
  'Invoke',
  'Approval',
])

export type ActionCategory = z.infer<typeof ActionCategorySchema>

export const ActionOwnerSchema = z.enum(['AWS', 'ThirdParty', 'Custom'])

export type ActionOwner = z.infer<typeof ActionOwnerSchema>

export const ActionProviderSchema = z
  .string()
  .regex(/[0-9A-Za-z_-]+/)
  .min(1)
  .max(35)

export type ActionProvider = z.infer<typeof ActionProviderSchema>

export const VersionSchema = z
  .string()
  .regex(/[0-9A-Za-z_-]+/)
  .min(1)
  .max(9)

export type Version = z.infer<typeof VersionSchema>

export const ActionTypeIdSchema = z
  .object({
    category: z.intersection(
      ActionCategorySchema,
      z
        .any()
        .meta({
          description:
            '<p>A category defines what kind of action can be taken in the stage, and constrains the provider type for the action. Valid categories are limited to one of the following values. </p> <ul> <li> <p>Source</p> </li> <li> <p>Build</p> </li> <li> <p>Test</p> </li> <li> <p>Deploy</p> </li> <li> <p>Invoke</p> </li> <li> <p>Approval</p> </li> </ul>',
        }),
    ),
    owner: z.intersection(
      ActionOwnerSchema,
      z
        .any()
        .meta({
          description:
            'The creator of the action being called. There are three valid values for the <code>Owner</code> field in the action category section within your pipeline structure: <code>AWS</code>, <code>ThirdParty</code>, and <code>Custom</code>. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html#actions-valid-providers">Valid Action Types and Providers in CodePipeline</a>.',
        }),
    ),
    provider: z.intersection(
      ActionProviderSchema,
      z
        .any()
        .meta({
          description:
            'The provider of the service being called by the action. Valid providers are determined by the action category. For example, an action in the Deploy category type might have a provider of CodeDeploy, which would be specified as <code>CodeDeploy</code>. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html#actions-valid-providers">Valid Action Types and Providers in CodePipeline</a>.',
        }),
    ),
    version: z.intersection(
      VersionSchema,
      z.any().meta({ description: 'A string that describes the action version.' }),
    ),
  })
  .meta({ description: 'Represents information about an action type.' })

export type ActionTypeId = z.infer<typeof ActionTypeIdSchema>

export const UrlSchema = z.string().min(1).max(2048)

export type Url = z.infer<typeof UrlSchema>

export const UrlTemplateSchema = z.string().min(1).max(2048)

export type UrlTemplate = z.infer<typeof UrlTemplateSchema>

export const ActionTypeSettingsSchema = z
  .object({
    thirdPartyConfigurationUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'The URL of a sign-up page where users can sign up for an external service and perform initial configuration of the action provided by that service.',
          }),
      )
      .exactOptional(),
    entityUrlTemplate: z
      .intersection(
        UrlTemplateSchema,
        z
          .any()
          .meta({
            description:
              'The URL returned to the CodePipeline console that provides a deep link to the resources of the external system, such as the configuration page for a CodeDeploy deployment group. This link is provided as part of the action display in the pipeline.',
          }),
      )
      .exactOptional(),
    executionUrlTemplate: z
      .intersection(
        UrlTemplateSchema,
        z
          .any()
          .meta({
            description:
              'The URL returned to the CodePipeline console that contains a link to the top-level landing page for the external system, such as the console page for CodeDeploy. This link is shown on the pipeline view page in the CodePipeline console and provides a link to the execution entity of the external action.',
          }),
      )
      .exactOptional(),
    revisionUrlTemplate: z
      .intersection(
        UrlTemplateSchema,
        z
          .any()
          .meta({
            description:
              'The URL returned to the CodePipeline console that contains a link to the page where customers can update or change the configuration of the external action.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about the settings for an action type.' })

export type ActionTypeSettings = z.infer<typeof ActionTypeSettingsSchema>

export const ActionConfigurationKeySchema = z.string().min(1).max(50)

export type ActionConfigurationKey = z.infer<typeof ActionConfigurationKeySchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const DescriptionSchema = z.string().min(1).max(160)

export type Description = z.infer<typeof DescriptionSchema>

export const ActionConfigurationPropertyTypeSchema = z.enum(['String', 'Number', 'Boolean'])

export type ActionConfigurationPropertyType = z.infer<typeof ActionConfigurationPropertyTypeSchema>

export const ActionConfigurationPropertySchema = z
  .object({
    name: z.intersection(
      ActionConfigurationKeySchema,
      z.any().meta({ description: 'The name of the action configuration property.' }),
    ),
    required: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether the configuration property is a required value.' }),
    ),
    key: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether the configuration property is a key.' }),
    ),
    secret: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether the configuration property is secret. Secrets are hidden from all calls except for <code>GetJobDetails</code>, <code>GetThirdPartyJobDetails</code>, <code>PollForJobs</code>, and <code>PollForThirdPartyJobs</code>.</p> <p>When updating a pipeline, passing * * * * * without changing any other values of the action preserves the previous value of the secret.</p>',
        }),
    ),
    queryable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates that the property is used with <code>PollForJobs</code>. When creating a custom action, an action can have up to one queryable property. If it has one, that property must be both required and not secret.</p> <p>If you create a pipeline with a custom action type, and that custom action contains a queryable property, the value for that configuration property is subject to other restrictions. The value must be less than or equal to twenty (20) characters. The value can contain only alphanumeric characters, underscores, and hyphens.</p>',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The description of the action configuration property that is displayed to users.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        ActionConfigurationPropertyTypeSchema,
        z.any().meta({ description: 'The type of the configuration property.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents information about an action configuration property.' })

export type ActionConfigurationProperty = z.infer<typeof ActionConfigurationPropertySchema>

export const ActionConfigurationPropertyListSchema = z
  .array(ActionConfigurationPropertySchema)
  .max(10)

export type ActionConfigurationPropertyList = z.infer<typeof ActionConfigurationPropertyListSchema>

export const MinimumArtifactCountSchema = z.int().min(0).max(5)

export type MinimumArtifactCount = z.infer<typeof MinimumArtifactCountSchema>

export const MaximumArtifactCountSchema = z.int().min(0).max(5)

export type MaximumArtifactCount = z.infer<typeof MaximumArtifactCountSchema>

export const ArtifactDetailsSchema = z
  .object({
    minimumCount: z.intersection(
      MinimumArtifactCountSchema,
      z.any().meta({ description: 'The minimum number of artifacts allowed for the action type.' }),
    ),
    maximumCount: z.intersection(
      MaximumArtifactCountSchema,
      z.any().meta({ description: 'The maximum number of artifacts allowed for the action type.' }),
    ),
  })
  .meta({ description: 'Returns information about the details of an artifact.' })

export type ArtifactDetails = z.infer<typeof ArtifactDetailsSchema>

export const ActionTypeSchema = z
  .object({
    id: z.intersection(
      ActionTypeIdSchema,
      z.any().meta({ description: 'Represents information about an action type.' }),
    ),
    settings: z
      .intersection(
        ActionTypeSettingsSchema,
        z.any().meta({ description: 'The settings for the action type.' }),
      )
      .exactOptional(),
    actionConfigurationProperties: z
      .intersection(
        ActionConfigurationPropertyListSchema,
        z.any().meta({ description: 'The configuration properties for the action type.' }),
      )
      .exactOptional(),
    inputArtifactDetails: z.intersection(
      ArtifactDetailsSchema,
      z
        .any()
        .meta({
          description: 'The details of the input artifact for the action, such as its commit ID.',
        }),
    ),
    outputArtifactDetails: z.intersection(
      ArtifactDetailsSchema,
      z
        .any()
        .meta({
          description: 'The details of the output artifact of the action, such as its commit ID.',
        }),
    ),
  })
  .meta({ description: 'Returns information about the details of an action type.' })

export type ActionType = z.infer<typeof ActionTypeSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z.intersection(TagKeySchema, z.any().meta({ description: "The tag's key." })),
    value: z.intersection(TagValueSchema, z.any().meta({ description: "The tag's value." })),
  })
  .meta({ description: 'A tag is a key-value pair that is used to manage the resource.' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const CreateCustomActionTypeOutputSchema = z
  .object({
    actionType: z.intersection(
      ActionTypeSchema,
      z.any().meta({ description: 'Returns information about the details of an action type.' }),
    ),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Specifies the tags applied to the custom action.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>CreateCustomActionType</code> operation.',
  })

export type CreateCustomActionTypeOutput = z.infer<typeof CreateCustomActionTypeOutputSchema>

export const CreateCustomActionTypeInputSchema = z
  .object({
    category: z.intersection(
      ActionCategorySchema,
      z
        .any()
        .meta({
          description:
            'The category of the custom action, such as a build action or a test action.',
        }),
    ),
    provider: z.intersection(
      ActionProviderSchema,
      z
        .any()
        .meta({
          description: 'The provider of the service used in the custom action, such as CodeDeploy.',
        }),
    ),
    version: z.intersection(
      VersionSchema,
      z.any().meta({ description: 'The version identifier of the custom action.' }),
    ),
    settings: z
      .intersection(
        ActionTypeSettingsSchema,
        z
          .any()
          .meta({ description: 'URLs that provide users information about this custom action.' }),
      )
      .exactOptional(),
    configurationProperties: z
      .intersection(
        ActionConfigurationPropertyListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The configuration properties for the custom action.</p> <note> <p>You can refer to a name in the configuration properties of the custom action within the URL templates by following the format of {Config:name}, as long as the configuration property is both required and not secret. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/how-to-create-custom-action.html">Create a Custom Action for a Pipeline</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    inputArtifactDetails: z.intersection(
      ArtifactDetailsSchema,
      z
        .any()
        .meta({
          description: 'The details of the input artifact for the action, such as its commit ID.',
        }),
    ),
    outputArtifactDetails: z.intersection(
      ArtifactDetailsSchema,
      z
        .any()
        .meta({
          description: 'The details of the output artifact of the action, such as its commit ID.',
        }),
    ),
    tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'The tags for the custom action.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a CreateCustomActionType operation.' })

export type CreateCustomActionTypeInput = z.infer<typeof CreateCustomActionTypeInputSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const InvalidTagsExceptionSchema = z.any()

export type InvalidTagsException = z.infer<typeof InvalidTagsExceptionSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const PipelineNameSchema = z
  .string()
  .regex(/[A-Za-z0-9.@\-_]+/)
  .min(1)
  .max(100)

export type PipelineName = z.infer<typeof PipelineNameSchema>

export const RoleArnSchema = z
  .string()
  .regex(/arn:aws(-[\w]+)*:iam::[0-9]{12}:role\/.*/)
  .max(1024)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const ArtifactStoreTypeSchema = z.literal('S3')

export type ArtifactStoreType = z.infer<typeof ArtifactStoreTypeSchema>

export const ArtifactStoreLocationSchema = z
  .string()
  .regex(/[a-zA-Z0-9\-\.]+/)
  .min(3)
  .max(63)

export type ArtifactStoreLocation = z.infer<typeof ArtifactStoreLocationSchema>

export const EncryptionKeyIdSchema = z.string().min(1).max(400)

export type EncryptionKeyId = z.infer<typeof EncryptionKeyIdSchema>

export const EncryptionKeyTypeSchema = z.literal('KMS')

export type EncryptionKeyType = z.infer<typeof EncryptionKeyTypeSchema>

export const EncryptionKeySchema = z
  .object({
    id: z.intersection(
      EncryptionKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID used to identify the key. For an Amazon Web Services KMS key, you can use the key ID, the key ARN, or the alias ARN.</p> <note> <p>Aliases are recognized only in the account that created the KMS key. For cross-account actions, you can only use the key ID or key ARN to identify the key. Cross-account actions involve using the role from the other account (AccountB), so specifying the key ID will use the key from the other account (AccountB).</p> </note>',
        }),
    ),
    type: z.intersection(
      EncryptionKeyTypeSchema,
      z
        .any()
        .meta({
          description:
            "The type of encryption key, such as an Amazon Web Services KMS key. When creating or updating a pipeline, the value must be set to 'KMS'.",
        }),
    ),
  })
  .meta({
    description:
      'Represents information about the key used to encrypt data in the artifact store, such as an Amazon Web Services Key Management Service (Key Management Service) key.',
  })

export type EncryptionKey = z.infer<typeof EncryptionKeySchema>

export const ArtifactStoreSchema = z
  .object({
    type: z.intersection(
      ArtifactStoreTypeSchema,
      z.any().meta({ description: 'The type of the artifact store, such as S3.' }),
    ),
    location: z.intersection(
      ArtifactStoreLocationSchema,
      z
        .any()
        .meta({
          description:
            'The S3 bucket used for storing the artifacts for a pipeline. You can specify the name of an S3 bucket but not a folder in the bucket. A folder to contain the pipeline artifacts is created for you based on the name of the pipeline. You can use any S3 bucket in the same Amazon Web Services Region as the pipeline to store your pipeline artifacts.',
        }),
    ),
    encryptionKey: z
      .intersection(
        EncryptionKeySchema,
        z
          .any()
          .meta({
            description:
              'The encryption key used to encrypt the data in the artifact store, such as an Amazon Web Services Key Management Service key. If this is undefined, the default key for Amazon S3 is used.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The S3 bucket where artifacts for the pipeline are stored.</p> <note> <p>You must include either <code>artifactStore</code> or <code>artifactStores</code> in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use <code>artifactStores</code>.</p> </note>',
  })

export type ArtifactStore = z.infer<typeof ArtifactStoreSchema>

export const ArtifactStoreMapSchema = z.record(z.string(), ArtifactStoreSchema)

export type ArtifactStoreMap = z.infer<typeof ArtifactStoreMapSchema>

export const StageNameSchema = z
  .string()
  .regex(/[A-Za-z0-9.@\-_]+/)
  .min(1)
  .max(100)

export type StageName = z.infer<typeof StageNameSchema>

export const BlockerNameSchema = z.string().min(1).max(100)

export type BlockerName = z.infer<typeof BlockerNameSchema>

export const BlockerTypeSchema = z.literal('Schedule')

export type BlockerType = z.infer<typeof BlockerTypeSchema>

export const BlockerDeclarationSchema = z
  .object({
    name: z.intersection(
      BlockerNameSchema,
      z.any().meta({ description: 'Reserved for future use.' }),
    ),
    type: z.intersection(
      BlockerTypeSchema,
      z.any().meta({ description: 'Reserved for future use.' }),
    ),
  })
  .meta({ description: 'Reserved for future use.' })

export type BlockerDeclaration = z.infer<typeof BlockerDeclarationSchema>

export const StageBlockerDeclarationListSchema = z.array(BlockerDeclarationSchema)

export type StageBlockerDeclarationList = z.infer<typeof StageBlockerDeclarationListSchema>

export const ActionNameSchema = z
  .string()
  .regex(/[A-Za-z0-9.@\-_]+/)
  .min(1)
  .max(100)

export type ActionName = z.infer<typeof ActionNameSchema>

export const ActionRunOrderSchema = z.int().min(1).max(999)

export type ActionRunOrder = z.infer<typeof ActionRunOrderSchema>

export const ActionConfigurationValueSchema = z.string().min(1).max(1000)

export type ActionConfigurationValue = z.infer<typeof ActionConfigurationValueSchema>

export const ActionConfigurationMapSchema = z.record(z.string(), ActionConfigurationValueSchema)

export type ActionConfigurationMap = z.infer<typeof ActionConfigurationMapSchema>

export const ArtifactNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_\-]+/)
  .min(1)
  .max(100)

export type ArtifactName = z.infer<typeof ArtifactNameSchema>

export const OutputArtifactSchema = z
  .object({
    name: z.intersection(
      ArtifactNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the output of an artifact, such as "My App".</p> <p>The input artifact of an action must exactly match the output artifact declared in a preceding action, but the input artifact does not have to be the next action in strict sequence from the action that provided the output artifact. Actions in parallel can declare different output artifacts, which are in turn consumed by different following actions.</p> <p>Output artifact names must be unique within a pipeline.</p>',
        }),
    ),
  })
  .meta({ description: 'Represents information about the output of an action.' })

export type OutputArtifact = z.infer<typeof OutputArtifactSchema>

export const OutputArtifactListSchema = z.array(OutputArtifactSchema)

export type OutputArtifactList = z.infer<typeof OutputArtifactListSchema>

export const InputArtifactSchema = z
  .object({
    name: z.intersection(
      ArtifactNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the artifact to be worked on (for example, "My App").</p> <p>Artifacts are the files that are worked on by actions in the pipeline. See the action configuration for each action for details about artifact parameters. For example, the S3 source action input artifact is a file name (or file path), and the files are generally provided as a ZIP file. Example artifact name: SampleApp_Windows.zip</p> <p>The input artifact of an action must exactly match the output artifact declared in a preceding action, but the input artifact does not have to be the next action in strict sequence from the action that provided the output artifact. Actions in parallel can declare different output artifacts, which are in turn consumed by different following actions.</p>',
        }),
    ),
  })
  .meta({
    description:
      'Represents information about an artifact to be worked on, such as a test or build artifact.',
  })

export type InputArtifact = z.infer<typeof InputArtifactSchema>

export const InputArtifactListSchema = z.array(InputArtifactSchema)

export type InputArtifactList = z.infer<typeof InputArtifactListSchema>

export const AWSRegionNameSchema = z.string().min(4).max(30)

export type AWSRegionName = z.infer<typeof AWSRegionNameSchema>

export const ActionNamespaceSchema = z
  .string()
  .regex(/[A-Za-z0-9@\-_]+/)
  .min(1)
  .max(100)

export type ActionNamespace = z.infer<typeof ActionNamespaceSchema>

export const ActionDeclarationSchema = z
  .object({
    name: z.intersection(
      ActionNameSchema,
      z.any().meta({ description: "The action declaration's name." }),
    ),
    actionTypeId: z.intersection(
      ActionTypeIdSchema,
      z.any().meta({ description: 'Specifies the action type and the provider of the action.' }),
    ),
    runOrder: z
      .intersection(
        ActionRunOrderSchema,
        z.any().meta({ description: 'The order in which actions are run.' }),
      )
      .exactOptional(),
    configuration: z
      .intersection(
        ActionConfigurationMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>The action\'s configuration. These are key-value pairs that specify input values for an action. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html#action-requirements">Action Structure Requirements in CodePipeline</a>. For the list of configuration properties for the CloudFormation action type in CodePipeline, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/continuous-delivery-codepipeline-action-reference.html">Configuration Properties Reference</a> in the <i>CloudFormation User Guide</i>. For template snippets with examples, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/continuous-delivery-codepipeline-parameter-override-functions.html">Using Parameter Override Functions with CodePipeline Pipelines</a> in the <i>CloudFormation User Guide</i>.</p> <p>The values can be represented in either JSON or YAML format. For example, the JSON configuration item format is as follows: </p> <p> <i>JSON:</i> </p> <p> <code>"Configuration" : { Key : Value },</code> </p>',
          }),
      )
      .exactOptional(),
    outputArtifacts: z
      .intersection(
        OutputArtifactListSchema,
        z
          .any()
          .meta({
            description:
              'The name or ID of the result of the action declaration, such as a test or build artifact.',
          }),
      )
      .exactOptional(),
    inputArtifacts: z
      .intersection(
        InputArtifactListSchema,
        z
          .any()
          .meta({
            description:
              'The name or ID of the artifact consumed by the action, such as a test or build artifact.',
          }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the IAM service role that performs the declared action. This is assumed through the roleArn for the pipeline.',
          }),
      )
      .exactOptional(),
    region: z
      .intersection(
        AWSRegionNameSchema,
        z
          .any()
          .meta({
            description: "The action declaration's Amazon Web Services Region, such as us-east-1.",
          }),
      )
      .exactOptional(),
    namespace: z
      .intersection(
        ActionNamespaceSchema,
        z
          .any()
          .meta({
            description:
              'The variable namespace associated with the action. All variables produced as output by this action fall under this namespace.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents information about an action declaration.' })

export type ActionDeclaration = z.infer<typeof ActionDeclarationSchema>

export const StageActionDeclarationListSchema = z.array(ActionDeclarationSchema)

export type StageActionDeclarationList = z.infer<typeof StageActionDeclarationListSchema>

export const StageDeclarationSchema = z
  .object({
    name: z.intersection(StageNameSchema, z.any().meta({ description: 'The name of the stage.' })),
    blockers: z
      .intersection(
        StageBlockerDeclarationListSchema,
        z.any().meta({ description: 'Reserved for future use.' }),
      )
      .exactOptional(),
    actions: z.intersection(
      StageActionDeclarationListSchema,
      z.any().meta({ description: 'The actions included in a stage.' }),
    ),
  })
  .meta({ description: 'Represents information about a stage and its definition.' })

export type StageDeclaration = z.infer<typeof StageDeclarationSchema>

export const PipelineStageDeclarationListSchema = z.array(StageDeclarationSchema)

export type PipelineStageDeclarationList = z.infer<typeof PipelineStageDeclarationListSchema>

export const PipelineVersionSchema = z.int().min(1)

export type PipelineVersion = z.infer<typeof PipelineVersionSchema>

export const PipelineDeclarationSchema = z
  .object({
    name: z.intersection(
      PipelineNameSchema,
      z.any().meta({ description: 'The name of the pipeline.' }),
    ),
    roleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for CodePipeline to use to either perform actions with no <code>actionRoleArn</code>, or to use to assume roles for actions with an <code>actionRoleArn</code>.',
        }),
    ),
    artifactStore: z
      .intersection(
        ArtifactStoreSchema,
        z
          .any()
          .meta({
            description:
              '<p>Represents information about the S3 bucket where artifacts are stored for the pipeline.</p> <note> <p>You must include either <code>artifactStore</code> or <code>artifactStores</code> in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use <code>artifactStores</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    artifactStores: z
      .intersection(
        ArtifactStoreMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>A mapping of <code>artifactStore</code> objects and their corresponding Amazon Web Services Regions. There must be an artifact store for the pipeline Region and for each cross-region action in the pipeline.</p> <note> <p>You must include either <code>artifactStore</code> or <code>artifactStores</code> in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use <code>artifactStores</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    stages: z.intersection(
      PipelineStageDeclarationListSchema,
      z.any().meta({ description: 'The stage in which to perform the action.' }),
    ),
    version: z
      .intersection(
        PipelineVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version number of the pipeline. A new pipeline always has a version number of 1. This number is incremented when a pipeline is updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the structure of actions and stages to be performed in the pipeline.',
  })

export type PipelineDeclaration = z.infer<typeof PipelineDeclarationSchema>

export const CreatePipelineOutputSchema = z
  .object({
    pipeline: z
      .intersection(
        PipelineDeclarationSchema,
        z
          .any()
          .meta({
            description:
              'Represents the structure of actions and stages to be performed in the pipeline. ',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Specifies the tags applied to the pipeline.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>CreatePipeline</code> action.' })

export type CreatePipelineOutput = z.infer<typeof CreatePipelineOutputSchema>

export const CreatePipelineInputSchema = z
  .object({
    pipeline: z.intersection(
      PipelineDeclarationSchema,
      z
        .any()
        .meta({
          description:
            'Represents the structure of actions and stages to be performed in the pipeline. ',
        }),
    ),
    tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'The tags for the pipeline.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>CreatePipeline</code> action.' })

export type CreatePipelineInput = z.infer<typeof CreatePipelineInputSchema>

export const PipelineNameInUseExceptionSchema = z.any()

export type PipelineNameInUseException = z.infer<typeof PipelineNameInUseExceptionSchema>

export const InvalidStageDeclarationExceptionSchema = z.any()

export type InvalidStageDeclarationException = z.infer<
  typeof InvalidStageDeclarationExceptionSchema
>

export const InvalidActionDeclarationExceptionSchema = z.any()

export type InvalidActionDeclarationException = z.infer<
  typeof InvalidActionDeclarationExceptionSchema
>

export const InvalidBlockerDeclarationExceptionSchema = z.any()

export type InvalidBlockerDeclarationException = z.infer<
  typeof InvalidBlockerDeclarationExceptionSchema
>

export const InvalidStructureExceptionSchema = z.any()

export type InvalidStructureException = z.infer<typeof InvalidStructureExceptionSchema>

export const DeleteCustomActionTypeInputSchema = z
  .object({
    category: z.intersection(
      ActionCategorySchema,
      z
        .any()
        .meta({
          description:
            'The category of the custom action that you want to delete, such as source or deploy.',
        }),
    ),
    provider: z.intersection(
      ActionProviderSchema,
      z
        .any()
        .meta({
          description: 'The provider of the service used in the custom action, such as CodeDeploy.',
        }),
    ),
    version: z.intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the custom action to delete.' }),
    ),
  })
  .meta({
    description:
      'Represents the input of a <code>DeleteCustomActionType</code> operation. The custom action will be marked as deleted.',
  })

export type DeleteCustomActionTypeInput = z.infer<typeof DeleteCustomActionTypeInputSchema>

export const DeletePipelineInputSchema = z
  .object({
    name: z.intersection(
      PipelineNameSchema,
      z.any().meta({ description: 'The name of the pipeline to be deleted.' }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>DeletePipeline</code> action.' })

export type DeletePipelineInput = z.infer<typeof DeletePipelineInputSchema>

export const DeleteWebhookOutputSchema = z.object({})

export type DeleteWebhookOutput = z.infer<typeof DeleteWebhookOutputSchema>

export const WebhookNameSchema = z
  .string()
  .regex(/[A-Za-z0-9.@\-_]+/)
  .min(1)
  .max(100)

export type WebhookName = z.infer<typeof WebhookNameSchema>

export const DeleteWebhookInputSchema = z.object({
  name: z.intersection(
    WebhookNameSchema,
    z.any().meta({ description: 'The name of the webhook you want to delete.' }),
  ),
})

export type DeleteWebhookInput = z.infer<typeof DeleteWebhookInputSchema>

export const DeregisterWebhookWithThirdPartyOutputSchema = z.object({})

export type DeregisterWebhookWithThirdPartyOutput = z.infer<
  typeof DeregisterWebhookWithThirdPartyOutputSchema
>

export const DeregisterWebhookWithThirdPartyInputSchema = z.object({
  webhookName: z
    .intersection(
      WebhookNameSchema,
      z.any().meta({ description: 'The name of the webhook you want to deregister.' }),
    )
    .exactOptional(),
})

export type DeregisterWebhookWithThirdPartyInput = z.infer<
  typeof DeregisterWebhookWithThirdPartyInputSchema
>

export const WebhookNotFoundExceptionSchema = z.any()

export type WebhookNotFoundException = z.infer<typeof WebhookNotFoundExceptionSchema>

export const StageTransitionTypeSchema = z.enum(['Inbound', 'Outbound'])

export type StageTransitionType = z.infer<typeof StageTransitionTypeSchema>

export const DisabledReasonSchema = z
  .string()
  .regex(/[a-zA-Z0-9!@ \(\)\.\*\?\-]+/)
  .min(1)
  .max(300)

export type DisabledReason = z.infer<typeof DisabledReasonSchema>

export const DisableStageTransitionInputSchema = z
  .object({
    pipelineName: z.intersection(
      PipelineNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the pipeline in which you want to disable the flow of artifacts from one stage to another.',
        }),
    ),
    stageName: z.intersection(
      StageNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the stage where you want to disable the inbound or outbound transition of artifacts.',
        }),
    ),
    transitionType: z.intersection(
      StageTransitionTypeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether artifacts are prevented from transitioning into the stage and being processed by the actions in that stage (inbound), or prevented from transitioning from the stage after they have been processed by the actions in that stage (outbound).',
        }),
    ),
    reason: z.intersection(
      DisabledReasonSchema,
      z
        .any()
        .meta({
          description:
            'The reason given to the user that a stage is disabled, such as waiting for manual approval or manual tests. This message is displayed in the pipeline console UI.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>DisableStageTransition</code> action.' })

export type DisableStageTransitionInput = z.infer<typeof DisableStageTransitionInputSchema>

export const PipelineNotFoundExceptionSchema = z.any()

export type PipelineNotFoundException = z.infer<typeof PipelineNotFoundExceptionSchema>

export const StageNotFoundExceptionSchema = z.any()

export type StageNotFoundException = z.infer<typeof StageNotFoundExceptionSchema>

export const EnableStageTransitionInputSchema = z
  .object({
    pipelineName: z.intersection(
      PipelineNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the pipeline in which you want to enable the flow of artifacts from one stage to another.',
        }),
    ),
    stageName: z.intersection(
      StageNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the stage where you want to enable the transition of artifacts, either into the stage (inbound) or from that stage to the next stage (outbound).',
        }),
    ),
    transitionType: z.intersection(
      StageTransitionTypeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether artifacts are allowed to enter the stage and be processed by the actions in that stage (inbound) or whether already processed artifacts are allowed to transition to the next stage (outbound).',
        }),
    ),
  })
  .meta({ description: 'Represents the input of an <code>EnableStageTransition</code> action.' })

export type EnableStageTransitionInput = z.infer<typeof EnableStageTransitionInputSchema>

export const ActionTypeDescriptionSchema = z.string().min(1).max(1024)

export type ActionTypeDescription = z.infer<typeof ActionTypeDescriptionSchema>

export const LambdaFunctionArnSchema = z
  .string()
  .regex(/arn:aws(-[\w]+)*:lambda:.+:[0-9]{12}:function:.+/)
  .min(1)
  .max(140)

export type LambdaFunctionArn = z.infer<typeof LambdaFunctionArnSchema>

export const LambdaExecutorConfigurationSchema = z
  .object({
    lambdaFunctionArn: z.intersection(
      LambdaFunctionArnSchema,
      z.any().meta({ description: 'The ARN of the Lambda function used by the action engine.' }),
    ),
  })
  .meta({
    description:
      'Details about the configuration for the <code>Lambda</code> action engine, or executor.',
  })

export type LambdaExecutorConfiguration = z.infer<typeof LambdaExecutorConfigurationSchema>

export const AccountIdSchema = z.string().regex(/[0-9]{12}/)

export type AccountId = z.infer<typeof AccountIdSchema>

export const PollingAccountListSchema = z.array(AccountIdSchema).min(1).max(1000)

export type PollingAccountList = z.infer<typeof PollingAccountListSchema>

export const ServicePrincipalSchema = z.string().min(1).max(128)

export type ServicePrincipal = z.infer<typeof ServicePrincipalSchema>

export const PollingServicePrincipalListSchema = z.array(ServicePrincipalSchema).min(1).max(10)

export type PollingServicePrincipalList = z.infer<typeof PollingServicePrincipalListSchema>

export const JobWorkerExecutorConfigurationSchema = z
  .object({
    pollingAccounts: z
      .intersection(
        PollingAccountListSchema,
        z
          .any()
          .meta({
            description:
              'The accounts in which the job worker is configured and might poll for jobs as part of the action execution.',
          }),
      )
      .exactOptional(),
    pollingServicePrincipals: z
      .intersection(
        PollingServicePrincipalListSchema,
        z
          .any()
          .meta({
            description:
              'The service Principals in which the job worker is configured and might poll for jobs as part of the action execution.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the polling configuration for the <code>JobWorker</code> action engine, or executor.',
  })

export type JobWorkerExecutorConfiguration = z.infer<typeof JobWorkerExecutorConfigurationSchema>

export const ExecutorConfigurationSchema = z
  .object({
    lambdaExecutorConfiguration: z
      .intersection(
        LambdaExecutorConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Details about the <code>Lambda</code> executor of the action type.',
          }),
      )
      .exactOptional(),
    jobWorkerExecutorConfiguration: z
      .intersection(
        JobWorkerExecutorConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Details about the <code>JobWorker</code> executor of the action type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The action engine, or executor, related to the supported integration model used to create and update the action type. The available executor types are <code>Lambda</code> and <code>JobWorker</code>.',
  })

export type ExecutorConfiguration = z.infer<typeof ExecutorConfigurationSchema>

export const ExecutorTypeSchema = z.enum(['JobWorker', 'Lambda'])

export type ExecutorType = z.infer<typeof ExecutorTypeSchema>

export const PolicyStatementsTemplateSchema = z.string().min(1).max(2048)

export type PolicyStatementsTemplate = z.infer<typeof PolicyStatementsTemplateSchema>

export const JobTimeoutSchema = z.int().min(60).max(43200)

export type JobTimeout = z.infer<typeof JobTimeoutSchema>

export const ActionTypeExecutorSchema = z
  .object({
    configuration: z.intersection(
      ExecutorConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The action configuration properties for the action type. These properties are specified in the action definition when the action type is created.',
        }),
    ),
    type: z.intersection(
      ExecutorTypeSchema,
      z
        .any()
        .meta({
          description:
            'The integration model used to create and update the action type, <code>Lambda</code> or <code>JobWorker</code>. ',
        }),
    ),
    policyStatementsTemplate: z
      .intersection(
        PolicyStatementsTemplateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The policy statement that specifies the permissions in the CodePipeline customer account that are needed to successfully run an action.</p> <p>To grant permission to another account, specify the account ID as the Principal, a domain-style identifier defined by the service, for example <code>codepipeline.amazonaws.com</code>.</p> <note> <p>The size of the passed JSON policy document cannot exceed 2048 characters.</p> </note>',
          }),
      )
      .exactOptional(),
    jobTimeout: z
      .intersection(
        JobTimeoutSchema,
        z
          .any()
          .meta({
            description:
              'The timeout in seconds for the job. An action execution can have multiple jobs. This is the timeout for a single job, not the entire action execution.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The action engine, or executor, for an action type created for a provider, where the action is to be used by customers of the provider. The action engine is associated with the model used to create and update the action, such as the Lambda integration model.',
  })

export type ActionTypeExecutor = z.infer<typeof ActionTypeExecutorSchema>

export const ActionTypeOwnerSchema = z.string().regex(/AWS|ThirdParty/)

export type ActionTypeOwner = z.infer<typeof ActionTypeOwnerSchema>

export const ActionTypeIdentifierSchema = z
  .object({
    category: z.intersection(
      ActionCategorySchema,
      z
        .any()
        .meta({
          description:
            '<p>Defines what kind of action can be taken in the stage, one of the following:</p> <ul> <li> <p> <code>Source</code> </p> </li> <li> <p> <code>Build</code> </p> </li> <li> <p> <code>Test</code> </p> </li> <li> <p> <code>Deploy</code> </p> </li> <li> <p> <code>Approval</code> </p> </li> <li> <p> <code>Invoke</code> </p> </li> </ul>',
        }),
    ),
    owner: z.intersection(
      ActionTypeOwnerSchema,
      z
        .any()
        .meta({
          description:
            'The creator of the action type being called: <code>AWS</code> or <code>ThirdParty</code>.',
        }),
    ),
    provider: z.intersection(
      ActionProviderSchema,
      z
        .any()
        .meta({
          description:
            'The provider of the action type being called. The provider name is supplied when the action type is created.',
        }),
    ),
    version: z.intersection(
      VersionSchema,
      z.any().meta({ description: 'A string that describes the action type version.' }),
    ),
  })
  .meta({ description: 'Specifies the category, owner, provider, and version of the action type.' })

export type ActionTypeIdentifier = z.infer<typeof ActionTypeIdentifierSchema>

export const MinimumActionTypeArtifactCountSchema = z.int().min(0).max(10)

export type MinimumActionTypeArtifactCount = z.infer<typeof MinimumActionTypeArtifactCountSchema>

export const MaximumActionTypeArtifactCountSchema = z.int().min(0).max(10)

export type MaximumActionTypeArtifactCount = z.infer<typeof MaximumActionTypeArtifactCountSchema>

export const ActionTypeArtifactDetailsSchema = z
  .object({
    minimumCount: z.intersection(
      MinimumActionTypeArtifactCountSchema,
      z
        .any()
        .meta({
          description:
            'The minimum number of artifacts that can be used with the action type. For example, you should specify a minimum and maximum of zero input artifacts for an action type with a category of <code>source</code>.',
        }),
    ),
    maximumCount: z.intersection(
      MaximumActionTypeArtifactCountSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of artifacts that can be used with the actiontype. For example, you should specify a minimum and maximum of zero input artifacts for an action type with a category of <code>source</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Information about parameters for artifacts associated with the action type, such as the minimum and maximum artifacts allowed.',
  })

export type ActionTypeArtifactDetails = z.infer<typeof ActionTypeArtifactDetailsSchema>

export const AllowedAccountSchema = z.string().regex(/[0-9]{12}|\*/)

export type AllowedAccount = z.infer<typeof AllowedAccountSchema>

export const AllowedAccountsSchema = z.array(AllowedAccountSchema).min(1).max(1000)

export type AllowedAccounts = z.infer<typeof AllowedAccountsSchema>

export const ActionTypePermissionsSchema = z
  .object({
    allowedAccounts: z.intersection(
      AllowedAccountsSchema,
      z
        .any()
        .meta({
          description:
            'A list of Amazon Web Services account IDs with access to use the action type in their pipelines.',
        }),
    ),
  })
  .meta({ description: 'Details identifying the users with permissions to use the action type.' })

export type ActionTypePermissions = z.infer<typeof ActionTypePermissionsSchema>

export const ActionTypeUrlsSchema = z
  .object({
    configurationUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'The URL returned to the CodePipeline console that contains a link to the page where customers can configure the external action.',
          }),
      )
      .exactOptional(),
    entityUrlTemplate: z
      .intersection(
        UrlTemplateSchema,
        z
          .any()
          .meta({
            description:
              'The URL returned to the CodePipeline console that provides a deep link to the resources of the external system, such as a status page. This link is provided as part of the action display in the pipeline.',
          }),
      )
      .exactOptional(),
    executionUrlTemplate: z
      .intersection(
        UrlTemplateSchema,
        z
          .any()
          .meta({
            description:
              'The link to an execution page for the action type in progress. For example, for a CodeDeploy action, this link is shown on the pipeline view page in the CodePipeline console, and it links to a CodeDeploy status page.',
          }),
      )
      .exactOptional(),
    revisionUrlTemplate: z
      .intersection(
        UrlTemplateSchema,
        z
          .any()
          .meta({
            description:
              'The URL returned to the CodePipeline console that contains a link to the page where customers can update or change the configuration of the external action.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns information about URLs for web pages that display to customers as links on the pipeline view, such as an external configuration page for the action type.',
  })

export type ActionTypeUrls = z.infer<typeof ActionTypeUrlsSchema>

export const ActionTypeDeclarationSchema = z
  .object({
    description: z
      .intersection(
        ActionTypeDescriptionSchema,
        z.any().meta({ description: 'The description for the action type to be updated.' }),
      )
      .exactOptional(),
    executor: z.intersection(
      ActionTypeExecutorSchema,
      z
        .any()
        .meta({
          description:
            'Information about the executor for an action type that was created with any supported integration model.',
        }),
    ),
    id: z.intersection(
      ActionTypeIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The action category, owner, provider, and version of the action type to be updated.',
        }),
    ),
    inputArtifactDetails: z.intersection(
      ActionTypeArtifactDetailsSchema,
      z
        .any()
        .meta({
          description:
            'Details for the artifacts, such as application files, to be worked on by the action. For example, the minimum and maximum number of input artifacts allowed.',
        }),
    ),
    outputArtifactDetails: z.intersection(
      ActionTypeArtifactDetailsSchema,
      z
        .any()
        .meta({
          description:
            'Details for the output artifacts, such as a built application, that are the result of the action. For example, the minimum and maximum number of output artifacts allowed.',
        }),
    ),
    permissions: z
      .intersection(
        ActionTypePermissionsSchema,
        z
          .any()
          .meta({
            description:
              'Details identifying the accounts with permissions to use the action type.',
          }),
      )
      .exactOptional(),
    properties: z
      .any()
      .meta({ description: 'The properties of the action type to be updated.' })
      .exactOptional(),
    urls: z
      .intersection(
        ActionTypeUrlsSchema,
        z.any().meta({ description: 'The links associated with the action type to be updated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The parameters for the action type definition that are provided when the action type is created or updated.',
  })

export type ActionTypeDeclaration = z.infer<typeof ActionTypeDeclarationSchema>

export const GetActionTypeOutputSchema = z.object({
  actionType: z
    .intersection(
      ActionTypeDeclarationSchema,
      z
        .any()
        .meta({
          description:
            'The action type information for the requested action type, such as the action type ID.',
        }),
    )
    .exactOptional(),
})

export type GetActionTypeOutput = z.infer<typeof GetActionTypeOutputSchema>

export const GetActionTypeInputSchema = z.object({
  category: z.intersection(
    ActionCategorySchema,
    z
      .any()
      .meta({
        description:
          '<p>Defines what kind of action can be taken in the stage. The following are the valid values:</p> <ul> <li> <p> <code>Source</code> </p> </li> <li> <p> <code>Build</code> </p> </li> <li> <p> <code>Test</code> </p> </li> <li> <p> <code>Deploy</code> </p> </li> <li> <p> <code>Approval</code> </p> </li> <li> <p> <code>Invoke</code> </p> </li> </ul>',
      }),
  ),
  owner: z.intersection(
    ActionTypeOwnerSchema,
    z
      .any()
      .meta({
        description:
          'The creator of an action type that was created with any supported integration model. There are two valid values: <code>AWS</code> and <code>ThirdParty</code>.',
      }),
  ),
  provider: z.intersection(
    ActionProviderSchema,
    z
      .any()
      .meta({
        description:
          'The provider of the action type being called. The provider name is specified when the action type is created.',
      }),
  ),
  version: z.intersection(
    VersionSchema,
    z.any().meta({ description: 'A string that describes the action type version.' }),
  ),
})

export type GetActionTypeInput = z.infer<typeof GetActionTypeInputSchema>

export const ActionTypeNotFoundExceptionSchema = z.any()

export type ActionTypeNotFoundException = z.infer<typeof ActionTypeNotFoundExceptionSchema>

export const ActionConfigurationSchema = z
  .object({
    configuration: z
      .intersection(
        ActionConfigurationMapSchema,
        z.any().meta({ description: 'The configuration data for the action.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents information about an action configuration.' })

export type ActionConfiguration = z.infer<typeof ActionConfigurationSchema>

export const StageContextSchema = z
  .object({
    name: z
      .intersection(StageNameSchema, z.any().meta({ description: 'The name of the stage.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents information about a stage to a job worker.' })

export type StageContext = z.infer<typeof StageContextSchema>

export const ActionExecutionIdSchema = z.string()

export type ActionExecutionId = z.infer<typeof ActionExecutionIdSchema>

export const ActionContextSchema = z
  .object({
    name: z
      .intersection(
        ActionNameSchema,
        z.any().meta({ description: 'The name of the action in the context of a job.' }),
      )
      .exactOptional(),
    actionExecutionId: z
      .intersection(
        ActionExecutionIdSchema,
        z
          .any()
          .meta({
            description:
              "The system-generated unique ID that corresponds to an action's execution.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the context of an action in the stage of a pipeline to a job worker.',
  })

export type ActionContext = z.infer<typeof ActionContextSchema>

export const PipelineArnSchema = z.string().regex(/arn:aws(-[\w]+)*:codepipeline:.+:[0-9]{12}:.+/)

export type PipelineArn = z.infer<typeof PipelineArnSchema>

export const PipelineExecutionIdSchema = z
  .string()
  .regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)

export type PipelineExecutionId = z.infer<typeof PipelineExecutionIdSchema>

export const PipelineContextSchema = z
  .object({
    pipelineName: z
      .intersection(
        PipelineNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the pipeline. This is a user-specified value. Pipeline names must be unique across all pipeline names under an Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    stage: z
      .intersection(StageContextSchema, z.any().meta({ description: 'The stage of the pipeline.' }))
      .exactOptional(),
    action: z
      .intersection(
        ActionContextSchema,
        z
          .any()
          .meta({
            description: 'The context of an action to a job worker in the stage of a pipeline.',
          }),
      )
      .exactOptional(),
    pipelineArn: z
      .intersection(
        PipelineArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the pipeline.' }),
      )
      .exactOptional(),
    pipelineExecutionId: z
      .intersection(
        PipelineExecutionIdSchema,
        z.any().meta({ description: 'The execution ID of the pipeline.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents information about a pipeline to a job worker.</p> <note> <p>PipelineContext contains <code>pipelineArn</code> and <code>pipelineExecutionId</code> for custom action jobs. The <code>pipelineArn</code> and <code>pipelineExecutionId</code> fields are not populated for ThirdParty action jobs.</p> </note>',
  })

export type PipelineContext = z.infer<typeof PipelineContextSchema>

export const RevisionSchema = z.string().min(1).max(1500)

export type Revision = z.infer<typeof RevisionSchema>

export const ArtifactLocationTypeSchema = z.literal('S3')

export type ArtifactLocationType = z.infer<typeof ArtifactLocationTypeSchema>

export const S3BucketNameSchema = z.string()

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = z.string()

export type S3ObjectKey = z.infer<typeof S3ObjectKeySchema>

export const S3ArtifactLocationSchema = z
  .object({
    bucketName: z.intersection(
      S3BucketNameSchema,
      z.any().meta({ description: 'The name of the S3 bucket.' }),
    ),
    objectKey: z.intersection(
      S3ObjectKeySchema,
      z
        .any()
        .meta({
          description:
            'The key of the object in the S3 bucket, which uniquely identifies the object in the bucket.',
        }),
    ),
  })
  .meta({ description: 'The location of the S3 bucket that contains a revision.' })

export type S3ArtifactLocation = z.infer<typeof S3ArtifactLocationSchema>

export const ArtifactLocationSchema = z
  .object({
    type: z
      .intersection(
        ArtifactLocationTypeSchema,
        z.any().meta({ description: 'The type of artifact in the location.' }),
      )
      .exactOptional(),
    s3Location: z
      .intersection(
        S3ArtifactLocationSchema,
        z.any().meta({ description: 'The S3 bucket that contains the artifact.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents information about the location of an artifact.' })

export type ArtifactLocation = z.infer<typeof ArtifactLocationSchema>

export const ArtifactSchema = z
  .object({
    name: z
      .intersection(ArtifactNameSchema, z.any().meta({ description: "The artifact's name." }))
      .exactOptional(),
    revision: z
      .intersection(
        RevisionSchema,
        z
          .any()
          .meta({
            description:
              "The artifact's revision ID. Depending on the type of object, this could be a commit ID (GitHub) or a revision ID (Amazon S3).",
          }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ArtifactLocationSchema,
        z.any().meta({ description: 'The location of an artifact.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Artifacts are the files that are worked on by actions in the pipeline. See the action configuration for each action for details about artifact parameters. For example, the S3 source action artifact is a file name (or file path), and the files are generally provided as a ZIP file. Example artifact name: SampleApp_Windows.zip',
  })

export type Artifact = z.infer<typeof ArtifactSchema>

export const ArtifactListSchema = z.array(ArtifactSchema)

export type ArtifactList = z.infer<typeof ArtifactListSchema>

export const AccessKeyIdSchema = z.string()

export type AccessKeyId = z.infer<typeof AccessKeyIdSchema>

export const SecretAccessKeySchema = z.string()

export type SecretAccessKey = z.infer<typeof SecretAccessKeySchema>

export const SessionTokenSchema = z.string()

export type SessionToken = z.infer<typeof SessionTokenSchema>

export const AWSSessionCredentialsSchema = z
  .object({
    accessKeyId: z.intersection(
      AccessKeyIdSchema,
      z.any().meta({ description: 'The access key for the session.' }),
    ),
    secretAccessKey: z.intersection(
      SecretAccessKeySchema,
      z.any().meta({ description: 'The secret access key for the session.' }),
    ),
    sessionToken: z.intersection(
      SessionTokenSchema,
      z.any().meta({ description: 'The token for the session.' }),
    ),
  })
  .meta({
    description:
      'Represents an Amazon Web Services session credentials object. These credentials are temporary credentials that are issued by Amazon Web Services Secure Token Service (STS). They can be used to access input and output artifacts in the S3 bucket used to store artifact for the pipeline in CodePipeline.',
  })

export type AWSSessionCredentials = z.infer<typeof AWSSessionCredentialsSchema>

export const ContinuationTokenSchema = z.string().min(1).max(2048)

export type ContinuationToken = z.infer<typeof ContinuationTokenSchema>

export const JobDataSchema = z
  .object({
    actionTypeId: z
      .intersection(
        ActionTypeIdSchema,
        z.any().meta({ description: 'Represents information about an action type.' }),
      )
      .exactOptional(),
    actionConfiguration: z
      .intersection(
        ActionConfigurationSchema,
        z.any().meta({ description: 'Represents information about an action configuration.' }),
      )
      .exactOptional(),
    pipelineContext: z
      .intersection(
        PipelineContextSchema,
        z
          .any()
          .meta({
            description:
              '<p>Represents information about a pipeline to a job worker.</p> <note> <p>Includes <code>pipelineArn</code> and <code>pipelineExecutionId</code> for custom jobs.</p> </note>',
          }),
      )
      .exactOptional(),
    inputArtifacts: z
      .intersection(
        ArtifactListSchema,
        z.any().meta({ description: 'The artifact supplied to the job.' }),
      )
      .exactOptional(),
    outputArtifacts: z
      .intersection(ArtifactListSchema, z.any().meta({ description: 'The output of the job.' }))
      .exactOptional(),
    artifactCredentials: z
      .intersection(
        AWSSessionCredentialsSchema,
        z
          .any()
          .meta({
            description:
              'Represents an Amazon Web Services session credentials object. These credentials are temporary credentials that are issued by Amazon Web Services Secure Token Service (STS). They can be used to access input and output artifacts in the S3 bucket used to store artifacts for the pipeline in CodePipeline.',
          }),
      )
      .exactOptional(),
    continuationToken: z
      .intersection(
        ContinuationTokenSchema,
        z
          .any()
          .meta({
            description:
              'A system-generated token, such as a deployment ID, required by a job to continue the job asynchronously.',
          }),
      )
      .exactOptional(),
    encryptionKey: z
      .intersection(
        EncryptionKeySchema,
        z
          .any()
          .meta({
            description:
              'Represents information about the key used to encrypt data in the artifact store, such as an KMS key. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents other information about a job required for a job worker to complete the job.',
  })

export type JobData = z.infer<typeof JobDataSchema>

export const JobDetailsSchema = z
  .object({
    id: z
      .intersection(
        JobIdSchema,
        z.any().meta({ description: 'The unique system-generated ID of the job.' }),
      )
      .exactOptional(),
    data: z
      .intersection(
        JobDataSchema,
        z
          .any()
          .meta({
            description:
              'Represents other information about a job required for a job worker to complete the job. ',
          }),
      )
      .exactOptional(),
    accountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services account ID associated with the job.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents information about the details of a job.' })

export type JobDetails = z.infer<typeof JobDetailsSchema>

export const GetJobDetailsOutputSchema = z
  .object({
    jobDetails: z
      .intersection(
        JobDetailsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The details of the job.</p> <note> <p>If AWSSessionCredentials is used, a long-running job can call <code>GetJobDetails</code> again to obtain new credentials.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>GetJobDetails</code> action.' })

export type GetJobDetailsOutput = z.infer<typeof GetJobDetailsOutputSchema>

export const GetJobDetailsInputSchema = z
  .object({
    jobId: z.intersection(
      JobIdSchema,
      z.any().meta({ description: 'The unique system-generated ID for the job.' }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>GetJobDetails</code> action.' })

export type GetJobDetailsInput = z.infer<typeof GetJobDetailsInputSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const PipelineMetadataSchema = z
  .object({
    pipelineArn: z
      .intersection(
        PipelineArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the pipeline.' }),
      )
      .exactOptional(),
    created: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date and time the pipeline was created, in timestamp format.',
          }),
      )
      .exactOptional(),
    updated: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date and time the pipeline was last updated, in timestamp format.',
          }),
      )
      .exactOptional(),
    pollingDisabledAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that polling for source changes (periodic checks) was stopped for the pipeline, in timestamp format. You can migrate (update) a polling pipeline to use event-based change detection. For example, for a pipeline with a CodeCommit source, we recommend you migrate (update) your pipeline to use CloudWatch Events. To learn more, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/update-change-detection.html">Migrate polling pipelines to use event-based change detection</a> in the CodePipeline User Guide.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a pipeline.' })

export type PipelineMetadata = z.infer<typeof PipelineMetadataSchema>

export const GetPipelineOutputSchema = z
  .object({
    pipeline: z
      .intersection(
        PipelineDeclarationSchema,
        z
          .any()
          .meta({
            description:
              'Represents the structure of actions and stages to be performed in the pipeline. ',
          }),
      )
      .exactOptional(),
    metadata: z
      .intersection(
        PipelineMetadataSchema,
        z
          .any()
          .meta({
            description:
              'Represents the pipeline metadata information returned as part of the output of a <code>GetPipeline</code> action.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>GetPipeline</code> action.' })

export type GetPipelineOutput = z.infer<typeof GetPipelineOutputSchema>

export const GetPipelineInputSchema = z
  .object({
    name: z.intersection(
      PipelineNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the pipeline for which you want to get information. Pipeline names must be unique in an Amazon Web Services account.',
        }),
    ),
    version: z
      .intersection(
        PipelineVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version number of the pipeline. If you do not specify a version, defaults to the current version.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>GetPipeline</code> action.' })

export type GetPipelineInput = z.infer<typeof GetPipelineInputSchema>

export const PipelineVersionNotFoundExceptionSchema = z.any()

export type PipelineVersionNotFoundException = z.infer<
  typeof PipelineVersionNotFoundExceptionSchema
>

export const PipelineExecutionStatusSchema = z.enum([
  'Cancelled',
  'InProgress',
  'Stopped',
  'Stopping',
  'Succeeded',
  'Superseded',
  'Failed',
])

export type PipelineExecutionStatus = z.infer<typeof PipelineExecutionStatusSchema>

export const PipelineExecutionStatusSummarySchema = z.string()

export type PipelineExecutionStatusSummary = z.infer<typeof PipelineExecutionStatusSummarySchema>

export const RevisionChangeIdentifierSchema = z.string().min(1).max(100)

export type RevisionChangeIdentifier = z.infer<typeof RevisionChangeIdentifierSchema>

export const RevisionSummarySchema = z.string().min(1).max(2048)

export type RevisionSummary = z.infer<typeof RevisionSummarySchema>

export const ArtifactRevisionSchema = z
  .object({
    name: z
      .intersection(
        ArtifactNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of an artifact. This name might be system-generated, such as "MyApp", or defined by the user when an action is created.',
          }),
      )
      .exactOptional(),
    revisionId: z
      .intersection(
        RevisionSchema,
        z.any().meta({ description: 'The revision ID of the artifact.' }),
      )
      .exactOptional(),
    revisionChangeIdentifier: z
      .intersection(
        RevisionChangeIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'An additional identifier for a revision, such as a commit date or, for artifacts stored in Amazon S3 buckets, the ETag value.',
          }),
      )
      .exactOptional(),
    revisionSummary: z
      .intersection(
        RevisionSummarySchema,
        z
          .any()
          .meta({
            description:
              'Summary information about the most recent revision of the artifact. For GitHub and CodeCommit repositories, the commit message. For Amazon S3 buckets or actions, the user-provided content of a <code>codepipeline-artifact-revision-summary</code> key specified in the object metadata.',
          }),
      )
      .exactOptional(),
    created: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the most recent revision of the artifact was created, in timestamp format.',
          }),
      )
      .exactOptional(),
    revisionUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'The commit ID for the artifact revision. For artifacts stored in GitHub or CodeCommit repositories, the commit ID is linked to a commit details page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents revision details of an artifact. ' })

export type ArtifactRevision = z.infer<typeof ArtifactRevisionSchema>

export const ArtifactRevisionListSchema = z.array(ArtifactRevisionSchema)

export type ArtifactRevisionList = z.infer<typeof ArtifactRevisionListSchema>

export const PipelineExecutionSchema = z
  .object({
    pipelineName: z
      .intersection(
        PipelineNameSchema,
        z
          .any()
          .meta({ description: 'The name of the pipeline with the specified pipeline execution.' }),
      )
      .exactOptional(),
    pipelineVersion: z
      .intersection(
        PipelineVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version number of the pipeline with the specified pipeline execution.',
          }),
      )
      .exactOptional(),
    pipelineExecutionId: z
      .intersection(
        PipelineExecutionIdSchema,
        z.any().meta({ description: 'The ID of the pipeline execution.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        PipelineExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the pipeline execution.</p> <ul> <li> <p>Cancelled: The pipeline’s definition was updated before the pipeline execution could be completed.</p> </li> <li> <p>InProgress: The pipeline execution is currently running.</p> </li> <li> <p>Stopped: The pipeline execution was manually stopped. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-executions-stopped">Stopped Executions</a>.</p> </li> <li> <p>Stopping: The pipeline execution received a request to be manually stopped. Depending on the selected stop mode, the execution is either completing or abandoning in-progress actions. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-executions-stopped">Stopped Executions</a>.</p> </li> <li> <p>Succeeded: The pipeline execution was completed successfully. </p> </li> <li> <p>Superseded: While this pipeline execution was waiting for the next stage to be completed, a newer pipeline execution advanced and continued through the pipeline instead. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-superseded">Superseded Executions</a>.</p> </li> <li> <p>Failed: The pipeline execution was not completed successfully.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    statusSummary: z
      .intersection(
        PipelineExecutionStatusSummarySchema,
        z
          .any()
          .meta({
            description: 'A summary that contains a description of the pipeline execution status.',
          }),
      )
      .exactOptional(),
    artifactRevisions: z
      .intersection(
        ArtifactRevisionListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>ArtifactRevision</code> objects included in a pipeline execution.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents information about an execution of a pipeline.' })

export type PipelineExecution = z.infer<typeof PipelineExecutionSchema>

export const GetPipelineExecutionOutputSchema = z
  .object({
    pipelineExecution: z
      .intersection(
        PipelineExecutionSchema,
        z.any().meta({ description: 'Represents information about the execution of a pipeline.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>GetPipelineExecution</code> action.' })

export type GetPipelineExecutionOutput = z.infer<typeof GetPipelineExecutionOutputSchema>

export const GetPipelineExecutionInputSchema = z
  .object({
    pipelineName: z.intersection(
      PipelineNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the pipeline about which you want to get execution details.',
        }),
    ),
    pipelineExecutionId: z.intersection(
      PipelineExecutionIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the pipeline execution about which you want to get execution details.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>GetPipelineExecution</code> action.' })

export type GetPipelineExecutionInput = z.infer<typeof GetPipelineExecutionInputSchema>

export const PipelineExecutionNotFoundExceptionSchema = z.any()

export type PipelineExecutionNotFoundException = z.infer<
  typeof PipelineExecutionNotFoundExceptionSchema
>

export const StageExecutionStatusSchema = z.enum([
  'Cancelled',
  'InProgress',
  'Failed',
  'Stopped',
  'Stopping',
  'Succeeded',
])

export type StageExecutionStatus = z.infer<typeof StageExecutionStatusSchema>

export const StageExecutionSchema = z
  .object({
    pipelineExecutionId: z.intersection(
      PipelineExecutionIdSchema,
      z.any().meta({ description: 'The ID of the pipeline execution associated with the stage.' }),
    ),
    status: z.intersection(
      StageExecutionStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the stage, or for a completed stage, the last status of the stage.</p> <note> <p>A status of cancelled means that the pipeline’s definition was updated before the stage execution could be completed.</p> </note>',
        }),
    ),
  })
  .meta({ description: 'Represents information about the run of a stage.' })

export type StageExecution = z.infer<typeof StageExecutionSchema>

export const EnabledSchema = z.boolean()

export type Enabled = z.infer<typeof EnabledSchema>

export const LastChangedBySchema = z.string()

export type LastChangedBy = z.infer<typeof LastChangedBySchema>

export const LastChangedAtSchema = z.iso.datetime({ offset: true })

export type LastChangedAt = z.infer<typeof LastChangedAtSchema>

export const TransitionStateSchema = z
  .object({
    enabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description:
              'Whether the transition between stages is enabled (true) or disabled (false).',
          }),
      )
      .exactOptional(),
    lastChangedBy: z
      .intersection(
        LastChangedBySchema,
        z.any().meta({ description: 'The ID of the user who last changed the transition state.' }),
      )
      .exactOptional(),
    lastChangedAt: z
      .intersection(
        LastChangedAtSchema,
        z.any().meta({ description: 'The timestamp when the transition state was last changed.' }),
      )
      .exactOptional(),
    disabledReason: z
      .intersection(
        DisabledReasonSchema,
        z
          .any()
          .meta({
            description:
              'The user-specified reason why the transition between two stages of a pipeline was disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents information about the state of transitions between one stage and another stage.',
  })

export type TransitionState = z.infer<typeof TransitionStateSchema>

export const ActionRevisionSchema = z
  .object({
    revisionId: z.intersection(
      RevisionSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated unique ID that identifies the revision number of the action.',
        }),
    ),
    revisionChangeId: z.intersection(
      RevisionChangeIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of the change that set the state to this revision (for example, a deployment ID or timestamp).',
        }),
    ),
    created: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time when the most recent version of the action was created, in timestamp format.',
        }),
    ),
  })
  .meta({ description: 'Represents information about the version (or revision) of an action.' })

export type ActionRevision = z.infer<typeof ActionRevisionSchema>

export const ActionExecutionStatusSchema = z.enum([
  'InProgress',
  'Abandoned',
  'Succeeded',
  'Failed',
])

export type ActionExecutionStatus = z.infer<typeof ActionExecutionStatusSchema>

export const ExecutionSummarySchema = z.string().min(1).max(2048)

export type ExecutionSummary = z.infer<typeof ExecutionSummarySchema>

export const ActionExecutionTokenSchema = z.string()

export type ActionExecutionToken = z.infer<typeof ActionExecutionTokenSchema>

export const LastUpdatedBySchema = z.string()

export type LastUpdatedBy = z.infer<typeof LastUpdatedBySchema>

export const ExecutionIdSchema = z.string().min(1).max(1500)

export type ExecutionId = z.infer<typeof ExecutionIdSchema>

export const PercentageSchema = z.int().min(0).max(100)

export type Percentage = z.infer<typeof PercentageSchema>

export const CodeSchema = z.string()

export type Code = z.infer<typeof CodeSchema>

export const MessageSchema = z.string().min(1).max(5000)

export type Message = z.infer<typeof MessageSchema>

export const ErrorDetailsSchema = z
  .object({
    code: z
      .intersection(
        CodeSchema,
        z.any().meta({ description: 'The system ID or number code of the error.' }),
      )
      .exactOptional(),
    message: z
      .intersection(MessageSchema, z.any().meta({ description: 'The text of the error message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents information about an error in CodePipeline.' })

export type ErrorDetails = z.infer<typeof ErrorDetailsSchema>

export const ActionExecutionSchema = z
  .object({
    actionExecutionId: z
      .intersection(
        ActionExecutionIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>ID of the workflow action execution in the current stage. Use the <a>GetPipelineState</a> action to retrieve the current action execution details of the current stage.</p> <note> <p>For older executions, this field might be empty. The action execution ID is available for executions run on or after March 2020.</p> </note>',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ActionExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the action, or for a completed action, the last status of the action.',
          }),
      )
      .exactOptional(),
    summary: z
      .intersection(
        ExecutionSummarySchema,
        z.any().meta({ description: 'A summary of the run of the action.' }),
      )
      .exactOptional(),
    lastStatusChange: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last status change of the action.' }),
      )
      .exactOptional(),
    token: z
      .intersection(
        ActionExecutionTokenSchema,
        z
          .any()
          .meta({
            description:
              'The system-generated token used to identify a unique approval request. The token for each open approval request can be obtained using the <code>GetPipelineState</code> command. It is used to validate that the approval request corresponding to this token is still valid.',
          }),
      )
      .exactOptional(),
    lastUpdatedBy: z
      .intersection(
        LastUpdatedBySchema,
        z.any().meta({ description: 'The ARN of the user who last changed the pipeline.' }),
      )
      .exactOptional(),
    externalExecutionId: z
      .intersection(
        ExecutionIdSchema,
        z.any().meta({ description: 'The external ID of the run of the action.' }),
      )
      .exactOptional(),
    externalExecutionUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'The URL of a resource external to Amazon Web Services that is used when running the action (for example, an external repository URL).',
          }),
      )
      .exactOptional(),
    percentComplete: z
      .intersection(
        PercentageSchema,
        z.any().meta({ description: 'A percentage of completeness of the action as it runs.' }),
      )
      .exactOptional(),
    errorDetails: z
      .intersection(
        ErrorDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The details of an error returned by a URL external to Amazon Web Services.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents information about the run of an action.' })

export type ActionExecution = z.infer<typeof ActionExecutionSchema>

export const ActionStateSchema = z
  .object({
    actionName: z
      .intersection(ActionNameSchema, z.any().meta({ description: 'The name of the action.' }))
      .exactOptional(),
    currentRevision: z
      .intersection(
        ActionRevisionSchema,
        z
          .any()
          .meta({
            description: 'Represents information about the version (or revision) of an action.',
          }),
      )
      .exactOptional(),
    latestExecution: z
      .intersection(
        ActionExecutionSchema,
        z.any().meta({ description: 'Represents information about the run of an action.' }),
      )
      .exactOptional(),
    entityUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'A URL link for more information about the state of the action, such as a deployment group details page.',
          }),
      )
      .exactOptional(),
    revisionUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'A URL link for more information about the revision, such as a commit details page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents information about the state of an action.' })

export type ActionState = z.infer<typeof ActionStateSchema>

export const ActionStateListSchema = z.array(ActionStateSchema)

export type ActionStateList = z.infer<typeof ActionStateListSchema>

export const StageStateSchema = z
  .object({
    stageName: z
      .intersection(StageNameSchema, z.any().meta({ description: 'The name of the stage.' }))
      .exactOptional(),
    inboundExecution: StageExecutionSchema.exactOptional(),
    inboundTransitionState: z
      .intersection(
        TransitionStateSchema,
        z
          .any()
          .meta({
            description:
              'The state of the inbound transition, which is either enabled or disabled.',
          }),
      )
      .exactOptional(),
    actionStates: z
      .intersection(ActionStateListSchema, z.any().meta({ description: 'The state of the stage.' }))
      .exactOptional(),
    latestExecution: z
      .intersection(
        StageExecutionSchema,
        z
          .any()
          .meta({
            description:
              'Information about the latest execution in the stage, including its ID and status.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents information about the state of the stage.' })

export type StageState = z.infer<typeof StageStateSchema>

export const StageStateListSchema = z.array(StageStateSchema)

export type StageStateList = z.infer<typeof StageStateListSchema>

export const GetPipelineStateOutputSchema = z
  .object({
    pipelineName: z
      .intersection(
        PipelineNameSchema,
        z
          .any()
          .meta({ description: 'The name of the pipeline for which you want to get the state.' }),
      )
      .exactOptional(),
    pipelineVersion: z
      .intersection(
        PipelineVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version number of the pipeline.</p> <note> <p>A newly created pipeline is always assigned a version number of <code>1</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    stageStates: z
      .intersection(
        StageStateListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the pipeline stage output information, including stage name, state, most recent run details, whether the stage is disabled, and other data.',
          }),
      )
      .exactOptional(),
    created: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date and time the pipeline was created, in timestamp format.',
          }),
      )
      .exactOptional(),
    updated: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date and time the pipeline was last updated, in timestamp format.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>GetPipelineState</code> action.' })

export type GetPipelineStateOutput = z.infer<typeof GetPipelineStateOutputSchema>

export const GetPipelineStateInputSchema = z
  .object({
    name: z.intersection(
      PipelineNameSchema,
      z
        .any()
        .meta({ description: 'The name of the pipeline about which you want to get information.' }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>GetPipelineState</code> action.' })

export type GetPipelineStateInput = z.infer<typeof GetPipelineStateInputSchema>

export const ThirdPartyJobDataSchema = z
  .object({
    actionTypeId: z
      .intersection(
        ActionTypeIdSchema,
        z.any().meta({ description: 'Represents information about an action type.' }),
      )
      .exactOptional(),
    actionConfiguration: z
      .intersection(
        ActionConfigurationSchema,
        z.any().meta({ description: 'Represents information about an action configuration.' }),
      )
      .exactOptional(),
    pipelineContext: z
      .intersection(
        PipelineContextSchema,
        z
          .any()
          .meta({
            description:
              '<p>Represents information about a pipeline to a job worker.</p> <note> <p>Does not include <code>pipelineArn</code> and <code>pipelineExecutionId</code> for ThirdParty jobs.</p> </note>',
          }),
      )
      .exactOptional(),
    inputArtifacts: z
      .intersection(
        ArtifactListSchema,
        z
          .any()
          .meta({
            description:
              'The name of the artifact that is worked on by the action, if any. This name might be system-generated, such as "MyApp", or it might be defined by the user when the action is created. The input artifact name must match the name of an output artifact generated by an action in an earlier action or stage of the pipeline.',
          }),
      )
      .exactOptional(),
    outputArtifacts: z
      .intersection(
        ArtifactListSchema,
        z
          .any()
          .meta({
            description:
              'The name of the artifact that is the result of the action, if any. This name might be system-generated, such as "MyBuiltApp", or it might be defined by the user when the action is created.',
          }),
      )
      .exactOptional(),
    artifactCredentials: z
      .intersection(
        AWSSessionCredentialsSchema,
        z
          .any()
          .meta({
            description:
              'Represents an Amazon Web Services session credentials object. These credentials are temporary credentials that are issued by Amazon Web Services Secure Token Service (STS). They can be used to access input and output artifacts in the S3 bucket used to store artifact for the pipeline in CodePipeline. ',
          }),
      )
      .exactOptional(),
    continuationToken: z
      .intersection(
        ContinuationTokenSchema,
        z
          .any()
          .meta({
            description:
              'A system-generated token, such as a CodeDeploy deployment ID, that a job requires to continue the job asynchronously.',
          }),
      )
      .exactOptional(),
    encryptionKey: z
      .intersection(
        EncryptionKeySchema,
        z
          .any()
          .meta({
            description:
              'The encryption key used to encrypt and decrypt data in the artifact store for the pipeline, such as an Amazon Web Services Key Management Service (Amazon Web Services KMS) key. This is optional and might not be present.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents information about the job data for a partner action.' })

export type ThirdPartyJobData = z.infer<typeof ThirdPartyJobDataSchema>

export const ThirdPartyJobDetailsSchema = z
  .object({
    id: z
      .intersection(
        ThirdPartyJobIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier used to identify the job details in CodePipeline.',
          }),
      )
      .exactOptional(),
    data: z
      .intersection(
        ThirdPartyJobDataSchema,
        z.any().meta({ description: 'The data to be returned by the third party job worker.' }),
      )
      .exactOptional(),
    nonce: z
      .intersection(
        NonceSchema,
        z
          .any()
          .meta({
            description:
              'A system-generated random number that CodePipeline uses to ensure that the job is being worked on by only one job worker. Use this number in an <a>AcknowledgeThirdPartyJob</a> request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details of a job sent in response to a <code>GetThirdPartyJobDetails</code> request.',
  })

export type ThirdPartyJobDetails = z.infer<typeof ThirdPartyJobDetailsSchema>

export const GetThirdPartyJobDetailsOutputSchema = z
  .object({
    jobDetails: z
      .intersection(
        ThirdPartyJobDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The details of the job, including any protected values defined for the job.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>GetThirdPartyJobDetails</code> action.' })

export type GetThirdPartyJobDetailsOutput = z.infer<typeof GetThirdPartyJobDetailsOutputSchema>

export const GetThirdPartyJobDetailsInputSchema = z
  .object({
    jobId: z.intersection(
      ThirdPartyJobIdSchema,
      z.any().meta({ description: 'The unique system-generated ID used for identifying the job.' }),
    ),
    clientToken: z.intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'The clientToken portion of the clientId and clientToken pair used to verify that the calling entity is allowed access to the job and its details.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>GetThirdPartyJobDetails</code> action.' })

export type GetThirdPartyJobDetailsInput = z.infer<typeof GetThirdPartyJobDetailsInputSchema>

export const InvalidJobExceptionSchema = z.any()

export type InvalidJobException = z.infer<typeof InvalidJobExceptionSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const ResolvedActionConfigurationMapSchema = z.record(z.string(), StringSchema)

export type ResolvedActionConfigurationMap = z.infer<typeof ResolvedActionConfigurationMapSchema>

export const S3BucketSchema = z.string().min(3).max(63)

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3KeySchema = z.string().min(1).max(100)

export type S3Key = z.infer<typeof S3KeySchema>

export const S3LocationSchema = z
  .object({
    bucket: z
      .intersection(
        S3BucketSchema,
        z.any().meta({ description: "The Amazon S3 artifact bucket for an action's artifacts." }),
      )
      .exactOptional(),
    key: z
      .intersection(S3KeySchema, z.any().meta({ description: 'The artifact name.' }))
      .exactOptional(),
  })
  .meta({ description: "The Amazon S3 artifact location for an action's artifacts." })

export type S3Location = z.infer<typeof S3LocationSchema>

export const ArtifactDetailSchema = z
  .object({
    name: z
      .intersection(
        ArtifactNameSchema,
        z.any().meta({ description: 'The artifact object name for the action execution.' }),
      )
      .exactOptional(),
    s3location: z
      .intersection(
        S3LocationSchema,
        z.any().meta({ description: 'The Amazon S3 artifact location for the action execution.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Artifact details for the action execution, such as the artifact location.',
  })

export type ArtifactDetail = z.infer<typeof ArtifactDetailSchema>

export const ArtifactDetailListSchema = z.array(ArtifactDetailSchema)

export type ArtifactDetailList = z.infer<typeof ArtifactDetailListSchema>

export const ActionExecutionInputSchema = z
  .object({
    actionTypeId: ActionTypeIdSchema.exactOptional(),
    configuration: z
      .intersection(
        ActionConfigurationMapSchema,
        z.any().meta({ description: 'Configuration data for an action execution.' }),
      )
      .exactOptional(),
    resolvedConfiguration: z
      .intersection(
        ResolvedActionConfigurationMapSchema,
        z
          .any()
          .meta({
            description:
              'Configuration data for an action execution with all variable references replaced with their real values for the execution.',
          }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the IAM service role that performs the declared action. This is assumed through the roleArn for the pipeline. ',
          }),
      )
      .exactOptional(),
    region: z
      .intersection(
        AWSRegionNameSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services Region for the action, such as us-east-1.',
          }),
      )
      .exactOptional(),
    inputArtifacts: z
      .intersection(
        ArtifactDetailListSchema,
        z
          .any()
          .meta({
            description:
              'Details of input artifacts of the action that correspond to the action execution.',
          }),
      )
      .exactOptional(),
    namespace: z
      .intersection(
        ActionNamespaceSchema,
        z
          .any()
          .meta({
            description:
              'The variable namespace associated with the action. All variables produced as output by this action fall under this namespace.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input information used for an action execution.' })

export type ActionExecutionInput = z.infer<typeof ActionExecutionInputSchema>

export const ExternalExecutionIdSchema = z.string()

export type ExternalExecutionId = z.infer<typeof ExternalExecutionIdSchema>

export const ExternalExecutionSummarySchema = z.string()

export type ExternalExecutionSummary = z.infer<typeof ExternalExecutionSummarySchema>

export const ActionExecutionResultSchema = z
  .object({
    externalExecutionId: z
      .intersection(
        ExternalExecutionIdSchema,
        z
          .any()
          .meta({ description: "The action provider's external ID for the action execution." }),
      )
      .exactOptional(),
    externalExecutionSummary: z
      .intersection(
        ExternalExecutionSummarySchema,
        z.any().meta({ description: "The action provider's summary for the action execution." }),
      )
      .exactOptional(),
    externalExecutionUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'The deepest external link to the external resource (for example, a repository URL or deployment endpoint) that is used when running the action.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Execution result information, such as the external execution ID.' })

export type ActionExecutionResult = z.infer<typeof ActionExecutionResultSchema>

export const OutputVariablesValueSchema = z.string()

export type OutputVariablesValue = z.infer<typeof OutputVariablesValueSchema>

export const OutputVariablesMapSchema = z.record(z.string(), OutputVariablesValueSchema)

export type OutputVariablesMap = z.infer<typeof OutputVariablesMapSchema>

export const ActionExecutionOutputSchema = z
  .object({
    outputArtifacts: z
      .intersection(
        ArtifactDetailListSchema,
        z
          .any()
          .meta({
            description:
              'Details of output artifacts of the action that correspond to the action execution.',
          }),
      )
      .exactOptional(),
    executionResult: z
      .intersection(
        ActionExecutionResultSchema,
        z
          .any()
          .meta({
            description:
              'Execution result information listed in the output details for an action execution.',
          }),
      )
      .exactOptional(),
    outputVariables: z
      .intersection(
        OutputVariablesMapSchema,
        z
          .any()
          .meta({
            description:
              'The outputVariables field shows the key-value pairs that were output as part of that execution.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Output details listed for an action execution, such as the action execution result.',
  })

export type ActionExecutionOutput = z.infer<typeof ActionExecutionOutputSchema>

export const ActionExecutionDetailSchema = z
  .object({
    pipelineExecutionId: z
      .intersection(
        PipelineExecutionIdSchema,
        z.any().meta({ description: 'The pipeline execution ID for the action execution.' }),
      )
      .exactOptional(),
    actionExecutionId: z
      .intersection(
        ActionExecutionIdSchema,
        z.any().meta({ description: 'The action execution ID.' }),
      )
      .exactOptional(),
    pipelineVersion: z
      .intersection(
        PipelineVersionSchema,
        z.any().meta({ description: 'The version of the pipeline where the action was run.' }),
      )
      .exactOptional(),
    stageName: z
      .intersection(
        StageNameSchema,
        z.any().meta({ description: 'The name of the stage that contains the action.' }),
      )
      .exactOptional(),
    actionName: z
      .intersection(ActionNameSchema, z.any().meta({ description: 'The name of the action.' }))
      .exactOptional(),
    startTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The start time of the action execution.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last update time of the action execution.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ActionExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              ' The status of the action execution. Status categories are <code>InProgress</code>, <code>Succeeded</code>, and <code>Failed</code>.',
          }),
      )
      .exactOptional(),
    input: z
      .intersection(
        ActionExecutionInputSchema,
        z
          .any()
          .meta({
            description:
              'Input details for the action execution, such as role ARN, Region, and input artifacts.',
          }),
      )
      .exactOptional(),
    output: z
      .intersection(
        ActionExecutionOutputSchema,
        z
          .any()
          .meta({
            description:
              'Output details for the action execution, such as the action execution result.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns information about an execution of an action, including the action execution ID, and the name, version, and timing of the action. ',
  })

export type ActionExecutionDetail = z.infer<typeof ActionExecutionDetailSchema>

export const ActionExecutionDetailListSchema = z.array(ActionExecutionDetailSchema)

export type ActionExecutionDetailList = z.infer<typeof ActionExecutionDetailListSchema>

export const NextTokenSchema = z.string().min(1).max(2048)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListActionExecutionsOutputSchema = z.object({
  actionExecutionDetails: z
    .intersection(
      ActionExecutionDetailListSchema,
      z
        .any()
        .meta({
          description: 'The details for a list of recent executions, such as action execution ID.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the amount of returned information is significantly large, an identifier is also returned and can be used in a subsequent <code>ListActionExecutions</code> call to return the next set of action executions in the list.',
        }),
    )
    .exactOptional(),
})

export type ListActionExecutionsOutput = z.infer<typeof ListActionExecutionsOutputSchema>

export const ActionExecutionFilterSchema = z
  .object({
    pipelineExecutionId: z
      .intersection(
        PipelineExecutionIdSchema,
        z
          .any()
          .meta({
            description: 'The pipeline execution ID used to filter action execution history.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filter values for the action execution.' })

export type ActionExecutionFilter = z.infer<typeof ActionExecutionFilterSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListActionExecutionsInputSchema = z.object({
  pipelineName: z.intersection(
    PipelineNameSchema,
    z
      .any()
      .meta({
        description:
          ' The name of the pipeline for which you want to list action execution history.',
      }),
  ),
  filter: z
    .intersection(
      ActionExecutionFilterSchema,
      z.any().meta({ description: 'Input information used to filter action execution history.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned nextToken value. Action execution history is retained for up to 12 months, based on action execution start times. Default value is 100. </p> <note> <p>Detailed execution history is available for executions run on or after February 21, 2019.</p> </note>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token that was returned from the previous <code>ListActionExecutions</code> call, which can be used to return the next set of action executions in the list.',
        }),
    )
    .exactOptional(),
})

export type ListActionExecutionsInput = z.infer<typeof ListActionExecutionsInputSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const ActionTypeListSchema = z.array(ActionTypeSchema)

export type ActionTypeList = z.infer<typeof ActionTypeListSchema>

export const ListActionTypesOutputSchema = z
  .object({
    actionTypes: z.intersection(
      ActionTypeListSchema,
      z.any().meta({ description: 'Provides details of the action types.' }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the amount of returned information is significantly large, an identifier is also returned. It can be used in a subsequent list action types call to return the next set of action types in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>ListActionTypes</code> action.' })

export type ListActionTypesOutput = z.infer<typeof ListActionTypesOutputSchema>

export const ListActionTypesInputSchema = z
  .object({
    actionOwnerFilter: z
      .intersection(
        ActionOwnerSchema,
        z
          .any()
          .meta({
            description: 'Filters the list of action types to those created by a specified entity.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous list action types call, which can be used to return the next set of action types in the list.',
          }),
      )
      .exactOptional(),
    regionFilter: z
      .intersection(
        AWSRegionNameSchema,
        z.any().meta({ description: 'The Region to filter on for the list of action types.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>ListActionTypes</code> action.' })

export type ListActionTypesInput = z.infer<typeof ListActionTypesInputSchema>

export const SourceRevisionSchema = z
  .object({
    actionName: z.intersection(
      ActionNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the action that processed the revision to the source artifact.',
        }),
    ),
    revisionId: z
      .intersection(
        RevisionSchema,
        z
          .any()
          .meta({
            description:
              'The system-generated unique ID that identifies the revision number of the artifact.',
          }),
      )
      .exactOptional(),
    revisionSummary: z
      .intersection(
        RevisionSummarySchema,
        z
          .any()
          .meta({
            description:
              'Summary information about the most recent revision of the artifact. For GitHub and CodeCommit repositories, the commit message. For Amazon S3 buckets or actions, the user-provided content of a <code>codepipeline-artifact-revision-summary</code> key specified in the object metadata.',
          }),
      )
      .exactOptional(),
    revisionUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'The commit ID for the artifact revision. For artifacts stored in GitHub or CodeCommit repositories, the commit ID is linked to a commit details page.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the version (or revision) of a source artifact that initiated a pipeline execution.',
  })

export type SourceRevision = z.infer<typeof SourceRevisionSchema>

export const SourceRevisionListSchema = z.array(SourceRevisionSchema)

export type SourceRevisionList = z.infer<typeof SourceRevisionListSchema>

export const TriggerTypeSchema = z.enum([
  'CreatePipeline',
  'StartPipelineExecution',
  'PollForSourceChanges',
  'Webhook',
  'CloudWatchEvent',
  'PutActionRevision',
])

export type TriggerType = z.infer<typeof TriggerTypeSchema>

export const TriggerDetailSchema = z.string().min(0).max(1024)

export type TriggerDetail = z.infer<typeof TriggerDetailSchema>

export const ExecutionTriggerSchema = z
  .object({
    triggerType: z
      .intersection(
        TriggerTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of change-detection method, command, or user interaction that started a pipeline execution.',
          }),
      )
      .exactOptional(),
    triggerDetail: z
      .intersection(
        TriggerDetailSchema,
        z
          .any()
          .meta({
            description:
              'Detail related to the event that started a pipeline execution, such as the webhook ARN of the webhook that triggered the pipeline execution or the user ARN for a user-initiated <code>start-pipeline-execution</code> CLI command.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The interaction or event that started a pipeline execution.' })

export type ExecutionTrigger = z.infer<typeof ExecutionTriggerSchema>

export const StopPipelineExecutionReasonSchema = z.string().max(200)

export type StopPipelineExecutionReason = z.infer<typeof StopPipelineExecutionReasonSchema>

export const StopExecutionTriggerSchema = z
  .object({
    reason: z
      .intersection(
        StopPipelineExecutionReasonSchema,
        z.any().meta({ description: 'The user-specified reason the pipeline was stopped.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The interaction that stopped a pipeline execution.' })

export type StopExecutionTrigger = z.infer<typeof StopExecutionTriggerSchema>

export const PipelineExecutionSummarySchema = z
  .object({
    pipelineExecutionId: z
      .intersection(
        PipelineExecutionIdSchema,
        z.any().meta({ description: 'The ID of the pipeline execution.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        PipelineExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the pipeline execution.</p> <ul> <li> <p>InProgress: The pipeline execution is currently running.</p> </li> <li> <p>Stopped: The pipeline execution was manually stopped. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-executions-stopped">Stopped Executions</a>.</p> </li> <li> <p>Stopping: The pipeline execution received a request to be manually stopped. Depending on the selected stop mode, the execution is either completing or abandoning in-progress actions. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-executions-stopped">Stopped Executions</a>.</p> </li> <li> <p>Succeeded: The pipeline execution was completed successfully. </p> </li> <li> <p>Superseded: While this pipeline execution was waiting for the next stage to be completed, a newer pipeline execution advanced and continued through the pipeline instead. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html#concepts-superseded">Superseded Executions</a>.</p> </li> <li> <p>Failed: The pipeline execution was not completed successfully.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the pipeline execution began, in timestamp format.',
          }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time of the last change to the pipeline execution, in timestamp format.',
          }),
      )
      .exactOptional(),
    sourceRevisions: z
      .intersection(
        SourceRevisionListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the source artifact revisions that initiated a pipeline execution.',
          }),
      )
      .exactOptional(),
    trigger: z
      .intersection(
        ExecutionTriggerSchema,
        z
          .any()
          .meta({
            description:
              'The interaction or event that started a pipeline execution, such as automated change detection or a <code>StartPipelineExecution</code> API call.',
          }),
      )
      .exactOptional(),
    stopTrigger: z
      .intersection(
        StopExecutionTriggerSchema,
        z.any().meta({ description: 'The interaction that stopped a pipeline execution.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a pipeline execution.' })

export type PipelineExecutionSummary = z.infer<typeof PipelineExecutionSummarySchema>

export const PipelineExecutionSummaryListSchema = z.array(PipelineExecutionSummarySchema)

export type PipelineExecutionSummaryList = z.infer<typeof PipelineExecutionSummaryListSchema>

export const ListPipelineExecutionsOutputSchema = z
  .object({
    pipelineExecutionSummaries: z
      .intersection(
        PipelineExecutionSummaryListSchema,
        z.any().meta({ description: 'A list of executions in the history of a pipeline.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that can be used in the next <code>ListPipelineExecutions</code> call. To view all items in the list, continue to call this operation with each subsequent token until no more nextToken values are returned.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>ListPipelineExecutions</code> action.' })

export type ListPipelineExecutionsOutput = z.infer<typeof ListPipelineExecutionsOutputSchema>

export const ListPipelineExecutionsInputSchema = z
  .object({
    pipelineName: z.intersection(
      PipelineNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the pipeline for which you want to get execution summary information.',
        }),
    ),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned nextToken value. Pipeline history is limited to the most recent 12 months, based on pipeline execution start times. Default value is 100.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token that was returned from the previous <code>ListPipelineExecutions</code> call, which can be used to return the next set of pipeline executions in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>ListPipelineExecutions</code> action.' })

export type ListPipelineExecutionsInput = z.infer<typeof ListPipelineExecutionsInputSchema>

export const PipelineSummarySchema = z
  .object({
    name: z
      .intersection(PipelineNameSchema, z.any().meta({ description: 'The name of the pipeline.' }))
      .exactOptional(),
    version: z
      .intersection(
        PipelineVersionSchema,
        z.any().meta({ description: 'The version number of the pipeline.' }),
      )
      .exactOptional(),
    created: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date and time the pipeline was created, in timestamp format.',
          }),
      )
      .exactOptional(),
    updated: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time of the last update to the pipeline, in timestamp format.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns a summary of a pipeline.' })

export type PipelineSummary = z.infer<typeof PipelineSummarySchema>

export const PipelineListSchema = z.array(PipelineSummarySchema)

export type PipelineList = z.infer<typeof PipelineListSchema>

export const ListPipelinesOutputSchema = z
  .object({
    pipelines: z
      .intersection(PipelineListSchema, z.any().meta({ description: 'The list of pipelines.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the amount of returned information is significantly large, an identifier is also returned. It can be used in a subsequent list pipelines call to return the next set of pipelines in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>ListPipelines</code> action.' })

export type ListPipelinesOutput = z.infer<typeof ListPipelinesOutputSchema>

export const MaxPipelinesSchema = z.int().min(1).max(1000)

export type MaxPipelines = z.infer<typeof MaxPipelinesSchema>

export const ListPipelinesInputSchema = z
  .object({
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous list pipelines call. It can be used to return the next set of pipelines in the list.',
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxPipelinesSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of pipelines to return in a single call. To retrieve the remaining pipelines, make another call with the returned nextToken value. The minimum value you can specify is 1. The maximum accepted value is 1000.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>ListPipelines</code> action.' })

export type ListPipelinesInput = z.infer<typeof ListPipelinesInputSchema>

export const ListTagsForResourceOutputSchema = z.object({
  tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'The tags for the resource.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the amount of returned information is significantly large, an identifier is also returned and can be used in a subsequent API call to return the next page of the list. The ListTagsforResource call lists all available tags in one call and does not use pagination.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceOutput = z.infer<typeof ListTagsForResourceOutputSchema>

export const ResourceArnSchema = z.string().regex(/arn:aws(-[\w]+)*:codepipeline:.+:[0-9]{12}:.+/)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ListTagsForResourceInputSchema = z.object({
  resourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the resource to get tags for.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token that was returned from the previous API call, which would be used to return the next page of the list. The ListTagsforResource call lists all available tags in one call and does not use pagination.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceInput = z.infer<typeof ListTagsForResourceInputSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InvalidArnExceptionSchema = z.any()

export type InvalidArnException = z.infer<typeof InvalidArnExceptionSchema>

export const JsonPathSchema = z.string().min(1).max(150)

export type JsonPath = z.infer<typeof JsonPathSchema>

export const MatchEqualsSchema = z.string().min(1).max(150)

export type MatchEquals = z.infer<typeof MatchEqualsSchema>

export const WebhookFilterRuleSchema = z
  .object({
    jsonPath: z.intersection(
      JsonPathSchema,
      z
        .any()
        .meta({
          description:
            'A JsonPath expression that is applied to the body/payload of the webhook. The value selected by the JsonPath expression must match the value specified in the <code>MatchEquals</code> field. Otherwise, the request is ignored. For more information, see <a href="https://github.com/json-path/JsonPath">Java JsonPath implementation</a> in GitHub.',
        }),
    ),
    matchEquals: z
      .intersection(
        MatchEqualsSchema,
        z
          .any()
          .meta({
            description:
              'The value selected by the <code>JsonPath</code> expression must match what is supplied in the <code>MatchEquals</code> field. Otherwise, the request is ignored. Properties from the target action configuration can be included as placeholders in this value by surrounding the action configuration key with curly brackets. For example, if the value supplied here is "refs/heads/{Branch}" and the target action has an action configuration property called "Branch" with a value of "main", the <code>MatchEquals</code> value is evaluated as "refs/heads/main". For a list of action configuration properties for built-in action types, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html#action-requirements">Pipeline Structure Reference Action Requirements</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The event criteria that specify when a webhook notification is sent to your URL.',
  })

export type WebhookFilterRule = z.infer<typeof WebhookFilterRuleSchema>

export const WebhookFiltersSchema = z.array(WebhookFilterRuleSchema).max(5)

export type WebhookFilters = z.infer<typeof WebhookFiltersSchema>

export const WebhookAuthenticationTypeSchema = z.enum(['GITHUB_HMAC', 'IP', 'UNAUTHENTICATED'])

export type WebhookAuthenticationType = z.infer<typeof WebhookAuthenticationTypeSchema>

export const WebhookAuthConfigurationAllowedIPRangeSchema = z.string().min(1).max(100)

export type WebhookAuthConfigurationAllowedIPRange = z.infer<
  typeof WebhookAuthConfigurationAllowedIPRangeSchema
>

export const WebhookAuthConfigurationSecretTokenSchema = z.string().min(1).max(100)

export type WebhookAuthConfigurationSecretToken = z.infer<
  typeof WebhookAuthConfigurationSecretTokenSchema
>

export const WebhookAuthConfigurationSchema = z
  .object({
    AllowedIPRange: z
      .intersection(
        WebhookAuthConfigurationAllowedIPRangeSchema,
        z
          .any()
          .meta({
            description:
              'The property used to configure acceptance of webhooks in an IP address range. For IP, only the <code>AllowedIPRange</code> property must be set. This property must be set to a valid CIDR range.',
          }),
      )
      .exactOptional(),
    SecretToken: z
      .intersection(
        WebhookAuthConfigurationSecretTokenSchema,
        z
          .any()
          .meta({
            description:
              'The property used to configure GitHub authentication. For GITHUB_HMAC, only the <code>SecretToken</code> property must be set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The authentication applied to incoming webhook trigger requests.' })

export type WebhookAuthConfiguration = z.infer<typeof WebhookAuthConfigurationSchema>

export const WebhookDefinitionSchema = z
  .object({
    name: z.intersection(
      WebhookNameSchema,
      z.any().meta({ description: 'The name of the webhook.' }),
    ),
    targetPipeline: z.intersection(
      PipelineNameSchema,
      z.any().meta({ description: 'The name of the pipeline you want to connect to the webhook.' }),
    ),
    targetAction: z.intersection(
      ActionNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the action in a pipeline you want to connect to the webhook. The action must be from the source (first) stage of the pipeline.',
        }),
    ),
    filters: z.intersection(
      WebhookFiltersSchema,
      z
        .any()
        .meta({
          description:
            'A list of rules applied to the body/payload sent in the POST request to a webhook URL. All defined rules must pass for the request to be accepted and the pipeline started.',
        }),
    ),
    authentication: z.intersection(
      WebhookAuthenticationTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Supported options are GITHUB_HMAC, IP, and UNAUTHENTICATED.</p> <ul> <li> <p>For information about the authentication scheme implemented by GITHUB_HMAC, see <a href="https://developer.github.com/webhooks/securing/">Securing your webhooks</a> on the GitHub Developer website.</p> </li> <li> <p> IP rejects webhooks trigger requests unless they originate from an IP address in the IP range whitelisted in the authentication configuration.</p> </li> <li> <p> UNAUTHENTICATED accepts all webhook trigger requests regardless of origin.</p> </li> </ul>',
        }),
    ),
    authenticationConfiguration: z.intersection(
      WebhookAuthConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Properties that configure the authentication applied to incoming webhook trigger requests. The required properties depend on the authentication type. For GITHUB_HMAC, only the <code>SecretToken </code>property must be set. For IP, only the <code>AllowedIPRange </code>property must be set to a valid CIDR range. For UNAUTHENTICATED, no properties can be set.',
        }),
    ),
  })
  .meta({ description: 'Represents information about a webhook and its definition.' })

export type WebhookDefinition = z.infer<typeof WebhookDefinitionSchema>

export const WebhookUrlSchema = z.string().min(1).max(1000)

export type WebhookUrl = z.infer<typeof WebhookUrlSchema>

export const WebhookErrorMessageSchema = z.string()

export type WebhookErrorMessage = z.infer<typeof WebhookErrorMessageSchema>

export const WebhookErrorCodeSchema = z.string()

export type WebhookErrorCode = z.infer<typeof WebhookErrorCodeSchema>

export const WebhookLastTriggeredSchema = z.iso.datetime({ offset: true })

export type WebhookLastTriggered = z.infer<typeof WebhookLastTriggeredSchema>

export const WebhookArnSchema = z.string()

export type WebhookArn = z.infer<typeof WebhookArnSchema>

export const ListWebhookItemSchema = z
  .object({
    definition: z.intersection(
      WebhookDefinitionSchema,
      z
        .any()
        .meta({
          description:
            'The detail returned for each webhook, such as the webhook authentication type and filter rules.',
        }),
    ),
    url: z.intersection(
      WebhookUrlSchema,
      z
        .any()
        .meta({
          description:
            'A unique URL generated by CodePipeline. When a POST request is made to this URL, the defined pipeline is started as long as the body of the post request satisfies the defined authentication and filtering conditions. Deleting and re-creating a webhook makes the old URL invalid and generates a new one.',
        }),
    ),
    errorMessage: z
      .intersection(
        WebhookErrorMessageSchema,
        z.any().meta({ description: 'The text of the error message about the webhook.' }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        WebhookErrorCodeSchema,
        z.any().meta({ description: 'The number code of the error.' }),
      )
      .exactOptional(),
    lastTriggered: z
      .intersection(
        WebhookLastTriggeredSchema,
        z
          .any()
          .meta({
            description:
              'The date and time a webhook was last successfully triggered, in timestamp format.',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        WebhookArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the webhook.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Specifies the tags applied to the webhook.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The detail returned for each webhook after listing webhooks, such as the webhook URL, the webhook name, and the webhook ARN.',
  })

export type ListWebhookItem = z.infer<typeof ListWebhookItemSchema>

export const WebhookListSchema = z.array(ListWebhookItemSchema)

export type WebhookList = z.infer<typeof WebhookListSchema>

export const ListWebhooksOutputSchema = z.object({
  webhooks: z
    .intersection(
      WebhookListSchema,
      z
        .any()
        .meta({
          description:
            'The JSON detail returned for each webhook in the list output for the ListWebhooks call.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the amount of returned information is significantly large, an identifier is also returned and can be used in a subsequent ListWebhooks call to return the next set of webhooks in the list. ',
        }),
    )
    .exactOptional(),
})

export type ListWebhooksOutput = z.infer<typeof ListWebhooksOutputSchema>

export const ListWebhooksInputSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token that was returned from the previous ListWebhooks call, which can be used to return the next set of webhooks in the list.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned nextToken value.',
        }),
    )
    .exactOptional(),
})

export type ListWebhooksInput = z.infer<typeof ListWebhooksInputSchema>

export const JobSchema = z
  .object({
    id: z
      .intersection(
        JobIdSchema,
        z.any().meta({ description: 'The unique system-generated ID of the job.' }),
      )
      .exactOptional(),
    data: z
      .intersection(JobDataSchema, z.any().meta({ description: 'Other data about a job.' }))
      .exactOptional(),
    nonce: z
      .intersection(
        NonceSchema,
        z
          .any()
          .meta({
            description:
              'A system-generated random number that CodePipeline uses to ensure that the job is being worked on by only one job worker. Use this number in an <a>AcknowledgeJob</a> request.',
          }),
      )
      .exactOptional(),
    accountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account to use when performing the job.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents information about a job.' })

export type Job = z.infer<typeof JobSchema>

export const JobListSchema = z.array(JobSchema)

export type JobList = z.infer<typeof JobListSchema>

export const PollForJobsOutputSchema = z
  .object({
    jobs: z
      .intersection(
        JobListSchema,
        z.any().meta({ description: 'Information about the jobs to take action on.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>PollForJobs</code> action.' })

export type PollForJobsOutput = z.infer<typeof PollForJobsOutputSchema>

export const MaxBatchSizeSchema = z.int().min(1)

export type MaxBatchSize = z.infer<typeof MaxBatchSizeSchema>

export const ActionConfigurationQueryableValueSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(50)

export type ActionConfigurationQueryableValue = z.infer<
  typeof ActionConfigurationQueryableValueSchema
>

export const QueryParamMapSchema = z.record(z.string(), ActionConfigurationQueryableValueSchema)

export type QueryParamMap = z.infer<typeof QueryParamMapSchema>

export const PollForJobsInputSchema = z
  .object({
    actionTypeId: z.intersection(
      ActionTypeIdSchema,
      z.any().meta({ description: 'Represents information about an action type.' }),
    ),
    maxBatchSize: z
      .intersection(
        MaxBatchSizeSchema,
        z
          .any()
          .meta({ description: 'The maximum number of jobs to return in a poll for jobs call.' }),
      )
      .exactOptional(),
    queryParam: z
      .intersection(
        QueryParamMapSchema,
        z
          .any()
          .meta({
            description:
              'A map of property names and values. For an action type with no queryable properties, this value must be null or an empty map. For an action type with a queryable property, you must supply that property as a key in the map. Only jobs whose action configuration matches the mapped value are returned.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>PollForJobs</code> action.' })

export type PollForJobsInput = z.infer<typeof PollForJobsInputSchema>

export const ClientIdSchema = z
  .string()
  .regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)

export type ClientId = z.infer<typeof ClientIdSchema>

export const ThirdPartyJobSchema = z
  .object({
    clientId: z
      .intersection(
        ClientIdSchema,
        z
          .any()
          .meta({
            description:
              'The <code>clientToken</code> portion of the <code>clientId</code> and <code>clientToken</code> pair used to verify that the calling entity is allowed access to the job and its details.',
          }),
      )
      .exactOptional(),
    jobId: z
      .intersection(
        JobIdSchema,
        z.any().meta({ description: 'The identifier used to identify the job in CodePipeline.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A response to a <code>PollForThirdPartyJobs</code> request returned by CodePipeline when there is a job to be worked on by a partner action.',
  })

export type ThirdPartyJob = z.infer<typeof ThirdPartyJobSchema>

export const ThirdPartyJobListSchema = z.array(ThirdPartyJobSchema)

export type ThirdPartyJobList = z.infer<typeof ThirdPartyJobListSchema>

export const PollForThirdPartyJobsOutputSchema = z
  .object({
    jobs: z
      .intersection(
        ThirdPartyJobListSchema,
        z.any().meta({ description: 'Information about the jobs to take action on.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>PollForThirdPartyJobs</code> action.' })

export type PollForThirdPartyJobsOutput = z.infer<typeof PollForThirdPartyJobsOutputSchema>

export const PollForThirdPartyJobsInputSchema = z
  .object({
    actionTypeId: z.intersection(
      ActionTypeIdSchema,
      z.any().meta({ description: 'Represents information about an action type.' }),
    ),
    maxBatchSize: z
      .intersection(
        MaxBatchSizeSchema,
        z
          .any()
          .meta({ description: 'The maximum number of jobs to return in a poll for jobs call.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>PollForThirdPartyJobs</code> action.' })

export type PollForThirdPartyJobsInput = z.infer<typeof PollForThirdPartyJobsInputSchema>

export const PutActionRevisionOutputSchema = z
  .object({
    newRevision: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the artifact revision was previously used in an execution of the specified pipeline.',
          }),
      )
      .exactOptional(),
    pipelineExecutionId: z
      .intersection(
        PipelineExecutionIdSchema,
        z.any().meta({ description: 'The ID of the current workflow state of the pipeline.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>PutActionRevision</code> action.' })

export type PutActionRevisionOutput = z.infer<typeof PutActionRevisionOutputSchema>

export const PutActionRevisionInputSchema = z
  .object({
    pipelineName: z.intersection(
      PipelineNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the pipeline that starts processing the revision to the source.',
        }),
    ),
    stageName: z.intersection(
      StageNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the stage that contains the action that acts on the revision.',
        }),
    ),
    actionName: z.intersection(
      ActionNameSchema,
      z.any().meta({ description: 'The name of the action that processes the revision.' }),
    ),
    actionRevision: z.intersection(
      ActionRevisionSchema,
      z
        .any()
        .meta({
          description: 'Represents information about the version (or revision) of an action.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>PutActionRevision</code> action.' })

export type PutActionRevisionInput = z.infer<typeof PutActionRevisionInputSchema>

export const ActionNotFoundExceptionSchema = z.any()

export type ActionNotFoundException = z.infer<typeof ActionNotFoundExceptionSchema>

export const PutApprovalResultOutputSchema = z
  .object({
    approvedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The timestamp showing when the approval or rejection was submitted.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>PutApprovalResult</code> action.' })

export type PutApprovalResultOutput = z.infer<typeof PutApprovalResultOutputSchema>

export const ApprovalSummarySchema = z.string().min(0).max(512)

export type ApprovalSummary = z.infer<typeof ApprovalSummarySchema>

export const ApprovalStatusSchema = z.enum(['Approved', 'Rejected'])

export type ApprovalStatus = z.infer<typeof ApprovalStatusSchema>

export const ApprovalResultSchema = z
  .object({
    summary: z.intersection(
      ApprovalSummarySchema,
      z.any().meta({ description: 'The summary of the current status of the approval request.' }),
    ),
    status: z.intersection(
      ApprovalStatusSchema,
      z
        .any()
        .meta({
          description:
            'The response submitted by a reviewer assigned to an approval action request.',
        }),
    ),
  })
  .meta({ description: 'Represents information about the result of an approval request.' })

export type ApprovalResult = z.infer<typeof ApprovalResultSchema>

export const ApprovalTokenSchema = z
  .string()
  .regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)

export type ApprovalToken = z.infer<typeof ApprovalTokenSchema>

export const PutApprovalResultInputSchema = z
  .object({
    pipelineName: z.intersection(
      PipelineNameSchema,
      z.any().meta({ description: 'The name of the pipeline that contains the action. ' }),
    ),
    stageName: z.intersection(
      StageNameSchema,
      z.any().meta({ description: 'The name of the stage that contains the action.' }),
    ),
    actionName: z.intersection(
      ActionNameSchema,
      z.any().meta({ description: 'The name of the action for which approval is requested.' }),
    ),
    result: z.intersection(
      ApprovalResultSchema,
      z
        .any()
        .meta({ description: 'Represents information about the result of the approval request.' }),
    ),
    token: z.intersection(
      ApprovalTokenSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated token used to identify a unique approval request. The token for each open approval request can be obtained using the <a>GetPipelineState</a> action. It is used to validate that the approval request corresponding to this token is still valid.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>PutApprovalResult</code> action.' })

export type PutApprovalResultInput = z.infer<typeof PutApprovalResultInputSchema>

export const InvalidApprovalTokenExceptionSchema = z.any()

export type InvalidApprovalTokenException = z.infer<typeof InvalidApprovalTokenExceptionSchema>

export const ApprovalAlreadyCompletedExceptionSchema = z.any()

export type ApprovalAlreadyCompletedException = z.infer<
  typeof ApprovalAlreadyCompletedExceptionSchema
>

export const FailureTypeSchema = z.enum([
  'JobFailed',
  'ConfigurationError',
  'PermissionError',
  'RevisionOutOfSync',
  'RevisionUnavailable',
  'SystemUnavailable',
])

export type FailureType = z.infer<typeof FailureTypeSchema>

export const FailureDetailsSchema = z
  .object({
    type: z.intersection(
      FailureTypeSchema,
      z.any().meta({ description: 'The type of the failure.' }),
    ),
    message: z.intersection(
      MessageSchema,
      z.any().meta({ description: 'The message about the failure.' }),
    ),
    externalExecutionId: z
      .intersection(
        ExecutionIdSchema,
        z.any().meta({ description: 'The external ID of the run of the action that failed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents information about failure details.' })

export type FailureDetails = z.infer<typeof FailureDetailsSchema>

export const PutJobFailureResultInputSchema = z
  .object({
    jobId: z.intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique system-generated ID of the job that failed. This is the same ID returned from <code>PollForJobs</code>.',
        }),
    ),
    failureDetails: z.intersection(
      FailureDetailsSchema,
      z.any().meta({ description: 'The details about the failure of a job.' }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>PutJobFailureResult</code> action.' })

export type PutJobFailureResultInput = z.infer<typeof PutJobFailureResultInputSchema>

export const InvalidJobStateExceptionSchema = z.any()

export type InvalidJobStateException = z.infer<typeof InvalidJobStateExceptionSchema>

export const TimeSchema = z.iso.datetime({ offset: true })

export type Time = z.infer<typeof TimeSchema>

export const CurrentRevisionSchema = z
  .object({
    revision: z.intersection(
      RevisionSchema,
      z.any().meta({ description: 'The revision ID of the current version of an artifact.' }),
    ),
    changeIdentifier: z.intersection(
      RevisionChangeIdentifierSchema,
      z.any().meta({ description: 'The change identifier for the current revision.' }),
    ),
    created: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the most recent revision of the artifact was created, in timestamp format.',
          }),
      )
      .exactOptional(),
    revisionSummary: z
      .intersection(
        RevisionSummarySchema,
        z.any().meta({ description: 'The summary of the most recent revision of the artifact.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents information about a current revision.' })

export type CurrentRevision = z.infer<typeof CurrentRevisionSchema>

export const ExecutionDetailsSchema = z
  .object({
    summary: z
      .intersection(
        ExecutionSummarySchema,
        z.any().meta({ description: 'The summary of the current status of the actions.' }),
      )
      .exactOptional(),
    externalExecutionId: z
      .intersection(
        ExecutionIdSchema,
        z
          .any()
          .meta({
            description:
              'The system-generated unique ID of this action used to identify this job worker in any external systems, such as CodeDeploy.',
          }),
      )
      .exactOptional(),
    percentComplete: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of work completed on the action, represented on a scale of 0 to 100 percent.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details of the actions taken and results produced on an artifact as it passes through stages in the pipeline.',
  })

export type ExecutionDetails = z.infer<typeof ExecutionDetailsSchema>

export const PutJobSuccessResultInputSchema = z
  .object({
    jobId: z.intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique system-generated ID of the job that succeeded. This is the same ID returned from <code>PollForJobs</code>.',
        }),
    ),
    currentRevision: z
      .intersection(
        CurrentRevisionSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the current revision of the artifact successfully worked on by the job.',
          }),
      )
      .exactOptional(),
    continuationToken: z
      .intersection(
        ContinuationTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token generated by a job worker, such as a CodeDeploy deployment ID, that a successful job provides to identify a custom action in progress. Future jobs use this token to identify the running instance of the action. It can be reused to return more information about the progress of the custom action. When the action is complete, no continuation token should be supplied.',
          }),
      )
      .exactOptional(),
    executionDetails: z
      .intersection(
        ExecutionDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The execution details of the successful job, such as the actions taken by the job worker.',
          }),
      )
      .exactOptional(),
    outputVariables: z
      .intersection(
        OutputVariablesMapSchema,
        z
          .any()
          .meta({
            description:
              'Key-value pairs produced as output by a job worker that can be made available to a downstream action configuration. <code>outputVariables</code> can be included only when there is no continuation token on the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>PutJobSuccessResult</code> action.' })

export type PutJobSuccessResultInput = z.infer<typeof PutJobSuccessResultInputSchema>

export const OutputVariablesSizeExceededExceptionSchema = z.any()

export type OutputVariablesSizeExceededException = z.infer<
  typeof OutputVariablesSizeExceededExceptionSchema
>

export const PutThirdPartyJobFailureResultInputSchema = z
  .object({
    jobId: z.intersection(
      ThirdPartyJobIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the job that failed. This is the same ID returned from <code>PollForThirdPartyJobs</code>.',
        }),
    ),
    clientToken: z.intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'The clientToken portion of the clientId and clientToken pair used to verify that the calling entity is allowed access to the job and its details.',
        }),
    ),
    failureDetails: z.intersection(
      FailureDetailsSchema,
      z.any().meta({ description: 'Represents information about failure details.' }),
    ),
  })
  .meta({
    description: 'Represents the input of a <code>PutThirdPartyJobFailureResult</code> action.',
  })

export type PutThirdPartyJobFailureResultInput = z.infer<
  typeof PutThirdPartyJobFailureResultInputSchema
>

export const PutThirdPartyJobSuccessResultInputSchema = z
  .object({
    jobId: z.intersection(
      ThirdPartyJobIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the job that successfully completed. This is the same ID returned from <code>PollForThirdPartyJobs</code>.',
        }),
    ),
    clientToken: z.intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'The clientToken portion of the clientId and clientToken pair used to verify that the calling entity is allowed access to the job and its details.',
        }),
    ),
    currentRevision: z
      .intersection(
        CurrentRevisionSchema,
        z.any().meta({ description: 'Represents information about a current revision.' }),
      )
      .exactOptional(),
    continuationToken: z
      .intersection(
        ContinuationTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token generated by a job worker, such as a CodeDeploy deployment ID, that a successful job provides to identify a partner action in progress. Future jobs use this token to identify the running instance of the action. It can be reused to return more information about the progress of the partner action. When the action is complete, no continuation token should be supplied.',
          }),
      )
      .exactOptional(),
    executionDetails: z
      .intersection(
        ExecutionDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The details of the actions taken and results produced on an artifact as it passes through stages in the pipeline. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the input of a <code>PutThirdPartyJobSuccessResult</code> action.',
  })

export type PutThirdPartyJobSuccessResultInput = z.infer<
  typeof PutThirdPartyJobSuccessResultInputSchema
>

export const PutWebhookOutputSchema = z.object({
  webhook: z
    .intersection(
      ListWebhookItemSchema,
      z
        .any()
        .meta({
          description:
            'The detail returned from creating the webhook, such as the webhook name, webhook URL, and webhook ARN.',
        }),
    )
    .exactOptional(),
})

export type PutWebhookOutput = z.infer<typeof PutWebhookOutputSchema>

export const PutWebhookInputSchema = z.object({
  webhook: z.intersection(
    WebhookDefinitionSchema,
    z
      .any()
      .meta({
        description:
          "The detail provided in an input file to create the webhook, such as the webhook name, the pipeline name, and the action name. Give the webhook a unique name that helps you identify it. You might name the webhook after the pipeline and action it targets so that you can easily recognize what it's used for later.",
      }),
  ),
  tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'The tags for the webhook.' }))
    .exactOptional(),
})

export type PutWebhookInput = z.infer<typeof PutWebhookInputSchema>

export const InvalidWebhookFilterPatternExceptionSchema = z.any()

export type InvalidWebhookFilterPatternException = z.infer<
  typeof InvalidWebhookFilterPatternExceptionSchema
>

export const InvalidWebhookAuthenticationParametersExceptionSchema = z.any()

export type InvalidWebhookAuthenticationParametersException = z.infer<
  typeof InvalidWebhookAuthenticationParametersExceptionSchema
>

export const RegisterWebhookWithThirdPartyOutputSchema = z.object({})

export type RegisterWebhookWithThirdPartyOutput = z.infer<
  typeof RegisterWebhookWithThirdPartyOutputSchema
>

export const RegisterWebhookWithThirdPartyInputSchema = z.object({
  webhookName: z
    .intersection(
      WebhookNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of an existing webhook created with PutWebhook to register with a supported third party. ',
        }),
    )
    .exactOptional(),
})

export type RegisterWebhookWithThirdPartyInput = z.infer<
  typeof RegisterWebhookWithThirdPartyInputSchema
>

export const RetryStageExecutionOutputSchema = z
  .object({
    pipelineExecutionId: z
      .intersection(
        PipelineExecutionIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the current workflow execution in the failed stage.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>RetryStageExecution</code> action.' })

export type RetryStageExecutionOutput = z.infer<typeof RetryStageExecutionOutputSchema>

export const StageRetryModeSchema = z.literal('FAILED_ACTIONS')

export type StageRetryMode = z.infer<typeof StageRetryModeSchema>

export const RetryStageExecutionInputSchema = z
  .object({
    pipelineName: z.intersection(
      PipelineNameSchema,
      z.any().meta({ description: 'The name of the pipeline that contains the failed stage.' }),
    ),
    stageName: z.intersection(
      StageNameSchema,
      z.any().meta({ description: 'The name of the failed stage to be retried.' }),
    ),
    pipelineExecutionId: z.intersection(
      PipelineExecutionIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the pipeline execution in the failed stage to be retried. Use the <a>GetPipelineState</a> action to retrieve the current pipelineExecutionId of the failed stage',
        }),
    ),
    retryMode: z.intersection(
      StageRetryModeSchema,
      z
        .any()
        .meta({
          description:
            'The scope of the retry attempt. Currently, the only supported value is FAILED_ACTIONS.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>RetryStageExecution</code> action.' })

export type RetryStageExecutionInput = z.infer<typeof RetryStageExecutionInputSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const StageNotRetryableExceptionSchema = z.any()

export type StageNotRetryableException = z.infer<typeof StageNotRetryableExceptionSchema>

export const NotLatestPipelineExecutionExceptionSchema = z.any()

export type NotLatestPipelineExecutionException = z.infer<
  typeof NotLatestPipelineExecutionExceptionSchema
>

export const StartPipelineExecutionOutputSchema = z
  .object({
    pipelineExecutionId: z
      .intersection(
        PipelineExecutionIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique system-generated ID of the pipeline execution that was started.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>StartPipelineExecution</code> action.' })

export type StartPipelineExecutionOutput = z.infer<typeof StartPipelineExecutionOutputSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-]+$/)
  .min(1)
  .max(128)

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const StartPipelineExecutionInputSchema = z
  .object({
    name: z.intersection(
      PipelineNameSchema,
      z.any().meta({ description: 'The name of the pipeline to start.' }),
    ),
    clientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              'The system-generated unique ID used to identify a unique execution request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>StartPipelineExecution</code> action.' })

export type StartPipelineExecutionInput = z.infer<typeof StartPipelineExecutionInputSchema>

export const StopPipelineExecutionOutputSchema = z.object({
  pipelineExecutionId: z
    .intersection(
      PipelineExecutionIdSchema,
      z
        .any()
        .meta({
          description: 'The unique system-generated ID of the pipeline execution that was stopped.',
        }),
    )
    .exactOptional(),
})

export type StopPipelineExecutionOutput = z.infer<typeof StopPipelineExecutionOutputSchema>

export const StopPipelineExecutionInputSchema = z.object({
  pipelineName: z.intersection(
    PipelineNameSchema,
    z.any().meta({ description: 'The name of the pipeline to stop.' }),
  ),
  pipelineExecutionId: z.intersection(
    PipelineExecutionIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the pipeline execution to be stopped in the current stage. Use the <code>GetPipelineState</code> action to retrieve the current pipelineExecutionId.',
      }),
  ),
  abandon: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this option to stop the pipeline execution by abandoning, rather than finishing, in-progress actions.</p> <note> <p>This option can lead to failed or out-of-sequence tasks.</p> </note>',
        }),
    )
    .exactOptional(),
  reason: z
    .intersection(
      StopPipelineExecutionReasonSchema,
      z
        .any()
        .meta({
          description:
            'Use this option to enter comments, such as the reason the pipeline was stopped.',
        }),
    )
    .exactOptional(),
})

export type StopPipelineExecutionInput = z.infer<typeof StopPipelineExecutionInputSchema>

export const PipelineExecutionNotStoppableExceptionSchema = z.any()

export type PipelineExecutionNotStoppableException = z.infer<
  typeof PipelineExecutionNotStoppableExceptionSchema
>

export const DuplicatedStopRequestExceptionSchema = z.any()

export type DuplicatedStopRequestException = z.infer<typeof DuplicatedStopRequestExceptionSchema>

export const TagResourceOutputSchema = z.object({})

export type TagResourceOutput = z.infer<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = z.object({
  resourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the resource you want to add tags to.',
      }),
  ),
  tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The tags you want to modify or add to the resource.' }),
  ),
})

export type TagResourceInput = z.infer<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = z.object({})

export type UntagResourceOutput = z.infer<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceInputSchema = z.object({
  resourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description: ' The Amazon Resource Name (ARN) of the resource to remove tags from.',
      }),
  ),
  tagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The list of keys for the tags to be removed from the resource.' }),
  ),
})

export type UntagResourceInput = z.infer<typeof UntagResourceInputSchema>

export const UpdateActionTypeInputSchema = z.object({
  actionType: z.intersection(
    ActionTypeDeclarationSchema,
    z.any().meta({ description: 'The action type definition for the action type to be updated.' }),
  ),
})

export type UpdateActionTypeInput = z.infer<typeof UpdateActionTypeInputSchema>

export const RequestFailedExceptionSchema = z.any()

export type RequestFailedException = z.infer<typeof RequestFailedExceptionSchema>

export const UpdatePipelineOutputSchema = z
  .object({
    pipeline: z
      .intersection(
        PipelineDeclarationSchema,
        z.any().meta({ description: 'The structure of the updated pipeline.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of an <code>UpdatePipeline</code> action.' })

export type UpdatePipelineOutput = z.infer<typeof UpdatePipelineOutputSchema>

export const UpdatePipelineInputSchema = z
  .object({
    pipeline: z.intersection(
      PipelineDeclarationSchema,
      z.any().meta({ description: 'The name of the pipeline to be updated.' }),
    ),
  })
  .meta({ description: 'Represents the input of an <code>UpdatePipeline</code> action.' })

export type UpdatePipelineInput = z.infer<typeof UpdatePipelineInputSchema>

export const PropertyDescriptionSchema = z.string().min(1).max(250)

export type PropertyDescription = z.infer<typeof PropertyDescriptionSchema>

export const ActionTypePropertySchema = z
  .object({
    name: z.intersection(
      ActionConfigurationKeySchema,
      z.any().meta({ description: 'The property name that is displayed to users.' }),
    ),
    optional: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether the configuration property is an optional value.' }),
    ),
    key: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether the configuration property is a key.' }),
    ),
    noEcho: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Whether to omit the field value entered by the customer in the log. If <code>true</code>, the value is not saved in CloudTrail logs for the action execution.',
        }),
    ),
    queryable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates that the property is used with polling. An action type can have up to one queryable property. If it has one, that property must be both required and not secret.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        PropertyDescriptionSchema,
        z
          .any()
          .meta({ description: 'The description of the property that is displayed to users.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents information about each property specified in the action configuration, such as the description and key name that display for the customer using the action type.',
  })

export type ActionTypeProperty = z.infer<typeof ActionTypePropertySchema>

export const ActionTypePropertiesSchema = z.array(ActionTypePropertySchema).max(10)

export type ActionTypeProperties = z.infer<typeof ActionTypePropertiesSchema>

export const OutputVariablesKeySchema = z.string().regex(/[A-Za-z0-9@\-_]+/)

export type OutputVariablesKey = z.infer<typeof OutputVariablesKeySchema>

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

export const postXAmzTargetCodePipeline20150709AcknowledgeJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.AcknowledgeJob'),
  }),
  json: AcknowledgeJobInputSchema,
  response: AcknowledgeJobOutputSchema,
})

export const postXAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.AcknowledgeThirdPartyJob'),
  }),
  json: AcknowledgeThirdPartyJobInputSchema,
  response: AcknowledgeThirdPartyJobOutputSchema,
})

export const postXAmzTargetCodePipeline20150709CreateCustomActionTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.CreateCustomActionType'),
  }),
  json: CreateCustomActionTypeInputSchema,
  response: CreateCustomActionTypeOutputSchema,
})

export const postXAmzTargetCodePipeline20150709CreatePipelineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.CreatePipeline'),
  }),
  json: CreatePipelineInputSchema,
  response: CreatePipelineOutputSchema,
})

export const postXAmzTargetCodePipeline20150709DeleteCustomActionTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.DeleteCustomActionType'),
  }),
  json: DeleteCustomActionTypeInputSchema,
})

export const postXAmzTargetCodePipeline20150709DeletePipelineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.DeletePipeline'),
  }),
  json: DeletePipelineInputSchema,
})

export const postXAmzTargetCodePipeline20150709DeleteWebhookHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.DeleteWebhook'),
  }),
  json: DeleteWebhookInputSchema,
  response: DeleteWebhookOutputSchema,
})

export const postXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdPartyHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodePipeline_20150709.DeregisterWebhookWithThirdParty'),
    }),
    json: DeregisterWebhookWithThirdPartyInputSchema,
    response: DeregisterWebhookWithThirdPartyOutputSchema,
  })

export const postXAmzTargetCodePipeline20150709DisableStageTransitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.DisableStageTransition'),
  }),
  json: DisableStageTransitionInputSchema,
})

export const postXAmzTargetCodePipeline20150709EnableStageTransitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.EnableStageTransition'),
  }),
  json: EnableStageTransitionInputSchema,
})

export const postXAmzTargetCodePipeline20150709GetActionTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.GetActionType'),
  }),
  json: GetActionTypeInputSchema,
  response: GetActionTypeOutputSchema,
})

export const postXAmzTargetCodePipeline20150709GetJobDetailsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.GetJobDetails'),
  }),
  json: GetJobDetailsInputSchema,
  response: GetJobDetailsOutputSchema,
})

export const postXAmzTargetCodePipeline20150709GetPipelineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.GetPipeline'),
  }),
  json: GetPipelineInputSchema,
  response: GetPipelineOutputSchema,
})

export const postXAmzTargetCodePipeline20150709GetPipelineExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.GetPipelineExecution'),
  }),
  json: GetPipelineExecutionInputSchema,
  response: GetPipelineExecutionOutputSchema,
})

export const postXAmzTargetCodePipeline20150709GetPipelineStateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.GetPipelineState'),
  }),
  json: GetPipelineStateInputSchema,
  response: GetPipelineStateOutputSchema,
})

export const postXAmzTargetCodePipeline20150709GetThirdPartyJobDetailsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.GetThirdPartyJobDetails'),
  }),
  json: GetThirdPartyJobDetailsInputSchema,
  response: GetThirdPartyJobDetailsOutputSchema,
})

export const postXAmzTargetCodePipeline20150709ListActionExecutionsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.ListActionExecutions'),
  }),
  json: ListActionExecutionsInputSchema,
  response: ListActionExecutionsOutputSchema,
})

export const postXAmzTargetCodePipeline20150709ListActionTypesHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.ListActionTypes'),
  }),
  json: ListActionTypesInputSchema,
  response: ListActionTypesOutputSchema,
})

export const postXAmzTargetCodePipeline20150709ListPipelineExecutionsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.ListPipelineExecutions'),
  }),
  json: ListPipelineExecutionsInputSchema,
  response: ListPipelineExecutionsOutputSchema,
})

export const postXAmzTargetCodePipeline20150709ListPipelinesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.ListPipelines'),
  }),
  json: ListPipelinesInputSchema,
  response: ListPipelinesOutputSchema,
})

export const postXAmzTargetCodePipeline20150709ListTagsForResourceHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.ListTagsForResource'),
  }),
  json: ListTagsForResourceInputSchema,
  response: ListTagsForResourceOutputSchema,
})

export const postXAmzTargetCodePipeline20150709ListWebhooksHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('CodePipeline_20150709.ListWebhooks'),
  }),
  json: ListWebhooksInputSchema,
  response: ListWebhooksOutputSchema,
})

export const postXAmzTargetCodePipeline20150709PollForJobsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.PollForJobs'),
  }),
  json: PollForJobsInputSchema,
  response: PollForJobsOutputSchema,
})

export const postXAmzTargetCodePipeline20150709PollForThirdPartyJobsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.PollForThirdPartyJobs'),
  }),
  json: PollForThirdPartyJobsInputSchema,
  response: PollForThirdPartyJobsOutputSchema,
})

export const postXAmzTargetCodePipeline20150709PutActionRevisionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.PutActionRevision'),
  }),
  json: PutActionRevisionInputSchema,
  response: PutActionRevisionOutputSchema,
})

export const postXAmzTargetCodePipeline20150709PutApprovalResultHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.PutApprovalResult'),
  }),
  json: PutApprovalResultInputSchema,
  response: PutApprovalResultOutputSchema,
})

export const postXAmzTargetCodePipeline20150709PutJobFailureResultHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.PutJobFailureResult'),
  }),
  json: PutJobFailureResultInputSchema,
})

export const postXAmzTargetCodePipeline20150709PutJobSuccessResultHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.PutJobSuccessResult'),
  }),
  json: PutJobSuccessResultInputSchema,
})

export const postXAmzTargetCodePipeline20150709PutThirdPartyJobFailureResultHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodePipeline_20150709.PutThirdPartyJobFailureResult'),
    }),
    json: PutThirdPartyJobFailureResultInputSchema,
  },
)

export const postXAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResultHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodePipeline_20150709.PutThirdPartyJobSuccessResult'),
    }),
    json: PutThirdPartyJobSuccessResultInputSchema,
  },
)

export const postXAmzTargetCodePipeline20150709PutWebhookHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.PutWebhook'),
  }),
  json: PutWebhookInputSchema,
  response: PutWebhookOutputSchema,
})

export const postXAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodePipeline_20150709.RegisterWebhookWithThirdParty'),
    }),
    json: RegisterWebhookWithThirdPartyInputSchema,
    response: RegisterWebhookWithThirdPartyOutputSchema,
  },
)

export const postXAmzTargetCodePipeline20150709RetryStageExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.RetryStageExecution'),
  }),
  json: RetryStageExecutionInputSchema,
  response: RetryStageExecutionOutputSchema,
})

export const postXAmzTargetCodePipeline20150709StartPipelineExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.StartPipelineExecution'),
  }),
  json: StartPipelineExecutionInputSchema,
  response: StartPipelineExecutionOutputSchema,
})

export const postXAmzTargetCodePipeline20150709StopPipelineExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.StopPipelineExecution'),
  }),
  json: StopPipelineExecutionInputSchema,
  response: StopPipelineExecutionOutputSchema,
})

export const postXAmzTargetCodePipeline20150709TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.TagResource'),
  }),
  json: TagResourceInputSchema,
  response: TagResourceOutputSchema,
})

export const postXAmzTargetCodePipeline20150709UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.UntagResource'),
  }),
  json: UntagResourceInputSchema,
  response: UntagResourceOutputSchema,
})

export const postXAmzTargetCodePipeline20150709UpdateActionTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.UpdateActionType'),
  }),
  json: UpdateActionTypeInputSchema,
})

export const postXAmzTargetCodePipeline20150709UpdatePipelineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodePipeline_20150709.UpdatePipeline'),
  }),
  json: UpdatePipelineInputSchema,
  response: UpdatePipelineOutputSchema,
})
