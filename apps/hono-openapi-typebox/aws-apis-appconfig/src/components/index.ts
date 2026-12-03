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

export const IdSchema = Type.String({ ref: 'Id', pattern: '[a-z0-9]{4,7}' })

export type Id = Static<typeof IdSchema>

export const NameSchema = Type.String({ ref: 'Name', minLength: 1, maxLength: 64 })

export type Name = Static<typeof NameSchema>

export const DescriptionSchema = Type.String({ ref: 'Description', minLength: 0, maxLength: 1024 })

export type Description = Static<typeof DescriptionSchema>

export const ApplicationSchema = Type.Object(
  {
    Id: Type.Optional(Type.Intersect([IdSchema, Type.Any({ description: 'The application ID.' })])),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The application name.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the application.' }),
      ]),
    ),
  },
  {
    ref: 'Application',
    examples: [
      {
        Description: 'An application used for creating an example.',
        Id: '339ohji',
        Name: 'Example-Application',
      },
    ],
  },
)

export type Application = Static<typeof ApplicationSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const LongNameSchema = Type.String({ ref: 'LongName', minLength: 1, maxLength: 128 })

export type LongName = Static<typeof LongNameSchema>

export const UriSchema = Type.String({ ref: 'Uri', minLength: 1, maxLength: 2048 })

export type Uri = Static<typeof UriSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: '^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\\d{12}:role[/].*)$',
  minLength: 20,
  maxLength: 2048,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const ValidatorTypeSchema = Type.Union(
  [Type.Literal('JSON_SCHEMA'), Type.Literal('LAMBDA')],
  { ref: 'ValidatorType' },
)

export type ValidatorType = Static<typeof ValidatorTypeSchema>

export const StringWithLengthBetween0And32768Schema = Type.String({
  ref: 'StringWithLengthBetween0And32768',
  minLength: 0,
  maxLength: 32768,
})

export type StringWithLengthBetween0And32768 = Static<typeof StringWithLengthBetween0And32768Schema>

export const ValidatorSchema = Type.Object(
  {
    Type: Type.Intersect([
      ValidatorTypeSchema,
      Type.Any({
        description:
          'AppConfig supports validators of type <code>JSON_SCHEMA</code> and <code>LAMBDA</code> ',
      }),
    ]),
    Content: Type.Intersect([
      StringWithLengthBetween0And32768Schema,
      Type.Any({
        description:
          'Either the JSON Schema content or the Amazon Resource Name (ARN) of an Lambda function.',
      }),
    ]),
  },
  {
    ref: 'Validator',
    description:
      'A validator provides a syntactic or semantic check to ensure the configuration that you want to deploy functions as intended. To validate your application configuration data, you provide a schema or an Amazon Web Services Lambda function that runs against the configuration. The configuration deployment or update can only proceed when the configuration data is valid.',
  },
)

export type Validator = Static<typeof ValidatorSchema>

export const ValidatorListSchema = Type.Array(ValidatorSchema, {
  ref: 'ValidatorList',
  minItems: 0,
  maxItems: 2,
})

export type ValidatorList = Static<typeof ValidatorListSchema>

export const ConfigurationProfileTypeSchema = Type.String({
  ref: 'ConfigurationProfileType',
  pattern: '^[a-zA-Z\\.]+',
})

export type ConfigurationProfileType = Static<typeof ConfigurationProfileTypeSchema>

export const ConfigurationProfileSchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The application ID.' })]),
    ),
    Id: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The configuration profile ID.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        LongNameSchema,
        Type.Any({ description: 'The name of the configuration profile.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The configuration profile description.' }),
      ]),
    ),
    LocationUri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({ description: 'The URI location of the configuration.' }),
      ]),
    ),
    RetrievalRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
        }),
      ]),
    ),
    Validators: Type.Optional(
      Type.Intersect([
        ValidatorListSchema,
        Type.Any({ description: 'A list of methods for validating the configuration.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ConfigurationProfileTypeSchema,
        Type.Any({
          description:
            '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfigurationProfile',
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
  },
)

export type ConfigurationProfile = Static<typeof ConfigurationProfileSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const MinutesBetween0And24HoursSchema = Type.Integer({
  ref: 'MinutesBetween0And24Hours',
  minimum: 0,
  maximum: 1440,
})

export type MinutesBetween0And24Hours = Static<typeof MinutesBetween0And24HoursSchema>

export const GrowthTypeSchema = Type.Union([Type.Literal('LINEAR'), Type.Literal('EXPONENTIAL')], {
  ref: 'GrowthType',
})

export type GrowthType = Static<typeof GrowthTypeSchema>

export const PercentageSchema = Type.Number({ ref: 'Percentage', minimum: 1, maximum: 100 })

export type Percentage = Static<typeof PercentageSchema>

export const ReplicateToSchema = Type.Union([Type.Literal('NONE'), Type.Literal('SSM_DOCUMENT')], {
  ref: 'ReplicateTo',
})

export type ReplicateTo = Static<typeof ReplicateToSchema>

export const DeploymentStrategySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The deployment strategy ID.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the deployment strategy.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the deployment strategy.' }),
      ]),
    ),
    DeploymentDurationInMinutes: Type.Optional(
      Type.Intersect([
        MinutesBetween0And24HoursSchema,
        Type.Any({ description: 'Total amount of time the deployment lasted.' }),
      ]),
    ),
    GrowthType: Type.Optional(
      Type.Intersect([
        GrowthTypeSchema,
        Type.Any({ description: 'The algorithm used to define how percentage grew over time.' }),
      ]),
    ),
    GrowthFactor: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of targets that received a deployed configuration during each interval.',
        }),
      ]),
    ),
    FinalBakeTimeInMinutes: Type.Optional(
      Type.Intersect([
        MinutesBetween0And24HoursSchema,
        Type.Any({
          description:
            'The amount of time that AppConfig monitored for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
        }),
      ]),
    ),
    ReplicateTo: Type.Optional(
      Type.Intersect([
        ReplicateToSchema,
        Type.Any({
          description: 'Save the deployment strategy to a Systems Manager (SSM) document.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeploymentStrategy',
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
  },
)

export type DeploymentStrategy = Static<typeof DeploymentStrategySchema>

export const EnvironmentStateSchema = Type.Union(
  [
    Type.Literal('READY_FOR_DEPLOYMENT'),
    Type.Literal('DEPLOYING'),
    Type.Literal('ROLLING_BACK'),
    Type.Literal('ROLLED_BACK'),
  ],
  { ref: 'EnvironmentState' },
)

export type EnvironmentState = Static<typeof EnvironmentStateSchema>

export const StringWithLengthBetween1And2048Schema = Type.String({
  ref: 'StringWithLengthBetween1And2048',
  minLength: 1,
  maxLength: 2048,
})

export type StringWithLengthBetween1And2048 = Static<typeof StringWithLengthBetween1And2048Schema>

export const MonitorSchema = Type.Object(
  {
    AlarmArn: Type.Intersect([
      StringWithLengthBetween1And2048Schema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the Amazon CloudWatch alarm.' }),
    ]),
    AlarmRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'ARN of an Identity and Access Management (IAM) role for AppConfig to monitor <code>AlarmArn</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Monitor',
    description: 'Amazon CloudWatch alarms to monitor during the deployment process.',
  },
)

export type Monitor = Static<typeof MonitorSchema>

export const MonitorListSchema = Type.Array(MonitorSchema, {
  ref: 'MonitorList',
  minItems: 0,
  maxItems: 5,
})

export type MonitorList = Static<typeof MonitorListSchema>

export const EnvironmentSchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The application ID.' })]),
    ),
    Id: Type.Optional(Type.Intersect([IdSchema, Type.Any({ description: 'The environment ID.' })])),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the environment.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the environment.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        EnvironmentStateSchema,
        Type.Any({
          description:
            'The state of the environment. An environment can be in one of the following states: <code>READY_FOR_DEPLOYMENT</code>, <code>DEPLOYING</code>, <code>ROLLING_BACK</code>, or <code>ROLLED_BACK</code> ',
        }),
      ]),
    ),
    Monitors: Type.Optional(
      Type.Intersect([
        MonitorListSchema,
        Type.Any({ description: 'Amazon CloudWatch alarms monitored during the deployment.' }),
      ]),
    ),
  },
  {
    ref: 'Environment',
    examples: [
      {
        ApplicationId: '339ohji',
        Description: 'An environment for examples.',
        Id: '54j1r29',
        Name: 'Example-Environment',
        State: 'ROLLED_BACK',
      },
    ],
  },
)

