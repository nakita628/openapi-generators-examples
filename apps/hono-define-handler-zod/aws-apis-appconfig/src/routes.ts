import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const IdSchema = z.string().regex(/[a-z0-9]{4,7}/)

export type Id = z.infer<typeof IdSchema>

export const NameSchema = z.string().min(1).max(64)

export type Name = z.infer<typeof NameSchema>

export const DescriptionSchema = z.string().min(0).max(1024)

export type Description = z.infer<typeof DescriptionSchema>

export const ApplicationSchema = z
  .object({
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The application ID.' }))
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The application name.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the application.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Description: 'An application used for creating an example.',
        Id: '339ohji',
        Name: 'Example-Application',
      },
    ],
  })

export type Application = z.infer<typeof ApplicationSchema>

export const TagValueSchema = z.string().max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const LongNameSchema = z.string().min(1).max(128)

export type LongName = z.infer<typeof LongNameSchema>

export const UriSchema = z.string().min(1).max(2048)

export type Uri = z.infer<typeof UriSchema>

export const RoleArnSchema = z
  .string()
  .regex(/^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/)
  .min(20)
  .max(2048)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const ValidatorTypeSchema = z.enum(['JSON_SCHEMA', 'LAMBDA'])

export type ValidatorType = z.infer<typeof ValidatorTypeSchema>

export const StringWithLengthBetween0And32768Schema = z.string().min(0).max(32768)

export type StringWithLengthBetween0And32768 = z.infer<
  typeof StringWithLengthBetween0And32768Schema
>

export const ValidatorSchema = z
  .object({
    Type: z.intersection(
      ValidatorTypeSchema,
      z
        .any()
        .meta({
          description:
            'AppConfig supports validators of type <code>JSON_SCHEMA</code> and <code>LAMBDA</code> ',
        }),
    ),
    Content: z.intersection(
      StringWithLengthBetween0And32768Schema,
      z
        .any()
        .meta({
          description:
            'Either the JSON Schema content or the Amazon Resource Name (ARN) of an Lambda function.',
        }),
    ),
  })
  .meta({
    description:
      'A validator provides a syntactic or semantic check to ensure the configuration that you want to deploy functions as intended. To validate your application configuration data, you provide a schema or an Amazon Web Services Lambda function that runs against the configuration. The configuration deployment or update can only proceed when the configuration data is valid.',
  })

export type Validator = z.infer<typeof ValidatorSchema>

export const ValidatorListSchema = z.array(ValidatorSchema).min(0).max(2)

export type ValidatorList = z.infer<typeof ValidatorListSchema>

export const ConfigurationProfileTypeSchema = z.string().regex(/^[a-zA-Z\.]+/)

export type ConfigurationProfileType = z.infer<typeof ConfigurationProfileTypeSchema>

export const ConfigurationProfileSchema = z
  .object({
    ApplicationId: z
      .intersection(IdSchema, z.any().meta({ description: 'The application ID.' }))
      .exactOptional(),
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The configuration profile ID.' }))
      .exactOptional(),
    Name: z
      .intersection(
        LongNameSchema,
        z.any().meta({ description: 'The name of the configuration profile.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The configuration profile description.' }),
      )
      .exactOptional(),
    LocationUri: z
      .intersection(
        UriSchema,
        z.any().meta({ description: 'The URI location of the configuration.' }),
      )
      .exactOptional(),
    RetrievalRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
          }),
      )
      .exactOptional(),
    Validators: z
      .intersection(
        ValidatorListSchema,
        z.any().meta({ description: 'A list of methods for validating the configuration.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ConfigurationProfileTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        ApplicationId: '339ohji',
        Description: 'Configuration profile used for examples.',
        Id: 'ur8hx2f',
        LocationUri: 'ssm-parameter://Example-Parameter',
        Name: 'Example-Configuration-Profile',
        RetrievalRoleArn: 'arn:aws:iam::111122223333:role/Example-App-Config-Role',
      },
    ],
  })

export type ConfigurationProfile = z.infer<typeof ConfigurationProfileSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const MinutesBetween0And24HoursSchema = z.int().min(0).max(1440)

export type MinutesBetween0And24Hours = z.infer<typeof MinutesBetween0And24HoursSchema>

export const GrowthTypeSchema = z.enum(['LINEAR', 'EXPONENTIAL'])

export type GrowthType = z.infer<typeof GrowthTypeSchema>

export const PercentageSchema = z.float32().min(1).max(100)

export type Percentage = z.infer<typeof PercentageSchema>

export const ReplicateToSchema = z.enum(['NONE', 'SSM_DOCUMENT'])

export type ReplicateTo = z.infer<typeof ReplicateToSchema>

export const DeploymentStrategySchema = z
  .object({
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The deployment strategy ID.' }))
      .exactOptional(),
    Name: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the deployment strategy.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the deployment strategy.' }),
      )
      .exactOptional(),
    DeploymentDurationInMinutes: z
      .intersection(
        MinutesBetween0And24HoursSchema,
        z.any().meta({ description: 'Total amount of time the deployment lasted.' }),
      )
      .exactOptional(),
    GrowthType: z
      .intersection(
        GrowthTypeSchema,
        z
          .any()
          .meta({ description: 'The algorithm used to define how percentage grew over time.' }),
      )
      .exactOptional(),
    GrowthFactor: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of targets that received a deployed configuration during each interval.',
          }),
      )
      .exactOptional(),
    FinalBakeTimeInMinutes: z
      .intersection(
        MinutesBetween0And24HoursSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time that AppConfig monitored for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
          }),
      )
      .exactOptional(),
    ReplicateTo: z
      .intersection(
        ReplicateToSchema,
        z
          .any()
          .meta({
            description: 'Save the deployment strategy to a Systems Manager (SSM) document.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        DeploymentDurationInMinutes: 15,
        FinalBakeTimeInMinutes: 20,
        GrowthFactor: 25,
        GrowthType: 'LINEAR',
        Id: '1225qzk',
        Name: 'Example-Deployment',
        ReplicateTo: 'SSM_DOCUMENT',
      },
    ],
  })

export type DeploymentStrategy = z.infer<typeof DeploymentStrategySchema>

export const EnvironmentStateSchema = z.enum([
  'READY_FOR_DEPLOYMENT',
  'DEPLOYING',
  'ROLLING_BACK',
  'ROLLED_BACK',
])

export type EnvironmentState = z.infer<typeof EnvironmentStateSchema>

export const StringWithLengthBetween1And2048Schema = z.string().min(1).max(2048)

export type StringWithLengthBetween1And2048 = z.infer<typeof StringWithLengthBetween1And2048Schema>

export const MonitorSchema = z
  .object({
    AlarmArn: z.intersection(
      StringWithLengthBetween1And2048Schema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the Amazon CloudWatch alarm.' }),
    ),
    AlarmRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'ARN of an Identity and Access Management (IAM) role for AppConfig to monitor <code>AlarmArn</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Amazon CloudWatch alarms to monitor during the deployment process.' })

export type Monitor = z.infer<typeof MonitorSchema>

export const MonitorListSchema = z.array(MonitorSchema).min(0).max(5)

export type MonitorList = z.infer<typeof MonitorListSchema>

export const EnvironmentSchema = z
  .object({
    ApplicationId: z
      .intersection(IdSchema, z.any().meta({ description: 'The application ID.' }))
      .exactOptional(),
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The environment ID.' }))
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the environment.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the environment.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        EnvironmentStateSchema,
        z
          .any()
          .meta({
            description:
              'The state of the environment. An environment can be in one of the following states: <code>READY_FOR_DEPLOYMENT</code>, <code>DEPLOYING</code>, <code>ROLLING_BACK</code>, or <code>ROLLED_BACK</code> ',
          }),
      )
      .exactOptional(),
    Monitors: z
      .intersection(
        MonitorListSchema,
        z.any().meta({ description: 'Amazon CloudWatch alarms monitored during the deployment.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        ApplicationId: '339ohji',
        Description: 'An environment for examples.',
        Id: '54j1r29',
        Name: 'Example-Environment',
        State: 'ROLLED_BACK',
      },
    ],
  })

export type Environment = z.infer<typeof EnvironmentSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const ArnSchema = z
  .string()
  .regex(
    /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
  )
  .min(20)
  .max(2048)

export type Arn = z.infer<typeof ArnSchema>

