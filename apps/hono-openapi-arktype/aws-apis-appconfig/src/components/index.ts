import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const IdSchema = type('string')
  .and(/[a-z0-9]{4,7}/)
  .configure({ ref: 'Id' })

export type Id = typeof IdSchema.infer

export const NameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'Name' })

export type Name = typeof NameSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'Description' })

export type Description = typeof DescriptionSchema.infer

export const ApplicationSchema = type({
  'Id?': type(IdSchema).and(type('unknown').describe('The application ID.')),
  'Name?': type(NameSchema).and(type('unknown').describe('The application name.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the application.'),
  ),
}).configure({ ref: 'Application' })

export type Application = typeof ApplicationSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const BadRequestExceptionSchema = type('unknown').configure({ ref: 'BadRequestException' })

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown').configure({
  ref: 'InternalServerException',
})

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const LongNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'LongName' })

export type LongName = typeof LongNameSchema.infer

export const UriSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'Uri' })

export type Uri = typeof UriSchema.infer

export const RoleArnSchema = type('string')
  .and(/^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'RoleArn' })

export type RoleArn = typeof RoleArnSchema.infer

export const ValidatorTypeSchema = type("'JSON_SCHEMA' | 'LAMBDA'").configure({
  ref: 'ValidatorType',
})

export type ValidatorType = typeof ValidatorTypeSchema.infer

export const StringWithLengthBetween0And32768Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))
  .configure({ ref: 'StringWithLengthBetween0And32768' })

export type StringWithLengthBetween0And32768 = typeof StringWithLengthBetween0And32768Schema.infer

export const ValidatorSchema = type({
  Type: type(ValidatorTypeSchema).and(
    type('unknown').describe(
      'AppConfig supports validators of type <code>JSON_SCHEMA</code> and <code>LAMBDA</code> ',
    ),
  ),
  Content: type(StringWithLengthBetween0And32768Schema).and(
    type('unknown').describe(
      'Either the JSON Schema content or the Amazon Resource Name (ARN) of an Lambda function.',
    ),
  ),
})
  .describe(
    'A validator provides a syntactic or semantic check to ensure the configuration that you want to deploy functions as intended. To validate your application configuration data, you provide a schema or an Amazon Web Services Lambda function that runs against the configuration. The configuration deployment or update can only proceed when the configuration data is valid.',
  )
  .configure({ ref: 'Validator' })

export type Validator = typeof ValidatorSchema.infer

export const ValidatorListSchema = type(type(ValidatorSchema).array())
  .and(type('0 <= unknown[] <= 2'))
  .configure({ ref: 'ValidatorList' })

export type ValidatorList = typeof ValidatorListSchema.infer

export const ConfigurationProfileTypeSchema = type('string')
  .and(/^[a-zA-Z\.]+/)
  .configure({ ref: 'ConfigurationProfileType' })

export type ConfigurationProfileType = typeof ConfigurationProfileTypeSchema.infer

export const ConfigurationProfileSchema = type({
  'ApplicationId?': type(IdSchema).and(type('unknown').describe('The application ID.')),
  'Id?': type(IdSchema).and(type('unknown').describe('The configuration profile ID.')),
  'Name?': type(LongNameSchema).and(
    type('unknown').describe('The name of the configuration profile.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The configuration profile description.'),
  ),
  'LocationUri?': type(UriSchema).and(
    type('unknown').describe('The URI location of the configuration.'),
  ),
  'RetrievalRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
    ),
  ),
  'Validators?': type(ValidatorListSchema).and(
    type('unknown').describe('A list of methods for validating the configuration.'),
  ),
  'Type?': type(ConfigurationProfileTypeSchema).and(
    type('unknown').describe(
      '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
    ),
  ),
}).configure({ ref: 'ConfigurationProfile' })

export type ConfigurationProfile = typeof ConfigurationProfileSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const MinutesBetween0And24HoursSchema = type(
  'number.integer >= 0 & number.integer <= 1440',
).configure({ ref: 'MinutesBetween0And24Hours' })

export type MinutesBetween0And24Hours = typeof MinutesBetween0And24HoursSchema.infer

export const GrowthTypeSchema = type("'LINEAR' | 'EXPONENTIAL'").configure({ ref: 'GrowthType' })

export type GrowthType = typeof GrowthTypeSchema.infer

export const PercentageSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(1)
  .atMost(100)
  .configure({ ref: 'Percentage' })

export type Percentage = typeof PercentageSchema.infer

export const ReplicateToSchema = type("'NONE' | 'SSM_DOCUMENT'").configure({ ref: 'ReplicateTo' })

export type ReplicateTo = typeof ReplicateToSchema.infer

export const DeploymentStrategySchema = type({
  'Id?': type(IdSchema).and(type('unknown').describe('The deployment strategy ID.')),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the deployment strategy.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the deployment strategy.'),
  ),
  'DeploymentDurationInMinutes?': type(MinutesBetween0And24HoursSchema).and(
    type('unknown').describe('Total amount of time the deployment lasted.'),
  ),
  'GrowthType?': type(GrowthTypeSchema).and(
    type('unknown').describe('The algorithm used to define how percentage grew over time.'),
  ),
  'GrowthFactor?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of targets that received a deployed configuration during each interval.',
    ),
  ),
  'FinalBakeTimeInMinutes?': type(MinutesBetween0And24HoursSchema).and(
    type('unknown').describe(
      'The amount of time that AppConfig monitored for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
    ),
  ),
  'ReplicateTo?': type(ReplicateToSchema).and(
    type('unknown').describe('Save the deployment strategy to a Systems Manager (SSM) document.'),
  ),
}).configure({ ref: 'DeploymentStrategy' })

export type DeploymentStrategy = typeof DeploymentStrategySchema.infer

export const EnvironmentStateSchema = type(
  "'READY_FOR_DEPLOYMENT' | 'DEPLOYING' | 'ROLLING_BACK' | 'ROLLED_BACK'",
).configure({ ref: 'EnvironmentState' })

export type EnvironmentState = typeof EnvironmentStateSchema.infer

export const StringWithLengthBetween1And2048Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'StringWithLengthBetween1And2048' })