export type Environment = Static<typeof EnvironmentSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern:
    'arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1})?:(\\d{12})?:[a-zA-Z0-9-_/:.]+',
  minLength: 20,
  maxLength: 2048,
})

export type Arn = Static<typeof ArnSchema>

export const ActionSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The action name.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Information about the action.' }),
      ]),
    ),
    Uri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            'The extension URI associated to the action point in the extension definition. The URI can be an Amazon Resource Name (ARN) for one of the following: an Lambda function, an Amazon Simple Queue Service queue, an Amazon Simple Notification Service topic, or the Amazon EventBridge default event bus.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) for an Identity and Access Management assume role.',
        }),
      ]),
    ),
  },
  {
    ref: 'Action',
    description:
      '<p>An action defines the tasks that the extension performs during the AppConfig workflow. Each action includes an action point such as <code>ON_CREATE_HOSTED_CONFIGURATION</code>, <code>PRE_DEPLOYMENT</code>, or <code>ON_DEPLOYMENT</code>. Each action also includes a name, a URI to an Lambda function, and an Amazon Resource Name (ARN) for an Identity and Access Management assume role. You specify the name, URI, and ARN for each <i>action point</i> defined in the extension. You can specify the following actions for an extension:</p> <ul> <li> <p> <code>PRE_CREATE_HOSTED_CONFIGURATION_VERSION</code> </p> </li> <li> <p> <code>PRE_START_DEPLOYMENT</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_START</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_STEP</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_BAKING</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_COMPLETE</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_ROLLED_BACK</code> </p> </li> </ul>',
  },
)

export type Action = Static<typeof ActionSchema>

export const ActionListSchema = Type.Array(ActionSchema, {
  ref: 'ActionList',
  minItems: 1,
  maxItems: 1,
})

export type ActionList = Static<typeof ActionListSchema>

export const ActionsMapSchema = Type.Record(Type.String(), ActionListSchema, {
  ref: 'ActionsMap',
  minProperties: 1,
  maxProperties: 5,
})

export type ActionsMap = Static<typeof ActionsMapSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ParameterSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Information about the parameter.' }),
      ]),
    ),
    Required: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A parameter value must be specified in the extension association.',
        }),
      ]),
    ),
  },
  {
    ref: 'Parameter',
    description:
      'A value such as an Amazon Resource Name (ARN) or an Amazon Simple Notification Service topic entered in an extension when invoked. Parameter values are specified in an extension association. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
  },
)

export type Parameter = Static<typeof ParameterSchema>

export const ParameterMapSchema = Type.Record(Type.String(), ParameterSchema, {
  ref: 'ParameterMap',
  minProperties: 1,
  maxProperties: 5,
})

export type ParameterMap = Static<typeof ParameterMapSchema>

export const ExtensionSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The system-generated ID of the extension.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The extension name.' })]),
    ),
    VersionNumber: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The extension version number.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The system-generated Amazon Resource Name (ARN) for the extension.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Information about the extension.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        ActionsMapSchema,
        Type.Any({ description: 'The actions defined in the extension.' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParameterMapSchema,
        Type.Any({
          description:
            'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
        }),
      ]),
    ),
  },
  { ref: 'Extension' },
)

export type Extension = Static<typeof ExtensionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const IdentifierSchema = Type.String({ ref: 'Identifier', minLength: 1, maxLength: 2048 })

export type Identifier = Static<typeof IdentifierSchema>

export const ParameterValueMapSchema = Type.Record(
  Type.String(),
  StringWithLengthBetween1And2048Schema,
  { ref: 'ParameterValueMap', minProperties: 0, maxProperties: 5 },
)

export type ParameterValueMap = Static<typeof ParameterValueMapSchema>

export const ExtensionAssociationSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({ description: 'The system-generated ID for the association.' }),
      ]),
    ),
    ExtensionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the extension defined in the association.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARNs of applications, configuration profiles, or environments defined in the association.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The system-generated Amazon Resource Name (ARN) for the extension.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParameterValueMapSchema,
        Type.Any({ description: 'The parameter names and values defined in the association.' }),
      ]),
    ),
    ExtensionVersionNumber: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The version number for the extension defined in the association.',
        }),
      ]),
    ),
  },
  { ref: 'ExtensionAssociation' },
)

