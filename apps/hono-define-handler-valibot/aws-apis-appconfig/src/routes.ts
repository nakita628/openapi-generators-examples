import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const IdSchema = v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/))

export type Id = v.InferOutput<typeof IdSchema>

export const NameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type Name = v.InferOutput<typeof NameSchema>

export const DescriptionSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const ApplicationSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([IdSchema, v.pipe(v.any(), v.description('The application ID.'))]),
      Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The application name.'))]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the application.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        Description: 'An application used for creating an example.',
        Id: '339ohji',
        Name: 'Example-Application',
      },
    ],
  }),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const LongNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type LongName = v.InferOutput<typeof LongNameSchema>

export const UriSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type Uri = v.InferOutput<typeof UriSchema>

export const RoleArnSchema = v.pipe(
  v.string(),
  v.regex(/^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const ValidatorTypeSchema = v.picklist(['JSON_SCHEMA', 'LAMBDA'])

export type ValidatorType = v.InferOutput<typeof ValidatorTypeSchema>

export const StringWithLengthBetween0And32768Schema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(32768),
)

export type StringWithLengthBetween0And32768 = v.InferOutput<
  typeof StringWithLengthBetween0And32768Schema
>

export const ValidatorSchema = v.pipe(
  v.object({
    Type: v.intersect([
      ValidatorTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'AppConfig supports validators of type <code>JSON_SCHEMA</code> and <code>LAMBDA</code> ',
        ),
      ),
    ]),
    Content: v.intersect([
      StringWithLengthBetween0And32768Schema,
      v.pipe(
        v.any(),
        v.description(
          'Either the JSON Schema content or the Amazon Resource Name (ARN) of an Lambda function.',
        ),
      ),
    ]),
  }),
  v.description(
    'A validator provides a syntactic or semantic check to ensure the configuration that you want to deploy functions as intended. To validate your application configuration data, you provide a schema or an Amazon Web Services Lambda function that runs against the configuration. The configuration deployment or update can only proceed when the configuration data is valid.',
  ),
)

export type Validator = v.InferOutput<typeof ValidatorSchema>

export const ValidatorListSchema = v.pipe(v.array(ValidatorSchema), v.minLength(0), v.maxLength(2))

export type ValidatorList = v.InferOutput<typeof ValidatorListSchema>

export const ConfigurationProfileTypeSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z\.]+/))

export type ConfigurationProfileType = v.InferOutput<typeof ConfigurationProfileTypeSchema>

export const ConfigurationProfileSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The application ID.'))]),
      Id: v.intersect([IdSchema, v.pipe(v.any(), v.description('The configuration profile ID.'))]),
      Name: v.intersect([
        LongNameSchema,
        v.pipe(v.any(), v.description('The name of the configuration profile.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The configuration profile description.')),
      ]),
      LocationUri: v.intersect([
        UriSchema,
        v.pipe(v.any(), v.description('The URI location of the configuration.')),
      ]),
      RetrievalRoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
          ),
        ),
      ]),
      Validators: v.intersect([
        ValidatorListSchema,
        v.pipe(v.any(), v.description('A list of methods for validating the configuration.')),
      ]),
      Type: v.intersect([
        ConfigurationProfileTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ConfigurationProfile = v.InferOutput<typeof ConfigurationProfileSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const MinutesBetween0And24HoursSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(1440),
)

export type MinutesBetween0And24Hours = v.InferOutput<typeof MinutesBetween0And24HoursSchema>

export const GrowthTypeSchema = v.picklist(['LINEAR', 'EXPONENTIAL'])

export type GrowthType = v.InferOutput<typeof GrowthTypeSchema>

export const PercentageSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
  v.minValue(1),
  v.maxValue(100),
)

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const ReplicateToSchema = v.picklist(['NONE', 'SSM_DOCUMENT'])

export type ReplicateTo = v.InferOutput<typeof ReplicateToSchema>

export const DeploymentStrategySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([IdSchema, v.pipe(v.any(), v.description('The deployment strategy ID.'))]),
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the deployment strategy.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the deployment strategy.')),
      ]),
      DeploymentDurationInMinutes: v.intersect([
        MinutesBetween0And24HoursSchema,
        v.pipe(v.any(), v.description('Total amount of time the deployment lasted.')),
      ]),
      GrowthType: v.intersect([
        GrowthTypeSchema,
        v.pipe(
          v.any(),
          v.description('The algorithm used to define how percentage grew over time.'),
        ),
      ]),
      GrowthFactor: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of targets that received a deployed configuration during each interval.',
          ),
        ),
      ]),
      FinalBakeTimeInMinutes: v.intersect([
        MinutesBetween0And24HoursSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time that AppConfig monitored for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
          ),
        ),
      ]),
      ReplicateTo: v.intersect([
        ReplicateToSchema,
        v.pipe(
          v.any(),
          v.description('Save the deployment strategy to a Systems Manager (SSM) document.'),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DeploymentStrategy = v.InferOutput<typeof DeploymentStrategySchema>

export const EnvironmentStateSchema = v.picklist([
  'READY_FOR_DEPLOYMENT',
  'DEPLOYING',
  'ROLLING_BACK',
  'ROLLED_BACK',
])

export type EnvironmentState = v.InferOutput<typeof EnvironmentStateSchema>

export const StringWithLengthBetween1And2048Schema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type StringWithLengthBetween1And2048 = v.InferOutput<
  typeof StringWithLengthBetween1And2048Schema
>

export const MonitorSchema = v.pipe(
  v.object({
    AlarmArn: v.intersect([
      StringWithLengthBetween1And2048Schema,
      v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the Amazon CloudWatch alarm.')),
    ]),
    AlarmRoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of an Identity and Access Management (IAM) role for AppConfig to monitor <code>AlarmArn</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Amazon CloudWatch alarms to monitor during the deployment process.'),
)

export type Monitor = v.InferOutput<typeof MonitorSchema>

export const MonitorListSchema = v.pipe(v.array(MonitorSchema), v.minLength(0), v.maxLength(5))

export type MonitorList = v.InferOutput<typeof MonitorListSchema>

export const EnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The application ID.'))]),
      Id: v.intersect([IdSchema, v.pipe(v.any(), v.description('The environment ID.'))]),
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the environment.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the environment.')),
      ]),
      State: v.intersect([
        EnvironmentStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The state of the environment. An environment can be in one of the following states: <code>READY_FOR_DEPLOYMENT</code>, <code>DEPLOYING</code>, <code>ROLLING_BACK</code>, or <code>ROLLED_BACK</code> ',
          ),
        ),
      ]),
      Monitors: v.intersect([
        MonitorListSchema,
        v.pipe(v.any(), v.description('Amazon CloudWatch alarms monitored during the deployment.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        ApplicationId: '339ohji',
        Description: 'An environment for examples.',
        Id: '54j1r29',
        Name: 'Example-Environment',
        State: 'ROLLED_BACK',
      },
    ],
  }),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
  ),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const ActionSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The action name.'))]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('Information about the action.')),
      ]),
      Uri: v.intersect([
        UriSchema,
        v.pipe(
          v.any(),
          v.description(
            'The extension URI associated to the action point in the extension definition. The URI can be an Amazon Resource Name (ARN) for one of the following: an Lambda function, an Amazon Simple Queue Service queue, an Amazon Simple Notification Service topic, or the Amazon EventBridge default event bus.',
          ),
        ),
      ]),
      RoleArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) for an Identity and Access Management assume role.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>An action defines the tasks that the extension performs during the AppConfig workflow. Each action includes an action point such as <code>ON_CREATE_HOSTED_CONFIGURATION</code>, <code>PRE_DEPLOYMENT</code>, or <code>ON_DEPLOYMENT</code>. Each action also includes a name, a URI to an Lambda function, and an Amazon Resource Name (ARN) for an Identity and Access Management assume role. You specify the name, URI, and ARN for each <i>action point</i> defined in the extension. You can specify the following actions for an extension:</p> <ul> <li> <p> <code>PRE_CREATE_HOSTED_CONFIGURATION_VERSION</code> </p> </li> <li> <p> <code>PRE_START_DEPLOYMENT</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_START</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_STEP</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_BAKING</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_COMPLETE</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_ROLLED_BACK</code> </p> </li> </ul>',
  ),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const ActionListSchema = v.pipe(v.array(ActionSchema), v.length(1))