export type StringWithLengthBetween1And2048 = typeof StringWithLengthBetween1And2048Schema.infer

export const MonitorSchema = type({
  AlarmArn: type(StringWithLengthBetween1And2048Schema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the Amazon CloudWatch alarm.'),
  ),
  'AlarmRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'ARN of an Identity and Access Management (IAM) role for AppConfig to monitor <code>AlarmArn</code>.',
    ),
  ),
})
  .describe('Amazon CloudWatch alarms to monitor during the deployment process.')
  .configure({ ref: 'Monitor' })

export type Monitor = typeof MonitorSchema.infer

export const MonitorListSchema = type(type(MonitorSchema).array())
  .and(type('0 <= unknown[] <= 5'))
  .configure({ ref: 'MonitorList' })

export type MonitorList = typeof MonitorListSchema.infer

export const EnvironmentSchema = type({
  'ApplicationId?': type(IdSchema).and(type('unknown').describe('The application ID.')),
  'Id?': type(IdSchema).and(type('unknown').describe('The environment ID.')),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the environment.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the environment.'),
  ),
  'State?': type(EnvironmentStateSchema).and(
    type('unknown').describe(
      'The state of the environment. An environment can be in one of the following states: <code>READY_FOR_DEPLOYMENT</code>, <code>DEPLOYING</code>, <code>ROLLING_BACK</code>, or <code>ROLLED_BACK</code> ',
    ),
  ),
  'Monitors?': type(MonitorListSchema).and(
    type('unknown').describe('Amazon CloudWatch alarms monitored during the deployment.'),
  ),
}).configure({ ref: 'Environment' })

export type Environment = typeof EnvironmentSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const ArnSchema = type('string')
  .and(
    /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'Arn' })

export type Arn = typeof ArnSchema.infer

export const ActionSchema = type({
  'Name?': type(NameSchema).and(type('unknown').describe('The action name.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Information about the action.'),
  ),
  'Uri?': type(UriSchema).and(
    type('unknown').describe(
      'The extension URI associated to the action point in the extension definition. The URI can be an Amazon Resource Name (ARN) for one of the following: an Lambda function, an Amazon Simple Queue Service queue, an Amazon Simple Notification Service topic, or the Amazon EventBridge default event bus.',
    ),
  ),
  'RoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) for an Identity and Access Management assume role.',
    ),
  ),
})
  .describe(
    '<p>An action defines the tasks that the extension performs during the AppConfig workflow. Each action includes an action point such as <code>ON_CREATE_HOSTED_CONFIGURATION</code>, <code>PRE_DEPLOYMENT</code>, or <code>ON_DEPLOYMENT</code>. Each action also includes a name, a URI to an Lambda function, and an Amazon Resource Name (ARN) for an Identity and Access Management assume role. You specify the name, URI, and ARN for each <i>action point</i> defined in the extension. You can specify the following actions for an extension:</p> <ul> <li> <p> <code>PRE_CREATE_HOSTED_CONFIGURATION_VERSION</code> </p> </li> <li> <p> <code>PRE_START_DEPLOYMENT</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_START</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_STEP</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_BAKING</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_COMPLETE</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_ROLLED_BACK</code> </p> </li> </ul>',
  )
  .configure({ ref: 'Action' })

export type Action = typeof ActionSchema.infer

export const ActionListSchema = type(type(ActionSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'ActionList' })

export type ActionList = typeof ActionListSchema.infer

export const ActionsMapSchema = type({ '[string]': ActionListSchema }).configure({
  ref: 'ActionsMap',
})

export type ActionsMap = typeof ActionsMapSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

export const ParameterSchema = type({
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Information about the parameter.'),
  ),
  'Required?': type(BooleanSchema).and(
    type('unknown').describe('A parameter value must be specified in the extension association.'),
  ),
})
  .describe(
    'A value such as an Amazon Resource Name (ARN) or an Amazon Simple Notification Service topic entered in an extension when invoked. Parameter values are specified in an extension association. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
  )
  .configure({ ref: 'Parameter' })

export type Parameter = typeof ParameterSchema.infer

export const ParameterMapSchema = type({ '[string]': ParameterSchema }).configure({
  ref: 'ParameterMap',
})

export type ParameterMap = typeof ParameterMapSchema.infer

export const ExtensionSchema = type({
  'Id?': type(IdSchema).and(type('unknown').describe('The system-generated ID of the extension.')),
  'Name?': type(NameSchema).and(type('unknown').describe('The extension name.')),
  'VersionNumber?': type(IntegerSchema).and(
    type('unknown').describe('The extension version number.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The system-generated Amazon Resource Name (ARN) for the extension.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Information about the extension.'),
  ),
  'Actions?': type(ActionsMapSchema).and(
    type('unknown').describe('The actions defined in the extension.'),
  ),
  'Parameters?': type(ParameterMapSchema).and(
    type('unknown').describe(
      'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
    ),
  ),
}).configure({ ref: 'Extension' })

export type Extension = typeof ExtensionSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown').configure({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const IdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'Identifier' })

export type Identifier = typeof IdentifierSchema.infer

export const ParameterValueMapSchema = type({
  '[string]': StringWithLengthBetween1And2048Schema,
}).configure({ ref: 'ParameterValueMap' })

export type ParameterValueMap = typeof ParameterValueMapSchema.infer

export const ExtensionAssociationSchema = type({
  'Id?': type(IdentifierSchema).and(
    type('unknown').describe('The system-generated ID for the association.'),
  ),
  'ExtensionArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the extension defined in the association.'),
  ),
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARNs of applications, configuration profiles, or environments defined in the association.',
    ),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The system-generated Amazon Resource Name (ARN) for the extension.'),
  ),
  'Parameters?': type(ParameterValueMapSchema).and(
    type('unknown').describe('The parameter names and values defined in the association.'),
  ),
  'ExtensionVersionNumber?': type(IntegerSchema).and(
    type('unknown').describe('The version number for the extension defined in the association.'),
  ),
}).configure({ ref: 'ExtensionAssociation' })

export type ExtensionAssociation = typeof ExtensionAssociationSchema.infer

export const BlobSchema = type('string').configure({ ref: 'Blob' })

export type Blob = typeof BlobSchema.infer