export type ExtensionAssociation = Static<typeof ExtensionAssociationSchema>

export const BlobSchema = Type.String({ ref: 'Blob' })

export type Blob = Static<typeof BlobSchema>

export const HostedConfigurationVersionSchema = Type.Object(
  {
    Content: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({ description: 'The content of the configuration or the configuration data.' }),
      ]),
    ),
  },
  {
    ref: 'HostedConfigurationVersion',
    examples: [
      {
        ApplicationId: '339ohji',
        ConfigurationProfileId: 'ur8hx2f',
        ContentType: 'application/json',
        VersionNumber: 1,
      },
    ],
  },
)

export type HostedConfigurationVersion = Static<typeof HostedConfigurationVersionSchema>

export const PayloadTooLargeExceptionSchema = Type.Any({ ref: 'PayloadTooLargeException' })

export type PayloadTooLargeException = Static<typeof PayloadTooLargeExceptionSchema>

export const ConfigurationSchema = Type.Object(
  {
    Content: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({
          description:
            '<p>The content of the configuration or the configuration data.</p> <important> <p>The <code>Content</code> attribute only contains data if the system finds new or updated configuration data. If there is no new or updated data and <code>ClientConfigurationVersion</code> matches the version of the current configuration, AppConfig returns a <code>204 No Content</code> HTTP response code and the <code>Content</code> value will be empty.</p> </important>',
        }),
      ]),
    ),
  },
  {
    ref: 'Configuration',
    examples: [{ ConfigurationVersion: '1', ContentType: 'application/octet-stream' }],
  },
)

export type Configuration = Static<typeof ConfigurationSchema>

export const VersionSchema = Type.String({ ref: 'Version', minLength: 1, maxLength: 1024 })

export type Version = Static<typeof VersionSchema>

export const DeploymentStateSchema = Type.Union(
  [
    Type.Literal('BAKING'),
    Type.Literal('VALIDATING'),
    Type.Literal('DEPLOYING'),
    Type.Literal('COMPLETE'),
    Type.Literal('ROLLING_BACK'),
    Type.Literal('ROLLED_BACK'),
  ],
  { ref: 'DeploymentState' },
)

export type DeploymentState = Static<typeof DeploymentStateSchema>

export const DeploymentEventTypeSchema = Type.Union(
  [
    Type.Literal('PERCENTAGE_UPDATED'),
    Type.Literal('ROLLBACK_STARTED'),
    Type.Literal('ROLLBACK_COMPLETED'),
    Type.Literal('BAKE_TIME_STARTED'),
    Type.Literal('DEPLOYMENT_STARTED'),
    Type.Literal('DEPLOYMENT_COMPLETED'),
  ],
  { ref: 'DeploymentEventType' },
)

export type DeploymentEventType = Static<typeof DeploymentEventTypeSchema>

export const TriggeredBySchema = Type.Union(
  [
    Type.Literal('USER'),
    Type.Literal('APPCONFIG'),
    Type.Literal('CLOUDWATCH_ALARM'),
    Type.Literal('INTERNAL_ERROR'),
  ],
  { ref: 'TriggeredBy' },
)

export type TriggeredBy = Static<typeof TriggeredBySchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const ActionInvocationSchema = Type.Object(
  {
    ExtensionIdentifier: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({
          description: 'The name, the ID, or the Amazon Resource Name (ARN) of the extension.',
        }),
      ]),
    ),
    ActionName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the action.' })]),
    ),
    Uri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            'The extension URI associated to the action point in the extension definition. The URI can be an Amazon Resource Name (ARN) for one of the following: an Lambda function, an Amazon Simple Queue Service queue, an Amazon Simple Notification Service topic, or the Amazon EventBridge default event bus.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) for an Identity and Access Management assume role.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The error message when an extension invocation fails.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The error code when an extension invocation fails.' }),
      ]),
    ),
    InvocationId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'A system-generated ID for this invocation.' }),
      ]),
    ),
  },
  {
    ref: 'ActionInvocation',
    description: 'An extension that was invoked as part of a deployment event.',
  },
)

export type ActionInvocation = Static<typeof ActionInvocationSchema>

export const ActionInvocationsSchema = Type.Array(ActionInvocationSchema, {
  ref: 'ActionInvocations',
})

export type ActionInvocations = Static<typeof ActionInvocationsSchema>

export const Iso8601DateTimeSchema = Type.String({ ref: 'Iso8601DateTime', format: 'date-time' })

export type Iso8601DateTime = Static<typeof Iso8601DateTimeSchema>

export const DeploymentEventSchema = Type.Object(
  {
    EventType: Type.Optional(
      Type.Intersect([
        DeploymentEventTypeSchema,
        Type.Any({
          description:
            'The type of deployment event. Deployment event types include the start, stop, or completion of a deployment; a percentage update; the start or stop of a bake period; and the start or completion of a rollback.',
        }),
      ]),
    ),
    TriggeredBy: Type.Optional(
      Type.Intersect([
        TriggeredBySchema,
        Type.Any({
          description:
            'The entity that triggered the deployment event. Events can be triggered by a user, AppConfig, an Amazon CloudWatch alarm, or an internal error.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'A description of the deployment event. Descriptions include, but are not limited to, the user account or the Amazon CloudWatch alarm ARN that initiated a rollback, the percentage of hosts that received the deployment, or in the case of an internal error, a recommendation to attempt a new deployment.',
        }),
      ]),
    ),
    ActionInvocations: Type.Optional(
      Type.Intersect([
        ActionInvocationsSchema,
        Type.Any({
          description: 'The list of extensions that were invoked as part of the deployment.',
        }),
      ]),
    ),
    OccurredAt: Type.Optional(
      Type.Intersect([
        Iso8601DateTimeSchema,
        Type.Any({ description: 'The date and time the event occurred.' }),
      ]),
    ),
  },
  { ref: 'DeploymentEvent', description: 'An object that describes a deployment event.' },
)

export type DeploymentEvent = Static<typeof DeploymentEventSchema>

export const DeploymentEventsSchema = Type.Array(DeploymentEventSchema, { ref: 'DeploymentEvents' })

export type DeploymentEvents = Static<typeof DeploymentEventsSchema>