export const ActionSchema = z
  .object({
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The action name.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'Information about the action.' }),
      )
      .exactOptional(),
    Uri: z
      .intersection(
        UriSchema,
        z
          .any()
          .meta({
            description:
              'The extension URI associated to the action point in the extension definition. The URI can be an Amazon Resource Name (ARN) for one of the following: an Lambda function, an Amazon Simple Queue Service queue, an Amazon Simple Notification Service topic, or the Amazon EventBridge default event bus.',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) for an Identity and Access Management assume role.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An action defines the tasks that the extension performs during the AppConfig workflow. Each action includes an action point such as <code>ON_CREATE_HOSTED_CONFIGURATION</code>, <code>PRE_DEPLOYMENT</code>, or <code>ON_DEPLOYMENT</code>. Each action also includes a name, a URI to an Lambda function, and an Amazon Resource Name (ARN) for an Identity and Access Management assume role. You specify the name, URI, and ARN for each <i>action point</i> defined in the extension. You can specify the following actions for an extension:</p> <ul> <li> <p> <code>PRE_CREATE_HOSTED_CONFIGURATION_VERSION</code> </p> </li> <li> <p> <code>PRE_START_DEPLOYMENT</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_START</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_STEP</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_BAKING</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_COMPLETE</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_ROLLED_BACK</code> </p> </li> </ul>',
  })

export type Action = z.infer<typeof ActionSchema>

export const ActionListSchema = z.array(ActionSchema).length(1)

export type ActionList = z.infer<typeof ActionListSchema>

export const ActionsMapSchema = z.record(z.string(), ActionListSchema)

export type ActionsMap = z.infer<typeof ActionsMapSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ParameterSchema = z
  .object({
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'Information about the parameter.' }),
      )
      .exactOptional(),
    Required: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'A parameter value must be specified in the extension association.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A value such as an Amazon Resource Name (ARN) or an Amazon Simple Notification Service topic entered in an extension when invoked. Parameter values are specified in an extension association. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
  })

export type Parameter = z.infer<typeof ParameterSchema>

export const ParameterMapSchema = z.record(z.string(), ParameterSchema)

export type ParameterMap = z.infer<typeof ParameterMapSchema>

export const ExtensionSchema = z.object({
  Id: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The system-generated ID of the extension.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The extension name.' }))
    .exactOptional(),
  VersionNumber: z
    .intersection(IntegerSchema, z.any().meta({ description: 'The extension version number.' }))
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The system-generated Amazon Resource Name (ARN) for the extension.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'Information about the extension.' }),
    )
    .exactOptional(),
  Actions: z
    .intersection(
      ActionsMapSchema,
      z.any().meta({ description: 'The actions defined in the extension.' }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      ParameterMapSchema,
      z
        .any()
        .meta({
          description:
            'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
        }),
    )
    .exactOptional(),
})

export type Extension = z.infer<typeof ExtensionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const IdentifierSchema = z.string().min(1).max(2048)

export type Identifier = z.infer<typeof IdentifierSchema>

export const ParameterValueMapSchema = z.record(z.string(), StringWithLengthBetween1And2048Schema)

export type ParameterValueMap = z.infer<typeof ParameterValueMapSchema>

export const ExtensionAssociationSchema = z.object({
  Id: z
    .intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The system-generated ID for the association.' }),
    )
    .exactOptional(),
  ExtensionArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the extension defined in the association.' }),
    )
    .exactOptional(),
  ResourceArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARNs of applications, configuration profiles, or environments defined in the association.',
        }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The system-generated Amazon Resource Name (ARN) for the extension.',
        }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      ParameterValueMapSchema,
      z.any().meta({ description: 'The parameter names and values defined in the association.' }),
    )
    .exactOptional(),
  ExtensionVersionNumber: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({ description: 'The version number for the extension defined in the association.' }),
    )
    .exactOptional(),
})

export type ExtensionAssociation = z.infer<typeof ExtensionAssociationSchema>

export const BlobSchema = z.string()

export type Blob = z.infer<typeof BlobSchema>

export const HostedConfigurationVersionSchema = z
  .object({
    Content: z
      .intersection(
        BlobSchema,
        z
          .any()
          .meta({ description: 'The content of the configuration or the configuration data.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        ApplicationId: '339ohji',
        ConfigurationProfileId: 'ur8hx2f',
        ContentType: 'application/json',
        VersionNumber: 1,
      },
    ],
  })

export type HostedConfigurationVersion = z.infer<typeof HostedConfigurationVersionSchema>

export const PayloadTooLargeExceptionSchema = z.any()

export type PayloadTooLargeException = z.infer<typeof PayloadTooLargeExceptionSchema>

export const ConfigurationSchema = z
  .object({
    Content: z
      .intersection(
        BlobSchema,
        z
          .any()
          .meta({
            description:
              '<p>The content of the configuration or the configuration data.</p> <important> <p>The <code>Content</code> attribute only contains data if the system finds new or updated configuration data. If there is no new or updated data and <code>ClientConfigurationVersion</code> matches the version of the current configuration, AppConfig returns a <code>204 No Content</code> HTTP response code and the <code>Content</code> value will be empty.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ ConfigurationVersion: '1', ContentType: 'application/octet-stream' }] })

export type Configuration = z.infer<typeof ConfigurationSchema>

export const VersionSchema = z.string().min(1).max(1024)

export type Version = z.infer<typeof VersionSchema>

export const DeploymentStateSchema = z.enum([
  'BAKING',
  'VALIDATING',
  'DEPLOYING',
  'COMPLETE',
  'ROLLING_BACK',
  'ROLLED_BACK',
])

export type DeploymentState = z.infer<typeof DeploymentStateSchema>

export const DeploymentEventTypeSchema = z.enum([
  'PERCENTAGE_UPDATED',
  'ROLLBACK_STARTED',
  'ROLLBACK_COMPLETED',
  'BAKE_TIME_STARTED',
  'DEPLOYMENT_STARTED',
  'DEPLOYMENT_COMPLETED',
])

export type DeploymentEventType = z.infer<typeof DeploymentEventTypeSchema>

export const TriggeredBySchema = z.enum(['USER', 'APPCONFIG', 'CLOUDWATCH_ALARM', 'INTERNAL_ERROR'])

export type TriggeredBy = z.infer<typeof TriggeredBySchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const ActionInvocationSchema = z
  .object({
    ExtensionIdentifier: z
      .intersection(
        IdentifierSchema,
        z
          .any()
          .meta({
            description: 'The name, the ID, or the Amazon Resource Name (ARN) of the extension.',
          }),
      )
      .exactOptional(),
    ActionName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the action.' }))
      .exactOptional(),
    Uri: z
      .intersection(
        UriSchema,
        z
          .any()
          .meta({
            description:
              'The extension URI associated to the action point in the extension definition. The URI can be an Amazon Resource Name (ARN) for one of the following: an Lambda function, an Amazon Simple Queue Service queue, an Amazon Simple Notification Service topic, or the Amazon EventBridge default event bus.',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) for an Identity and Access Management assume role.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The error message when an extension invocation fails.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The error code when an extension invocation fails.' }),
      )
      .exactOptional(),
    InvocationId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'A system-generated ID for this invocation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An extension that was invoked as part of a deployment event.' })

export type ActionInvocation = z.infer<typeof ActionInvocationSchema>

export const ActionInvocationsSchema = z.array(ActionInvocationSchema)

export type ActionInvocations = z.infer<typeof ActionInvocationsSchema>

export const Iso8601DateTimeSchema = z.iso.datetime({ offset: true })

export type Iso8601DateTime = z.infer<typeof Iso8601DateTimeSchema>

export const DeploymentEventSchema = z
  .object({
    EventType: z
      .intersection(
        DeploymentEventTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of deployment event. Deployment event types include the start, stop, or completion of a deployment; a percentage update; the start or stop of a bake period; and the start or completion of a rollback.',
          }),
      )
      .exactOptional(),
    TriggeredBy: z
      .intersection(
        TriggeredBySchema,
        z
          .any()
          .meta({
            description:
              'The entity that triggered the deployment event. Events can be triggered by a user, AppConfig, an Amazon CloudWatch alarm, or an internal error.',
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
              'A description of the deployment event. Descriptions include, but are not limited to, the user account or the Amazon CloudWatch alarm ARN that initiated a rollback, the percentage of hosts that received the deployment, or in the case of an internal error, a recommendation to attempt a new deployment.',
          }),
      )
      .exactOptional(),
    ActionInvocations: z
      .intersection(
        ActionInvocationsSchema,
        z
          .any()
          .meta({
            description: 'The list of extensions that were invoked as part of the deployment.',
          }),
      )
      .exactOptional(),
    OccurredAt: z
      .intersection(
        Iso8601DateTimeSchema,
        z.any().meta({ description: 'The date and time the event occurred.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that describes a deployment event.' })

export type DeploymentEvent = z.infer<typeof DeploymentEventSchema>

export const DeploymentEventsSchema = z.array(DeploymentEventSchema)

export type DeploymentEvents = z.infer<typeof DeploymentEventsSchema>

export const AppliedExtensionSchema = z
  .object({
    ExtensionId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The system-generated ID of the extension.' }),
      )
      .exactOptional(),
    ExtensionAssociationId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The system-generated ID for the association.' }),
      )
      .exactOptional(),
    VersionNumber: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The extension version number.' }))
      .exactOptional(),
    Parameters: z
      .intersection(
        ParameterValueMapSchema,
        z
          .any()
          .meta({ description: 'One or more parameters for the actions called by the extension.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An extension that was invoked during a deployment.' })

export type AppliedExtension = z.infer<typeof AppliedExtensionSchema>

export const AppliedExtensionsSchema = z.array(AppliedExtensionSchema)

export type AppliedExtensions = z.infer<typeof AppliedExtensionsSchema>

export const DeploymentSchema = z
  .object({
    ApplicationId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The ID of the application that was deployed.' }),
      )
      .exactOptional(),
    EnvironmentId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The ID of the environment that was deployed.' }),
      )
      .exactOptional(),
    DeploymentStrategyId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The ID of the deployment strategy that was deployed.' }),
      )
      .exactOptional(),
    ConfigurationProfileId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The ID of the configuration profile that was deployed.' }),
      )
      .exactOptional(),
    DeploymentNumber: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The sequence number of the deployment.' }),
      )
      .exactOptional(),
    ConfigurationName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the configuration.' }))
      .exactOptional(),
    ConfigurationLocationUri: z
      .intersection(
        UriSchema,
        z
          .any()
          .meta({ description: 'Information about the source location of the configuration.' }),
      )
      .exactOptional(),
    ConfigurationVersion: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The configuration version that was deployed.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the deployment.' }),
      )
      .exactOptional(),
    DeploymentDurationInMinutes: z
      .intersection(
        MinutesBetween0And24HoursSchema,
        z.any().meta({ description: 'Total amount of time the deployment lasted.' }),
      )
      .exactOptional(),
    GrowthType: z
      .intersection(
        GrowthTypeSchema,
        z
          .any()
          .meta({ description: 'The algorithm used to define how percentage grew over time.' }),
      )
      .exactOptional(),
    GrowthFactor: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of targets to receive a deployed configuration during each interval.',
          }),
      )
      .exactOptional(),
    FinalBakeTimeInMinutes: z
      .intersection(
        MinutesBetween0And24HoursSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time that AppConfig monitored for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        DeploymentStateSchema,
        z.any().meta({ description: 'The state of the deployment.' }),
      )
      .exactOptional(),
    EventLog: z
      .intersection(
        DeploymentEventsSchema,
        z
          .any()
          .meta({
            description:
              'A list containing all events related to a deployment. The most recent events are displayed first.',
          }),
      )
      .exactOptional(),
    PercentageComplete: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description: 'The percentage of targets for which the deployment is available.',
          }),
      )
      .exactOptional(),
    StartedAt: z
      .intersection(
        Iso8601DateTimeSchema,
        z.any().meta({ description: 'The time the deployment started.' }),
      )
      .exactOptional(),
    CompletedAt: z
      .intersection(
        Iso8601DateTimeSchema,
        z.any().meta({ description: 'The time the deployment completed. ' }),
      )
      .exactOptional(),
    AppliedExtensions: z
      .intersection(
        AppliedExtensionsSchema,
        z
          .any()
          .meta({
            description:
              'A list of extensions that were processed as part of the deployment. The extensions that were previously associated to the configuration profile, environment, or the application when <code>StartDeployment</code> was called.',
          }),
      )
      .exactOptional(),
    KmsKeyArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name of the Key Management Service key used to encrypt configuration data. You can encrypt secrets stored in Secrets Manager, Amazon Simple Storage Service (Amazon S3) objects encrypted with SSE-KMS, or secure string parameters stored in Amazon Web Services Systems Manager Parameter Store. ',
          }),
      )
      .exactOptional(),
    KmsKeyIdentifier: z
      .intersection(
        IdentifierSchema,
        z
          .any()
          .meta({
            description:
              'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        DeploymentDurationInMinutes: 15,
        DeploymentNumber: 2,
        FinalBakeTimeInMinutes: 0,
        GrowthFactor: 25,
        PercentageComplete: 1,
      },
    ],
  })