export const HostedConfigurationVersionSchema = type({
  'Content?': type(BlobSchema).and(
    type('unknown').describe('The content of the configuration or the configuration data.'),
  ),
}).configure({ ref: 'HostedConfigurationVersion' })

export type HostedConfigurationVersion = typeof HostedConfigurationVersionSchema.infer

export const PayloadTooLargeExceptionSchema = type('unknown').configure({
  ref: 'PayloadTooLargeException',
})

export type PayloadTooLargeException = typeof PayloadTooLargeExceptionSchema.infer

export const ConfigurationSchema = type({
  'Content?': type(BlobSchema).and(
    type('unknown').describe(
      '<p>The content of the configuration or the configuration data.</p> <important> <p>The <code>Content</code> attribute only contains data if the system finds new or updated configuration data. If there is no new or updated data and <code>ClientConfigurationVersion</code> matches the version of the current configuration, AppConfig returns a <code>204 No Content</code> HTTP response code and the <code>Content</code> value will be empty.</p> </important>',
    ),
  ),
}).configure({ ref: 'Configuration' })

export type Configuration = typeof ConfigurationSchema.infer

export const VersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'Version' })

export type Version = typeof VersionSchema.infer

export const DeploymentStateSchema = type(
  "'BAKING' | 'VALIDATING' | 'DEPLOYING' | 'COMPLETE' | 'ROLLING_BACK' | 'ROLLED_BACK'",
).configure({ ref: 'DeploymentState' })

export type DeploymentState = typeof DeploymentStateSchema.infer

export const DeploymentEventTypeSchema = type(
  "'PERCENTAGE_UPDATED' | 'ROLLBACK_STARTED' | 'ROLLBACK_COMPLETED' | 'BAKE_TIME_STARTED' | 'DEPLOYMENT_STARTED' | 'DEPLOYMENT_COMPLETED'",
).configure({ ref: 'DeploymentEventType' })

export type DeploymentEventType = typeof DeploymentEventTypeSchema.infer

export const TriggeredBySchema = type(
  "'USER' | 'APPCONFIG' | 'CLOUDWATCH_ALARM' | 'INTERNAL_ERROR'",
).configure({ ref: 'TriggeredBy' })

export type TriggeredBy = typeof TriggeredBySchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const ActionInvocationSchema = type({
  'ExtensionIdentifier?': type(IdentifierSchema).and(
    type('unknown').describe(
      'The name, the ID, or the Amazon Resource Name (ARN) of the extension.',
    ),
  ),
  'ActionName?': type(NameSchema).and(type('unknown').describe('The name of the action.')),
  'Uri?': type(UriSchema).and(
    type('unknown').describe(
      'The extension URI associated to the action point in the extension definition. The URI can be an Amazon Resource Name (ARN) for one of the following: an Lambda function, an Amazon Simple Queue Service queue, an Amazon Simple Notification Service topic, or the Amazon EventBridge default event bus.',
    ),
  ),
  'RoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) for an Identity and Access Management assume role.',
    ),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe('The error message when an extension invocation fails.'),
  ),
  'ErrorCode?': type(StringSchema).and(
    type('unknown').describe('The error code when an extension invocation fails.'),
  ),
  'InvocationId?': type(IdSchema).and(
    type('unknown').describe('A system-generated ID for this invocation.'),
  ),
})
  .describe('An extension that was invoked as part of a deployment event.')
  .configure({ ref: 'ActionInvocation' })

export type ActionInvocation = typeof ActionInvocationSchema.infer

export const ActionInvocationsSchema = type(ActionInvocationSchema)
  .array()
  .configure({ ref: 'ActionInvocations' })

export type ActionInvocations = typeof ActionInvocationsSchema.infer

export const Iso8601DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Iso8601DateTime' })

export type Iso8601DateTime = typeof Iso8601DateTimeSchema.infer

export const DeploymentEventSchema = type({
  'EventType?': type(DeploymentEventTypeSchema).and(
    type('unknown').describe(
      'The type of deployment event. Deployment event types include the start, stop, or completion of a deployment; a percentage update; the start or stop of a bake period; and the start or completion of a rollback.',
    ),
  ),
  'TriggeredBy?': type(TriggeredBySchema).and(
    type('unknown').describe(
      'The entity that triggered the deployment event. Events can be triggered by a user, AppConfig, an Amazon CloudWatch alarm, or an internal error.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A description of the deployment event. Descriptions include, but are not limited to, the user account or the Amazon CloudWatch alarm ARN that initiated a rollback, the percentage of hosts that received the deployment, or in the case of an internal error, a recommendation to attempt a new deployment.',
    ),
  ),
  'ActionInvocations?': type(ActionInvocationsSchema).and(
    type('unknown').describe('The list of extensions that were invoked as part of the deployment.'),
  ),
  'OccurredAt?': type(Iso8601DateTimeSchema).and(
    type('unknown').describe('The date and time the event occurred.'),
  ),
})
  .describe('An object that describes a deployment event.')
  .configure({ ref: 'DeploymentEvent' })

export type DeploymentEvent = typeof DeploymentEventSchema.infer

export const DeploymentEventsSchema = type(DeploymentEventSchema)
  .array()
  .configure({ ref: 'DeploymentEvents' })

export type DeploymentEvents = typeof DeploymentEventsSchema.infer

export const AppliedExtensionSchema = type({
  'ExtensionId?': type(IdSchema).and(
    type('unknown').describe('The system-generated ID of the extension.'),
  ),
  'ExtensionAssociationId?': type(IdSchema).and(
    type('unknown').describe('The system-generated ID for the association.'),
  ),
  'VersionNumber?': type(IntegerSchema).and(
    type('unknown').describe('The extension version number.'),
  ),
  'Parameters?': type(ParameterValueMapSchema).and(
    type('unknown').describe('One or more parameters for the actions called by the extension.'),
  ),
})
  .describe('An extension that was invoked during a deployment.')
  .configure({ ref: 'AppliedExtension' })

export type AppliedExtension = typeof AppliedExtensionSchema.infer

export const AppliedExtensionsSchema = type(AppliedExtensionSchema)
  .array()
  .configure({ ref: 'AppliedExtensions' })

