import { t } from 'elysia'

export const IdSchema = t.String({ pattern: '[a-z0-9]{4,7}' })

export const NameSchema = t.String({ minLength: 1, maxLength: 64 })

export const DescriptionSchema = t.String({ minLength: 0, maxLength: 1024 })

export const ApplicationSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  {
    example: {
      Description: 'An application used for creating an example.',
      Id: '339ohji',
      Name: 'Example-Application',
    },
  },
)

export const TagValueSchema = t.String({ maxLength: 256 })

export const BadRequestExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const LongNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const UriSchema = t.String({ minLength: 1, maxLength: 2048 })

export const RoleArnSchema = t.String({
  pattern: '^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\\d{12}:role[/].*)$',
  minLength: 20,
  maxLength: 2048,
})

export const ValidatorTypeSchema = t.UnionEnum(['JSON_SCHEMA', 'LAMBDA'], { default: undefined })

export const StringWithLengthBetween0And32768Schema = t.String({ minLength: 0, maxLength: 32768 })

export const ValidatorSchema = t.Object(
  {
    Type: t.Intersect([ValidatorTypeSchema, t.Unknown()]),
    Content: t.Intersect([StringWithLengthBetween0And32768Schema, t.Unknown()]),
  },
  {
    description:
      'A validator provides a syntactic or semantic check to ensure the configuration that you want to deploy functions as intended. To validate your application configuration data, you provide a schema or an Amazon Web Services Lambda function that runs against the configuration. The configuration deployment or update can only proceed when the configuration data is valid.',
  },
)

export const ValidatorListSchema = t.Array(ValidatorSchema, { minItems: 0, maxItems: 2 })

export const ConfigurationProfileTypeSchema = t.String({ pattern: '^[a-zA-Z\\.]+' })

export const ConfigurationProfileSchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([LongNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    LocationUri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    RetrievalRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    Validators: t.Optional(t.Intersect([ValidatorListSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ConfigurationProfileTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ApplicationId: '339ohji',
      Description: 'Configuration profile used for examples.',
      Id: 'ur8hx2f',
      LocationUri: 'ssm-parameter://Example-Parameter',
      Name: 'Example-Configuration-Profile',
      RetrievalRoleArn: 'arn:aws:iam::111122223333:role/Example-App-Config-Role',
    },
  },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const MinutesBetween0And24HoursSchema = t.Integer({ minimum: 0, maximum: 1440 })

export const GrowthTypeSchema = t.UnionEnum(['LINEAR', 'EXPONENTIAL'], { default: undefined })

export const PercentageSchema = t.Number({ format: 'float', minimum: 1, maximum: 100 })

export const ReplicateToSchema = t.UnionEnum(['NONE', 'SSM_DOCUMENT'], { default: undefined })

export const DeploymentStrategySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DeploymentDurationInMinutes: t.Optional(
      t.Intersect([MinutesBetween0And24HoursSchema, t.Unknown()]),
    ),
    GrowthType: t.Optional(t.Intersect([GrowthTypeSchema, t.Unknown()])),
    GrowthFactor: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    FinalBakeTimeInMinutes: t.Optional(t.Intersect([MinutesBetween0And24HoursSchema, t.Unknown()])),
    ReplicateTo: t.Optional(t.Intersect([ReplicateToSchema, t.Unknown()])),
  },
  {
    example: {
      DeploymentDurationInMinutes: 15,
      FinalBakeTimeInMinutes: 20,
      GrowthFactor: 25,
      GrowthType: 'LINEAR',
      Id: '1225qzk',
      Name: 'Example-Deployment',
      ReplicateTo: 'SSM_DOCUMENT',
    },
  },
)

export const EnvironmentStateSchema = t.UnionEnum(
  ['READY_FOR_DEPLOYMENT', 'DEPLOYING', 'ROLLING_BACK', 'ROLLED_BACK'],
  { default: undefined },
)

export const StringWithLengthBetween1And2048Schema = t.String({ minLength: 1, maxLength: 2048 })

export const MonitorSchema = t.Object(
  {
    AlarmArn: t.Intersect([StringWithLengthBetween1And2048Schema, t.Unknown()]),
    AlarmRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { description: 'Amazon CloudWatch alarms to monitor during the deployment process.' },
)

export const MonitorListSchema = t.Array(MonitorSchema, { minItems: 0, maxItems: 5 })

export const EnvironmentSchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([EnvironmentStateSchema, t.Unknown()])),
    Monitors: t.Optional(t.Intersect([MonitorListSchema, t.Unknown()])),
  },
  {
    example: {
      ApplicationId: '339ohji',
      Description: 'An environment for examples.',
      Id: '54j1r29',
      Name: 'Example-Environment',
      State: 'ROLLED_BACK',
    },
  },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ArnSchema = t.String({
  pattern:
    'arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1})?:(\\d{12})?:[a-zA-Z0-9-_/:.]+',
  minLength: 20,
  maxLength: 2048,
})