export type Deployment = z.infer<typeof DeploymentSchema>

export const ApplicationListSchema = z.array(ApplicationSchema)

export type ApplicationList = z.infer<typeof ApplicationListSchema>

export const NextTokenSchema = z.string().min(1).max(2048)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ApplicationsSchema = z
  .object({
    Items: z
      .intersection(
        ApplicationListSchema,
        z.any().meta({ description: 'The elements from this collection.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Items: [
          {
            Description: 'An application used for creating an example.',
            Id: '339ohji',
            Name: 'test-application',
          },
          { Id: 'rwalwu7', Name: 'Test-Application' },
        ],
      },
    ],
  })

export type Applications = z.infer<typeof ApplicationsSchema>

export const ValidatorTypeListSchema = z.array(ValidatorTypeSchema).min(0).max(2)

export type ValidatorTypeList = z.infer<typeof ValidatorTypeListSchema>

export const ConfigurationProfileSummarySchema = z
  .object({
    ApplicationId: z
      .intersection(IdSchema, z.any().meta({ description: 'The application ID.' }))
      .exactOptional(),
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The ID of the configuration profile.' }))
      .exactOptional(),
    Name: z
      .intersection(
        LongNameSchema,
        z.any().meta({ description: 'The name of the configuration profile.' }),
      )
      .exactOptional(),
    LocationUri: z
      .intersection(
        UriSchema,
        z.any().meta({ description: 'The URI location of the configuration.' }),
      )
      .exactOptional(),
    ValidatorTypes: z
      .intersection(
        ValidatorTypeListSchema,
        z.any().meta({ description: 'The types of validators in the configuration profile.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ConfigurationProfileTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of a configuration profile.' })

export type ConfigurationProfileSummary = z.infer<typeof ConfigurationProfileSummarySchema>

export const ConfigurationProfileSummaryListSchema = z.array(ConfigurationProfileSummarySchema)

export type ConfigurationProfileSummaryList = z.infer<typeof ConfigurationProfileSummaryListSchema>

export const ConfigurationProfilesSchema = z
  .object({
    Items: z
      .intersection(
        ConfigurationProfileSummaryListSchema,
        z.any().meta({ description: 'The elements from this collection.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Items: [
          {
            ApplicationId: '339ohji',
            Id: 'ur8hx2f',
            LocationUri: 'ssm-parameter://Example-Parameter',
            Name: 'Example-Configuration-Profile',
          },
        ],
      },
    ],
  })

export type ConfigurationProfiles = z.infer<typeof ConfigurationProfilesSchema>

export const DeploymentStrategyListSchema = z.array(DeploymentStrategySchema)

export type DeploymentStrategyList = z.infer<typeof DeploymentStrategyListSchema>

export const DeploymentStrategiesSchema = z
  .object({
    Items: z
      .intersection(
        DeploymentStrategyListSchema,
        z.any().meta({ description: 'The elements from this collection.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Items: [
          {
            DeploymentDurationInMinutes: 15,
            FinalBakeTimeInMinutes: 0,
            GrowthFactor: 25,
            GrowthType: 'LINEAR',
            Id: '1225qzk',
            Name: 'Example-Deployment',
            ReplicateTo: 'SSM_DOCUMENT',
          },
        ],
      },
    ],
  })

export type DeploymentStrategies = z.infer<typeof DeploymentStrategiesSchema>

export const DeploymentSummarySchema = z
  .object({
    DeploymentNumber: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The sequence number of the deployment.' }),
      )
      .exactOptional(),
    ConfigurationName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the configuration.' }))
      .exactOptional(),
    ConfigurationVersion: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version of the configuration.' }),
      )
      .exactOptional(),
    DeploymentDurationInMinutes: z
      .intersection(
        MinutesBetween0And24HoursSchema,
        z.any().meta({ description: 'Total amount of time the deployment lasted.' }),
      )
      .exactOptional(),
    GrowthType: z
      .intersection(
        GrowthTypeSchema,
        z
          .any()
          .meta({ description: 'The algorithm used to define how percentage grows over time.' }),
      )
      .exactOptional(),
    GrowthFactor: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of targets to receive a deployed configuration during each interval.',
          }),
      )
      .exactOptional(),
    FinalBakeTimeInMinutes: z
      .intersection(
        MinutesBetween0And24HoursSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time that AppConfig monitors for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        DeploymentStateSchema,
        z.any().meta({ description: 'The state of the deployment.' }),
      )
      .exactOptional(),
    PercentageComplete: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description: 'The percentage of targets for which the deployment is available.',
          }),
      )
      .exactOptional(),
    StartedAt: z
      .intersection(
        Iso8601DateTimeSchema,
        z.any().meta({ description: 'Time the deployment started.' }),
      )
      .exactOptional(),
    CompletedAt: z
      .intersection(
        Iso8601DateTimeSchema,
        z.any().meta({ description: 'Time the deployment completed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the deployment.' })

export type DeploymentSummary = z.infer<typeof DeploymentSummarySchema>

export const DeploymentListSchema = z.array(DeploymentSummarySchema)

export type DeploymentList = z.infer<typeof DeploymentListSchema>

export const DeploymentsSchema = z
  .object({
    Items: z
      .intersection(
        DeploymentListSchema,
        z.any().meta({ description: 'The elements from this collection.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Items: [
          {
            CompletedAt: '2021-09-17T21:59:03.888000+00:00',
            ConfigurationName: 'Example-Configuration-Profile',
            ConfigurationVersion: '1',
            DeploymentDurationInMinutes: 15,
            DeploymentNumber: 1,
            FinalBakeTimeInMinutes: 0,
            GrowthFactor: 25,
            GrowthType: 'LINEAR',
            PercentageComplete: 100,
            StartedAt: '2021-09-17T21:43:54.205000+00:00',
            State: 'COMPLETE',
          },
        ],
      },
    ],
  })

export type Deployments = z.infer<typeof DeploymentsSchema>

export const EnvironmentListSchema = z.array(EnvironmentSchema)

export type EnvironmentList = z.infer<typeof EnvironmentListSchema>

export const EnvironmentsSchema = z
  .object({
    Items: z
      .intersection(
        EnvironmentListSchema,
        z.any().meta({ description: 'The elements from this collection.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Items: [
          {
            ApplicationId: '339ohji',
            Id: '54j1r29',
            Name: 'Example-Environment',
            State: 'READY_FOR_DEPLOYMENT',
          },
        ],
      },
    ],
  })

export type Environments = z.infer<typeof EnvironmentsSchema>

export const ExtensionAssociationSummarySchema = z
  .object({
    Id: z
      .intersection(
        IdentifierSchema,
        z
          .any()
          .meta({
            description:
              'The extension association ID. This ID is used to call other <code>ExtensionAssociation</code> API actions such as <code>GetExtensionAssociation</code> or <code>DeleteExtensionAssociation</code>.',
          }),
      )
      .exactOptional(),
    ExtensionArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The system-generated Amazon Resource Name (ARN) for the extension.',
          }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARNs of applications, configuration profiles, or environments defined in the association.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an association between an extension and an AppConfig resource such as an application, environment, or configuration profile. Call <code>GetExtensionAssociation</code> to get more information about an association.',
  })