export type AppliedExtensions = typeof AppliedExtensionsSchema.infer

export const DeploymentSchema = type({
  'ApplicationId?': type(IdSchema).and(
    type('unknown').describe('The ID of the application that was deployed.'),
  ),
  'EnvironmentId?': type(IdSchema).and(
    type('unknown').describe('The ID of the environment that was deployed.'),
  ),
  'DeploymentStrategyId?': type(IdSchema).and(
    type('unknown').describe('The ID of the deployment strategy that was deployed.'),
  ),
  'ConfigurationProfileId?': type(IdSchema).and(
    type('unknown').describe('The ID of the configuration profile that was deployed.'),
  ),
  'DeploymentNumber?': type(IntegerSchema).and(
    type('unknown').describe('The sequence number of the deployment.'),
  ),
  'ConfigurationName?': type(NameSchema).and(
    type('unknown').describe('The name of the configuration.'),
  ),
  'ConfigurationLocationUri?': type(UriSchema).and(
    type('unknown').describe('Information about the source location of the configuration.'),
  ),
  'ConfigurationVersion?': type(VersionSchema).and(
    type('unknown').describe('The configuration version that was deployed.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the deployment.'),
  ),
  'DeploymentDurationInMinutes?': type(MinutesBetween0And24HoursSchema).and(
    type('unknown').describe('Total amount of time the deployment lasted.'),
  ),
  'GrowthType?': type(GrowthTypeSchema).and(
    type('unknown').describe('The algorithm used to define how percentage grew over time.'),
  ),
  'GrowthFactor?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of targets to receive a deployed configuration during each interval.',
    ),
  ),
  'FinalBakeTimeInMinutes?': type(MinutesBetween0And24HoursSchema).and(
    type('unknown').describe(
      'The amount of time that AppConfig monitored for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
    ),
  ),
  'State?': type(DeploymentStateSchema).and(
    type('unknown').describe('The state of the deployment.'),
  ),
  'EventLog?': type(DeploymentEventsSchema).and(
    type('unknown').describe(
      'A list containing all events related to a deployment. The most recent events are displayed first.',
    ),
  ),
  'PercentageComplete?': type(PercentageSchema).and(
    type('unknown').describe('The percentage of targets for which the deployment is available.'),
  ),
  'StartedAt?': type(Iso8601DateTimeSchema).and(
    type('unknown').describe('The time the deployment started.'),
  ),
  'CompletedAt?': type(Iso8601DateTimeSchema).and(
    type('unknown').describe('The time the deployment completed. '),
  ),
  'AppliedExtensions?': type(AppliedExtensionsSchema).and(
    type('unknown').describe(
      'A list of extensions that were processed as part of the deployment. The extensions that were previously associated to the configuration profile, environment, or the application when <code>StartDeployment</code> was called.',
    ),
  ),
  'KmsKeyArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name of the Key Management Service key used to encrypt configuration data. You can encrypt secrets stored in Secrets Manager, Amazon Simple Storage Service (Amazon S3) objects encrypted with SSE-KMS, or secure string parameters stored in Amazon Web Services Systems Manager Parameter Store. ',
    ),
  ),
  'KmsKeyIdentifier?': type(IdentifierSchema).and(
    type('unknown').describe(
      'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
    ),
  ),
}).configure({ ref: 'Deployment' })

export type Deployment = typeof DeploymentSchema.infer

export const ApplicationListSchema = type(ApplicationSchema)
  .array()
  .configure({ ref: 'ApplicationList' })