export const ActionSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Uri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An action defines the tasks that the extension performs during the AppConfig workflow. Each action includes an action point such as <code>ON_CREATE_HOSTED_CONFIGURATION</code>, <code>PRE_DEPLOYMENT</code>, or <code>ON_DEPLOYMENT</code>. Each action also includes a name, a URI to an Lambda function, and an Amazon Resource Name (ARN) for an Identity and Access Management assume role. You specify the name, URI, and ARN for each <i>action point</i> defined in the extension. You can specify the following actions for an extension:</p> <ul> <li> <p> <code>PRE_CREATE_HOSTED_CONFIGURATION_VERSION</code> </p> </li> <li> <p> <code>PRE_START_DEPLOYMENT</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_START</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_STEP</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_BAKING</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_COMPLETE</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_ROLLED_BACK</code> </p> </li> </ul>',
  },
)

export const ActionListSchema = t.Array(ActionSchema, { minItems: 1, maxItems: 1 })

export const ActionsMapSchema = t.Record(t.String(), ActionListSchema, {
  minProperties: 1,
  maxProperties: 5,
})

export const BooleanSchema = t.Boolean()

export const ParameterSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Required: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'A value such as an Amazon Resource Name (ARN) or an Amazon Simple Notification Service topic entered in an extension when invoked. Parameter values are specified in an extension association. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
  },
)

export const ParameterMapSchema = t.Record(t.String(), ParameterSchema, {
  minProperties: 1,
  maxProperties: 5,
})

export const ExtensionSchema = t.Object({
  Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  VersionNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  Actions: t.Optional(t.Intersect([ActionsMapSchema, t.Unknown()])),
  Parameters: t.Optional(t.Intersect([ParameterMapSchema, t.Unknown()])),
})

export const ConflictExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const IdentifierSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ParameterValueMapSchema = t.Record(t.String(), StringWithLengthBetween1And2048Schema, {
  minProperties: 0,
  maxProperties: 5,
})

export const ExtensionAssociationSchema = t.Object({
  Id: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
  ExtensionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Parameters: t.Optional(t.Intersect([ParameterValueMapSchema, t.Unknown()])),
  ExtensionVersionNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
})

export const BlobSchema = t.String()

export const HostedConfigurationVersionSchema = t.Object(
  { Content: t.Optional(t.Intersect([BlobSchema, t.Unknown()])) },
  {
    example: {
      ApplicationId: '339ohji',
      ConfigurationProfileId: 'ur8hx2f',
      ContentType: 'application/json',
      VersionNumber: 1,
    },
  },
)

export const PayloadTooLargeExceptionSchema = t.Unknown()

export const ConfigurationSchema = t.Object(
  { Content: t.Optional(t.Intersect([BlobSchema, t.Unknown()])) },
  { example: { ConfigurationVersion: '1', ContentType: 'application/octet-stream' } },
)

export const VersionSchema = t.String({ minLength: 1, maxLength: 1024 })

export const DeploymentStateSchema = t.UnionEnum(
  ['BAKING', 'VALIDATING', 'DEPLOYING', 'COMPLETE', 'ROLLING_BACK', 'ROLLED_BACK'],
  { default: undefined },
)