export type ExtensionAssociationSummary = z.infer<typeof ExtensionAssociationSummarySchema>

export const ExtensionAssociationSummariesSchema = z.array(ExtensionAssociationSummarySchema)

export type ExtensionAssociationSummaries = z.infer<typeof ExtensionAssociationSummariesSchema>

export const ExtensionAssociationsSchema = z.object({
  Items: z
    .intersection(
      ExtensionAssociationSummariesSchema,
      z
        .any()
        .meta({
          description:
            'The list of extension associations. Each item represents an extension association to an application, environment, or configuration profile. ',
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
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ExtensionAssociations = z.infer<typeof ExtensionAssociationsSchema>

export const ExtensionSummarySchema = z
  .object({
    Id: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The system-generated ID of the extension.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The extension name.' }))
      .exactOptional(),
    VersionNumber: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The extension version number.' }))
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The system-generated Amazon Resource Name (ARN) for the extension.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'Information about the extension.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an extension. Call <code>GetExtension</code> to get more information about an extension.',
  })

export type ExtensionSummary = z.infer<typeof ExtensionSummarySchema>

export const ExtensionSummariesSchema = z.array(ExtensionSummarySchema)

export type ExtensionSummaries = z.infer<typeof ExtensionSummariesSchema>

export const ExtensionsSchema = z.object({
  Items: z
    .intersection(
      ExtensionSummariesSchema,
      z
        .any()
        .meta({
          description:
            'The list of available extensions. The list includes Amazon Web Services authored and user-created extensions.',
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
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type Extensions = z.infer<typeof ExtensionsSchema>

export const StringWithLengthBetween1And255Schema = z.string().min(1).max(255)

export type StringWithLengthBetween1And255 = z.infer<typeof StringWithLengthBetween1And255Schema>

export const VersionLabelSchema = z
  .string()
  .regex(/.*[^0-9].*/)
  .min(1)
  .max(64)

export type VersionLabel = z.infer<typeof VersionLabelSchema>

export const HostedConfigurationVersionSummarySchema = z
  .object({
    ApplicationId: z
      .intersection(IdSchema, z.any().meta({ description: 'The application ID.' }))
      .exactOptional(),
    ConfigurationProfileId: z
      .intersection(IdSchema, z.any().meta({ description: 'The configuration profile ID.' }))
      .exactOptional(),
    VersionNumber: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The configuration version.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the configuration.' }),
      )
      .exactOptional(),
    ContentType: z
      .intersection(
        StringWithLengthBetween1And255Schema,
        z
          .any()
          .meta({
            description:
              'A standard MIME type describing the format of the configuration content. For more information, see <a href="https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.17">Content-Type</a>.',
          }),
      )
      .exactOptional(),
    VersionLabel: z
      .intersection(
        VersionLabelSchema,
        z
          .any()
          .meta({
            description: 'A user-defined label for an AppConfig hosted configuration version.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the configuration.' })

export type HostedConfigurationVersionSummary = z.infer<
  typeof HostedConfigurationVersionSummarySchema
>

export const HostedConfigurationVersionSummaryListSchema = z.array(
  HostedConfigurationVersionSummarySchema,
)

export type HostedConfigurationVersionSummaryList = z.infer<
  typeof HostedConfigurationVersionSummaryListSchema
>

export const HostedConfigurationVersionsSchema = z
  .object({
    Items: z
      .intersection(
        HostedConfigurationVersionSummaryListSchema,
        z.any().meta({ description: 'The elements from this collection.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Items: [
          {
            ApplicationId: '339ohji',
            ConfigurationProfileId: 'ur8hx2f',
            ContentType: 'application/json',
            VersionNumber: 1,
          },
        ],
      },
    ],
  })

export type HostedConfigurationVersions = z.infer<typeof HostedConfigurationVersionsSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const ResourceTagsSchema = z
  .object({
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'Metadata to assign to AppConfig resources. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ Tags: { group1: '1' } }] })

export type ResourceTags = z.infer<typeof ResourceTagsSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const ActionPointSchema = z.enum([
  'PRE_CREATE_HOSTED_CONFIGURATION_VERSION',
  'PRE_START_DEPLOYMENT',
  'ON_DEPLOYMENT_START',
  'ON_DEPLOYMENT_STEP',
  'ON_DEPLOYMENT_BAKING',
  'ON_DEPLOYMENT_COMPLETE',
  'ON_DEPLOYMENT_ROLLED_BACK',
])

export type ActionPoint = z.infer<typeof ActionPointSchema>

export const CreateApplicationRequestSchema = z.object({
  Name: z.intersection(NameSchema, z.any().meta({ description: 'A name for the application.' })),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the application.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'Metadata to assign to the application. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        }),
    )
    .exactOptional(),
})

export type CreateApplicationRequest = z.infer<typeof CreateApplicationRequestSchema>

export const CreateConfigurationProfileRequestSchema = z.object({
  Name: z.intersection(
    LongNameSchema,
    z.any().meta({ description: 'A name for the configuration profile.' }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the configuration profile.' }),
    )
    .exactOptional(),
  LocationUri: z.intersection(
    UriSchema,
    z
      .any()
      .meta({
        description:
          '<p>A URI to locate the configuration. You can specify the following:</p> <ul> <li> <p>For the AppConfig hosted configuration store and for feature flags, specify <code>hosted</code>.</p> </li> <li> <p>For an Amazon Web Services Systems Manager Parameter Store parameter, specify either the parameter name in the format <code>ssm-parameter://&lt;parameter name&gt;</code> or the ARN.</p> </li> <li> <p>For an Secrets Manager secret, specify the URI in the following format: <code>secrets-manager</code>://&lt;secret name&gt;.</p> </li> <li> <p>For an Amazon S3 object, specify the URI in the following format: <code>s3://&lt;bucket&gt;/&lt;objectKey&gt; </code>. Here is an example: <code>s3://my-bucket/my-app/us-east-1/my-config.json</code> </p> </li> <li> <p>For an SSM document, specify either the document name in the format <code>ssm-document://&lt;document name&gt;</code> or the Amazon Resource Name (ARN).</p> </li> </ul>',
      }),
  ),
  RetrievalRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.</p> <important> <p>A retrieval role ARN is not required for configurations stored in the AppConfig hosted configuration store. It is required for all other sources that store your configuration. </p> </important>',
        }),
    )
    .exactOptional(),
  Validators: z
    .intersection(
      ValidatorListSchema,
      z.any().meta({ description: 'A list of methods for validating the configuration.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'Metadata to assign to the configuration profile. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      ConfigurationProfileTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
        }),
    )
    .exactOptional(),
})

export type CreateConfigurationProfileRequest = z.infer<
  typeof CreateConfigurationProfileRequestSchema
>

export const GrowthFactorSchema = z.float32().min(1).max(100)

export type GrowthFactor = z.infer<typeof GrowthFactorSchema>

export const CreateDeploymentStrategyRequestSchema = z.object({
  Name: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A name for the deployment strategy.' }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the deployment strategy.' }),
    )
    .exactOptional(),
  DeploymentDurationInMinutes: z.intersection(
    MinutesBetween0And24HoursSchema,
    z.any().meta({ description: 'Total amount of time for a deployment to last.' }),
  ),
  FinalBakeTimeInMinutes: z
    .intersection(
      MinutesBetween0And24HoursSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the amount of time AppConfig monitors for Amazon CloudWatch alarms after the configuration has been deployed to 100% of its targets, before considering the deployment to be complete. If an alarm is triggered during this time, AppConfig rolls back the deployment. You must configure permissions for AppConfig to roll back based on CloudWatch alarms. For more information, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/getting-started-with-appconfig-cloudwatch-alarms-permissions.html">Configuring permissions for rollback based on Amazon CloudWatch alarms</a> in the <i>AppConfig User Guide</i>.',
        }),
    )
    .exactOptional(),
  GrowthFactor: z.intersection(
    GrowthFactorSchema,
    z
      .any()
      .meta({
        description:
          'The percentage of targets to receive a deployed configuration during each interval.',
      }),
  ),
  GrowthType: z
    .intersection(
      GrowthTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by dividing the total number of targets by the value specified for <code>Step percentage</code>. For example, a linear deployment that uses a <code>Step percentage</code> of 10 deploys the configuration to 10 percent of the hosts. After those deployments are complete, the system deploys the configuration to the next 10 percent. This continues until 100% of the targets have successfully received the configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
        }),
    )
    .exactOptional(),
  ReplicateTo: z
    .intersection(
      ReplicateToSchema,
      z
        .any()
        .meta({ description: 'Save the deployment strategy to a Systems Manager (SSM) document.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'Metadata to assign to the deployment strategy. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        }),
    )
    .exactOptional(),
})

export type CreateDeploymentStrategyRequest = z.infer<typeof CreateDeploymentStrategyRequestSchema>

export const CreateEnvironmentRequestSchema = z.object({
  Name: z.intersection(NameSchema, z.any().meta({ description: 'A name for the environment.' })),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the environment.' }),
    )
    .exactOptional(),
  Monitors: z
    .intersection(
      MonitorListSchema,
      z
        .any()
        .meta({
          description: 'Amazon CloudWatch alarms to monitor during the deployment process.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'Metadata to assign to the environment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        }),
    )
    .exactOptional(),
})

export type CreateEnvironmentRequest = z.infer<typeof CreateEnvironmentRequestSchema>

export const CreateExtensionAssociationRequestSchema = z.object({
  ExtensionIdentifier: z.intersection(
    IdentifierSchema,
    z
      .any()
      .meta({
        description: 'The name, the ID, or the Amazon Resource Name (ARN) of the extension.',
      }),
  ),
  ExtensionVersionNumber: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
        }),
    )
    .exactOptional(),
  ResourceIdentifier: z.intersection(
    IdentifierSchema,
    z
      .any()
      .meta({ description: 'The ARN of an application, configuration profile, or environment.' }),
  ),
  Parameters: z
    .intersection(
      ParameterValueMapSchema,
      z
        .any()
        .meta({
          description:
            'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
        }),
    )
    .exactOptional(),
})