export type ActionList = v.InferOutput<typeof ActionListSchema>

export const ActionsMapSchema = v.record(v.string(), ActionListSchema)

export type ActionsMap = v.InferOutput<typeof ActionsMapSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ParameterSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('Information about the parameter.')),
      ]),
      Required: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A parameter value must be specified in the extension association.'),
        ),
      ]),
    }),
  ),
  v.description(
    'A value such as an Amazon Resource Name (ARN) or an Amazon Simple Notification Service topic entered in an extension when invoked. Parameter values are specified in an extension association. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
  ),
)

export type Parameter = v.InferOutput<typeof ParameterSchema>

export const ParameterMapSchema = v.record(v.string(), ParameterSchema)

export type ParameterMap = v.InferOutput<typeof ParameterMapSchema>

export const ExtensionSchema = v.partial(
  v.object({
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The system-generated ID of the extension.')),
    ]),
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The extension name.'))]),
    VersionNumber: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The extension version number.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The system-generated Amazon Resource Name (ARN) for the extension.'),
      ),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('Information about the extension.')),
    ]),
    Actions: v.intersect([
      ActionsMapSchema,
      v.pipe(v.any(), v.description('The actions defined in the extension.')),
    ]),
    Parameters: v.intersect([
      ParameterMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
        ),
      ),
    ]),
  }),
)

export type Extension = v.InferOutput<typeof ExtensionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const IdentifierSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const ParameterValueMapSchema = v.record(v.string(), StringWithLengthBetween1And2048Schema)

export type ParameterValueMap = v.InferOutput<typeof ParameterValueMapSchema>

export const ExtensionAssociationSchema = v.partial(
  v.object({
    Id: v.intersect([
      IdentifierSchema,
      v.pipe(v.any(), v.description('The system-generated ID for the association.')),
    ]),
    ExtensionArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the extension defined in the association.')),
    ]),
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARNs of applications, configuration profiles, or environments defined in the association.',
        ),
      ),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The system-generated Amazon Resource Name (ARN) for the extension.'),
      ),
    ]),
    Parameters: v.intersect([
      ParameterValueMapSchema,
      v.pipe(v.any(), v.description('The parameter names and values defined in the association.')),
    ]),
    ExtensionVersionNumber: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('The version number for the extension defined in the association.'),
      ),
    ]),
  }),
)

export type ExtensionAssociation = v.InferOutput<typeof ExtensionAssociationSchema>

export const BlobSchema = v.string()

export type Blob = v.InferOutput<typeof BlobSchema>

export const HostedConfigurationVersionSchema = v.pipe(
  v.partial(
    v.object({
      Content: v.intersect([
        BlobSchema,
        v.pipe(
          v.any(),
          v.description('The content of the configuration or the configuration data.'),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        ApplicationId: '339ohji',
        ConfigurationProfileId: 'ur8hx2f',
        ContentType: 'application/json',
        VersionNumber: 1,
      },
    ],
  }),
)

export type HostedConfigurationVersion = v.InferOutput<typeof HostedConfigurationVersionSchema>

export const PayloadTooLargeExceptionSchema = v.any()

export type PayloadTooLargeException = v.InferOutput<typeof PayloadTooLargeExceptionSchema>

export const ConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Content: v.intersect([
        BlobSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The content of the configuration or the configuration data.</p> <important> <p>The <code>Content</code> attribute only contains data if the system finds new or updated configuration data. If there is no new or updated data and <code>ClientConfigurationVersion</code> matches the version of the current configuration, AppConfig returns a <code>204 No Content</code> HTTP response code and the <code>Content</code> value will be empty.</p> </important>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [{ ConfigurationVersion: '1', ContentType: 'application/octet-stream' }],
  }),
)

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

export const VersionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type Version = v.InferOutput<typeof VersionSchema>

export const DeploymentStateSchema = v.picklist([
  'BAKING',
  'VALIDATING',
  'DEPLOYING',
  'COMPLETE',
  'ROLLING_BACK',
  'ROLLED_BACK',
])

export type DeploymentState = v.InferOutput<typeof DeploymentStateSchema>

export const DeploymentEventTypeSchema = v.picklist([
  'PERCENTAGE_UPDATED',
  'ROLLBACK_STARTED',
  'ROLLBACK_COMPLETED',
  'BAKE_TIME_STARTED',
  'DEPLOYMENT_STARTED',
  'DEPLOYMENT_COMPLETED',
])

export type DeploymentEventType = v.InferOutput<typeof DeploymentEventTypeSchema>

export const TriggeredBySchema = v.picklist([
  'USER',
  'APPCONFIG',
  'CLOUDWATCH_ALARM',
  'INTERNAL_ERROR',
])

export type TriggeredBy = v.InferOutput<typeof TriggeredBySchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const ActionInvocationSchema = v.pipe(
  v.partial(
    v.object({
      ExtensionIdentifier: v.intersect([
        IdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The name, the ID, or the Amazon Resource Name (ARN) of the extension.'),
        ),
      ]),
      ActionName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the action.')),
      ]),
      Uri: v.intersect([
        UriSchema,
        v.pipe(
          v.any(),
          v.description(
            'The extension URI associated to the action point in the extension definition. The URI can be an Amazon Resource Name (ARN) for one of the following: an Lambda function, an Amazon Simple Queue Service queue, an Amazon Simple Notification Service topic, or the Amazon EventBridge default event bus.',
          ),
        ),
      ]),
      RoleArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) for an Identity and Access Management assume role.',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The error message when an extension invocation fails.')),
      ]),
      ErrorCode: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The error code when an extension invocation fails.')),
      ]),
      InvocationId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('A system-generated ID for this invocation.')),
      ]),
    }),
  ),
  v.description('An extension that was invoked as part of a deployment event.'),
)

export type ActionInvocation = v.InferOutput<typeof ActionInvocationSchema>

export const ActionInvocationsSchema = v.array(ActionInvocationSchema)

export type ActionInvocations = v.InferOutput<typeof ActionInvocationsSchema>

export const Iso8601DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Iso8601DateTime = v.InferOutput<typeof Iso8601DateTimeSchema>

export const DeploymentEventSchema = v.pipe(
  v.partial(
    v.object({
      EventType: v.intersect([
        DeploymentEventTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of deployment event. Deployment event types include the start, stop, or completion of a deployment; a percentage update; the start or stop of a bake period; and the start or completion of a rollback.',
          ),
        ),
      ]),
      TriggeredBy: v.intersect([
        TriggeredBySchema,
        v.pipe(
          v.any(),
          v.description(
            'The entity that triggered the deployment event. Events can be triggered by a user, AppConfig, an Amazon CloudWatch alarm, or an internal error.',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the deployment event. Descriptions include, but are not limited to, the user account or the Amazon CloudWatch alarm ARN that initiated a rollback, the percentage of hosts that received the deployment, or in the case of an internal error, a recommendation to attempt a new deployment.',
          ),
        ),
      ]),
      ActionInvocations: v.intersect([
        ActionInvocationsSchema,
        v.pipe(
          v.any(),
          v.description('The list of extensions that were invoked as part of the deployment.'),
        ),
      ]),
      OccurredAt: v.intersect([
        Iso8601DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time the event occurred.')),
      ]),
    }),
  ),
  v.description('An object that describes a deployment event.'),
)