export type ApplicationList = typeof ApplicationListSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const ApplicationsSchema = type({
  'Items?': type(ApplicationListSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
}).configure({ ref: 'Applications' })

export type Applications = typeof ApplicationsSchema.infer

export const ValidatorTypeListSchema = type(type(ValidatorTypeSchema).array())
  .and(type('0 <= unknown[] <= 2'))
  .configure({ ref: 'ValidatorTypeList' })

export type ValidatorTypeList = typeof ValidatorTypeListSchema.infer

export const ConfigurationProfileSummarySchema = type({
  'ApplicationId?': type(IdSchema).and(type('unknown').describe('The application ID.')),
  'Id?': type(IdSchema).and(type('unknown').describe('The ID of the configuration profile.')),
  'Name?': type(LongNameSchema).and(
    type('unknown').describe('The name of the configuration profile.'),
  ),
  'LocationUri?': type(UriSchema).and(
    type('unknown').describe('The URI location of the configuration.'),
  ),
  'ValidatorTypes?': type(ValidatorTypeListSchema).and(
    type('unknown').describe('The types of validators in the configuration profile.'),
  ),
  'Type?': type(ConfigurationProfileTypeSchema).and(
    type('unknown').describe(
      '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
    ),
  ),
})
  .describe('A summary of a configuration profile.')
  .configure({ ref: 'ConfigurationProfileSummary' })

export type ConfigurationProfileSummary = typeof ConfigurationProfileSummarySchema.infer

export const ConfigurationProfileSummaryListSchema = type(ConfigurationProfileSummarySchema)
  .array()
  .configure({ ref: 'ConfigurationProfileSummaryList' })

export type ConfigurationProfileSummaryList = typeof ConfigurationProfileSummaryListSchema.infer

export const ConfigurationProfilesSchema = type({
  'Items?': type(ConfigurationProfileSummaryListSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
}).configure({ ref: 'ConfigurationProfiles' })

export type ConfigurationProfiles = typeof ConfigurationProfilesSchema.infer

export const DeploymentStrategyListSchema = type(DeploymentStrategySchema)
  .array()
  .configure({ ref: 'DeploymentStrategyList' })

export type DeploymentStrategyList = typeof DeploymentStrategyListSchema.infer

export const DeploymentStrategiesSchema = type({
  'Items?': type(DeploymentStrategyListSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
}).configure({ ref: 'DeploymentStrategies' })

export type DeploymentStrategies = typeof DeploymentStrategiesSchema.infer

export const DeploymentSummarySchema = type({
  'DeploymentNumber?': type(IntegerSchema).and(
    type('unknown').describe('The sequence number of the deployment.'),
  ),
  'ConfigurationName?': type(NameSchema).and(
    type('unknown').describe('The name of the configuration.'),
  ),
  'ConfigurationVersion?': type(VersionSchema).and(
    type('unknown').describe('The version of the configuration.'),
  ),
  'DeploymentDurationInMinutes?': type(MinutesBetween0And24HoursSchema).and(
    type('unknown').describe('Total amount of time the deployment lasted.'),
  ),
  'GrowthType?': type(GrowthTypeSchema).and(
    type('unknown').describe('The algorithm used to define how percentage grows over time.'),
  ),
  'GrowthFactor?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of targets to receive a deployed configuration during each interval.',
    ),
  ),
  'FinalBakeTimeInMinutes?': type(MinutesBetween0And24HoursSchema).and(
    type('unknown').describe(
      'The amount of time that AppConfig monitors for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
    ),
  ),
  'State?': type(DeploymentStateSchema).and(
    type('unknown').describe('The state of the deployment.'),
  ),
  'PercentageComplete?': type(PercentageSchema).and(
    type('unknown').describe('The percentage of targets for which the deployment is available.'),
  ),
  'StartedAt?': type(Iso8601DateTimeSchema).and(
    type('unknown').describe('Time the deployment started.'),
  ),
  'CompletedAt?': type(Iso8601DateTimeSchema).and(
    type('unknown').describe('Time the deployment completed.'),
  ),
})
  .describe('Information about the deployment.')
  .configure({ ref: 'DeploymentSummary' })

export type DeploymentSummary = typeof DeploymentSummarySchema.infer

export const DeploymentListSchema = type(DeploymentSummarySchema)
  .array()
  .configure({ ref: 'DeploymentList' })

export type DeploymentList = typeof DeploymentListSchema.infer

export const DeploymentsSchema = type({
  'Items?': type(DeploymentListSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
}).configure({ ref: 'Deployments' })

export type Deployments = typeof DeploymentsSchema.infer

export const EnvironmentListSchema = type(EnvironmentSchema)
  .array()
  .configure({ ref: 'EnvironmentList' })

export type EnvironmentList = typeof EnvironmentListSchema.infer

export const EnvironmentsSchema = type({
  'Items?': type(EnvironmentListSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
}).configure({ ref: 'Environments' })

export type Environments = typeof EnvironmentsSchema.infer

export const ExtensionAssociationSummarySchema = type({
  'Id?': type(IdentifierSchema).and(
    type('unknown').describe(
      'The extension association ID. This ID is used to call other <code>ExtensionAssociation</code> API actions such as <code>GetExtensionAssociation</code> or <code>DeleteExtensionAssociation</code>.',
    ),
  ),
  'ExtensionArn?': type(ArnSchema).and(
    type('unknown').describe('The system-generated Amazon Resource Name (ARN) for the extension.'),
  ),
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARNs of applications, configuration profiles, or environments defined in the association.',
    ),
  ),
})
  .describe(
    'Information about an association between an extension and an AppConfig resource such as an application, environment, or configuration profile. Call <code>GetExtensionAssociation</code> to get more information about an association.',
  )
  .configure({ ref: 'ExtensionAssociationSummary' })

export type ExtensionAssociationSummary = typeof ExtensionAssociationSummarySchema.infer

export const ExtensionAssociationSummariesSchema = type(ExtensionAssociationSummarySchema)
  .array()
  .configure({ ref: 'ExtensionAssociationSummaries' })

export type ExtensionAssociationSummaries = typeof ExtensionAssociationSummariesSchema.infer

export const ExtensionAssociationsSchema = type({
  'Items?': type(ExtensionAssociationSummariesSchema).and(
    type('unknown').describe(
      'The list of extension associations. Each item represents an extension association to an application, environment, or configuration profile. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
}).configure({ ref: 'ExtensionAssociations' })

export type ExtensionAssociations = typeof ExtensionAssociationsSchema.infer

export const ExtensionSummarySchema = type({
  'Id?': type(IdSchema).and(type('unknown').describe('The system-generated ID of the extension.')),
  'Name?': type(NameSchema).and(type('unknown').describe('The extension name.')),
  'VersionNumber?': type(IntegerSchema).and(
    type('unknown').describe('The extension version number.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The system-generated Amazon Resource Name (ARN) for the extension.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Information about the extension.'),
  ),
})
  .describe(
    'Information about an extension. Call <code>GetExtension</code> to get more information about an extension.',
  )
  .configure({ ref: 'ExtensionSummary' })

export type ExtensionSummary = typeof ExtensionSummarySchema.infer

export const ExtensionSummariesSchema = type(ExtensionSummarySchema)
  .array()
  .configure({ ref: 'ExtensionSummaries' })

export type ExtensionSummaries = typeof ExtensionSummariesSchema.infer

export const ExtensionsSchema = type({
  'Items?': type(ExtensionSummariesSchema).and(
    type('unknown').describe(
      'The list of available extensions. The list includes Amazon Web Services authored and user-created extensions.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
}).configure({ ref: 'Extensions' })

export type Extensions = typeof ExtensionsSchema.infer

export const StringWithLengthBetween1And255Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'StringWithLengthBetween1And255' })

export type StringWithLengthBetween1And255 = typeof StringWithLengthBetween1And255Schema.infer

export const VersionLabelSchema = type('string')
  .and(/.*[^0-9].*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'VersionLabel' })

export type VersionLabel = typeof VersionLabelSchema.infer

export const HostedConfigurationVersionSummarySchema = type({
  'ApplicationId?': type(IdSchema).and(type('unknown').describe('The application ID.')),
  'ConfigurationProfileId?': type(IdSchema).and(
    type('unknown').describe('The configuration profile ID.'),
  ),
  'VersionNumber?': type(IntegerSchema).and(type('unknown').describe('The configuration version.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the configuration.'),
  ),
  'ContentType?': type(StringWithLengthBetween1And255Schema).and(
    type('unknown').describe(
      'A standard MIME type describing the format of the configuration content. For more information, see <a href="https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.17">Content-Type</a>.',
    ),
  ),
  'VersionLabel?': type(VersionLabelSchema).and(
    type('unknown').describe('A user-defined label for an AppConfig hosted configuration version.'),
  ),
})
  .describe('Information about the configuration.')
  .configure({ ref: 'HostedConfigurationVersionSummary' })

export type HostedConfigurationVersionSummary = typeof HostedConfigurationVersionSummarySchema.infer

export const HostedConfigurationVersionSummaryListSchema = type(
  HostedConfigurationVersionSummarySchema,
)
  .array()
  .configure({ ref: 'HostedConfigurationVersionSummaryList' })

export type HostedConfigurationVersionSummaryList =
  typeof HostedConfigurationVersionSummaryListSchema.infer

export const HostedConfigurationVersionsSchema = type({
  'Items?': type(HostedConfigurationVersionSummaryListSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. Use this token to get the next set of results.',
    ),
  ),
}).configure({ ref: 'HostedConfigurationVersions' })

export type HostedConfigurationVersions = typeof HostedConfigurationVersionsSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema }).configure({ ref: 'TagMap' })