export type CreateExtensionAssociationRequest = z.infer<
  typeof CreateExtensionAssociationRequestSchema
>

export const CreateExtensionRequestSchema = z.object({
  Name: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.',
      }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'Information about the extension.' }),
    )
    .exactOptional(),
  Actions: z.intersection(
    ActionsMapSchema,
    z.any().meta({ description: 'The actions defined in the extension.' }),
  ),
  Parameters: z
    .intersection(
      ParameterMapSchema,
      z
        .any()
        .meta({
          description:
            'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'Adds one or more tags for the specified extension. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
        }),
    )
    .exactOptional(),
})

export type CreateExtensionRequest = z.infer<typeof CreateExtensionRequestSchema>

export const CreateHostedConfigurationVersionRequestSchema = z.object({
  Content: z.intersection(
    BlobSchema,
    z.any().meta({ description: 'The content of the configuration or the configuration data.' }),
  ),
})

export type CreateHostedConfigurationVersionRequest = z.infer<
  typeof CreateHostedConfigurationVersionRequestSchema
>

export const DeleteApplicationRequestSchema = z.object({})

export type DeleteApplicationRequest = z.infer<typeof DeleteApplicationRequestSchema>

export const DeleteConfigurationProfileRequestSchema = z.object({})

export type DeleteConfigurationProfileRequest = z.infer<
  typeof DeleteConfigurationProfileRequestSchema
>

export const DeploymentStrategyIdSchema = z
  .string()
  .regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/)

export type DeploymentStrategyId = z.infer<typeof DeploymentStrategyIdSchema>

export const DeleteDeploymentStrategyRequestSchema = z.object({})

export type DeleteDeploymentStrategyRequest = z.infer<typeof DeleteDeploymentStrategyRequestSchema>

export const DeleteEnvironmentRequestSchema = z.object({})

export type DeleteEnvironmentRequest = z.infer<typeof DeleteEnvironmentRequestSchema>

export const DeleteExtensionAssociationRequestSchema = z.object({})

export type DeleteExtensionAssociationRequest = z.infer<
  typeof DeleteExtensionAssociationRequestSchema
>

export const DeleteExtensionRequestSchema = z.object({})

export type DeleteExtensionRequest = z.infer<typeof DeleteExtensionRequestSchema>

export const DeleteHostedConfigurationVersionRequestSchema = z.object({})

export type DeleteHostedConfigurationVersionRequest = z.infer<
  typeof DeleteHostedConfigurationVersionRequestSchema
>

export const GetApplicationRequestSchema = z.object({})

export type GetApplicationRequest = z.infer<typeof GetApplicationRequestSchema>

export const GetConfigurationProfileRequestSchema = z.object({})

export type GetConfigurationProfileRequest = z.infer<typeof GetConfigurationProfileRequestSchema>

export const StringWithLengthBetween1And64Schema = z.string().min(1).max(64)

export type StringWithLengthBetween1And64 = z.infer<typeof StringWithLengthBetween1And64Schema>

export const GetConfigurationRequestSchema = z.object({})

export type GetConfigurationRequest = z.infer<typeof GetConfigurationRequestSchema>

export const GetDeploymentRequestSchema = z.object({})

export type GetDeploymentRequest = z.infer<typeof GetDeploymentRequestSchema>

export const GetDeploymentStrategyRequestSchema = z.object({})

export type GetDeploymentStrategyRequest = z.infer<typeof GetDeploymentStrategyRequestSchema>

export const GetEnvironmentRequestSchema = z.object({})

export type GetEnvironmentRequest = z.infer<typeof GetEnvironmentRequestSchema>

export const GetExtensionAssociationRequestSchema = z.object({})

export type GetExtensionAssociationRequest = z.infer<typeof GetExtensionAssociationRequestSchema>

export const GetExtensionRequestSchema = z.object({})

export type GetExtensionRequest = z.infer<typeof GetExtensionRequestSchema>

export const GetHostedConfigurationVersionRequestSchema = z.object({})

export type GetHostedConfigurationVersionRequest = z.infer<
  typeof GetHostedConfigurationVersionRequestSchema
>

export const MaxResultsSchema = z.int().min(1).max(50)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListApplicationsRequestSchema = z.object({})

export type ListApplicationsRequest = z.infer<typeof ListApplicationsRequestSchema>

export const ListConfigurationProfilesRequestSchema = z.object({})