export type DeploymentEvent = v.InferOutput<typeof DeploymentEventSchema>

export const DeploymentEventsSchema = v.array(DeploymentEventSchema)

export type DeploymentEvents = v.InferOutput<typeof DeploymentEventsSchema>

export const AppliedExtensionSchema = v.pipe(
  v.partial(
    v.object({
      ExtensionId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The system-generated ID of the extension.')),
      ]),
      ExtensionAssociationId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The system-generated ID for the association.')),
      ]),
      VersionNumber: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The extension version number.')),
      ]),
      Parameters: v.intersect([
        ParameterValueMapSchema,
        v.pipe(
          v.any(),
          v.description('One or more parameters for the actions called by the extension.'),
        ),
      ]),
    }),
  ),
  v.description('An extension that was invoked during a deployment.'),
)

export type AppliedExtension = v.InferOutput<typeof AppliedExtensionSchema>

export const AppliedExtensionsSchema = v.array(AppliedExtensionSchema)

export type AppliedExtensions = v.InferOutput<typeof AppliedExtensionsSchema>

export const DeploymentSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The ID of the application that was deployed.')),
      ]),
      EnvironmentId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The ID of the environment that was deployed.')),
      ]),
      DeploymentStrategyId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The ID of the deployment strategy that was deployed.')),
      ]),
      ConfigurationProfileId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The ID of the configuration profile that was deployed.')),
      ]),
      DeploymentNumber: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The sequence number of the deployment.')),
      ]),
      ConfigurationName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the configuration.')),
      ]),
      ConfigurationLocationUri: v.intersect([
        UriSchema,
        v.pipe(
          v.any(),
          v.description('Information about the source location of the configuration.'),
        ),
      ]),
      ConfigurationVersion: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The configuration version that was deployed.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the deployment.')),
      ]),
      DeploymentDurationInMinutes: v.intersect([
        MinutesBetween0And24HoursSchema,
        v.pipe(v.any(), v.description('Total amount of time the deployment lasted.')),
      ]),
      GrowthType: v.intersect([
        GrowthTypeSchema,
        v.pipe(
          v.any(),
          v.description('The algorithm used to define how percentage grew over time.'),
        ),
      ]),
      GrowthFactor: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of targets to receive a deployed configuration during each interval.',
          ),
        ),
      ]),
      FinalBakeTimeInMinutes: v.intersect([
        MinutesBetween0And24HoursSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time that AppConfig monitored for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
          ),
        ),
      ]),
      State: v.intersect([
        DeploymentStateSchema,
        v.pipe(v.any(), v.description('The state of the deployment.')),
      ]),
      EventLog: v.intersect([
        DeploymentEventsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list containing all events related to a deployment. The most recent events are displayed first.',
          ),
        ),
      ]),
      PercentageComplete: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description('The percentage of targets for which the deployment is available.'),
        ),
      ]),
      StartedAt: v.intersect([
        Iso8601DateTimeSchema,
        v.pipe(v.any(), v.description('The time the deployment started.')),
      ]),
      CompletedAt: v.intersect([
        Iso8601DateTimeSchema,
        v.pipe(v.any(), v.description('The time the deployment completed. ')),
      ]),
      AppliedExtensions: v.intersect([
        AppliedExtensionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of extensions that were processed as part of the deployment. The extensions that were previously associated to the configuration profile, environment, or the application when <code>StartDeployment</code> was called.',
          ),
        ),
      ]),
      KmsKeyArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name of the Key Management Service key used to encrypt configuration data. You can encrypt secrets stored in Secrets Manager, Amazon Simple Storage Service (Amazon S3) objects encrypted with SSE-KMS, or secure string parameters stored in Amazon Web Services Systems Manager Parameter Store. ',
          ),
        ),
      ]),
      KmsKeyIdentifier: v.intersect([
        IdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        DeploymentDurationInMinutes: 15,
        DeploymentNumber: 2,
        FinalBakeTimeInMinutes: 0,
        GrowthFactor: 25,
        PercentageComplete: 1,
      },
    ],
  }),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const ApplicationListSchema = v.array(ApplicationSchema)