export const DeploymentEventTypeSchema = t.UnionEnum(
  [
    'PERCENTAGE_UPDATED',
    'ROLLBACK_STARTED',
    'ROLLBACK_COMPLETED',
    'BAKE_TIME_STARTED',
    'DEPLOYMENT_STARTED',
    'DEPLOYMENT_COMPLETED',
  ],
  { default: undefined },
)

export const TriggeredBySchema = t.UnionEnum(
  ['USER', 'APPCONFIG', 'CLOUDWATCH_ALARM', 'INTERNAL_ERROR'],
  { default: undefined },
)

export const StringSchema = t.String()

export const ActionInvocationSchema = t.Object(
  {
    ExtensionIdentifier: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    ActionName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Uri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InvocationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  },
  { description: 'An extension that was invoked as part of a deployment event.' },
)

export const ActionInvocationsSchema = t.Array(ActionInvocationSchema)

export const Iso8601DateTimeSchema = t.Date()

export const DeploymentEventSchema = t.Object(
  {
    EventType: t.Optional(t.Intersect([DeploymentEventTypeSchema, t.Unknown()])),
    TriggeredBy: t.Optional(t.Intersect([TriggeredBySchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ActionInvocations: t.Optional(t.Intersect([ActionInvocationsSchema, t.Unknown()])),
    OccurredAt: t.Optional(t.Intersect([Iso8601DateTimeSchema, t.Unknown()])),
  },
  { description: 'An object that describes a deployment event.' },
)

export const DeploymentEventsSchema = t.Array(DeploymentEventSchema)

export const AppliedExtensionSchema = t.Object(
  {
    ExtensionId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ExtensionAssociationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    VersionNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParameterValueMapSchema, t.Unknown()])),
  },
  { description: 'An extension that was invoked during a deployment.' },
)

export const AppliedExtensionsSchema = t.Array(AppliedExtensionSchema)

export const DeploymentSchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    EnvironmentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    DeploymentStrategyId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ConfigurationProfileId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    DeploymentNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ConfigurationName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    ConfigurationLocationUri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    ConfigurationVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DeploymentDurationInMinutes: t.Optional(
      t.Intersect([MinutesBetween0And24HoursSchema, t.Unknown()]),
    ),
    GrowthType: t.Optional(t.Intersect([GrowthTypeSchema, t.Unknown()])),
    GrowthFactor: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    FinalBakeTimeInMinutes: t.Optional(t.Intersect([MinutesBetween0And24HoursSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([DeploymentStateSchema, t.Unknown()])),
    EventLog: t.Optional(t.Intersect([DeploymentEventsSchema, t.Unknown()])),
    PercentageComplete: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    StartedAt: t.Optional(t.Intersect([Iso8601DateTimeSchema, t.Unknown()])),
    CompletedAt: t.Optional(t.Intersect([Iso8601DateTimeSchema, t.Unknown()])),
    AppliedExtensions: t.Optional(t.Intersect([AppliedExtensionsSchema, t.Unknown()])),
    KmsKeyArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    KmsKeyIdentifier: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
  },
  {
    example: {
      DeploymentDurationInMinutes: 15,
      DeploymentNumber: 2,
      FinalBakeTimeInMinutes: 0,
      GrowthFactor: 25,
      PercentageComplete: 1,
    },
  },
)

export const ApplicationListSchema = t.Array(ApplicationSchema)

export const NextTokenSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ApplicationsSchema = t.Object(
  {
    Items: t.Optional(t.Intersect([ApplicationListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Items: [
        {
          Description: 'An application used for creating an example.',
          Id: '339ohji',
          Name: 'test-application',
        },
        { Id: 'rwalwu7', Name: 'Test-Application' },
      ],
    },
  },
)

export const ValidatorTypeListSchema = t.Array(ValidatorTypeSchema, { minItems: 0, maxItems: 2 })

export const ConfigurationProfileSummarySchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([LongNameSchema, t.Unknown()])),
    LocationUri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    ValidatorTypes: t.Optional(t.Intersect([ValidatorTypeListSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ConfigurationProfileTypeSchema, t.Unknown()])),
  },
  { description: 'A summary of a configuration profile.' },
)