export type ListConfigurationProfilesRequest = z.infer<
  typeof ListConfigurationProfilesRequestSchema
>

export const ListDeploymentStrategiesRequestSchema = z.object({})

export type ListDeploymentStrategiesRequest = z.infer<typeof ListDeploymentStrategiesRequestSchema>

export const ListDeploymentsRequestSchema = z.object({})

export type ListDeploymentsRequest = z.infer<typeof ListDeploymentsRequestSchema>

export const ListEnvironmentsRequestSchema = z.object({})

export type ListEnvironmentsRequest = z.infer<typeof ListEnvironmentsRequestSchema>

export const ListExtensionAssociationsRequestSchema = z.object({})

export type ListExtensionAssociationsRequest = z.infer<
  typeof ListExtensionAssociationsRequestSchema
>

export const QueryNameSchema = z.string().min(1).max(64)

export type QueryName = z.infer<typeof QueryNameSchema>

export const ListExtensionsRequestSchema = z.object({})

export type ListExtensionsRequest = z.infer<typeof ListExtensionsRequestSchema>

export const ListHostedConfigurationVersionsRequestSchema = z.object({})

export type ListHostedConfigurationVersionsRequest = z.infer<
  typeof ListHostedConfigurationVersionsRequestSchema
>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const StartDeploymentRequestSchema = z.object({
  DeploymentStrategyId: z.intersection(
    DeploymentStrategyIdSchema,
    z.any().meta({ description: 'The deployment strategy ID.' }),
  ),
  ConfigurationProfileId: z.intersection(
    IdSchema,
    z.any().meta({ description: 'The configuration profile ID.' }),
  ),
  ConfigurationVersion: z.intersection(
    VersionSchema,
    z
      .any()
      .meta({
        description:
          'The configuration version to deploy. If deploying an AppConfig hosted configuration version, you can specify either the version number or version label.',
      }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the deployment.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'Metadata to assign to the deployment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        }),
    )
    .exactOptional(),
  KmsKeyIdentifier: z
    .intersection(
      IdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
        }),
    )
    .exactOptional(),
})

export type StartDeploymentRequest = z.infer<typeof StartDeploymentRequestSchema>

export const StopDeploymentRequestSchema = z.object({})

export type StopDeploymentRequest = z.infer<typeof StopDeploymentRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    TagMapSchema,
    z
      .any()
      .meta({
        description:
          'The key-value string map. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = z.object({
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the application.' }))
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the application.' }),
    )
    .exactOptional(),
})

export type UpdateApplicationRequest = z.infer<typeof UpdateApplicationRequestSchema>

export const UpdateConfigurationProfileRequestSchema = z.object({
  Name: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the configuration profile.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the configuration profile.' }),
    )
    .exactOptional(),
  RetrievalRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
        }),
    )
    .exactOptional(),
  Validators: z
    .intersection(
      ValidatorListSchema,
      z.any().meta({ description: 'A list of methods for validating the configuration.' }),
    )
    .exactOptional(),
})

export type UpdateConfigurationProfileRequest = z.infer<
  typeof UpdateConfigurationProfileRequestSchema
>

export const UpdateDeploymentStrategyRequestSchema = z.object({
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the deployment strategy.' }),
    )
    .exactOptional(),
  DeploymentDurationInMinutes: z
    .intersection(
      MinutesBetween0And24HoursSchema,
      z.any().meta({ description: 'Total amount of time for a deployment to last.' }),
    )
    .exactOptional(),
  FinalBakeTimeInMinutes: z
    .intersection(
      MinutesBetween0And24HoursSchema,
      z
        .any()
        .meta({
          description:
            'The amount of time that AppConfig monitors for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
        }),
    )
    .exactOptional(),
  GrowthFactor: z
    .intersection(
      GrowthFactorSchema,
      z
        .any()
        .meta({
          description:
            'The percentage of targets to receive a deployed configuration during each interval.',
        }),
    )
    .exactOptional(),
  GrowthType: z
    .intersection(
      GrowthTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by increments of the growth factor evenly distributed over the deployment time. For example, a linear deployment that uses a growth factor of 20 initially makes the configuration available to 20 percent of the targets. After 1/5th of the deployment time has passed, the system updates the percentage to 40 percent. This continues until 100% of the targets are set to receive the deployed configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateDeploymentStrategyRequest = z.infer<typeof UpdateDeploymentStrategyRequestSchema>

export const UpdateEnvironmentRequestSchema = z.object({
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the environment.' }))
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the environment.' }),
    )
    .exactOptional(),
  Monitors: z
    .intersection(
      MonitorListSchema,
      z
        .any()
        .meta({
          description: 'Amazon CloudWatch alarms to monitor during the deployment process.',
        }),
    )
    .exactOptional(),
})

export type UpdateEnvironmentRequest = z.infer<typeof UpdateEnvironmentRequestSchema>

export const UpdateExtensionAssociationRequestSchema = z.object({
  Parameters: z
    .intersection(
      ParameterValueMapSchema,
      z.any().meta({ description: 'The parameter names and values defined in the extension.' }),
    )
    .exactOptional(),
})

export type UpdateExtensionAssociationRequest = z.infer<
  typeof UpdateExtensionAssociationRequestSchema
>

export const UpdateExtensionRequestSchema = z.object({
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'Information about the extension.' }),
    )
    .exactOptional(),
  Actions: z
    .intersection(
      ActionsMapSchema,
      z.any().meta({ description: 'The actions defined in the extension.' }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      ParameterMapSchema,
      z
        .any()
        .meta({ description: 'One or more parameters for the actions called by the extension.' }),
    )
    .exactOptional(),
  VersionNumber: z
    .intersection(IntegerSchema, z.any().meta({ description: 'The extension version number.' }))
    .exactOptional(),
})

export type UpdateExtensionRequest = z.infer<typeof UpdateExtensionRequestSchema>

export const ValidateConfigurationRequestSchema = z.object({})

export type ValidateConfigurationRequest = z.infer<typeof ValidateConfigurationRequestSchema>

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

export const getApplicationsHandler = defineHandler({
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    next_token: z.string().min(1).max(2048).exactOptional(),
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
  response: ApplicationsSchema,
})

export const postApplicationsHandler = defineHandler({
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
    Name: z.string().min(1).max(64).meta({ description: 'A name for the application.' }),
    Description: z
      .string()
      .min(0)
      .max(1024)
      .meta({ description: 'A description of the application.' })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Metadata to assign to the application. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
      })
      .exactOptional(),
  }),
  response: ApplicationSchema,
})

export const getApplicationsApplicationIdConfigurationprofilesHandler = defineHandler({
  param: z.object({ ApplicationId: z.string().regex(/[a-z0-9]{4,7}/) }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    next_token: z.string().min(1).max(2048).exactOptional(),
    type: z
      .string()
      .regex(/^[a-zA-Z\.]+/)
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
  response: ConfigurationProfilesSchema,
})

export const postApplicationsApplicationIdConfigurationprofilesHandler = defineHandler({
  param: z.object({ ApplicationId: z.string().regex(/[a-z0-9]{4,7}/) }),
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
    Name: z.string().min(1).max(128).meta({ description: 'A name for the configuration profile.' }),
    Description: z
      .string()
      .min(0)
      .max(1024)
      .meta({ description: 'A description of the configuration profile.' })
      .exactOptional(),
    LocationUri: z
      .string()
      .min(1)
      .max(2048)
      .meta({
        description:
          '<p>A URI to locate the configuration. You can specify the following:</p> <ul> <li> <p>For the AppConfig hosted configuration store and for feature flags, specify <code>hosted</code>.</p> </li> <li> <p>For an Amazon Web Services Systems Manager Parameter Store parameter, specify either the parameter name in the format <code>ssm-parameter://&lt;parameter name&gt;</code> or the ARN.</p> </li> <li> <p>For an Secrets Manager secret, specify the URI in the following format: <code>secrets-manager</code>://&lt;secret name&gt;.</p> </li> <li> <p>For an Amazon S3 object, specify the URI in the following format: <code>s3://&lt;bucket&gt;/&lt;objectKey&gt; </code>. Here is an example: <code>s3://my-bucket/my-app/us-east-1/my-config.json</code> </p> </li> <li> <p>For an SSM document, specify either the document name in the format <code>ssm-document://&lt;document name&gt;</code> or the Amazon Resource Name (ARN).</p> </li> </ul>',
      }),
    RetrievalRoleArn: z
      .string()
      .regex(/^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/)
      .min(20)
      .max(2048)
      .meta({
        description:
          '<p>The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.</p> <important> <p>A retrieval role ARN is not required for configurations stored in the AppConfig hosted configuration store. It is required for all other sources that store your configuration. </p> </important>',
      })
      .exactOptional(),
    Validators: z
      .array(ValidatorSchema)
      .min(0)
      .max(2)
      .meta({ description: 'A list of methods for validating the configuration.' })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Metadata to assign to the configuration profile. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
      })
      .exactOptional(),
    Type: z
      .string()
      .regex(/^[a-zA-Z\.]+/)
      .meta({
        description:
          '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
      })
      .exactOptional(),
  }),
  response: ConfigurationProfileSchema,
})