export type ApplicationList = v.InferOutput<typeof ApplicationListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ApplicationsSchema = v.pipe(
  v.partial(
    v.object({
      Items: v.intersect([
        ApplicationListSchema,
        v.pipe(v.any(), v.description('The elements from this collection.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of items to return. Use this token to get the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type Applications = v.InferOutput<typeof ApplicationsSchema>

export const ValidatorTypeListSchema = v.pipe(
  v.array(ValidatorTypeSchema),
  v.minLength(0),
  v.maxLength(2),
)

export type ValidatorTypeList = v.InferOutput<typeof ValidatorTypeListSchema>

export const ConfigurationProfileSummarySchema = v.pipe(
  v.partial(
    v.object({
      ApplicationId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The application ID.'))]),
      Id: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The ID of the configuration profile.')),
      ]),
      Name: v.intersect([
        LongNameSchema,
        v.pipe(v.any(), v.description('The name of the configuration profile.')),
      ]),
      LocationUri: v.intersect([
        UriSchema,
        v.pipe(v.any(), v.description('The URI location of the configuration.')),
      ]),
      ValidatorTypes: v.intersect([
        ValidatorTypeListSchema,
        v.pipe(v.any(), v.description('The types of validators in the configuration profile.')),
      ]),
      Type: v.intersect([
        ConfigurationProfileTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('A summary of a configuration profile.'),
)

export type ConfigurationProfileSummary = v.InferOutput<typeof ConfigurationProfileSummarySchema>

export const ConfigurationProfileSummaryListSchema = v.array(ConfigurationProfileSummarySchema)

export type ConfigurationProfileSummaryList = v.InferOutput<
  typeof ConfigurationProfileSummaryListSchema
>

export const ConfigurationProfilesSchema = v.pipe(
  v.partial(
    v.object({
      Items: v.intersect([
        ConfigurationProfileSummaryListSchema,
        v.pipe(v.any(), v.description('The elements from this collection.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of items to return. Use this token to get the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ConfigurationProfiles = v.InferOutput<typeof ConfigurationProfilesSchema>

export const DeploymentStrategyListSchema = v.array(DeploymentStrategySchema)

export type DeploymentStrategyList = v.InferOutput<typeof DeploymentStrategyListSchema>

export const DeploymentStrategiesSchema = v.pipe(
  v.partial(
    v.object({
      Items: v.intersect([
        DeploymentStrategyListSchema,
        v.pipe(v.any(), v.description('The elements from this collection.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of items to return. Use this token to get the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DeploymentStrategies = v.InferOutput<typeof DeploymentStrategiesSchema>

export const DeploymentSummarySchema = v.pipe(
  v.partial(
    v.object({
      DeploymentNumber: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The sequence number of the deployment.')),
      ]),
      ConfigurationName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the configuration.')),
      ]),
      ConfigurationVersion: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The version of the configuration.')),
      ]),
      DeploymentDurationInMinutes: v.intersect([
        MinutesBetween0And24HoursSchema,
        v.pipe(v.any(), v.description('Total amount of time the deployment lasted.')),
      ]),
      GrowthType: v.intersect([
        GrowthTypeSchema,
        v.pipe(
          v.any(),
          v.description('The algorithm used to define how percentage grows over time.'),
        ),
      ]),
      GrowthFactor: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of targets to receive a deployed configuration during each interval.',
          ),
        ),
      ]),
      FinalBakeTimeInMinutes: v.intersect([
        MinutesBetween0And24HoursSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time that AppConfig monitors for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
          ),
        ),
      ]),
      State: v.intersect([
        DeploymentStateSchema,
        v.pipe(v.any(), v.description('The state of the deployment.')),
      ]),
      PercentageComplete: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description('The percentage of targets for which the deployment is available.'),
        ),
      ]),
      StartedAt: v.intersect([
        Iso8601DateTimeSchema,
        v.pipe(v.any(), v.description('Time the deployment started.')),
      ]),
      CompletedAt: v.intersect([
        Iso8601DateTimeSchema,
        v.pipe(v.any(), v.description('Time the deployment completed.')),
      ]),
    }),
  ),
  v.description('Information about the deployment.'),
)

export type DeploymentSummary = v.InferOutput<typeof DeploymentSummarySchema>

export const DeploymentListSchema = v.array(DeploymentSummarySchema)

export type DeploymentList = v.InferOutput<typeof DeploymentListSchema>

export const DeploymentsSchema = v.pipe(
  v.partial(
    v.object({
      Items: v.intersect([
        DeploymentListSchema,
        v.pipe(v.any(), v.description('The elements from this collection.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of items to return. Use this token to get the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type Deployments = v.InferOutput<typeof DeploymentsSchema>

export const EnvironmentListSchema = v.array(EnvironmentSchema)

export type EnvironmentList = v.InferOutput<typeof EnvironmentListSchema>

export const EnvironmentsSchema = v.pipe(
  v.partial(
    v.object({
      Items: v.intersect([
        EnvironmentListSchema,
        v.pipe(v.any(), v.description('The elements from this collection.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of items to return. Use this token to get the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type Environments = v.InferOutput<typeof EnvironmentsSchema>

export const ExtensionAssociationSummarySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        IdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'The extension association ID. This ID is used to call other <code>ExtensionAssociation</code> API actions such as <code>GetExtensionAssociation</code> or <code>DeleteExtensionAssociation</code>.',
          ),
        ),
      ]),
      ExtensionArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The system-generated Amazon Resource Name (ARN) for the extension.'),
        ),
      ]),
      ResourceArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARNs of applications, configuration profiles, or environments defined in the association.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about an association between an extension and an AppConfig resource such as an application, environment, or configuration profile. Call <code>GetExtensionAssociation</code> to get more information about an association.',
  ),
)

export type ExtensionAssociationSummary = v.InferOutput<typeof ExtensionAssociationSummarySchema>

export const ExtensionAssociationSummariesSchema = v.array(ExtensionAssociationSummarySchema)

export type ExtensionAssociationSummaries = v.InferOutput<
  typeof ExtensionAssociationSummariesSchema
>

export const ExtensionAssociationsSchema = v.partial(
  v.object({
    Items: v.intersect([
      ExtensionAssociationSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of extension associations. Each item represents an extension association to an application, environment, or configuration profile. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ExtensionAssociations = v.InferOutput<typeof ExtensionAssociationsSchema>

export const ExtensionSummarySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The system-generated ID of the extension.')),
      ]),
      Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The extension name.'))]),
      VersionNumber: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The extension version number.')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The system-generated Amazon Resource Name (ARN) for the extension.'),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('Information about the extension.')),
      ]),
    }),
  ),
  v.description(
    'Information about an extension. Call <code>GetExtension</code> to get more information about an extension.',
  ),
)

export type ExtensionSummary = v.InferOutput<typeof ExtensionSummarySchema>

export const ExtensionSummariesSchema = v.array(ExtensionSummarySchema)

export type ExtensionSummaries = v.InferOutput<typeof ExtensionSummariesSchema>

export const ExtensionsSchema = v.partial(
  v.object({
    Items: v.intersect([
      ExtensionSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of available extensions. The list includes Amazon Web Services authored and user-created extensions.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. Use this token to get the next set of results.',
        ),
      ),
    ]),
  }),
)

export type Extensions = v.InferOutput<typeof ExtensionsSchema>

export const StringWithLengthBetween1And255Schema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type StringWithLengthBetween1And255 = v.InferOutput<
  typeof StringWithLengthBetween1And255Schema
>

export const VersionLabelSchema = v.pipe(
  v.string(),
  v.regex(/.*[^0-9].*/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type VersionLabel = v.InferOutput<typeof VersionLabelSchema>

export const HostedConfigurationVersionSummarySchema = v.pipe(
  v.partial(
    v.object({
      ApplicationId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The application ID.'))]),
      ConfigurationProfileId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The configuration profile ID.')),
      ]),
      VersionNumber: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The configuration version.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the configuration.')),
      ]),
      ContentType: v.intersect([
        StringWithLengthBetween1And255Schema,
        v.pipe(
          v.any(),
          v.description(
            'A standard MIME type describing the format of the configuration content. For more information, see <a href="https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.17">Content-Type</a>.',
          ),
        ),
      ]),
      VersionLabel: v.intersect([
        VersionLabelSchema,
        v.pipe(
          v.any(),
          v.description('A user-defined label for an AppConfig hosted configuration version.'),
        ),
      ]),
    }),
  ),
  v.description('Information about the configuration.'),
)

export type HostedConfigurationVersionSummary = v.InferOutput<
  typeof HostedConfigurationVersionSummarySchema
>

export const HostedConfigurationVersionSummaryListSchema = v.array(
  HostedConfigurationVersionSummarySchema,
)

export type HostedConfigurationVersionSummaryList = v.InferOutput<
  typeof HostedConfigurationVersionSummaryListSchema
>

export const HostedConfigurationVersionsSchema = v.pipe(
  v.partial(
    v.object({
      Items: v.intersect([
        HostedConfigurationVersionSummaryListSchema,
        v.pipe(v.any(), v.description('The elements from this collection.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of items to return. Use this token to get the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type HostedConfigurationVersions = v.InferOutput<typeof HostedConfigurationVersionsSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const ResourceTagsSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Metadata to assign to AppConfig resources. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{ Tags: { group1: '1' } }] }),
)

export type ResourceTags = v.InferOutput<typeof ResourceTagsSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const ActionPointSchema = v.picklist([
  'PRE_CREATE_HOSTED_CONFIGURATION_VERSION',
  'PRE_START_DEPLOYMENT',
  'ON_DEPLOYMENT_START',
  'ON_DEPLOYMENT_STEP',
  'ON_DEPLOYMENT_BAKING',
  'ON_DEPLOYMENT_COMPLETE',
  'ON_DEPLOYMENT_ROLLED_BACK',
])

export type ActionPoint = v.InferOutput<typeof ActionPointSchema>

export const CreateApplicationRequestSchema = v.object({
  Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('A name for the application.'))]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the application.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Metadata to assign to the application. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        ),
      ),
    ]),
  ),
})

export type CreateApplicationRequest = v.InferOutput<typeof CreateApplicationRequestSchema>

export const CreateConfigurationProfileRequestSchema = v.object({
  Name: v.intersect([
    LongNameSchema,
    v.pipe(v.any(), v.description('A name for the configuration profile.')),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the configuration profile.')),
    ]),
  ),
  LocationUri: v.intersect([
    UriSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A URI to locate the configuration. You can specify the following:</p> <ul> <li> <p>For the AppConfig hosted configuration store and for feature flags, specify <code>hosted</code>.</p> </li> <li> <p>For an Amazon Web Services Systems Manager Parameter Store parameter, specify either the parameter name in the format <code>ssm-parameter://&lt;parameter name&gt;</code> or the ARN.</p> </li> <li> <p>For an Secrets Manager secret, specify the URI in the following format: <code>secrets-manager</code>://&lt;secret name&gt;.</p> </li> <li> <p>For an Amazon S3 object, specify the URI in the following format: <code>s3://&lt;bucket&gt;/&lt;objectKey&gt; </code>. Here is an example: <code>s3://my-bucket/my-app/us-east-1/my-config.json</code> </p> </li> <li> <p>For an SSM document, specify either the document name in the format <code>ssm-document://&lt;document name&gt;</code> or the Amazon Resource Name (ARN).</p> </li> </ul>',
      ),
    ),
  ]),
  RetrievalRoleArn: v.optional(
    v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.</p> <important> <p>A retrieval role ARN is not required for configurations stored in the AppConfig hosted configuration store. It is required for all other sources that store your configuration. </p> </important>',
        ),
      ),
    ]),
  ),
  Validators: v.optional(
    v.intersect([
      ValidatorListSchema,
      v.pipe(v.any(), v.description('A list of methods for validating the configuration.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Metadata to assign to the configuration profile. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        ),
      ),
    ]),
  ),
  Type: v.optional(
    v.intersect([
      ConfigurationProfileTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
        ),
      ),
    ]),
  ),
})

export type CreateConfigurationProfileRequest = v.InferOutput<
  typeof CreateConfigurationProfileRequestSchema
>

export const GrowthFactorSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
  v.minValue(1),
  v.maxValue(100),
)

export type GrowthFactor = v.InferOutput<typeof GrowthFactorSchema>

export const CreateDeploymentStrategyRequestSchema = v.object({
  Name: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('A name for the deployment strategy.')),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the deployment strategy.')),
    ]),
  ),
  DeploymentDurationInMinutes: v.intersect([
    MinutesBetween0And24HoursSchema,
    v.pipe(v.any(), v.description('Total amount of time for a deployment to last.')),
  ]),
  FinalBakeTimeInMinutes: v.optional(
    v.intersect([
      MinutesBetween0And24HoursSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the amount of time AppConfig monitors for Amazon CloudWatch alarms after the configuration has been deployed to 100% of its targets, before considering the deployment to be complete. If an alarm is triggered during this time, AppConfig rolls back the deployment. You must configure permissions for AppConfig to roll back based on CloudWatch alarms. For more information, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/getting-started-with-appconfig-cloudwatch-alarms-permissions.html">Configuring permissions for rollback based on Amazon CloudWatch alarms</a> in the <i>AppConfig User Guide</i>.',
        ),
      ),
    ]),
  ),
  GrowthFactor: v.intersect([
    GrowthFactorSchema,
    v.pipe(
      v.any(),
      v.description(
        'The percentage of targets to receive a deployed configuration during each interval.',
      ),
    ),
  ]),
  GrowthType: v.optional(
    v.intersect([
      GrowthTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by dividing the total number of targets by the value specified for <code>Step percentage</code>. For example, a linear deployment that uses a <code>Step percentage</code> of 10 deploys the configuration to 10 percent of the hosts. After those deployments are complete, the system deploys the configuration to the next 10 percent. This continues until 100% of the targets have successfully received the configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
        ),
      ),
    ]),
  ),
  ReplicateTo: v.optional(
    v.intersect([
      ReplicateToSchema,
      v.pipe(
        v.any(),
        v.description('Save the deployment strategy to a Systems Manager (SSM) document.'),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Metadata to assign to the deployment strategy. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        ),
      ),
    ]),
  ),
})