export const AppliedExtensionSchema = Type.Object(
  {
    ExtensionId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The system-generated ID of the extension.' }),
      ]),
    ),
    ExtensionAssociationId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The system-generated ID for the association.' }),
      ]),
    ),
    VersionNumber: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The extension version number.' })]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParameterValueMapSchema,
        Type.Any({
          description: 'One or more parameters for the actions called by the extension.',
        }),
      ]),
    ),
  },
  { ref: 'AppliedExtension', description: 'An extension that was invoked during a deployment.' },
)

export type AppliedExtension = Static<typeof AppliedExtensionSchema>

export const AppliedExtensionsSchema = Type.Array(AppliedExtensionSchema, {
  ref: 'AppliedExtensions',
})

export type AppliedExtensions = Static<typeof AppliedExtensionsSchema>

export const DeploymentSchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The ID of the application that was deployed.' }),
      ]),
    ),
    EnvironmentId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The ID of the environment that was deployed.' }),
      ]),
    ),
    DeploymentStrategyId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The ID of the deployment strategy that was deployed.' }),
      ]),
    ),
    ConfigurationProfileId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The ID of the configuration profile that was deployed.' }),
      ]),
    ),
    DeploymentNumber: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The sequence number of the deployment.' }),
      ]),
    ),
    ConfigurationName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the configuration.' })]),
    ),
    ConfigurationLocationUri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({ description: 'Information about the source location of the configuration.' }),
      ]),
    ),
    ConfigurationVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The configuration version that was deployed.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the deployment.' }),
      ]),
    ),
    DeploymentDurationInMinutes: Type.Optional(
      Type.Intersect([
        MinutesBetween0And24HoursSchema,
        Type.Any({ description: 'Total amount of time the deployment lasted.' }),
      ]),
    ),
    GrowthType: Type.Optional(
      Type.Intersect([
        GrowthTypeSchema,
        Type.Any({ description: 'The algorithm used to define how percentage grew over time.' }),
      ]),
    ),
    GrowthFactor: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of targets to receive a deployed configuration during each interval.',
        }),
      ]),
    ),
    FinalBakeTimeInMinutes: Type.Optional(
      Type.Intersect([
        MinutesBetween0And24HoursSchema,
        Type.Any({
          description:
            'The amount of time that AppConfig monitored for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        DeploymentStateSchema,
        Type.Any({ description: 'The state of the deployment.' }),
      ]),
    ),
    EventLog: Type.Optional(
      Type.Intersect([
        DeploymentEventsSchema,
        Type.Any({
          description:
            'A list containing all events related to a deployment. The most recent events are displayed first.',
        }),
      ]),
    ),
    PercentageComplete: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description: 'The percentage of targets for which the deployment is available.',
        }),
      ]),
    ),
    StartedAt: Type.Optional(
      Type.Intersect([
        Iso8601DateTimeSchema,
        Type.Any({ description: 'The time the deployment started.' }),
      ]),
    ),
    CompletedAt: Type.Optional(
      Type.Intersect([
        Iso8601DateTimeSchema,
        Type.Any({ description: 'The time the deployment completed. ' }),
      ]),
    ),
    AppliedExtensions: Type.Optional(
      Type.Intersect([
        AppliedExtensionsSchema,
        Type.Any({
          description:
            'A list of extensions that were processed as part of the deployment. The extensions that were previously associated to the configuration profile, environment, or the application when <code>StartDeployment</code> was called.',
        }),
      ]),
    ),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name of the Key Management Service key used to encrypt configuration data. You can encrypt secrets stored in Secrets Manager, Amazon Simple Storage Service (Amazon S3) objects encrypted with SSE-KMS, or secure string parameters stored in Amazon Web Services Systems Manager Parameter Store. ',
        }),
      ]),
    ),
    KmsKeyIdentifier: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({
          description:
            'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Deployment',
    examples: [
      {
        DeploymentDurationInMinutes: 15,
        DeploymentNumber: 2,
        FinalBakeTimeInMinutes: 0,
        GrowthFactor: 25,
        PercentageComplete: 1,
      },
    ],
  },
)

export type Deployment = Static<typeof DeploymentSchema>

export const ApplicationListSchema = Type.Array(ApplicationSchema, { ref: 'ApplicationList' })

export type ApplicationList = Static<typeof ApplicationListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 1, maxLength: 2048 })

export type NextToken = Static<typeof NextTokenSchema>

export const ApplicationsSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ApplicationListSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  {
    ref: 'Applications',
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
  },
)

export type Applications = Static<typeof ApplicationsSchema>

export const ValidatorTypeListSchema = Type.Array(ValidatorTypeSchema, {
  ref: 'ValidatorTypeList',
  minItems: 0,
  maxItems: 2,
})

export type ValidatorTypeList = Static<typeof ValidatorTypeListSchema>

export const ConfigurationProfileSummarySchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The application ID.' })]),
    ),
    Id: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the configuration profile.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        LongNameSchema,
        Type.Any({ description: 'The name of the configuration profile.' }),
      ]),
    ),
    LocationUri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({ description: 'The URI location of the configuration.' }),
      ]),
    ),
    ValidatorTypes: Type.Optional(
      Type.Intersect([
        ValidatorTypeListSchema,
        Type.Any({ description: 'The types of validators in the configuration profile.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ConfigurationProfileTypeSchema,
        Type.Any({
          description:
            '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ConfigurationProfileSummary', description: 'A summary of a configuration profile.' },
)

export type ConfigurationProfileSummary = Static<typeof ConfigurationProfileSummarySchema>

export const ConfigurationProfileSummaryListSchema = Type.Array(ConfigurationProfileSummarySchema, {
  ref: 'ConfigurationProfileSummaryList',
})

export type ConfigurationProfileSummaryList = Static<typeof ConfigurationProfileSummaryListSchema>

export const ConfigurationProfilesSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ConfigurationProfileSummaryListSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfigurationProfiles',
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
  },
)

export type ConfigurationProfiles = Static<typeof ConfigurationProfilesSchema>

export const DeploymentStrategyListSchema = Type.Array(DeploymentStrategySchema, {
  ref: 'DeploymentStrategyList',
})

export type DeploymentStrategyList = Static<typeof DeploymentStrategyListSchema>

export const DeploymentStrategiesSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        DeploymentStrategyListSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeploymentStrategies',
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
  },
)

export type DeploymentStrategies = Static<typeof DeploymentStrategiesSchema>

export const DeploymentSummarySchema = Type.Object(
  {
    DeploymentNumber: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The sequence number of the deployment.' }),
      ]),
    ),
    ConfigurationName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the configuration.' })]),
    ),
    ConfigurationVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the configuration.' }),
      ]),
    ),
    DeploymentDurationInMinutes: Type.Optional(
      Type.Intersect([
        MinutesBetween0And24HoursSchema,
        Type.Any({ description: 'Total amount of time the deployment lasted.' }),
      ]),
    ),
    GrowthType: Type.Optional(
      Type.Intersect([
        GrowthTypeSchema,
        Type.Any({ description: 'The algorithm used to define how percentage grows over time.' }),
      ]),
    ),
    GrowthFactor: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of targets to receive a deployed configuration during each interval.',
        }),
      ]),
    ),
    FinalBakeTimeInMinutes: Type.Optional(
      Type.Intersect([
        MinutesBetween0And24HoursSchema,
        Type.Any({
          description:
            'The amount of time that AppConfig monitors for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        DeploymentStateSchema,
        Type.Any({ description: 'The state of the deployment.' }),
      ]),
    ),
    PercentageComplete: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description: 'The percentage of targets for which the deployment is available.',
        }),
      ]),
    ),
    StartedAt: Type.Optional(
      Type.Intersect([
        Iso8601DateTimeSchema,
        Type.Any({ description: 'Time the deployment started.' }),
      ]),
    ),
    CompletedAt: Type.Optional(
      Type.Intersect([
        Iso8601DateTimeSchema,
        Type.Any({ description: 'Time the deployment completed.' }),
      ]),
    ),
  },
  { ref: 'DeploymentSummary', description: 'Information about the deployment.' },
)

export type DeploymentSummary = Static<typeof DeploymentSummarySchema>

export const DeploymentListSchema = Type.Array(DeploymentSummarySchema, { ref: 'DeploymentList' })

export type DeploymentList = Static<typeof DeploymentListSchema>

export const DeploymentsSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        DeploymentListSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  {
    ref: 'Deployments',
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
  },
)

export type Deployments = Static<typeof DeploymentsSchema>

export const EnvironmentListSchema = Type.Array(EnvironmentSchema, { ref: 'EnvironmentList' })

export type EnvironmentList = Static<typeof EnvironmentListSchema>

export const EnvironmentsSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        EnvironmentListSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  {
    ref: 'Environments',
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
  },
)

export type Environments = Static<typeof EnvironmentsSchema>

export const ExtensionAssociationSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({
          description:
            'The extension association ID. This ID is used to call other <code>ExtensionAssociation</code> API actions such as <code>GetExtensionAssociation</code> or <code>DeleteExtensionAssociation</code>.',
        }),
      ]),
    ),
    ExtensionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The system-generated Amazon Resource Name (ARN) for the extension.',
        }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARNs of applications, configuration profiles, or environments defined in the association.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExtensionAssociationSummary',
    description:
      'Information about an association between an extension and an AppConfig resource such as an application, environment, or configuration profile. Call <code>GetExtensionAssociation</code> to get more information about an association.',
  },
)

export type ExtensionAssociationSummary = Static<typeof ExtensionAssociationSummarySchema>

export const ExtensionAssociationSummariesSchema = Type.Array(ExtensionAssociationSummarySchema, {
  ref: 'ExtensionAssociationSummaries',
})

export type ExtensionAssociationSummaries = Static<typeof ExtensionAssociationSummariesSchema>

export const ExtensionAssociationsSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ExtensionAssociationSummariesSchema,
        Type.Any({
          description:
            'The list of extension associations. Each item represents an extension association to an application, environment, or configuration profile. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ExtensionAssociations' },
)

export type ExtensionAssociations = Static<typeof ExtensionAssociationsSchema>

export const ExtensionSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The system-generated ID of the extension.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The extension name.' })]),
    ),
    VersionNumber: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The extension version number.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The system-generated Amazon Resource Name (ARN) for the extension.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Information about the extension.' }),
      ]),
    ),
  },
  {
    ref: 'ExtensionSummary',
    description:
      'Information about an extension. Call <code>GetExtension</code> to get more information about an extension.',
  },
)

export type ExtensionSummary = Static<typeof ExtensionSummarySchema>

export const ExtensionSummariesSchema = Type.Array(ExtensionSummarySchema, {
  ref: 'ExtensionSummaries',
})

export type ExtensionSummaries = Static<typeof ExtensionSummariesSchema>

export const ExtensionsSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ExtensionSummariesSchema,
        Type.Any({
          description:
            'The list of available extensions. The list includes Amazon Web Services authored and user-created extensions.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'Extensions' },
)

export type Extensions = Static<typeof ExtensionsSchema>

export const StringWithLengthBetween1And255Schema = Type.String({
  ref: 'StringWithLengthBetween1And255',
  minLength: 1,
  maxLength: 255,
})

export type StringWithLengthBetween1And255 = Static<typeof StringWithLengthBetween1And255Schema>

export const VersionLabelSchema = Type.String({
  ref: 'VersionLabel',
  pattern: '.*[^0-9].*',
  minLength: 1,
  maxLength: 64,
})

export type VersionLabel = Static<typeof VersionLabelSchema>

export const HostedConfigurationVersionSummarySchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The application ID.' })]),
    ),
    ConfigurationProfileId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The configuration profile ID.' })]),
    ),
    VersionNumber: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The configuration version.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the configuration.' }),
      ]),
    ),
    ContentType: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And255Schema,
        Type.Any({
          description:
            'A standard MIME type describing the format of the configuration content. For more information, see <a href="https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.17">Content-Type</a>.',
        }),
      ]),
    ),
    VersionLabel: Type.Optional(
      Type.Intersect([
        VersionLabelSchema,
        Type.Any({
          description: 'A user-defined label for an AppConfig hosted configuration version.',
        }),
      ]),
    ),
  },
  { ref: 'HostedConfigurationVersionSummary', description: 'Information about the configuration.' },
)

export type HostedConfigurationVersionSummary = Static<
  typeof HostedConfigurationVersionSummarySchema
>