export const ConfigurationProfileSummaryListSchema = t.Array(ConfigurationProfileSummarySchema)

export const ConfigurationProfilesSchema = t.Object(
  {
    Items: t.Optional(t.Intersect([ConfigurationProfileSummaryListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Items: [
        {
          ApplicationId: '339ohji',
          Id: 'ur8hx2f',
          LocationUri: 'ssm-parameter://Example-Parameter',
          Name: 'Example-Configuration-Profile',
        },
      ],
    },
  },
)

export const DeploymentStrategyListSchema = t.Array(DeploymentStrategySchema)

export const DeploymentStrategiesSchema = t.Object(
  {
    Items: t.Optional(t.Intersect([DeploymentStrategyListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const DeploymentSummarySchema = t.Object(
  {
    DeploymentNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ConfigurationName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    ConfigurationVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    DeploymentDurationInMinutes: t.Optional(
      t.Intersect([MinutesBetween0And24HoursSchema, t.Unknown()]),
    ),
    GrowthType: t.Optional(t.Intersect([GrowthTypeSchema, t.Unknown()])),
    GrowthFactor: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    FinalBakeTimeInMinutes: t.Optional(t.Intersect([MinutesBetween0And24HoursSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([DeploymentStateSchema, t.Unknown()])),
    PercentageComplete: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    StartedAt: t.Optional(t.Intersect([Iso8601DateTimeSchema, t.Unknown()])),
    CompletedAt: t.Optional(t.Intersect([Iso8601DateTimeSchema, t.Unknown()])),
  },
  { description: 'Information about the deployment.' },
)

export const DeploymentListSchema = t.Array(DeploymentSummarySchema)

export const DeploymentsSchema = t.Object(
  {
    Items: t.Optional(t.Intersect([DeploymentListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const EnvironmentListSchema = t.Array(EnvironmentSchema)

export const EnvironmentsSchema = t.Object(
  {
    Items: t.Optional(t.Intersect([EnvironmentListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Items: [
        {
          ApplicationId: '339ohji',
          Id: '54j1r29',
          Name: 'Example-Environment',
          State: 'READY_FOR_DEPLOYMENT',
        },
      ],
    },
  },
)

export const ExtensionAssociationSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    ExtensionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an association between an extension and an AppConfig resource such as an application, environment, or configuration profile. Call <code>GetExtensionAssociation</code> to get more information about an association.',
  },
)

export const ExtensionAssociationSummariesSchema = t.Array(ExtensionAssociationSummarySchema)

export const ExtensionAssociationsSchema = t.Object({
  Items: t.Optional(t.Intersect([ExtensionAssociationSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ExtensionSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    VersionNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an extension. Call <code>GetExtension</code> to get more information about an extension.',
  },
)

export const ExtensionSummariesSchema = t.Array(ExtensionSummarySchema)

export const ExtensionsSchema = t.Object({
  Items: t.Optional(t.Intersect([ExtensionSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const StringWithLengthBetween1And255Schema = t.String({ minLength: 1, maxLength: 255 })

export const VersionLabelSchema = t.String({ pattern: '.*[^0-9].*', minLength: 1, maxLength: 64 })

export const HostedConfigurationVersionSummarySchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ConfigurationProfileId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    VersionNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ContentType: t.Optional(t.Intersect([StringWithLengthBetween1And255Schema, t.Unknown()])),
    VersionLabel: t.Optional(t.Intersect([VersionLabelSchema, t.Unknown()])),
  },
  { description: 'Information about the configuration.' },
)

export const HostedConfigurationVersionSummaryListSchema = t.Array(
  HostedConfigurationVersionSummarySchema,
)

export const HostedConfigurationVersionsSchema = t.Object(
  {
    Items: t.Optional(t.Intersect([HostedConfigurationVersionSummaryListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Items: [
        {
          ApplicationId: '339ohji',
          ConfigurationProfileId: 'ur8hx2f',
          ContentType: 'application/json',
          VersionNumber: 1,
        },
      ],
    },
  },
)

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const ResourceTagsSchema = t.Object(
  { Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])) },
  { example: { Tags: { group1: '1' } } },
)

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const ActionPointSchema = t.UnionEnum(
  [
    'PRE_CREATE_HOSTED_CONFIGURATION_VERSION',
    'PRE_START_DEPLOYMENT',
    'ON_DEPLOYMENT_START',
    'ON_DEPLOYMENT_STEP',
    'ON_DEPLOYMENT_BAKING',
    'ON_DEPLOYMENT_COMPLETE',
    'ON_DEPLOYMENT_ROLLED_BACK',
  ],
  { default: undefined },
)

export const CreateApplicationRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateApplicationRequest' },
)

export const CreateConfigurationProfileRequestSchema = t.Object(
  {
    Name: t.Intersect([LongNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    LocationUri: t.Intersect([UriSchema, t.Unknown()]),
    RetrievalRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    Validators: t.Optional(t.Intersect([ValidatorListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ConfigurationProfileTypeSchema, t.Unknown()])),
  },
  { title: 'CreateConfigurationProfileRequest' },
)

export const GrowthFactorSchema = t.Number({ format: 'float', minimum: 1, maximum: 100 })

export const CreateDeploymentStrategyRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DeploymentDurationInMinutes: t.Intersect([MinutesBetween0And24HoursSchema, t.Unknown()]),
    FinalBakeTimeInMinutes: t.Optional(t.Intersect([MinutesBetween0And24HoursSchema, t.Unknown()])),
    GrowthFactor: t.Intersect([GrowthFactorSchema, t.Unknown()]),
    GrowthType: t.Optional(t.Intersect([GrowthTypeSchema, t.Unknown()])),
    ReplicateTo: t.Optional(t.Intersect([ReplicateToSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateDeploymentStrategyRequest' },
)

export const CreateEnvironmentRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Monitors: t.Optional(t.Intersect([MonitorListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateEnvironmentRequest' },
)

export const CreateExtensionAssociationRequestSchema = t.Object(
  {
    ExtensionIdentifier: t.Intersect([IdentifierSchema, t.Unknown()]),
    ExtensionVersionNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ResourceIdentifier: t.Intersect([IdentifierSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([ParameterValueMapSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateExtensionAssociationRequest' },
)

export const CreateExtensionRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Actions: t.Intersect([ActionsMapSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([ParameterMapSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateExtensionRequest' },
)

export const CreateHostedConfigurationVersionRequestSchema = t.Object(
  { Content: t.Intersect([BlobSchema, t.Unknown()]) },
  { title: 'CreateHostedConfigurationVersionRequest' },
)

export const DeleteApplicationRequestSchema = t.Object({}, { title: 'DeleteApplicationRequest' })

export const DeleteConfigurationProfileRequestSchema = t.Object(
  {},
  { title: 'DeleteConfigurationProfileRequest' },
)

export const DeploymentStrategyIdSchema = t.String({
  pattern: '(^[a-z0-9]{4,7}$|^AppConfig\\.[A-Za-z0-9]{9,40}$)',
})

export const DeleteDeploymentStrategyRequestSchema = t.Object(
  {},
  { title: 'DeleteDeploymentStrategyRequest' },
)

export const DeleteEnvironmentRequestSchema = t.Object({}, { title: 'DeleteEnvironmentRequest' })

export const DeleteExtensionAssociationRequestSchema = t.Object(
  {},
  { title: 'DeleteExtensionAssociationRequest' },
)

export const DeleteExtensionRequestSchema = t.Object({}, { title: 'DeleteExtensionRequest' })

export const DeleteHostedConfigurationVersionRequestSchema = t.Object(
  {},
  { title: 'DeleteHostedConfigurationVersionRequest' },
)

export const GetApplicationRequestSchema = t.Object({}, { title: 'GetApplicationRequest' })

export const GetConfigurationProfileRequestSchema = t.Object(
  {},
  { title: 'GetConfigurationProfileRequest' },
)

export const StringWithLengthBetween1And64Schema = t.String({ minLength: 1, maxLength: 64 })

export const GetConfigurationRequestSchema = t.Object({}, { title: 'GetConfigurationRequest' })

export const GetDeploymentRequestSchema = t.Object({}, { title: 'GetDeploymentRequest' })

export const GetDeploymentStrategyRequestSchema = t.Object(
  {},
  { title: 'GetDeploymentStrategyRequest' },
)

export const GetEnvironmentRequestSchema = t.Object({}, { title: 'GetEnvironmentRequest' })

export const GetExtensionAssociationRequestSchema = t.Object(
  {},
  { title: 'GetExtensionAssociationRequest' },
)

export const GetExtensionRequestSchema = t.Object({}, { title: 'GetExtensionRequest' })

export const GetHostedConfigurationVersionRequestSchema = t.Object(
  {},
  { title: 'GetHostedConfigurationVersionRequest' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListApplicationsRequestSchema = t.Object({}, { title: 'ListApplicationsRequest' })

export const ListConfigurationProfilesRequestSchema = t.Object(
  {},
  { title: 'ListConfigurationProfilesRequest' },
)

export const ListDeploymentStrategiesRequestSchema = t.Object(
  {},
  { title: 'ListDeploymentStrategiesRequest' },
)

export const ListDeploymentsRequestSchema = t.Object({}, { title: 'ListDeploymentsRequest' })

export const ListEnvironmentsRequestSchema = t.Object({}, { title: 'ListEnvironmentsRequest' })

export const ListExtensionAssociationsRequestSchema = t.Object(
  {},
  { title: 'ListExtensionAssociationsRequest' },
)

export const QueryNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const ListExtensionsRequestSchema = t.Object({}, { title: 'ListExtensionsRequest' })

export const ListHostedConfigurationVersionsRequestSchema = t.Object(
  {},
  { title: 'ListHostedConfigurationVersionsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const StartDeploymentRequestSchema = t.Object(
  {
    DeploymentStrategyId: t.Intersect([DeploymentStrategyIdSchema, t.Unknown()]),
    ConfigurationProfileId: t.Intersect([IdSchema, t.Unknown()]),
    ConfigurationVersion: t.Intersect([VersionSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    KmsKeyIdentifier: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
  },
  { title: 'StartDeploymentRequest' },
)

export const StopDeploymentRequestSchema = t.Object({}, { title: 'StopDeploymentRequest' })

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateApplicationRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateApplicationRequest' },
)

export const UpdateConfigurationProfileRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    RetrievalRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    Validators: t.Optional(t.Intersect([ValidatorListSchema, t.Unknown()])),
  },
  { title: 'UpdateConfigurationProfileRequest' },
)

export const UpdateDeploymentStrategyRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DeploymentDurationInMinutes: t.Optional(
      t.Intersect([MinutesBetween0And24HoursSchema, t.Unknown()]),
    ),
    FinalBakeTimeInMinutes: t.Optional(t.Intersect([MinutesBetween0And24HoursSchema, t.Unknown()])),
    GrowthFactor: t.Optional(t.Intersect([GrowthFactorSchema, t.Unknown()])),
    GrowthType: t.Optional(t.Intersect([GrowthTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateDeploymentStrategyRequest' },
)

export const UpdateEnvironmentRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Monitors: t.Optional(t.Intersect([MonitorListSchema, t.Unknown()])),
  },
  { title: 'UpdateEnvironmentRequest' },
)

export const UpdateExtensionAssociationRequestSchema = t.Object(
  { Parameters: t.Optional(t.Intersect([ParameterValueMapSchema, t.Unknown()])) },
  { title: 'UpdateExtensionAssociationRequest' },
)

export const UpdateExtensionRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([ActionsMapSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParameterMapSchema, t.Unknown()])),
    VersionNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'UpdateExtensionRequest' },
)

export const ValidateConfigurationRequestSchema = t.Object(
  {},
  { title: 'ValidateConfigurationRequest' },
)