export const getApplicationsApplicationIdEnvironmentsHandler = defineHandler({
  param: z.object({ ApplicationId: z.string().regex(/[a-z0-9]{4,7}/) }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    next_token: z.string().min(1).max(2048).exactOptional(),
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
  response: EnvironmentsSchema,
})

export const postApplicationsApplicationIdEnvironmentsHandler = defineHandler({
  param: z.object({ ApplicationId: z.string().regex(/[a-z0-9]{4,7}/) }),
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
    Name: z.string().min(1).max(64).meta({ description: 'A name for the environment.' }),
    Description: z
      .string()
      .min(0)
      .max(1024)
      .meta({ description: 'A description of the environment.' })
      .exactOptional(),
    Monitors: z
      .array(MonitorSchema)
      .min(0)
      .max(5)
      .meta({ description: 'Amazon CloudWatch alarms to monitor during the deployment process.' })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Metadata to assign to the environment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
      })
      .exactOptional(),
  }),
  response: EnvironmentSchema,
})

export const postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsContentTypeHandler =
  defineHandler({
    param: z.object({
      ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
      ConfigurationProfileId: z.string().regex(/[a-z0-9]{4,7}/),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      description: z.string().min(0).max(1024).exactOptional(),
      'content-type': z.string().min(1).max(255),
      'latest-version-number': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      versionlabel: z
        .string()
        .regex(/.*[^0-9].*/)
        .min(1)
        .max(64)
        .exactOptional(),
    }),
    json: z.object({
      Content: z
        .string()
        .meta({ description: 'The content of the configuration or the configuration data.' }),
    }),
    response: HostedConfigurationVersionSchema,
  })