export type CreateDeploymentStrategyRequest = v.InferOutput<
  typeof CreateDeploymentStrategyRequestSchema
>

export const CreateEnvironmentRequestSchema = v.object({
  Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('A name for the environment.'))]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the environment.')),
    ]),
  ),
  Monitors: v.optional(
    v.intersect([
      MonitorListSchema,
      v.pipe(
        v.any(),
        v.description('Amazon CloudWatch alarms to monitor during the deployment process.'),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Metadata to assign to the environment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        ),
      ),
    ]),
  ),
})

export type CreateEnvironmentRequest = v.InferOutput<typeof CreateEnvironmentRequestSchema>

export const CreateExtensionAssociationRequestSchema = v.object({
  ExtensionIdentifier: v.intersect([
    IdentifierSchema,
    v.pipe(
      v.any(),
      v.description('The name, the ID, or the Amazon Resource Name (ARN) of the extension.'),
    ),
  ]),
  ExtensionVersionNumber: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
        ),
      ),
    ]),
  ),
  ResourceIdentifier: v.intersect([
    IdentifierSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of an application, configuration profile, or environment.'),
    ),
  ]),
  Parameters: v.optional(
    v.intersect([
      ParameterValueMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
        ),
      ),
    ]),
  ),
})

export type CreateExtensionAssociationRequest = v.InferOutput<
  typeof CreateExtensionAssociationRequestSchema
>

export const CreateExtensionRequestSchema = v.object({
  Name: v.intersect([
    NameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('Information about the extension.')),
    ]),
  ),
  Actions: v.intersect([
    ActionsMapSchema,
    v.pipe(v.any(), v.description('The actions defined in the extension.')),
  ]),
  Parameters: v.optional(
    v.intersect([
      ParameterMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Adds one or more tags for the specified extension. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
        ),
      ),
    ]),
  ),
})

export type CreateExtensionRequest = v.InferOutput<typeof CreateExtensionRequestSchema>

export const CreateHostedConfigurationVersionRequestSchema = v.object({
  Content: v.intersect([
    BlobSchema,
    v.pipe(v.any(), v.description('The content of the configuration or the configuration data.')),
  ]),
})

export type CreateHostedConfigurationVersionRequest = v.InferOutput<
  typeof CreateHostedConfigurationVersionRequestSchema
>

export const DeleteApplicationRequestSchema = v.partial(v.object({}))

export type DeleteApplicationRequest = v.InferOutput<typeof DeleteApplicationRequestSchema>

export const DeleteConfigurationProfileRequestSchema = v.partial(v.object({}))

export type DeleteConfigurationProfileRequest = v.InferOutput<
  typeof DeleteConfigurationProfileRequestSchema
>

export const DeploymentStrategyIdSchema = v.pipe(
  v.string(),
  v.regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
)

export type DeploymentStrategyId = v.InferOutput<typeof DeploymentStrategyIdSchema>

export const DeleteDeploymentStrategyRequestSchema = v.partial(v.object({}))

export type DeleteDeploymentStrategyRequest = v.InferOutput<
  typeof DeleteDeploymentStrategyRequestSchema
>

export const DeleteEnvironmentRequestSchema = v.partial(v.object({}))

export type DeleteEnvironmentRequest = v.InferOutput<typeof DeleteEnvironmentRequestSchema>

export const DeleteExtensionAssociationRequestSchema = v.partial(v.object({}))

export type DeleteExtensionAssociationRequest = v.InferOutput<
  typeof DeleteExtensionAssociationRequestSchema
>

export const DeleteExtensionRequestSchema = v.partial(v.object({}))

export type DeleteExtensionRequest = v.InferOutput<typeof DeleteExtensionRequestSchema>

export const DeleteHostedConfigurationVersionRequestSchema = v.partial(v.object({}))

export type DeleteHostedConfigurationVersionRequest = v.InferOutput<
  typeof DeleteHostedConfigurationVersionRequestSchema
>

export const GetApplicationRequestSchema = v.partial(v.object({}))

export type GetApplicationRequest = v.InferOutput<typeof GetApplicationRequestSchema>

export const GetConfigurationProfileRequestSchema = v.partial(v.object({}))