export type TagMap = typeof TagMapSchema.infer

export const ResourceTagsSchema = type({
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'Metadata to assign to AppConfig resources. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
    ),
  ),
}).configure({ ref: 'ResourceTags' })

export type ResourceTags = typeof ResourceTagsSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const ActionPointSchema = type(
  "'PRE_CREATE_HOSTED_CONFIGURATION_VERSION' | 'PRE_START_DEPLOYMENT' | 'ON_DEPLOYMENT_START' | 'ON_DEPLOYMENT_STEP' | 'ON_DEPLOYMENT_BAKING' | 'ON_DEPLOYMENT_COMPLETE' | 'ON_DEPLOYMENT_ROLLED_BACK'",
).configure({ ref: 'ActionPoint' })

export type ActionPoint = typeof ActionPointSchema.infer

export const CreateApplicationRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('A name for the application.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the application.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'Metadata to assign to the application. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
    ),
  ),
}).configure({ ref: 'CreateApplicationRequest' })

export type CreateApplicationRequest = typeof CreateApplicationRequestSchema.infer

export const CreateConfigurationProfileRequestSchema = type({
  Name: type(LongNameSchema).and(type('unknown').describe('A name for the configuration profile.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the configuration profile.'),
  ),
  LocationUri: type(UriSchema).and(
    type('unknown').describe(
      '<p>A URI to locate the configuration. You can specify the following:</p> <ul> <li> <p>For the AppConfig hosted configuration store and for feature flags, specify <code>hosted</code>.</p> </li> <li> <p>For an Amazon Web Services Systems Manager Parameter Store parameter, specify either the parameter name in the format <code>ssm-parameter://&lt;parameter name&gt;</code> or the ARN.</p> </li> <li> <p>For an Secrets Manager secret, specify the URI in the following format: <code>secrets-manager</code>://&lt;secret name&gt;.</p> </li> <li> <p>For an Amazon S3 object, specify the URI in the following format: <code>s3://&lt;bucket&gt;/&lt;objectKey&gt; </code>. Here is an example: <code>s3://my-bucket/my-app/us-east-1/my-config.json</code> </p> </li> <li> <p>For an SSM document, specify either the document name in the format <code>ssm-document://&lt;document name&gt;</code> or the Amazon Resource Name (ARN).</p> </li> </ul>',
    ),
  ),
  'RetrievalRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.</p> <important> <p>A retrieval role ARN is not required for configurations stored in the AppConfig hosted configuration store. It is required for all other sources that store your configuration. </p> </important>',
    ),
  ),
  'Validators?': type(ValidatorListSchema).and(
    type('unknown').describe('A list of methods for validating the configuration.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'Metadata to assign to the configuration profile. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
    ),
  ),
  'Type?': type(ConfigurationProfileTypeSchema).and(
    type('unknown').describe(
      '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
    ),
  ),
}).configure({ ref: 'CreateConfigurationProfileRequest' })

export type CreateConfigurationProfileRequest = typeof CreateConfigurationProfileRequestSchema.infer

export const GrowthFactorSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(1)
  .atMost(100)
  .configure({ ref: 'GrowthFactor' })

export type GrowthFactor = typeof GrowthFactorSchema.infer

export const CreateDeploymentStrategyRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('A name for the deployment strategy.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the deployment strategy.'),
  ),
  DeploymentDurationInMinutes: type(MinutesBetween0And24HoursSchema).and(
    type('unknown').describe('Total amount of time for a deployment to last.'),
  ),
  'FinalBakeTimeInMinutes?': type(MinutesBetween0And24HoursSchema).and(
    type('unknown').describe(
      'Specifies the amount of time AppConfig monitors for Amazon CloudWatch alarms after the configuration has been deployed to 100% of its targets, before considering the deployment to be complete. If an alarm is triggered during this time, AppConfig rolls back the deployment. You must configure permissions for AppConfig to roll back based on CloudWatch alarms. For more information, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/getting-started-with-appconfig-cloudwatch-alarms-permissions.html">Configuring permissions for rollback based on Amazon CloudWatch alarms</a> in the <i>AppConfig User Guide</i>.',
    ),
  ),
  GrowthFactor: type(GrowthFactorSchema).and(
    type('unknown').describe(
      'The percentage of targets to receive a deployed configuration during each interval.',
    ),
  ),
  'GrowthType?': type(GrowthTypeSchema).and(
    type('unknown').describe(
      '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by dividing the total number of targets by the value specified for <code>Step percentage</code>. For example, a linear deployment that uses a <code>Step percentage</code> of 10 deploys the configuration to 10 percent of the hosts. After those deployments are complete, the system deploys the configuration to the next 10 percent. This continues until 100% of the targets have successfully received the configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
    ),
  ),
  'ReplicateTo?': type(ReplicateToSchema).and(
    type('unknown').describe('Save the deployment strategy to a Systems Manager (SSM) document.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'Metadata to assign to the deployment strategy. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
    ),
  ),
}).configure({ ref: 'CreateDeploymentStrategyRequest' })

export type CreateDeploymentStrategyRequest = typeof CreateDeploymentStrategyRequestSchema.infer

export const CreateEnvironmentRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('A name for the environment.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the environment.'),
  ),
  'Monitors?': type(MonitorListSchema).and(
    type('unknown').describe('Amazon CloudWatch alarms to monitor during the deployment process.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'Metadata to assign to the environment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
    ),
  ),
}).configure({ ref: 'CreateEnvironmentRequest' })

