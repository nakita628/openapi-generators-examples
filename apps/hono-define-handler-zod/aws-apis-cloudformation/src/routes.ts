import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActivateOrganizationsAccessOutputSchema = z.object({})

export type ActivateOrganizationsAccessOutput = z.infer<
  typeof ActivateOrganizationsAccessOutputSchema
>

export const InvalidOperationExceptionSchema = z.any()

export type InvalidOperationException = z.infer<typeof InvalidOperationExceptionSchema>

export const OperationNotFoundExceptionSchema = z.any()

export type OperationNotFoundException = z.infer<typeof OperationNotFoundExceptionSchema>

export const PrivateTypeArnSchema = z
  .string()
  .regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
  .max(1024)

export type PrivateTypeArn = z.infer<typeof PrivateTypeArnSchema>

export const ActivateTypeOutputSchema = z.object({
  Arn: z
    .intersection(
      PrivateTypeArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the activated extension, in this account and Region.',
        }),
    )
    .exactOptional(),
})

export type ActivateTypeOutput = z.infer<typeof ActivateTypeOutputSchema>

export const RoleArnSchema = z
  .string()
  .regex(/arn:.+:iam::[0-9]{12}:role\/.+/)
  .min(1)
  .max(256)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const LogGroupNameSchema = z
  .string()
  .regex(/[\.\-_\/#A-Za-z0-9]+/)
  .min(1)
  .max(512)

export type LogGroupName = z.infer<typeof LogGroupNameSchema>

export const CFNRegistryExceptionSchema = z.any()

export type CFNRegistryException = z.infer<typeof CFNRegistryExceptionSchema>

export const TypeNotFoundExceptionSchema = z.any()

export type TypeNotFoundException = z.infer<typeof TypeNotFoundExceptionSchema>

export const ErrorCodeSchema = z.string().length(3)

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorMessageSchema = z.string().min(1).max(255)

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const TypeArnSchema = z
  .string()
  .regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
  .max(1024)

export type TypeArn = z.infer<typeof TypeArnSchema>

export const TypeConfigurationAliasSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]{1,256}$/)
  .min(1)
  .max(256)

export type TypeConfigurationAlias = z.infer<typeof TypeConfigurationAliasSchema>

export const TypeConfigurationArnSchema = z
  .string()
  .regex(
    /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type-configuration\/.+/,
  )
  .max(1024)

export type TypeConfigurationArn = z.infer<typeof TypeConfigurationArnSchema>

export const ThirdPartyTypeSchema = z.enum(['RESOURCE', 'MODULE', 'HOOK'])

export type ThirdPartyType = z.infer<typeof ThirdPartyTypeSchema>

export const TypeNameSchema = z
  .string()
  .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
  .min(10)
  .max(204)

export type TypeName = z.infer<typeof TypeNameSchema>

export const TypeConfigurationIdentifierSchema = z
  .object({
    TypeArn: z
      .intersection(
        TypeArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) for the extension, in this account and Region.</p> <p>For public extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">activate the type</a> in this account and Region. For private extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">register the type</a> in this account and Region.</p>',
          }),
      )
      .exactOptional(),
    TypeConfigurationAlias: z
      .intersection(
        TypeConfigurationAliasSchema,
        z
          .any()
          .meta({
            description:
              'The alias specified for this configuration, if one was specified when the configuration was set.',
          }),
      )
      .exactOptional(),
    TypeConfigurationArn: z
      .intersection(
        TypeConfigurationArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the configuration, in this account and Region.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(ThirdPartyTypeSchema, z.any().meta({ description: 'The type of extension.' }))
      .exactOptional(),
    TypeName: z
      .intersection(
        TypeNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the extension type to which this configuration applies.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Identifying information for the configuration of a CloudFormation extension.',
  })

export type TypeConfigurationIdentifier = z.infer<typeof TypeConfigurationIdentifierSchema>

export const BatchDescribeTypeConfigurationsErrorSchema = z
  .object({
    ErrorCode: z
      .intersection(ErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(ErrorMessageSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
    TypeConfigurationIdentifier: z
      .intersection(
        TypeConfigurationIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'Identifying information for the configuration of a CloudFormation extension.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Detailed information concerning an error generated during the setting of configuration data for a CloudFormation extension.',
  })

export type BatchDescribeTypeConfigurationsError = z.infer<
  typeof BatchDescribeTypeConfigurationsErrorSchema
>

export const BatchDescribeTypeConfigurationsErrorsSchema = z.array(
  BatchDescribeTypeConfigurationsErrorSchema,
)

export type BatchDescribeTypeConfigurationsErrors = z.infer<
  typeof BatchDescribeTypeConfigurationsErrorsSchema
>

export const UnprocessedTypeConfigurationsSchema = z.array(TypeConfigurationIdentifierSchema)

export type UnprocessedTypeConfigurations = z.infer<typeof UnprocessedTypeConfigurationsSchema>

export const TypeConfigurationSchema = z
  .string()
  .regex(/[\s\S]+/)
  .min(1)
  .max(204800)

export type TypeConfiguration = z.infer<typeof TypeConfigurationSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const IsDefaultConfigurationSchema = z.boolean()

export type IsDefaultConfiguration = z.infer<typeof IsDefaultConfigurationSchema>

export const TypeConfigurationDetailsSchema = z
  .object({
    Arn: z
      .intersection(
        TypeConfigurationArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the configuration data, in this account and Region.',
          }),
      )
      .exactOptional(),
    Alias: z
      .intersection(
        TypeConfigurationAliasSchema,
        z
          .any()
          .meta({
            description:
              'The alias specified for this configuration, if one was specified when the configuration was set.',
          }),
      )
      .exactOptional(),
    Configuration: z
      .intersection(
        TypeConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "<p>A JSON string specifying the configuration data for the extension, in this account and Region.</p> <p>If a configuration hasn't been set for a specified extension, CloudFormation returns <code>{}</code>.</p>",
          }),
      )
      .exactOptional(),
    LastUpdated: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "<p>When the configuration data was last updated for this extension.</p> <p>If a configuration hasn't been set for a specified extension, CloudFormation returns <code>null</code>.</p>",
          }),
      )
      .exactOptional(),
    TypeArn: z
      .intersection(
        TypeArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) for the extension, in this account and Region.</p> <p>For public extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">activate the type</a> in this account and Region. For private extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">register the type</a> in this account and Region.</p>',
          }),
      )
      .exactOptional(),
    TypeName: z
      .intersection(TypeNameSchema, z.any().meta({ description: 'The name of the extension.' }))
      .exactOptional(),
    IsDefaultConfiguration: z
      .intersection(
        IsDefaultConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Whether this configuration data is the default configuration for the extension.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Detailed information concerning the specification of a CloudFormation extension in a given account and Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
  })

export type TypeConfigurationDetails = z.infer<typeof TypeConfigurationDetailsSchema>

export const TypeConfigurationDetailsListSchema = z.array(TypeConfigurationDetailsSchema)

export type TypeConfigurationDetailsList = z.infer<typeof TypeConfigurationDetailsListSchema>

export const BatchDescribeTypeConfigurationsOutputSchema = z.object({
  Errors: z
    .intersection(
      BatchDescribeTypeConfigurationsErrorsSchema,
      z
        .any()
        .meta({
          description:
            'A list of information concerning any errors generated during the setting of the specified configurations.',
        }),
    )
    .exactOptional(),
  UnprocessedTypeConfigurations: z
    .intersection(
      UnprocessedTypeConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'A list of any of the specified extension configurations that CloudFormation could not process for any reason.',
        }),
    )
    .exactOptional(),
  TypeConfigurations: z
    .intersection(
      TypeConfigurationDetailsListSchema,
      z
        .any()
        .meta({
          description:
            'A list of any of the specified extension configurations from the CloudFormation registry.',
        }),
    )
    .exactOptional(),
})

export type BatchDescribeTypeConfigurationsOutput = z.infer<
  typeof BatchDescribeTypeConfigurationsOutputSchema
>

export const TypeConfigurationNotFoundExceptionSchema = z.any()

export type TypeConfigurationNotFoundException = z.infer<
  typeof TypeConfigurationNotFoundExceptionSchema
>

export const TokenAlreadyExistsExceptionSchema = z.any()

export type TokenAlreadyExistsException = z.infer<typeof TokenAlreadyExistsExceptionSchema>

export const ContinueUpdateRollbackOutputSchema = z
  .object({})
  .meta({ description: 'The output for a <a>ContinueUpdateRollback</a> operation.' })

export type ContinueUpdateRollbackOutput = z.infer<typeof ContinueUpdateRollbackOutputSchema>

export const ResourceToSkipSchema = z
  .string()
  .regex(/[a-zA-Z0-9]+|[a-zA-Z][-a-zA-Z0-9]*\.[a-zA-Z0-9]+/)

export type ResourceToSkip = z.infer<typeof ResourceToSkipSchema>

export const ChangeSetIdSchema = z
  .string()
  .regex(/arn:[-a-zA-Z0-9:\/]*/)
  .min(1)

export type ChangeSetId = z.infer<typeof ChangeSetIdSchema>

export const StackIdSchema = z.string()

export type StackId = z.infer<typeof StackIdSchema>

export const CreateChangeSetOutputSchema = z
  .object({
    Id: z
      .intersection(
        ChangeSetIdSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the change set.' }),
      )
      .exactOptional(),
    StackId: z
      .intersection(StackIdSchema, z.any().meta({ description: 'The unique ID of the stack.' }))
      .exactOptional(),
  })
  .meta({ description: 'The output for the <a>CreateChangeSet</a> action.' })

export type CreateChangeSetOutput = z.infer<typeof CreateChangeSetOutputSchema>

export const ParameterKeySchema = z.string()

export type ParameterKey = z.infer<typeof ParameterKeySchema>

export const ParameterValueSchema = z.string()

export type ParameterValue = z.infer<typeof ParameterValueSchema>

export const UsePreviousValueSchema = z.boolean()

export type UsePreviousValue = z.infer<typeof UsePreviousValueSchema>

export const ParameterSchema = z
  .object({
    ParameterKey: z
      .intersection(
        ParameterKeySchema,
        z
          .any()
          .meta({
            description:
              "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
          }),
      )
      .exactOptional(),
    ParameterValue: z
      .intersection(
        ParameterValueSchema,
        z.any().meta({ description: 'The input value associated with the parameter.' }),
      )
      .exactOptional(),
    UsePreviousValue: z
      .intersection(
        UsePreviousValueSchema,
        z
          .any()
          .meta({
            description:
              'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
          }),
      )
      .exactOptional(),
    ResolvedValue: z
      .intersection(
        ParameterValueSchema,
        z
          .any()
          .meta({
            description:
              'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Parameter data type.' })

export type Parameter = z.infer<typeof ParameterSchema>

export const CapabilitySchema = z.enum([
  'CAPABILITY_IAM',
  'CAPABILITY_NAMED_IAM',
  'CAPABILITY_AUTO_EXPAND',
])

export type Capability = z.infer<typeof CapabilitySchema>

export const ResourceTypeSchema = z.string().min(1).max(256)

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ArnSchema = z.string()

export type Arn = z.infer<typeof ArnSchema>

export const TypeSchema = z.string()

export type Type = z.infer<typeof TypeSchema>

export const RollbackTriggerSchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the rollback trigger.</p> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>',
        }),
    ),
    Type: z.intersection(
      TypeSchema,
      z
        .any()
        .meta({
          description:
            'The resource type of the rollback trigger. Specify either <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cw-alarm.html">AWS::CloudWatch::Alarm</a> or <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-cloudwatch-compositealarm.html">AWS::CloudWatch::CompositeAlarm</a> resource types.',
        }),
    ),
  })
  .meta({
    description:
      'A rollback trigger CloudFormation monitors during creation and updating of stacks. If any of the alarms you specify goes to ALARM state during the stack operation or within the specified monitoring period afterwards, CloudFormation rolls back the entire stack operation.',
  })

export type RollbackTrigger = z.infer<typeof RollbackTriggerSchema>

export const RollbackTriggersSchema = z.array(RollbackTriggerSchema).max(5)

export type RollbackTriggers = z.infer<typeof RollbackTriggersSchema>

export const MonitoringTimeInMinutesSchema = z.int().min(0).max(180)

export type MonitoringTimeInMinutes = z.infer<typeof MonitoringTimeInMinutesSchema>

export const NotificationARNSchema = z.string()

export type NotificationARN = z.infer<typeof NotificationARNSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(1).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            ' <i>Required</i>. A string used to identify this tag. You can specify a maximum of 128 characters for a tag key. Tags owned by Amazon Web Services (Amazon Web Services) have the reserved prefix: <code>aws:</code>.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            ' <i>Required</i>. A string containing the value for this tag. You can specify a maximum of 256 characters for a tag value.',
        }),
    ),
  })
  .meta({
    description:
      'The Tag type enables you to specify a key-value pair that can be used to store information about an CloudFormation stack.',
  })

export type Tag = z.infer<typeof TagSchema>

export const LogicalResourceIdSchema = z.string()

export type LogicalResourceId = z.infer<typeof LogicalResourceIdSchema>

export const ResourceIdentifierPropertyValueSchema = z.string().min(1).max(2048)

export type ResourceIdentifierPropertyValue = z.infer<typeof ResourceIdentifierPropertyValueSchema>

export const ResourceIdentifierPropertiesSchema = z.record(
  z.string(),
  ResourceIdentifierPropertyValueSchema,
)

export type ResourceIdentifierProperties = z.infer<typeof ResourceIdentifierPropertiesSchema>

export const ResourceToImportSchema = z
  .object({
    ResourceType: z.intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of resource to import into your stack, such as <code>AWS::S3::Bucket</code>. For a list of supported resource types, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resource-import-supported-resources.html">Resources that support import operations</a> in the CloudFormation User Guide.',
        }),
    ),
    LogicalResourceId: z.intersection(
      LogicalResourceIdSchema,
      z
        .any()
        .meta({
          description: 'The logical ID of the target resource as specified in the template.',
        }),
    ),
    ResourceIdentifier: z.intersection(
      ResourceIdentifierPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'A key-value pair that identifies the target resource. The key is an identifier property (for example, <code>BucketName</code> for <code>AWS::S3::Bucket</code> resources) and the value is the actual property value (for example, <code>MyS3Bucket</code>).',
        }),
    ),
  })
  .meta({ description: 'Describes the target resource of an import operation.' })

export type ResourceToImport = z.infer<typeof ResourceToImportSchema>

export const AlreadyExistsExceptionSchema = z.any()

export type AlreadyExistsException = z.infer<typeof AlreadyExistsExceptionSchema>

export const InsufficientCapabilitiesExceptionSchema = z.any()

export type InsufficientCapabilitiesException = z.infer<
  typeof InsufficientCapabilitiesExceptionSchema
>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const CreateStackOutputSchema = z
  .object({
    StackId: z
      .intersection(StackIdSchema, z.any().meta({ description: 'Unique identifier of the stack.' }))
      .exactOptional(),
  })
  .meta({ description: 'The output for a <a>CreateStack</a> action.' })

export type CreateStackOutput = z.infer<typeof CreateStackOutputSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
  .min(1)
  .max(128)

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const CreateStackInstancesOutputSchema = z.object({
  OperationId: z
    .intersection(
      ClientRequestTokenSchema,
      z.any().meta({ description: 'The unique identifier for this stack set operation.' }),
    )
    .exactOptional(),
})

export type CreateStackInstancesOutput = z.infer<typeof CreateStackInstancesOutputSchema>

export const AccountSchema = z.string().regex(/^[0-9]{12}$/)

export type Account = z.infer<typeof AccountSchema>

export const AccountListSchema = z.array(AccountSchema)

export type AccountList = z.infer<typeof AccountListSchema>

export const AccountsUrlSchema = z
  .string()
  .regex(/(s3:\/\/|http(s?):\/\/).+/)
  .min(1)
  .max(5120)

export type AccountsUrl = z.infer<typeof AccountsUrlSchema>

export const OrganizationalUnitIdSchema = z
  .string()
  .regex(/^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$/)

export type OrganizationalUnitId = z.infer<typeof OrganizationalUnitIdSchema>

export const OrganizationalUnitIdListSchema = z.array(OrganizationalUnitIdSchema)

export type OrganizationalUnitIdList = z.infer<typeof OrganizationalUnitIdListSchema>

export const AccountFilterTypeSchema = z.enum(['NONE', 'INTERSECTION', 'DIFFERENCE', 'UNION'])

export type AccountFilterType = z.infer<typeof AccountFilterTypeSchema>

export const RegionSchema = z.string().regex(/^[a-zA-Z0-9-]{1,128}$/)

export type Region = z.infer<typeof RegionSchema>

export const RegionConcurrencyTypeSchema = z.enum(['SEQUENTIAL', 'PARALLEL'])

export type RegionConcurrencyType = z.infer<typeof RegionConcurrencyTypeSchema>

export const RegionListSchema = z.array(RegionSchema)

export type RegionList = z.infer<typeof RegionListSchema>

export const FailureToleranceCountSchema = z.int().min(0)

export type FailureToleranceCount = z.infer<typeof FailureToleranceCountSchema>

export const FailureTolerancePercentageSchema = z.int().min(0).max(100)

export type FailureTolerancePercentage = z.infer<typeof FailureTolerancePercentageSchema>

export const MaxConcurrentCountSchema = z.int().min(1)

export type MaxConcurrentCount = z.infer<typeof MaxConcurrentCountSchema>

export const MaxConcurrentPercentageSchema = z.int().min(1).max(100)

export type MaxConcurrentPercentage = z.infer<typeof MaxConcurrentPercentageSchema>

export const StackSetNotFoundExceptionSchema = z.any()

export type StackSetNotFoundException = z.infer<typeof StackSetNotFoundExceptionSchema>

export const OperationInProgressExceptionSchema = z.any()

export type OperationInProgressException = z.infer<typeof OperationInProgressExceptionSchema>

export const OperationIdAlreadyExistsExceptionSchema = z.any()

export type OperationIdAlreadyExistsException = z.infer<
  typeof OperationIdAlreadyExistsExceptionSchema
>

export const StaleRequestExceptionSchema = z.any()

export type StaleRequestException = z.infer<typeof StaleRequestExceptionSchema>

export const StackSetIdSchema = z.string()

export type StackSetId = z.infer<typeof StackSetIdSchema>

export const CreateStackSetOutputSchema = z.object({
  StackSetId: z
    .intersection(
      StackSetIdSchema,
      z.any().meta({ description: "The ID of the stack set that you're creating." }),
    )
    .exactOptional(),
})

export type CreateStackSetOutput = z.infer<typeof CreateStackSetOutputSchema>

export const AutoDeploymentNullableSchema = z.boolean()

export type AutoDeploymentNullable = z.infer<typeof AutoDeploymentNullableSchema>

export const RetainStacksOnAccountRemovalNullableSchema = z.boolean()

export type RetainStacksOnAccountRemovalNullable = z.infer<
  typeof RetainStacksOnAccountRemovalNullableSchema
>

export const ManagedExecutionNullableSchema = z.boolean()

export type ManagedExecutionNullable = z.infer<typeof ManagedExecutionNullableSchema>

export const NameAlreadyExistsExceptionSchema = z.any()

export type NameAlreadyExistsException = z.infer<typeof NameAlreadyExistsExceptionSchema>

export const CreatedButModifiedExceptionSchema = z.any()

export type CreatedButModifiedException = z.infer<typeof CreatedButModifiedExceptionSchema>

export const DeactivateOrganizationsAccessOutputSchema = z.object({})

export type DeactivateOrganizationsAccessOutput = z.infer<
  typeof DeactivateOrganizationsAccessOutputSchema
>

export const DeactivateTypeOutputSchema = z.object({})

export type DeactivateTypeOutput = z.infer<typeof DeactivateTypeOutputSchema>

export const DeleteChangeSetOutputSchema = z
  .object({})
  .meta({ description: 'The output for the <a>DeleteChangeSet</a> action.' })

export type DeleteChangeSetOutput = z.infer<typeof DeleteChangeSetOutputSchema>

export const InvalidChangeSetStatusExceptionSchema = z.any()

export type InvalidChangeSetStatusException = z.infer<typeof InvalidChangeSetStatusExceptionSchema>

export const DeleteStackInstancesOutputSchema = z.object({
  OperationId: z
    .intersection(
      ClientRequestTokenSchema,
      z.any().meta({ description: 'The unique identifier for this stack set operation.' }),
    )
    .exactOptional(),
})

export type DeleteStackInstancesOutput = z.infer<typeof DeleteStackInstancesOutputSchema>

export const DeleteStackSetOutputSchema = z.object({})

export type DeleteStackSetOutput = z.infer<typeof DeleteStackSetOutputSchema>

export const StackSetNotEmptyExceptionSchema = z.any()

export type StackSetNotEmptyException = z.infer<typeof StackSetNotEmptyExceptionSchema>

export const DeregisterTypeOutputSchema = z.object({})

export type DeregisterTypeOutput = z.infer<typeof DeregisterTypeOutputSchema>

export const LimitNameSchema = z.string()

export type LimitName = z.infer<typeof LimitNameSchema>

export const LimitValueSchema = z.int()

export type LimitValue = z.infer<typeof LimitValueSchema>

export const AccountLimitSchema = z
  .object({
    Name: z
      .intersection(
        LimitNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the account limit.</p> <p>Values: <code>ConcurrentResourcesLimit</code> | <code>StackLimit</code> | <code>StackOutputsLimit</code> </p>',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        LimitValueSchema,
        z.any().meta({ description: "The value that's associated with the account limit name." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The AccountLimit data type.</p> <p>CloudFormation has the following limits per account:</p> <ul> <li> <p>Number of concurrent resources</p> </li> <li> <p>Number of stacks</p> </li> <li> <p>Number of stack outputs</p> </li> </ul> <p>For more information about these account limits, and other CloudFormation limits, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-limits.html">CloudFormation quotas</a> in the <i>CloudFormation User Guide</i>.</p>',
  })

export type AccountLimit = z.infer<typeof AccountLimitSchema>

export const AccountLimitListSchema = z.array(AccountLimitSchema)

export type AccountLimitList = z.infer<typeof AccountLimitListSchema>

export const NextTokenSchema = z.string().min(1).max(1024)

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeAccountLimitsOutputSchema = z
  .object({
    AccountLimits: z
      .intersection(
        AccountLimitListSchema,
        z
          .any()
          .meta({
            description:
              'An account limit structure that contain a list of CloudFormation account limits and their values.',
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
              'If the output exceeds 1 MB in size, a string that identifies the next page of limits. If no additional page exists, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for the <a>DescribeAccountLimits</a> action.' })

export type DescribeAccountLimitsOutput = z.infer<typeof DescribeAccountLimitsOutputSchema>

export const ChangeSetNameSchema = z
  .string()
  .regex(/[a-zA-Z][-a-zA-Z0-9]*/)
  .min(1)
  .max(128)

export type ChangeSetName = z.infer<typeof ChangeSetNameSchema>

export const StackNameSchema = z.string()

export type StackName = z.infer<typeof StackNameSchema>

export const DescriptionSchema = z.string().min(1).max(1024)

export type Description = z.infer<typeof DescriptionSchema>

export const ParametersSchema = z.array(ParameterSchema)

export type Parameters = z.infer<typeof ParametersSchema>

export const CreationTimeSchema = z.iso.datetime({ offset: true })

export type CreationTime = z.infer<typeof CreationTimeSchema>

export const ExecutionStatusSchema = z.enum([
  'UNAVAILABLE',
  'AVAILABLE',
  'EXECUTE_IN_PROGRESS',
  'EXECUTE_COMPLETE',
  'EXECUTE_FAILED',
  'OBSOLETE',
])

export type ExecutionStatus = z.infer<typeof ExecutionStatusSchema>

export const ChangeSetStatusSchema = z.enum([
  'CREATE_PENDING',
  'CREATE_IN_PROGRESS',
  'CREATE_COMPLETE',
  'DELETE_PENDING',
  'DELETE_IN_PROGRESS',
  'DELETE_COMPLETE',
  'DELETE_FAILED',
  'FAILED',
])

export type ChangeSetStatus = z.infer<typeof ChangeSetStatusSchema>

export const ChangeSetStatusReasonSchema = z.string()

export type ChangeSetStatusReason = z.infer<typeof ChangeSetStatusReasonSchema>

export const NotificationARNsSchema = z.array(NotificationARNSchema).max(5)

export type NotificationARNs = z.infer<typeof NotificationARNsSchema>

export const RollbackConfigurationSchema = z
  .object({
    RollbackTriggers: z
      .intersection(
        RollbackTriggersSchema,
        z
          .any()
          .meta({
            description:
              "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
          }),
      )
      .exactOptional(),
    MonitoringTimeInMinutes: z
      .intersection(
        MonitoringTimeInMinutesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
  })

export type RollbackConfiguration = z.infer<typeof RollbackConfigurationSchema>

export const CapabilitiesSchema = z.array(CapabilitySchema)

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const TagsSchema = z.array(TagSchema).max(50)

export type Tags = z.infer<typeof TagsSchema>

export const ChangeTypeSchema = z.literal('Resource')

export type ChangeType = z.infer<typeof ChangeTypeSchema>

export const HookInvocationCountSchema = z.int().min(1).max(100)

export type HookInvocationCount = z.infer<typeof HookInvocationCountSchema>

export const ChangeActionSchema = z.enum(['Add', 'Modify', 'Remove', 'Import', 'Dynamic'])

export type ChangeAction = z.infer<typeof ChangeActionSchema>

export const PhysicalResourceIdSchema = z.string()

export type PhysicalResourceId = z.infer<typeof PhysicalResourceIdSchema>

export const ReplacementSchema = z.enum(['True', 'False', 'Conditional'])

export type Replacement = z.infer<typeof ReplacementSchema>

export const ResourceAttributeSchema = z.enum([
  'Properties',
  'Metadata',
  'CreationPolicy',
  'UpdatePolicy',
  'DeletionPolicy',
  'Tags',
])

export type ResourceAttribute = z.infer<typeof ResourceAttributeSchema>

export const ScopeSchema = z.array(ResourceAttributeSchema)

export type Scope = z.infer<typeof ScopeSchema>

export const PropertyNameSchema = z.string()

export type PropertyName = z.infer<typeof PropertyNameSchema>

export const RequiresRecreationSchema = z.enum(['Never', 'Conditionally', 'Always'])

export type RequiresRecreation = z.infer<typeof RequiresRecreationSchema>

export const ResourceTargetDefinitionSchema = z
  .object({
    Attribute: z
      .intersection(
        ResourceAttributeSchema,
        z
          .any()
          .meta({
            description:
              "Indicates which resource attribute is triggering this update, such as a change in the resource attribute's <code>Metadata</code>, <code>Properties</code>, or <code>Tags</code>.",
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        PropertyNameSchema,
        z
          .any()
          .meta({
            description:
              'If the <code>Attribute</code> value is <code>Properties</code>, the name of the property. For all other attributes, the value is null.',
          }),
      )
      .exactOptional(),
    RequiresRecreation: z
      .intersection(
        RequiresRecreationSchema,
        z
          .any()
          .meta({
            description:
              'If the <code>Attribute</code> value is <code>Properties</code>, indicates whether a change to this property causes the resource to be recreated. The value can be <code>Never</code>, <code>Always</code>, or <code>Conditionally</code>. To determine the conditions for a <code>Conditionally</code> recreation, see the update behavior for that <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">property</a> in the CloudFormation User Guide.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The field that CloudFormation will change, such as the name of a resource's property, and whether the resource will be recreated.",
  })

export type ResourceTargetDefinition = z.infer<typeof ResourceTargetDefinitionSchema>

export const EvaluationTypeSchema = z.enum(['Static', 'Dynamic'])

export type EvaluationType = z.infer<typeof EvaluationTypeSchema>

export const ChangeSourceSchema = z.enum([
  'ResourceReference',
  'ParameterReference',
  'ResourceAttribute',
  'DirectModification',
  'Automatic',
])

export type ChangeSource = z.infer<typeof ChangeSourceSchema>

export const CausingEntitySchema = z.string()

export type CausingEntity = z.infer<typeof CausingEntitySchema>

export const ResourceChangeDetailSchema = z
  .object({
    Target: z
      .intersection(
        ResourceTargetDefinitionSchema,
        z
          .any()
          .meta({
            description:
              'A <code>ResourceTargetDefinition</code> structure that describes the field that CloudFormation will change and whether the resource will be recreated.',
          }),
      )
      .exactOptional(),
    Evaluation: z
      .intersection(
        EvaluationTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates whether CloudFormation can determine the target value, and whether the target value will change before you execute a change set.</p> <p>For <code>Static</code> evaluations, CloudFormation can determine that the target value will change, and its value. For example, if you directly modify the <code>InstanceType</code> property of an EC2 instance, CloudFormation knows that this property value will change, and its value, so this is a <code>Static</code> evaluation.</p> <p>For <code>Dynamic</code> evaluations, can't determine the target value because it depends on the result of an intrinsic function, such as a <code>Ref</code> or <code>Fn::GetAtt</code> intrinsic function, when the stack is updated. For example, if your template includes a reference to a resource that's conditionally recreated, the value of the reference (the physical ID of the resource) might change, depending on if the resource is recreated. If the resource is recreated, it will have a new physical ID, so all references to that resource will also be updated.</p>",
          }),
      )
      .exactOptional(),
    ChangeSource: z
      .intersection(
        ChangeSourceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The group to which the <code>CausingEntity</code> value belongs. There are five entity groups:</p> <ul> <li> <p> <code>ResourceReference</code> entities are <code>Ref</code> intrinsic functions that refer to resources in the template, such as <code>{ "Ref" : "MyEC2InstanceResource" }</code>.</p> </li> <li> <p> <code>ParameterReference</code> entities are <code>Ref</code> intrinsic functions that get template parameter values, such as <code>{ "Ref" : "MyPasswordParameter" }</code>.</p> </li> <li> <p> <code>ResourceAttribute</code> entities are <code>Fn::GetAtt</code> intrinsic functions that get resource attribute values, such as <code>{ "Fn::GetAtt" : [ "MyEC2InstanceResource", "PublicDnsName" ] }</code>.</p> </li> <li> <p> <code>DirectModification</code> entities are changes that are made directly to the template.</p> </li> <li> <p> <code>Automatic</code> entities are <code>AWS::CloudFormation::Stack</code> resource types, which are also known as nested stacks. If you made no changes to the <code>AWS::CloudFormation::Stack</code> resource, CloudFormation sets the <code>ChangeSource</code> to <code>Automatic</code> because the nested stack\'s template might have changed. Changes to a nested stack\'s template aren\'t visible to CloudFormation until you run an update on the parent stack.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CausingEntity: z
      .intersection(
        CausingEntitySchema,
        z
          .any()
          .meta({
            description:
              "<p>The identity of the entity that triggered this change. This entity is a member of the group that's specified by the <code>ChangeSource</code> field. For example, if you modified the value of the <code>KeyPairName</code> parameter, the <code>CausingEntity</code> is the name of the parameter (<code>KeyPairName</code>).</p> <p>If the <code>ChangeSource</code> value is <code>DirectModification</code>, no value is given for <code>CausingEntity</code>.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'For a resource with <code>Modify</code> as the action, the <code>ResourceChange</code> structure describes the changes CloudFormation will make to that resource.',
  })

export type ResourceChangeDetail = z.infer<typeof ResourceChangeDetailSchema>

export const ResourceChangeDetailsSchema = z.array(ResourceChangeDetailSchema)

export type ResourceChangeDetails = z.infer<typeof ResourceChangeDetailsSchema>

export const TypeHierarchySchema = z.string()

export type TypeHierarchy = z.infer<typeof TypeHierarchySchema>

export const LogicalIdHierarchySchema = z.string()

export type LogicalIdHierarchy = z.infer<typeof LogicalIdHierarchySchema>

export const ModuleInfoSchema = z
  .object({
    TypeHierarchy: z
      .intersection(
        TypeHierarchySchema,
        z
          .any()
          .meta({
            description:
              "<p>A concatenated list of the module type or types containing the resource. Module types are listed starting with the inner-most nested module, and separated by <code>/</code>.</p> <p>In the following example, the resource was created from a module of type <code>AWS::First::Example::MODULE</code>, that's nested inside a parent module of type <code>AWS::Second::Example::MODULE</code>.</p> <p> <code>AWS::First::Example::MODULE/AWS::Second::Example::MODULE</code> </p>",
          }),
      )
      .exactOptional(),
    LogicalIdHierarchy: z
      .intersection(
        LogicalIdHierarchySchema,
        z
          .any()
          .meta({
            description:
              '<p>A concatenated list of the logical IDs of the module or modules containing the resource. Modules are listed starting with the inner-most nested module, and separated by <code>/</code>.</p> <p>In the following example, the resource was created from a module, <code>moduleA</code>, that\'s nested inside a parent module, <code>moduleB</code>.</p> <p> <code>moduleA/moduleB</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/modules.html#module-ref-resources">Referencing resources in a module</a> in the <i>CloudFormation User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.</p> <p>For more information about modules, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/modules.html">Using modules to encapsulate and reuse resource configurations</a> in the <i>CloudFormation User Guide</i>.</p>',
  })

export type ModuleInfo = z.infer<typeof ModuleInfoSchema>

export const ResourceChangeSchema = z
  .object({
    Action: z
      .intersection(
        ChangeActionSchema,
        z
          .any()
          .meta({
            description:
              "The action that CloudFormation takes on the resource, such as <code>Add</code> (adds a new resource), <code>Modify</code> (changes a resource), <code>Remove</code> (deletes a resource), <code>Import</code> (imports a resource), or <code>Dynamic</code> (exact action for the resource can't be determined).",
          }),
      )
      .exactOptional(),
    LogicalResourceId: z
      .intersection(
        LogicalResourceIdSchema,
        z
          .any()
          .meta({
            description: "The resource's logical ID, which is defined in the stack's template.",
          }),
      )
      .exactOptional(),
    PhysicalResourceId: z
      .intersection(
        PhysicalResourceIdSchema,
        z
          .any()
          .meta({
            description:
              "The resource's physical ID (resource name). Resources that you are adding don't have physical IDs because they haven't been created.",
          }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of CloudFormation resource, such as <code>AWS::S3::Bucket</code>.',
          }),
      )
      .exactOptional(),
    Replacement: z
      .intersection(
        ReplacementSchema,
        z
          .any()
          .meta({
            description:
              '<p>For the <code>Modify</code> action, indicates whether CloudFormation will replace the resource by creating a new one and deleting the old one. This value depends on the value of the <code>RequiresRecreation</code> property in the <code>ResourceTargetDefinition</code> structure. For example, if the <code>RequiresRecreation</code> field is <code>Always</code> and the <code>Evaluation</code> field is <code>Static</code>, <code>Replacement</code> is <code>True</code>. If the <code>RequiresRecreation</code> field is <code>Always</code> and the <code>Evaluation</code> field is <code>Dynamic</code>, <code>Replacement</code> is <code>Conditionally</code>.</p> <p>If you have multiple changes with different <code>RequiresRecreation</code> values, the <code>Replacement</code> value depends on the change with the most impact. A <code>RequiresRecreation</code> value of <code>Always</code> has the most impact, followed by <code>Conditionally</code>, and then <code>Never</code>.</p>',
          }),
      )
      .exactOptional(),
    Scope: z
      .intersection(
        ScopeSchema,
        z
          .any()
          .meta({
            description:
              "For the <code>Modify</code> action, indicates which resource attribute is triggering this update, such as a change in the resource attribute's <code>Metadata</code>, <code>Properties</code>, or <code>Tags</code>.",
          }),
      )
      .exactOptional(),
    Details: z
      .intersection(
        ResourceChangeDetailsSchema,
        z
          .any()
          .meta({
            description:
              'For the <code>Modify</code> action, a list of <code>ResourceChangeDetail</code> structures that describes the changes that CloudFormation will make to the resource.',
          }),
      )
      .exactOptional(),
    ChangeSetId: z
      .intersection(
        ChangeSetIdSchema,
        z.any().meta({ description: 'The change set ID of the nested change set.' }),
      )
      .exactOptional(),
    ModuleInfo: z
      .intersection(
        ModuleInfoSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The <code>ResourceChange</code> structure describes the resource and the action that CloudFormation will perform on it if you execute this change set.',
  })

export type ResourceChange = z.infer<typeof ResourceChangeSchema>

export const ChangeSchema = z
  .object({
    Type: z
      .intersection(
        ChangeTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of entity that CloudFormation changes. Currently, the only entity type is <code>Resource</code>.',
          }),
      )
      .exactOptional(),
    HookInvocationCount: z
      .intersection(
        HookInvocationCountSchema,
        z
          .any()
          .meta({
            description:
              'Is either <code>null</code>, if no hooks invoke for the resource, or contains the number of hooks that will invoke for the resource.',
          }),
      )
      .exactOptional(),
    ResourceChange: z
      .intersection(
        ResourceChangeSchema,
        z
          .any()
          .meta({
            description:
              'A <code>ResourceChange</code> structure that describes the resource and action that CloudFormation will perform.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The <code>Change</code> structure describes the changes CloudFormation will perform if you execute the change set.',
  })

export type Change = z.infer<typeof ChangeSchema>

export const ChangesSchema = z.array(ChangeSchema)

export type Changes = z.infer<typeof ChangesSchema>

export const IncludeNestedStacksSchema = z.boolean()

export type IncludeNestedStacks = z.infer<typeof IncludeNestedStacksSchema>

export const OnStackFailureSchema = z.enum(['DO_NOTHING', 'ROLLBACK', 'DELETE'])

export type OnStackFailure = z.infer<typeof OnStackFailureSchema>

export const DescribeChangeSetOutputSchema = z
  .object({
    ChangeSetName: z
      .intersection(
        ChangeSetNameSchema,
        z.any().meta({ description: 'The name of the change set.' }),
      )
      .exactOptional(),
    ChangeSetId: z
      .intersection(
        ChangeSetIdSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the change set.' }),
      )
      .exactOptional(),
    StackId: z
      .intersection(
        StackIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the stack that's associated with the change set.",
          }),
      )
      .exactOptional(),
    StackName: z
      .intersection(
        StackNameSchema,
        z
          .any()
          .meta({ description: "The name of the stack that's associated with the change set." }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'Information about the change set.' }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>Parameter</code> structures that describes the input parameters and their values used to create the change set. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_Parameter.html">Parameter</a> data type.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        CreationTimeSchema,
        z.any().meta({ description: 'The start time when the change set was created, in UTC.' }),
      )
      .exactOptional(),
    ExecutionStatus: z
      .intersection(
        ExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              "If the change set execution status is <code>AVAILABLE</code>, you can execute the change set. If you can't execute the change set, the status indicates why. For example, a change set might be in an <code>UNAVAILABLE</code> state because CloudFormation is still creating it or in an <code>OBSOLETE</code> state because the stack was already updated.",
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ChangeSetStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the change set, such as <code>CREATE_IN_PROGRESS</code>, <code>CREATE_COMPLETE</code>, or <code>FAILED</code>.',
          }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        ChangeSetStatusReasonSchema,
        z
          .any()
          .meta({
            description:
              "A description of the change set's status. For example, if your attempt to create a change set failed, CloudFormation shows the error message.",
          }),
      )
      .exactOptional(),
    NotificationARNs: z
      .intersection(
        NotificationARNsSchema,
        z
          .any()
          .meta({
            description:
              'The ARNs of the Amazon Simple Notification Service (Amazon SNS) topics that will be associated with the stack if you execute the change set.',
          }),
      )
      .exactOptional(),
    RollbackConfiguration: z
      .intersection(
        RollbackConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
          }),
      )
      .exactOptional(),
    Capabilities: z
      .intersection(
        CapabilitiesSchema,
        z
          .any()
          .meta({
            description:
              'If you execute the change set, the list of capabilities that were explicitly acknowledged when the change set was created.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'If you execute the change set, the tags that will be associated with the stack.',
          }),
      )
      .exactOptional(),
    Changes: z
      .intersection(
        ChangesSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>Change</code> structures that describes the resources CloudFormation changes if you execute the change set.',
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
              'If the output exceeds 1 MB, a string that identifies the next page of changes. If there is no additional page, this value is null.',
          }),
      )
      .exactOptional(),
    IncludeNestedStacks: z
      .intersection(
        IncludeNestedStacksSchema,
        z
          .any()
          .meta({
            description:
              'Verifies if <code>IncludeNestedStacks</code> is set to <code>True</code>.',
          }),
      )
      .exactOptional(),
    ParentChangeSetId: z
      .intersection(
        ChangeSetIdSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the change set ID of the parent change set in the current nested change set hierarchy.',
          }),
      )
      .exactOptional(),
    RootChangeSetId: z
      .intersection(
        ChangeSetIdSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the change set ID of the root change set in the current nested change set hierarchy.',
          }),
      )
      .exactOptional(),
    OnStackFailure: z
      .intersection(
        OnStackFailureSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines what action will be taken if stack creation fails. When this parameter is specified, the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation must not be specified. This must be one of these values:</p> <ul> <li> <p> <code>DELETE</code> - Deletes the change set if the stack creation fails. This is only valid when the <code>ChangeSetType</code> parameter is set to <code>CREATE</code>. If the deletion of the stack fails, the status of the stack is <code>DELETE_FAILED</code>.</p> </li> <li> <p> <code>DO_NOTHING</code> - if the stack creation fails, do nothing. This is equivalent to specifying <code>true</code> for the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation.</p> </li> <li> <p> <code>ROLLBACK</code> - if the stack creation fails, roll back the stack. This is equivalent to specifying <code>false</code> for the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for the <a>DescribeChangeSet</a> action.' })

export type DescribeChangeSetOutput = z.infer<typeof DescribeChangeSetOutputSchema>

export const ChangeSetNotFoundExceptionSchema = z.any()

export type ChangeSetNotFoundException = z.infer<typeof ChangeSetNotFoundExceptionSchema>

export const HookInvocationPointSchema = z.literal('PRE_PROVISION')

export type HookInvocationPoint = z.infer<typeof HookInvocationPointSchema>

export const HookFailureModeSchema = z.enum(['FAIL', 'WARN'])

export type HookFailureMode = z.infer<typeof HookFailureModeSchema>

export const HookTypeNameSchema = z.string().min(10).max(196)

export type HookTypeName = z.infer<typeof HookTypeNameSchema>

export const HookTypeVersionIdSchema = z
  .string()
  .regex(/[A-Za-z0-9-]+/)
  .min(1)
  .max(128)

export type HookTypeVersionId = z.infer<typeof HookTypeVersionIdSchema>

export const HookTypeConfigurationVersionIdSchema = z
  .string()
  .regex(/[A-Za-z0-9-]+/)
  .min(1)
  .max(128)

export type HookTypeConfigurationVersionId = z.infer<typeof HookTypeConfigurationVersionIdSchema>

export const HookTargetTypeSchema = z.literal('RESOURCE')

export type HookTargetType = z.infer<typeof HookTargetTypeSchema>

export const HookTargetTypeNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}$/)
  .min(1)
  .max(256)

export type HookTargetTypeName = z.infer<typeof HookTargetTypeNameSchema>

export const ChangeSetHookResourceTargetDetailsSchema = z
  .object({
    LogicalResourceId: z
      .intersection(
        LogicalResourceIdSchema,
        z
          .any()
          .meta({
            description: "The resource's logical ID, which is defined in the stack's template.",
          }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        HookTargetTypeNameSchema,
        z
          .any()
          .meta({
            description:
              'The type of CloudFormation resource, such as <code>AWS::S3::Bucket</code>.',
          }),
      )
      .exactOptional(),
    ResourceAction: z
      .intersection(
        ChangeActionSchema,
        z.any().meta({ description: 'Specifies the action of the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies <code>RESOURCE</code> type target details for activated hooks.' })

export type ChangeSetHookResourceTargetDetails = z.infer<
  typeof ChangeSetHookResourceTargetDetailsSchema
>

export const ChangeSetHookTargetDetailsSchema = z
  .object({
    TargetType: z
      .intersection(HookTargetTypeSchema, z.any().meta({ description: 'The name of the type.' }))
      .exactOptional(),
    ResourceTargetDetails: z
      .intersection(
        ChangeSetHookResourceTargetDetailsSchema,
        z
          .any()
          .meta({ description: 'Required if <code>TargetType</code> is <code>RESOURCE</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies target details for an activated hook.' })

export type ChangeSetHookTargetDetails = z.infer<typeof ChangeSetHookTargetDetailsSchema>

export const ChangeSetHookSchema = z
  .object({
    InvocationPoint: z
      .intersection(
        HookInvocationPointSchema,
        z
          .any()
          .meta({
            description: 'Specifies the points in provisioning logic where a hook is invoked.',
          }),
      )
      .exactOptional(),
    FailureMode: z
      .intersection(
        HookFailureModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify the hook failure mode for non-compliant resources in the followings ways.</p> <ul> <li> <p> <code>FAIL</code> Stops provisioning resources.</p> </li> <li> <p> <code>WARN</code> Allows provisioning to continue with a warning message.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    TypeName: z
      .intersection(
        HookTypeNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The unique name for your hook. Specifies a three-part namespace for your hook, with a recommended pattern of <code>Organization::Service::Hook</code>.</p> <note> <p>The following organization namespaces are reserved and can't be used in your hook type names:</p> <ul> <li> <p> <code>Alexa</code> </p> </li> <li> <p> <code>AMZN</code> </p> </li> <li> <p> <code>Amazon</code> </p> </li> <li> <p> <code>ASK</code> </p> </li> <li> <p> <code>AWS</code> </p> </li> <li> <p> <code>Custom</code> </p> </li> <li> <p> <code>Dev</code> </p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    TypeVersionId: z
      .intersection(
        HookTypeVersionIdSchema,
        z.any().meta({ description: 'The version ID of the type specified.' }),
      )
      .exactOptional(),
    TypeConfigurationVersionId: z
      .intersection(
        HookTypeConfigurationVersionIdSchema,
        z.any().meta({ description: 'The version ID of the type configuration.' }),
      )
      .exactOptional(),
    TargetDetails: z
      .intersection(
        ChangeSetHookTargetDetailsSchema,
        z
          .any()
          .meta({
            description: 'Specifies details about the target that the hook will run against.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the resource, the hook, and the hook version to be invoked.' })

export type ChangeSetHook = z.infer<typeof ChangeSetHookSchema>

export const ChangeSetHooksSchema = z.array(ChangeSetHookSchema)

export type ChangeSetHooks = z.infer<typeof ChangeSetHooksSchema>

export const ChangeSetHooksStatusSchema = z.enum(['PLANNING', 'PLANNED', 'UNAVAILABLE'])

export type ChangeSetHooksStatus = z.infer<typeof ChangeSetHooksStatusSchema>

export const DescribeChangeSetHooksOutputSchema = z.object({
  ChangeSetId: z
    .intersection(
      ChangeSetIdSchema,
      z.any().meta({ description: 'The change set identifier (stack ID).' }),
    )
    .exactOptional(),
  ChangeSetName: z
    .intersection(ChangeSetNameSchema, z.any().meta({ description: 'The change set name.' }))
    .exactOptional(),
  Hooks: z
    .intersection(ChangeSetHooksSchema, z.any().meta({ description: 'List of hook objects.' }))
    .exactOptional(),
  Status: z
    .intersection(
      ChangeSetHooksStatusSchema,
      z.any().meta({ description: 'Provides the status of the change set hook.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'Pagination token, <code>null</code> or empty if no more results.' }),
    )
    .exactOptional(),
  StackId: z
    .intersection(StackIdSchema, z.any().meta({ description: 'The stack identifier (stack ID).' }))
    .exactOptional(),
  StackName: z
    .intersection(StackNameSchema, z.any().meta({ description: 'The stack name.' }))
    .exactOptional(),
})

export type DescribeChangeSetHooksOutput = z.infer<typeof DescribeChangeSetHooksOutputSchema>

export const OrganizationStatusSchema = z.enum(['ENABLED', 'DISABLED', 'DISABLED_PERMANENTLY'])

export type OrganizationStatus = z.infer<typeof OrganizationStatusSchema>

export const DescribeOrganizationsAccessOutputSchema = z.object({
  Status: z
    .intersection(
      OrganizationStatusSchema,
      z.any().meta({ description: 'Presents the status of the <code>OrganizationAccess</code>.' }),
    )
    .exactOptional(),
})

export type DescribeOrganizationsAccessOutput = z.infer<
  typeof DescribeOrganizationsAccessOutputSchema
>

export const PublisherIdSchema = z
  .string()
  .regex(/[0-9a-zA-Z]{12,40}/)
  .min(1)
  .max(40)

export type PublisherId = z.infer<typeof PublisherIdSchema>

export const PublisherStatusSchema = z.enum(['VERIFIED', 'UNVERIFIED'])

export type PublisherStatus = z.infer<typeof PublisherStatusSchema>

export const IdentityProviderSchema = z.enum(['AWS_Marketplace', 'GitHub', 'Bitbucket'])

export type IdentityProvider = z.infer<typeof IdentityProviderSchema>

export const PublisherProfileSchema = z
  .string()
  .regex(/(http:|https:)+[^\s]+[\w]/)
  .max(1024)

export type PublisherProfile = z.infer<typeof PublisherProfileSchema>

export const DescribePublisherOutputSchema = z.object({
  PublisherId: z
    .intersection(
      PublisherIdSchema,
      z.any().meta({ description: 'The ID of the extension publisher.' }),
    )
    .exactOptional(),
  PublisherStatus: z
    .intersection(
      PublisherStatusSchema,
      z
        .any()
        .meta({
          description:
            'Whether the publisher is verified. Currently, all registered publishers are verified.',
        }),
    )
    .exactOptional(),
  IdentityProvider: z
    .intersection(
      IdentityProviderSchema,
      z
        .any()
        .meta({
          description:
            'The type of account used as the identity provider when registering this publisher with CloudFormation.',
        }),
    )
    .exactOptional(),
  PublisherProfile: z
    .intersection(
      PublisherProfileSchema,
      z
        .any()
        .meta({ description: "The URL to the publisher's profile with the identity provider." }),
    )
    .exactOptional(),
})

export type DescribePublisherOutput = z.infer<typeof DescribePublisherOutputSchema>

export const StackDriftDetectionIdSchema = z.string().min(1).max(36)

export type StackDriftDetectionId = z.infer<typeof StackDriftDetectionIdSchema>

export const StackDriftStatusSchema = z.enum(['DRIFTED', 'IN_SYNC', 'UNKNOWN', 'NOT_CHECKED'])

export type StackDriftStatus = z.infer<typeof StackDriftStatusSchema>

export const StackDriftDetectionStatusSchema = z.enum([
  'DETECTION_IN_PROGRESS',
  'DETECTION_FAILED',
  'DETECTION_COMPLETE',
])

export type StackDriftDetectionStatus = z.infer<typeof StackDriftDetectionStatusSchema>

export const StackDriftDetectionStatusReasonSchema = z.string()

export type StackDriftDetectionStatusReason = z.infer<typeof StackDriftDetectionStatusReasonSchema>

export const BoxedIntegerSchema = z.int()

export type BoxedInteger = z.infer<typeof BoxedIntegerSchema>

export const DescribeStackDriftDetectionStatusOutputSchema = z.object({
  StackId: z.intersection(StackIdSchema, z.any().meta({ description: 'The ID of the stack.' })),
  StackDriftDetectionId: z.intersection(
    StackDriftDetectionIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the drift detection results of this operation.</p> <p>CloudFormation generates new results, with a new drift detection ID, each time this operation is run. However, the number of reports CloudFormation retains for any given stack, and for how long, may vary.</p>',
      }),
  ),
  StackDriftStatus: z
    .intersection(
      StackDriftStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>Status of the stack's actual configuration compared to its expected configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from its expected template configuration. A stack is considered to have drifted if one or more of its resources have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack differs from its expected template configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  DetectionStatus: z.intersection(
    StackDriftDetectionStatusSchema,
    z
      .any()
      .meta({
        description:
          "<p>The status of the stack drift detection operation.</p> <ul> <li> <p> <code>DETECTION_COMPLETE</code>: The stack drift detection operation has successfully completed for all resources in the stack that support drift detection. (Resources that don't currently support stack detection remain unchecked.)</p> <p>If you specified logical resource IDs for CloudFormation to use as a filter for the stack drift detection operation, only the resources with those logical IDs are checked for drift.</p> </li> <li> <p> <code>DETECTION_FAILED</code>: The stack drift detection operation has failed for at least one resource in the stack. Results will be available for resources on which CloudFormation successfully completed drift detection.</p> </li> <li> <p> <code>DETECTION_IN_PROGRESS</code>: The stack drift detection operation is currently in progress.</p> </li> </ul>",
      }),
  ),
  DetectionStatusReason: z
    .intersection(
      StackDriftDetectionStatusReasonSchema,
      z
        .any()
        .meta({
          description: 'The reason the stack drift detection operation has its current status.',
        }),
    )
    .exactOptional(),
  DriftedStackResourceCount: z
    .intersection(
      BoxedIntegerSchema,
      z
        .any()
        .meta({
          description:
            'Total number of stack resources that have drifted. This is NULL until the drift detection operation reaches a status of <code>DETECTION_COMPLETE</code>. This value will be 0 for stacks whose drift status is <code>IN_SYNC</code>.',
        }),
    )
    .exactOptional(),
  Timestamp: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({ description: 'Time at which the stack drift detection operation was initiated.' }),
  ),
})

export type DescribeStackDriftDetectionStatusOutput = z.infer<
  typeof DescribeStackDriftDetectionStatusOutputSchema
>

export const EventIdSchema = z.string()

export type EventId = z.infer<typeof EventIdSchema>

export const ResourceStatusSchema = z.enum([
  'CREATE_IN_PROGRESS',
  'CREATE_FAILED',
  'CREATE_COMPLETE',
  'DELETE_IN_PROGRESS',
  'DELETE_FAILED',
  'DELETE_COMPLETE',
  'DELETE_SKIPPED',
  'UPDATE_IN_PROGRESS',
  'UPDATE_FAILED',
  'UPDATE_COMPLETE',
  'IMPORT_FAILED',
  'IMPORT_COMPLETE',
  'IMPORT_IN_PROGRESS',
  'IMPORT_ROLLBACK_IN_PROGRESS',
  'IMPORT_ROLLBACK_FAILED',
  'IMPORT_ROLLBACK_COMPLETE',
  'UPDATE_ROLLBACK_IN_PROGRESS',
  'UPDATE_ROLLBACK_COMPLETE',
  'UPDATE_ROLLBACK_FAILED',
  'ROLLBACK_IN_PROGRESS',
  'ROLLBACK_COMPLETE',
  'ROLLBACK_FAILED',
])

export type ResourceStatus = z.infer<typeof ResourceStatusSchema>

export const ResourceStatusReasonSchema = z.string()

export type ResourceStatusReason = z.infer<typeof ResourceStatusReasonSchema>

export const ResourcePropertiesSchema = z.string()

export type ResourceProperties = z.infer<typeof ResourcePropertiesSchema>

export const HookTypeSchema = z.string().min(1).max(255)

export type HookType = z.infer<typeof HookTypeSchema>

export const HookStatusSchema = z.enum([
  'HOOK_IN_PROGRESS',
  'HOOK_COMPLETE_SUCCEEDED',
  'HOOK_COMPLETE_FAILED',
  'HOOK_FAILED',
])

export type HookStatus = z.infer<typeof HookStatusSchema>

export const HookStatusReasonSchema = z.string().min(1).max(1024)

export type HookStatusReason = z.infer<typeof HookStatusReasonSchema>

export const StackEventSchema = z
  .object({
    StackId: z.intersection(
      StackIdSchema,
      z.any().meta({ description: 'The unique ID name of the instance of the stack.' }),
    ),
    EventId: z.intersection(
      EventIdSchema,
      z.any().meta({ description: 'The unique ID of this event.' }),
    ),
    StackName: z.intersection(
      StackNameSchema,
      z.any().meta({ description: 'The name associated with a stack.' }),
    ),
    LogicalResourceId: z
      .intersection(
        LogicalResourceIdSchema,
        z
          .any()
          .meta({ description: 'The logical name of the resource specified in the template.' }),
      )
      .exactOptional(),
    PhysicalResourceId: z
      .intersection(
        PhysicalResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The name or unique identifier associated with the physical instance of the resource.',
          }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'Type of resource. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.)',
          }),
      )
      .exactOptional(),
    Timestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'Time the status was updated.' }),
    ),
    ResourceStatus: z
      .intersection(
        ResourceStatusSchema,
        z.any().meta({ description: 'Current status of the resource.' }),
      )
      .exactOptional(),
    ResourceStatusReason: z
      .intersection(
        ResourceStatusReasonSchema,
        z.any().meta({ description: 'Success/failure message associated with the resource.' }),
      )
      .exactOptional(),
    ResourceProperties: z
      .intersection(
        ResourcePropertiesSchema,
        z.any().meta({ description: 'BLOB of the properties used to create the resource.' }),
      )
      .exactOptional(),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>The token passed to the operation that generated this event.</p> <p>All events triggered by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>',
          }),
      )
      .exactOptional(),
    HookType: z
      .intersection(HookTypeSchema, z.any().meta({ description: 'The name of the hook.' }))
      .exactOptional(),
    HookStatus: z
      .intersection(
        HookStatusSchema,
        z.any().meta({ description: 'Provides the status of the change set hook.' }),
      )
      .exactOptional(),
    HookStatusReason: z
      .intersection(
        HookStatusReasonSchema,
        z.any().meta({ description: 'Provides the reason for the hook status.' }),
      )
      .exactOptional(),
    HookInvocationPoint: z
      .intersection(
        HookInvocationPointSchema,
        z
          .any()
          .meta({
            description:
              'Invocation points are points in provisioning logic where hooks are initiated.',
          }),
      )
      .exactOptional(),
    HookFailureMode: z
      .intersection(
        HookFailureModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify the hook failure mode for non-compliant resources in the followings ways.</p> <ul> <li> <p> <code>FAIL</code> Stops provisioning resources.</p> </li> <li> <p> <code>WARN</code> Allows provisioning to continue with a warning message.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The StackEvent data type.' })

export type StackEvent = z.infer<typeof StackEventSchema>

export const StackEventsSchema = z.array(StackEventSchema)

export type StackEvents = z.infer<typeof StackEventsSchema>

export const DescribeStackEventsOutputSchema = z
  .object({
    StackEvents: z
      .intersection(
        StackEventsSchema,
        z.any().meta({ description: 'A list of <code>StackEvents</code> structures.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the output exceeds 1 MB in size, a string that identifies the next page of events. If no additional page exists, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for a <a>DescribeStackEvents</a> action.' })

export type DescribeStackEventsOutput = z.infer<typeof DescribeStackEventsOutputSchema>

export const StackInstanceStatusSchema = z.enum(['CURRENT', 'OUTDATED', 'INOPERABLE'])

export type StackInstanceStatus = z.infer<typeof StackInstanceStatusSchema>

export const StackInstanceDetailedStatusSchema = z.enum([
  'PENDING',
  'RUNNING',
  'SUCCEEDED',
  'FAILED',
  'CANCELLED',
  'INOPERABLE',
  'SKIPPED_SUSPENDED_ACCOUNT',
])

export type StackInstanceDetailedStatus = z.infer<typeof StackInstanceDetailedStatusSchema>

export const StackInstanceComprehensiveStatusSchema = z
  .object({
    DetailedStatus: z
      .intersection(
        StackInstanceDetailedStatusSchema,
        z
          .any()
          .meta({
            description:
              '<ul> <li> <p> <code>CANCELLED</code>: The operation in the specified account and Region has been canceled. This is either because a user has stopped the stack set operation, or because the failure tolerance of the stack set operation has been exceeded.</p> </li> <li> <p> <code>FAILED</code>: The operation in the specified account and Region failed. If the stack set operation fails in enough accounts within a Region, the failure tolerance for the stack set operation as a whole might be exceeded.</p> </li> <li> <p> <code>INOPERABLE</code>: A <code>DeleteStackInstances</code> operation has failed and left the stack in an unstable state. Stacks in this state are excluded from further <code>UpdateStackSet</code> operations. You might need to perform a <code>DeleteStackInstances</code> operation, with <code>RetainStacks</code> set to <code>true</code>, to delete the stack instance, and then delete the stack manually.</p> </li> <li> <p> <code>PENDING</code>: The operation in the specified account and Region has yet to start.</p> </li> <li> <p> <code>RUNNING</code>: The operation in the specified account and Region is currently in progress.</p> </li> <li> <p> <code>SKIPPED_SUSPENDED_ACCOUNT</code>: The operation in the specified account and Region has been skipped because the account was suspended at the time of the operation.</p> </li> <li> <p> <code>SUCCEEDED</code>: The operation in the specified account and Region completed successfully.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The detailed status of the stack instance.' })

export type StackInstanceComprehensiveStatus = z.infer<
  typeof StackInstanceComprehensiveStatusSchema
>

export const ReasonSchema = z.string()

export type Reason = z.infer<typeof ReasonSchema>

export const StackInstanceSchema = z
  .object({
    StackSetId: z
      .intersection(
        StackSetIdSchema,
        z
          .any()
          .meta({
            description:
              'The name or unique ID of the stack set that the stack instance is associated with.',
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon Web Services Region that the stack instance is associated with.',
          }),
      )
      .exactOptional(),
    Account: z
      .intersection(
        AccountSchema,
        z
          .any()
          .meta({
            description:
              '[Self-managed permissions] The name of the Amazon Web Services account that the stack instance is associated with.',
          }),
      )
      .exactOptional(),
    StackId: z
      .intersection(StackIdSchema, z.any().meta({ description: 'The ID of the stack instance.' }))
      .exactOptional(),
    ParameterOverrides: z
      .intersection(
        ParametersSchema,
        z
          .any()
          .meta({
            description:
              'A list of parameters from the stack set template whose values have been overridden in this stack instance.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StackInstanceStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the stack instance, in terms of its synchronization with its associated stack set.</p> <ul> <li> <p> <code>INOPERABLE</code>: A <code>DeleteStackInstances</code> operation has failed and left the stack in an unstable state. Stacks in this state are excluded from further <code>UpdateStackSet</code> operations. You might need to perform a <code>DeleteStackInstances</code> operation, with <code>RetainStacks</code> set to <code>true</code>, to delete the stack instance, and then delete the stack manually.</p> </li> <li> <p> <code>OUTDATED</code>: The stack isn't currently up to date with the stack set because:</p> <ul> <li> <p>The associated stack failed during a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation.</p> </li> <li> <p>The stack was part of a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation that failed or was stopped before the stack was created or updated.</p> </li> </ul> </li> <li> <p> <code>CURRENT</code>: The stack is currently up to date with the stack set.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    StackInstanceStatus: z
      .intersection(
        StackInstanceComprehensiveStatusSchema,
        z.any().meta({ description: 'The detailed status of the stack instance.' }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        ReasonSchema,
        z
          .any()
          .meta({
            description:
              "The explanation for the specific status code that's assigned to this stack instance.",
          }),
      )
      .exactOptional(),
    OrganizationalUnitId: z
      .intersection(
        OrganizationalUnitIdSchema,
        z
          .any()
          .meta({
            description:
              '[Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you specified for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html">DeploymentTargets</a>.',
          }),
      )
      .exactOptional(),
    DriftStatus: z
      .intersection(
        StackDriftStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>Status of the stack instance's actual configuration compared to the expected template and parameter configuration of the stack set to which it belongs.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from the expected template and parameter configuration of the stack set to which it belongs. A stack instance is considered to have drifted if one or more of the resources in the associated stack have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack instance differs from its expected stack set configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack instance's actual configuration matches its expected stack set configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    LastDriftCheckTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "Most recent time when CloudFormation performed a drift detection operation on the stack instance. This value will be <code>NULL</code> for any stack instance on which drift detection hasn't yet been performed.",
          }),
      )
      .exactOptional(),
    LastOperationId: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              'The last unique ID of a StackSet operation performed on a stack instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An CloudFormation stack, in a specific account and Region, that's part of a stack set operation. A stack instance is a reference to an attempted or actual stack in a given account within a given Region. A stack instance can exist without a stack—for example, if the stack couldn't be created for some reason. A stack instance is associated with only one stack set. Each stack instance contains the ID of its associated stack set, in addition to the ID of the actual stack and the stack status.",
  })

export type StackInstance = z.infer<typeof StackInstanceSchema>

export const DescribeStackInstanceOutputSchema = z.object({
  StackInstance: z
    .intersection(
      StackInstanceSchema,
      z
        .any()
        .meta({ description: 'The stack instance that matches the specified request parameters.' }),
    )
    .exactOptional(),
})

export type DescribeStackInstanceOutput = z.infer<typeof DescribeStackInstanceOutputSchema>

export const StackInstanceNotFoundExceptionSchema = z.any()

export type StackInstanceNotFoundException = z.infer<typeof StackInstanceNotFoundExceptionSchema>

export const MetadataSchema = z.string()

export type Metadata = z.infer<typeof MetadataSchema>

export const StackResourceDriftStatusSchema = z.enum([
  'IN_SYNC',
  'MODIFIED',
  'DELETED',
  'NOT_CHECKED',
])

export type StackResourceDriftStatus = z.infer<typeof StackResourceDriftStatusSchema>

export const StackResourceDriftInformationSchema = z
  .object({
    StackResourceDriftStatus: z.intersection(
      StackResourceDriftStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>Status of the resource\'s actual configuration compared to its expected configuration</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected configuration in that it has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: The resource differs from its expected configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation has not checked if the resource differs from its expected configuration.</p> <p>Any resources that do not currently support drift detection have a status of <code>NOT_CHECKED</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource\'s actual configuration matches its expected configuration.</p> </li> </ul>',
        }),
    ),
    LastCheckTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'When CloudFormation last checked if the resource had drifted from its expected configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Contains information about whether the resource's actual configuration differs, or has <i>drifted</i>, from its expected configuration.",
  })

export type StackResourceDriftInformation = z.infer<typeof StackResourceDriftInformationSchema>

export const StackResourceDetailSchema = z
  .object({
    StackName: z
      .intersection(
        StackNameSchema,
        z.any().meta({ description: 'The name associated with the stack.' }),
      )
      .exactOptional(),
    StackId: z
      .intersection(StackIdSchema, z.any().meta({ description: 'Unique identifier of the stack.' }))
      .exactOptional(),
    LogicalResourceId: z.intersection(
      LogicalResourceIdSchema,
      z.any().meta({ description: 'The logical name of the resource specified in the template.' }),
    ),
    PhysicalResourceId: z
      .intersection(
        PhysicalResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.',
          }),
      )
      .exactOptional(),
    ResourceType: z.intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'Type of resource. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.',
        }),
    ),
    LastUpdatedTimestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'Time the status was updated.' }),
    ),
    ResourceStatus: z.intersection(
      ResourceStatusSchema,
      z.any().meta({ description: 'Current status of the resource.' }),
    ),
    ResourceStatusReason: z
      .intersection(
        ResourceStatusReasonSchema,
        z.any().meta({ description: 'Success/failure message associated with the resource.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'User defined description associated with the resource.' }),
      )
      .exactOptional(),
    Metadata: z
      .intersection(
        MetadataSchema,
        z
          .any()
          .meta({
            description:
              'The content of the <code>Metadata</code> attribute declared for the resource. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-metadata.html">Metadata Attribute</a> in the CloudFormation User Guide.',
          }),
      )
      .exactOptional(),
    DriftInformation: z
      .intersection(
        StackResourceDriftInformationSchema,
        z
          .any()
          .meta({
            description:
              'Information about whether the resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
          }),
      )
      .exactOptional(),
    ModuleInfo: z
      .intersection(
        ModuleInfoSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains detailed information about the specified stack resource.' })

export type StackResourceDetail = z.infer<typeof StackResourceDetailSchema>

export const DescribeStackResourceOutputSchema = z
  .object({
    StackResourceDetail: z
      .intersection(
        StackResourceDetailSchema,
        z
          .any()
          .meta({
            description:
              'A <code>StackResourceDetail</code> structure containing the description of the specified resource in the specified stack.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for a <a>DescribeStackResource</a> action.' })

export type DescribeStackResourceOutput = z.infer<typeof DescribeStackResourceOutputSchema>

export const KeySchema = z.string()

export type Key = z.infer<typeof KeySchema>

export const ValueSchema = z.string()

export type Value = z.infer<typeof ValueSchema>

export const PhysicalResourceIdContextKeyValuePairSchema = z
  .object({
    Key: z.intersection(KeySchema, z.any().meta({ description: 'The resource context key.' })),
    Value: z.intersection(
      ValueSchema,
      z.any().meta({ description: 'The resource context value.' }),
    ),
  })
  .meta({
    description:
      "Context information that enables CloudFormation to uniquely identify a resource. CloudFormation uses context key-value pairs in cases where a resource's logical and physical IDs aren't enough to uniquely identify that resource. Each context key-value pair specifies a resource that contains the targeted resource.",
  })

export type PhysicalResourceIdContextKeyValuePair = z.infer<
  typeof PhysicalResourceIdContextKeyValuePairSchema
>

export const PhysicalResourceIdContextSchema = z
  .array(PhysicalResourceIdContextKeyValuePairSchema)
  .max(5)

export type PhysicalResourceIdContext = z.infer<typeof PhysicalResourceIdContextSchema>

export const PropertiesSchema = z.string()

export type Properties = z.infer<typeof PropertiesSchema>

export const PropertyPathSchema = z.string()

export type PropertyPath = z.infer<typeof PropertyPathSchema>

export const PropertyValueSchema = z.string()

export type PropertyValue = z.infer<typeof PropertyValueSchema>

export const DifferenceTypeSchema = z.enum(['ADD', 'REMOVE', 'NOT_EQUAL'])

export type DifferenceType = z.infer<typeof DifferenceTypeSchema>

export const PropertyDifferenceSchema = z
  .object({
    PropertyPath: z.intersection(
      PropertyPathSchema,
      z.any().meta({ description: 'The fully-qualified path to the resource property.' }),
    ),
    ExpectedValue: z.intersection(
      PropertyValueSchema,
      z
        .any()
        .meta({
          description:
            'The expected property value of the resource property, as defined in the stack template and any values specified as template parameters.',
        }),
    ),
    ActualValue: z.intersection(
      PropertyValueSchema,
      z.any().meta({ description: 'The actual property value of the resource property.' }),
    ),
    DifferenceType: z.intersection(
      DifferenceTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The type of property difference.</p> <ul> <li> <p> <code>ADD</code>: A value has been added to a resource property that's an array or list data type.</p> </li> <li> <p> <code>REMOVE</code>: The property has been removed from the current resource configuration.</p> </li> <li> <p> <code>NOT_EQUAL</code>: The current property value differs from its expected value (as defined in the stack template and any values specified as template parameters).</p> </li> </ul>",
        }),
    ),
  })
  .meta({
    description:
      'Information about a resource property whose actual value differs from its expected value, as defined in the stack template and any values specified as template parameters. These will be present only for resources whose <code>StackResourceDriftStatus</code> is <code>MODIFIED</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
  })

export type PropertyDifference = z.infer<typeof PropertyDifferenceSchema>

export const PropertyDifferencesSchema = z.array(PropertyDifferenceSchema)

export type PropertyDifferences = z.infer<typeof PropertyDifferencesSchema>

export const StackResourceDriftSchema = z
  .object({
    StackId: z.intersection(StackIdSchema, z.any().meta({ description: 'The ID of the stack.' })),
    LogicalResourceId: z.intersection(
      LogicalResourceIdSchema,
      z.any().meta({ description: 'The logical name of the resource specified in the template.' }),
    ),
    PhysicalResourceId: z
      .intersection(
        PhysicalResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.',
          }),
      )
      .exactOptional(),
    PhysicalResourceIdContext: z
      .intersection(
        PhysicalResourceIdContextSchema,
        z
          .any()
          .meta({
            description:
              "Context information that enables CloudFormation to uniquely identify a resource. CloudFormation uses context key-value pairs in cases where a resource's logical and physical IDs aren't enough to uniquely identify that resource. Each context key-value pair specifies a unique resource that contains the targeted resource.",
          }),
      )
      .exactOptional(),
    ResourceType: z.intersection(
      ResourceTypeSchema,
      z.any().meta({ description: 'The type of the resource.' }),
    ),
    ExpectedProperties: z
      .intersection(
        PropertiesSchema,
        z
          .any()
          .meta({
            description:
              '<p>A JSON structure containing the expected property values of the stack resource, as defined in the stack template and any values specified as template parameters.</p> <p>For resources whose <code>StackResourceDriftStatus</code> is <code>DELETED</code>, this structure will not be present.</p>',
          }),
      )
      .exactOptional(),
    ActualProperties: z
      .intersection(
        PropertiesSchema,
        z
          .any()
          .meta({
            description:
              '<p>A JSON structure containing the actual property values of the stack resource.</p> <p>For resources whose <code>StackResourceDriftStatus</code> is <code>DELETED</code>, this structure will not be present.</p>',
          }),
      )
      .exactOptional(),
    PropertyDifferences: z
      .intersection(
        PropertyDifferencesSchema,
        z
          .any()
          .meta({
            description:
              'A collection of the resource properties whose actual values differ from their expected values. These will be present only for resources whose <code>StackResourceDriftStatus</code> is <code>MODIFIED</code>.',
          }),
      )
      .exactOptional(),
    StackResourceDriftStatus: z.intersection(
      StackResourceDriftStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>Status of the resource's actual configuration compared to its expected configuration.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration because the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected values (as defined in the stack template and any values specified as template parameters).</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation does not currently return this value.</p> </li> </ul>",
        }),
    ),
    Timestamp: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'Time at which CloudFormation performed drift detection on the stack resource.',
        }),
    ),
    ModuleInfo: z
      .intersection(
        ModuleInfoSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the drift information for a resource that has been checked for drift. This includes actual and expected property values for resources in which CloudFormation has detected drift. Only resource properties explicitly defined in the stack template are checked for drift. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Resources that don\'t currently support drift detection can\'t be checked. For a list of resources that support drift detection, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p> <p>Use <a>DetectStackResourceDrift</a> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all resources in a given stack that support drift detection.</p>',
  })

export type StackResourceDrift = z.infer<typeof StackResourceDriftSchema>

export const StackResourceDriftsSchema = z.array(StackResourceDriftSchema)

export type StackResourceDrifts = z.infer<typeof StackResourceDriftsSchema>

export const DescribeStackResourceDriftsOutputSchema = z.object({
  StackResourceDrifts: z.intersection(
    StackResourceDriftsSchema,
    z
      .any()
      .meta({
        description:
          "<p>Drift information for the resources that have been checked for drift in the specified stack. This includes actual and expected configuration values for resources where CloudFormation detects drift.</p> <p>For a given stack, there will be one <code>StackResourceDrift</code> for each stack resource that has been checked for drift. Resources that haven't yet been checked for drift aren't included. Resources that do not currently support drift detection aren't checked, and so not included. For a list of resources that support drift detection, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html\">Resources that Support Drift Detection</a>.</p>",
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the request doesn't return all the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>DescribeStackResourceDrifts</code> again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        }),
    )
    .exactOptional(),
})

export type DescribeStackResourceDriftsOutput = z.infer<
  typeof DescribeStackResourceDriftsOutputSchema
>

export const StackResourceSchema = z
  .object({
    StackName: z
      .intersection(
        StackNameSchema,
        z.any().meta({ description: 'The name associated with the stack.' }),
      )
      .exactOptional(),
    StackId: z
      .intersection(StackIdSchema, z.any().meta({ description: 'Unique identifier of the stack.' }))
      .exactOptional(),
    LogicalResourceId: z.intersection(
      LogicalResourceIdSchema,
      z.any().meta({ description: 'The logical name of the resource specified in the template.' }),
    ),
    PhysicalResourceId: z
      .intersection(
        PhysicalResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.',
          }),
      )
      .exactOptional(),
    ResourceType: z.intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'Type of resource. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.',
        }),
    ),
    Timestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'Time the status was updated.' }),
    ),
    ResourceStatus: z.intersection(
      ResourceStatusSchema,
      z.any().meta({ description: 'Current status of the resource.' }),
    ),
    ResourceStatusReason: z
      .intersection(
        ResourceStatusReasonSchema,
        z.any().meta({ description: 'Success/failure message associated with the resource.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'User defined description associated with the resource.' }),
      )
      .exactOptional(),
    DriftInformation: z
      .intersection(
        StackResourceDriftInformationSchema,
        z
          .any()
          .meta({
            description:
              'Information about whether the resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
          }),
      )
      .exactOptional(),
    ModuleInfo: z
      .intersection(
        ModuleInfoSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The StackResource data type.' })

export type StackResource = z.infer<typeof StackResourceSchema>

export const StackResourcesSchema = z.array(StackResourceSchema)

export type StackResources = z.infer<typeof StackResourcesSchema>

export const DescribeStackResourcesOutputSchema = z
  .object({
    StackResources: z
      .intersection(
        StackResourcesSchema,
        z.any().meta({ description: 'A list of <code>StackResource</code> structures.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for a <a>DescribeStackResources</a> action.' })

export type DescribeStackResourcesOutput = z.infer<typeof DescribeStackResourcesOutputSchema>

export const StackSetNameSchema = z.string()

export type StackSetName = z.infer<typeof StackSetNameSchema>

export const StackSetStatusSchema = z.enum(['ACTIVE', 'DELETED'])

export type StackSetStatus = z.infer<typeof StackSetStatusSchema>

export const TemplateBodySchema = z.string().min(1)

export type TemplateBody = z.infer<typeof TemplateBodySchema>

export const StackSetARNSchema = z.string()

export type StackSetARN = z.infer<typeof StackSetARNSchema>

export const RoleARNSchema = z.string().min(20).max(2048)

export type RoleARN = z.infer<typeof RoleARNSchema>

export const ExecutionRoleNameSchema = z
  .string()
  .regex(/[a-zA-Z_0-9+=,.@-]+/)
  .min(1)
  .max(64)

export type ExecutionRoleName = z.infer<typeof ExecutionRoleNameSchema>

export const StackSetDriftStatusSchema = z.enum(['DRIFTED', 'IN_SYNC', 'NOT_CHECKED'])

export type StackSetDriftStatus = z.infer<typeof StackSetDriftStatusSchema>

export const StackSetDriftDetectionStatusSchema = z.enum([
  'COMPLETED',
  'FAILED',
  'PARTIAL_SUCCESS',
  'IN_PROGRESS',
  'STOPPED',
])

export type StackSetDriftDetectionStatus = z.infer<typeof StackSetDriftDetectionStatusSchema>

export const TotalStackInstancesCountSchema = z.int().min(0)

export type TotalStackInstancesCount = z.infer<typeof TotalStackInstancesCountSchema>

export const DriftedStackInstancesCountSchema = z.int().min(0)

export type DriftedStackInstancesCount = z.infer<typeof DriftedStackInstancesCountSchema>

export const InSyncStackInstancesCountSchema = z.int().min(0)

export type InSyncStackInstancesCount = z.infer<typeof InSyncStackInstancesCountSchema>

export const InProgressStackInstancesCountSchema = z.int().min(0)

export type InProgressStackInstancesCount = z.infer<typeof InProgressStackInstancesCountSchema>

export const FailedStackInstancesCountSchema = z.int().min(0)

export type FailedStackInstancesCount = z.infer<typeof FailedStackInstancesCountSchema>

export const StackSetDriftDetectionDetailsSchema = z
  .object({
    DriftStatus: z
      .intersection(
        StackSetDriftStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>Status of the stack set's actual configuration compared to its expected template and parameter configuration. A stack set is considered to have drifted if one or more of its stack instances have drifted from their expected template and parameter configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: One or more of the stack instances belonging to the stack set stack differs from the expected template and parameter configuration. A stack instance is considered to have drifted if one or more of the resources in the associated stack have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked the stack set for drift.</p> </li> <li> <p> <code>IN_SYNC</code>: All of the stack instances belonging to the stack set stack match from the expected template and parameter configuration.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    DriftDetectionStatus: z
      .intersection(
        StackSetDriftDetectionStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the stack set drift detection operation.</p> <ul> <li> <p> <code>COMPLETED</code>: The drift detection operation completed without failing on any stack instances.</p> </li> <li> <p> <code>FAILED</code>: The drift detection operation exceeded the specified failure tolerance.</p> </li> <li> <p> <code>PARTIAL_SUCCESS</code>: The drift detection operation completed without exceeding the failure tolerance for the operation.</p> </li> <li> <p> <code>IN_PROGRESS</code>: The drift detection operation is currently being performed.</p> </li> <li> <p> <code>STOPPED</code>: The user has canceled the drift detection operation.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LastDriftCheckTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "Most recent time when CloudFormation performed a drift detection operation on the stack set. This value will be <code>NULL</code> for any stack set on which drift detection hasn't yet been performed.",
          }),
      )
      .exactOptional(),
    TotalStackInstancesCount: z
      .intersection(
        TotalStackInstancesCountSchema,
        z
          .any()
          .meta({
            description:
              '<p>The total number of stack instances belonging to this stack set.</p> <p>The total number of stack instances is equal to the total of:</p> <ul> <li> <p>Stack instances that match the stack set configuration.</p> </li> <li> <p>Stack instances that have drifted from the stack set configuration.</p> </li> <li> <p>Stack instances where the drift detection operation has failed.</p> </li> <li> <p>Stack instances currently being checked for drift.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DriftedStackInstancesCount: z
      .intersection(
        DriftedStackInstancesCountSchema,
        z
          .any()
          .meta({
            description:
              "The number of stack instances that have drifted from the expected template and parameter configuration of the stack set. A stack instance is considered to have drifted if one or more of the resources in the associated stack don't match their expected configuration.",
          }),
      )
      .exactOptional(),
    InSyncStackInstancesCount: z
      .intersection(
        InSyncStackInstancesCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of stack instances which match the expected template and parameter configuration of the stack set.',
          }),
      )
      .exactOptional(),
    InProgressStackInstancesCount: z
      .intersection(
        InProgressStackInstancesCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of stack instances that are currently being checked for drift.',
          }),
      )
      .exactOptional(),
    FailedStackInstancesCount: z
      .intersection(
        FailedStackInstancesCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of stack instances for which the drift detection operation failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Detailed information about the drift status of the stack set.</p> <p>For stack sets, contains information about the last <i>completed</i> drift operation performed on the stack set. Information about drift operations in-progress isn\'t included.</p> <p>For stack set operations, includes information about drift operations currently being performed on the stack set.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html">Detecting unmanaged changes in stack sets</a> in the <i>CloudFormation User Guide</i>.</p>',
  })

export type StackSetDriftDetectionDetails = z.infer<typeof StackSetDriftDetectionDetailsSchema>

export const AutoDeploymentSchema = z
  .object({
    Enabled: z
      .intersection(
        AutoDeploymentNullableSchema,
        z
          .any()
          .meta({
            description:
              'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
          }),
      )
      .exactOptional(),
    RetainStacksOnAccountRemoval: z
      .intersection(
        RetainStacksOnAccountRemovalNullableSchema,
        z
          .any()
          .meta({
            description:
              'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
  })

export type AutoDeployment = z.infer<typeof AutoDeploymentSchema>

export const PermissionModelsSchema = z.enum(['SERVICE_MANAGED', 'SELF_MANAGED'])

export type PermissionModels = z.infer<typeof PermissionModelsSchema>

export const ManagedExecutionSchema = z
  .object({
    Active: z
      .intersection(
        ManagedExecutionNullableSchema,
        z
          .any()
          .meta({
            description:
              "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
  })

export type ManagedExecution = z.infer<typeof ManagedExecutionSchema>

export const StackSetSchema = z
  .object({
    StackSetName: z
      .intersection(
        StackSetNameSchema,
        z.any().meta({ description: "The name that's associated with the stack set." }),
      )
      .exactOptional(),
    StackSetId: z
      .intersection(StackSetIdSchema, z.any().meta({ description: 'The ID of the stack set.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'A description of the stack set that you specify when the stack set is created or updated.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StackSetStatusSchema,
        z.any().meta({ description: 'The status of the stack set.' }),
      )
      .exactOptional(),
    TemplateBody: z
      .intersection(
        TemplateBodySchema,
        z
          .any()
          .meta({
            description:
              'The structure that contains the body of the template that was used to create or update the stack set.',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersSchema,
        z.any().meta({ description: 'A list of input parameters for a stack set.' }),
      )
      .exactOptional(),
    Capabilities: z
      .intersection(
        CapabilitiesSchema,
        z
          .any()
          .meta({
            description:
              'The capabilities that are allowed in the stack set. Some stack set templates might include resources that can affect permissions in your Amazon Web Services account—for example, by creating new Identity and Access Management (IAM) users. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates.</a> ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags that specify information about the stack set. A maximum number of 50 tags can be specified.',
          }),
      )
      .exactOptional(),
    StackSetARN: z
      .intersection(
        StackSetARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the stack set.' }),
      )
      .exactOptional(),
    AdministrationRoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the IAM role used to create or update the stack set.</p> <p>Use customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/stacksets-prereqs.html">Prerequisites: Granting Permissions for Stack Set Operations</a> in the <i>CloudFormation User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ExecutionRoleName: z
      .intersection(
        ExecutionRoleNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the IAM execution role used to create or update the stack set.</p> <p>Use customized execution roles to control which stack resources users and groups can include in their stack sets.</p>',
          }),
      )
      .exactOptional(),
    StackSetDriftDetectionDetails: z
      .intersection(
        StackSetDriftDetectionDetailsSchema,
        z
          .any()
          .meta({
            description:
              "<p>Detailed information about the drift status of the stack set.</p> <p>For stack sets, contains information about the last <i>completed</i> drift operation performed on the stack set. Information about drift operations currently in progress isn't included.</p>",
          }),
      )
      .exactOptional(),
    AutoDeployment: z
      .intersection(
        AutoDeploymentSchema,
        z
          .any()
          .meta({
            description:
              '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
          }),
      )
      .exactOptional(),
    PermissionModel: z
      .intersection(
        PermissionModelsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes how the IAM roles required for stack set operations are created.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    OrganizationalUnitIds: z
      .intersection(
        OrganizationalUnitIdListSchema,
        z
          .any()
          .meta({
            description:
              '[Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you specified for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html">DeploymentTargets</a>.',
          }),
      )
      .exactOptional(),
    ManagedExecution: z
      .intersection(
        ManagedExecutionSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
          }),
      )
      .exactOptional(),
    Regions: z
      .intersection(
        RegionListSchema,
        z
          .any()
          .meta({
            description:
              'Returns a list of all Amazon Web Services Regions the given StackSet has stack instances deployed in. The Amazon Web Services Regions list output is in no particular order.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure that contains information about a stack set. A stack set enables you to provision stacks into Amazon Web Services accounts and across Regions by using a single CloudFormation template. In the stack set, you specify the template to use, in addition to any parameters and capabilities that the template requires.',
  })

export type StackSet = z.infer<typeof StackSetSchema>

export const DescribeStackSetOutputSchema = z.object({
  StackSet: z
    .intersection(StackSetSchema, z.any().meta({ description: 'The specified stack set.' }))
    .exactOptional(),
})

export type DescribeStackSetOutput = z.infer<typeof DescribeStackSetOutputSchema>

export const StackSetOperationActionSchema = z.enum(['CREATE', 'UPDATE', 'DELETE', 'DETECT_DRIFT'])

export type StackSetOperationAction = z.infer<typeof StackSetOperationActionSchema>

export const StackSetOperationStatusSchema = z.enum([
  'RUNNING',
  'SUCCEEDED',
  'FAILED',
  'STOPPING',
  'STOPPED',
  'QUEUED',
])

export type StackSetOperationStatus = z.infer<typeof StackSetOperationStatusSchema>

export const StackSetOperationPreferencesSchema = z
  .object({
    RegionConcurrencyType: z
      .intersection(
        RegionConcurrencyTypeSchema,
        z
          .any()
          .meta({
            description:
              'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
          }),
      )
      .exactOptional(),
    RegionOrder: z
      .intersection(
        RegionListSchema,
        z
          .any()
          .meta({
            description: 'The order of the Regions where you want to perform the stack operation.',
          }),
      )
      .exactOptional(),
    FailureToleranceCount: z
      .intersection(
        FailureToleranceCountSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
          }),
      )
      .exactOptional(),
    FailureTolerancePercentage: z
      .intersection(
        FailureTolerancePercentageSchema,
        z
          .any()
          .meta({
            description:
              "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
          }),
      )
      .exactOptional(),
    MaxConcurrentCount: z
      .intersection(
        MaxConcurrentCountSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
          }),
      )
      .exactOptional(),
    MaxConcurrentPercentage: z
      .intersection(
        MaxConcurrentPercentageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
  })

export type StackSetOperationPreferences = z.infer<typeof StackSetOperationPreferencesSchema>

export const RetainStacksNullableSchema = z.boolean()

export type RetainStacksNullable = z.infer<typeof RetainStacksNullableSchema>

export const DeploymentTargetsSchema = z
  .object({
    Accounts: z
      .intersection(
        AccountListSchema,
        z
          .any()
          .meta({
            description:
              'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
          }),
      )
      .exactOptional(),
    AccountsUrl: z
      .intersection(
        AccountsUrlSchema,
        z
          .any()
          .meta({ description: 'Returns the value of the <code>AccountsUrl</code> property.' }),
      )
      .exactOptional(),
    OrganizationalUnitIds: z
      .intersection(
        OrganizationalUnitIdListSchema,
        z
          .any()
          .meta({
            description:
              'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
          }),
      )
      .exactOptional(),
    AccountFilterType: z
      .intersection(
        AccountFilterTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
  })

export type DeploymentTargets = z.infer<typeof DeploymentTargetsSchema>

export const StackSetOperationStatusReasonSchema = z.string()

export type StackSetOperationStatusReason = z.infer<typeof StackSetOperationStatusReasonSchema>

export const StackSetOperationStatusDetailsSchema = z
  .object({
    FailedStackInstancesCount: z
      .intersection(
        FailedStackInstancesCountSchema,
        z
          .any()
          .meta({
            description: 'The number of stack instances for which the StackSet operation failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about the StackSet operation.' })

export type StackSetOperationStatusDetails = z.infer<typeof StackSetOperationStatusDetailsSchema>

export const StackSetOperationSchema = z
  .object({
    OperationId: z
      .intersection(
        ClientRequestTokenSchema,
        z.any().meta({ description: 'The unique ID of a stack set operation.' }),
      )
      .exactOptional(),
    StackSetId: z
      .intersection(StackSetIdSchema, z.any().meta({ description: 'The ID of the stack set.' }))
      .exactOptional(),
    Action: z
      .intersection(
        StackSetOperationActionSchema,
        z
          .any()
          .meta({
            description:
              'The type of stack set operation: <code>CREATE</code>, <code>UPDATE</code>, or <code>DELETE</code>. Create and delete operations affect only the specified stack set instances that are associated with the specified stack set. Update operations affect both the stack set itself, in addition to <i>all</i> associated stack set instances.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StackSetOperationStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the operation.</p> <ul> <li> <p> <code>FAILED</code>: The operation exceeded the specified failure tolerance. The failure tolerance value that you\'ve set for an operation is applied for each Region during stack create and update operations. If the number of failed stacks within a Region exceeds the failure tolerance, the status of the operation in the Region is set to <code>FAILED</code>. This in turn sets the status of the operation as a whole to <code>FAILED</code>, and CloudFormation cancels the operation in any remaining Regions.</p> </li> <li> <p> <code>QUEUED</code>: [Service-managed permissions] For automatic deployments that require a sequence of operations, the operation is queued to be performed. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-status-codes">stack set operation status codes</a> in the CloudFormation User Guide.</p> </li> <li> <p> <code>RUNNING</code>: The operation is currently being performed.</p> </li> <li> <p> <code>STOPPED</code>: The user has canceled the operation.</p> </li> <li> <p> <code>STOPPING</code>: The operation is in the process of stopping, at user request.</p> </li> <li> <p> <code>SUCCEEDED</code>: The operation completed creating or updating all the specified stacks without exceeding the failure tolerance for the operation.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    OperationPreferences: z
      .intersection(
        StackSetOperationPreferencesSchema,
        z
          .any()
          .meta({
            description:
              'The preferences for how CloudFormation performs this stack set operation.',
          }),
      )
      .exactOptional(),
    RetainStacks: z
      .intersection(
        RetainStacksNullableSchema,
        z
          .any()
          .meta({
            description:
              "For stack set operations of action type <code>DELETE</code>, specifies whether to remove the stack instances from the specified stack set, but doesn't delete the stacks. You can't re-associate a retained stack, or add an existing, saved stack to a new stack set.",
          }),
      )
      .exactOptional(),
    AdministrationRoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the IAM role used to perform this stack set operation.</p> <p>Use customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/stacksets-prereqs.html">Define Permissions for Multiple Administrators</a> in the <i>CloudFormation User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ExecutionRoleName: z
      .intersection(
        ExecutionRoleNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the IAM execution role used to create or update the stack set.</p> <p>Use customized execution roles to control which stack resources users and groups can include in their stack sets.</p>',
          }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the operation was initiated. Note that the creation times for the stack set operation might differ from the creation time of the individual stacks themselves. This is because CloudFormation needs to perform preparatory work for the operation, such as dispatching the work to the requested Regions, before actually creating the first stacks.',
          }),
      )
      .exactOptional(),
    EndTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The time at which the stack set operation ended, across all accounts and Regions specified. Note that this doesn't necessarily mean that the stack set operation was successful, or even attempted, in each account or Region.",
          }),
      )
      .exactOptional(),
    DeploymentTargets: z
      .intersection(
        DeploymentTargetsSchema,
        z
          .any()
          .meta({
            description:
              '[Service-managed permissions] The Organizations accounts affected by the stack operation.',
          }),
      )
      .exactOptional(),
    StackSetDriftDetectionDetails: z
      .intersection(
        StackSetDriftDetectionDetailsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Detailed information about the drift status of the stack set. This includes information about drift operations currently being performed on the stack set.</p> <p>This information will only be present for stack set operations whose <code>Action</code> type is <code>DETECT_DRIFT</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html">Detecting Unmanaged Changes in Stack Sets</a> in the CloudFormation User Guide.</p>',
          }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        StackSetOperationStatusReasonSchema,
        z.any().meta({ description: 'The status of the operation in details.' }),
      )
      .exactOptional(),
    StatusDetails: z
      .intersection(
        StackSetOperationStatusDetailsSchema,
        z.any().meta({ description: 'Detailed information about the StackSet operation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure that contains information about a stack set operation.' })

export type StackSetOperation = z.infer<typeof StackSetOperationSchema>

export const DescribeStackSetOperationOutputSchema = z.object({
  StackSetOperation: z
    .intersection(
      StackSetOperationSchema,
      z.any().meta({ description: 'The specified stack set operation.' }),
    )
    .exactOptional(),
})

export type DescribeStackSetOperationOutput = z.infer<typeof DescribeStackSetOperationOutputSchema>

export const DeletionTimeSchema = z.iso.datetime({ offset: true })

export type DeletionTime = z.infer<typeof DeletionTimeSchema>

export const LastUpdatedTimeSchema = z.iso.datetime({ offset: true })

export type LastUpdatedTime = z.infer<typeof LastUpdatedTimeSchema>

export const StackStatusSchema = z.enum([
  'CREATE_IN_PROGRESS',
  'CREATE_FAILED',
  'CREATE_COMPLETE',
  'ROLLBACK_IN_PROGRESS',
  'ROLLBACK_FAILED',
  'ROLLBACK_COMPLETE',
  'DELETE_IN_PROGRESS',
  'DELETE_FAILED',
  'DELETE_COMPLETE',
  'UPDATE_IN_PROGRESS',
  'UPDATE_COMPLETE_CLEANUP_IN_PROGRESS',
  'UPDATE_COMPLETE',
  'UPDATE_FAILED',
  'UPDATE_ROLLBACK_IN_PROGRESS',
  'UPDATE_ROLLBACK_FAILED',
  'UPDATE_ROLLBACK_COMPLETE_CLEANUP_IN_PROGRESS',
  'UPDATE_ROLLBACK_COMPLETE',
  'REVIEW_IN_PROGRESS',
  'IMPORT_IN_PROGRESS',
  'IMPORT_COMPLETE',
  'IMPORT_ROLLBACK_IN_PROGRESS',
  'IMPORT_ROLLBACK_FAILED',
  'IMPORT_ROLLBACK_COMPLETE',
])

export type StackStatus = z.infer<typeof StackStatusSchema>

export const StackStatusReasonSchema = z.string()

export type StackStatusReason = z.infer<typeof StackStatusReasonSchema>

export const DisableRollbackSchema = z.boolean()

export type DisableRollback = z.infer<typeof DisableRollbackSchema>

export const TimeoutMinutesSchema = z.int().min(1)

export type TimeoutMinutes = z.infer<typeof TimeoutMinutesSchema>

export const OutputKeySchema = z.string()

export type OutputKey = z.infer<typeof OutputKeySchema>

export const OutputValueSchema = z.string()

export type OutputValue = z.infer<typeof OutputValueSchema>

export const ExportNameSchema = z.string()

export type ExportName = z.infer<typeof ExportNameSchema>

export const OutputSchema = z
  .object({
    OutputKey: z
      .intersection(
        OutputKeySchema,
        z.any().meta({ description: 'The key associated with the output.' }),
      )
      .exactOptional(),
    OutputValue: z
      .intersection(
        OutputValueSchema,
        z.any().meta({ description: 'The value associated with the output.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'User defined description associated with the output.' }),
      )
      .exactOptional(),
    ExportName: z
      .intersection(
        ExportNameSchema,
        z.any().meta({ description: 'The name of the export associated with the output.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Output data type.' })

export type Output = z.infer<typeof OutputSchema>

export const OutputsSchema = z.array(OutputSchema)

export type Outputs = z.infer<typeof OutputsSchema>

export const EnableTerminationProtectionSchema = z.boolean()

export type EnableTerminationProtection = z.infer<typeof EnableTerminationProtectionSchema>

export const StackDriftInformationSchema = z
  .object({
    StackDriftStatus: z.intersection(
      StackDriftStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>Status of the stack's actual configuration compared to its expected template configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from its expected template configuration. A stack is considered to have drifted if one or more of its resources have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack differs from its expected template configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
        }),
    ),
    LastCheckTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Most recent time when a drift detection operation was initiated on the stack, or any of its individual resources that support drift detection.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Contains information about whether the stack's actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted.",
  })

export type StackDriftInformation = z.infer<typeof StackDriftInformationSchema>

export const RetainExceptOnCreateSchema = z.boolean()

export type RetainExceptOnCreate = z.infer<typeof RetainExceptOnCreateSchema>

export const StackSchema = z
  .object({
    StackId: z
      .intersection(StackIdSchema, z.any().meta({ description: 'Unique identifier of the stack.' }))
      .exactOptional(),
    StackName: z.intersection(
      StackNameSchema,
      z.any().meta({ description: 'The name associated with the stack.' }),
    ),
    ChangeSetId: z
      .intersection(
        ChangeSetIdSchema,
        z.any().meta({ description: 'The unique ID of the change set.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A user-defined description associated with the stack.' }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersSchema,
        z.any().meta({ description: 'A list of <code>Parameter</code> structures.' }),
      )
      .exactOptional(),
    CreationTime: z.intersection(
      CreationTimeSchema,
      z.any().meta({ description: 'The time at which the stack was created.' }),
    ),
    DeletionTime: z
      .intersection(
        DeletionTimeSchema,
        z.any().meta({ description: 'The time the stack was deleted.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        LastUpdatedTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time the stack was last updated. This field will only be returned if the stack has been updated at least once.',
          }),
      )
      .exactOptional(),
    RollbackConfiguration: z
      .intersection(
        RollbackConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
          }),
      )
      .exactOptional(),
    StackStatus: z.intersection(
      StackStatusSchema,
      z.any().meta({ description: 'Current status of the stack.' }),
    ),
    StackStatusReason: z
      .intersection(
        StackStatusReasonSchema,
        z.any().meta({ description: 'Success/failure message associated with the stack status.' }),
      )
      .exactOptional(),
    DisableRollback: z
      .intersection(
        DisableRollbackSchema,
        z
          .any()
          .meta({
            description:
              '<p>Boolean to enable or disable rollback on stack creation failures:</p> <ul> <li> <p> <code>true</code>: disable rollback.</p> </li> <li> <p> <code>false</code>: enable rollback.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NotificationARNs: z
      .intersection(
        NotificationARNsSchema,
        z
          .any()
          .meta({
            description:
              'Amazon SNS topic Amazon Resource Names (ARNs) to which stack related events are published.',
          }),
      )
      .exactOptional(),
    TimeoutInMinutes: z
      .intersection(
        TimeoutMinutesSchema,
        z
          .any()
          .meta({ description: 'The amount of time within which stack creation should complete.' }),
      )
      .exactOptional(),
    Capabilities: z
      .intersection(
        CapabilitiesSchema,
        z.any().meta({ description: 'The capabilities allowed in the stack.' }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(OutputsSchema, z.any().meta({ description: 'A list of output structures.' }))
      .exactOptional(),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that's associated with the stack. During a stack operation, CloudFormation uses this role's credentials to make calls on your behalf.",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description: 'A list of <code>Tag</code>s that specify information about the stack.',
          }),
      )
      .exactOptional(),
    EnableTerminationProtection: z
      .intersection(
        EnableTerminationProtectionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether termination protection is enabled for the stack.</p> <p>For <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">nested stacks</a>, termination protection is set on the root stack and can\'t be changed directly on the nested stack. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html">Protecting a Stack From Being Deleted</a> in the <i>CloudFormation User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ParentId: z
      .intersection(
        StackIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>For nested stacks--stacks created as resources for another stack--the stack ID of the direct parent of this stack. For the first level of nested stacks, the root stack is also the parent stack.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">Working with Nested Stacks</a> in the <i>CloudFormation User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    RootId: z
      .intersection(
        StackIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>For nested stacks--stacks created as resources for another stack--the stack ID of the top-level stack to which the nested stack ultimately belongs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">Working with Nested Stacks</a> in the <i>CloudFormation User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    DriftInformation: z
      .intersection(
        StackDriftInformationSchema,
        z
          .any()
          .meta({
            description:
              'Information about whether a stack\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
          }),
      )
      .exactOptional(),
    RetainExceptOnCreate: z
      .intersection(
        RetainExceptOnCreateSchema,
        z
          .any()
          .meta({
            description:
              'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Stack data type.' })

export type Stack = z.infer<typeof StackSchema>

export const StacksSchema = z.array(StackSchema)

export type Stacks = z.infer<typeof StacksSchema>

export const DescribeStacksOutputSchema = z
  .object({
    Stacks: z
      .intersection(StacksSchema, z.any().meta({ description: 'A list of stack structures.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the output exceeds 1 MB in size, a string that identifies the next page of stacks. If no additional page exists, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for a <a>DescribeStacks</a> action.' })

export type DescribeStacksOutput = z.infer<typeof DescribeStacksOutputSchema>

export const RegistryTypeSchema = z.enum(['RESOURCE', 'MODULE', 'HOOK'])

export type RegistryType = z.infer<typeof RegistryTypeSchema>

export const TypeVersionIdSchema = z
  .string()
  .regex(/[A-Za-z0-9-]+/)
  .min(1)
  .max(128)

export type TypeVersionId = z.infer<typeof TypeVersionIdSchema>

export const IsDefaultVersionSchema = z.boolean()

export type IsDefaultVersion = z.infer<typeof IsDefaultVersionSchema>

export const TypeTestsStatusSchema = z.enum(['PASSED', 'FAILED', 'IN_PROGRESS', 'NOT_TESTED'])

export type TypeTestsStatus = z.infer<typeof TypeTestsStatusSchema>

export const TypeTestsStatusDescriptionSchema = z
  .string()
  .regex(/[\s\S]+/)
  .min(1)
  .max(1024)

export type TypeTestsStatusDescription = z.infer<typeof TypeTestsStatusDescriptionSchema>

export const TypeSchemaSchema = z.string().min(1).max(16777216)

export type TypeSchema = z.infer<typeof TypeSchemaSchema>

export const ProvisioningTypeSchema = z.enum(['NON_PROVISIONABLE', 'IMMUTABLE', 'FULLY_MUTABLE'])

export type ProvisioningType = z.infer<typeof ProvisioningTypeSchema>

export const DeprecatedStatusSchema = z.enum(['LIVE', 'DEPRECATED'])

export type DeprecatedStatus = z.infer<typeof DeprecatedStatusSchema>

export const LoggingConfigSchema = z
  .object({
    LogRoleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
        }),
    ),
    LogGroupName: z.intersection(
      LogGroupNameSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
        }),
    ),
  })
  .meta({ description: 'Contains logging configuration information for an extension.' })

export type LoggingConfig = z.infer<typeof LoggingConfigSchema>

export const SupportedMajorVersionSchema = z.int().min(1).max(65535)

export type SupportedMajorVersion = z.infer<typeof SupportedMajorVersionSchema>

export const SupportedMajorVersionsSchema = z.array(SupportedMajorVersionSchema)

export type SupportedMajorVersions = z.infer<typeof SupportedMajorVersionsSchema>

export const RequiredActivatedTypeSchema = z
  .object({
    TypeNameAlias: z
      .intersection(
        TypeNameSchema,
        z
          .any()
          .meta({
            description:
              'An alias assigned to the public extension, in this account and Region. If you specify an alias for the extension, CloudFormation treats the alias as the extension type name within this account and Region. You must use the alias to refer to the extension in your templates, API calls, and CloudFormation console.',
          }),
      )
      .exactOptional(),
    OriginalTypeName: z
      .intersection(
        TypeNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type name of the public extension.</p> <p>If you specified a <code>TypeNameAlias</code> when enabling the extension in this account and Region, CloudFormation treats that alias as the extension\'s type name within the account and Region, not the type name of the public extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-alias">Specifying aliases to refer to extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    PublisherId: z
      .intersection(
        PublisherIdSchema,
        z.any().meta({ description: 'The publisher ID of the extension publisher.' }),
      )
      .exactOptional(),
    SupportedMajorVersions: z
      .intersection(
        SupportedMajorVersionsSchema,
        z
          .any()
          .meta({
            description:
              'A list of the major versions of the extension type that the macro supports.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>For extensions that are modules, a public third-party extension that must be activated in your account in order for the module itself to be activated.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/modules.html#module-enabling">Activating public modules for use in your account</a> in the <i>CloudFormation User Guide</i>.</p>',
  })

export type RequiredActivatedType = z.infer<typeof RequiredActivatedTypeSchema>

export const RequiredActivatedTypesSchema = z.array(RequiredActivatedTypeSchema)

export type RequiredActivatedTypes = z.infer<typeof RequiredActivatedTypesSchema>

export const VisibilitySchema = z.enum(['PUBLIC', 'PRIVATE'])

export type Visibility = z.infer<typeof VisibilitySchema>

export const OptionalSecureUrlSchema = z.string().max(4096)

export type OptionalSecureUrl = z.infer<typeof OptionalSecureUrlSchema>

export const ConfigurationSchemaSchema = z
  .string()
  .regex(/[\s\S]+/)
  .min(1)
  .max(60000)

export type ConfigurationSchema = z.infer<typeof ConfigurationSchemaSchema>

export const PublicVersionNumberSchema = z
  .string()
  .regex(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/)
  .min(5)

export type PublicVersionNumber = z.infer<typeof PublicVersionNumberSchema>

export const IsActivatedSchema = z.boolean()

export type IsActivated = z.infer<typeof IsActivatedSchema>

export const AutoUpdateSchema = z.boolean()

export type AutoUpdate = z.infer<typeof AutoUpdateSchema>

export const DescribeTypeOutputSchema = z.object({
  Arn: z
    .intersection(
      TypeArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the extension.' }),
    )
    .exactOptional(),
  Type: z
    .intersection(RegistryTypeSchema, z.any().meta({ description: 'The kind of extension.' }))
    .exactOptional(),
  TypeName: z
    .intersection(
      TypeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the extension.</p> <p>If the extension is a public third-party type you have activated with a type name alias, CloudFormation returns the type name alias. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">ActivateType</a>.</p>',
        }),
    )
    .exactOptional(),
  DefaultVersionId: z
    .intersection(
      TypeVersionIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the default version of the extension. The default version is used when the extension version isn\'t specified.</p> <p>This applies only to private extensions you have registered in your account. For public extensions, both those provided by Amazon Web Services and published by third parties, CloudFormation returns <code>null</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> <p>To set the default version of an extension, use <a>SetTypeDefaultVersion</a>.</p>',
        }),
    )
    .exactOptional(),
  IsDefaultVersion: z
    .intersection(
      IsDefaultVersionSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether the specified extension version is set as the default version.</p> <p>This applies only to private extensions you have registered in your account, and extensions published by Amazon Web Services. For public third-party extensions, whether they are activated in your account, CloudFormation returns <code>null</code>.</p>',
        }),
    )
    .exactOptional(),
  TypeTestsStatus: z
    .intersection(
      TypeTestsStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The contract test status of the registered extension version. To return the extension test status of a specific extension version, you must specify <code>VersionId</code>.</p> <p>This applies only to registered private extension versions. CloudFormation doesn\'t return this information for public extensions, whether they are activated in your account.</p> <ul> <li> <p> <code>PASSED</code>: The extension has passed all its contract tests.</p> <p>An extension must have a test status of <code>PASSED</code> before it can be published. For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-publish.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation Command Line Interface User Guide</i>.</p> </li> <li> <p> <code>FAILED</code>: The extension has failed one or more contract tests.</p> </li> <li> <p> <code>IN_PROGRESS</code>: Contract tests are currently being performed on the extension.</p> </li> <li> <p> <code>NOT_TESTED</code>: Contract tests haven\'t been performed on the extension.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  TypeTestsStatusDescription: z
    .intersection(
      TypeTestsStatusDescriptionSchema,
      z
        .any()
        .meta({
          description:
            "<p>The description of the test status. To return the extension test status of a specific extension version, you must specify <code>VersionId</code>.</p> <p>This applies only to registered private extension versions. CloudFormation doesn't return this information for public extensions, whether they are activated in your account.</p>",
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the extension.' }),
    )
    .exactOptional(),
  Schema: z
    .intersection(
      TypeSchemaSchema,
      z
        .any()
        .meta({
          description:
            '<p>The schema that defines the extension.</p> <p>For more information about extension schemas, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-schema.html">Resource Provider Schema</a> in the <i>CloudFormation CLI User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  ProvisioningType: z
    .intersection(
      ProvisioningTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>For resource type extensions, the provisioning behavior of the resource type. CloudFormation determines the provisioning type during registration, based on the types of handlers in the schema handler package submitted.</p> <p>Valid values include:</p> <ul> <li> <p> <code>FULLY_MUTABLE</code>: The resource type includes an update handler to process updates to the type during stack update operations.</p> </li> <li> <p> <code>IMMUTABLE</code>: The resource type doesn't include an update handler, so the type can't be updated and must instead be replaced during stack update operations.</p> </li> <li> <p> <code>NON_PROVISIONABLE</code>: The resource type doesn't include all the following handlers, and therefore can't actually be provisioned.</p> <ul> <li> <p>create</p> </li> <li> <p>read</p> </li> <li> <p>delete</p> </li> </ul> </li> </ul>",
        }),
    )
    .exactOptional(),
  DeprecatedStatus: z
    .intersection(
      DeprecatedStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The deprecation status of the extension version.</p> <p>Valid values include:</p> <ul> <li> <p> <code>LIVE</code>: The extension is activated or registered and can be used in CloudFormation operations, dependent on its provisioning behavior and visibility scope.</p> </li> <li> <p> <code>DEPRECATED</code>: The extension has been deactivated or deregistered and can no longer be used in CloudFormation operations.</p> </li> </ul> <p>For public third-party extensions, CloudFormation returns <code>null</code>.</p>',
        }),
    )
    .exactOptional(),
  LoggingConfig: z
    .intersection(
      LoggingConfigSchema,
      z
        .any()
        .meta({
          description:
            'Contains logging configuration information for private extensions. This applies only to private extensions you have registered in your account. For public extensions, both those provided by Amazon Web Services and published by third parties, CloudFormation returns <code>null</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.',
        }),
    )
    .exactOptional(),
  RequiredActivatedTypes: z
    .intersection(
      RequiredActivatedTypesSchema,
      z
        .any()
        .meta({
          description:
            'For extensions that are modules, the public third-party extensions that must be activated in your account in order for the module itself to be activated.',
        }),
    )
    .exactOptional(),
  ExecutionRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM execution role used to register the extension. This applies only to private extensions you have registered in your account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> <p>If the registered extension calls any Amazon Web Services APIs, you must create an <i> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM execution role</a> </i> that includes the necessary permissions to call those Amazon Web Services APIs, and provision that execution role in your account. CloudFormation then assumes that execution role to provide your extension with the appropriate credentials.</p>',
        }),
    )
    .exactOptional(),
  Visibility: z
    .intersection(
      VisibilitySchema,
      z
        .any()
        .meta({
          description:
            '<p>The scope at which the extension is visible and usable in CloudFormation operations.</p> <p>Valid values include:</p> <ul> <li> <p> <code>PRIVATE</code>: The extension is only visible and usable within the account in which it is registered. CloudFormation marks any extensions you register as <code>PRIVATE</code>.</p> </li> <li> <p> <code>PUBLIC</code>: The extension is publicly visible and usable within any Amazon Web Services account.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  SourceUrl: z
    .intersection(
      OptionalSecureUrlSchema,
      z.any().meta({ description: 'The URL of the source code for the extension.' }),
    )
    .exactOptional(),
  DocumentationUrl: z
    .intersection(
      OptionalSecureUrlSchema,
      z
        .any()
        .meta({
          description: 'The URL of a page providing detailed documentation for this extension.',
        }),
    )
    .exactOptional(),
  LastUpdated: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>When the specified extension version was registered. This applies only to:</p> <ul> <li> <p>Private extensions you have registered in your account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> </li> <li> <p>Public extensions you have activated in your account with auto-update specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">ActivateType</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  TimeCreated: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'When the specified private extension version was registered or activated in your account.',
        }),
    )
    .exactOptional(),
  ConfigurationSchema: z
    .intersection(
      ConfigurationSchemaSchema,
      z
        .any()
        .meta({
          description:
            '<p>A JSON string that represent the current configuration data for the extension in this account and Region.</p> <p>To set the configuration data for an extension, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html">SetTypeConfiguration</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  PublisherId: z
    .intersection(
      PublisherIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The publisher ID of the extension publisher.</p> <p>This applies only to public third-party extensions. For private registered extensions, and extensions provided by Amazon Web Services, CloudFormation returns <code>null</code>.</p>',
        }),
    )
    .exactOptional(),
  OriginalTypeName: z
    .intersection(
      TypeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>For public extensions that have been activated for this account and Region, the type name of the public extension.</p> <p>If you specified a <code>TypeNameAlias</code> when enabling the extension in this account and Region, CloudFormation treats that alias as the extension\'s type name within the account and Region, not the type name of the public extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-alias">Specifying aliases to refer to extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  OriginalTypeArn: z
    .intersection(
      TypeArnSchema,
      z
        .any()
        .meta({
          description:
            'For public extensions that have been activated for this account and Region, the Amazon Resource Name (ARN) of the public extension.',
        }),
    )
    .exactOptional(),
  PublicVersionNumber: z
    .intersection(
      PublicVersionNumberSchema,
      z
        .any()
        .meta({
          description:
            '<p>The version number of a public third-party extension.</p> <p>This applies only if you specify a public extension you have activated in your account, or specify a public extension without specifying a version. For all other extensions, CloudFormation returns <code>null</code>.</p>',
        }),
    )
    .exactOptional(),
  LatestPublicVersion: z
    .intersection(
      PublicVersionNumberSchema,
      z
        .any()
        .meta({
          description:
            "<p>The latest version of a public extension <i>that is available</i> for use.</p> <p>This only applies if you specify a public extension, and you don't specify a version. For all other requests, CloudFormation returns <code>null</code>.</p>",
        }),
    )
    .exactOptional(),
  IsActivated: z
    .intersection(
      IsActivatedSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether the extension is activated in the account and Region.</p> <p>This only applies to public third-party extensions. For all other extensions, CloudFormation returns <code>null</code>.</p>',
        }),
    )
    .exactOptional(),
  AutoUpdate: z
    .intersection(
      AutoUpdateSchema,
      z
        .any()
        .meta({
          description:
            'Whether CloudFormation automatically updates the extension in this account and Region when a new <i>minor</i> version is published by the extension publisher. Major versions released by the publisher must be manually updated. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable">Activating public extensions for use in your account</a> in the <i>CloudFormation User Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type DescribeTypeOutput = z.infer<typeof DescribeTypeOutputSchema>

export const RegistrationStatusSchema = z.enum(['COMPLETE', 'IN_PROGRESS', 'FAILED'])

export type RegistrationStatus = z.infer<typeof RegistrationStatusSchema>

export const DescribeTypeRegistrationOutputSchema = z.object({
  ProgressStatus: z
    .intersection(
      RegistrationStatusSchema,
      z.any().meta({ description: 'The current status of the extension registration request.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the extension registration request.' }),
    )
    .exactOptional(),
  TypeArn: z
    .intersection(
      TypeArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the extension being registered.</p> <p>For registration requests with a <code>ProgressStatus</code> of other than <code>COMPLETE</code>, this will be <code>null</code>.</p>',
        }),
    )
    .exactOptional(),
  TypeVersionArn: z
    .intersection(
      TypeArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of this specific version of the extension being registered.</p> <p>For registration requests with a <code>ProgressStatus</code> of other than <code>COMPLETE</code>, this will be <code>null</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeTypeRegistrationOutput = z.infer<typeof DescribeTypeRegistrationOutputSchema>

export const DetectStackDriftOutputSchema = z.object({
  StackDriftDetectionId: z.intersection(
    StackDriftDetectionIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the drift detection results of this operation.</p> <p>CloudFormation generates new results, with a new drift detection ID, each time this operation is run. However, the number of drift results CloudFormation retains for any given stack, and for how long, may vary.</p>',
      }),
  ),
})

export type DetectStackDriftOutput = z.infer<typeof DetectStackDriftOutputSchema>

export const DetectStackResourceDriftOutputSchema = z.object({
  StackResourceDrift: z.intersection(
    StackResourceDriftSchema,
    z
      .any()
      .meta({
        description:
          "Information about whether the resource's actual configuration has drifted from its expected template configuration, including actual and expected property values and any differences detected.",
      }),
  ),
})

export type DetectStackResourceDriftOutput = z.infer<typeof DetectStackResourceDriftOutputSchema>

export const DetectStackSetDriftOutputSchema = z.object({
  OperationId: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the drift detection stack set operation.</p> <p>You can use this operation ID with <a>DescribeStackSetOperation</a> to monitor the progress of the drift detection operation.</p>',
        }),
    )
    .exactOptional(),
})

export type DetectStackSetDriftOutput = z.infer<typeof DetectStackSetDriftOutputSchema>

export const UrlSchema = z.string()

export type Url = z.infer<typeof UrlSchema>

export const EstimateTemplateCostOutputSchema = z
  .object({
    Url: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for a <a>EstimateTemplateCost</a> action.' })

export type EstimateTemplateCostOutput = z.infer<typeof EstimateTemplateCostOutputSchema>

export const ExecuteChangeSetOutputSchema = z
  .object({})
  .meta({ description: 'The output for the <a>ExecuteChangeSet</a> action.' })

export type ExecuteChangeSetOutput = z.infer<typeof ExecuteChangeSetOutputSchema>

export const StackPolicyBodySchema = z.string().min(1).max(16384)

export type StackPolicyBody = z.infer<typeof StackPolicyBodySchema>

export const GetStackPolicyOutputSchema = z
  .object({
    StackPolicyBody: z
      .intersection(
        StackPolicyBodySchema,
        z
          .any()
          .meta({
            description:
              'Structure containing the stack policy body. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html"> Prevent Updates to Stack Resources</a> in the CloudFormation User Guide.)',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for the <a>GetStackPolicy</a> action.' })

export type GetStackPolicyOutput = z.infer<typeof GetStackPolicyOutputSchema>

export const TemplateStageSchema = z.enum(['Original', 'Processed'])

export type TemplateStage = z.infer<typeof TemplateStageSchema>

export const StageListSchema = z.array(TemplateStageSchema)

export type StageList = z.infer<typeof StageListSchema>

export const GetTemplateOutputSchema = z
  .object({
    TemplateBody: z
      .intersection(
        TemplateBodySchema,
        z
          .any()
          .meta({
            description:
              '<p>Structure containing the template body. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.)</p> <p>CloudFormation returns the same template that was used when the stack was created.</p>',
          }),
      )
      .exactOptional(),
    StagesAvailable: z
      .intersection(
        StageListSchema,
        z
          .any()
          .meta({
            description:
              'The stage of the template that you can retrieve. For stacks, the <code>Original</code> and <code>Processed</code> templates are always available. For change sets, the <code>Original</code> template is always available. After CloudFormation finishes creating the change set, the <code>Processed</code> template becomes available.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for <a>GetTemplate</a> action.' })

export type GetTemplateOutput = z.infer<typeof GetTemplateOutputSchema>

export const ParameterTypeSchema = z.string()

export type ParameterType = z.infer<typeof ParameterTypeSchema>

export const NoEchoSchema = z.boolean()

export type NoEcho = z.infer<typeof NoEchoSchema>

export const AllowedValueSchema = z.string()

export type AllowedValue = z.infer<typeof AllowedValueSchema>

export const AllowedValuesSchema = z.array(AllowedValueSchema)

export type AllowedValues = z.infer<typeof AllowedValuesSchema>

export const ParameterConstraintsSchema = z
  .object({
    AllowedValues: z
      .intersection(
        AllowedValuesSchema,
        z.any().meta({ description: 'A list of values that are permitted for a parameter.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A set of criteria that CloudFormation uses to validate parameter values. Although other constraints might be defined in the stack template, CloudFormation returns only the <code>AllowedValues</code> property.',
  })

export type ParameterConstraints = z.infer<typeof ParameterConstraintsSchema>

export const ParameterDeclarationSchema = z
  .object({
    ParameterKey: z
      .intersection(
        ParameterKeySchema,
        z.any().meta({ description: "The name that's associated with the parameter." }),
      )
      .exactOptional(),
    DefaultValue: z
      .intersection(
        ParameterValueSchema,
        z.any().meta({ description: 'The default value of the parameter.' }),
      )
      .exactOptional(),
    ParameterType: z
      .intersection(ParameterTypeSchema, z.any().meta({ description: 'The type of parameter.' }))
      .exactOptional(),
    NoEcho: z
      .intersection(
        NoEchoSchema,
        z
          .any()
          .meta({
            description:
              'Flag that indicates whether the parameter value is shown as plain text in logs and in the Amazon Web Services Management Console.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: "The description that's associate with the parameter." }),
      )
      .exactOptional(),
    ParameterConstraints: z
      .intersection(
        ParameterConstraintsSchema,
        z
          .any()
          .meta({
            description: 'The criteria that CloudFormation uses to validate parameter values.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The ParameterDeclaration data type.' })

export type ParameterDeclaration = z.infer<typeof ParameterDeclarationSchema>

export const ParameterDeclarationsSchema = z.array(ParameterDeclarationSchema)

export type ParameterDeclarations = z.infer<typeof ParameterDeclarationsSchema>

export const CapabilitiesReasonSchema = z.string()

export type CapabilitiesReason = z.infer<typeof CapabilitiesReasonSchema>

export const ResourceTypesSchema = z.array(ResourceTypeSchema)

export type ResourceTypes = z.infer<typeof ResourceTypesSchema>

export const VersionSchema = z.string()

export type Version = z.infer<typeof VersionSchema>

export const TransformNameSchema = z.string()

export type TransformName = z.infer<typeof TransformNameSchema>

export const TransformsListSchema = z.array(TransformNameSchema)

export type TransformsList = z.infer<typeof TransformsListSchema>

export const LogicalResourceIdsSchema = z.array(LogicalResourceIdSchema).min(1).max(200)

export type LogicalResourceIds = z.infer<typeof LogicalResourceIdsSchema>

export const ResourceIdentifierPropertyKeySchema = z.string().min(1).max(2048)

export type ResourceIdentifierPropertyKey = z.infer<typeof ResourceIdentifierPropertyKeySchema>

export const ResourceIdentifiersSchema = z.array(ResourceIdentifierPropertyKeySchema)

export type ResourceIdentifiers = z.infer<typeof ResourceIdentifiersSchema>

export const ResourceIdentifierSummarySchema = z
  .object({
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The template resource type of the target resources, such as <code>AWS::S3::Bucket</code>.',
          }),
      )
      .exactOptional(),
    LogicalResourceIds: z
      .intersection(
        LogicalResourceIdsSchema,
        z
          .any()
          .meta({
            description:
              'The logical IDs of the target resources of the specified <code>ResourceType</code>, as defined in the import template.',
          }),
      )
      .exactOptional(),
    ResourceIdentifiers: z
      .intersection(
        ResourceIdentifiersSchema,
        z
          .any()
          .meta({
            description:
              'The resource properties you can provide during the import to identify your target resources. For example, <code>BucketName</code> is a possible identifier property for <code>AWS::S3::Bucket</code> resources.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the target resources of a specific type in your import template (for example, all <code>AWS::S3::Bucket</code> resources) and the properties you can provide during the import to identify resources of that type.',
  })

export type ResourceIdentifierSummary = z.infer<typeof ResourceIdentifierSummarySchema>

export const ResourceIdentifierSummariesSchema = z.array(ResourceIdentifierSummarySchema)

export type ResourceIdentifierSummaries = z.infer<typeof ResourceIdentifierSummariesSchema>

export const WarningsSchema = z
  .object({
    UnrecognizedResourceTypes: z
      .intersection(
        ResourceTypesSchema,
        z
          .any()
          .meta({
            description:
              'A list of all of the unrecognized resource types. This is only returned if the <code>TemplateSummaryConfig</code> parameter has the <code>TreatUnrecognizedResourceTypesAsWarning</code> configuration set to <code>True</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains any warnings returned by the <code>GetTemplateSummary</code> API action.',
  })

export type Warnings = z.infer<typeof WarningsSchema>

export const GetTemplateSummaryOutputSchema = z
  .object({
    Parameters: z
      .intersection(
        ParameterDeclarationsSchema,
        z
          .any()
          .meta({
            description:
              'A list of parameter declarations that describe various properties for each parameter.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              "The value that's defined in the <code>Description</code> property of the template.",
          }),
      )
      .exactOptional(),
    Capabilities: z
      .intersection(
        CapabilitiesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The capabilities found within the template. If your template contains IAM resources, you must specify the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> value for this parameter when you use the <a>CreateStack</a> or <a>UpdateStack</a> actions with your template; otherwise, those actions return an <code>InsufficientCapabilities</code> error.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p>',
          }),
      )
      .exactOptional(),
    CapabilitiesReason: z
      .intersection(
        CapabilitiesReasonSchema,
        z
          .any()
          .meta({
            description:
              'The list of resources that generated the values in the <code>Capabilities</code> response element.',
          }),
      )
      .exactOptional(),
    ResourceTypes: z
      .intersection(
        ResourceTypesSchema,
        z
          .any()
          .meta({
            description:
              'A list of all the template resource types that are defined in the template, such as <code>AWS::EC2::Instance</code>, <code>AWS::Dynamo::Table</code>, and <code>Custom::MyCustomInstance</code>.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        VersionSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services template format version, which identifies the capabilities of the template.',
          }),
      )
      .exactOptional(),
    Metadata: z
      .intersection(
        MetadataSchema,
        z
          .any()
          .meta({
            description:
              "The value that's defined for the <code>Metadata</code> property of the template.",
          }),
      )
      .exactOptional(),
    DeclaredTransforms: z
      .intersection(
        TransformsListSchema,
        z
          .any()
          .meta({ description: 'A list of the transforms that are declared in the template.' }),
      )
      .exactOptional(),
    ResourceIdentifierSummaries: z
      .intersection(
        ResourceIdentifierSummariesSchema,
        z
          .any()
          .meta({
            description:
              'A list of resource identifier summaries that describe the target resources of an import operation and the properties you can provide during the import to identify the target resources. For example, <code>BucketName</code> is a possible identifier property for an <code>AWS::S3::Bucket</code> resource.',
          }),
      )
      .exactOptional(),
    Warnings: z
      .intersection(
        WarningsSchema,
        z.any().meta({ description: 'An object containing any warnings returned.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for the <a>GetTemplateSummary</a> action.' })

export type GetTemplateSummaryOutput = z.infer<typeof GetTemplateSummaryOutputSchema>

export const TreatUnrecognizedResourceTypesAsWarningsSchema = z.boolean()

export type TreatUnrecognizedResourceTypesAsWarnings = z.infer<
  typeof TreatUnrecognizedResourceTypesAsWarningsSchema
>

export const ImportStacksToStackSetOutputSchema = z.object({
  OperationId: z
    .intersection(
      ClientRequestTokenSchema,
      z.any().meta({ description: 'The unique identifier for the stack set operation.' }),
    )
    .exactOptional(),
})

export type ImportStacksToStackSetOutput = z.infer<typeof ImportStacksToStackSetOutputSchema>

export const StackNotFoundExceptionSchema = z.any()

export type StackNotFoundException = z.infer<typeof StackNotFoundExceptionSchema>

export const ChangeSetSummarySchema = z
  .object({
    StackId: z
      .intersection(
        StackIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the stack with which the change set is associated.' }),
      )
      .exactOptional(),
    StackName: z
      .intersection(
        StackNameSchema,
        z
          .any()
          .meta({ description: 'The name of the stack with which the change set is associated.' }),
      )
      .exactOptional(),
    ChangeSetId: z
      .intersection(ChangeSetIdSchema, z.any().meta({ description: 'The ID of the change set.' }))
      .exactOptional(),
    ChangeSetName: z
      .intersection(
        ChangeSetNameSchema,
        z.any().meta({ description: 'The name of the change set.' }),
      )
      .exactOptional(),
    ExecutionStatus: z
      .intersection(
        ExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              "If the change set execution status is <code>AVAILABLE</code>, you can execute the change set. If you can't execute the change set, the status indicates why. For example, a change set might be in an <code>UNAVAILABLE</code> state because CloudFormation is still creating it or in an <code>OBSOLETE</code> state because the stack was already updated.",
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ChangeSetStatusSchema,
        z
          .any()
          .meta({
            description:
              'The state of the change set, such as <code>CREATE_IN_PROGRESS</code>, <code>CREATE_COMPLETE</code>, or <code>FAILED</code>.',
          }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        ChangeSetStatusReasonSchema,
        z
          .any()
          .meta({
            description:
              "A description of the change set's status. For example, if your change set is in the <code>FAILED</code> state, CloudFormation shows the error message.",
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        CreationTimeSchema,
        z.any().meta({ description: 'The start time when the change set was created, in UTC.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'Descriptive information about the change set.' }),
      )
      .exactOptional(),
    IncludeNestedStacks: z
      .intersection(
        IncludeNestedStacksSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the current setting of <code>IncludeNestedStacks</code> for the change set.',
          }),
      )
      .exactOptional(),
    ParentChangeSetId: z
      .intersection(ChangeSetIdSchema, z.any().meta({ description: 'The parent change set ID.' }))
      .exactOptional(),
    RootChangeSetId: z
      .intersection(ChangeSetIdSchema, z.any().meta({ description: 'The root change set ID.' }))
      .exactOptional(),
  })
  .meta({
    description:
      "The <code>ChangeSetSummary</code> structure describes a change set, its status, and the stack with which it's associated.",
  })

export type ChangeSetSummary = z.infer<typeof ChangeSetSummarySchema>

export const ChangeSetSummariesSchema = z.array(ChangeSetSummarySchema)

export type ChangeSetSummaries = z.infer<typeof ChangeSetSummariesSchema>

export const ListChangeSetsOutputSchema = z
  .object({
    Summaries: z
      .intersection(
        ChangeSetSummariesSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>ChangeSetSummary</code> structures that provides the ID and status of each change set for the specified stack.',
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
              'If the output exceeds 1 MB, a string that identifies the next page of change sets. If there is no additional page, this value is <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for the <a>ListChangeSets</a> action.' })

export type ListChangeSetsOutput = z.infer<typeof ListChangeSetsOutputSchema>

export const ExportValueSchema = z.string()

export type ExportValue = z.infer<typeof ExportValueSchema>

export const ExportSchema = z
  .object({
    ExportingStackId: z
      .intersection(
        StackIdSchema,
        z
          .any()
          .meta({ description: 'The stack that contains the exported output name and value.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ExportNameSchema,
        z
          .any()
          .meta({
            description:
              "The name of exported output value. Use this name and the <code>Fn::ImportValue</code> function to import the associated value into other stacks. The name is defined in the <code>Export</code> field in the associated stack's <code>Outputs</code> section.",
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        ExportValueSchema,
        z
          .any()
          .meta({
            description:
              "The value of the exported output, such as a resource physical ID. This value is defined in the <code>Export</code> field in the associated stack's <code>Outputs</code> section.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The <code>Export</code> structure describes the exported output values for a stack.',
  })

export type Export = z.infer<typeof ExportSchema>

export const ExportsSchema = z.array(ExportSchema)

export type Exports = z.infer<typeof ExportsSchema>

export const ListExportsOutputSchema = z.object({
  Exports: z
    .intersection(
      ExportsSchema,
      z.any().meta({ description: 'The output for the <a>ListExports</a> action.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the output exceeds 100 exported output values, a string that identifies the next page of exports. If there is no additional page, this value is null.',
        }),
    )
    .exactOptional(),
})

export type ListExportsOutput = z.infer<typeof ListExportsOutputSchema>

export const ImportsSchema = z.array(StackNameSchema)

export type Imports = z.infer<typeof ImportsSchema>

export const ListImportsOutputSchema = z.object({
  Imports: z
    .intersection(
      ImportsSchema,
      z
        .any()
        .meta({
          description:
            'A list of stack names that are importing the specified exported output value.',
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
            'A string that identifies the next page of exports. If there is no additional page, this value is null.',
        }),
    )
    .exactOptional(),
})

export type ListImportsOutput = z.infer<typeof ListImportsOutputSchema>

export const StackInstanceResourceDriftsSummarySchema = z
  .object({
    StackId: z.intersection(
      StackIdSchema,
      z.any().meta({ description: 'The ID of the stack instance.' }),
    ),
    LogicalResourceId: z.intersection(
      LogicalResourceIdSchema,
      z.any().meta({ description: 'The logical name of the resource specified in the template.' }),
    ),
    PhysicalResourceId: z
      .intersection(
        PhysicalResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.',
          }),
      )
      .exactOptional(),
    PhysicalResourceIdContext: z
      .intersection(
        PhysicalResourceIdContextSchema,
        z
          .any()
          .meta({
            description:
              "Context information that enables CloudFormation to uniquely identify a resource. CloudFormation uses context key-value pairs in cases where a resource's logical and physical IDs aren't enough to uniquely identify that resource. Each context key-value pair specifies a unique resource that contains the targeted resource.",
          }),
      )
      .exactOptional(),
    ResourceType: z.intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'Type of resource. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.',
        }),
    ),
    PropertyDifferences: z
      .intersection(
        PropertyDifferencesSchema,
        z
          .any()
          .meta({
            description:
              'Status of the actual configuration of the resource compared to its expected configuration. These will be present only for resources whose <code>StackInstanceResourceDriftStatus</code> is <code>MODIFIED</code>. ',
          }),
      )
      .exactOptional(),
    StackResourceDriftStatus: z.intersection(
      StackResourceDriftStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The drift status of the resource in a stack instance.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration in that the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected template values.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation doesn't currently return this value.</p> </li> </ul>",
        }),
    ),
    Timestamp: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'Time at which the stack instance drift detection operation was initiated.',
        }),
    ),
  })
  .meta({
    description:
      'The structure containing summary information about resource drifts for a stack instance.',
  })

export type StackInstanceResourceDriftsSummary = z.infer<
  typeof StackInstanceResourceDriftsSummarySchema
>

export const StackInstanceResourceDriftsSummariesSchema = z.array(
  StackInstanceResourceDriftsSummarySchema,
)

export type StackInstanceResourceDriftsSummaries = z.infer<
  typeof StackInstanceResourceDriftsSummariesSchema
>

export const ListStackInstanceResourceDriftsOutputSchema = z.object({
  Summaries: z
    .intersection(
      StackInstanceResourceDriftsSummariesSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>StackInstanceResourceDriftSummary</code> structures that contain information about the specified stack instances.',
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
            "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        }),
    )
    .exactOptional(),
})

export type ListStackInstanceResourceDriftsOutput = z.infer<
  typeof ListStackInstanceResourceDriftsOutputSchema
>

export const StackInstanceSummarySchema = z
  .object({
    StackSetId: z
      .intersection(
        StackSetIdSchema,
        z
          .any()
          .meta({
            description:
              'The name or unique ID of the stack set that the stack instance is associated with.',
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon Web Services Region that the stack instance is associated with.',
          }),
      )
      .exactOptional(),
    Account: z
      .intersection(
        AccountSchema,
        z
          .any()
          .meta({
            description:
              '[Self-managed permissions] The name of the Amazon Web Services account that the stack instance is associated with.',
          }),
      )
      .exactOptional(),
    StackId: z
      .intersection(StackIdSchema, z.any().meta({ description: 'The ID of the stack instance.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StackInstanceStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the stack instance, in terms of its synchronization with its associated stack set.</p> <ul> <li> <p> <code>INOPERABLE</code>: A <code>DeleteStackInstances</code> operation has failed and left the stack in an unstable state. Stacks in this state are excluded from further <code>UpdateStackSet</code> operations. You might need to perform a <code>DeleteStackInstances</code> operation, with <code>RetainStacks</code> set to <code>true</code>, to delete the stack instance, and then delete the stack manually.</p> </li> <li> <p> <code>OUTDATED</code>: The stack isn't currently up to date with the stack set because:</p> <ul> <li> <p>The associated stack failed during a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation.</p> </li> <li> <p>The stack was part of a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation that failed or was stopped before the stack was created or updated.</p> </li> </ul> </li> <li> <p> <code>CURRENT</code>: The stack is currently up to date with the stack set.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        ReasonSchema,
        z
          .any()
          .meta({
            description:
              'The explanation for the specific status code assigned to this stack instance.',
          }),
      )
      .exactOptional(),
    StackInstanceStatus: z
      .intersection(
        StackInstanceComprehensiveStatusSchema,
        z.any().meta({ description: 'The detailed status of the stack instance.' }),
      )
      .exactOptional(),
    OrganizationalUnitId: z
      .intersection(
        OrganizationalUnitIdSchema,
        z
          .any()
          .meta({
            description:
              '[Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you specified for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html">DeploymentTargets</a>.',
          }),
      )
      .exactOptional(),
    DriftStatus: z
      .intersection(
        StackDriftStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>Status of the stack instance's actual configuration compared to the expected template and parameter configuration of the stack set to which it belongs.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from the expected template and parameter configuration of the stack set to which it belongs. A stack instance is considered to have drifted if one or more of the resources in the associated stack have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack instance differs from its expected stack set configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack instance's actual configuration matches its expected stack set configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    LastDriftCheckTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "Most recent time when CloudFormation performed a drift detection operation on the stack instance. This value will be <code>NULL</code> for any stack instance on which drift detection hasn't yet been performed.",
          }),
      )
      .exactOptional(),
    LastOperationId: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              'The last unique ID of a StackSet operation performed on a stack instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure that contains summary information about a stack instance.' })

export type StackInstanceSummary = z.infer<typeof StackInstanceSummarySchema>

export const StackInstanceSummariesSchema = z.array(StackInstanceSummarySchema)

export type StackInstanceSummaries = z.infer<typeof StackInstanceSummariesSchema>

export const ListStackInstancesOutputSchema = z.object({
  Summaries: z
    .intersection(
      StackInstanceSummariesSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>StackInstanceSummary</code> structures that contain information about the specified stack instances.',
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
            "If the request doesn't return all the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>ListStackInstances</code> again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        }),
    )
    .exactOptional(),
})

export type ListStackInstancesOutput = z.infer<typeof ListStackInstancesOutputSchema>

export const StackInstanceFilterNameSchema = z.enum([
  'DETAILED_STATUS',
  'LAST_OPERATION_ID',
  'DRIFT_STATUS',
])

export type StackInstanceFilterName = z.infer<typeof StackInstanceFilterNameSchema>

export const StackInstanceFilterValuesSchema = z
  .string()
  .regex(/^\S{1,128}$/)
  .min(1)
  .max(128)

export type StackInstanceFilterValues = z.infer<typeof StackInstanceFilterValuesSchema>

export const StackInstanceFilterSchema = z
  .object({
    Name: z
      .intersection(
        StackInstanceFilterNameSchema,
        z.any().meta({ description: 'The type of filter to apply.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        StackInstanceFilterValuesSchema,
        z.any().meta({ description: 'The status to filter by.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The filter to apply to stack instances' })

export type StackInstanceFilter = z.infer<typeof StackInstanceFilterSchema>

export const StackResourceDriftInformationSummarySchema = z
  .object({
    StackResourceDriftStatus: z.intersection(
      StackResourceDriftStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>Status of the resource\'s actual configuration compared to its expected configuration.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected configuration in that it has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: The resource differs from its expected configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn\'t checked if the resource differs from its expected configuration.</p> <p>Any resources that don\'t currently support drift detection have a status of <code>NOT_CHECKED</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>. If you performed an <a>ContinueUpdateRollback</a> operation on a stack, any resources included in <code>ResourcesToSkip</code> will also have a status of <code>NOT_CHECKED</code>. For more information about skipping resources during rollback operations, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html">Continue Rolling Back an Update</a> in the CloudFormation User Guide.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource\'s actual configuration matches its expected configuration.</p> </li> </ul>',
        }),
    ),
    LastCheckTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'When CloudFormation last checked if the resource had drifted from its expected configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Summarizes information about whether the resource's actual configuration differs, or has <i>drifted</i>, from its expected configuration.",
  })

export type StackResourceDriftInformationSummary = z.infer<
  typeof StackResourceDriftInformationSummarySchema
>

export const StackResourceSummarySchema = z
  .object({
    LogicalResourceId: z.intersection(
      LogicalResourceIdSchema,
      z.any().meta({ description: 'The logical name of the resource specified in the template.' }),
    ),
    PhysicalResourceId: z
      .intersection(
        PhysicalResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The name or unique identifier that corresponds to a physical instance ID of the resource.',
          }),
      )
      .exactOptional(),
    ResourceType: z.intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'Type of resource. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.)',
        }),
    ),
    LastUpdatedTimestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'Time the status was updated.' }),
    ),
    ResourceStatus: z.intersection(
      ResourceStatusSchema,
      z.any().meta({ description: 'Current status of the resource.' }),
    ),
    ResourceStatusReason: z
      .intersection(
        ResourceStatusReasonSchema,
        z.any().meta({ description: 'Success/failure message associated with the resource.' }),
      )
      .exactOptional(),
    DriftInformation: z
      .intersection(
        StackResourceDriftInformationSummarySchema,
        z
          .any()
          .meta({
            description:
              'Information about whether the resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
          }),
      )
      .exactOptional(),
    ModuleInfo: z
      .intersection(
        ModuleInfoSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains high-level information about the specified stack resource.' })

export type StackResourceSummary = z.infer<typeof StackResourceSummarySchema>

export const StackResourceSummariesSchema = z.array(StackResourceSummarySchema)

export type StackResourceSummaries = z.infer<typeof StackResourceSummariesSchema>

export const ListStackResourcesOutputSchema = z
  .object({
    StackResourceSummaries: z
      .intersection(
        StackResourceSummariesSchema,
        z.any().meta({ description: 'A list of <code>StackResourceSummary</code> structures.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the output exceeds 1 MB, a string that identifies the next page of stack resources. If no additional page exists, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for a <a>ListStackResources</a> action.' })

export type ListStackResourcesOutput = z.infer<typeof ListStackResourcesOutputSchema>

export const StackSetOperationResultStatusSchema = z.enum([
  'PENDING',
  'RUNNING',
  'SUCCEEDED',
  'FAILED',
  'CANCELLED',
])

export type StackSetOperationResultStatus = z.infer<typeof StackSetOperationResultStatusSchema>

export const AccountGateStatusSchema = z.enum(['SUCCEEDED', 'FAILED', 'SKIPPED'])

export type AccountGateStatus = z.infer<typeof AccountGateStatusSchema>

export const AccountGateStatusReasonSchema = z.string()

export type AccountGateStatusReason = z.infer<typeof AccountGateStatusReasonSchema>

export const AccountGateResultSchema = z
  .object({
    Status: z
      .intersection(
        AccountGateStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the account gate function.</p> <ul> <li> <p> <code>SUCCEEDED</code>: The account gate function has determined that the account and Region passes any requirements for a stack set operation to occur. CloudFormation proceeds with the stack operation in that account and Region.</p> </li> <li> <p> <code>FAILED</code>: The account gate function has determined that the account and Region doesn't meet the requirements for a stack set operation to occur. CloudFormation cancels the stack set operation in that account and Region, and sets the stack set operation result status for that account and Region to <code>FAILED</code>.</p> </li> <li> <p> <code>SKIPPED</code>: CloudFormation has skipped calling the account gate function for this account and Region, for one of the following reasons:</p> <ul> <li> <p>An account gate function hasn't been specified for the account and Region. CloudFormation proceeds with the stack set operation in this account and Region.</p> </li> <li> <p>The <code>AWSCloudFormationStackSetExecutionRole</code> of the stack set administration account lacks permissions to invoke the function. CloudFormation proceeds with the stack set operation in this account and Region.</p> </li> <li> <p>Either no action is necessary, or no action is possible, on the stack. CloudFormation skips the stack set operation in this account and Region.</p> </li> </ul> </li> </ul>",
          }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        AccountGateStatusReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason for the account gate status assigned to this account and Region for the stack set operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Structure that contains the results of the account gate function which CloudFormation invokes, if present, before proceeding with a stack set operation in an account and Region.</p> <p>For each account and Region, CloudFormation lets you specify a Lambda function that encapsulates any requirements that must be met before CloudFormation can proceed with a stack set operation in that account and Region. CloudFormation invokes the function each time a stack set operation is requested for that account and Region; if the function returns <code>FAILED</code>, CloudFormation cancels the operation in that account and Region, and sets the stack set operation result status for that account and Region to <code>FAILED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-account-gating.html">Configuring a target account gate</a>.</p>',
  })

export type AccountGateResult = z.infer<typeof AccountGateResultSchema>

export const StackSetOperationResultSummarySchema = z
  .object({
    Account: z
      .intersection(
        AccountSchema,
        z
          .any()
          .meta({
            description:
              '[Self-managed permissions] The name of the Amazon Web Services account for this operation result.',
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({
            description: 'The name of the Amazon Web Services Region for this operation result.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StackSetOperationResultStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The result status of the stack set operation for the given account in the given Region.</p> <ul> <li> <p> <code>CANCELLED</code>: The operation in the specified account and Region has been canceled. This is either because a user has stopped the stack set operation, or because the failure tolerance of the stack set operation has been exceeded.</p> </li> <li> <p> <code>FAILED</code>: The operation in the specified account and Region failed.</p> <p>If the stack set operation fails in enough accounts within a Region, the failure tolerance for the stack set operation as a whole might be exceeded.</p> </li> <li> <p> <code>RUNNING</code>: The operation in the specified account and Region is currently in progress.</p> </li> <li> <p> <code>PENDING</code>: The operation in the specified account and Region has yet to start.</p> </li> <li> <p> <code>SUCCEEDED</code>: The operation in the specified account and Region completed successfully.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        ReasonSchema,
        z.any().meta({ description: 'The reason for the assigned result status.' }),
      )
      .exactOptional(),
    AccountGateResult: z
      .intersection(
        AccountGateResultSchema,
        z
          .any()
          .meta({
            description:
              'The results of the account gate function CloudFormation invokes, if present, before proceeding with stack set operations in an account.',
          }),
      )
      .exactOptional(),
    OrganizationalUnitId: z
      .intersection(
        OrganizationalUnitIdSchema,
        z
          .any()
          .meta({
            description:
              '[Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you specified for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html">DeploymentTargets</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The structure that contains information about a specified operation's results for a given account in a given Region.",
  })

export type StackSetOperationResultSummary = z.infer<typeof StackSetOperationResultSummarySchema>

export const StackSetOperationResultSummariesSchema = z.array(StackSetOperationResultSummarySchema)

export type StackSetOperationResultSummaries = z.infer<
  typeof StackSetOperationResultSummariesSchema
>

export const ListStackSetOperationResultsOutputSchema = z.object({
  Summaries: z
    .intersection(
      StackSetOperationResultSummariesSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>StackSetOperationResultSummary</code> structures that contain information about the specified operation results, for accounts and Amazon Web Services Regions that are included in the operation.',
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
            "If the request doesn't return all results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>ListOperationResults</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, <code>NextToken</code> is set to <code>null</code>.",
        }),
    )
    .exactOptional(),
})

export type ListStackSetOperationResultsOutput = z.infer<
  typeof ListStackSetOperationResultsOutputSchema
>

export const OperationResultFilterNameSchema = z.literal('OPERATION_RESULT_STATUS')

export type OperationResultFilterName = z.infer<typeof OperationResultFilterNameSchema>

export const OperationResultFilterValuesSchema = z
  .string()
  .regex(/^\S{6,9}$/)
  .min(6)
  .max(9)

export type OperationResultFilterValues = z.infer<typeof OperationResultFilterValuesSchema>

export const OperationResultFilterSchema = z
  .object({
    Name: z
      .intersection(
        OperationResultFilterNameSchema,
        z.any().meta({ description: 'The type of filter to apply.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        OperationResultFilterValuesSchema,
        z.any().meta({ description: 'The value to filter by.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status that operation results are filtered by.' })

export type OperationResultFilter = z.infer<typeof OperationResultFilterSchema>

export const StackSetOperationSummarySchema = z
  .object({
    OperationId: z
      .intersection(
        ClientRequestTokenSchema,
        z.any().meta({ description: 'The unique ID of the stack set operation.' }),
      )
      .exactOptional(),
    Action: z
      .intersection(
        StackSetOperationActionSchema,
        z
          .any()
          .meta({
            description:
              'The type of operation: <code>CREATE</code>, <code>UPDATE</code>, or <code>DELETE</code>. Create and delete operations affect only the specified stack instances that are associated with the specified stack set. Update operations affect both the stack set itself and <i>all</i> associated stack set instances.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StackSetOperationStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The overall status of the operation.</p> <ul> <li> <p> <code>FAILED</code>: The operation exceeded the specified failure tolerance. The failure tolerance value that you\'ve set for an operation is applied for each Region during stack create and update operations. If the number of failed stacks within a Region exceeds the failure tolerance, the status of the operation in the Region is set to <code>FAILED</code>. This in turn sets the status of the operation as a whole to <code>FAILED</code>, and CloudFormation cancels the operation in any remaining Regions.</p> </li> <li> <p> <code>QUEUED</code>: [Service-managed permissions] For automatic deployments that require a sequence of operations, the operation is queued to be performed. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-status-codes">stack set operation status codes</a> in the CloudFormation User Guide.</p> </li> <li> <p> <code>RUNNING</code>: The operation is currently being performed.</p> </li> <li> <p> <code>STOPPED</code>: The user has canceled the operation.</p> </li> <li> <p> <code>STOPPING</code>: The operation is in the process of stopping, at user request.</p> </li> <li> <p> <code>SUCCEEDED</code>: The operation completed creating or updating all the specified stacks without exceeding the failure tolerance for the operation.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the operation was initiated. Note that the creation times for the stack set operation might differ from the creation time of the individual stacks themselves. This is because CloudFormation needs to perform preparatory work for the operation, such as dispatching the work to the requested Regions, before actually creating the first stacks.',
          }),
      )
      .exactOptional(),
    EndTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The time at which the stack set operation ended, across all accounts and Regions specified. Note that this doesn't necessarily mean that the stack set operation was successful, or even attempted, in each account or Region.",
          }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        StackSetOperationStatusReasonSchema,
        z.any().meta({ description: 'The status of the operation in details.' }),
      )
      .exactOptional(),
    StatusDetails: z
      .intersection(
        StackSetOperationStatusDetailsSchema,
        z.any().meta({ description: 'Detailed information about the stack set operation.' }),
      )
      .exactOptional(),
    OperationPreferences: z
      .intersection(
        StackSetOperationPreferencesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The structures that contain summary information about the specified operation.',
  })

export type StackSetOperationSummary = z.infer<typeof StackSetOperationSummarySchema>

export const StackSetOperationSummariesSchema = z.array(StackSetOperationSummarySchema)

export type StackSetOperationSummaries = z.infer<typeof StackSetOperationSummariesSchema>

export const ListStackSetOperationsOutputSchema = z.object({
  Summaries: z
    .intersection(
      StackSetOperationSummariesSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>StackSetOperationSummary</code> structures that contain summary information about operations for the specified stack set.',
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
            "If the request doesn't return all results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>ListOperationResults</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, <code>NextToken</code> is set to <code>null</code>.",
        }),
    )
    .exactOptional(),
})

export type ListStackSetOperationsOutput = z.infer<typeof ListStackSetOperationsOutputSchema>

export const StackSetSummarySchema = z
  .object({
    StackSetName: z
      .intersection(StackSetNameSchema, z.any().meta({ description: 'The name of the stack set.' }))
      .exactOptional(),
    StackSetId: z
      .intersection(StackSetIdSchema, z.any().meta({ description: 'The ID of the stack set.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'A description of the stack set that you specify when the stack set is created or updated.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StackSetStatusSchema,
        z.any().meta({ description: 'The status of the stack set.' }),
      )
      .exactOptional(),
    AutoDeployment: z
      .intersection(
        AutoDeploymentSchema,
        z
          .any()
          .meta({
            description:
              '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organizational unit (OU).',
          }),
      )
      .exactOptional(),
    PermissionModel: z
      .intersection(
        PermissionModelsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes how the IAM roles required for stack set operations are created.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DriftStatus: z
      .intersection(
        StackDriftStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>Status of the stack set's actual configuration compared to its expected template and parameter configuration. A stack set is considered to have drifted if one or more of its stack instances have drifted from their expected template and parameter configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: One or more of the stack instances belonging to the stack set stack differs from the expected template and parameter configuration. A stack instance is considered to have drifted if one or more of the resources in the associated stack have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked the stack set for drift.</p> </li> <li> <p> <code>IN_SYNC</code>: All the stack instances belonging to the stack set stack match from the expected template and parameter configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    LastDriftCheckTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "Most recent time when CloudFormation performed a drift detection operation on the stack set. This value will be <code>NULL</code> for any stack set on which drift detection hasn't yet been performed.",
          }),
      )
      .exactOptional(),
    ManagedExecution: z
      .intersection(
        ManagedExecutionSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The structures that contain summary information about the specified stack set.',
  })

export type StackSetSummary = z.infer<typeof StackSetSummarySchema>

export const StackSetSummariesSchema = z.array(StackSetSummarySchema)

export type StackSetSummaries = z.infer<typeof StackSetSummariesSchema>

export const ListStackSetsOutputSchema = z.object({
  Summaries: z
    .intersection(
      StackSetSummariesSchema,
      z
        .any()
        .meta({
          description:
            "A list of <code>StackSetSummary</code> structures that contain information about the user's stack sets.",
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
            "If the request doesn't return all of the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>ListStackInstances</code> again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        }),
    )
    .exactOptional(),
})

export type ListStackSetsOutput = z.infer<typeof ListStackSetsOutputSchema>

export const TemplateDescriptionSchema = z.string()

export type TemplateDescription = z.infer<typeof TemplateDescriptionSchema>

export const StackDriftInformationSummarySchema = z
  .object({
    StackDriftStatus: z.intersection(
      StackDriftStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>Status of the stack's actual configuration compared to its expected template configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from its expected template configuration. A stack is considered to have drifted if one or more of its resources have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack differs from its expected template configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
        }),
    ),
    LastCheckTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Most recent time when a drift detection operation was initiated on the stack, or any of its individual resources that support drift detection.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Contains information about whether the stack's actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted.",
  })

export type StackDriftInformationSummary = z.infer<typeof StackDriftInformationSummarySchema>

export const StackSummarySchema = z
  .object({
    StackId: z
      .intersection(StackIdSchema, z.any().meta({ description: 'Unique stack identifier.' }))
      .exactOptional(),
    StackName: z.intersection(
      StackNameSchema,
      z.any().meta({ description: 'The name associated with the stack.' }),
    ),
    TemplateDescription: z
      .intersection(
        TemplateDescriptionSchema,
        z
          .any()
          .meta({
            description: 'The template description of the template used to create the stack.',
          }),
      )
      .exactOptional(),
    CreationTime: z.intersection(
      CreationTimeSchema,
      z.any().meta({ description: 'The time the stack was created.' }),
    ),
    LastUpdatedTime: z
      .intersection(
        LastUpdatedTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time the stack was last updated. This field will only be returned if the stack has been updated at least once.',
          }),
      )
      .exactOptional(),
    DeletionTime: z
      .intersection(
        DeletionTimeSchema,
        z.any().meta({ description: 'The time the stack was deleted.' }),
      )
      .exactOptional(),
    StackStatus: z.intersection(
      StackStatusSchema,
      z.any().meta({ description: 'The current status of the stack.' }),
    ),
    StackStatusReason: z
      .intersection(
        StackStatusReasonSchema,
        z.any().meta({ description: 'Success/Failure message associated with the stack status.' }),
      )
      .exactOptional(),
    ParentId: z
      .intersection(
        StackIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>For nested stacks--stacks created as resources for another stack--the stack ID of the direct parent of this stack. For the first level of nested stacks, the root stack is also the parent stack.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">Working with Nested Stacks</a> in the <i>CloudFormation User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    RootId: z
      .intersection(
        StackIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>For nested stacks--stacks created as resources for another stack--the stack ID of the top-level stack to which the nested stack ultimately belongs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">Working with Nested Stacks</a> in the <i>CloudFormation User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    DriftInformation: z
      .intersection(
        StackDriftInformationSummarySchema,
        z
          .any()
          .meta({
            description:
              'Summarizes information about whether a stack\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The StackSummary Data Type' })

export type StackSummary = z.infer<typeof StackSummarySchema>

export const StackSummariesSchema = z.array(StackSummarySchema)

export type StackSummaries = z.infer<typeof StackSummariesSchema>

export const ListStacksOutputSchema = z
  .object({
    StackSummaries: z
      .intersection(
        StackSummariesSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>StackSummary</code> structures containing information about the specified stacks.',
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
              'If the output exceeds 1 MB in size, a string that identifies the next page of stacks. If no additional page exists, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for <a>ListStacks</a> action.' })

export type ListStacksOutput = z.infer<typeof ListStacksOutputSchema>

export const RegistrationTokenSchema = z
  .string()
  .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
  .min(1)
  .max(128)

export type RegistrationToken = z.infer<typeof RegistrationTokenSchema>

export const RegistrationTokenListSchema = z.array(RegistrationTokenSchema)

export type RegistrationTokenList = z.infer<typeof RegistrationTokenListSchema>

export const ListTypeRegistrationsOutputSchema = z.object({
  RegistrationTokenList: z
    .intersection(
      RegistrationTokenListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of extension registration tokens.</p> <p>Use <a>DescribeTypeRegistration</a> to return detailed information about a type registration request.</p>',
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
            "If the request doesn't return all the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        }),
    )
    .exactOptional(),
})

export type ListTypeRegistrationsOutput = z.infer<typeof ListTypeRegistrationsOutputSchema>

export const TypeVersionSummarySchema = z
  .object({
    Type: z
      .intersection(RegistryTypeSchema, z.any().meta({ description: 'The kind of extension.' }))
      .exactOptional(),
    TypeName: z
      .intersection(TypeNameSchema, z.any().meta({ description: 'The name of the extension.' }))
      .exactOptional(),
    VersionId: z
      .intersection(
        TypeVersionIdSchema,
        z
          .any()
          .meta({
            description:
              "The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it's registered.",
          }),
      )
      .exactOptional(),
    IsDefaultVersion: z
      .intersection(
        IsDefaultVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether the specified extension version is set as the default version.</p> <p>This applies only to private extensions you have registered in your account, and extensions published by Amazon. For public third-party extensions, CloudFormation returns <code>null</code>.</p>',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        TypeArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the extension version.' }),
      )
      .exactOptional(),
    TimeCreated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the version was registered.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the extension version.' }),
      )
      .exactOptional(),
    PublicVersionNumber: z
      .intersection(
        PublicVersionNumberSchema,
        z
          .any()
          .meta({
            description:
              '<p>For public extensions that have been activated for this account and Region, the version of the public extension to be used for CloudFormation operations in this account and Region. For any extensions other than activated third-arty extensions, CloudFormation returns <code>null</code>.</p> <p>How you specified <code>AutoUpdate</code> when enabling the extension affects whether CloudFormation automatically updates the extension in this account and Region when a new version is released. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-auto">Setting CloudFormation to automatically use new versions of extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains summary information about a specific version of a CloudFormation extension.',
  })

export type TypeVersionSummary = z.infer<typeof TypeVersionSummarySchema>

export const TypeVersionSummariesSchema = z.array(TypeVersionSummarySchema)

export type TypeVersionSummaries = z.infer<typeof TypeVersionSummariesSchema>

export const ListTypeVersionsOutputSchema = z.object({
  TypeVersionSummaries: z
    .intersection(
      TypeVersionSummariesSchema,
      z
        .any()
        .meta({
          description:
            "A list of <code>TypeVersionSummary</code> structures that contain information about the specified extension's versions.",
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
            "If the request doesn't return all of the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        }),
    )
    .exactOptional(),
})

export type ListTypeVersionsOutput = z.infer<typeof ListTypeVersionsOutputSchema>

export const PublisherNameSchema = z
  .string()
  .regex(/[\s\S]+/)
  .min(1)
  .max(100)

export type PublisherName = z.infer<typeof PublisherNameSchema>

export const TypeSummarySchema = z
  .object({
    Type: z
      .intersection(RegistryTypeSchema, z.any().meta({ description: 'The kind of extension.' }))
      .exactOptional(),
    TypeName: z
      .intersection(
        TypeNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the extension.</p> <p>If you specified a <code>TypeNameAlias</code> when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">activate this extension</a> in your account and Region, CloudFormation considers that alias as the type name.</p>',
          }),
      )
      .exactOptional(),
    DefaultVersionId: z
      .intersection(
        TypeVersionIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the default version of the extension. The default version is used when the extension version isn\'t specified.</p> <p>This applies only to private extensions you have registered in your account. For public extensions, both those provided by Amazon and published by third parties, CloudFormation returns <code>null</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> <p>To set the default version of an extension, use <a>SetTypeDefaultVersion</a>.</p>',
          }),
      )
      .exactOptional(),
    TypeArn: z
      .intersection(
        TypeArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the extension.' }),
      )
      .exactOptional(),
    LastUpdated: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>When the specified extension version was registered. This applies only to:</p> <ul> <li> <p>Private extensions you have registered in your account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> </li> <li> <p>Public extensions you have activated in your account with auto-update specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">ActivateType</a>.</p> </li> </ul> <p>For all other extension types, CloudFormation returns <code>null</code>.</p>',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the extension.' }),
      )
      .exactOptional(),
    PublisherId: z
      .intersection(
        PublisherIdSchema,
        z
          .any()
          .meta({
            description:
              "The ID of the extension publisher, if the extension is published by a third party. Extensions published by Amazon don't return a publisher ID.",
          }),
      )
      .exactOptional(),
    OriginalTypeName: z
      .intersection(
        TypeNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>For public extensions that have been activated for this account and Region, the type name of the public extension.</p> <p>If you specified a <code>TypeNameAlias</code> when enabling the extension in this account and Region, CloudFormation treats that alias as the extension\'s type name within the account and Region, not the type name of the public extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-alias">Specifying aliases to refer to extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    PublicVersionNumber: z
      .intersection(
        PublicVersionNumberSchema,
        z
          .any()
          .meta({
            description:
              '<p>For public extensions that have been activated for this account and Region, the version of the public extension to be used for CloudFormation operations in this account and Region.</p> <p>How you specified <code>AutoUpdate</code> when enabling the extension affects whether CloudFormation automatically updates the extension in this account and Region when a new version is released. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-auto">Setting CloudFormation to automatically use new versions of extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    LatestPublicVersion: z
      .intersection(
        PublicVersionNumberSchema,
        z
          .any()
          .meta({
            description:
              '<p>For public extensions that have been activated for this account and Region, the latest version of the public extension <i>that is available</i>. For any extensions other than activated third-arty extensions, CloudFormation returns <code>null</code>.</p> <p>How you specified <code>AutoUpdate</code> when enabling the extension affects whether CloudFormation automatically updates the extension in this account and Region when a new version is released. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-auto">Setting CloudFormation to automatically use new versions of extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    PublisherIdentity: z
      .intersection(
        IdentityProviderSchema,
        z
          .any()
          .meta({
            description:
              '<p>The service used to verify the publisher identity.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Registering your account to publish CloudFormation extensions</a> in the <i> CFN-CLI User Guide for Extension Development</i>.</p>',
          }),
      )
      .exactOptional(),
    PublisherName: z
      .intersection(
        PublisherNameSchema,
        z
          .any()
          .meta({
            description:
              'The publisher name, as defined in the public profile for that publisher in the service used to verify the publisher identity.',
          }),
      )
      .exactOptional(),
    IsActivated: z
      .intersection(
        IsActivatedSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether the extension is activated for this account and Region.</p> <p>This applies only to third-party public extensions. Extensions published by Amazon are activated by default.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains summary information about the specified CloudFormation extension.',
  })

export type TypeSummary = z.infer<typeof TypeSummarySchema>

export const TypeSummariesSchema = z.array(TypeSummarySchema)

export type TypeSummaries = z.infer<typeof TypeSummariesSchema>

export const ListTypesOutputSchema = z.object({
  TypeSummaries: z
    .intersection(
      TypeSummariesSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>TypeSummary</code> structures that contain information about the specified extensions.',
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
            "If the request doesn't return all the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        }),
    )
    .exactOptional(),
})

export type ListTypesOutput = z.infer<typeof ListTypesOutputSchema>

export const CategorySchema = z.enum(['REGISTERED', 'ACTIVATED', 'THIRD_PARTY', 'AWS_TYPES'])

export type Category = z.infer<typeof CategorySchema>

export const TypeNamePrefixSchema = z
  .string()
  .regex(/([A-Za-z0-9]{2,64}::){0,2}([A-Za-z0-9]{2,64}:?){0,1}/)
  .min(1)
  .max(204)

export type TypeNamePrefix = z.infer<typeof TypeNamePrefixSchema>

export const PublishTypeOutputSchema = z.object({
  PublicTypeArn: z
    .intersection(
      TypeArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) assigned to the public extension upon publication.',
        }),
    )
    .exactOptional(),
})

export type PublishTypeOutput = z.infer<typeof PublishTypeOutputSchema>

export const RecordHandlerProgressOutputSchema = z.object({})

export type RecordHandlerProgressOutput = z.infer<typeof RecordHandlerProgressOutputSchema>

export const InvalidStateTransitionExceptionSchema = z.any()

export type InvalidStateTransitionException = z.infer<typeof InvalidStateTransitionExceptionSchema>

export const OperationStatusCheckFailedExceptionSchema = z.any()

export type OperationStatusCheckFailedException = z.infer<
  typeof OperationStatusCheckFailedExceptionSchema
>

export const RegisterPublisherOutputSchema = z.object({
  PublisherId: z
    .intersection(
      PublisherIdSchema,
      z
        .any()
        .meta({
          description: 'The ID assigned this account by CloudFormation for publishing extensions.',
        }),
    )
    .exactOptional(),
})

export type RegisterPublisherOutput = z.infer<typeof RegisterPublisherOutputSchema>

export const RegisterTypeOutputSchema = z.object({
  RegistrationToken: z
    .intersection(
      RegistrationTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier for this registration request.</p> <p>Use this registration token when calling <a>DescribeTypeRegistration</a>, which returns information about the status and IDs of the extension registration.</p>',
        }),
    )
    .exactOptional(),
})

export type RegisterTypeOutput = z.infer<typeof RegisterTypeOutputSchema>

export const RollbackStackOutputSchema = z.object({
  StackId: z
    .intersection(StackIdSchema, z.any().meta({ description: 'Unique identifier of the stack.' }))
    .exactOptional(),
})

export type RollbackStackOutput = z.infer<typeof RollbackStackOutputSchema>

export const SetTypeConfigurationOutputSchema = z.object({
  ConfigurationArn: z
    .intersection(
      TypeConfigurationArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) for the configuration data, in this account and Region.</p> <p>Conditional: You must specify <code>ConfigurationArn</code>, or <code>Type</code> and <code>TypeName</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type SetTypeConfigurationOutput = z.infer<typeof SetTypeConfigurationOutputSchema>

export const SetTypeDefaultVersionOutputSchema = z.object({})

export type SetTypeDefaultVersionOutput = z.infer<typeof SetTypeDefaultVersionOutputSchema>

export const StopStackSetOperationOutputSchema = z.object({})

export type StopStackSetOperationOutput = z.infer<typeof StopStackSetOperationOutputSchema>

export const TestTypeOutputSchema = z.object({
  TypeVersionArn: z
    .intersection(
      TypeArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the extension.' }),
    )
    .exactOptional(),
})

export type TestTypeOutput = z.infer<typeof TestTypeOutputSchema>

export const UpdateStackOutputSchema = z
  .object({
    StackId: z
      .intersection(StackIdSchema, z.any().meta({ description: 'Unique identifier of the stack.' }))
      .exactOptional(),
  })
  .meta({ description: 'The output for an <a>UpdateStack</a> action.' })

export type UpdateStackOutput = z.infer<typeof UpdateStackOutputSchema>

export const UpdateStackInstancesOutputSchema = z.object({
  OperationId: z
    .intersection(
      ClientRequestTokenSchema,
      z.any().meta({ description: 'The unique identifier for this stack set operation.' }),
    )
    .exactOptional(),
})

export type UpdateStackInstancesOutput = z.infer<typeof UpdateStackInstancesOutputSchema>

export const UpdateStackSetOutputSchema = z.object({
  OperationId: z
    .intersection(
      ClientRequestTokenSchema,
      z.any().meta({ description: 'The unique ID for this stack set operation.' }),
    )
    .exactOptional(),
})

export type UpdateStackSetOutput = z.infer<typeof UpdateStackSetOutputSchema>

export const UpdateTerminationProtectionOutputSchema = z.object({
  StackId: z
    .intersection(StackIdSchema, z.any().meta({ description: 'The unique ID of the stack.' }))
    .exactOptional(),
})

export type UpdateTerminationProtectionOutput = z.infer<
  typeof UpdateTerminationProtectionOutputSchema
>

export const TemplateParameterSchema = z
  .object({
    ParameterKey: z
      .intersection(
        ParameterKeySchema,
        z.any().meta({ description: 'The name associated with the parameter.' }),
      )
      .exactOptional(),
    DefaultValue: z
      .intersection(
        ParameterValueSchema,
        z.any().meta({ description: 'The default value associated with the parameter.' }),
      )
      .exactOptional(),
    NoEcho: z
      .intersection(
        NoEchoSchema,
        z
          .any()
          .meta({
            description:
              'Flag indicating whether the parameter should be displayed as plain text in logs and UIs.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'User defined description associated with the parameter.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The TemplateParameter data type.' })

export type TemplateParameter = z.infer<typeof TemplateParameterSchema>

export const TemplateParametersSchema = z.array(TemplateParameterSchema)

export type TemplateParameters = z.infer<typeof TemplateParametersSchema>

export const ValidateTemplateOutputSchema = z
  .object({
    Parameters: z
      .intersection(
        TemplateParametersSchema,
        z.any().meta({ description: 'A list of <code>TemplateParameter</code> structures.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description found within the template.' }),
      )
      .exactOptional(),
    Capabilities: z
      .intersection(
        CapabilitiesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The capabilities found within the template. If your template contains IAM resources, you must specify the CAPABILITY_IAM or CAPABILITY_NAMED_IAM value for this parameter when you use the <a>CreateStack</a> or <a>UpdateStack</a> actions with your template; otherwise, those actions return an InsufficientCapabilities error.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p>',
          }),
      )
      .exactOptional(),
    CapabilitiesReason: z
      .intersection(
        CapabilitiesReasonSchema,
        z
          .any()
          .meta({
            description:
              'The list of resources that generated the values in the <code>Capabilities</code> response element.',
          }),
      )
      .exactOptional(),
    DeclaredTransforms: z
      .intersection(
        TransformsListSchema,
        z
          .any()
          .meta({ description: 'A list of the transforms that are declared in the template.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for <a>ValidateTemplate</a> action.' })

export type ValidateTemplateOutput = z.infer<typeof ValidateTemplateOutputSchema>

export const AcceptTermsAndConditionsSchema = z.boolean()

export type AcceptTermsAndConditions = z.infer<typeof AcceptTermsAndConditionsSchema>

export const ActivateOrganizationsAccessInputSchema = z.object({})

export type ActivateOrganizationsAccessInput = z.infer<
  typeof ActivateOrganizationsAccessInputSchema
>

export const ThirdPartyTypeArnSchema = z
  .string()
  .regex(
    /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type\/.+\/[0-9a-zA-Z]{12,40}\/.+/,
  )
  .max(1024)

export type ThirdPartyTypeArn = z.infer<typeof ThirdPartyTypeArnSchema>

export const VersionBumpSchema = z.enum(['MAJOR', 'MINOR'])

export type VersionBump = z.infer<typeof VersionBumpSchema>

export const MajorVersionSchema = z.int().min(1).max(100000)

export type MajorVersion = z.infer<typeof MajorVersionSchema>

export const ActivateTypeInputSchema = z.object({
  Type: z
    .intersection(
      ThirdPartyTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The extension type.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>',
        }),
    )
    .exactOptional(),
  PublicTypeArn: z
    .intersection(
      ThirdPartyTypeArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the public extension.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>',
        }),
    )
    .exactOptional(),
  PublisherId: z
    .intersection(
      PublisherIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the extension publisher.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>',
        }),
    )
    .exactOptional(),
  TypeName: z
    .intersection(
      TypeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the extension.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>',
        }),
    )
    .exactOptional(),
  TypeNameAlias: z
    .intersection(
      TypeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>An alias to assign to the public extension, in this account and Region. If you specify an alias for the extension, CloudFormation treats the alias as the extension type name within this account and Region. You must use the alias to refer to the extension in your templates, API calls, and CloudFormation console.</p> <p>An extension alias must be unique within a given account and Region. You can activate the same public resource multiple times in the same account and Region, using different type name aliases.</p>',
        }),
    )
    .exactOptional(),
  AutoUpdate: z
    .intersection(
      AutoUpdateSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether to automatically update the extension in this account and Region when a new <i>minor</i> version is published by the extension publisher. Major versions released by the publisher must be manually updated.</p> <p>The default is <code>true</code>.</p>',
        }),
    )
    .exactOptional(),
  LoggingConfig: z
    .intersection(
      LoggingConfigSchema,
      z.any().meta({ description: 'Contains logging configuration information for an extension.' }),
    )
    .exactOptional(),
  ExecutionRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description: 'The name of the IAM execution role to use to activate the extension.',
        }),
    )
    .exactOptional(),
  VersionBump: z
    .intersection(
      VersionBumpSchema,
      z
        .any()
        .meta({
          description:
            '<p>Manually updates a previously-activated type to a new major or minor version, if available. You can also use this parameter to update the value of <code>AutoUpdate</code>.</p> <ul> <li> <p> <code>MAJOR</code>: CloudFormation updates the extension to the newest major version, if one is available.</p> </li> <li> <p> <code>MINOR</code>: CloudFormation updates the extension to the newest minor version, if one is available.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  MajorVersion: z
    .intersection(
      MajorVersionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The major version of this extension you want to activate, if multiple major versions are available. The default is the latest major version. CloudFormation uses the latest available <i>minor</i> version of the major version selected.</p> <p>You can specify <code>MajorVersion</code> or <code>VersionBump</code>, but not both.</p>',
        }),
    )
    .exactOptional(),
})

export type ActivateTypeInput = z.infer<typeof ActivateTypeInputSchema>

export const TypeConfigurationIdentifiersSchema = z.array(TypeConfigurationIdentifierSchema).min(1)

export type TypeConfigurationIdentifiers = z.infer<typeof TypeConfigurationIdentifiersSchema>

export const BatchDescribeTypeConfigurationsInputSchema = z.object({
  TypeConfigurationIdentifiers: z.intersection(
    TypeConfigurationIdentifiersSchema,
    z
      .any()
      .meta({ description: 'The list of identifiers for the desired extension configurations.' }),
  ),
})

export type BatchDescribeTypeConfigurationsInput = z.infer<
  typeof BatchDescribeTypeConfigurationsInputSchema
>

export const BoxedMaxResultsSchema = z.int().min(1).max(100)

export type BoxedMaxResults = z.infer<typeof BoxedMaxResultsSchema>

export const CallAsSchema = z.enum(['SELF', 'DELEGATED_ADMIN'])

export type CallAs = z.infer<typeof CallAsSchema>

export const CancelUpdateStackInputSchema = z
  .object({
    StackName: z.intersection(
      StackNameSchema,
      z
        .any()
        .meta({
          description:
            '<note> <p>If you don\'t pass a parameter to <code>StackName</code>, the API returns a response that describes all resources in the account.</p> <p>The IAM policy below can be added to IAM policies when you want to limit resource-level permissions and avoid returning a response when no parameter is sent in the request:</p> <p> <code>{ "Version": "2012-10-17", "Statement": [{ "Effect": "Deny", "Action": "cloudformation:DescribeStacks", "NotResource": "arn:aws:cloudformation:*:*:stack/*/*" }] }</code> </p> </note> <p>The name or the unique stack ID that\'s associated with the stack.</p>',
        }),
    ),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              "A unique identifier for this <code>CancelUpdateStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to cancel an update on a stack with the same name. You might retry <code>CancelUpdateStack</code> requests to ensure that CloudFormation successfully received them.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <a>CancelUpdateStack</a> action.' })

export type CancelUpdateStackInput = z.infer<typeof CancelUpdateStackInputSchema>

export const ChangeSetNameOrIdSchema = z
  .string()
  .regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
  .min(1)
  .max(1600)

export type ChangeSetNameOrId = z.infer<typeof ChangeSetNameOrIdSchema>

export const ChangeSetTypeSchema = z.enum(['CREATE', 'UPDATE', 'IMPORT'])

export type ChangeSetType = z.infer<typeof ChangeSetTypeSchema>

export const ClientTokenSchema = z.string().min(1).max(128)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const ConnectionArnSchema = z
  .string()
  .regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/)
  .min(1)
  .max(256)

export type ConnectionArn = z.infer<typeof ConnectionArnSchema>

export const StackNameOrIdSchema = z
  .string()
  .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
  .min(1)

export type StackNameOrId = z.infer<typeof StackNameOrIdSchema>

export const ResourcesToSkipSchema = z.array(ResourceToSkipSchema)

export type ResourcesToSkip = z.infer<typeof ResourcesToSkipSchema>

export const ContinueUpdateRollbackInputSchema = z
  .object({
    StackName: z.intersection(
      StackNameOrIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name or the unique ID of the stack that you want to continue rolling back.</p> <note> <p>Don't specify the name of a nested stack (a stack that was created by using the <code>AWS::CloudFormation::Stack</code> resource). Instead, use this operation on the parent stack (the stack that contains the <code>AWS::CloudFormation::Stack</code> resource).</p> </note>",
        }),
    ),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to roll back the stack. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least permission.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that's generated from your user credentials.</p>",
          }),
      )
      .exactOptional(),
    ResourcesToSkip: z
      .intersection(
        ResourcesToSkipSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of the logical IDs of the resources that CloudFormation skips during the continue update rollback operation. You can specify only resources that are in the <code>UPDATE_FAILED</code> state because a rollback failed. You can't specify resources that are in the <code>UPDATE_FAILED</code> state for other reasons, for example, because an update was canceled. To check why a resource update failed, use the <a>DescribeStackResources</a> action, and view the resource status reason.</p> <important> <p>Specify this property to skip rolling back resources that CloudFormation can't successfully roll back. We recommend that you <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html#troubleshooting-errors-update-rollback-failed\"> troubleshoot</a> resources before skipping them. CloudFormation sets the status of the specified resources to <code>UPDATE_COMPLETE</code> and continues to roll back the stack. After the rollback is complete, the state of the skipped resources will be inconsistent with the state of the resources in the stack template. Before performing another stack update, you must update the stack or resources to be consistent with each other. If you don't, subsequent stack updates might fail, and the stack will become unrecoverable.</p> </important> <p>Specify the minimum number of resources required to successfully roll back your stack. For example, a failed resource update might cause dependent resources to fail. In this case, it might not be necessary to skip the dependent resources.</p> <p>To skip resources that are part of nested stacks, use the following format: <code>NestedStackName.ResourceLogicalID</code>. If you want to specify the logical ID of a stack resource (<code>Type: AWS::CloudFormation::Stack</code>) in the <code>ResourcesToSkip</code> list, then its corresponding embedded stack must be in one of the following states: <code>DELETE_IN_PROGRESS</code>, <code>DELETE_COMPLETE</code>, or <code>DELETE_FAILED</code>.</p> <note> <p>Don't confuse a child stack's name with its corresponding logical ID defined in the parent stack. For an example of a continue update rollback operation with nested stacks, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html#nested-stacks\">Using ResourcesToSkip to recover a nested stacks hierarchy</a>.</p> </note>",
          }),
      )
      .exactOptional(),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              "A unique identifier for this <code>ContinueUpdateRollback</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to continue the rollback to a stack with the same name. You might retry <code>ContinueUpdateRollback</code> requests to ensure that CloudFormation successfully received them.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <a>ContinueUpdateRollback</a> action.' })

export type ContinueUpdateRollbackInput = z.infer<typeof ContinueUpdateRollbackInputSchema>

export const TemplateURLSchema = z.string().min(1).max(1024)

export type TemplateURL = z.infer<typeof TemplateURLSchema>

export const UsePreviousTemplateSchema = z.boolean()

export type UsePreviousTemplate = z.infer<typeof UsePreviousTemplateSchema>

export const ResourcesToImportSchema = z.array(ResourceToImportSchema).max(200)

export type ResourcesToImport = z.infer<typeof ResourcesToImportSchema>

export const CreateChangeSetInputSchema = z
  .object({
    StackName: z.intersection(
      StackNameOrIdSchema,
      z
        .any()
        .meta({
          description:
            "The name or the unique ID of the stack for which you are creating a change set. CloudFormation generates the change set by comparing this stack's information with the information that you submit, such as a modified template or different parameter input values.",
        }),
    ),
    TemplateBody: z
      .intersection(
        TemplateBodySchema,
        z
          .any()
          .meta({
            description:
              '<p>A structure that contains the body of the revised template, with a minimum length of 1 byte and a maximum length of 51,200 bytes. CloudFormation generates the change set by comparing this template with the template of the stack that you specified.</p> <p>Conditional: You must specify only <code>TemplateBody</code> or <code>TemplateURL</code>.</p>',
          }),
      )
      .exactOptional(),
    TemplateURL: z
      .intersection(
        TemplateURLSchema,
        z
          .any()
          .meta({
            description:
              "<p>The location of the file that contains the revised template. The URL must point to a template (max size: 460,800 bytes) that's located in an Amazon S3 bucket or a Systems Manager document. CloudFormation generates the change set by comparing this template with the stack that you specified.</p> <p>Conditional: You must specify only <code>TemplateBody</code> or <code>TemplateURL</code>.</p>",
          }),
      )
      .exactOptional(),
    UsePreviousTemplate: z
      .intersection(
        UsePreviousTemplateSchema,
        z
          .any()
          .meta({
            description:
              "Whether to reuse the template that's associated with the stack to create the change set.",
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>Parameter</code> structures that specify input parameters for the change set. For more information, see the <a>Parameter</a> data type.',
          }),
      )
      .exactOptional(),
    Capabilities: z
      .intersection(
        CapabilitiesSchema,
        z
          .any()
          .meta({
            description:
              '<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to create the stack.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we suggest that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM resources in CloudFormation templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some template contain macros. Macros perform custom processing on templates; this can include simple actions like find-and-replace operations, all the way to extensive transformations of entire templates. Because of this, users typically create a change set from the processed template, so that they can review the changes resulting from the macros before actually creating the stack. If your stack template contains one or more macros, and you choose to create a stack directly from the processed template, without first reviewing the resulting changes in a change set, you must acknowledge this capability. This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.</p> <note> <p>This capacity doesn\'t apply to creating change sets, and specifying it when creating change sets has no effect.</p> <p>If you want to create a stack from a stack template that contains macros <i>and</i> nested stacks, you must create or update the stack directly from the template using the <a>CreateStack</a> or <a>UpdateStack</a> action, and specifying this capability.</p> </note> <p>For more information about macros, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html">Using CloudFormation macros to perform custom processing on templates</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ResourceTypes: z
      .intersection(
        ResourceTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The template resource types that you have permissions to work with if you execute this change set, such as <code>AWS::EC2::Instance</code>, <code>AWS::EC2::*</code>, or <code>Custom::MyCustomInstance</code>.</p> <p>If the list of resource types doesn\'t include a resource type that you\'re updating, the stack update fails. By default, CloudFormation grants permissions to all resource types. Identity and Access Management (IAM) uses this parameter for condition keys in IAM policies for CloudFormation. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html">Controlling access with Identity and Access Management</a> in the CloudFormation User Guide.</p>',
          }),
      )
      .exactOptional(),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes when executing the change set. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least permission.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that is generated from your user credentials.</p>",
          }),
      )
      .exactOptional(),
    RollbackConfiguration: z
      .intersection(
        RollbackConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
          }),
      )
      .exactOptional(),
    NotificationARNs: z
      .intersection(
        NotificationARNsSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Names (ARNs) of Amazon Simple Notification Service (Amazon SNS) topics that CloudFormation associates with the stack. To remove all associated notification topics, specify an empty list.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'Key-value pairs to associate with this stack. CloudFormation also propagates these tags to resources in the stack. You can specify a maximum of 50 tags.',
          }),
      )
      .exactOptional(),
    ChangeSetName: z.intersection(
      ChangeSetNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the change set. The name must be unique among all change sets that are associated with the specified stack.</p> <p>A change set name can contain only alphanumeric, case sensitive characters, and hyphens. It must start with an alphabetical character and can't exceed 128 characters.</p>",
        }),
    ),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              "A unique identifier for this <code>CreateChangeSet</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to create another change set with the same name. You might retry <code>CreateChangeSet</code> requests to ensure that CloudFormation successfully received them.",
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description to help you identify this change set.' }),
      )
      .exactOptional(),
    ChangeSetType: z
      .intersection(
        ChangeSetTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of change set operation. To create a change set for a new stack, specify <code>CREATE</code>. To create a change set for an existing stack, specify <code>UPDATE</code>. To create a change set for an import operation, specify <code>IMPORT</code>.</p> <p>If you create a change set for a new stack, CloudFormation creates a stack with a unique stack ID, but no template or resources. The stack will be in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-describing-stacks.html#d0e11995">REVIEW_IN_PROGRESS</a> state until you execute the change set.</p> <p>By default, CloudFormation specifies <code>UPDATE</code>. You can\'t use the <code>UPDATE</code> type to create a change set for a new stack or the <code>CREATE</code> type to create a change set for an existing stack.</p>',
          }),
      )
      .exactOptional(),
    ResourcesToImport: z
      .intersection(
        ResourcesToImportSchema,
        z.any().meta({ description: 'The resources to import into your stack.' }),
      )
      .exactOptional(),
    IncludeNestedStacks: z
      .intersection(
        IncludeNestedStacksSchema,
        z
          .any()
          .meta({
            description:
              'Creates a change set for the all nested stacks specified in the template. The default behavior of this action is set to <code>False</code>. To include nested sets in a change set, specify <code>True</code>.',
          }),
      )
      .exactOptional(),
    OnStackFailure: z
      .intersection(
        OnStackFailureSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines what action will be taken if stack creation fails. If this parameter is specified, the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation must not be specified. This must be one of these values:</p> <ul> <li> <p> <code>DELETE</code> - Deletes the change set if the stack creation fails. This is only valid when the <code>ChangeSetType</code> parameter is set to <code>CREATE</code>. If the deletion of the stack fails, the status of the stack is <code>DELETE_FAILED</code>.</p> </li> <li> <p> <code>DO_NOTHING</code> - if the stack creation fails, do nothing. This is equivalent to specifying <code>true</code> for the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation.</p> </li> <li> <p> <code>ROLLBACK</code> - if the stack creation fails, roll back the stack. This is equivalent to specifying <code>false</code> for the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation.</p> </li> </ul> <p>For nested stacks, when the <code>OnStackFailure</code> parameter is set to <code>DELETE</code> for the change set for the parent stack, any failure in a child stack will cause the parent stack creation to fail and all stacks to be deleted.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <a>CreateChangeSet</a> action.' })

export type CreateChangeSetInput = z.infer<typeof CreateChangeSetInputSchema>

export const OnFailureSchema = z.enum(['DO_NOTHING', 'ROLLBACK', 'DELETE'])

export type OnFailure = z.infer<typeof OnFailureSchema>

export const StackPolicyURLSchema = z.string().min(1).max(1350)

export type StackPolicyURL = z.infer<typeof StackPolicyURLSchema>

export const CreateStackInputSchema = z
  .object({
    StackName: z.intersection(
      StackNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name that's associated with the stack. The name must be unique in the Region in which you are creating the stack.</p> <note> <p>A stack name can contain only alphanumeric characters (case sensitive) and hyphens. It must start with an alphabetical character and can't be longer than 128 characters.</p> </note>",
        }),
    ),
    TemplateBody: z
      .intersection(
        TemplateBodySchema,
        z
          .any()
          .meta({
            description:
              '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the <code>TemplateBody</code> or the <code>TemplateURL</code> parameter, but not both.</p>',
          }),
      )
      .exactOptional(),
    TemplateURL: z
      .intersection(
        TemplateURLSchema,
        z
          .any()
          .meta({
            description:
              '<p>Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information, go to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the <code>TemplateBody</code> or the <code>TemplateURL</code> parameter, but not both.</p>',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>Parameter</code> structures that specify input parameters for the stack. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_Parameter.html">Parameter</a> data type.',
          }),
      )
      .exactOptional(),
    DisableRollback: z
      .intersection(
        DisableRollbackSchema,
        z
          .any()
          .meta({
            description:
              '<p>Set to <code>true</code> to disable rollback of the stack if stack creation failed. You can specify either <code>DisableRollback</code> or <code>OnFailure</code>, but not both.</p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    RollbackConfiguration: z
      .intersection(
        RollbackConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
          }),
      )
      .exactOptional(),
    TimeoutInMinutes: z
      .intersection(
        TimeoutMinutesSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time that can pass before the stack status becomes CREATE_FAILED; if <code>DisableRollback</code> is not set or is set to <code>false</code>, the stack will be rolled back.',
          }),
      )
      .exactOptional(),
    NotificationARNs: z
      .intersection(
        NotificationARNsSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Simple Notification Service (Amazon SNS) topic ARNs to publish stack related events. You can find your Amazon SNS topic ARNs using the Amazon SNS console or your Command Line Interface (CLI).',
          }),
      )
      .exactOptional(),
    Capabilities: z
      .intersection(
        CapabilitiesSchema,
        z
          .any()
          .meta({
            description:
              '<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to create the stack.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we recommend that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some template contain macros. Macros perform custom processing on templates; this can include simple actions like find-and-replace operations, all the way to extensive transformations of entire templates. Because of this, users typically create a change set from the processed template, so that they can review the changes resulting from the macros before actually creating the stack. If your stack template contains one or more macros, and you choose to create a stack directly from the processed template, without first reviewing the resulting changes in a change set, you must acknowledge this capability. This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.</p> <p>If you want to create a stack from a stack template that contains macros <i>and</i> nested stacks, you must create the stack directly from the template using this capability.</p> <important> <p>You should only create stacks directly from a stack template that contains macros if you know what processing the macro performs.</p> <p>Each macro relies on an underlying Lambda service function for processing stack templates. Be aware that the Lambda function owner can update the function operation without CloudFormation being notified.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html">Using CloudFormation macros to perform custom processing on templates</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ResourceTypes: z
      .intersection(
        ResourceTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The template resource types that you have permissions to work with for this create stack action, such as <code>AWS::EC2::Instance</code>, <code>AWS::EC2::*</code>, or <code>Custom::MyCustomInstance</code>. Use the following syntax to describe template resource types: <code>AWS::*</code> (for all Amazon Web Services resources), <code>Custom::*</code> (for all custom resources), <code>Custom::<i>logical_ID</i> </code> (for a specific custom resource), <code>AWS::<i>service_name</i>::*</code> (for all resources of a particular Amazon Web Services service), and <code>AWS::<i>service_name</i>::<i>resource_logical_ID</i> </code> (for a specific Amazon Web Services resource).</p> <p>If the list of resource types doesn\'t include a resource that you\'re creating, the stack creation fails. By default, CloudFormation grants permissions to all resource types. Identity and Access Management (IAM) uses this parameter for CloudFormation-specific condition keys in IAM policies. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html">Controlling Access with Identity and Access Management</a>.</p>',
          }),
      )
      .exactOptional(),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to create the stack. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least privilege.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that's generated from your user credentials.</p>",
          }),
      )
      .exactOptional(),
    OnFailure: z
      .intersection(
        OnFailureSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines what action will be taken if stack creation fails. This must be one of: <code>DO_NOTHING</code>, <code>ROLLBACK</code>, or <code>DELETE</code>. You can specify either <code>OnFailure</code> or <code>DisableRollback</code>, but not both.</p> <p>Default: <code>ROLLBACK</code> </p>',
          }),
      )
      .exactOptional(),
    StackPolicyBody: z
      .intersection(
        StackPolicyBodySchema,
        z
          .any()
          .meta({
            description:
              'Structure containing the stack policy body. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html"> Prevent Updates to Stack Resources</a> in the <i>CloudFormation User Guide</i>. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.',
          }),
      )
      .exactOptional(),
    StackPolicyURL: z
      .intersection(
        StackPolicyURLSchema,
        z
          .any()
          .meta({
            description:
              'Location of a file containing the stack policy. The URL must point to a policy (maximum size: 16 KB) located in an S3 bucket in the same Region as the stack. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'Key-value pairs to associate with this stack. CloudFormation also propagates these tags to the resources created in the stack. A maximum number of 50 tags can be specified.',
          }),
      )
      .exactOptional(),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              "<p>A unique identifier for this <code>CreateStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to create a stack with the same name. You might retry <code>CreateStack</code> requests to ensure that CloudFormation successfully received them.</p> <p>All events initiated by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>",
          }),
      )
      .exactOptional(),
    EnableTerminationProtection: z
      .intersection(
        EnableTerminationProtectionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether to enable termination protection on the specified stack. If a user attempts to delete a stack with termination protection enabled, the operation fails and the stack remains unchanged. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html">Protecting a Stack From Being Deleted</a> in the <i>CloudFormation User Guide</i>. Termination protection is deactivated on stacks by default.</p> <p>For <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">nested stacks</a>, termination protection is set on the root stack and can\'t be changed directly on the nested stack.</p>',
          }),
      )
      .exactOptional(),
    RetainExceptOnCreate: z
      .intersection(
        RetainExceptOnCreateSchema,
        z
          .any()
          .meta({
            description:
              'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for <a>CreateStack</a> action.' })

export type CreateStackInput = z.infer<typeof CreateStackInputSchema>

export const CreateStackInstancesInputSchema = z.object({
  StackSetName: z.intersection(
    StackSetNameSchema,
    z
      .any()
      .meta({
        description:
          'The name or unique ID of the stack set that you want to create stack instances from.',
      }),
  ),
  Accounts: z
    .intersection(
      AccountListSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Self-managed permissions] The names of one or more Amazon Web Services accounts that you want to create stack instances in the specified Region(s) for.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
        }),
    )
    .exactOptional(),
  DeploymentTargets: z
    .intersection(
      DeploymentTargetsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] The Organizations accounts for which to create stack instances in the specified Amazon Web Services Regions.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
        }),
    )
    .exactOptional(),
  Regions: z.intersection(
    RegionListSchema,
    z
      .any()
      .meta({
        description:
          'The names of one or more Amazon Web Services Regions where you want to create stack instances using the specified Amazon Web Services accounts.',
      }),
  ),
  ParameterOverrides: z
    .intersection(
      ParametersSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of stack set parameters whose values you want to override in the selected stack instances.</p> <p>Any overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions. When specifying parameters and their values, be aware of how CloudFormation sets parameter values during stack instance operations:</p> <ul> <li> <p>To override the current value for a parameter, include the parameter and specify its value.</p> </li> <li> <p>To leave an overridden parameter set to its present value, include the parameter and specify <code>UsePreviousValue</code> as <code>true</code>. (You can't specify both a value and set <code>UsePreviousValue</code> to <code>true</code>.)</p> </li> <li> <p>To set an overridden parameter back to the value specified in the stack set, specify a parameter list but don't include the parameter in the list.</p> </li> <li> <p>To leave all parameters set to their present values, don't specify this property at all.</p> </li> </ul> <p>During stack set updates, any parameter values overridden for a stack instance aren't updated, but retain their overridden value.</p> <p>You can only override the parameter <i>values</i> that are specified in the stack set; to add or delete a parameter itself, use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html\">UpdateStackSet</a> to update the stack set template.</p>",
        }),
    )
    .exactOptional(),
  OperationPreferences: z
    .intersection(
      StackSetOperationPreferencesSchema,
      z
        .any()
        .meta({
          description: 'Preferences for how CloudFormation performs this stack set operation.',
        }),
    )
    .exactOptional(),
  OperationId: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>The unique identifier for this stack set operation.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You might retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p> <p>Repeating this stack set operation with a new operation ID retries all stack instances whose status is <code>OUTDATED</code>.</p>",
        }),
    )
    .exactOptional(),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateStackInstancesInput = z.infer<typeof CreateStackInstancesInputSchema>

export const CreateStackSetInputSchema = z.object({
  StackSetName: z.intersection(
    StackSetNameSchema,
    z
      .any()
      .meta({
        description:
          "<p>The name to associate with the stack set. The name must be unique in the Region where you create your stack set.</p> <note> <p>A stack name can contain only alphanumeric characters (case-sensitive) and hyphens. It must start with an alphabetic character and can't be longer than 128 characters.</p> </note>",
      }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description:
            "A description of the stack set. You can use the description to identify the stack set's purpose or other important information.",
        }),
    )
    .exactOptional(),
  TemplateBody: z
    .intersection(
      TemplateBodySchema,
      z
        .any()
        .meta({
          description:
            '<p>The structure that contains the template body, with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the TemplateBody or the TemplateURL parameter, but not both.</p>',
        }),
    )
    .exactOptional(),
  TemplateURL: z
    .intersection(
      TemplateURLSchema,
      z
        .any()
        .meta({
          description:
            '<p>The location of the file that contains the template body. The URL must point to a template (maximum size: 460,800 bytes) that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the TemplateBody or the TemplateURL parameter, but not both.</p>',
        }),
    )
    .exactOptional(),
  StackId: z
    .intersection(
      StackIdSchema,
      z
        .any()
        .meta({
          description:
            'The stack ID you are importing into a new stack set. Specify the Amazon Resource Name (ARN) of the stack.',
        }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      ParametersSchema,
      z.any().meta({ description: 'The input parameters for the stack set template.' }),
    )
    .exactOptional(),
  Capabilities: z
    .intersection(
      CapabilitiesSchema,
      z
        .any()
        .meta({
          description:
            '<p>In some cases, you must explicitly acknowledge that your stack set template contains certain capabilities in order for CloudFormation to create the stack set and related stack instances.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stack sets, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we recommend that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some templates reference macros. If your stack set template references one or more macros, you must create the stack set directly from the processed template, without first reviewing the resulting changes in a change set. To create the stack set directly, you must acknowledge this capability. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/template-macros.html">Using CloudFormation Macros to Perform Custom Processing on Templates</a>.</p> <important> <p>Stack sets with service-managed permissions don\'t currently support the use of macros in templates. (This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.) Even if you specify this capability for a stack set with service-managed permissions, if you reference a macro in your template the stack set operation will fail.</p> </important> </li> </ul>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The key-value pairs to associate with this stack set and the stacks created from it. CloudFormation also propagates these tags to supported resources that are created in the stacks. A maximum number of 50 tags can be specified.</p> <p>If you specify tags as part of a <code>CreateStackSet</code> action, CloudFormation checks to see if you have the required IAM permission to tag resources. If you don't, the entire <code>CreateStackSet</code> action fails with an <code>access denied</code> error, and the stack set is not created.</p>",
        }),
    )
    .exactOptional(),
  AdministrationRoleARN: z
    .intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM role to use to create this stack set.</p> <p>Specify an IAM role only if you are using customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/stacksets-prereqs.html">Prerequisites: Granting Permissions for Stack Set Operations</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  ExecutionRoleName: z
    .intersection(
      ExecutionRoleNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the IAM execution role to use to create the stack set. If you do not specify an execution role, CloudFormation uses the <code>AWSCloudFormationStackSetExecutionRole</code> role for the stack set operation.</p> <p>Specify an IAM role only if you are using customized execution roles to control which stack resources users and groups can include in their stack sets.</p>',
        }),
    )
    .exactOptional(),
  PermissionModel: z
    .intersection(
      PermissionModelsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Describes how the IAM roles required for stack set operations are created. By default, <code>SELF-MANAGED</code> is specified.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  AutoDeployment: z
    .intersection(
      AutoDeploymentSchema,
      z
        .any()
        .meta({
          description:
            'Describes whether StackSets automatically deploys to Organizations accounts that are added to the target organization or organizational unit (OU). Specify only if <code>PermissionModel</code> is <code>SERVICE_MANAGED</code>.',
        }),
    )
    .exactOptional(),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>To create a stack set with service-managed permissions while signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>To create a stack set with service-managed permissions while signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated admin in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul> <p>Stack sets with service-managed permissions are created in the management account, including stack sets that are created by delegated administrators.</p>',
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>A unique identifier for this <code>CreateStackSet</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to create another stack set with the same name. You might retry <code>CreateStackSet</code> requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p>",
        }),
    )
    .exactOptional(),
  ManagedExecution: z
    .intersection(
      ManagedExecutionSchema,
      z
        .any()
        .meta({
          description:
            'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
        }),
    )
    .exactOptional(),
})

export type CreateStackSetInput = z.infer<typeof CreateStackSetInputSchema>

export const DeactivateOrganizationsAccessInputSchema = z.object({})

export type DeactivateOrganizationsAccessInput = z.infer<
  typeof DeactivateOrganizationsAccessInputSchema
>

export const DeactivateTypeInputSchema = z.object({
  TypeName: z
    .intersection(
      TypeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type name of the extension, in this account and Region. If you specified a type name alias when enabling the extension, use the type name alias.</p> <p>Conditional: You must specify either <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      ThirdPartyTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The extension type.</p> <p>Conditional: You must specify either <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      PrivateTypeArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) for the extension, in this account and Region.</p> <p>Conditional: You must specify either <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type DeactivateTypeInput = z.infer<typeof DeactivateTypeInputSchema>

export const DeleteChangeSetInputSchema = z
  .object({
    ChangeSetName: z.intersection(
      ChangeSetNameOrIdSchema,
      z
        .any()
        .meta({
          description:
            'The name or Amazon Resource Name (ARN) of the change set that you want to delete.',
        }),
    ),
    StackName: z
      .intersection(
        StackNameOrIdSchema,
        z
          .any()
          .meta({
            description:
              "If you specified the name of a change set to delete, specify the stack name or Amazon Resource Name (ARN) that's associated with it.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <a>DeleteChangeSet</a> action.' })

export type DeleteChangeSetInput = z.infer<typeof DeleteChangeSetInputSchema>

export const RetainResourcesSchema = z.array(LogicalResourceIdSchema)

export type RetainResources = z.infer<typeof RetainResourcesSchema>

export const DeleteStackInputSchema = z
  .object({
    StackName: z.intersection(
      StackNameSchema,
      z
        .any()
        .meta({ description: "The name or the unique stack ID that's associated with the stack." }),
    ),
    RetainResources: z
      .intersection(
        RetainResourcesSchema,
        z
          .any()
          .meta({
            description:
              "<p>For stacks in the <code>DELETE_FAILED</code> state, a list of resource logical IDs that are associated with the resources you want to retain. During deletion, CloudFormation deletes the stack but doesn't delete the retained resources.</p> <p>Retaining resources is useful when you can't delete a resource, such as a non-empty S3 bucket, but you want to delete the stack.</p>",
          }),
      )
      .exactOptional(),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to delete the stack. CloudFormation uses the role's credentials to make calls on your behalf.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that's generated from your user credentials.</p>",
          }),
      )
      .exactOptional(),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              "<p>A unique identifier for this <code>DeleteStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to delete a stack with the same name. You might retry <code>DeleteStack</code> requests to ensure that CloudFormation successfully received them.</p> <p>All events initiated by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for <a>DeleteStack</a> action.' })

export type DeleteStackInput = z.infer<typeof DeleteStackInputSchema>

export const RetainStacksSchema = z.boolean()

export type RetainStacks = z.infer<typeof RetainStacksSchema>

export const DeleteStackInstancesInputSchema = z.object({
  StackSetName: z.intersection(
    StackSetNameSchema,
    z
      .any()
      .meta({
        description:
          'The name or unique ID of the stack set that you want to delete stack instances for.',
      }),
  ),
  Accounts: z
    .intersection(
      AccountListSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Self-managed permissions] The names of the Amazon Web Services accounts that you want to delete stack instances for.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
        }),
    )
    .exactOptional(),
  DeploymentTargets: z
    .intersection(
      DeploymentTargetsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] The Organizations accounts from which to delete stack instances.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
        }),
    )
    .exactOptional(),
  Regions: z.intersection(
    RegionListSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services Regions where you want to delete stack set instances.',
      }),
  ),
  OperationPreferences: z
    .intersection(
      StackSetOperationPreferencesSchema,
      z
        .any()
        .meta({
          description: 'Preferences for how CloudFormation performs this stack set operation.',
        }),
    )
    .exactOptional(),
  RetainStacks: z.intersection(
    RetainStacksSchema,
    z
      .any()
      .meta({
        description:
          '<p>Removes the stack instances from the specified stack set, but doesn\'t delete the stacks. You can\'t reassociate a retained stack or add an existing, saved stack to a new stack set.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
      }),
  ),
  OperationId: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>The unique identifier for this stack set operation.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You can retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>Repeating this stack set operation with a new operation ID retries all stack instances whose status is <code>OUTDATED</code>.</p>",
        }),
    )
    .exactOptional(),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DeleteStackInstancesInput = z.infer<typeof DeleteStackInstancesInputSchema>

export const DeleteStackSetInputSchema = z.object({
  StackSetName: z.intersection(
    StackSetNameSchema,
    z
      .any()
      .meta({
        description:
          "The name or unique ID of the stack set that you're deleting. You can obtain this value by running <a>ListStackSets</a>.",
      }),
  ),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DeleteStackSetInput = z.infer<typeof DeleteStackSetInputSchema>

export const DeregisterTypeInputSchema = z.object({
  Arn: z
    .intersection(
      PrivateTypeArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      RegistryTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
    )
    .exactOptional(),
  TypeName: z
    .intersection(
      TypeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
    )
    .exactOptional(),
  VersionId: z
    .intersection(
      TypeVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it is registered.',
        }),
    )
    .exactOptional(),
})

export type DeregisterTypeInput = z.infer<typeof DeregisterTypeInputSchema>

export const DescribeAccountLimitsInputSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A string that identifies the next page of limits that you want to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <a>DescribeAccountLimits</a> action.' })

export type DescribeAccountLimitsInput = z.infer<typeof DescribeAccountLimitsInputSchema>

export const DescribeChangeSetHooksInputSchema = z.object({
  ChangeSetName: z.intersection(
    ChangeSetNameOrIdSchema,
    z
      .any()
      .meta({
        description:
          'The name or Amazon Resource Name (ARN) of the change set that you want to describe.',
      }),
  ),
  StackName: z
    .intersection(
      StackNameOrIdSchema,
      z
        .any()
        .meta({
          description:
            'If you specified the name of a change set, specify the stack name or stack ID (ARN) of the change set you want to describe.',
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
            'A string, provided by the <code>DescribeChangeSetHooks</code> response output, that identifies the next page of information that you want to retrieve.',
        }),
    )
    .exactOptional(),
  LogicalResourceId: z
    .intersection(
      LogicalResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'If specified, lists only the hooks related to the specified <code>LogicalResourceId</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeChangeSetHooksInput = z.infer<typeof DescribeChangeSetHooksInputSchema>

export const DescribeChangeSetInputSchema = z
  .object({
    ChangeSetName: z.intersection(
      ChangeSetNameOrIdSchema,
      z
        .any()
        .meta({
          description:
            'The name or Amazon Resource Name (ARN) of the change set that you want to describe.',
        }),
    ),
    StackName: z
      .intersection(
        StackNameOrIdSchema,
        z
          .any()
          .meta({
            description:
              'If you specified the name of a change set, specify the stack name or ID (ARN) of the change set you want to describe.',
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
              'A string (provided by the <a>DescribeChangeSet</a> response output) that identifies the next page of information that you want to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <a>DescribeChangeSet</a> action.' })

export type DescribeChangeSetInput = z.infer<typeof DescribeChangeSetInputSchema>

export const DescribeOrganizationsAccessInputSchema = z.object({
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DescribeOrganizationsAccessInput = z.infer<
  typeof DescribeOrganizationsAccessInputSchema
>

export const DescribePublisherInputSchema = z.object({
  PublisherId: z
    .intersection(
      PublisherIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>The ID of the extension publisher.</p> <p>If you don't supply a <code>PublisherId</code>, and you have registered as an extension publisher, <code>DescribePublisher</code> returns information about your own publisher account.</p>",
        }),
    )
    .exactOptional(),
})

export type DescribePublisherInput = z.infer<typeof DescribePublisherInputSchema>

export const DescribeStackDriftDetectionStatusInputSchema = z.object({
  StackDriftDetectionId: z.intersection(
    StackDriftDetectionIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the drift detection results of this operation.</p> <p>CloudFormation generates new results, with a new drift detection ID, each time this operation is run. However, the number of drift results CloudFormation retains for any given stack, and for how long, may vary.</p>',
      }),
  ),
})

export type DescribeStackDriftDetectionStatusInput = z.infer<
  typeof DescribeStackDriftDetectionStatusInputSchema
>

export const DescribeStackEventsInputSchema = z
  .object({
    StackName: z
      .intersection(
        StackNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name or the unique stack ID that's associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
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
              'A string that identifies the next page of events that you want to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for <a>DescribeStackEvents</a> action.' })

export type DescribeStackEventsInput = z.infer<typeof DescribeStackEventsInputSchema>

export const DescribeStackInstanceInputSchema = z.object({
  StackSetName: z.intersection(
    StackSetNameSchema,
    z
      .any()
      .meta({
        description:
          'The name or the unique stack ID of the stack set that you want to get stack instance information for.',
      }),
  ),
  StackInstanceAccount: z.intersection(
    AccountSchema,
    z
      .any()
      .meta({
        description:
          "The ID of an Amazon Web Services account that's associated with this stack instance.",
      }),
  ),
  StackInstanceRegion: z.intersection(
    RegionSchema,
    z
      .any()
      .meta({ description: "The name of a Region that's associated with this stack instance." }),
  ),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DescribeStackInstanceInput = z.infer<typeof DescribeStackInstanceInputSchema>

export const StackResourceDriftStatusFiltersSchema = z
  .array(StackResourceDriftStatusSchema)
  .min(1)
  .max(4)

export type StackResourceDriftStatusFilters = z.infer<typeof StackResourceDriftStatusFiltersSchema>

export const DescribeStackResourceDriftsInputSchema = z.object({
  StackName: z.intersection(
    StackNameOrIdSchema,
    z.any().meta({ description: 'The name of the stack for which you want drift information.' }),
  ),
  StackResourceDriftStatusFilters: z
    .intersection(
      StackResourceDriftStatusFiltersSchema,
      z
        .any()
        .meta({
          description:
            "<p>The resource drift status values to use as filters for the resource drift results returned.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration in that the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected template values.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation doesn't currently return this value.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A string that identifies the next page of stack resource drift results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      BoxedMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeStackResourceDriftsInput = z.infer<
  typeof DescribeStackResourceDriftsInputSchema
>

export const DescribeStackResourceInputSchema = z
  .object({
    StackName: z.intersection(
      StackNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name or the unique stack ID that's associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
        }),
    ),
    LogicalResourceId: z.intersection(
      LogicalResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The logical name of the resource as specified in the template.</p> <p>Default: There is no default value.</p>',
        }),
    ),
  })
  .meta({ description: 'The input for <a>DescribeStackResource</a> action.' })

export type DescribeStackResourceInput = z.infer<typeof DescribeStackResourceInputSchema>

export const DescribeStackResourcesInputSchema = z
  .object({
    StackName: z
      .intersection(
        StackNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name or the unique stack ID that is associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p> <p>Required: Conditional. If you don't specify <code>StackName</code>, you must specify <code>PhysicalResourceId</code>.</p>",
          }),
      )
      .exactOptional(),
    LogicalResourceId: z
      .intersection(
        LogicalResourceIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The logical name of the resource as specified in the template.</p> <p>Default: There is no default value.</p>',
          }),
      )
      .exactOptional(),
    PhysicalResourceId: z
      .intersection(
        PhysicalResourceIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.</p> <p>For example, for an Amazon Elastic Compute Cloud (EC2) instance, <code>PhysicalResourceId</code> corresponds to the <code>InstanceId</code>. You can pass the EC2 <code>InstanceId</code> to <code>DescribeStackResources</code> to find which stack the instance belongs to and what other resources are part of the stack.</p> <p>Required: Conditional. If you don't specify <code>PhysicalResourceId</code>, you must specify <code>StackName</code>.</p> <p>Default: There is no default value.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for <a>DescribeStackResources</a> action.' })

export type DescribeStackResourcesInput = z.infer<typeof DescribeStackResourcesInputSchema>

export const DescribeStackSetInputSchema = z.object({
  StackSetName: z.intersection(
    StackSetNameSchema,
    z
      .any()
      .meta({ description: 'The name or unique ID of the stack set whose description you want.' }),
  ),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DescribeStackSetInput = z.infer<typeof DescribeStackSetInputSchema>

export const DescribeStackSetOperationInputSchema = z.object({
  StackSetName: z.intersection(
    StackSetNameSchema,
    z
      .any()
      .meta({
        description: 'The name or the unique stack ID of the stack set for the stack operation.',
      }),
  ),
  OperationId: z.intersection(
    ClientRequestTokenSchema,
    z.any().meta({ description: 'The unique ID of the stack set operation.' }),
  ),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DescribeStackSetOperationInput = z.infer<typeof DescribeStackSetOperationInputSchema>

export const DescribeStacksInputSchema = z
  .object({
    StackName: z
      .intersection(
        StackNameSchema,
        z
          .any()
          .meta({
            description:
              '<note> <p>If you don\'t pass a parameter to <code>StackName</code>, the API returns a response that describes all resources in the account. This requires <code>ListStacks</code> and <code>DescribeStacks</code> permissions.</p> <p>The IAM policy below can be added to IAM policies when you want to limit resource-level permissions and avoid returning a response when no parameter is sent in the request:</p> <p>{ "Version": "2012-10-17", "Statement": [{ "Effect": "Deny", "Action": "cloudformation:DescribeStacks", "NotResource": "arn:aws:cloudformation:*:*:stack/*/*" }] }</p> </note> <p>The name or the unique stack ID that\'s associated with the stack, which aren\'t always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack\'s name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>',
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
              'A string that identifies the next page of stacks that you want to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for <a>DescribeStacks</a> action.' })

export type DescribeStacksInput = z.infer<typeof DescribeStacksInputSchema>

export const DescribeTypeInputSchema = z.object({
  Type: z
    .intersection(
      RegistryTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
    )
    .exactOptional(),
  TypeName: z
    .intersection(
      TypeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      TypeArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
    )
    .exactOptional(),
  VersionId: z
    .intersection(
      TypeVersionIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it is registered.</p> <p>If you specify a <code>VersionId</code>, <code>DescribeType</code> returns information about that specific extension version. Otherwise, it returns information about the default extension version.</p>',
        }),
    )
    .exactOptional(),
  PublisherId: z
    .intersection(
      PublisherIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The publisher ID of the extension publisher.</p> <p>Extensions provided by Amazon Web Services are not assigned a publisher ID.</p>',
        }),
    )
    .exactOptional(),
  PublicVersionNumber: z
    .intersection(
      PublicVersionNumberSchema,
      z.any().meta({ description: 'The version number of a public third-party extension.' }),
    )
    .exactOptional(),
})

export type DescribeTypeInput = z.infer<typeof DescribeTypeInputSchema>

export const DescribeTypeRegistrationInputSchema = z.object({
  RegistrationToken: z.intersection(
    RegistrationTokenSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier for this registration request.</p> <p>This registration token is generated by CloudFormation when you initiate a registration request using <a>RegisterType</a>.</p>',
      }),
  ),
})

export type DescribeTypeRegistrationInput = z.infer<typeof DescribeTypeRegistrationInputSchema>

export const DetectStackDriftInputSchema = z.object({
  StackName: z.intersection(
    StackNameOrIdSchema,
    z.any().meta({ description: 'The name of the stack for which you want to detect drift.' }),
  ),
  LogicalResourceIds: z
    .intersection(
      LogicalResourceIdsSchema,
      z
        .any()
        .meta({ description: 'The logical names of any resources you want to use as filters.' }),
    )
    .exactOptional(),
})

export type DetectStackDriftInput = z.infer<typeof DetectStackDriftInputSchema>

export const DetectStackResourceDriftInputSchema = z.object({
  StackName: z.intersection(
    StackNameOrIdSchema,
    z.any().meta({ description: 'The name of the stack to which the resource belongs.' }),
  ),
  LogicalResourceId: z.intersection(
    LogicalResourceIdSchema,
    z
      .any()
      .meta({
        description: 'The logical name of the resource for which to return drift information.',
      }),
  ),
})

export type DetectStackResourceDriftInput = z.infer<typeof DetectStackResourceDriftInputSchema>

export const StackSetNameOrIdSchema = z
  .string()
  .regex(
    /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
  )

export type StackSetNameOrId = z.infer<typeof StackSetNameOrIdSchema>

export const DetectStackSetDriftInputSchema = z.object({
  StackSetName: z.intersection(
    StackSetNameOrIdSchema,
    z
      .any()
      .meta({
        description: 'The name of the stack set on which to perform the drift detection operation.',
      }),
  ),
  OperationPreferences: z
    .intersection(
      StackSetOperationPreferencesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        }),
    )
    .exactOptional(),
  OperationId: z
    .intersection(
      ClientRequestTokenSchema,
      z.any().meta({ description: ' <i>The ID of the stack set operation.</i> ' }),
    )
    .exactOptional(),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DetectStackSetDriftInput = z.infer<typeof DetectStackSetDriftInputSchema>

export const EstimateTemplateCostInputSchema = z
  .object({
    TemplateBody: z
      .intersection(
        TemplateBodySchema,
        z
          .any()
          .meta({
            description:
              '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.)</p> <p>Conditional: You must pass <code>TemplateBody</code> or <code>TemplateURL</code>. If both are passed, only <code>TemplateBody</code> is used.</p>',
          }),
      )
      .exactOptional(),
    TemplateURL: z
      .intersection(
        TemplateURLSchema,
        z
          .any()
          .meta({
            description:
              '<p>Location of file containing the template body. The URL must point to a template that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must pass <code>TemplateURL</code> or <code>TemplateBody</code>. If both are passed, only <code>TemplateBody</code> is used.</p>',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>Parameter</code> structures that specify input parameters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for an <a>EstimateTemplateCost</a> action.' })

export type EstimateTemplateCostInput = z.infer<typeof EstimateTemplateCostInputSchema>

export const ExecuteChangeSetInputSchema = z
  .object({
    ChangeSetName: z.intersection(
      ChangeSetNameOrIdSchema,
      z
        .any()
        .meta({
          description:
            'The name or Amazon Resource Name (ARN) of the change set that you want use to update the specified stack.',
        }),
    ),
    StackName: z
      .intersection(
        StackNameOrIdSchema,
        z
          .any()
          .meta({
            description:
              "If you specified the name of a change set, specify the stack name or Amazon Resource Name (ARN) that's associated with the change set you want to execute.",
          }),
      )
      .exactOptional(),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              "A unique identifier for this <code>ExecuteChangeSet</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to execute a change set to update a stack with the same name. You might retry <code>ExecuteChangeSet</code> requests to ensure that CloudFormation successfully received them.",
          }),
      )
      .exactOptional(),
    DisableRollback: z
      .intersection(
        DisableRollbackSchema,
        z
          .any()
          .meta({
            description:
              '<p>Preserves the state of previously provisioned resources when an operation fails. This parameter can\'t be specified when the <code>OnStackFailure</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateChangeSet.html">CreateChangeSet</a> API operation was specified.</p> <ul> <li> <p> <code>True</code> - if the stack creation fails, do nothing. This is equivalent to specifying <code>DO_NOTHING</code> for the <code>OnStackFailure</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateChangeSet.html">CreateChangeSet</a> API operation.</p> </li> <li> <p> <code>False</code> - if the stack creation fails, roll back the stack. This is equivalent to specifying <code>ROLLBACK</code> for the <code>OnStackFailure</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateChangeSet.html">CreateChangeSet</a> API operation.</p> </li> </ul> <p>Default: <code>True</code> </p>',
          }),
      )
      .exactOptional(),
    RetainExceptOnCreate: z
      .intersection(
        RetainExceptOnCreateSchema,
        z
          .any()
          .meta({
            description:
              'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <a>ExecuteChangeSet</a> action.' })

export type ExecuteChangeSetInput = z.infer<typeof ExecuteChangeSetInputSchema>

export const GetStackPolicyInputSchema = z
  .object({
    StackName: z.intersection(
      StackNameSchema,
      z
        .any()
        .meta({
          description:
            "The name or unique stack ID that's associated with the stack whose policy you want to get.",
        }),
    ),
  })
  .meta({ description: 'The input for the <a>GetStackPolicy</a> action.' })

export type GetStackPolicyInput = z.infer<typeof GetStackPolicyInputSchema>

export const GetTemplateInputSchema = z
  .object({
    StackName: z
      .intersection(
        StackNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name or the unique stack ID that's associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
          }),
      )
      .exactOptional(),
    ChangeSetName: z
      .intersection(
        ChangeSetNameOrIdSchema,
        z
          .any()
          .meta({
            description:
              'The name or Amazon Resource Name (ARN) of a change set for which CloudFormation returns the associated template. If you specify a name, you must also specify the <code>StackName</code>.',
          }),
      )
      .exactOptional(),
    TemplateStage: z
      .intersection(
        TemplateStageSchema,
        z
          .any()
          .meta({
            description:
              "<p>For templates that include transforms, the stage of the template that CloudFormation returns. To get the user-submitted template, specify <code>Original</code>. To get the template after CloudFormation has processed all transforms, specify <code>Processed</code>.</p> <p>If the template doesn't include transforms, <code>Original</code> and <code>Processed</code> return the same template. By default, CloudFormation specifies <code>Processed</code>.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for a <a>GetTemplate</a> action.' })

export type GetTemplateInput = z.infer<typeof GetTemplateInputSchema>

export const TemplateSummaryConfigSchema = z
  .object({
    TreatUnrecognizedResourceTypesAsWarnings: z
      .intersection(
        TreatUnrecognizedResourceTypesAsWarningsSchema,
        z
          .any()
          .meta({
            description:
              'If set to <code>True</code>, any unrecognized resource types generate warnings and not an error. Any unrecognized resource types are returned in the <code>Warnings</code> output parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Options for the <code>GetTemplateSummary</code> API action.' })

export type TemplateSummaryConfig = z.infer<typeof TemplateSummaryConfigSchema>

export const GetTemplateSummaryInputSchema = z
  .object({
    TemplateBody: z
      .intersection(
        TemplateBodySchema,
        z
          .any()
          .meta({
            description:
              '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information about templates, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>',
          }),
      )
      .exactOptional(),
    TemplateURL: z
      .intersection(
        TemplateURLSchema,
        z
          .any()
          .meta({
            description:
              '<p>Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information about templates, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>',
          }),
      )
      .exactOptional(),
    StackName: z
      .intersection(
        StackNameOrIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name or the stack ID that's associated with the stack, which aren't always interchangeable. For running stacks, you can specify either the stack's name or its unique stack ID. For deleted stack, you must specify the unique stack ID.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>",
          }),
      )
      .exactOptional(),
    StackSetName: z
      .intersection(
        StackSetNameOrIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name or unique ID of the stack set from which the stack was created.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>',
          }),
      )
      .exactOptional(),
    CallAs: z
      .intersection(
        CallAsSchema,
        z
          .any()
          .meta({
            description:
              '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    TemplateSummaryConfig: z
      .intersection(
        TemplateSummaryConfigSchema,
        z
          .any()
          .meta({
            description: 'Specifies options for the <code>GetTemplateSummary</code> API action.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <a>GetTemplateSummary</a> action.' })

export type GetTemplateSummaryInput = z.infer<typeof GetTemplateSummaryInputSchema>

export const HandlerErrorCodeSchema = z.enum([
  'NotUpdatable',
  'InvalidRequest',
  'AccessDenied',
  'InvalidCredentials',
  'AlreadyExists',
  'NotFound',
  'ResourceConflict',
  'Throttling',
  'ServiceLimitExceeded',
  'NotStabilized',
  'GeneralServiceException',
  'ServiceInternalError',
  'NetworkFailure',
  'InternalFailure',
  'InvalidTypeConfiguration',
  'HandlerInternalFailure',
  'NonCompliant',
  'Unknown',
  'UnsupportedTarget',
])

export type HandlerErrorCode = z.infer<typeof HandlerErrorCodeSchema>

export const StackIdListSchema = z.array(StackIdSchema)

export type StackIdList = z.infer<typeof StackIdListSchema>

export const StackIdsUrlSchema = z
  .string()
  .regex(/(s3:\/\/|http(s?):\/\/).+/)
  .min(1)
  .max(5120)

export type StackIdsUrl = z.infer<typeof StackIdsUrlSchema>

export const ImportStacksToStackSetInputSchema = z.object({
  StackSetName: z.intersection(
    StackSetNameOrIdSchema,
    z
      .any()
      .meta({
        description:
          'The name of the stack set. The name must be unique in the Region where you create your stack set.',
      }),
  ),
  StackIds: z
    .intersection(
      StackIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IDs of the stacks you are importing into a stack set. You import up to 10 stacks per stack set at a time.</p> <p>Specify either <code>StackIds</code> or <code>StackIdsUrl</code>.</p>',
        }),
    )
    .exactOptional(),
  StackIdsUrl: z
    .intersection(
      StackIdsUrlSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon S3 URL which contains list of stack ids to be inputted.</p> <p>Specify either <code>StackIds</code> or <code>StackIdsUrl</code>.</p>',
        }),
    )
    .exactOptional(),
  OrganizationalUnitIds: z
    .intersection(
      OrganizationalUnitIdListSchema,
      z
        .any()
        .meta({
          description:
            "The list of OU ID's to which the stacks being imported has to be mapped as deployment target.",
        }),
    )
    .exactOptional(),
  OperationPreferences: z
    .intersection(
      StackSetOperationPreferencesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        }),
    )
    .exactOptional(),
  OperationId: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({ description: 'A unique, user defined, identifier for the stack set operation.' }),
    )
    .exactOptional(),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>For service managed stack sets, specify <code>DELEGATED_ADMIN</code>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ImportStacksToStackSetInput = z.infer<typeof ImportStacksToStackSetInputSchema>

export const ListChangeSetsInputSchema = z
  .object({
    StackName: z.intersection(
      StackNameOrIdSchema,
      z
        .any()
        .meta({
          description:
            'The name or the Amazon Resource Name (ARN) of the stack for which you want to list change sets.',
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A string (provided by the <a>ListChangeSets</a> response output) that identifies the next page of change sets that you want to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <a>ListChangeSets</a> action.' })

export type ListChangeSetsInput = z.infer<typeof ListChangeSetsInputSchema>

export const ListExportsInputSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A string (provided by the <a>ListExports</a> response output) that identifies the next page of exported output values that you asked to retrieve.',
        }),
    )
    .exactOptional(),
})

export type ListExportsInput = z.infer<typeof ListExportsInputSchema>

export const ListImportsInputSchema = z.object({
  ExportName: z.intersection(
    ExportNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the exported output value. CloudFormation returns the stack names that are importing this value.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A string (provided by the <a>ListImports</a> response output) that identifies the next page of stacks that are importing the specified exported output value.',
        }),
    )
    .exactOptional(),
})

export type ListImportsInput = z.infer<typeof ListImportsInputSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListStackInstanceResourceDriftsInputSchema = z.object({
  StackSetName: z.intersection(
    StackSetNameOrIdSchema,
    z
      .any()
      .meta({
        description:
          'The name or unique ID of the stack set that you want to list drifted resources for.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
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
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
    )
    .exactOptional(),
  StackInstanceResourceDriftStatuses: z
    .intersection(
      StackResourceDriftStatusFiltersSchema,
      z
        .any()
        .meta({
          description:
            "<p>The resource drift status of the stack instance. </p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration in that the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected template values.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation doesn't currently return this value.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  StackInstanceAccount: z.intersection(
    AccountSchema,
    z
      .any()
      .meta({
        description:
          'The name of the Amazon Web Services account that you want to list resource drifts for.',
      }),
  ),
  StackInstanceRegion: z.intersection(
    RegionSchema,
    z.any().meta({ description: 'The name of the Region where you want to list resource drifts.' }),
  ),
  OperationId: z.intersection(
    ClientRequestTokenSchema,
    z.any().meta({ description: 'The unique ID of the drift operation.' }),
  ),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ListStackInstanceResourceDriftsInput = z.infer<
  typeof ListStackInstanceResourceDriftsInputSchema
>

export const StackInstanceFiltersSchema = z.array(StackInstanceFilterSchema).max(3)

export type StackInstanceFilters = z.infer<typeof StackInstanceFiltersSchema>

export const ListStackInstancesInputSchema = z.object({
  StackSetName: z.intersection(
    StackSetNameSchema,
    z
      .any()
      .meta({
        description:
          'The name or unique ID of the stack set that you want to list stack instances for.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous request didn't return all the remaining results, the response's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackInstances</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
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
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      StackInstanceFiltersSchema,
      z.any().meta({ description: 'The filter to apply to stack instances' }),
    )
    .exactOptional(),
  StackInstanceAccount: z
    .intersection(
      AccountSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Amazon Web Services account that you want to list stack instances for.',
        }),
    )
    .exactOptional(),
  StackInstanceRegion: z
    .intersection(
      RegionSchema,
      z
        .any()
        .meta({ description: 'The name of the Region where you want to list stack instances.' }),
    )
    .exactOptional(),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ListStackInstancesInput = z.infer<typeof ListStackInstancesInputSchema>

export const ListStackResourcesInputSchema = z
  .object({
    StackName: z.intersection(
      StackNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name or the unique stack ID that is associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A string that identifies the next page of stack resources that you want to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <a>ListStackResource</a> action.' })

export type ListStackResourcesInput = z.infer<typeof ListStackResourcesInputSchema>

export const OperationResultFiltersSchema = z.array(OperationResultFilterSchema).max(1)

export type OperationResultFilters = z.infer<typeof OperationResultFiltersSchema>

export const ListStackSetOperationResultsInputSchema = z.object({
  StackSetName: z.intersection(
    StackSetNameSchema,
    z
      .any()
      .meta({
        description:
          'The name or unique ID of the stack set that you want to get operation results for.',
      }),
  ),
  OperationId: z.intersection(
    ClientRequestTokenSchema,
    z.any().meta({ description: 'The ID of the stack set operation.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackSetOperationResults</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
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
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
    )
    .exactOptional(),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      OperationResultFiltersSchema,
      z.any().meta({ description: 'The filter to apply to operation results.' }),
    )
    .exactOptional(),
})

export type ListStackSetOperationResultsInput = z.infer<
  typeof ListStackSetOperationResultsInputSchema
>

export const ListStackSetOperationsInputSchema = z.object({
  StackSetName: z.intersection(
    StackSetNameSchema,
    z
      .any()
      .meta({
        description:
          'The name or unique ID of the stack set that you want to get operation summaries for.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackSetOperations</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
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
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
    )
    .exactOptional(),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ListStackSetOperationsInput = z.infer<typeof ListStackSetOperationsInputSchema>

export const ListStackSetsInputSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackSets</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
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
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StackSetStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the stack sets that you want to get summary information about.',
        }),
    )
    .exactOptional(),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ListStackSetsInput = z.infer<typeof ListStackSetsInputSchema>

export const StackStatusFilterSchema = z.array(StackStatusSchema)

export type StackStatusFilter = z.infer<typeof StackStatusFilterSchema>

export const ListStacksInputSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A string that identifies the next page of stacks that you want to retrieve.',
          }),
      )
      .exactOptional(),
    StackStatusFilter: z
      .intersection(
        StackStatusFilterSchema,
        z
          .any()
          .meta({
            description:
              'Stack status to use as a filter. Specify one or more stack status codes to list only stacks with the specified status codes. For a complete list of stack status codes, see the <code>StackStatus</code> parameter of the <a>Stack</a> data type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for <a>ListStacks</a> action.' })

export type ListStacksInput = z.infer<typeof ListStacksInputSchema>

export const ListTypeRegistrationsInputSchema = z.object({
  Type: z
    .intersection(
      RegistryTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
    )
    .exactOptional(),
  TypeName: z
    .intersection(
      TypeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
    )
    .exactOptional(),
  TypeArn: z
    .intersection(
      TypeArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
    )
    .exactOptional(),
  RegistrationStatusFilter: z
    .intersection(
      RegistrationStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The current status of the extension registration request.</p> <p>The default is <code>IN_PROGRESS</code>.</p>',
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
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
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
            "If the previous paginated request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        }),
    )
    .exactOptional(),
})

export type ListTypeRegistrationsInput = z.infer<typeof ListTypeRegistrationsInputSchema>

export const ListTypeVersionsInputSchema = z.object({
  Type: z
    .intersection(
      RegistryTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The kind of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
    )
    .exactOptional(),
  TypeName: z
    .intersection(
      TypeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the extension for which you want version summary information.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      TypeArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the extension for which you want version summary information.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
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
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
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
            "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        }),
    )
    .exactOptional(),
  DeprecatedStatus: z
    .intersection(
      DeprecatedStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The deprecation status of the extension versions that you want to get summary information about.</p> <p>Valid values include:</p> <ul> <li> <p> <code>LIVE</code>: The extension version is registered and can be used in CloudFormation operations, dependent on its provisioning behavior and visibility scope.</p> </li> <li> <p> <code>DEPRECATED</code>: The extension version has been deregistered and can no longer be used in CloudFormation operations.</p> </li> </ul> <p>The default is <code>LIVE</code>.</p>',
        }),
    )
    .exactOptional(),
  PublisherId: z
    .intersection(
      PublisherIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>The publisher ID of the extension publisher.</p> <p>Extensions published by Amazon aren't assigned a publisher ID.</p>",
        }),
    )
    .exactOptional(),
})

export type ListTypeVersionsInput = z.infer<typeof ListTypeVersionsInputSchema>

export const TypeFiltersSchema = z
  .object({
    Category: z
      .intersection(
        CategorySchema,
        z
          .any()
          .meta({
            description:
              '<p>The category of extensions to return.</p> <ul> <li> <p> <code>REGISTERED</code>: Private extensions that have been registered for this account and Region.</p> </li> <li> <p> <code>ACTIVATED</code>: Public extensions that have been activated for this account and Region.</p> </li> <li> <p> <code>THIRD_PARTY</code>: Extensions available for use from publishers other than Amazon. This includes:</p> <ul> <li> <p>Private extensions registered in the account.</p> </li> <li> <p>Public extensions from publishers other than Amazon, whether activated or not.</p> </li> </ul> </li> <li> <p> <code>AWS_TYPES</code>: Extensions available for use from Amazon.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PublisherId: z
      .intersection(
        PublisherIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The id of the publisher of the extension.</p> <p>Extensions published by Amazon aren't assigned a publisher ID. Use the <code>AWS_TYPES</code> category to specify a list of types published by Amazon.</p>",
          }),
      )
      .exactOptional(),
    TypeNamePrefix: z
      .intersection(
        TypeNamePrefixSchema,
        z.any().meta({ description: 'A prefix to use as a filter for results.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filter criteria to use in determining which extensions to return.' })

export type TypeFilters = z.infer<typeof TypeFiltersSchema>

export const ListTypesInputSchema = z.object({
  Visibility: z
    .intersection(
      VisibilitySchema,
      z
        .any()
        .meta({
          description:
            '<p>The scope at which the extensions are visible and usable in CloudFormation operations.</p> <p>Valid values include:</p> <ul> <li> <p> <code>PRIVATE</code>: Extensions that are visible and usable within this account and Region. This includes:</p> <ul> <li> <p>Private extensions you have registered in this account and Region.</p> </li> <li> <p>Public extensions that you have activated in this account and Region.</p> </li> </ul> </li> <li> <p> <code>PUBLIC</code>: Extensions that are publicly visible and available to be activated within any Amazon Web Services account. This includes extensions from Amazon Web Services, in addition to third-party publishers.</p> </li> </ul> <p>The default is <code>PRIVATE</code>.</p>',
        }),
    )
    .exactOptional(),
  ProvisioningType: z
    .intersection(
      ProvisioningTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>For resource types, the provisioning behavior of the resource type. CloudFormation determines the provisioning type during registration, based on the types of handlers in the schema handler package submitted.</p> <p>Valid values include:</p> <ul> <li> <p> <code>FULLY_MUTABLE</code>: The resource type includes an update handler to process updates to the type during stack update operations.</p> </li> <li> <p> <code>IMMUTABLE</code>: The resource type doesn't include an update handler, so the type can't be updated and must instead be replaced during stack update operations.</p> </li> <li> <p> <code>NON_PROVISIONABLE</code>: The resource type doesn't include create, read, and delete handlers, and therefore can't actually be provisioned.</p> </li> </ul> <p>The default is <code>FULLY_MUTABLE</code>.</p>",
        }),
    )
    .exactOptional(),
  DeprecatedStatus: z
    .intersection(
      DeprecatedStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The deprecation status of the extension that you want to get summary information about.</p> <p>Valid values include:</p> <ul> <li> <p> <code>LIVE</code>: The extension is registered for use in CloudFormation operations.</p> </li> <li> <p> <code>DEPRECATED</code>: The extension has been deregistered and can no longer be used in CloudFormation operations.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(RegistryTypeSchema, z.any().meta({ description: 'The type of extension.' }))
    .exactOptional(),
  Filters: z
    .intersection(
      TypeFiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>Filter criteria to use in determining which extensions to return.</p> <p>Filters must be compatible with <code>Visibility</code> to return valid results. For example, specifying <code>AWS_TYPES</code> for <code>Category</code> and <code>PRIVATE</code> for <code>Visibility</code> returns an empty list of types, but specifying <code>PUBLIC</code> for <code>Visibility</code> returns the desired list.</p>',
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
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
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
            "If the previous paginated request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        }),
    )
    .exactOptional(),
})

export type ListTypesInput = z.infer<typeof ListTypesInputSchema>

export const OperationStatusSchema = z.enum(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED'])

export type OperationStatus = z.infer<typeof OperationStatusSchema>

export const PublishTypeInputSchema = z.object({
  Type: z
    .intersection(
      ThirdPartyTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      PrivateTypeArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
    )
    .exactOptional(),
  TypeName: z
    .intersection(
      TypeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
    )
    .exactOptional(),
  PublicVersionNumber: z
    .intersection(
      PublicVersionNumberSchema,
      z
        .any()
        .meta({
          description:
            '<p>The version number to assign to this version of the extension.</p> <p>Use the following format, and adhere to semantic versioning when assigning a version number to your extension:</p> <p> <code>MAJOR.MINOR.PATCH</code> </p> <p>For more information, see <a href="https://semver.org/">Semantic Versioning 2.0.0</a>.</p> <p>If you don\'t specify a version number, CloudFormation increments the version number by one minor version release.</p> <p>You cannot specify a version number the first time you publish a type. CloudFormation automatically sets the first version number to be <code>1.0.0</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type PublishTypeInput = z.infer<typeof PublishTypeInputSchema>

export const StatusMessageSchema = z.string().max(1024)

export type StatusMessage = z.infer<typeof StatusMessageSchema>

export const ResourceModelSchema = z.string().min(1).max(16384)

export type ResourceModel = z.infer<typeof ResourceModelSchema>

export const RecordHandlerProgressInputSchema = z.object({
  BearerToken: z.intersection(
    ClientTokenSchema,
    z
      .any()
      .meta({
        description:
          'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
      }),
  ),
  OperationStatus: z.intersection(
    OperationStatusSchema,
    z
      .any()
      .meta({
        description:
          'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
      }),
  ),
  CurrentOperationStatus: z
    .intersection(
      OperationStatusSchema,
      z
        .any()
        .meta({
          description:
            'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
        }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StatusMessageSchema,
      z
        .any()
        .meta({
          description:
            'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
        }),
    )
    .exactOptional(),
  ErrorCode: z
    .intersection(
      HandlerErrorCodeSchema,
      z
        .any()
        .meta({
          description:
            'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
        }),
    )
    .exactOptional(),
  ResourceModel: z
    .intersection(
      ResourceModelSchema,
      z
        .any()
        .meta({
          description:
            'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
        }),
    )
    .exactOptional(),
})

export type RecordHandlerProgressInput = z.infer<typeof RecordHandlerProgressInputSchema>

export const RegisterPublisherInputSchema = z.object({
  AcceptTermsAndConditions: z
    .intersection(
      AcceptTermsAndConditionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether you accept the <a href="https://cloudformation-registry-documents.s3.amazonaws.com/Terms_and_Conditions_for_AWS_CloudFormation_Registry_Publishers.pdf">Terms and Conditions</a> for publishing extensions in the CloudFormation registry. You must accept the terms and conditions in order to register to publish public extensions to the CloudFormation registry.</p> <p>The default is <code>false</code>.</p>',
        }),
    )
    .exactOptional(),
  ConnectionArn: z
    .intersection(
      ConnectionArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>If you are using a Bitbucket or GitHub account for identity verification, the Amazon Resource Name (ARN) for your connection to that account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-prereqs">Registering your account to publish CloudFormation extensions</a> in the <i>CloudFormation CLI User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type RegisterPublisherInput = z.infer<typeof RegisterPublisherInputSchema>

export const S3UrlSchema = z.string().min(1).max(4096)

export type S3Url = z.infer<typeof S3UrlSchema>

export const RequestTokenSchema = z
  .string()
  .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
  .min(1)
  .max(128)

export type RequestToken = z.infer<typeof RequestTokenSchema>

export const RegisterTypeInputSchema = z.object({
  Type: z
    .intersection(RegistryTypeSchema, z.any().meta({ description: 'The kind of extension.' }))
    .exactOptional(),
  TypeName: z.intersection(
    TypeNameSchema,
    z
      .any()
      .meta({
        description:
          "<p>The name of the extension being registered.</p> <p>We suggest that extension names adhere to the following patterns:</p> <ul> <li> <p>For resource types, <i>company_or_organization</i>::<i>service</i>::<i>type</i>.</p> </li> <li> <p>For modules, <i>company_or_organization</i>::<i>service</i>::<i>type</i>::MODULE.</p> </li> <li> <p>For hooks, <i>MyCompany</i>::<i>Testing</i>::<i>MyTestHook</i>.</p> </li> </ul> <note> <p>The following organization namespaces are reserved and can't be used in your extension names:</p> <ul> <li> <p> <code>Alexa</code> </p> </li> <li> <p> <code>AMZN</code> </p> </li> <li> <p> <code>Amazon</code> </p> </li> <li> <p> <code>AWS</code> </p> </li> <li> <p> <code>Custom</code> </p> </li> <li> <p> <code>Dev</code> </p> </li> </ul> </note>",
      }),
  ),
  SchemaHandlerPackage: z.intersection(
    S3UrlSchema,
    z
      .any()
      .meta({
        description:
          '<p>A URL to the S3 bucket containing the extension project package that contains the necessary files for the extension you want to register.</p> <p>For information about generating a schema handler package for the extension you want to register, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-cli-submit.html">submit</a> in the <i>CloudFormation CLI User Guide</i>.</p> <note> <p>The user registering the extension must be able to access the package in the S3 bucket. That\'s, the user needs to have <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html">GetObject</a> permissions for the schema handler package. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazons3.html">Actions, Resources, and Condition Keys for Amazon S3</a> in the <i>Identity and Access Management User Guide</i>.</p> </note>',
      }),
  ),
  LoggingConfig: z
    .intersection(
      LoggingConfigSchema,
      z
        .any()
        .meta({ description: 'Specifies logging configuration information for an extension.' }),
    )
    .exactOptional(),
  ExecutionRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM role for CloudFormation to assume when invoking the extension.</p> <p>For CloudFormation to assume the specified execution role, the role must contain a trust relationship with the CloudFormation service principle (<code>resources.cloudformation.amazonaws.com</code>). For more information about adding trust relationships, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/roles-managingrole-editing-console.html#roles-managingrole_edit-trust-policy">Modifying a role trust policy</a> in the <i>Identity and Access Management User Guide</i>.</p> <p>If your extension calls Amazon Web Services APIs in any of its handlers, you must create an <i> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM execution role</a> </i> that includes the necessary permissions to call those Amazon Web Services APIs, and provision that execution role in your account. When CloudFormation needs to invoke the resource type handler, CloudFormation assumes this execution role to create a temporary session token, which it then passes to the resource type handler, thereby supplying your resource type with the appropriate credentials.</p>',
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      RequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier that acts as an idempotency key for this registration request. Specifying a client request token prevents CloudFormation from generating more than one version of an extension from the same registration request, even if the request is submitted multiple times.',
        }),
    )
    .exactOptional(),
})

export type RegisterTypeInput = z.infer<typeof RegisterTypeInputSchema>

export const ResourceSignalStatusSchema = z.enum(['SUCCESS', 'FAILURE'])

export type ResourceSignalStatus = z.infer<typeof ResourceSignalStatusSchema>

export const ResourceSignalUniqueIdSchema = z.string().min(1).max(64)

export type ResourceSignalUniqueId = z.infer<typeof ResourceSignalUniqueIdSchema>

export const RollbackStackInputSchema = z.object({
  StackName: z.intersection(
    StackNameOrIdSchema,
    z.any().meta({ description: "The name that's associated with the stack." }),
  ),
  RoleARN: z
    .intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an Identity and Access Management role that CloudFormation assumes to rollback the stack.',
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({ description: 'A unique identifier for this <code>RollbackStack</code> request.' }),
    )
    .exactOptional(),
  RetainExceptOnCreate: z
    .intersection(
      RetainExceptOnCreateSchema,
      z
        .any()
        .meta({
          description:
            'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
        }),
    )
    .exactOptional(),
})

export type RollbackStackInput = z.infer<typeof RollbackStackInputSchema>

export const S3BucketSchema = z
  .string()
  .regex(/[\s\S]+/)
  .min(3)
  .max(63)

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const SetStackPolicyInputSchema = z
  .object({
    StackName: z.intersection(
      StackNameSchema,
      z
        .any()
        .meta({
          description: 'The name or unique stack ID that you want to associate a policy with.',
        }),
    ),
    StackPolicyBody: z
      .intersection(
        StackPolicyBodySchema,
        z
          .any()
          .meta({
            description:
              'Structure containing the stack policy body. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html"> Prevent updates to stack resources</a> in the CloudFormation User Guide. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.',
          }),
      )
      .exactOptional(),
    StackPolicyURL: z
      .intersection(
        StackPolicyURLSchema,
        z
          .any()
          .meta({
            description:
              'Location of a file containing the stack policy. The URL must point to a policy (maximum size: 16 KB) located in an Amazon S3 bucket in the same Amazon Web Services Region as the stack. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <a>SetStackPolicy</a> action.' })

export type SetStackPolicyInput = z.infer<typeof SetStackPolicyInputSchema>

export const SetTypeConfigurationInputSchema = z.object({
  TypeArn: z
    .intersection(
      TypeArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) for the extension, in this account and Region.</p> <p>For public extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">activate the type</a> in this account and Region. For private extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">register the type</a> in this account and Region.</p> <p>Do not include the extension versions suffix at the end of the ARN. You can set the configuration for an extension, but not for a specific extension version.</p>',
        }),
    )
    .exactOptional(),
  Configuration: z.intersection(
    TypeConfigurationSchema,
    z
      .any()
      .meta({
        description:
          '<p>The configuration data for the extension, in this account and Region.</p> <p>The configuration data must be formatted as JSON, and validate against the schema returned in the <code>ConfigurationSchema</code> response element of <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html">DescribeType</a>. For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-model.html#resource-type-howto-configuration">Defining account-level configuration data for an extension</a> in the <i>CloudFormation CLI User Guide</i>.</p>',
      }),
  ),
  ConfigurationAlias: z
    .intersection(
      TypeConfigurationAliasSchema,
      z
        .any()
        .meta({
          description:
            '<p>An alias by which to refer to this extension configuration data.</p> <p>Conditional: Specifying a configuration alias is required when setting a configuration for a resource type extension.</p>',
        }),
    )
    .exactOptional(),
  TypeName: z
    .intersection(
      TypeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the extension.</p> <p>Conditional: You must specify <code>ConfigurationArn</code>, or <code>Type</code> and <code>TypeName</code>.</p>',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      ThirdPartyTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of extension.</p> <p>Conditional: You must specify <code>ConfigurationArn</code>, or <code>Type</code> and <code>TypeName</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type SetTypeConfigurationInput = z.infer<typeof SetTypeConfigurationInputSchema>

export const SetTypeDefaultVersionInputSchema = z.object({
  Arn: z
    .intersection(
      PrivateTypeArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the extension for which you want version summary information.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      RegistryTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
    )
    .exactOptional(),
  TypeName: z
    .intersection(
      TypeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
    )
    .exactOptional(),
  VersionId: z
    .intersection(
      TypeVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it is registered.',
        }),
    )
    .exactOptional(),
})

export type SetTypeDefaultVersionInput = z.infer<typeof SetTypeDefaultVersionInputSchema>

export const SignalResourceInputSchema = z
  .object({
    StackName: z.intersection(
      StackNameOrIdSchema,
      z
        .any()
        .meta({
          description:
            'The stack name or unique stack ID that includes the resource that you want to signal.',
        }),
    ),
    LogicalResourceId: z.intersection(
      LogicalResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The logical ID of the resource that you want to signal. The logical ID is the name of the resource that given in the template.',
        }),
    ),
    UniqueId: z.intersection(
      ResourceSignalUniqueIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique ID of the signal. When you signal Amazon EC2 instances or Auto Scaling groups, specify the instance ID that you are signaling as the unique ID. If you send multiple signals to a single resource (such as signaling a wait condition), each signal requires a different unique ID.',
        }),
    ),
    Status: z.intersection(
      ResourceSignalStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the signal, which is either success or failure. A failure signal causes CloudFormation to immediately fail the stack creation or update.',
        }),
    ),
  })
  .meta({ description: 'The input for the <a>SignalResource</a> action.' })

export type SignalResourceInput = z.infer<typeof SignalResourceInputSchema>

export const StackPolicyDuringUpdateBodySchema = z.string().min(1).max(16384)

export type StackPolicyDuringUpdateBody = z.infer<typeof StackPolicyDuringUpdateBodySchema>

export const StackPolicyDuringUpdateURLSchema = z.string().min(1).max(1350)

export type StackPolicyDuringUpdateURL = z.infer<typeof StackPolicyDuringUpdateURLSchema>

export const StopStackSetOperationInputSchema = z.object({
  StackSetName: z.intersection(
    StackSetNameSchema,
    z
      .any()
      .meta({
        description:
          'The name or unique ID of the stack set that you want to stop the operation for.',
      }),
  ),
  OperationId: z.intersection(
    ClientRequestTokenSchema,
    z.any().meta({ description: 'The ID of the stack operation.' }),
  ),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type StopStackSetOperationInput = z.infer<typeof StopStackSetOperationInputSchema>

export const TestTypeInputSchema = z.object({
  Arn: z
    .intersection(
      TypeArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      ThirdPartyTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of the extension to test.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
    )
    .exactOptional(),
  TypeName: z
    .intersection(
      TypeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the extension to test.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
    )
    .exactOptional(),
  VersionId: z
    .intersection(
      TypeVersionIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>The version of the extension to test.</p> <p>You can specify the version id with either <code>Arn</code>, or with <code>TypeName</code> and <code>Type</code>.</p> <p>If you don't specify a version, CloudFormation uses the default version of the extension in this account and Region for testing.</p>",
        }),
    )
    .exactOptional(),
  LogDeliveryBucket: z
    .intersection(
      S3BucketSchema,
      z
        .any()
        .meta({
          description:
            '<p>The S3 bucket to which CloudFormation delivers the contract test execution logs.</p> <p>CloudFormation delivers the logs by the time contract testing has completed and the extension has been assigned a test type status of <code>PASSED</code> or <code>FAILED</code>.</p> <p>The user calling <code>TestType</code> must be able to access items in the specified S3 bucket. Specifically, the user needs the following permissions:</p> <ul> <li> <p> <code>GetObject</code> </p> </li> <li> <p> <code>PutObject</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazons3.html">Actions, Resources, and Condition Keys for Amazon S3</a> in the <i>Amazon Web Services Identity and Access Management User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type TestTypeInput = z.infer<typeof TestTypeInputSchema>

export const UpdateStackInputSchema = z
  .object({
    StackName: z.intersection(
      StackNameSchema,
      z.any().meta({ description: 'The name or unique stack ID of the stack to update.' }),
    ),
    TemplateBody: z
      .intersection(
        TemplateBodySchema,
        z
          .any()
          .meta({
            description:
              '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.)</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code>, <code>TemplateURL</code>, or set the <code>UsePreviousTemplate</code> to <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    TemplateURL: z
      .intersection(
        TemplateURLSchema,
        z
          .any()
          .meta({
            description:
              '<p>Location of file containing the template body. The URL must point to a template that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code>, <code>TemplateURL</code>, or set the <code>UsePreviousTemplate</code> to <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    UsePreviousTemplate: z
      .intersection(
        UsePreviousTemplateSchema,
        z
          .any()
          .meta({
            description:
              '<p>Reuse the existing template that is associated with the stack that you are updating.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code>, <code>TemplateURL</code>, or set the <code>UsePreviousTemplate</code> to <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    StackPolicyDuringUpdateBody: z
      .intersection(
        StackPolicyDuringUpdateBodySchema,
        z
          .any()
          .meta({
            description:
              "<p>Structure containing the temporary overriding stack policy body. You can specify either the <code>StackPolicyDuringUpdateBody</code> or the <code>StackPolicyDuringUpdateURL</code> parameter, but not both.</p> <p>If you want to update protected resources, specify a temporary overriding stack policy during this update. If you don't specify a stack policy, the current policy that is associated with the stack will be used.</p>",
          }),
      )
      .exactOptional(),
    StackPolicyDuringUpdateURL: z
      .intersection(
        StackPolicyDuringUpdateURLSchema,
        z
          .any()
          .meta({
            description:
              "<p>Location of a file containing the temporary overriding stack policy. The URL must point to a policy (max size: 16KB) located in an S3 bucket in the same Region as the stack. You can specify either the <code>StackPolicyDuringUpdateBody</code> or the <code>StackPolicyDuringUpdateURL</code> parameter, but not both.</p> <p>If you want to update protected resources, specify a temporary overriding stack policy during this update. If you don't specify a stack policy, the current policy that is associated with the stack will be used.</p>",
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>Parameter</code> structures that specify input parameters for the stack. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_Parameter.html">Parameter</a> data type.',
          }),
      )
      .exactOptional(),
    Capabilities: z
      .intersection(
        CapabilitiesSchema,
        z
          .any()
          .meta({
            description:
              '<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to update the stack.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we suggest that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some template contain macros. Macros perform custom processing on templates; this can include simple actions like find-and-replace operations, all the way to extensive transformations of entire templates. Because of this, users typically create a change set from the processed template, so that they can review the changes resulting from the macros before actually updating the stack. If your stack template contains one or more macros, and you choose to update a stack directly from the processed template, without first reviewing the resulting changes in a change set, you must acknowledge this capability. This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.</p> <p>If you want to update a stack from a stack template that contains macros <i>and</i> nested stacks, you must update the stack directly from the template using this capability.</p> <important> <p>You should only update stacks directly from a stack template that contains macros if you know what processing the macro performs.</p> <p>Each macro relies on an underlying Lambda service function for processing stack templates. Be aware that the Lambda function owner can update the function operation without CloudFormation being notified.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html">Using CloudFormation Macros to Perform Custom Processing on Templates</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ResourceTypes: z
      .intersection(
        ResourceTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The template resource types that you have permissions to work with for this update stack action, such as <code>AWS::EC2::Instance</code>, <code>AWS::EC2::*</code>, or <code>Custom::MyCustomInstance</code>.</p> <p>If the list of resource types doesn\'t include a resource that you\'re updating, the stack update fails. By default, CloudFormation grants permissions to all resource types. Identity and Access Management (IAM) uses this parameter for CloudFormation-specific condition keys in IAM policies. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html">Controlling Access with Identity and Access Management</a>.</p>',
          }),
      )
      .exactOptional(),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to update the stack. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least privilege.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that is generated from your user credentials.</p>",
          }),
      )
      .exactOptional(),
    RollbackConfiguration: z
      .intersection(
        RollbackConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
          }),
      )
      .exactOptional(),
    StackPolicyBody: z
      .intersection(
        StackPolicyBodySchema,
        z
          .any()
          .meta({
            description:
              "<p>Structure containing a new stack policy body. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.</p> <p>You might update the stack policy, for example, in order to protect a new resource that you created during a stack update. If you don't specify a stack policy, the current policy that is associated with the stack is unchanged.</p>",
          }),
      )
      .exactOptional(),
    StackPolicyURL: z
      .intersection(
        StackPolicyURLSchema,
        z
          .any()
          .meta({
            description:
              "<p>Location of a file containing the updated stack policy. The URL must point to a policy (max size: 16KB) located in an S3 bucket in the same Region as the stack. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.</p> <p>You might update the stack policy, for example, in order to protect a new resource that you created during a stack update. If you don't specify a stack policy, the current policy that is associated with the stack is unchanged.</p>",
          }),
      )
      .exactOptional(),
    NotificationARNs: z
      .intersection(
        NotificationARNsSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Simple Notification Service topic Amazon Resource Names (ARNs) that CloudFormation associates with the stack. Specify an empty list to remove all notification topics.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              "<p>Key-value pairs to associate with this stack. CloudFormation also propagates these tags to supported resources in the stack. You can specify a maximum number of 50 tags.</p> <p>If you don't specify this parameter, CloudFormation doesn't modify the stack's tags. If you specify an empty value, CloudFormation removes all associated tags.</p>",
          }),
      )
      .exactOptional(),
    DisableRollback: z
      .intersection(
        DisableRollbackSchema,
        z
          .any()
          .meta({
            description:
              '<p>Preserve the state of previously provisioned resources when an operation fails.</p> <p>Default: <code>False</code> </p>',
          }),
      )
      .exactOptional(),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              "<p>A unique identifier for this <code>UpdateStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to update a stack with the same name. You might retry <code>UpdateStack</code> requests to ensure that CloudFormation successfully received them.</p> <p>All events triggered by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>",
          }),
      )
      .exactOptional(),
    RetainExceptOnCreate: z
      .intersection(
        RetainExceptOnCreateSchema,
        z
          .any()
          .meta({
            description:
              'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for an <a>UpdateStack</a> action.' })

export type UpdateStackInput = z.infer<typeof UpdateStackInputSchema>

export const UpdateStackInstancesInputSchema = z.object({
  StackSetName: z.intersection(
    StackSetNameOrIdSchema,
    z
      .any()
      .meta({
        description: 'The name or unique ID of the stack set associated with the stack instances.',
      }),
  ),
  Accounts: z
    .intersection(
      AccountListSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Self-managed permissions] The names of one or more Amazon Web Services accounts for which you want to update parameter values for stack instances. The overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
        }),
    )
    .exactOptional(),
  DeploymentTargets: z
    .intersection(
      DeploymentTargetsSchema,
      z
        .any()
        .meta({
          description:
            "<p>[Service-managed permissions] The Organizations accounts for which you want to update parameter values for stack instances. If your update targets OUs, the overridden parameter values only apply to the accounts that are currently in the target OUs and their child OUs. Accounts added to the target OUs and their child OUs in the future won't use the overridden values.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>",
        }),
    )
    .exactOptional(),
  Regions: z.intersection(
    RegionListSchema,
    z
      .any()
      .meta({
        description:
          'The names of one or more Amazon Web Services Regions in which you want to update parameter values for stack instances. The overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions.',
      }),
  ),
  ParameterOverrides: z
    .intersection(
      ParametersSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of input parameters whose values you want to update for the specified stack instances.</p> <p>Any overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions. When specifying parameters and their values, be aware of how CloudFormation sets parameter values during stack instance update operations:</p> <ul> <li> <p>To override the current value for a parameter, include the parameter and specify its value.</p> </li> <li> <p>To leave an overridden parameter set to its present value, include the parameter and specify <code>UsePreviousValue</code> as <code>true</code>. (You can't specify both a value and set <code>UsePreviousValue</code> to <code>true</code>.)</p> </li> <li> <p>To set an overridden parameter back to the value specified in the stack set, specify a parameter list but don't include the parameter in the list.</p> </li> <li> <p>To leave all parameters set to their present values, don't specify this property at all.</p> </li> </ul> <p>During stack set updates, any parameter values overridden for a stack instance aren't updated, but retain their overridden value.</p> <p>You can only override the parameter <i>values</i> that are specified in the stack set; to add or delete a parameter itself, use <code>UpdateStackSet</code> to update the stack set template. If you add a parameter to a template, before you can override the parameter value specified in the stack set you must first use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html\">UpdateStackSet</a> to update all stack instances with the updated template and parameter value specified in the stack set. Once a stack instance has been updated with the new parameter, you can then override the parameter value using <code>UpdateStackInstances</code>.</p>",
        }),
    )
    .exactOptional(),
  OperationPreferences: z
    .intersection(
      StackSetOperationPreferencesSchema,
      z
        .any()
        .meta({
          description: 'Preferences for how CloudFormation performs this stack set operation.',
        }),
    )
    .exactOptional(),
  OperationId: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>The unique identifier for this stack set operation.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You might retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p>",
        }),
    )
    .exactOptional(),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type UpdateStackInstancesInput = z.infer<typeof UpdateStackInstancesInputSchema>

export const UpdateStackSetInputSchema = z.object({
  StackSetName: z.intersection(
    StackSetNameSchema,
    z
      .any()
      .meta({ description: 'The name or unique ID of the stack set that you want to update.' }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A brief description of updates that you are making.' }),
    )
    .exactOptional(),
  TemplateBody: z
    .intersection(
      TemplateBodySchema,
      z
        .any()
        .meta({
          description:
            '<p>The structure that contains the template body, with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code> or <code>TemplateURL</code>—or set <code>UsePreviousTemplate</code> to true.</p>',
        }),
    )
    .exactOptional(),
  TemplateURL: z
    .intersection(
      TemplateURLSchema,
      z
        .any()
        .meta({
          description:
            '<p>The location of the file that contains the template body. The URL must point to a template (maximum size: 460,800 bytes) that is located in an Amazon S3 bucket or a Systems Manager document. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code> or <code>TemplateURL</code>—or set <code>UsePreviousTemplate</code> to true.</p>',
        }),
    )
    .exactOptional(),
  UsePreviousTemplate: z
    .intersection(
      UsePreviousTemplateSchema,
      z
        .any()
        .meta({
          description:
            "<p>Use the existing template that's associated with the stack set that you're updating.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code> or <code>TemplateURL</code>—or set <code>UsePreviousTemplate</code> to true.</p>",
        }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      ParametersSchema,
      z.any().meta({ description: 'A list of input parameters for the stack set template.' }),
    )
    .exactOptional(),
  Capabilities: z
    .intersection(
      CapabilitiesSchema,
      z
        .any()
        .meta({
          description:
            '<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to update the stack set and its associated stack instances.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks sets, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we recommend that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html"> AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html"> AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some templates reference macros. If your stack set template references one or more macros, you must update the stack set directly from the processed template, without first reviewing the resulting changes in a change set. To update the stack set directly, you must acknowledge this capability. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/template-macros.html">Using CloudFormation Macros to Perform Custom Processing on Templates</a>.</p> <important> <p>Stack sets with service-managed permissions do not currently support the use of macros in templates. (This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.) Even if you specify this capability for a stack set with service-managed permissions, if you reference a macro in your template the stack set operation will fail.</p> </important> </li> </ul>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The key-value pairs to associate with this stack set and the stacks created from it. CloudFormation also propagates these tags to supported resources that are created in the stacks. You can specify a maximum number of 50 tags.</p> <p>If you specify tags for this parameter, those tags replace any list of tags that are currently associated with this stack set. This means:</p> <ul> <li> <p>If you don't specify this parameter, CloudFormation doesn't modify the stack's tags.</p> </li> <li> <p>If you specify <i>any</i> tags using this parameter, you must specify <i>all</i> the tags that you want associated with this stack set, even tags you've specified before (for example, when creating the stack set or during a previous update of the stack set.). Any tags that you don't include in the updated list of tags are removed from the stack set, and therefore from the stacks and resources as well.</p> </li> <li> <p>If you specify an empty value, CloudFormation removes all currently associated tags.</p> </li> </ul> <p>If you specify new tags as part of an <code>UpdateStackSet</code> action, CloudFormation checks to see if you have the required IAM permission to tag resources. If you omit tags that are currently associated with the stack set from the list of tags you specify, CloudFormation assumes that you want to remove those tags from the stack set, and checks to see if you have permission to untag resources. If you don't have the necessary permission(s), the entire <code>UpdateStackSet</code> action fails with an <code>access denied</code> error, and the stack set is not updated.</p>",
        }),
    )
    .exactOptional(),
  OperationPreferences: z
    .intersection(
      StackSetOperationPreferencesSchema,
      z
        .any()
        .meta({
          description: 'Preferences for how CloudFormation performs this stack set operation.',
        }),
    )
    .exactOptional(),
  AdministrationRoleARN: z
    .intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM role to use to update this stack set.</p> <p>Specify an IAM role only if you are using customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/stacksets-prereqs.html">Granting Permissions for Stack Set Operations</a> in the <i>CloudFormation User Guide</i>.</p> <p>If you specified a customized administrator role when you created the stack set, you must specify a customized administrator role, even if it is the same customized administrator role used with this stack set previously.</p>',
        }),
    )
    .exactOptional(),
  ExecutionRoleName: z
    .intersection(
      ExecutionRoleNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the IAM execution role to use to update the stack set. If you do not specify an execution role, CloudFormation uses the <code>AWSCloudFormationStackSetExecutionRole</code> role for the stack set operation.</p> <p>Specify an IAM role only if you are using customized execution roles to control which stack resources users and groups can include in their stack sets.</p> <p>If you specify a customized execution role, CloudFormation uses that role to update the stack. If you do not specify a customized execution role, CloudFormation performs the update using the role previously associated with the stack set, so long as you have permissions to perform operations on the stack set.</p>',
        }),
    )
    .exactOptional(),
  DeploymentTargets: z
    .intersection(
      DeploymentTargetsSchema,
      z
        .any()
        .meta({
          description:
            "<p>[Service-managed permissions] The Organizations accounts in which to update associated stack instances.</p> <p>To update all the stack instances associated with this stack set, do not specify <code>DeploymentTargets</code> or <code>Regions</code>.</p> <p>If the stack set update includes changes to the template (that is, if <code>TemplateBody</code> or <code>TemplateURL</code> is specified), or the <code>Parameters</code>, CloudFormation marks all stack instances with a status of <code>OUTDATED</code> prior to updating the stack instances in the specified accounts and Amazon Web Services Regions. If the stack set update doesn't include changes to the template or parameters, CloudFormation updates the stack instances in the specified accounts and Regions, while leaving all other stack instances with their existing stack instance status.</p>",
        }),
    )
    .exactOptional(),
  PermissionModel: z
    .intersection(
      PermissionModelsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Describes how the IAM roles required for stack set operations are created. You cannot modify <code>PermissionModel</code> if there are stack instances associated with your stack set.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  AutoDeployment: z
    .intersection(
      AutoDeploymentSchema,
      z
        .any()
        .meta({
          description:
            "<p>[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).</p> <p>If you specify <code>AutoDeployment</code>, don't specify <code>DeploymentTargets</code> or <code>Regions</code>.</p>",
        }),
    )
    .exactOptional(),
  OperationId: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>The unique ID for this stack set operation.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You might retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, CloudFormation generates one automatically.</p> <p>Repeating this stack set operation with a new operation ID retries all stack instances whose status is <code>OUTDATED</code>.</p>",
        }),
    )
    .exactOptional(),
  Accounts: z
    .intersection(
      AccountListSchema,
      z
        .any()
        .meta({
          description:
            "<p>[Self-managed permissions] The accounts in which to update associated stack instances. If you specify accounts, you must also specify the Amazon Web Services Regions in which to update stack set instances.</p> <p>To update <i>all</i> the stack instances associated with this stack set, don't specify the <code>Accounts</code> or <code>Regions</code> properties.</p> <p>If the stack set update includes changes to the template (that is, if the <code>TemplateBody</code> or <code>TemplateURL</code> properties are specified), or the <code>Parameters</code> property, CloudFormation marks all stack instances with a status of <code>OUTDATED</code> prior to updating the stack instances in the specified accounts and Amazon Web Services Regions. If the stack set update does not include changes to the template or parameters, CloudFormation updates the stack instances in the specified accounts and Amazon Web Services Regions, while leaving all other stack instances with their existing stack instance status.</p>",
        }),
    )
    .exactOptional(),
  Regions: z
    .intersection(
      RegionListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Web Services Regions in which to update associated stack instances. If you specify Regions, you must also specify accounts in which to update stack set instances.</p> <p>To update <i>all</i> the stack instances associated with this stack set, do not specify the <code>Accounts</code> or <code>Regions</code> properties.</p> <p>If the stack set update includes changes to the template (that is, if the <code>TemplateBody</code> or <code>TemplateURL</code> properties are specified), or the <code>Parameters</code> property, CloudFormation marks all stack instances with a status of <code>OUTDATED</code> prior to updating the stack instances in the specified accounts and Regions. If the stack set update does not include changes to the template or parameters, CloudFormation updates the stack instances in the specified accounts and Regions, while leaving all other stack instances with their existing stack instance status.</p>',
        }),
    )
    .exactOptional(),
  CallAs: z
    .intersection(
      CallAsSchema,
      z
        .any()
        .meta({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  ManagedExecution: z
    .intersection(
      ManagedExecutionSchema,
      z
        .any()
        .meta({
          description:
            'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
        }),
    )
    .exactOptional(),
})

export type UpdateStackSetInput = z.infer<typeof UpdateStackSetInputSchema>

export const UpdateTerminationProtectionInputSchema = z.object({
  EnableTerminationProtection: z.intersection(
    EnableTerminationProtectionSchema,
    z
      .any()
      .meta({ description: 'Whether to enable termination protection on the specified stack.' }),
  ),
  StackName: z.intersection(
    StackNameOrIdSchema,
    z
      .any()
      .meta({
        description:
          'The name or unique ID of the stack for which you want to set termination protection.',
      }),
  ),
})

export type UpdateTerminationProtectionInput = z.infer<
  typeof UpdateTerminationProtectionInputSchema
>

export const ValidateTemplateInputSchema = z
  .object({
    TemplateBody: z
      .intersection(
        TemplateBodySchema,
        z
          .any()
          .meta({
            description:
              '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must pass <code>TemplateURL</code> or <code>TemplateBody</code>. If both are passed, only <code>TemplateBody</code> is used.</p>',
          }),
      )
      .exactOptional(),
    TemplateURL: z
      .intersection(
        TemplateURLSchema,
        z
          .any()
          .meta({
            description:
              '<p>Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that is located in an Amazon S3 bucket or a Systems Manager document. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must pass <code>TemplateURL</code> or <code>TemplateBody</code>. If both are passed, only <code>TemplateBody</code> is used.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for <a>ValidateTemplate</a> action.' })

export type ValidateTemplateInput = z.infer<typeof ValidateTemplateInputSchema>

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

export const getActionActivateOrganizationsAccessHandler = defineHandler({
  query: z.object({
    Action: z.literal('ActivateOrganizationsAccess'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionActivateOrganizationsAccessHandler = defineHandler({
  query: z.object({
    Action: z.literal('ActivateOrganizationsAccess'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionActivateTypeHandler = defineHandler({
  query: z.object({
    Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
    PublicTypeArn: z
      .string()
      .regex(
        /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type\/.+\/[0-9a-zA-Z]{12,40}\/.+/,
      )
      .max(1024)
      .exactOptional(),
    PublisherId: z
      .string()
      .regex(/[0-9a-zA-Z]{12,40}/)
      .min(1)
      .max(40)
      .exactOptional(),
    TypeName: z
      .string()
      .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
      .min(10)
      .max(204)
      .exactOptional(),
    TypeNameAlias: z
      .string()
      .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
      .min(10)
      .max(204)
      .exactOptional(),
    AutoUpdate: z.stringbool().exactOptional(),
    LoggingConfig: z
      .object({
        LogRoleArn: z.intersection(
          RoleArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
            }),
        ),
        LogGroupName: z.intersection(
          LogGroupNameSchema,
          z
            .any()
            .meta({
              description:
                "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
            }),
        ),
      })
      .meta({ description: 'Contains logging configuration information for an extension.' })
      .exactOptional(),
    ExecutionRoleArn: z
      .string()
      .regex(/arn:.+:iam::[0-9]{12}:role\/.+/)
      .min(1)
      .max(256)
      .exactOptional(),
    VersionBump: z.enum(['MAJOR', 'MINOR']).exactOptional(),
    MajorVersion: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100000),
      )
      .exactOptional(),
    Action: z.literal('ActivateType'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionActivateTypeHandler = defineHandler({
  query: z.object({ Action: z.literal('ActivateType'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionBatchDescribeTypeConfigurationsHandler = defineHandler({
  query: z.object({
    TypeConfigurationIdentifiers: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TypeConfigurationIdentifierSchema).min(1),
    ),
    Action: z.literal('BatchDescribeTypeConfigurations'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionBatchDescribeTypeConfigurationsHandler = defineHandler({
  query: z.object({
    Action: z.literal('BatchDescribeTypeConfigurations'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionCancelUpdateStackHandler = defineHandler({
  query: z.object({
    StackName: z.string(),
    ClientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128)
      .exactOptional(),
    Action: z.literal('CancelUpdateStack'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionCancelUpdateStackHandler = defineHandler({
  query: z.object({ Action: z.literal('CancelUpdateStack'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionContinueUpdateRollbackHandler = defineHandler({
  query: z.object({
    StackName: z
      .string()
      .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
      .min(1),
    RoleARN: z.string().min(20).max(2048).exactOptional(),
    ResourcesToSkip: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ResourceToSkipSchema),
      )
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128)
      .exactOptional(),
    Action: z.literal('ContinueUpdateRollback'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionContinueUpdateRollbackHandler = defineHandler({
  query: z.object({
    Action: z.literal('ContinueUpdateRollback'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionCreateChangeSetHandler = defineHandler({
  query: z.object({
    StackName: z
      .string()
      .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
      .min(1),
    TemplateBody: z.string().min(1).exactOptional(),
    TemplateURL: z.string().min(1).max(1024).exactOptional(),
    UsePreviousTemplate: z.stringbool().exactOptional(),
    Parameters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              ParameterKey: z
                .intersection(
                  ParameterKeySchema,
                  z
                    .any()
                    .meta({
                      description:
                        "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    }),
                )
                .exactOptional(),
              ParameterValue: z
                .intersection(
                  ParameterValueSchema,
                  z.any().meta({ description: 'The input value associated with the parameter.' }),
                )
                .exactOptional(),
              UsePreviousValue: z
                .intersection(
                  z.stringbool(),
                  z
                    .any()
                    .meta({
                      description:
                        'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    }),
                )
                .exactOptional(),
              ResolvedValue: z
                .intersection(
                  ParameterValueSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    }),
                )
                .exactOptional(),
            })
            .meta({ description: 'The Parameter data type.' }),
        ),
      )
      .exactOptional(),
    Capabilities: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CapabilitySchema),
      )
      .exactOptional(),
    ResourceTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ResourceTypeSchema),
      )
      .exactOptional(),
    RoleARN: z.string().min(20).max(2048).exactOptional(),
    RollbackConfiguration: z
      .object({
        RollbackTriggers: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RollbackTriggerSchema).max(5),
            ),
            z
              .any()
              .meta({
                description:
                  "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
              }),
          )
          .exactOptional(),
        MonitoringTimeInMinutes: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(180),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
      })
      .exactOptional(),
    NotificationARNs: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(NotificationARNSchema).max(5),
      )
      .exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagSchema).max(50),
      )
      .exactOptional(),
    ChangeSetName: z
      .string()
      .regex(/[a-zA-Z][-a-zA-Z0-9]*/)
      .min(1)
      .max(128),
    ClientToken: z.string().min(1).max(128).exactOptional(),
    Description: z.string().min(1).max(1024).exactOptional(),
    ChangeSetType: z.enum(['CREATE', 'UPDATE', 'IMPORT']).exactOptional(),
    ResourcesToImport: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ResourceToImportSchema).max(200),
      )
      .exactOptional(),
    IncludeNestedStacks: z.stringbool().exactOptional(),
    OnStackFailure: z.enum(['DO_NOTHING', 'ROLLBACK', 'DELETE']).exactOptional(),
    Action: z.literal('CreateChangeSet'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionCreateChangeSetHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateChangeSet'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateStackHandler = defineHandler({
  query: z.object({
    StackName: z.string(),
    TemplateBody: z.string().min(1).exactOptional(),
    TemplateURL: z.string().min(1).max(1024).exactOptional(),
    Parameters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              ParameterKey: z
                .intersection(
                  ParameterKeySchema,
                  z
                    .any()
                    .meta({
                      description:
                        "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    }),
                )
                .exactOptional(),
              ParameterValue: z
                .intersection(
                  ParameterValueSchema,
                  z.any().meta({ description: 'The input value associated with the parameter.' }),
                )
                .exactOptional(),
              UsePreviousValue: z
                .intersection(
                  z.stringbool(),
                  z
                    .any()
                    .meta({
                      description:
                        'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    }),
                )
                .exactOptional(),
              ResolvedValue: z
                .intersection(
                  ParameterValueSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    }),
                )
                .exactOptional(),
            })
            .meta({ description: 'The Parameter data type.' }),
        ),
      )
      .exactOptional(),
    DisableRollback: z.stringbool().exactOptional(),
    RollbackConfiguration: z
      .object({
        RollbackTriggers: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RollbackTriggerSchema).max(5),
            ),
            z
              .any()
              .meta({
                description:
                  "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
              }),
          )
          .exactOptional(),
        MonitoringTimeInMinutes: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(180),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
      })
      .exactOptional(),
    TimeoutInMinutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    NotificationARNs: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(NotificationARNSchema).max(5),
      )
      .exactOptional(),
    Capabilities: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CapabilitySchema),
      )
      .exactOptional(),
    ResourceTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ResourceTypeSchema),
      )
      .exactOptional(),
    RoleARN: z.string().min(20).max(2048).exactOptional(),
    OnFailure: z.enum(['DO_NOTHING', 'ROLLBACK', 'DELETE']).exactOptional(),
    StackPolicyBody: z.string().min(1).max(16384).exactOptional(),
    StackPolicyURL: z.string().min(1).max(1350).exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagSchema).max(50),
      )
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128)
      .exactOptional(),
    EnableTerminationProtection: z.stringbool().exactOptional(),
    RetainExceptOnCreate: z.stringbool().exactOptional(),
    Action: z.literal('CreateStack'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionCreateStackHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateStack'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateStackInstancesHandler = defineHandler({
  query: z.object({
    StackSetName: z.string(),
    Accounts: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AccountSchema),
      )
      .exactOptional(),
    DeploymentTargets: z
      .object({
        Accounts: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AccountSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
              }),
          )
          .exactOptional(),
        AccountsUrl: z
          .intersection(
            AccountsUrlSchema,
            z
              .any()
              .meta({ description: 'Returns the value of the <code>AccountsUrl</code> property.' }),
          )
          .exactOptional(),
        OrganizationalUnitIds: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(OrganizationalUnitIdSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
              }),
          )
          .exactOptional(),
        AccountFilterType: z
          .intersection(
            AccountFilterTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
      })
      .exactOptional(),
    Regions: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(RegionSchema),
    ),
    ParameterOverrides: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              ParameterKey: z
                .intersection(
                  ParameterKeySchema,
                  z
                    .any()
                    .meta({
                      description:
                        "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    }),
                )
                .exactOptional(),
              ParameterValue: z
                .intersection(
                  ParameterValueSchema,
                  z.any().meta({ description: 'The input value associated with the parameter.' }),
                )
                .exactOptional(),
              UsePreviousValue: z
                .intersection(
                  z.stringbool(),
                  z
                    .any()
                    .meta({
                      description:
                        'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    }),
                )
                .exactOptional(),
              ResolvedValue: z
                .intersection(
                  ParameterValueSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    }),
                )
                .exactOptional(),
            })
            .meta({ description: 'The Parameter data type.' }),
        ),
      )
      .exactOptional(),
    OperationPreferences: z
      .object({
        RegionConcurrencyType: z
          .intersection(
            RegionConcurrencyTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
              }),
          )
          .exactOptional(),
        RegionOrder: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RegionSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'The order of the Regions where you want to perform the stack operation.',
              }),
          )
          .exactOptional(),
        FailureToleranceCount: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            z
              .any()
              .meta({
                description:
                  "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
              }),
          )
          .exactOptional(),
        FailureTolerancePercentage: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(100),
            ),
            z
              .any()
              .meta({
                description:
                  "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
              }),
          )
          .exactOptional(),
        MaxConcurrentCount: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
              }),
          )
          .exactOptional(),
        MaxConcurrentPercentage: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(100),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
      })
      .exactOptional(),
    OperationId: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128)
      .exactOptional(),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    Action: z.literal('CreateStackInstances'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionCreateStackInstancesHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateStackInstances'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateStackSetHandler = defineHandler({
  query: z.object({
    StackSetName: z.string(),
    Description: z.string().min(1).max(1024).exactOptional(),
    TemplateBody: z.string().min(1).exactOptional(),
    TemplateURL: z.string().min(1).max(1024).exactOptional(),
    StackId: z.string().exactOptional(),
    Parameters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              ParameterKey: z
                .intersection(
                  ParameterKeySchema,
                  z
                    .any()
                    .meta({
                      description:
                        "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    }),
                )
                .exactOptional(),
              ParameterValue: z
                .intersection(
                  ParameterValueSchema,
                  z.any().meta({ description: 'The input value associated with the parameter.' }),
                )
                .exactOptional(),
              UsePreviousValue: z
                .intersection(
                  z.stringbool(),
                  z
                    .any()
                    .meta({
                      description:
                        'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    }),
                )
                .exactOptional(),
              ResolvedValue: z
                .intersection(
                  ParameterValueSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    }),
                )
                .exactOptional(),
            })
            .meta({ description: 'The Parameter data type.' }),
        ),
      )
      .exactOptional(),
    Capabilities: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CapabilitySchema),
      )
      .exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagSchema).max(50),
      )
      .exactOptional(),
    AdministrationRoleARN: z.string().min(20).max(2048).exactOptional(),
    ExecutionRoleName: z
      .string()
      .regex(/[a-zA-Z_0-9+=,.@-]+/)
      .min(1)
      .max(64)
      .exactOptional(),
    PermissionModel: z.enum(['SERVICE_MANAGED', 'SELF_MANAGED']).exactOptional(),
    AutoDeployment: z
      .object({
        Enabled: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
              }),
          )
          .exactOptional(),
        RetainStacksOnAccountRemoval: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
      })
      .exactOptional(),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128)
      .exactOptional(),
    ManagedExecution: z
      .object({
        Active: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
      })
      .exactOptional(),
    Action: z.literal('CreateStackSet'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionCreateStackSetHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateStackSet'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeactivateOrganizationsAccessHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeactivateOrganizationsAccess'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDeactivateOrganizationsAccessHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeactivateOrganizationsAccess'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionDeactivateTypeHandler = defineHandler({
  query: z.object({
    TypeName: z
      .string()
      .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
      .min(10)
      .max(204)
      .exactOptional(),
    Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
    Arn: z
      .string()
      .regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
      .max(1024)
      .exactOptional(),
    Action: z.literal('DeactivateType'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDeactivateTypeHandler = defineHandler({
  query: z.object({ Action: z.literal('DeactivateType'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteChangeSetHandler = defineHandler({
  query: z.object({
    ChangeSetName: z
      .string()
      .regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
      .min(1)
      .max(1600),
    StackName: z
      .string()
      .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
      .min(1)
      .exactOptional(),
    Action: z.literal('DeleteChangeSet'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDeleteChangeSetHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteChangeSet'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteStackHandler = defineHandler({
  query: z.object({
    StackName: z.string(),
    RetainResources: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(LogicalResourceIdSchema),
      )
      .exactOptional(),
    RoleARN: z.string().min(20).max(2048).exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128)
      .exactOptional(),
    Action: z.literal('DeleteStack'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDeleteStackHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteStack'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteStackInstancesHandler = defineHandler({
  query: z.object({
    StackSetName: z.string(),
    Accounts: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AccountSchema),
      )
      .exactOptional(),
    DeploymentTargets: z
      .object({
        Accounts: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AccountSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
              }),
          )
          .exactOptional(),
        AccountsUrl: z
          .intersection(
            AccountsUrlSchema,
            z
              .any()
              .meta({ description: 'Returns the value of the <code>AccountsUrl</code> property.' }),
          )
          .exactOptional(),
        OrganizationalUnitIds: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(OrganizationalUnitIdSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
              }),
          )
          .exactOptional(),
        AccountFilterType: z
          .intersection(
            AccountFilterTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
      })
      .exactOptional(),
    Regions: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(RegionSchema),
    ),
    OperationPreferences: z
      .object({
        RegionConcurrencyType: z
          .intersection(
            RegionConcurrencyTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
              }),
          )
          .exactOptional(),
        RegionOrder: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RegionSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'The order of the Regions where you want to perform the stack operation.',
              }),
          )
          .exactOptional(),
        FailureToleranceCount: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            z
              .any()
              .meta({
                description:
                  "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
              }),
          )
          .exactOptional(),
        FailureTolerancePercentage: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(100),
            ),
            z
              .any()
              .meta({
                description:
                  "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
              }),
          )
          .exactOptional(),
        MaxConcurrentCount: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
              }),
          )
          .exactOptional(),
        MaxConcurrentPercentage: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(100),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
      })
      .exactOptional(),
    RetainStacks: z.stringbool(),
    OperationId: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128)
      .exactOptional(),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    Action: z.literal('DeleteStackInstances'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDeleteStackInstancesHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteStackInstances'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteStackSetHandler = defineHandler({
  query: z.object({
    StackSetName: z.string(),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    Action: z.literal('DeleteStackSet'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDeleteStackSetHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteStackSet'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeregisterTypeHandler = defineHandler({
  query: z.object({
    Arn: z
      .string()
      .regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
      .max(1024)
      .exactOptional(),
    Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
    TypeName: z
      .string()
      .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
      .min(10)
      .max(204)
      .exactOptional(),
    VersionId: z
      .string()
      .regex(/[A-Za-z0-9-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    Action: z.literal('DeregisterType'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDeregisterTypeHandler = defineHandler({
  query: z.object({ Action: z.literal('DeregisterType'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeAccountLimitsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().min(1).max(1024).exactOptional(),
    Action: z.literal('DescribeAccountLimits'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDescribeAccountLimitsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribeAccountLimits'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionDescribeChangeSetHandler = defineHandler({
  query: z.object({
    ChangeSetName: z
      .string()
      .regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
      .min(1)
      .max(1600),
    StackName: z
      .string()
      .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
      .min(1)
      .exactOptional(),
    NextToken: z.string().min(1).max(1024).exactOptional(),
    Action: z.literal('DescribeChangeSet'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDescribeChangeSetHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeChangeSet'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeChangeSetHooksHandler = defineHandler({
  query: z.object({
    ChangeSetName: z
      .string()
      .regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
      .min(1)
      .max(1600),
    StackName: z
      .string()
      .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
      .min(1)
      .exactOptional(),
    NextToken: z.string().min(1).max(1024).exactOptional(),
    LogicalResourceId: z.string().exactOptional(),
    Action: z.literal('DescribeChangeSetHooks'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDescribeChangeSetHooksHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeChangeSetHooks'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionDescribeOrganizationsAccessHandler = defineHandler({
  query: z.object({
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    Action: z.literal('DescribeOrganizationsAccess'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDescribeOrganizationsAccessHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeOrganizationsAccess'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionDescribePublisherHandler = defineHandler({
  query: z.object({
    PublisherId: z
      .string()
      .regex(/[0-9a-zA-Z]{12,40}/)
      .min(1)
      .max(40)
      .exactOptional(),
    Action: z.literal('DescribePublisher'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDescribePublisherHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribePublisher'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeStackDriftDetectionStatusHandler = defineHandler({
  query: z.object({
    StackDriftDetectionId: z.string().min(1).max(36),
    Action: z.literal('DescribeStackDriftDetectionStatus'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDescribeStackDriftDetectionStatusHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeStackDriftDetectionStatus'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionDescribeStackEventsHandler = defineHandler({
  query: z.object({
    StackName: z.string().exactOptional(),
    NextToken: z.string().min(1).max(1024).exactOptional(),
    Action: z.literal('DescribeStackEvents'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDescribeStackEventsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribeStackEvents'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionDescribeStackInstanceHandler = defineHandler({
  query: z.object({
    StackSetName: z.string(),
    StackInstanceAccount: z.string().regex(/^[0-9]{12}$/),
    StackInstanceRegion: z.string().regex(/^[a-zA-Z0-9-]{1,128}$/),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    Action: z.literal('DescribeStackInstance'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDescribeStackInstanceHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeStackInstance'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeStackResourceHandler = defineHandler({
  query: z.object({
    StackName: z.string(),
    LogicalResourceId: z.string(),
    Action: z.literal('DescribeStackResource'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDescribeStackResourceHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeStackResource'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeStackResourceDriftsHandler = defineHandler({
  query: z.object({
    StackName: z
      .string()
      .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
      .min(1),
    StackResourceDriftStatusFilters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StackResourceDriftStatusSchema).min(1).max(4),
      )
      .exactOptional(),
    NextToken: z.string().min(1).max(1024).exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    Action: z.literal('DescribeStackResourceDrifts'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDescribeStackResourceDriftsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribeStackResourceDrifts'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionDescribeStackResourcesHandler = defineHandler({
  query: z.object({
    StackName: z.string().exactOptional(),
    LogicalResourceId: z.string().exactOptional(),
    PhysicalResourceId: z.string().exactOptional(),
    Action: z.literal('DescribeStackResources'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDescribeStackResourcesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeStackResources'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionDescribeStackSetHandler = defineHandler({
  query: z.object({
    StackSetName: z.string(),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    Action: z.literal('DescribeStackSet'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDescribeStackSetHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeStackSet'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeStackSetOperationHandler = defineHandler({
  query: z.object({
    StackSetName: z.string(),
    OperationId: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    Action: z.literal('DescribeStackSetOperation'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDescribeStackSetOperationHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeStackSetOperation'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionDescribeStacksHandler = defineHandler({
  query: z.object({
    StackName: z.string().exactOptional(),
    NextToken: z.string().min(1).max(1024).exactOptional(),
    Action: z.literal('DescribeStacks'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDescribeStacksHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('DescribeStacks'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionDescribeTypeHandler = defineHandler({
  query: z.object({
    Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
    TypeName: z
      .string()
      .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
      .min(10)
      .max(204)
      .exactOptional(),
    Arn: z
      .string()
      .regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
      .max(1024)
      .exactOptional(),
    VersionId: z
      .string()
      .regex(/[A-Za-z0-9-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    PublisherId: z
      .string()
      .regex(/[0-9a-zA-Z]{12,40}/)
      .min(1)
      .max(40)
      .exactOptional(),
    PublicVersionNumber: z
      .string()
      .regex(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/)
      .min(5)
      .exactOptional(),
    Action: z.literal('DescribeType'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDescribeTypeHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeType'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeTypeRegistrationHandler = defineHandler({
  query: z.object({
    RegistrationToken: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128),
    Action: z.literal('DescribeTypeRegistration'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDescribeTypeRegistrationHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeTypeRegistration'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionDetectStackDriftHandler = defineHandler({
  query: z.object({
    StackName: z
      .string()
      .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
      .min(1),
    LogicalResourceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(LogicalResourceIdSchema).min(1).max(200),
      )
      .exactOptional(),
    Action: z.literal('DetectStackDrift'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDetectStackDriftHandler = defineHandler({
  query: z.object({ Action: z.literal('DetectStackDrift'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDetectStackResourceDriftHandler = defineHandler({
  query: z.object({
    StackName: z
      .string()
      .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
      .min(1),
    LogicalResourceId: z.string(),
    Action: z.literal('DetectStackResourceDrift'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDetectStackResourceDriftHandler = defineHandler({
  query: z.object({
    Action: z.literal('DetectStackResourceDrift'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionDetectStackSetDriftHandler = defineHandler({
  query: z.object({
    StackSetName: z
      .string()
      .regex(
        /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
      ),
    OperationPreferences: z
      .object({
        RegionConcurrencyType: z
          .intersection(
            RegionConcurrencyTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
              }),
          )
          .exactOptional(),
        RegionOrder: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RegionSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'The order of the Regions where you want to perform the stack operation.',
              }),
          )
          .exactOptional(),
        FailureToleranceCount: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            z
              .any()
              .meta({
                description:
                  "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
              }),
          )
          .exactOptional(),
        FailureTolerancePercentage: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(100),
            ),
            z
              .any()
              .meta({
                description:
                  "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
              }),
          )
          .exactOptional(),
        MaxConcurrentCount: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
              }),
          )
          .exactOptional(),
        MaxConcurrentPercentage: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(100),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
      })
      .exactOptional(),
    OperationId: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128)
      .exactOptional(),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    Action: z.literal('DetectStackSetDrift'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionDetectStackSetDriftHandler = defineHandler({
  query: z.object({ Action: z.literal('DetectStackSetDrift'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionEstimateTemplateCostHandler = defineHandler({
  query: z.object({
    TemplateBody: z.string().min(1).exactOptional(),
    TemplateURL: z.string().min(1).max(1024).exactOptional(),
    Parameters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              ParameterKey: z
                .intersection(
                  ParameterKeySchema,
                  z
                    .any()
                    .meta({
                      description:
                        "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    }),
                )
                .exactOptional(),
              ParameterValue: z
                .intersection(
                  ParameterValueSchema,
                  z.any().meta({ description: 'The input value associated with the parameter.' }),
                )
                .exactOptional(),
              UsePreviousValue: z
                .intersection(
                  z.stringbool(),
                  z
                    .any()
                    .meta({
                      description:
                        'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    }),
                )
                .exactOptional(),
              ResolvedValue: z
                .intersection(
                  ParameterValueSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    }),
                )
                .exactOptional(),
            })
            .meta({ description: 'The Parameter data type.' }),
        ),
      )
      .exactOptional(),
    Action: z.literal('EstimateTemplateCost'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionEstimateTemplateCostHandler = defineHandler({
  query: z.object({ Action: z.literal('EstimateTemplateCost'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionExecuteChangeSetHandler = defineHandler({
  query: z.object({
    ChangeSetName: z
      .string()
      .regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
      .min(1)
      .max(1600),
    StackName: z
      .string()
      .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
      .min(1)
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128)
      .exactOptional(),
    DisableRollback: z.stringbool().exactOptional(),
    RetainExceptOnCreate: z.stringbool().exactOptional(),
    Action: z.literal('ExecuteChangeSet'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionExecuteChangeSetHandler = defineHandler({
  query: z.object({ Action: z.literal('ExecuteChangeSet'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetStackPolicyHandler = defineHandler({
  query: z.object({
    StackName: z.string(),
    Action: z.literal('GetStackPolicy'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionGetStackPolicyHandler = defineHandler({
  query: z.object({ Action: z.literal('GetStackPolicy'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetTemplateHandler = defineHandler({
  query: z.object({
    StackName: z.string().exactOptional(),
    ChangeSetName: z
      .string()
      .regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
      .min(1)
      .max(1600)
      .exactOptional(),
    TemplateStage: z.enum(['Original', 'Processed']).exactOptional(),
    Action: z.literal('GetTemplate'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionGetTemplateHandler = defineHandler({
  query: z.object({ Action: z.literal('GetTemplate'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionGetTemplateSummaryHandler = defineHandler({
  query: z.object({
    TemplateBody: z.string().min(1).exactOptional(),
    TemplateURL: z.string().min(1).max(1024).exactOptional(),
    StackName: z
      .string()
      .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
      .min(1)
      .exactOptional(),
    StackSetName: z
      .string()
      .regex(
        /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
      )
      .exactOptional(),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    TemplateSummaryConfig: z
      .object({
        TreatUnrecognizedResourceTypesAsWarnings: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  'If set to <code>True</code>, any unrecognized resource types generate warnings and not an error. Any unrecognized resource types are returned in the <code>Warnings</code> output parameter.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Options for the <code>GetTemplateSummary</code> API action.' })
      .exactOptional(),
    Action: z.literal('GetTemplateSummary'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionGetTemplateSummaryHandler = defineHandler({
  query: z.object({ Action: z.literal('GetTemplateSummary'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionImportStacksToStackSetHandler = defineHandler({
  query: z.object({
    StackSetName: z
      .string()
      .regex(
        /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
      ),
    StackIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StackIdSchema),
      )
      .exactOptional(),
    StackIdsUrl: z
      .string()
      .regex(/(s3:\/\/|http(s?):\/\/).+/)
      .min(1)
      .max(5120)
      .exactOptional(),
    OrganizationalUnitIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(OrganizationalUnitIdSchema),
      )
      .exactOptional(),
    OperationPreferences: z
      .object({
        RegionConcurrencyType: z
          .intersection(
            RegionConcurrencyTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
              }),
          )
          .exactOptional(),
        RegionOrder: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RegionSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'The order of the Regions where you want to perform the stack operation.',
              }),
          )
          .exactOptional(),
        FailureToleranceCount: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            z
              .any()
              .meta({
                description:
                  "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
              }),
          )
          .exactOptional(),
        FailureTolerancePercentage: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(100),
            ),
            z
              .any()
              .meta({
                description:
                  "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
              }),
          )
          .exactOptional(),
        MaxConcurrentCount: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
              }),
          )
          .exactOptional(),
        MaxConcurrentPercentage: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(100),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
      })
      .exactOptional(),
    OperationId: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128)
      .exactOptional(),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    Action: z.literal('ImportStacksToStackSet'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionImportStacksToStackSetHandler = defineHandler({
  query: z.object({
    Action: z.literal('ImportStacksToStackSet'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionListChangeSetsHandler = defineHandler({
  query: z.object({
    StackName: z
      .string()
      .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
      .min(1),
    NextToken: z.string().min(1).max(1024).exactOptional(),
    Action: z.literal('ListChangeSets'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionListChangeSetsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListChangeSets'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionListExportsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().min(1).max(1024).exactOptional(),
    Action: z.literal('ListExports'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionListExportsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListExports'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionListImportsHandler = defineHandler({
  query: z.object({
    ExportName: z.string(),
    NextToken: z.string().min(1).max(1024).exactOptional(),
    Action: z.literal('ListImports'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionListImportsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListImports'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionListStackInstanceResourceDriftsHandler = defineHandler({
  query: z.object({
    StackSetName: z
      .string()
      .regex(
        /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
      ),
    NextToken: z.string().min(1).max(1024).exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    StackInstanceResourceDriftStatuses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StackResourceDriftStatusSchema).min(1).max(4),
      )
      .exactOptional(),
    StackInstanceAccount: z.string().regex(/^[0-9]{12}$/),
    StackInstanceRegion: z.string().regex(/^[a-zA-Z0-9-]{1,128}$/),
    OperationId: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    Action: z.literal('ListStackInstanceResourceDrifts'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionListStackInstanceResourceDriftsHandler = defineHandler({
  query: z.object({
    Action: z.literal('ListStackInstanceResourceDrifts'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionListStackInstancesHandler = defineHandler({
  query: z.object({
    StackSetName: z.string(),
    NextToken: z.string().min(1).max(1024).exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StackInstanceFilterSchema).max(3),
      )
      .exactOptional(),
    StackInstanceAccount: z
      .string()
      .regex(/^[0-9]{12}$/)
      .exactOptional(),
    StackInstanceRegion: z
      .string()
      .regex(/^[a-zA-Z0-9-]{1,128}$/)
      .exactOptional(),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    Action: z.literal('ListStackInstances'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionListStackInstancesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListStackInstances'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionListStackResourcesHandler = defineHandler({
  query: z.object({
    StackName: z.string(),
    NextToken: z.string().min(1).max(1024).exactOptional(),
    Action: z.literal('ListStackResources'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionListStackResourcesHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListStackResources'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionListStackSetOperationResultsHandler = defineHandler({
  query: z.object({
    StackSetName: z.string(),
    OperationId: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128),
    NextToken: z.string().min(1).max(1024).exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(OperationResultFilterSchema).max(1),
      )
      .exactOptional(),
    Action: z.literal('ListStackSetOperationResults'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionListStackSetOperationResultsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListStackSetOperationResults'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionListStackSetOperationsHandler = defineHandler({
  query: z.object({
    StackSetName: z.string(),
    NextToken: z.string().min(1).max(1024).exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    Action: z.literal('ListStackSetOperations'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionListStackSetOperationsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListStackSetOperations'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionListStackSetsHandler = defineHandler({
  query: z.object({
    NextToken: z.string().min(1).max(1024).exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    Status: z.enum(['ACTIVE', 'DELETED']).exactOptional(),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    Action: z.literal('ListStackSets'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionListStackSetsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListStackSets'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionListStacksHandler = defineHandler({
  query: z.object({
    NextToken: z.string().min(1).max(1024).exactOptional(),
    StackStatusFilter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StackStatusSchema),
      )
      .exactOptional(),
    Action: z.literal('ListStacks'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionListStacksHandler = defineHandler({
  query: z.object({
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListStacks'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionListTypeRegistrationsHandler = defineHandler({
  query: z.object({
    Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
    TypeName: z
      .string()
      .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
      .min(10)
      .max(204)
      .exactOptional(),
    TypeArn: z
      .string()
      .regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
      .max(1024)
      .exactOptional(),
    RegistrationStatusFilter: z.enum(['COMPLETE', 'IN_PROGRESS', 'FAILED']).exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    NextToken: z.string().min(1).max(1024).exactOptional(),
    Action: z.literal('ListTypeRegistrations'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionListTypeRegistrationsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListTypeRegistrations'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionListTypeVersionsHandler = defineHandler({
  query: z.object({
    Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
    TypeName: z
      .string()
      .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
      .min(10)
      .max(204)
      .exactOptional(),
    Arn: z
      .string()
      .regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
      .max(1024)
      .exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    NextToken: z.string().min(1).max(1024).exactOptional(),
    DeprecatedStatus: z.enum(['LIVE', 'DEPRECATED']).exactOptional(),
    PublisherId: z
      .string()
      .regex(/[0-9a-zA-Z]{12,40}/)
      .min(1)
      .max(40)
      .exactOptional(),
    Action: z.literal('ListTypeVersions'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionListTypeVersionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListTypeVersions'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionListTypesHandler = defineHandler({
  query: z.object({
    Visibility: z.enum(['PUBLIC', 'PRIVATE']).exactOptional(),
    ProvisioningType: z.enum(['NON_PROVISIONABLE', 'IMMUTABLE', 'FULLY_MUTABLE']).exactOptional(),
    DeprecatedStatus: z.enum(['LIVE', 'DEPRECATED']).exactOptional(),
    Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
    Filters: z
      .object({
        Category: z
          .intersection(
            CategorySchema,
            z
              .any()
              .meta({
                description:
                  '<p>The category of extensions to return.</p> <ul> <li> <p> <code>REGISTERED</code>: Private extensions that have been registered for this account and Region.</p> </li> <li> <p> <code>ACTIVATED</code>: Public extensions that have been activated for this account and Region.</p> </li> <li> <p> <code>THIRD_PARTY</code>: Extensions available for use from publishers other than Amazon. This includes:</p> <ul> <li> <p>Private extensions registered in the account.</p> </li> <li> <p>Public extensions from publishers other than Amazon, whether activated or not.</p> </li> </ul> </li> <li> <p> <code>AWS_TYPES</code>: Extensions available for use from Amazon.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        PublisherId: z
          .intersection(
            PublisherIdSchema,
            z
              .any()
              .meta({
                description:
                  "<p>The id of the publisher of the extension.</p> <p>Extensions published by Amazon aren't assigned a publisher ID. Use the <code>AWS_TYPES</code> category to specify a list of types published by Amazon.</p>",
              }),
          )
          .exactOptional(),
        TypeNamePrefix: z
          .intersection(
            TypeNamePrefixSchema,
            z.any().meta({ description: 'A prefix to use as a filter for results.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Filter criteria to use in determining which extensions to return.' })
      .exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    NextToken: z.string().min(1).max(1024).exactOptional(),
    Action: z.literal('ListTypes'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionListTypesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    Action: z.literal('ListTypes'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionPublishTypeHandler = defineHandler({
  query: z.object({
    Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
    Arn: z
      .string()
      .regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
      .max(1024)
      .exactOptional(),
    TypeName: z
      .string()
      .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
      .min(10)
      .max(204)
      .exactOptional(),
    PublicVersionNumber: z
      .string()
      .regex(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/)
      .min(5)
      .exactOptional(),
    Action: z.literal('PublishType'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionPublishTypeHandler = defineHandler({
  query: z.object({ Action: z.literal('PublishType'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRecordHandlerProgressHandler = defineHandler({
  query: z.object({
    BearerToken: z.string().min(1).max(128),
    OperationStatus: z.enum(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED']),
    CurrentOperationStatus: z.enum(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED']).exactOptional(),
    StatusMessage: z.string().max(1024).exactOptional(),
    ErrorCode: z
      .enum([
        'NotUpdatable',
        'InvalidRequest',
        'AccessDenied',
        'InvalidCredentials',
        'AlreadyExists',
        'NotFound',
        'ResourceConflict',
        'Throttling',
        'ServiceLimitExceeded',
        'NotStabilized',
        'GeneralServiceException',
        'ServiceInternalError',
        'NetworkFailure',
        'InternalFailure',
        'InvalidTypeConfiguration',
        'HandlerInternalFailure',
        'NonCompliant',
        'Unknown',
        'UnsupportedTarget',
      ])
      .exactOptional(),
    ResourceModel: z.string().min(1).max(16384).exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128)
      .exactOptional(),
    Action: z.literal('RecordHandlerProgress'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionRecordHandlerProgressHandler = defineHandler({
  query: z.object({ Action: z.literal('RecordHandlerProgress'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRegisterPublisherHandler = defineHandler({
  query: z.object({
    AcceptTermsAndConditions: z.stringbool().exactOptional(),
    ConnectionArn: z
      .string()
      .regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/)
      .min(1)
      .max(256)
      .exactOptional(),
    Action: z.literal('RegisterPublisher'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionRegisterPublisherHandler = defineHandler({
  query: z.object({ Action: z.literal('RegisterPublisher'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRegisterTypeHandler = defineHandler({
  query: z.object({
    Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
    TypeName: z
      .string()
      .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
      .min(10)
      .max(204),
    SchemaHandlerPackage: z.string().min(1).max(4096),
    LoggingConfig: z
      .object({
        LogRoleArn: z.intersection(
          RoleArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
            }),
        ),
        LogGroupName: z.intersection(
          LogGroupNameSchema,
          z
            .any()
            .meta({
              description:
                "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
            }),
        ),
      })
      .meta({ description: 'Contains logging configuration information for an extension.' })
      .exactOptional(),
    ExecutionRoleArn: z
      .string()
      .regex(/arn:.+:iam::[0-9]{12}:role\/.+/)
      .min(1)
      .max(256)
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128)
      .exactOptional(),
    Action: z.literal('RegisterType'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionRegisterTypeHandler = defineHandler({
  query: z.object({ Action: z.literal('RegisterType'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRollbackStackHandler = defineHandler({
  query: z.object({
    StackName: z
      .string()
      .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
      .min(1),
    RoleARN: z.string().min(20).max(2048).exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128)
      .exactOptional(),
    RetainExceptOnCreate: z.stringbool().exactOptional(),
    Action: z.literal('RollbackStack'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionRollbackStackHandler = defineHandler({
  query: z.object({ Action: z.literal('RollbackStack'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetStackPolicyHandler = defineHandler({
  query: z.object({
    StackName: z.string(),
    StackPolicyBody: z.string().min(1).max(16384).exactOptional(),
    StackPolicyURL: z.string().min(1).max(1350).exactOptional(),
    Action: z.literal('SetStackPolicy'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionSetStackPolicyHandler = defineHandler({
  query: z.object({ Action: z.literal('SetStackPolicy'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetTypeConfigurationHandler = defineHandler({
  query: z.object({
    TypeArn: z
      .string()
      .regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
      .max(1024)
      .exactOptional(),
    Configuration: z
      .string()
      .regex(/[\s\S]+/)
      .min(1)
      .max(204800),
    ConfigurationAlias: z
      .string()
      .regex(/^[a-zA-Z0-9]{1,256}$/)
      .min(1)
      .max(256)
      .exactOptional(),
    TypeName: z
      .string()
      .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
      .min(10)
      .max(204)
      .exactOptional(),
    Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
    Action: z.literal('SetTypeConfiguration'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionSetTypeConfigurationHandler = defineHandler({
  query: z.object({ Action: z.literal('SetTypeConfiguration'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetTypeDefaultVersionHandler = defineHandler({
  query: z.object({
    Arn: z
      .string()
      .regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
      .max(1024)
      .exactOptional(),
    Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
    TypeName: z
      .string()
      .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
      .min(10)
      .max(204)
      .exactOptional(),
    VersionId: z
      .string()
      .regex(/[A-Za-z0-9-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    Action: z.literal('SetTypeDefaultVersion'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionSetTypeDefaultVersionHandler = defineHandler({
  query: z.object({ Action: z.literal('SetTypeDefaultVersion'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSignalResourceHandler = defineHandler({
  query: z.object({
    StackName: z
      .string()
      .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
      .min(1),
    LogicalResourceId: z.string(),
    UniqueId: z.string().min(1).max(64),
    Status: z.enum(['SUCCESS', 'FAILURE']),
    Action: z.literal('SignalResource'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionSignalResourceHandler = defineHandler({
  query: z.object({ Action: z.literal('SignalResource'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionStopStackSetOperationHandler = defineHandler({
  query: z.object({
    StackSetName: z.string(),
    OperationId: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    Action: z.literal('StopStackSetOperation'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionStopStackSetOperationHandler = defineHandler({
  query: z.object({ Action: z.literal('StopStackSetOperation'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionTestTypeHandler = defineHandler({
  query: z.object({
    Arn: z
      .string()
      .regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
      .max(1024)
      .exactOptional(),
    Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
    TypeName: z
      .string()
      .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
      .min(10)
      .max(204)
      .exactOptional(),
    VersionId: z
      .string()
      .regex(/[A-Za-z0-9-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    LogDeliveryBucket: z
      .string()
      .regex(/[\s\S]+/)
      .min(3)
      .max(63)
      .exactOptional(),
    Action: z.literal('TestType'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionTestTypeHandler = defineHandler({
  query: z.object({ Action: z.literal('TestType'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateStackHandler = defineHandler({
  query: z.object({
    StackName: z.string(),
    TemplateBody: z.string().min(1).exactOptional(),
    TemplateURL: z.string().min(1).max(1024).exactOptional(),
    UsePreviousTemplate: z.stringbool().exactOptional(),
    StackPolicyDuringUpdateBody: z.string().min(1).max(16384).exactOptional(),
    StackPolicyDuringUpdateURL: z.string().min(1).max(1350).exactOptional(),
    Parameters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              ParameterKey: z
                .intersection(
                  ParameterKeySchema,
                  z
                    .any()
                    .meta({
                      description:
                        "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    }),
                )
                .exactOptional(),
              ParameterValue: z
                .intersection(
                  ParameterValueSchema,
                  z.any().meta({ description: 'The input value associated with the parameter.' }),
                )
                .exactOptional(),
              UsePreviousValue: z
                .intersection(
                  z.stringbool(),
                  z
                    .any()
                    .meta({
                      description:
                        'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    }),
                )
                .exactOptional(),
              ResolvedValue: z
                .intersection(
                  ParameterValueSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    }),
                )
                .exactOptional(),
            })
            .meta({ description: 'The Parameter data type.' }),
        ),
      )
      .exactOptional(),
    Capabilities: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CapabilitySchema),
      )
      .exactOptional(),
    ResourceTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ResourceTypeSchema),
      )
      .exactOptional(),
    RoleARN: z.string().min(20).max(2048).exactOptional(),
    RollbackConfiguration: z
      .object({
        RollbackTriggers: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RollbackTriggerSchema).max(5),
            ),
            z
              .any()
              .meta({
                description:
                  "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
              }),
          )
          .exactOptional(),
        MonitoringTimeInMinutes: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(180),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
      })
      .exactOptional(),
    StackPolicyBody: z.string().min(1).max(16384).exactOptional(),
    StackPolicyURL: z.string().min(1).max(1350).exactOptional(),
    NotificationARNs: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(NotificationARNSchema).max(5),
      )
      .exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagSchema).max(50),
      )
      .exactOptional(),
    DisableRollback: z.stringbool().exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128)
      .exactOptional(),
    RetainExceptOnCreate: z.stringbool().exactOptional(),
    Action: z.literal('UpdateStack'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionUpdateStackHandler = defineHandler({
  query: z.object({ Action: z.literal('UpdateStack'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateStackInstancesHandler = defineHandler({
  query: z.object({
    StackSetName: z
      .string()
      .regex(
        /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
      ),
    Accounts: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AccountSchema),
      )
      .exactOptional(),
    DeploymentTargets: z
      .object({
        Accounts: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AccountSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
              }),
          )
          .exactOptional(),
        AccountsUrl: z
          .intersection(
            AccountsUrlSchema,
            z
              .any()
              .meta({ description: 'Returns the value of the <code>AccountsUrl</code> property.' }),
          )
          .exactOptional(),
        OrganizationalUnitIds: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(OrganizationalUnitIdSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
              }),
          )
          .exactOptional(),
        AccountFilterType: z
          .intersection(
            AccountFilterTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
      })
      .exactOptional(),
    Regions: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(RegionSchema),
    ),
    ParameterOverrides: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              ParameterKey: z
                .intersection(
                  ParameterKeySchema,
                  z
                    .any()
                    .meta({
                      description:
                        "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    }),
                )
                .exactOptional(),
              ParameterValue: z
                .intersection(
                  ParameterValueSchema,
                  z.any().meta({ description: 'The input value associated with the parameter.' }),
                )
                .exactOptional(),
              UsePreviousValue: z
                .intersection(
                  z.stringbool(),
                  z
                    .any()
                    .meta({
                      description:
                        'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    }),
                )
                .exactOptional(),
              ResolvedValue: z
                .intersection(
                  ParameterValueSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    }),
                )
                .exactOptional(),
            })
            .meta({ description: 'The Parameter data type.' }),
        ),
      )
      .exactOptional(),
    OperationPreferences: z
      .object({
        RegionConcurrencyType: z
          .intersection(
            RegionConcurrencyTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
              }),
          )
          .exactOptional(),
        RegionOrder: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RegionSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'The order of the Regions where you want to perform the stack operation.',
              }),
          )
          .exactOptional(),
        FailureToleranceCount: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            z
              .any()
              .meta({
                description:
                  "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
              }),
          )
          .exactOptional(),
        FailureTolerancePercentage: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(100),
            ),
            z
              .any()
              .meta({
                description:
                  "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
              }),
          )
          .exactOptional(),
        MaxConcurrentCount: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
              }),
          )
          .exactOptional(),
        MaxConcurrentPercentage: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(100),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
      })
      .exactOptional(),
    OperationId: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128)
      .exactOptional(),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    Action: z.literal('UpdateStackInstances'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionUpdateStackInstancesHandler = defineHandler({
  query: z.object({ Action: z.literal('UpdateStackInstances'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateStackSetHandler = defineHandler({
  query: z.object({
    StackSetName: z.string(),
    Description: z.string().min(1).max(1024).exactOptional(),
    TemplateBody: z.string().min(1).exactOptional(),
    TemplateURL: z.string().min(1).max(1024).exactOptional(),
    UsePreviousTemplate: z.stringbool().exactOptional(),
    Parameters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              ParameterKey: z
                .intersection(
                  ParameterKeySchema,
                  z
                    .any()
                    .meta({
                      description:
                        "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    }),
                )
                .exactOptional(),
              ParameterValue: z
                .intersection(
                  ParameterValueSchema,
                  z.any().meta({ description: 'The input value associated with the parameter.' }),
                )
                .exactOptional(),
              UsePreviousValue: z
                .intersection(
                  z.stringbool(),
                  z
                    .any()
                    .meta({
                      description:
                        'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    }),
                )
                .exactOptional(),
              ResolvedValue: z
                .intersection(
                  ParameterValueSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    }),
                )
                .exactOptional(),
            })
            .meta({ description: 'The Parameter data type.' }),
        ),
      )
      .exactOptional(),
    Capabilities: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CapabilitySchema),
      )
      .exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagSchema).max(50),
      )
      .exactOptional(),
    OperationPreferences: z
      .object({
        RegionConcurrencyType: z
          .intersection(
            RegionConcurrencyTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
              }),
          )
          .exactOptional(),
        RegionOrder: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RegionSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'The order of the Regions where you want to perform the stack operation.',
              }),
          )
          .exactOptional(),
        FailureToleranceCount: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            z
              .any()
              .meta({
                description:
                  "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
              }),
          )
          .exactOptional(),
        FailureTolerancePercentage: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(100),
            ),
            z
              .any()
              .meta({
                description:
                  "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
              }),
          )
          .exactOptional(),
        MaxConcurrentCount: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
              }),
          )
          .exactOptional(),
        MaxConcurrentPercentage: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(100),
            ),
            z
              .any()
              .meta({
                description:
                  '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
      })
      .exactOptional(),
    AdministrationRoleARN: z.string().min(20).max(2048).exactOptional(),
    ExecutionRoleName: z
      .string()
      .regex(/[a-zA-Z_0-9+=,.@-]+/)
      .min(1)
      .max(64)
      .exactOptional(),
    DeploymentTargets: z
      .object({
        Accounts: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AccountSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
              }),
          )
          .exactOptional(),
        AccountsUrl: z
          .intersection(
            AccountsUrlSchema,
            z
              .any()
              .meta({ description: 'Returns the value of the <code>AccountsUrl</code> property.' }),
          )
          .exactOptional(),
        OrganizationalUnitIds: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(OrganizationalUnitIdSchema),
            ),
            z
              .any()
              .meta({
                description:
                  'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
              }),
          )
          .exactOptional(),
        AccountFilterType: z
          .intersection(
            AccountFilterTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
      })
      .exactOptional(),
    PermissionModel: z.enum(['SERVICE_MANAGED', 'SELF_MANAGED']).exactOptional(),
    AutoDeployment: z
      .object({
        Enabled: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
              }),
          )
          .exactOptional(),
        RetainStacksOnAccountRemoval: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
      })
      .exactOptional(),
    OperationId: z
      .string()
      .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
      .min(1)
      .max(128)
      .exactOptional(),
    Accounts: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AccountSchema),
      )
      .exactOptional(),
    Regions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(RegionSchema),
      )
      .exactOptional(),
    CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
    ManagedExecution: z
      .object({
        Active: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
      })
      .exactOptional(),
    Action: z.literal('UpdateStackSet'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionUpdateStackSetHandler = defineHandler({
  query: z.object({ Action: z.literal('UpdateStackSet'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionUpdateTerminationProtectionHandler = defineHandler({
  query: z.object({
    EnableTerminationProtection: z.stringbool(),
    StackName: z
      .string()
      .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
      .min(1),
    Action: z.literal('UpdateTerminationProtection'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionUpdateTerminationProtectionHandler = defineHandler({
  query: z.object({
    Action: z.literal('UpdateTerminationProtection'),
    Version: z.literal('2010-05-15'),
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
})

export const getActionValidateTemplateHandler = defineHandler({
  query: z.object({
    TemplateBody: z.string().min(1).exactOptional(),
    TemplateURL: z.string().min(1).max(1024).exactOptional(),
    Action: z.literal('ValidateTemplate'),
    Version: z.literal('2010-05-15'),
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
})

export const postActionValidateTemplateHandler = defineHandler({
  query: z.object({ Action: z.literal('ValidateTemplate'), Version: z.literal('2010-05-15') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})