export type GetConfigurationProfileRequest = v.InferOutput<
  typeof GetConfigurationProfileRequestSchema
>

export const StringWithLengthBetween1And64Schema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type StringWithLengthBetween1And64 = v.InferOutput<
  typeof StringWithLengthBetween1And64Schema
>

export const GetConfigurationRequestSchema = v.partial(v.object({}))

export type GetConfigurationRequest = v.InferOutput<typeof GetConfigurationRequestSchema>

export const GetDeploymentRequestSchema = v.partial(v.object({}))

export type GetDeploymentRequest = v.InferOutput<typeof GetDeploymentRequestSchema>

export const GetDeploymentStrategyRequestSchema = v.partial(v.object({}))

export type GetDeploymentStrategyRequest = v.InferOutput<typeof GetDeploymentStrategyRequestSchema>

export const GetEnvironmentRequestSchema = v.partial(v.object({}))

export type GetEnvironmentRequest = v.InferOutput<typeof GetEnvironmentRequestSchema>

export const GetExtensionAssociationRequestSchema = v.partial(v.object({}))

export type GetExtensionAssociationRequest = v.InferOutput<
  typeof GetExtensionAssociationRequestSchema
>

export const GetExtensionRequestSchema = v.partial(v.object({}))

export type GetExtensionRequest = v.InferOutput<typeof GetExtensionRequestSchema>

export const GetHostedConfigurationVersionRequestSchema = v.partial(v.object({}))

export type GetHostedConfigurationVersionRequest = v.InferOutput<
  typeof GetHostedConfigurationVersionRequestSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListApplicationsRequestSchema = v.partial(v.object({}))

export type ListApplicationsRequest = v.InferOutput<typeof ListApplicationsRequestSchema>

export const ListConfigurationProfilesRequestSchema = v.partial(v.object({}))

export type ListConfigurationProfilesRequest = v.InferOutput<
  typeof ListConfigurationProfilesRequestSchema
>

export const ListDeploymentStrategiesRequestSchema = v.partial(v.object({}))

export type ListDeploymentStrategiesRequest = v.InferOutput<
  typeof ListDeploymentStrategiesRequestSchema
>

export const ListDeploymentsRequestSchema = v.partial(v.object({}))

export type ListDeploymentsRequest = v.InferOutput<typeof ListDeploymentsRequestSchema>

export const ListEnvironmentsRequestSchema = v.partial(v.object({}))

export type ListEnvironmentsRequest = v.InferOutput<typeof ListEnvironmentsRequestSchema>

export const ListExtensionAssociationsRequestSchema = v.partial(v.object({}))

export type ListExtensionAssociationsRequest = v.InferOutput<
  typeof ListExtensionAssociationsRequestSchema
>

export const QueryNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type QueryName = v.InferOutput<typeof QueryNameSchema>

export const ListExtensionsRequestSchema = v.partial(v.object({}))

export type ListExtensionsRequest = v.InferOutput<typeof ListExtensionsRequestSchema>

export const ListHostedConfigurationVersionsRequestSchema = v.partial(v.object({}))

export type ListHostedConfigurationVersionsRequest = v.InferOutput<
  typeof ListHostedConfigurationVersionsRequestSchema
>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const StartDeploymentRequestSchema = v.object({
  DeploymentStrategyId: v.intersect([
    DeploymentStrategyIdSchema,
    v.pipe(v.any(), v.description('The deployment strategy ID.')),
  ]),
  ConfigurationProfileId: v.intersect([
    IdSchema,
    v.pipe(v.any(), v.description('The configuration profile ID.')),
  ]),
  ConfigurationVersion: v.intersect([
    VersionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The configuration version to deploy. If deploying an AppConfig hosted configuration version, you can specify either the version number or version label.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the deployment.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Metadata to assign to the deployment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        ),
      ),
    ]),
  ),
  KmsKeyIdentifier: v.optional(
    v.intersect([
      IdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
        ),
      ),
    ]),
  ),
})

export type StartDeploymentRequest = v.InferOutput<typeof StartDeploymentRequestSchema>

export const StopDeploymentRequestSchema = v.partial(v.object({}))

export type StopDeploymentRequest = v.InferOutput<typeof StopDeploymentRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  Tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'The key-value string map. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = v.partial(
  v.object({
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the application.'))]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the application.')),
    ]),
  }),
)

export type UpdateApplicationRequest = v.InferOutput<typeof UpdateApplicationRequestSchema>

export const UpdateConfigurationProfileRequestSchema = v.partial(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the configuration profile.')),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the configuration profile.')),
    ]),
    RetrievalRoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
        ),
      ),
    ]),
    Validators: v.intersect([
      ValidatorListSchema,
      v.pipe(v.any(), v.description('A list of methods for validating the configuration.')),
    ]),
  }),
)

export type UpdateConfigurationProfileRequest = v.InferOutput<
  typeof UpdateConfigurationProfileRequestSchema
>

export const UpdateDeploymentStrategyRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the deployment strategy.')),
    ]),
    DeploymentDurationInMinutes: v.intersect([
      MinutesBetween0And24HoursSchema,
      v.pipe(v.any(), v.description('Total amount of time for a deployment to last.')),
    ]),
    FinalBakeTimeInMinutes: v.intersect([
      MinutesBetween0And24HoursSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount of time that AppConfig monitors for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
        ),
      ),
    ]),
    GrowthFactor: v.intersect([
      GrowthFactorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The percentage of targets to receive a deployed configuration during each interval.',
        ),
      ),
    ]),
    GrowthType: v.intersect([
      GrowthTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by increments of the growth factor evenly distributed over the deployment time. For example, a linear deployment that uses a growth factor of 20 initially makes the configuration available to 20 percent of the targets. After 1/5th of the deployment time has passed, the system updates the percentage to 40 percent. This continues until 100% of the targets are set to receive the deployed configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
        ),
      ),
    ]),
  }),
)

export type UpdateDeploymentStrategyRequest = v.InferOutput<
  typeof UpdateDeploymentStrategyRequestSchema
>

export const UpdateEnvironmentRequestSchema = v.partial(
  v.object({
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the environment.'))]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the environment.')),
    ]),
    Monitors: v.intersect([
      MonitorListSchema,
      v.pipe(
        v.any(),
        v.description('Amazon CloudWatch alarms to monitor during the deployment process.'),
      ),
    ]),
  }),
)

export type UpdateEnvironmentRequest = v.InferOutput<typeof UpdateEnvironmentRequestSchema>

export const UpdateExtensionAssociationRequestSchema = v.partial(
  v.object({
    Parameters: v.intersect([
      ParameterValueMapSchema,
      v.pipe(v.any(), v.description('The parameter names and values defined in the extension.')),
    ]),
  }),
)

export type UpdateExtensionAssociationRequest = v.InferOutput<
  typeof UpdateExtensionAssociationRequestSchema
>

export const UpdateExtensionRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('Information about the extension.')),
    ]),
    Actions: v.intersect([
      ActionsMapSchema,
      v.pipe(v.any(), v.description('The actions defined in the extension.')),
    ]),
    Parameters: v.intersect([
      ParameterMapSchema,
      v.pipe(
        v.any(),
        v.description('One or more parameters for the actions called by the extension.'),
      ),
    ]),
    VersionNumber: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The extension version number.')),
    ]),
  }),
)

export type UpdateExtensionRequest = v.InferOutput<typeof UpdateExtensionRequestSchema>

export const ValidateConfigurationRequestSchema = v.partial(v.object({}))

export type ValidateConfigurationRequest = v.InferOutput<typeof ValidateConfigurationRequestSchema>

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