export type CreateEnvironmentRequest = typeof CreateEnvironmentRequestSchema.infer

export const CreateExtensionAssociationRequestSchema = type({
  ExtensionIdentifier: type(IdentifierSchema).and(
    type('unknown').describe(
      'The name, the ID, or the Amazon Resource Name (ARN) of the extension.',
    ),
  ),
  'ExtensionVersionNumber?': type(IntegerSchema).and(
    type('unknown').describe(
      'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
    ),
  ),
  ResourceIdentifier: type(IdentifierSchema).and(
    type('unknown').describe('The ARN of an application, configuration profile, or environment.'),
  ),
  'Parameters?': type(ParameterValueMapSchema).and(
    type('unknown').describe(
      'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
    ),
  ),
}).configure({ ref: 'CreateExtensionAssociationRequest' })

export type CreateExtensionAssociationRequest = typeof CreateExtensionAssociationRequestSchema.infer

export const CreateExtensionRequestSchema = type({
  Name: type(NameSchema).and(
    type('unknown').describe(
      'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Information about the extension.'),
  ),
  Actions: type(ActionsMapSchema).and(
    type('unknown').describe('The actions defined in the extension.'),
  ),
  'Parameters?': type(ParameterMapSchema).and(
    type('unknown').describe(
      'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'Adds one or more tags for the specified extension. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
    ),
  ),
}).configure({ ref: 'CreateExtensionRequest' })

export type CreateExtensionRequest = typeof CreateExtensionRequestSchema.infer

export const CreateHostedConfigurationVersionRequestSchema = type({
  Content: type(BlobSchema).and(
    type('unknown').describe('The content of the configuration or the configuration data.'),
  ),
}).configure({ ref: 'CreateHostedConfigurationVersionRequest' })

export type CreateHostedConfigurationVersionRequest =
  typeof CreateHostedConfigurationVersionRequestSchema.infer

export const DeleteApplicationRequestSchema = type({}).configure({
  ref: 'DeleteApplicationRequest',
})

export type DeleteApplicationRequest = typeof DeleteApplicationRequestSchema.infer

export const DeleteConfigurationProfileRequestSchema = type({}).configure({
  ref: 'DeleteConfigurationProfileRequest',
})

export type DeleteConfigurationProfileRequest = typeof DeleteConfigurationProfileRequestSchema.infer

export const DeploymentStrategyIdSchema = type('string')
  .and(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/)
  .configure({ ref: 'DeploymentStrategyId' })

export type DeploymentStrategyId = typeof DeploymentStrategyIdSchema.infer

export const DeleteDeploymentStrategyRequestSchema = type({}).configure({
  ref: 'DeleteDeploymentStrategyRequest',
})

export type DeleteDeploymentStrategyRequest = typeof DeleteDeploymentStrategyRequestSchema.infer

export const DeleteEnvironmentRequestSchema = type({}).configure({
  ref: 'DeleteEnvironmentRequest',
})

export type DeleteEnvironmentRequest = typeof DeleteEnvironmentRequestSchema.infer

export const DeleteExtensionAssociationRequestSchema = type({}).configure({
  ref: 'DeleteExtensionAssociationRequest',
})

export type DeleteExtensionAssociationRequest = typeof DeleteExtensionAssociationRequestSchema.infer

export const DeleteExtensionRequestSchema = type({}).configure({ ref: 'DeleteExtensionRequest' })

export type DeleteExtensionRequest = typeof DeleteExtensionRequestSchema.infer

export const DeleteHostedConfigurationVersionRequestSchema = type({}).configure({
  ref: 'DeleteHostedConfigurationVersionRequest',
})

export type DeleteHostedConfigurationVersionRequest =
  typeof DeleteHostedConfigurationVersionRequestSchema.infer

export const GetApplicationRequestSchema = type({}).configure({ ref: 'GetApplicationRequest' })

export type GetApplicationRequest = typeof GetApplicationRequestSchema.infer

export const GetConfigurationProfileRequestSchema = type({}).configure({
  ref: 'GetConfigurationProfileRequest',
})

export type GetConfigurationProfileRequest = typeof GetConfigurationProfileRequestSchema.infer

export const StringWithLengthBetween1And64Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'StringWithLengthBetween1And64' })

export type StringWithLengthBetween1And64 = typeof StringWithLengthBetween1And64Schema.infer

export const GetConfigurationRequestSchema = type({}).configure({ ref: 'GetConfigurationRequest' })

export type GetConfigurationRequest = typeof GetConfigurationRequestSchema.infer

export const GetDeploymentRequestSchema = type({}).configure({ ref: 'GetDeploymentRequest' })

export type GetDeploymentRequest = typeof GetDeploymentRequestSchema.infer

export const GetDeploymentStrategyRequestSchema = type({}).configure({
  ref: 'GetDeploymentStrategyRequest',
})

export type GetDeploymentStrategyRequest = typeof GetDeploymentStrategyRequestSchema.infer

export const GetEnvironmentRequestSchema = type({}).configure({ ref: 'GetEnvironmentRequest' })

export type GetEnvironmentRequest = typeof GetEnvironmentRequestSchema.infer

export const GetExtensionAssociationRequestSchema = type({}).configure({
  ref: 'GetExtensionAssociationRequest',
})

export type GetExtensionAssociationRequest = typeof GetExtensionAssociationRequestSchema.infer

export const GetExtensionRequestSchema = type({}).configure({ ref: 'GetExtensionRequest' })

export type GetExtensionRequest = typeof GetExtensionRequestSchema.infer

export const GetHostedConfigurationVersionRequestSchema = type({}).configure({
  ref: 'GetHostedConfigurationVersionRequest',
})

export type GetHostedConfigurationVersionRequest =
  typeof GetHostedConfigurationVersionRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 50').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const ListApplicationsRequestSchema = type({}).configure({ ref: 'ListApplicationsRequest' })

export type ListApplicationsRequest = typeof ListApplicationsRequestSchema.infer

export const ListConfigurationProfilesRequestSchema = type({}).configure({
  ref: 'ListConfigurationProfilesRequest',
})