export const HostedConfigurationVersionSummaryListSchema = Type.Array(
  HostedConfigurationVersionSummarySchema,
  { ref: 'HostedConfigurationVersionSummaryList' },
)

export type HostedConfigurationVersionSummaryList = Static<
  typeof HostedConfigurationVersionSummaryListSchema
>

export const HostedConfigurationVersionsSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        HostedConfigurationVersionSummaryListSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  {
    ref: 'HostedConfigurationVersions',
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
  },
)

export type HostedConfigurationVersions = Static<typeof HostedConfigurationVersionsSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 0,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const ResourceTagsSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'Metadata to assign to AppConfig resources. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        }),
      ]),
    ),
  },
  { ref: 'ResourceTags', examples: [{ Tags: { group1: '1' } }] },
)

export type ResourceTags = Static<typeof ResourceTagsSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const ActionPointSchema = Type.Union(
  [
    Type.Literal('PRE_CREATE_HOSTED_CONFIGURATION_VERSION'),
    Type.Literal('PRE_START_DEPLOYMENT'),
    Type.Literal('ON_DEPLOYMENT_START'),
    Type.Literal('ON_DEPLOYMENT_STEP'),
    Type.Literal('ON_DEPLOYMENT_BAKING'),
    Type.Literal('ON_DEPLOYMENT_COMPLETE'),
    Type.Literal('ON_DEPLOYMENT_ROLLED_BACK'),
  ],
  { ref: 'ActionPoint' },
)

export type ActionPoint = Static<typeof ActionPointSchema>

export const CreateApplicationRequestSchema = Type.Object(
  {
    Name: Type.Intersect([NameSchema, Type.Any({ description: 'A name for the application.' })]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the application.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'Metadata to assign to the application. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        }),
      ]),
    ),
  },
  { ref: 'CreateApplicationRequest' },
)

export type CreateApplicationRequest = Static<typeof CreateApplicationRequestSchema>