export const getApplicationsHandler = defineHandler({
  query: v.partial(
    v.object({
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ApplicationsSchema,
})

export const postApplicationsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('A name for the application.'),
    ),
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
        v.description('A description of the application.'),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'Metadata to assign to the application. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        ),
      ),
    ),
  }),
  response: ApplicationSchema,
})

export const getApplicationsApplicationIdConfigurationprofilesHandler = defineHandler({
  param: v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }),
  query: v.partial(
    v.object({
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      type: v.pipe(v.string(), v.regex(/^[a-zA-Z\.]+/)),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ConfigurationProfilesSchema,
})

export const postApplicationsApplicationIdConfigurationprofilesHandler = defineHandler({
  param: v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('A name for the configuration profile.'),
    ),
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
        v.description('A description of the configuration profile.'),
      ),
    ),
    LocationUri: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      v.description(
        '<p>A URI to locate the configuration. You can specify the following:</p> <ul> <li> <p>For the AppConfig hosted configuration store and for feature flags, specify <code>hosted</code>.</p> </li> <li> <p>For an Amazon Web Services Systems Manager Parameter Store parameter, specify either the parameter name in the format <code>ssm-parameter://&lt;parameter name&gt;</code> or the ARN.</p> </li> <li> <p>For an Secrets Manager secret, specify the URI in the following format: <code>secrets-manager</code>://&lt;secret name&gt;.</p> </li> <li> <p>For an Amazon S3 object, specify the URI in the following format: <code>s3://&lt;bucket&gt;/&lt;objectKey&gt; </code>. Here is an example: <code>s3://my-bucket/my-app/us-east-1/my-config.json</code> </p> </li> <li> <p>For an SSM document, specify either the document name in the format <code>ssm-document://&lt;document name&gt;</code> or the Amazon Resource Name (ARN).</p> </li> </ul>',
      ),
    ),
    RetrievalRoleArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        v.description(
          '<p>The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.</p> <important> <p>A retrieval role ARN is not required for configurations stored in the AppConfig hosted configuration store. It is required for all other sources that store your configuration. </p> </important>',
        ),
      ),
    ),
    Validators: v.optional(
      v.pipe(
        v.pipe(v.array(ValidatorSchema), v.minLength(0), v.maxLength(2)),
        v.description('A list of methods for validating the configuration.'),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'Metadata to assign to the configuration profile. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        ),
      ),
    ),
    Type: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z\.]+/)),
        v.description(
          '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
        ),
      ),
    ),
  }),
  response: ConfigurationProfileSchema,
})

export const getApplicationsApplicationIdEnvironmentsHandler = defineHandler({
  param: v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }),
  query: v.partial(
    v.object({
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: EnvironmentsSchema,
})

export const postApplicationsApplicationIdEnvironmentsHandler = defineHandler({
  param: v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('A name for the environment.'),
    ),
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
        v.description('A description of the environment.'),
      ),
    ),
    Monitors: v.optional(
      v.pipe(
        v.pipe(v.array(MonitorSchema), v.minLength(0), v.maxLength(5)),
        v.description('Amazon CloudWatch alarms to monitor during the deployment process.'),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'Metadata to assign to the environment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        ),
      ),
    ),
  }),
  response: EnvironmentSchema,
})

export const postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsContentTypeHandler =
  defineHandler({
    param: v.object({
      ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
    }),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
      'content-type': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      'latest-version-number': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      versionlabel: v.optional(
        v.pipe(v.string(), v.regex(/.*[^0-9].*/), v.minCodePoints(1), v.maxCodePoints(64)),
      ),
    }),
    json: v.object({
      Content: v.pipe(
        v.string(),
        v.description('The content of the configuration or the configuration data.'),
      ),
    }),
    response: HostedConfigurationVersionSchema,
  })

export const getApplicationsApplicationIdHandler = defineHandler({
  param: v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ApplicationSchema,
})

export const deleteApplicationsApplicationIdHandler = defineHandler({
  param: v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const patchApplicationsApplicationIdHandler = defineHandler({
  param: v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The name of the application.'),
      ),
      Description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
        v.description('A description of the application.'),
      ),
    }),
  ),
  response: ApplicationSchema,
})

export const getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHandler =
  defineHandler({
    param: v.object({
      ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: ConfigurationProfileSchema,
  })

export const deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHandler =
  defineHandler({
    param: v.object({
      ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  })

export const patchApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHandler =
  defineHandler({
    param: v.object({
      ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    json: v.partial(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The name of the configuration profile.'),
        ),
        Description: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
          v.description('A description of the configuration profile.'),
        ),
        RetrievalRoleArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(2048),
          ),
          v.description(
            'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
          ),
        ),
        Validators: v.pipe(
          v.pipe(v.array(ValidatorSchema), v.minLength(0), v.maxLength(2)),
          v.description('A list of methods for validating the configuration.'),
        ),
      }),
    ),
    response: ConfigurationProfileSchema,
  })

export const getApplicationsApplicationIdEnvironmentsEnvironmentIdHandler = defineHandler({
  param: v.object({
    ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
    EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: EnvironmentSchema,
})

export const deleteApplicationsApplicationIdEnvironmentsEnvironmentIdHandler = defineHandler({
  param: v.object({
    ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
    EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const patchApplicationsApplicationIdEnvironmentsEnvironmentIdHandler = defineHandler({
  param: v.object({
    ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
    EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The name of the environment.'),
      ),
      Description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
        v.description('A description of the environment.'),
      ),
      Monitors: v.pipe(
        v.pipe(v.array(MonitorSchema), v.minLength(0), v.maxLength(5)),
        v.description('Amazon CloudWatch alarms to monitor during the deployment process.'),
      ),
    }),
  ),
  response: EnvironmentSchema,
})

export const getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberHandler =
  defineHandler({
    param: v.object({
      ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      VersionNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: HostedConfigurationVersionSchema,
  })

export const deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberHandler =
  defineHandler({
    param: v.object({
      ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      VersionNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  })

export const getApplicationsApplicationEnvironmentsEnvironmentConfigurationsConfigurationClientIdHandler =
  defineHandler({
    param: v.object({
      Application: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      Environment: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      Configuration: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
    query: v.object({
      client_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      client_configuration_version: v.optional(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      ),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: ConfigurationSchema,
  })

export const getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberHandler =
  defineHandler({
    param: v.object({
      ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      DeploymentNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: DeploymentSchema,
  })

export const deleteApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberHandler =
  defineHandler({
    param: v.object({
      ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      DeploymentNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: DeploymentSchema,
  })

export const getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsHandler =
  defineHandler({
    param: v.object({
      ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
    }),
    query: v.partial(
      v.object({
        max_results: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
        next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        MaxResults: v.string(),
        NextToken: v.string(),
      }),
    ),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: DeploymentsSchema,
  })

export const postApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsHandler =
  defineHandler({
    param: v.object({
      ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    json: v.object({
      DeploymentStrategyId: v.pipe(
        v.pipe(v.string(), v.regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/)),
        v.description('The deployment strategy ID.'),
      ),
      ConfigurationProfileId: v.pipe(
        v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        v.description('The configuration profile ID.'),
      ),
      ConfigurationVersion: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The configuration version to deploy. If deploying an AppConfig hosted configuration version, you can specify either the version number or version label.',
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
          v.description('A description of the deployment.'),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'Metadata to assign to the deployment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
          ),
        ),
      ),
      KmsKeyIdentifier: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
          ),
        ),
      ),
    }),
    response: DeploymentSchema,
  })

export const getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsHandler =
  defineHandler({
    param: v.object({
      ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
    }),
    query: v.partial(
      v.object({
        max_results: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
        next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        version_label: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        MaxResults: v.string(),
        NextToken: v.string(),
      }),
    ),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: HostedConfigurationVersionsSchema,
  })

export const postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdValidatorsConfigurationVersionHandler =
  defineHandler({
    param: v.object({
      ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
    }),
    query: v.object({
      configuration_version: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  })

export const getDeploymentstrategiesHandler = defineHandler({
  query: v.partial(
    v.object({
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeploymentStrategiesSchema,
})

export const postDeploymentstrategiesHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('A name for the deployment strategy.'),
    ),
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
        v.description('A description of the deployment strategy.'),
      ),
    ),
    DeploymentDurationInMinutes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1440)),
      v.description('Total amount of time for a deployment to last.'),
    ),
    FinalBakeTimeInMinutes: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1440)),
        v.description(
          'Specifies the amount of time AppConfig monitors for Amazon CloudWatch alarms after the configuration has been deployed to 100% of its targets, before considering the deployment to be complete. If an alarm is triggered during this time, AppConfig rolls back the deployment. You must configure permissions for AppConfig to roll back based on CloudWatch alarms. For more information, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/getting-started-with-appconfig-cloudwatch-alarms-permissions.html">Configuring permissions for rollback based on Amazon CloudWatch alarms</a> in the <i>AppConfig User Guide</i>.',
        ),
      ),
    ),
    GrowthFactor: v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(1),
        v.maxValue(100),
      ),
      v.description(
        'The percentage of targets to receive a deployed configuration during each interval.',
      ),
    ),
    GrowthType: v.optional(
      v.pipe(
        v.picklist(['LINEAR', 'EXPONENTIAL']),
        v.description(
          '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by dividing the total number of targets by the value specified for <code>Step percentage</code>. For example, a linear deployment that uses a <code>Step percentage</code> of 10 deploys the configuration to 10 percent of the hosts. After those deployments are complete, the system deploys the configuration to the next 10 percent. This continues until 100% of the targets have successfully received the configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
        ),
      ),
    ),
    ReplicateTo: v.optional(
      v.pipe(
        v.picklist(['NONE', 'SSM_DOCUMENT']),
        v.description('Save the deployment strategy to a Systems Manager (SSM) document.'),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'Metadata to assign to the deployment strategy. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        ),
      ),
    ),
  }),
  response: DeploymentStrategySchema,
})