export type ListConfigurationProfilesRequest = typeof ListConfigurationProfilesRequestSchema.infer

export const ListDeploymentStrategiesRequestSchema = type({}).configure({
  ref: 'ListDeploymentStrategiesRequest',
})

export type ListDeploymentStrategiesRequest = typeof ListDeploymentStrategiesRequestSchema.infer

export const ListDeploymentsRequestSchema = type({}).configure({ ref: 'ListDeploymentsRequest' })

export type ListDeploymentsRequest = typeof ListDeploymentsRequestSchema.infer

export const ListEnvironmentsRequestSchema = type({}).configure({ ref: 'ListEnvironmentsRequest' })

export type ListEnvironmentsRequest = typeof ListEnvironmentsRequestSchema.infer

export const ListExtensionAssociationsRequestSchema = type({}).configure({
  ref: 'ListExtensionAssociationsRequest',
})

export type ListExtensionAssociationsRequest = typeof ListExtensionAssociationsRequestSchema.infer

export const QueryNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'QueryName' })

export type QueryName = typeof QueryNameSchema.infer

export const ListExtensionsRequestSchema = type({}).configure({ ref: 'ListExtensionsRequest' })

export type ListExtensionsRequest = typeof ListExtensionsRequestSchema.infer

export const ListHostedConfigurationVersionsRequestSchema = type({}).configure({
  ref: 'ListHostedConfigurationVersionsRequest',
})

export type ListHostedConfigurationVersionsRequest =
  typeof ListHostedConfigurationVersionsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const StartDeploymentRequestSchema = type({
  DeploymentStrategyId: type(DeploymentStrategyIdSchema).and(
    type('unknown').describe('The deployment strategy ID.'),
  ),
  ConfigurationProfileId: type(IdSchema).and(
    type('unknown').describe('The configuration profile ID.'),
  ),
  ConfigurationVersion: type(VersionSchema).and(
    type('unknown').describe(
      'The configuration version to deploy. If deploying an AppConfig hosted configuration version, you can specify either the version number or version label.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the deployment.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'Metadata to assign to the deployment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
    ),
  ),
  'KmsKeyIdentifier?': type(IdentifierSchema).and(
    type('unknown').describe(
      'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
    ),
  ),
}).configure({ ref: 'StartDeploymentRequest' })

export type StartDeploymentRequest = typeof StartDeploymentRequestSchema.infer

export const StopDeploymentRequestSchema = type({}).configure({ ref: 'StopDeploymentRequest' })

export type StopDeploymentRequest = typeof StopDeploymentRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagMapSchema).and(
    type('unknown').describe(
      'The key-value string map. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
    ),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateApplicationRequestSchema = type({
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the application.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the application.'),
  ),
}).configure({ ref: 'UpdateApplicationRequest' })

export type UpdateApplicationRequest = typeof UpdateApplicationRequestSchema.infer

export const UpdateConfigurationProfileRequestSchema = type({
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the configuration profile.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the configuration profile.'),
  ),
  'RetrievalRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
    ),
  ),
  'Validators?': type(ValidatorListSchema).and(
    type('unknown').describe('A list of methods for validating the configuration.'),
  ),
}).configure({ ref: 'UpdateConfigurationProfileRequest' })

export type UpdateConfigurationProfileRequest = typeof UpdateConfigurationProfileRequestSchema.infer

export const UpdateDeploymentStrategyRequestSchema = type({
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the deployment strategy.'),
  ),
  'DeploymentDurationInMinutes?': type(MinutesBetween0And24HoursSchema).and(
    type('unknown').describe('Total amount of time for a deployment to last.'),
  ),
  'FinalBakeTimeInMinutes?': type(MinutesBetween0And24HoursSchema).and(
    type('unknown').describe(
      'The amount of time that AppConfig monitors for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
    ),
  ),
  'GrowthFactor?': type(GrowthFactorSchema).and(
    type('unknown').describe(
      'The percentage of targets to receive a deployed configuration during each interval.',
    ),
  ),
  'GrowthType?': type(GrowthTypeSchema).and(
    type('unknown').describe(
      '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by increments of the growth factor evenly distributed over the deployment time. For example, a linear deployment that uses a growth factor of 20 initially makes the configuration available to 20 percent of the targets. After 1/5th of the deployment time has passed, the system updates the percentage to 40 percent. This continues until 100% of the targets are set to receive the deployed configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
    ),
  ),
}).configure({ ref: 'UpdateDeploymentStrategyRequest' })

export type UpdateDeploymentStrategyRequest = typeof UpdateDeploymentStrategyRequestSchema.infer

export const UpdateEnvironmentRequestSchema = type({
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the environment.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the environment.'),
  ),
  'Monitors?': type(MonitorListSchema).and(
    type('unknown').describe('Amazon CloudWatch alarms to monitor during the deployment process.'),
  ),
}).configure({ ref: 'UpdateEnvironmentRequest' })

export type UpdateEnvironmentRequest = typeof UpdateEnvironmentRequestSchema.infer

export const UpdateExtensionAssociationRequestSchema = type({
  'Parameters?': type(ParameterValueMapSchema).and(
    type('unknown').describe('The parameter names and values defined in the extension.'),
  ),
}).configure({ ref: 'UpdateExtensionAssociationRequest' })

export type UpdateExtensionAssociationRequest = typeof UpdateExtensionAssociationRequestSchema.infer

export const UpdateExtensionRequestSchema = type({
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Information about the extension.'),
  ),
  'Actions?': type(ActionsMapSchema).and(
    type('unknown').describe('The actions defined in the extension.'),
  ),
  'Parameters?': type(ParameterMapSchema).and(
    type('unknown').describe('One or more parameters for the actions called by the extension.'),
  ),
  'VersionNumber?': type(IntegerSchema).and(
    type('unknown').describe('The extension version number.'),
  ),
}).configure({ ref: 'UpdateExtensionRequest' })

export type UpdateExtensionRequest = typeof UpdateExtensionRequestSchema.infer

export const ValidateConfigurationRequestSchema = type({}).configure({
  ref: 'ValidateConfigurationRequest',
})

export type ValidateConfigurationRequest = typeof ValidateConfigurationRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