export const CreateConfigurationProfileRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      LongNameSchema,
      Type.Any({ description: 'A name for the configuration profile.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the configuration profile.' }),
      ]),
    ),
    LocationUri: Type.Intersect([
      UriSchema,
      Type.Any({
        description:
          '<p>A URI to locate the configuration. You can specify the following:</p> <ul> <li> <p>For the AppConfig hosted configuration store and for feature flags, specify <code>hosted</code>.</p> </li> <li> <p>For an Amazon Web Services Systems Manager Parameter Store parameter, specify either the parameter name in the format <code>ssm-parameter://&lt;parameter name&gt;</code> or the ARN.</p> </li> <li> <p>For an Secrets Manager secret, specify the URI in the following format: <code>secrets-manager</code>://&lt;secret name&gt;.</p> </li> <li> <p>For an Amazon S3 object, specify the URI in the following format: <code>s3://&lt;bucket&gt;/&lt;objectKey&gt; </code>. Here is an example: <code>s3://my-bucket/my-app/us-east-1/my-config.json</code> </p> </li> <li> <p>For an SSM document, specify either the document name in the format <code>ssm-document://&lt;document name&gt;</code> or the Amazon Resource Name (ARN).</p> </li> </ul>',
      }),
    ]),
    RetrievalRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.</p> <important> <p>A retrieval role ARN is not required for configurations stored in the AppConfig hosted configuration store. It is required for all other sources that store your configuration. </p> </important>',
        }),
      ]),
    ),
    Validators: Type.Optional(
      Type.Intersect([
        ValidatorListSchema,
        Type.Any({ description: 'A list of methods for validating the configuration.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'Metadata to assign to the configuration profile. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ConfigurationProfileTypeSchema,
        Type.Any({
          description:
            '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateConfigurationProfileRequest' },
)

export type CreateConfigurationProfileRequest = Static<
  typeof CreateConfigurationProfileRequestSchema
>

export const GrowthFactorSchema = Type.Number({ ref: 'GrowthFactor', minimum: 1, maximum: 100 })

export type GrowthFactor = Static<typeof GrowthFactorSchema>

export const CreateDeploymentStrategyRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A name for the deployment strategy.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the deployment strategy.' }),
      ]),
    ),
    DeploymentDurationInMinutes: Type.Intersect([
      MinutesBetween0And24HoursSchema,
      Type.Any({ description: 'Total amount of time for a deployment to last.' }),
    ]),
    FinalBakeTimeInMinutes: Type.Optional(
      Type.Intersect([
        MinutesBetween0And24HoursSchema,
        Type.Any({
          description:
            'Specifies the amount of time AppConfig monitors for Amazon CloudWatch alarms after the configuration has been deployed to 100% of its targets, before considering the deployment to be complete. If an alarm is triggered during this time, AppConfig rolls back the deployment. You must configure permissions for AppConfig to roll back based on CloudWatch alarms. For more information, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/getting-started-with-appconfig-cloudwatch-alarms-permissions.html">Configuring permissions for rollback based on Amazon CloudWatch alarms</a> in the <i>AppConfig User Guide</i>.',
        }),
      ]),
    ),
    GrowthFactor: Type.Intersect([
      GrowthFactorSchema,
      Type.Any({
        description:
          'The percentage of targets to receive a deployed configuration during each interval.',
      }),
    ]),
    GrowthType: Type.Optional(
      Type.Intersect([
        GrowthTypeSchema,
        Type.Any({
          description:
            '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by dividing the total number of targets by the value specified for <code>Step percentage</code>. For example, a linear deployment that uses a <code>Step percentage</code> of 10 deploys the configuration to 10 percent of the hosts. After those deployments are complete, the system deploys the configuration to the next 10 percent. This continues until 100% of the targets have successfully received the configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
        }),
      ]),
    ),
    ReplicateTo: Type.Optional(
      Type.Intersect([
        ReplicateToSchema,
        Type.Any({
          description: 'Save the deployment strategy to a Systems Manager (SSM) document.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'Metadata to assign to the deployment strategy. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDeploymentStrategyRequest' },
)

export type CreateDeploymentStrategyRequest = Static<typeof CreateDeploymentStrategyRequestSchema>

export const CreateEnvironmentRequestSchema = Type.Object(
  {
    Name: Type.Intersect([NameSchema, Type.Any({ description: 'A name for the environment.' })]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the environment.' }),
      ]),
    ),
    Monitors: Type.Optional(
      Type.Intersect([
        MonitorListSchema,
        Type.Any({
          description: 'Amazon CloudWatch alarms to monitor during the deployment process.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'Metadata to assign to the environment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        }),
      ]),
    ),
  },
  { ref: 'CreateEnvironmentRequest' },
)

export type CreateEnvironmentRequest = Static<typeof CreateEnvironmentRequestSchema>

export const CreateExtensionAssociationRequestSchema = Type.Object(
  {
    ExtensionIdentifier: Type.Intersect([
      IdentifierSchema,
      Type.Any({
        description: 'The name, the ID, or the Amazon Resource Name (ARN) of the extension.',
      }),
    ]),
    ExtensionVersionNumber: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
        }),
      ]),
    ),
    ResourceIdentifier: Type.Intersect([
      IdentifierSchema,
      Type.Any({
        description: 'The ARN of an application, configuration profile, or environment.',
      }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        ParameterValueMapSchema,
        Type.Any({
          description:
            'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateExtensionAssociationRequest' },
)

export type CreateExtensionAssociationRequest = Static<
  typeof CreateExtensionAssociationRequestSchema
>

export const CreateExtensionRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Information about the extension.' }),
      ]),
    ),
    Actions: Type.Intersect([
      ActionsMapSchema,
      Type.Any({ description: 'The actions defined in the extension.' }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        ParameterMapSchema,
        Type.Any({
          description:
            'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'Adds one or more tags for the specified extension. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateExtensionRequest' },
)

export type CreateExtensionRequest = Static<typeof CreateExtensionRequestSchema>

export const CreateHostedConfigurationVersionRequestSchema = Type.Object(
  {
    Content: Type.Intersect([
      BlobSchema,
      Type.Any({ description: 'The content of the configuration or the configuration data.' }),
    ]),
  },
  { ref: 'CreateHostedConfigurationVersionRequest' },
)

export type CreateHostedConfigurationVersionRequest = Static<
  typeof CreateHostedConfigurationVersionRequestSchema
>

export const DeleteApplicationRequestSchema = Type.Object({}, { ref: 'DeleteApplicationRequest' })

export type DeleteApplicationRequest = Static<typeof DeleteApplicationRequestSchema>

export const DeleteConfigurationProfileRequestSchema = Type.Object(
  {},
  { ref: 'DeleteConfigurationProfileRequest' },
)

export type DeleteConfigurationProfileRequest = Static<
  typeof DeleteConfigurationProfileRequestSchema
>

export const DeploymentStrategyIdSchema = Type.String({
  ref: 'DeploymentStrategyId',
  pattern: '(^[a-z0-9]{4,7}$|^AppConfig\\.[A-Za-z0-9]{9,40}$)',
})

export type DeploymentStrategyId = Static<typeof DeploymentStrategyIdSchema>

export const DeleteDeploymentStrategyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteDeploymentStrategyRequest' },
)

export type DeleteDeploymentStrategyRequest = Static<typeof DeleteDeploymentStrategyRequestSchema>

export const DeleteEnvironmentRequestSchema = Type.Object({}, { ref: 'DeleteEnvironmentRequest' })

export type DeleteEnvironmentRequest = Static<typeof DeleteEnvironmentRequestSchema>

export const DeleteExtensionAssociationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteExtensionAssociationRequest' },
)

export type DeleteExtensionAssociationRequest = Static<
  typeof DeleteExtensionAssociationRequestSchema
>

export const DeleteExtensionRequestSchema = Type.Object({}, { ref: 'DeleteExtensionRequest' })

export type DeleteExtensionRequest = Static<typeof DeleteExtensionRequestSchema>

export const DeleteHostedConfigurationVersionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteHostedConfigurationVersionRequest' },
)

export type DeleteHostedConfigurationVersionRequest = Static<
  typeof DeleteHostedConfigurationVersionRequestSchema
>

export const GetApplicationRequestSchema = Type.Object({}, { ref: 'GetApplicationRequest' })

export type GetApplicationRequest = Static<typeof GetApplicationRequestSchema>

export const GetConfigurationProfileRequestSchema = Type.Object(
  {},
  { ref: 'GetConfigurationProfileRequest' },
)

export type GetConfigurationProfileRequest = Static<typeof GetConfigurationProfileRequestSchema>

export const StringWithLengthBetween1And64Schema = Type.String({
  ref: 'StringWithLengthBetween1And64',
  minLength: 1,
  maxLength: 64,
})

export type StringWithLengthBetween1And64 = Static<typeof StringWithLengthBetween1And64Schema>

export const GetConfigurationRequestSchema = Type.Object({}, { ref: 'GetConfigurationRequest' })

export type GetConfigurationRequest = Static<typeof GetConfigurationRequestSchema>

export const GetDeploymentRequestSchema = Type.Object({}, { ref: 'GetDeploymentRequest' })

export type GetDeploymentRequest = Static<typeof GetDeploymentRequestSchema>

export const GetDeploymentStrategyRequestSchema = Type.Object(
  {},
  { ref: 'GetDeploymentStrategyRequest' },
)

export type GetDeploymentStrategyRequest = Static<typeof GetDeploymentStrategyRequestSchema>

export const GetEnvironmentRequestSchema = Type.Object({}, { ref: 'GetEnvironmentRequest' })

export type GetEnvironmentRequest = Static<typeof GetEnvironmentRequestSchema>

export const GetExtensionAssociationRequestSchema = Type.Object(
  {},
  { ref: 'GetExtensionAssociationRequest' },
)

export type GetExtensionAssociationRequest = Static<typeof GetExtensionAssociationRequestSchema>

export const GetExtensionRequestSchema = Type.Object({}, { ref: 'GetExtensionRequest' })

export type GetExtensionRequest = Static<typeof GetExtensionRequestSchema>

export const GetHostedConfigurationVersionRequestSchema = Type.Object(
  {},
  { ref: 'GetHostedConfigurationVersionRequest' },
)

export type GetHostedConfigurationVersionRequest = Static<
  typeof GetHostedConfigurationVersionRequestSchema
>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 50 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListApplicationsRequestSchema = Type.Object({}, { ref: 'ListApplicationsRequest' })

export type ListApplicationsRequest = Static<typeof ListApplicationsRequestSchema>

export const ListConfigurationProfilesRequestSchema = Type.Object(
  {},
  { ref: 'ListConfigurationProfilesRequest' },
)

export type ListConfigurationProfilesRequest = Static<typeof ListConfigurationProfilesRequestSchema>

export const ListDeploymentStrategiesRequestSchema = Type.Object(
  {},
  { ref: 'ListDeploymentStrategiesRequest' },
)

export type ListDeploymentStrategiesRequest = Static<typeof ListDeploymentStrategiesRequestSchema>

export const ListDeploymentsRequestSchema = Type.Object({}, { ref: 'ListDeploymentsRequest' })

export type ListDeploymentsRequest = Static<typeof ListDeploymentsRequestSchema>

export const ListEnvironmentsRequestSchema = Type.Object({}, { ref: 'ListEnvironmentsRequest' })

export type ListEnvironmentsRequest = Static<typeof ListEnvironmentsRequestSchema>

export const ListExtensionAssociationsRequestSchema = Type.Object(
  {},
  { ref: 'ListExtensionAssociationsRequest' },
)

export type ListExtensionAssociationsRequest = Static<typeof ListExtensionAssociationsRequestSchema>

export const QueryNameSchema = Type.String({ ref: 'QueryName', minLength: 1, maxLength: 64 })

export type QueryName = Static<typeof QueryNameSchema>

export const ListExtensionsRequestSchema = Type.Object({}, { ref: 'ListExtensionsRequest' })

export type ListExtensionsRequest = Static<typeof ListExtensionsRequestSchema>

export const ListHostedConfigurationVersionsRequestSchema = Type.Object(
  {},
  { ref: 'ListHostedConfigurationVersionsRequest' },
)

export type ListHostedConfigurationVersionsRequest = Static<
  typeof ListHostedConfigurationVersionsRequestSchema
>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const StartDeploymentRequestSchema = Type.Object(
  {
    DeploymentStrategyId: Type.Intersect([
      DeploymentStrategyIdSchema,
      Type.Any({ description: 'The deployment strategy ID.' }),
    ]),
    ConfigurationProfileId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The configuration profile ID.' }),
    ]),
    ConfigurationVersion: Type.Intersect([
      VersionSchema,
      Type.Any({
        description:
          'The configuration version to deploy. If deploying an AppConfig hosted configuration version, you can specify either the version number or version label.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the deployment.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'Metadata to assign to the deployment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        }),
      ]),
    ),
    KmsKeyIdentifier: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({
          description:
            'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
        }),
      ]),
    ),
  },
  { ref: 'StartDeploymentRequest' },
)