export const getDeploymentstrategiesDeploymentStrategyIdHandler = defineHandler({
  param: v.object({
    DeploymentStrategyId: v.pipe(
      v.string(),
      v.regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeploymentStrategySchema,
})

export const patchDeploymentstrategiesDeploymentStrategyIdHandler = defineHandler({
  param: v.object({
    DeploymentStrategyId: v.pipe(
      v.string(),
      v.regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
        v.description('A description of the deployment strategy.'),
      ),
      DeploymentDurationInMinutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1440)),
        v.description('Total amount of time for a deployment to last.'),
      ),
      FinalBakeTimeInMinutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1440)),
        v.description(
          'The amount of time that AppConfig monitors for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
        ),
      ),
      GrowthFactor: v.pipe(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(1),
          v.maxValue(100),
        ),
        v.description(
          'The percentage of targets to receive a deployed configuration during each interval.',
        ),
      ),
      GrowthType: v.pipe(
        v.picklist(['LINEAR', 'EXPONENTIAL']),
        v.description(
          '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by increments of the growth factor evenly distributed over the deployment time. For example, a linear deployment that uses a growth factor of 20 initially makes the configuration available to 20 percent of the targets. After 1/5th of the deployment time has passed, the system updates the percentage to 40 percent. This continues until 100% of the targets are set to receive the deployed configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
        ),
      ),
    }),
  ),
  response: DeploymentStrategySchema,
})

export const getExtensionsHandler = defineHandler({
  query: v.partial(
    v.object({
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ExtensionsSchema,
})

export const postExtensionsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'latest-version-number': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.',
      ),
    ),
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
        v.description('Information about the extension.'),
      ),
    ),
    Actions: v.pipe(
      v.record(v.string(), ActionListSchema),
      v.description('The actions defined in the extension.'),
    ),
    Parameters: v.optional(
      v.pipe(
        v.record(v.string(), ParameterSchema),
        v.description(
          'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'Adds one or more tags for the specified extension. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
        ),
      ),
    ),
  }),
  response: ExtensionSchema,
})

export const getExtensionsExtensionIdentifierHandler = defineHandler({
  param: v.object({
    ExtensionIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  }),
  query: v.partial(
    v.object({
      version_number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ExtensionSchema,
})

export const deleteExtensionsExtensionIdentifierHandler = defineHandler({
  param: v.object({
    ExtensionIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  }),
  query: v.partial(
    v.object({
      version: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const patchExtensionsExtensionIdentifierHandler = defineHandler({
  param: v.object({
    ExtensionIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
        v.description('Information about the extension.'),
      ),
      Actions: v.pipe(
        v.record(v.string(), ActionListSchema),
        v.description('The actions defined in the extension.'),
      ),
      Parameters: v.pipe(
        v.record(v.string(), ParameterSchema),
        v.description('One or more parameters for the actions called by the extension.'),
      ),
      VersionNumber: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The extension version number.'),
      ),
    }),
  ),
  response: ExtensionSchema,
})

export const getExtensionassociationsHandler = defineHandler({
  query: v.partial(
    v.object({
      resource_identifier: v.pipe(
        v.string(),
        v.regex(
          /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
        ),
        v.minCodePoints(20),
        v.maxCodePoints(2048),
      ),
      extension_identifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      extension_version_number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ExtensionAssociationsSchema,
})

export const postExtensionassociationsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    ExtensionIdentifier: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      v.description('The name, the ID, or the Amazon Resource Name (ARN) of the extension.'),
    ),
    ExtensionVersionNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
        ),
      ),
    ),
    ResourceIdentifier: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      v.description('The ARN of an application, configuration profile, or environment.'),
    ),
    Parameters: v.optional(
      v.pipe(
        v.record(v.string(), StringWithLengthBetween1And2048Schema),
        v.description(
          'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
        ),
      ),
    ),
  }),
  response: ExtensionAssociationSchema,
})

export const getExtensionassociationsExtensionAssociationIdHandler = defineHandler({
  param: v.object({ ExtensionAssociationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ExtensionAssociationSchema,
})

export const deleteExtensionassociationsExtensionAssociationIdHandler = defineHandler({
  param: v.object({ ExtensionAssociationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const patchExtensionassociationsExtensionAssociationIdHandler = defineHandler({
  param: v.object({ ExtensionAssociationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Parameters: v.pipe(
        v.record(v.string(), StringWithLengthBetween1And2048Schema),
        v.description('The parameter names and values defined in the extension.'),
      ),
    }),
  ),
  response: ExtensionAssociationSchema,
})

export const deleteDeployementstrategiesDeploymentStrategyIdHandler = defineHandler({
  param: v.object({
    DeploymentStrategyId: v.pipe(
      v.string(),
      v.regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({
    ResourceArn: v.pipe(
      v.string(),
      v.regex(
        /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
      ),
      v.minCodePoints(20),
      v.maxCodePoints(2048),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ResourceTagsSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({
    ResourceArn: v.pipe(
      v.string(),
      v.regex(
        /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
      ),
      v.minCodePoints(20),
      v.maxCodePoints(2048),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description(
        'The key-value string map. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      ),
    ),
  }),
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    ResourceArn: v.pipe(
      v.string(),
      v.regex(
        /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
      ),
      v.minCodePoints(20),
      v.maxCodePoints(2048),
    ),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(0),
      v.maxLength(50),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})