export const getApplicationsApplicationIdHandler = defineHandler({
  param: z.object({ ApplicationId: z.string().regex(/[a-z0-9]{4,7}/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ApplicationSchema,
})

export const deleteApplicationsApplicationIdHandler = defineHandler({
  param: z.object({ ApplicationId: z.string().regex(/[a-z0-9]{4,7}/) }),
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

export const patchApplicationsApplicationIdHandler = defineHandler({
  param: z.object({ ApplicationId: z.string().regex(/[a-z0-9]{4,7}/) }),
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
    Name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The name of the application.' })
      .exactOptional(),
    Description: z
      .string()
      .min(0)
      .max(1024)
      .meta({ description: 'A description of the application.' })
      .exactOptional(),
  }),
  response: ApplicationSchema,
})

export const getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHandler =
  defineHandler({
    param: z.object({
      ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
      ConfigurationProfileId: z.string().regex(/[a-z0-9]{4,7}/),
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
    response: ConfigurationProfileSchema,
  })

export const deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHandler =
  defineHandler({
    param: z.object({
      ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
      ConfigurationProfileId: z.string().regex(/[a-z0-9]{4,7}/),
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

export const patchApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHandler =
  defineHandler({
    param: z.object({
      ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
      ConfigurationProfileId: z.string().regex(/[a-z0-9]{4,7}/),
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
    json: z.object({
      Name: z
        .string()
        .min(1)
        .max(64)
        .meta({ description: 'The name of the configuration profile.' })
        .exactOptional(),
      Description: z
        .string()
        .min(0)
        .max(1024)
        .meta({ description: 'A description of the configuration profile.' })
        .exactOptional(),
      RetrievalRoleArn: z
        .string()
        .regex(
          /^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/,
        )
        .min(20)
        .max(2048)
        .meta({
          description:
            'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
        })
        .exactOptional(),
      Validators: z
        .array(ValidatorSchema)
        .min(0)
        .max(2)
        .meta({ description: 'A list of methods for validating the configuration.' })
        .exactOptional(),
    }),
    response: ConfigurationProfileSchema,
  })

export const getApplicationsApplicationIdEnvironmentsEnvironmentIdHandler = defineHandler({
  param: z.object({
    ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
    EnvironmentId: z.string().regex(/[a-z0-9]{4,7}/),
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
  response: EnvironmentSchema,
})

export const deleteApplicationsApplicationIdEnvironmentsEnvironmentIdHandler = defineHandler({
  param: z.object({
    ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
    EnvironmentId: z.string().regex(/[a-z0-9]{4,7}/),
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

export const patchApplicationsApplicationIdEnvironmentsEnvironmentIdHandler = defineHandler({
  param: z.object({
    ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
    EnvironmentId: z.string().regex(/[a-z0-9]{4,7}/),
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
  json: z.object({
    Name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The name of the environment.' })
      .exactOptional(),
    Description: z
      .string()
      .min(0)
      .max(1024)
      .meta({ description: 'A description of the environment.' })
      .exactOptional(),
    Monitors: z
      .array(MonitorSchema)
      .min(0)
      .max(5)
      .meta({ description: 'Amazon CloudWatch alarms to monitor during the deployment process.' })
      .exactOptional(),
  }),
  response: EnvironmentSchema,
})

export const getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberHandler =
  defineHandler({
    param: z.object({
      ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
      ConfigurationProfileId: z.string().regex(/[a-z0-9]{4,7}/),
      VersionNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    }),
    response: HostedConfigurationVersionSchema,
  })

export const deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberHandler =
  defineHandler({
    param: z.object({
      ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
      ConfigurationProfileId: z.string().regex(/[a-z0-9]{4,7}/),
      VersionNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    }),
  })

export const getApplicationsApplicationEnvironmentsEnvironmentConfigurationsConfigurationClientIdHandler =
  defineHandler({
    param: z.object({
      Application: z.string().min(1).max(64),
      Environment: z.string().min(1).max(64),
      Configuration: z.string().min(1).max(64),
    }),
    query: z.object({
      client_id: z.string().min(1).max(64),
      client_configuration_version: z.string().min(1).max(1024).exactOptional(),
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
    response: ConfigurationSchema,
  })

export const getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberHandler =
  defineHandler({
    param: z.object({
      ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
      EnvironmentId: z.string().regex(/[a-z0-9]{4,7}/),
      DeploymentNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    }),
    response: DeploymentSchema,
  })

export const deleteApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberHandler =
  defineHandler({
    param: z.object({
      ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
      EnvironmentId: z.string().regex(/[a-z0-9]{4,7}/),
      DeploymentNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    }),
    response: DeploymentSchema,
  })

export const getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsHandler =
  defineHandler({
    param: z.object({
      ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
      EnvironmentId: z.string().regex(/[a-z0-9]{4,7}/),
    }),
    query: z.object({
      max_results: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      next_token: z.string().min(1).max(2048).exactOptional(),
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
    response: DeploymentsSchema,
  })

export const postApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsHandler =
  defineHandler({
    param: z.object({
      ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
      EnvironmentId: z.string().regex(/[a-z0-9]{4,7}/),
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
    json: z.object({
      DeploymentStrategyId: z
        .string()
        .regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/)
        .meta({ description: 'The deployment strategy ID.' }),
      ConfigurationProfileId: z
        .string()
        .regex(/[a-z0-9]{4,7}/)
        .meta({ description: 'The configuration profile ID.' }),
      ConfigurationVersion: z
        .string()
        .min(1)
        .max(1024)
        .meta({
          description:
            'The configuration version to deploy. If deploying an AppConfig hosted configuration version, you can specify either the version number or version label.',
        }),
      Description: z
        .string()
        .min(0)
        .max(1024)
        .meta({ description: 'A description of the deployment.' })
        .exactOptional(),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'Metadata to assign to the deployment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        })
        .exactOptional(),
      KmsKeyIdentifier: z
        .string()
        .min(1)
        .max(2048)
        .meta({
          description:
            'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
        })
        .exactOptional(),
    }),
    response: DeploymentSchema,
  })

export const getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsHandler =
  defineHandler({
    param: z.object({
      ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
      ConfigurationProfileId: z.string().regex(/[a-z0-9]{4,7}/),
    }),
    query: z.object({
      max_results: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      next_token: z.string().min(1).max(2048).exactOptional(),
      version_label: z.string().min(1).max(64).exactOptional(),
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
    response: HostedConfigurationVersionsSchema,
  })

export const postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdValidatorsConfigurationVersionHandler =
  defineHandler({
    param: z.object({
      ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
      ConfigurationProfileId: z.string().regex(/[a-z0-9]{4,7}/),
    }),
    query: z.object({ configuration_version: z.string().min(1).max(1024) }),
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

export const getDeploymentstrategiesHandler = defineHandler({
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    next_token: z.string().min(1).max(2048).exactOptional(),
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
  response: DeploymentStrategiesSchema,
})

export const postDeploymentstrategiesHandler = defineHandler({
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
    Name: z.string().min(1).max(64).meta({ description: 'A name for the deployment strategy.' }),
    Description: z
      .string()
      .min(0)
      .max(1024)
      .meta({ description: 'A description of the deployment strategy.' })
      .exactOptional(),
    DeploymentDurationInMinutes: z
      .int()
      .min(0)
      .max(1440)
      .meta({ description: 'Total amount of time for a deployment to last.' }),
    FinalBakeTimeInMinutes: z
      .int()
      .min(0)
      .max(1440)
      .meta({
        description:
          'Specifies the amount of time AppConfig monitors for Amazon CloudWatch alarms after the configuration has been deployed to 100% of its targets, before considering the deployment to be complete. If an alarm is triggered during this time, AppConfig rolls back the deployment. You must configure permissions for AppConfig to roll back based on CloudWatch alarms. For more information, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/getting-started-with-appconfig-cloudwatch-alarms-permissions.html">Configuring permissions for rollback based on Amazon CloudWatch alarms</a> in the <i>AppConfig User Guide</i>.',
      })
      .exactOptional(),
    GrowthFactor: z
      .float32()
      .min(1)
      .max(100)
      .meta({
        description:
          'The percentage of targets to receive a deployed configuration during each interval.',
      }),
    GrowthType: z
      .enum(['LINEAR', 'EXPONENTIAL'])
      .meta({
        description:
          '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by dividing the total number of targets by the value specified for <code>Step percentage</code>. For example, a linear deployment that uses a <code>Step percentage</code> of 10 deploys the configuration to 10 percent of the hosts. After those deployments are complete, the system deploys the configuration to the next 10 percent. This continues until 100% of the targets have successfully received the configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
      })
      .exactOptional(),
    ReplicateTo: z
      .enum(['NONE', 'SSM_DOCUMENT'])
      .meta({ description: 'Save the deployment strategy to a Systems Manager (SSM) document.' })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Metadata to assign to the deployment strategy. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
      })
      .exactOptional(),
  }),
  response: DeploymentStrategySchema,
})

export const getDeploymentstrategiesDeploymentStrategyIdHandler = defineHandler({
  param: z.object({
    DeploymentStrategyId: z.string().regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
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
  response: DeploymentStrategySchema,
})

export const patchDeploymentstrategiesDeploymentStrategyIdHandler = defineHandler({
  param: z.object({
    DeploymentStrategyId: z.string().regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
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
  json: z.object({
    Description: z
      .string()
      .min(0)
      .max(1024)
      .meta({ description: 'A description of the deployment strategy.' })
      .exactOptional(),
    DeploymentDurationInMinutes: z
      .int()
      .min(0)
      .max(1440)
      .meta({ description: 'Total amount of time for a deployment to last.' })
      .exactOptional(),
    FinalBakeTimeInMinutes: z
      .int()
      .min(0)
      .max(1440)
      .meta({
        description:
          'The amount of time that AppConfig monitors for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
      })
      .exactOptional(),
    GrowthFactor: z
      .float32()
      .min(1)
      .max(100)
      .meta({
        description:
          'The percentage of targets to receive a deployed configuration during each interval.',
      })
      .exactOptional(),
    GrowthType: z
      .enum(['LINEAR', 'EXPONENTIAL'])
      .meta({
        description:
          '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by increments of the growth factor evenly distributed over the deployment time. For example, a linear deployment that uses a growth factor of 20 initially makes the configuration available to 20 percent of the targets. After 1/5th of the deployment time has passed, the system updates the percentage to 40 percent. This continues until 100% of the targets are set to receive the deployed configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
      })
      .exactOptional(),
  }),
  response: DeploymentStrategySchema,
})

export const getExtensionsHandler = defineHandler({
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    next_token: z.string().min(1).max(2048).exactOptional(),
    name: z.string().min(1).max(64).exactOptional(),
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
  response: ExtensionsSchema,
})

export const postExtensionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'latest-version-number': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.',
      }),
    Description: z
      .string()
      .min(0)
      .max(1024)
      .meta({ description: 'Information about the extension.' })
      .exactOptional(),
    Actions: z
      .record(z.string(), ActionListSchema)
      .meta({ description: 'The actions defined in the extension.' }),
    Parameters: z
      .record(z.string(), ParameterSchema)
      .meta({
        description:
          'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
      })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Adds one or more tags for the specified extension. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
      })
      .exactOptional(),
  }),
  response: ExtensionSchema,
})

export const getExtensionsExtensionIdentifierHandler = defineHandler({
  param: z.object({ ExtensionIdentifier: z.string().min(1).max(2048) }),
  query: z.object({
    version_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: ExtensionSchema,
})

export const deleteExtensionsExtensionIdentifierHandler = defineHandler({
  param: z.object({ ExtensionIdentifier: z.string().min(1).max(2048) }),
  query: z.object({
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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

export const patchExtensionsExtensionIdentifierHandler = defineHandler({
  param: z.object({ ExtensionIdentifier: z.string().min(1).max(2048) }),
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
    Description: z
      .string()
      .min(0)
      .max(1024)
      .meta({ description: 'Information about the extension.' })
      .exactOptional(),
    Actions: z
      .record(z.string(), ActionListSchema)
      .meta({ description: 'The actions defined in the extension.' })
      .exactOptional(),
    Parameters: z
      .record(z.string(), ParameterSchema)
      .meta({ description: 'One or more parameters for the actions called by the extension.' })
      .exactOptional(),
    VersionNumber: z.int().meta({ description: 'The extension version number.' }).exactOptional(),
  }),
  response: ExtensionSchema,
})

export const getExtensionassociationsHandler = defineHandler({
  query: z.object({
    resource_identifier: z
      .string()
      .regex(
        /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
      )
      .min(20)
      .max(2048)
      .exactOptional(),
    extension_identifier: z.string().min(1).max(2048).exactOptional(),
    extension_version_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    next_token: z.string().min(1).max(2048).exactOptional(),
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
  response: ExtensionAssociationsSchema,
})

export const postExtensionassociationsHandler = defineHandler({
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
    ExtensionIdentifier: z
      .string()
      .min(1)
      .max(2048)
      .meta({
        description: 'The name, the ID, or the Amazon Resource Name (ARN) of the extension.',
      }),
    ExtensionVersionNumber: z
      .int()
      .meta({
        description:
          'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
      })
      .exactOptional(),
    ResourceIdentifier: z
      .string()
      .min(1)
      .max(2048)
      .meta({ description: 'The ARN of an application, configuration profile, or environment.' }),
    Parameters: z
      .record(z.string(), StringWithLengthBetween1And2048Schema)
      .meta({
        description:
          'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
      })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
      })
      .exactOptional(),
  }),
  response: ExtensionAssociationSchema,
})

export const getExtensionassociationsExtensionAssociationIdHandler = defineHandler({
  param: z.object({ ExtensionAssociationId: z.string().regex(/[a-z0-9]{4,7}/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ExtensionAssociationSchema,
})

export const deleteExtensionassociationsExtensionAssociationIdHandler = defineHandler({
  param: z.object({ ExtensionAssociationId: z.string().regex(/[a-z0-9]{4,7}/) }),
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

export const patchExtensionassociationsExtensionAssociationIdHandler = defineHandler({
  param: z.object({ ExtensionAssociationId: z.string().regex(/[a-z0-9]{4,7}/) }),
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
    Parameters: z
      .record(z.string(), StringWithLengthBetween1And2048Schema)
      .meta({ description: 'The parameter names and values defined in the extension.' })
      .exactOptional(),
  }),
  response: ExtensionAssociationSchema,
})

export const deleteDeployementstrategiesDeploymentStrategyIdHandler = defineHandler({
  param: z.object({
    DeploymentStrategyId: z.string().regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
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

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    ResourceArn: z
      .string()
      .regex(
        /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
      )
      .min(20)
      .max(2048),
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
  response: ResourceTagsSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    ResourceArn: z
      .string()
      .regex(
        /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
      )
      .min(20)
      .max(2048),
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
  json: z.object({
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The key-value string map. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      }),
  }),
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    ResourceArn: z
      .string()
      .regex(
        /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
      )
      .min(20)
      .max(2048),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(0).max(50),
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
  }),
})