export type StartDeploymentRequest = Static<typeof StartDeploymentRequestSchema>

export const StopDeploymentRequestSchema = Type.Object({}, { ref: 'StopDeploymentRequest' })

export type StopDeploymentRequest = Static<typeof StopDeploymentRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          'The key-value string map. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the application.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the application.' }),
      ]),
    ),
  },
  { ref: 'UpdateApplicationRequest' },
)

export type UpdateApplicationRequest = Static<typeof UpdateApplicationRequestSchema>

export const UpdateConfigurationProfileRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the configuration profile.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the configuration profile.' }),
      ]),
    ),
    RetrievalRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
        }),
      ]),
    ),
    Validators: Type.Optional(
      Type.Intersect([
        ValidatorListSchema,
        Type.Any({ description: 'A list of methods for validating the configuration.' }),
      ]),
    ),
  },
  { ref: 'UpdateConfigurationProfileRequest' },
)

export type UpdateConfigurationProfileRequest = Static<
  typeof UpdateConfigurationProfileRequestSchema
>

export const UpdateDeploymentStrategyRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the deployment strategy.' }),
      ]),
    ),
    DeploymentDurationInMinutes: Type.Optional(
      Type.Intersect([
        MinutesBetween0And24HoursSchema,
        Type.Any({ description: 'Total amount of time for a deployment to last.' }),
      ]),
    ),
    FinalBakeTimeInMinutes: Type.Optional(
      Type.Intersect([
        MinutesBetween0And24HoursSchema,
        Type.Any({
          description:
            'The amount of time that AppConfig monitors for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
        }),
      ]),
    ),
    GrowthFactor: Type.Optional(
      Type.Intersect([
        GrowthFactorSchema,
        Type.Any({
          description:
            'The percentage of targets to receive a deployed configuration during each interval.',
        }),
      ]),
    ),
    GrowthType: Type.Optional(
      Type.Intersect([
        GrowthTypeSchema,
        Type.Any({
          description:
            '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by increments of the growth factor evenly distributed over the deployment time. For example, a linear deployment that uses a growth factor of 20 initially makes the configuration available to 20 percent of the targets. After 1/5th of the deployment time has passed, the system updates the percentage to 40 percent. This continues until 100% of the targets are set to receive the deployed configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDeploymentStrategyRequest' },
)

export type UpdateDeploymentStrategyRequest = Static<typeof UpdateDeploymentStrategyRequestSchema>

export const UpdateEnvironmentRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the environment.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the environment.' }),
      ]),
    ),
    Monitors: Type.Optional(
      Type.Intersect([
        MonitorListSchema,
        Type.Any({
          description: 'Amazon CloudWatch alarms to monitor during the deployment process.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateEnvironmentRequest' },
)

export type UpdateEnvironmentRequest = Static<typeof UpdateEnvironmentRequestSchema>

export const UpdateExtensionAssociationRequestSchema = Type.Object(
  {
    Parameters: Type.Optional(
      Type.Intersect([
        ParameterValueMapSchema,
        Type.Any({ description: 'The parameter names and values defined in the extension.' }),
      ]),
    ),
  },
  { ref: 'UpdateExtensionAssociationRequest' },
)

export type UpdateExtensionAssociationRequest = Static<
  typeof UpdateExtensionAssociationRequestSchema
>

export const UpdateExtensionRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Information about the extension.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        ActionsMapSchema,
        Type.Any({ description: 'The actions defined in the extension.' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParameterMapSchema,
        Type.Any({
          description: 'One or more parameters for the actions called by the extension.',
        }),
      ]),
    ),
    VersionNumber: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The extension version number.' })]),
    ),
  },
  { ref: 'UpdateExtensionRequest' },
)

export type UpdateExtensionRequest = Static<typeof UpdateExtensionRequestSchema>

export const ValidateConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'ValidateConfigurationRequest' },
)

export type ValidateConfigurationRequest = Static<typeof ValidateConfigurationRequestSchema>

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
