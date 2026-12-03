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

export const InsufficientPrivilegesExceptionSchema = Type.Any({
  ref: 'InsufficientPrivilegesException',
})

export type InsufficientPrivilegesException = Static<typeof InsufficientPrivilegesExceptionSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const ActionTypeSchema = Type.Union(
  [Type.Literal('InstanceRefresh'), Type.Literal('PlatformUpdate'), Type.Literal('Unknown')],
  { ref: 'ActionType' },
)

export type ActionType = Static<typeof ActionTypeSchema>

export const ApplyEnvironmentManagedActionResultSchema = Type.Object(
  {
    ActionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The action ID of the managed action.' }),
      ]),
    ),
    ActionDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the managed action.' }),
      ]),
    ),
    ActionType: Type.Optional(
      Type.Intersect([ActionTypeSchema, Type.Any({ description: 'The type of managed action.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the managed action.' }),
      ]),
    ),
  },
  {
    ref: 'ApplyEnvironmentManagedActionResult',
    description: 'The result message containing information about the managed action.',
  },
)

export type ApplyEnvironmentManagedActionResult = Static<
  typeof ApplyEnvironmentManagedActionResultSchema
>

export const ElasticBeanstalkServiceExceptionSchema = Type.Any({
  ref: 'ElasticBeanstalkServiceException',
})

export type ElasticBeanstalkServiceException = Static<typeof ElasticBeanstalkServiceExceptionSchema>

export const ManagedActionInvalidStateExceptionSchema = Type.Any({
  ref: 'ManagedActionInvalidStateException',
})

export type ManagedActionInvalidStateException = Static<
  typeof ManagedActionInvalidStateExceptionSchema
>

export const CnameAvailabilitySchema = Type.Boolean({ ref: 'CnameAvailability' })

export type CnameAvailability = Static<typeof CnameAvailabilitySchema>

export const DNSCnameSchema = Type.String({ ref: 'DNSCname', minLength: 1, maxLength: 255 })

export type DNSCname = Static<typeof DNSCnameSchema>

export const CheckDNSAvailabilityResultMessageSchema = Type.Object(
  {
    Available: Type.Optional(
      Type.Intersect([
        CnameAvailabilitySchema,
        Type.Any({
          description:
            '<p>Indicates if the specified CNAME is available:</p> <ul> <li> <p> <code>true</code> : The CNAME is available.</p> </li> <li> <p> <code>false</code> : The CNAME is not available.</p> </li> </ul>',
        }),
      ]),
    ),
    FullyQualifiedCNAME: Type.Optional(
      Type.Intersect([
        DNSCnameSchema,
        Type.Any({
          description:
            'The fully qualified CNAME to reserve when <a>CreateEnvironment</a> is called with the provided prefix.',
        }),
      ]),
    ),
  },
  {
    ref: 'CheckDNSAvailabilityResultMessage',
    description: 'Indicates if the specified CNAME is available.',
    examples: [{ Available: true, FullyQualifiedCNAME: 'my-cname.us-west-2.elasticbeanstalk.com' }],
  },
)

export type CheckDNSAvailabilityResultMessage = Static<
  typeof CheckDNSAvailabilityResultMessageSchema
>

export const EnvironmentNameSchema = Type.String({
  ref: 'EnvironmentName',
  minLength: 4,
  maxLength: 40,
})

export type EnvironmentName = Static<typeof EnvironmentNameSchema>

export const EnvironmentIdSchema = Type.String({ ref: 'EnvironmentId' })

export type EnvironmentId = Static<typeof EnvironmentIdSchema>

export const ApplicationNameSchema = Type.String({
  ref: 'ApplicationName',
  minLength: 1,
  maxLength: 100,
})

export type ApplicationName = Static<typeof ApplicationNameSchema>

export const VersionLabelSchema = Type.String({ ref: 'VersionLabel', minLength: 1, maxLength: 100 })

export type VersionLabel = Static<typeof VersionLabelSchema>

export const SolutionStackNameSchema = Type.String({ ref: 'SolutionStackName' })

export type SolutionStackName = Static<typeof SolutionStackNameSchema>

export const PlatformArnSchema = Type.String({ ref: 'PlatformArn' })

export type PlatformArn = Static<typeof PlatformArnSchema>

export const ConfigurationTemplateNameSchema = Type.String({
  ref: 'ConfigurationTemplateName',
  minLength: 1,
  maxLength: 100,
})

export type ConfigurationTemplateName = Static<typeof ConfigurationTemplateNameSchema>

export const DescriptionSchema = Type.String({ ref: 'Description', maxLength: 200 })

export type Description = Static<typeof DescriptionSchema>

export const EndpointURLSchema = Type.String({ ref: 'EndpointURL' })

export type EndpointURL = Static<typeof EndpointURLSchema>

export const CreationDateSchema = Type.String({ ref: 'CreationDate', format: 'date-time' })

export type CreationDate = Static<typeof CreationDateSchema>

export const UpdateDateSchema = Type.String({ ref: 'UpdateDate', format: 'date-time' })

export type UpdateDate = Static<typeof UpdateDateSchema>

export const EnvironmentStatusSchema = Type.Union(
  [
    Type.Literal('Aborting'),
    Type.Literal('Launching'),
    Type.Literal('Updating'),
    Type.Literal('LinkingFrom'),
    Type.Literal('LinkingTo'),
    Type.Literal('Ready'),
    Type.Literal('Terminating'),
    Type.Literal('Terminated'),
  ],
  { ref: 'EnvironmentStatus' },
)

export type EnvironmentStatus = Static<typeof EnvironmentStatusSchema>

export const AbortableOperationInProgressSchema = Type.Boolean({
  ref: 'AbortableOperationInProgress',
})

export type AbortableOperationInProgress = Static<typeof AbortableOperationInProgressSchema>

export const EnvironmentHealthSchema = Type.Union(
  [Type.Literal('Green'), Type.Literal('Yellow'), Type.Literal('Red'), Type.Literal('Grey')],
  { ref: 'EnvironmentHealth' },
)

export type EnvironmentHealth = Static<typeof EnvironmentHealthSchema>

export const EnvironmentHealthStatusSchema = Type.Union(
  [
    Type.Literal('NoData'),
    Type.Literal('Unknown'),
    Type.Literal('Pending'),
    Type.Literal('Ok'),
    Type.Literal('Info'),
    Type.Literal('Warning'),
    Type.Literal('Degraded'),
    Type.Literal('Severe'),
    Type.Literal('Suspended'),
  ],
  { ref: 'EnvironmentHealthStatus' },
)

export type EnvironmentHealthStatus = Static<typeof EnvironmentHealthStatusSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const ListenerSchema = Type.Object(
  {
    Protocol: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The protocol that is used by the Listener.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The port that is used by the Listener.' }),
      ]),
    ),
  },
  { ref: 'Listener', description: 'Describes the properties of a Listener for the LoadBalancer.' },
)

export type Listener = Static<typeof ListenerSchema>

export const LoadBalancerListenersDescriptionSchema = Type.Array(ListenerSchema, {
  ref: 'LoadBalancerListenersDescription',
})

export type LoadBalancerListenersDescription = Static<typeof LoadBalancerListenersDescriptionSchema>

export const LoadBalancerDescriptionSchema = Type.Object(
  {
    LoadBalancerName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the LoadBalancer.' })]),
    ),
    Domain: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The domain name of the LoadBalancer.' }),
      ]),
    ),
    Listeners: Type.Optional(
      Type.Intersect([
        LoadBalancerListenersDescriptionSchema,
        Type.Any({ description: 'A list of Listeners used by the LoadBalancer.' }),
      ]),
    ),
  },
  { ref: 'LoadBalancerDescription', description: 'Describes the details of a LoadBalancer.' },
)

export type LoadBalancerDescription = Static<typeof LoadBalancerDescriptionSchema>

export const EnvironmentResourcesDescriptionSchema = Type.Object(
  {
    LoadBalancer: Type.Optional(
      Type.Intersect([
        LoadBalancerDescriptionSchema,
        Type.Any({ description: 'Describes the LoadBalancer.' }),
      ]),
    ),
  },
  {
    ref: 'EnvironmentResourcesDescription',
    description:
      'Describes the AWS resources in use by this environment. This data is not live data.',
  },
)

export type EnvironmentResourcesDescription = Static<typeof EnvironmentResourcesDescriptionSchema>

export const EnvironmentTierSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>WebServer</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>Worker</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>Standard</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>SQS/HTTP</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.</p> <note> <p>This member is deprecated. Any specific version that you set may become out of date. We recommend leaving it unspecified.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'EnvironmentTier', description: 'Describes the properties of an environment tier' },
)

export type EnvironmentTier = Static<typeof EnvironmentTierSchema>

export const EnvironmentLinkSchema = Type.Object(
  {
    LinkName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the link.' })]),
    ),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the linked environment (the dependency).' }),
      ]),
    ),
  },
  {
    ref: 'EnvironmentLink',
    description:
      'A link to another environment, defined in the environment\'s manifest. Links provide connection information in system properties that can be used to connect to another environment in the same group. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
  },
)

export type EnvironmentLink = Static<typeof EnvironmentLinkSchema>

export const EnvironmentLinksSchema = Type.Array(EnvironmentLinkSchema, { ref: 'EnvironmentLinks' })

export type EnvironmentLinks = Static<typeof EnvironmentLinksSchema>

export const EnvironmentArnSchema = Type.String({ ref: 'EnvironmentArn' })

export type EnvironmentArn = Static<typeof EnvironmentArnSchema>

export const OperationsRoleSchema = Type.String({
  ref: 'OperationsRole',
  minLength: 1,
  maxLength: 256,
})

export type OperationsRole = Static<typeof OperationsRoleSchema>

export const EnvironmentDescriptionSchema = Type.Object(
  {
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({ description: 'The name of this environment.' }),
      ]),
    ),
    EnvironmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({ description: 'The ID of this environment.' }),
      ]),
    ),
    ApplicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({ description: 'The name of the application associated with this environment.' }),
      ]),
    ),
    VersionLabel: Type.Optional(
      Type.Intersect([
        VersionLabelSchema,
        Type.Any({ description: 'The application version deployed in this environment.' }),
      ]),
    ),
    SolutionStackName: Type.Optional(
      Type.Intersect([
        SolutionStackNameSchema,
        Type.Any({
          description:
            ' The name of the <code>SolutionStack</code> deployed with this environment. ',
        }),
      ]),
    ),
    PlatformArn: Type.Optional(
      Type.Intersect([
        PlatformArnSchema,
        Type.Any({ description: 'The ARN of the platform version.' }),
      ]),
    ),
    TemplateName: Type.Optional(
      Type.Intersect([
        ConfigurationTemplateNameSchema,
        Type.Any({
          description:
            'The name of the configuration template used to originally launch this environment.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'Describes this environment.' })]),
    ),
    EndpointURL: Type.Optional(
      Type.Intersect([
        EndpointURLSchema,
        Type.Any({
          description:
            'For load-balanced, autoscaling environments, the URL to the LoadBalancer. For single-instance environments, the IP address of the instance.',
        }),
      ]),
    ),
    CNAME: Type.Optional(
      Type.Intersect([
        DNSCnameSchema,
        Type.Any({ description: 'The URL to the CNAME for this environment.' }),
      ]),
    ),
    DateCreated: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({ description: 'The creation date for this environment.' }),
      ]),
    ),
    DateUpdated: Type.Optional(
      Type.Intersect([
        UpdateDateSchema,
        Type.Any({ description: 'The last modified date for this environment.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EnvironmentStatusSchema,
        Type.Any({
          description:
            '<p>The current operational status of the environment:</p> <ul> <li> <p> <code>Launching</code>: Environment is in the process of initial deployment.</p> </li> <li> <p> <code>Updating</code>: Environment is in the process of updating its configuration settings or application version.</p> </li> <li> <p> <code>Ready</code>: Environment is available to have an action performed on it, such as update or terminate.</p> </li> <li> <p> <code>Terminating</code>: Environment is in the shut-down process.</p> </li> <li> <p> <code>Terminated</code>: Environment is not running.</p> </li> </ul>',
        }),
      ]),
    ),
    AbortableOperationInProgress: Type.Optional(
      Type.Intersect([
        AbortableOperationInProgressSchema,
        Type.Any({
          description:
            '<p>Indicates if there is an in-progress environment configuration update or application version deployment that you can cancel.</p> <p> <code>true:</code> There is an update in progress. </p> <p> <code>false:</code> There are no updates currently in progress. </p>',
        }),
      ]),
    ),
    Health: Type.Optional(
      Type.Intersect([
        EnvironmentHealthSchema,
        Type.Any({
          description:
            '<p>Describes the health status of the environment. AWS Elastic Beanstalk indicates the failure levels for a running environment:</p> <ul> <li> <p> <code>Red</code>: Indicates the environment is not responsive. Occurs when three or more consecutive failures occur for an environment.</p> </li> <li> <p> <code>Yellow</code>: Indicates that something is wrong. Occurs when two consecutive failures occur for an environment.</p> </li> <li> <p> <code>Green</code>: Indicates the environment is healthy and fully functional.</p> </li> <li> <p> <code>Grey</code>: Default health for a new environment. The environment is not fully launched and health checks have not started or health checks are suspended during an <code>UpdateEnvironment</code> or <code>RestartEnvironment</code> request.</p> </li> </ul> <p> Default: <code>Grey</code> </p>',
        }),
      ]),
    ),
    HealthStatus: Type.Optional(
      Type.Intersect([
        EnvironmentHealthStatusSchema,
        Type.Any({
          description:
            'Returns the health status of the application running in your environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
        }),
      ]),
    ),
    Resources: Type.Optional(
      Type.Intersect([
        EnvironmentResourcesDescriptionSchema,
        Type.Any({ description: 'The description of the AWS resources used by this environment.' }),
      ]),
    ),
    Tier: Type.Optional(
      Type.Intersect([
        EnvironmentTierSchema,
        Type.Any({ description: 'Describes the current tier of this environment.' }),
      ]),
    ),
    EnvironmentLinks: Type.Optional(
      Type.Intersect([
        EnvironmentLinksSchema,
        Type.Any({ description: 'A list of links to other environments in the same group.' }),
      ]),
    ),
    EnvironmentArn: Type.Optional(
      Type.Intersect([
        EnvironmentArnSchema,
        Type.Any({
          description:
            "The environment's Amazon Resource Name (ARN), which can be used in other API requests that require an ARN.",
        }),
      ]),
    ),
    OperationsRole: Type.Optional(
      Type.Intersect([
        OperationsRoleSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the environment\'s operations role. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'EnvironmentDescription',
    description: 'Describes the properties of an environment.',
    examples: [
      {
        AbortableOperationInProgress: true,
        ApplicationName: 'my-app',
        CNAME: 'my-env.elasticbeanstalk.com',
        DateCreated: '2015-08-07T20:48:49.599Z',
        DateUpdated: '2015-08-12T18:15:23.804Z',
        EndpointURL: 'awseb-e-w-AWSEBLoa-14XB83101Q4L-104QXY80921.sa-east-1.elb.amazonaws.com',
        EnvironmentId: 'e-wtp2rpqsej',
        EnvironmentName: 'my-env',
        Health: 'Grey',
        SolutionStackName: '64bit Amazon Linux 2015.03 v2.0.0 running Tomcat 8 Java 8',
        Status: 'Updating',
        Tier: { Name: 'WebServer', Type: 'Standard', Version: ' ' },
        VersionLabel: '7f58-stage-150812_025409',
      },
    ],
  },
)

export type EnvironmentDescription = Static<typeof EnvironmentDescriptionSchema>

export const EnvironmentDescriptionsListSchema = Type.Array(EnvironmentDescriptionSchema, {
  ref: 'EnvironmentDescriptionsList',
})

export type EnvironmentDescriptionsList = Static<typeof EnvironmentDescriptionsListSchema>

export const TokenSchema = Type.String({ ref: 'Token' })

export type Token = Static<typeof TokenSchema>

export const EnvironmentDescriptionsMessageSchema = Type.Object(
  {
    Environments: Type.Optional(
      Type.Intersect([
        EnvironmentDescriptionsListSchema,
        Type.Any({ description: ' Returns an <a>EnvironmentDescription</a> list. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'In a paginated request, the token that you can pass in a subsequent request to get the next response page.',
        }),
      ]),
    ),
  },
  {
    ref: 'EnvironmentDescriptionsMessage',
    description: 'Result message containing a list of environment descriptions.',
    examples: [
      {
        Environments: [
          {
            AbortableOperationInProgress: false,
            ApplicationName: 'my-app',
            CNAME: 'my-env.elasticbeanstalk.com',
            DateCreated: '2015-08-07T20:48:49.599Z',
            DateUpdated: '2015-08-12T18:16:55.019Z',
            EndpointURL: 'awseb-e-w-AWSEBLoa-1483140XB0Q4L-109QXY8121.us-west-2.elb.amazonaws.com',
            EnvironmentId: 'e-rpqsewtp2j',
            EnvironmentName: 'my-env',
            Health: 'Green',
            SolutionStackName: '64bit Amazon Linux 2015.03 v2.0.0 running Tomcat 8 Java 8',
            Status: 'Ready',
            Tier: { Name: 'WebServer', Type: 'Standard', Version: ' ' },
            VersionLabel: '7f58-stage-150812_025409',
          },
        ],
      },
    ],
  },
)

export type EnvironmentDescriptionsMessage = Static<typeof EnvironmentDescriptionsMessageSchema>

export const TooManyEnvironmentsExceptionSchema = Type.Any({ ref: 'TooManyEnvironmentsException' })

export type TooManyEnvironmentsException = Static<typeof TooManyEnvironmentsExceptionSchema>

export const ApplicationArnSchema = Type.String({ ref: 'ApplicationArn' })

export type ApplicationArn = Static<typeof ApplicationArnSchema>

export const VersionLabelsListSchema = Type.Array(VersionLabelSchema, { ref: 'VersionLabelsList' })

export type VersionLabelsList = Static<typeof VersionLabelsListSchema>

export const ConfigurationTemplateNamesListSchema = Type.Array(ConfigurationTemplateNameSchema, {
  ref: 'ConfigurationTemplateNamesList',
})

export type ConfigurationTemplateNamesList = Static<typeof ConfigurationTemplateNamesListSchema>

export const BoxedBooleanSchema = Type.Boolean({ ref: 'BoxedBoolean' })

export type BoxedBoolean = Static<typeof BoxedBooleanSchema>

export const BoxedIntSchema = Type.Integer({ ref: 'BoxedInt' })

export type BoxedInt = Static<typeof BoxedIntSchema>

export const MaxCountRuleSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      BoxedBooleanSchema,
      Type.Any({
        description:
          'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
      }),
    ]),
    MaxCount: Type.Optional(
      Type.Intersect([
        BoxedIntSchema,
        Type.Any({ description: 'Specify the maximum number of application versions to retain.' }),
      ]),
    ),
    DeleteSourceFromS3: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
        }),
      ]),
    ),
  },
  {
    ref: 'MaxCountRule',
    description:
      'A lifecycle rule that deletes the oldest application version when the maximum count is exceeded.',
  },
)

export type MaxCountRule = Static<typeof MaxCountRuleSchema>

export const MaxAgeRuleSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      BoxedBooleanSchema,
      Type.Any({
        description:
          'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
      }),
    ]),
    MaxAgeInDays: Type.Optional(
      Type.Intersect([
        BoxedIntSchema,
        Type.Any({ description: 'Specify the number of days to retain an application versions.' }),
      ]),
    ),
    DeleteSourceFromS3: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
        }),
      ]),
    ),
  },
  {
    ref: 'MaxAgeRule',
    description:
      'A lifecycle rule that deletes application versions after the specified number of days.',
  },
)

export type MaxAgeRule = Static<typeof MaxAgeRuleSchema>

export const ApplicationVersionLifecycleConfigSchema = Type.Object(
  {
    MaxCountRule: Type.Optional(
      Type.Intersect([
        MaxCountRuleSchema,
        Type.Any({
          description:
            'Specify a max count rule to restrict the number of application versions that are retained for an application.',
        }),
      ]),
    ),
    MaxAgeRule: Type.Optional(
      Type.Intersect([
        MaxAgeRuleSchema,
        Type.Any({
          description:
            'Specify a max age rule to restrict the length of time that application versions are retained for an application.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationVersionLifecycleConfig',
    description:
      "<p>The application version lifecycle settings for an application. Defines the rules that Elastic Beanstalk applies to an application's versions in order to avoid hitting the per-region limit for application versions.</p> <p>When Elastic Beanstalk deletes an application version from its database, you can no longer deploy that version to an environment. The source bundle remains in S3 unless you configure the rule to delete it.</p>",
  },
)

export type ApplicationVersionLifecycleConfig = Static<
  typeof ApplicationVersionLifecycleConfigSchema
>

export const ApplicationResourceLifecycleConfigSchema = Type.Object(
  {
    ServiceRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The ARN of an IAM service role that Elastic Beanstalk has permission to assume.</p> <p>The <code>ServiceRole</code> property is required the first time that you provide a <code>VersionLifecycleConfig</code> for the application in one of the supporting calls (<code>CreateApplication</code> or <code>UpdateApplicationResourceLifecycle</code>). After you provide it once, in either one of the calls, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again in subsequent <code>UpdateApplicationResourceLifecycle</code> calls. You can, however, specify it in subsequent calls to change the Service Role to another value.</p>",
        }),
      ]),
    ),
    VersionLifecycleConfig: Type.Optional(
      Type.Intersect([
        ApplicationVersionLifecycleConfigSchema,
        Type.Any({ description: 'Defines lifecycle settings for application versions.' }),
      ]),
    ),
  },
  {
    ref: 'ApplicationResourceLifecycleConfig',
    description:
      'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
  },
)

export type ApplicationResourceLifecycleConfig = Static<
  typeof ApplicationResourceLifecycleConfigSchema
>

export const ApplicationDescriptionSchema = Type.Object(
  {
    ApplicationArn: Type.Optional(
      Type.Intersect([
        ApplicationArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the application.' }),
      ]),
    ),
    ApplicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({ description: 'The name of the application.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'User-defined description of the application.' }),
      ]),
    ),
    DateCreated: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({ description: 'The date when the application was created.' }),
      ]),
    ),
    DateUpdated: Type.Optional(
      Type.Intersect([
        UpdateDateSchema,
        Type.Any({ description: 'The date when the application was last modified.' }),
      ]),
    ),
    Versions: Type.Optional(
      Type.Intersect([
        VersionLabelsListSchema,
        Type.Any({ description: 'The names of the versions for this application.' }),
      ]),
    ),
    ConfigurationTemplates: Type.Optional(
      Type.Intersect([
        ConfigurationTemplateNamesListSchema,
        Type.Any({
          description: 'The names of the configuration templates associated with this application.',
        }),
      ]),
    ),
    ResourceLifecycleConfig: Type.Optional(
      Type.Intersect([
        ApplicationResourceLifecycleConfigSchema,
        Type.Any({ description: 'The lifecycle settings for the application.' }),
      ]),
    ),
  },
  { ref: 'ApplicationDescription', description: 'Describes the properties of an application.' },
)

export type ApplicationDescription = Static<typeof ApplicationDescriptionSchema>

export const ApplicationDescriptionMessageSchema = Type.Object(
  {
    Application: Type.Optional(
      Type.Intersect([
        ApplicationDescriptionSchema,
        Type.Any({ description: ' The <a>ApplicationDescription</a> of the application. ' }),
      ]),
    ),
  },
  {
    ref: 'ApplicationDescriptionMessage',
    description: 'Result message containing a single description of an application.',
    examples: [
      {
        Application: {
          ApplicationName: 'my-app',
          ConfigurationTemplates: [],
          DateCreated: '2015-08-13T19:15:50.449Z',
          DateUpdated: '2015-08-20T22:34:56.195Z',
          Description: 'my Elastic Beanstalk application',
          Versions: [
            '2fba-stage-150819_234450',
            'bf07-stage-150820_214945',
            '93f8',
            'fd7c-stage-150820_000431',
            '22a0-stage-150819_185942',
          ],
        },
      },
    ],
  },
)

export type ApplicationDescriptionMessage = Static<typeof ApplicationDescriptionMessageSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 1, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([TagKeySchema, Type.Any({ description: 'The key of the tag.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'The value of the tag.' })]),
    ),
  },
  { ref: 'Tag', description: 'Describes a tag applied to a resource in an environment.' },
)

export type Tag = Static<typeof TagSchema>

export const TooManyApplicationsExceptionSchema = Type.Any({ ref: 'TooManyApplicationsException' })

export type TooManyApplicationsException = Static<typeof TooManyApplicationsExceptionSchema>

export const ApplicationVersionArnSchema = Type.String({ ref: 'ApplicationVersionArn' })

export type ApplicationVersionArn = Static<typeof ApplicationVersionArnSchema>

export const SourceTypeSchema = Type.Union([Type.Literal('Git'), Type.Literal('Zip')], {
  ref: 'SourceType',
})

export type SourceType = Static<typeof SourceTypeSchema>

export const SourceRepositorySchema = Type.Union([Type.Literal('CodeCommit'), Type.Literal('S3')], {
  ref: 'SourceRepository',
})

export type SourceRepository = Static<typeof SourceRepositorySchema>

export const SourceLocationSchema = Type.String({
  ref: 'SourceLocation',
  pattern: '.+/.+',
  minLength: 3,
  maxLength: 255,
})

export type SourceLocation = Static<typeof SourceLocationSchema>

export const SourceBuildInformationSchema = Type.Object(
  {
    SourceType: Type.Intersect([
      SourceTypeSchema,
      Type.Any({
        description:
          '<p>The type of repository.</p> <ul> <li> <p> <code>Git</code> </p> </li> <li> <p> <code>Zip</code> </p> </li> </ul>',
      }),
    ]),
    SourceRepository: Type.Intersect([
      SourceRepositorySchema,
      Type.Any({
        description:
          '<p>Location where the repository is stored.</p> <ul> <li> <p> <code>CodeCommit</code> </p> </li> <li> <p> <code>S3</code> </p> </li> </ul>',
      }),
    ]),
    SourceLocation: Type.Intersect([
      SourceLocationSchema,
      Type.Any({
        description:
          '<p>The location of the source code, as a formatted string, depending on the value of <code>SourceRepository</code> </p> <ul> <li> <p>For <code>CodeCommit</code>, the format is the repository name and commit ID, separated by a forward slash. For example, <code>my-git-repo/265cfa0cf6af46153527f55d6503ec030551f57a</code>.</p> </li> <li> <p>For <code>S3</code>, the format is the S3 bucket name and object key, separated by a forward slash. For example, <code>my-s3-bucket/Folders/my-source-file</code>.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'SourceBuildInformation',
    description: 'Location of the source code for an application version.',
  },
)

export type SourceBuildInformation = Static<typeof SourceBuildInformationSchema>

export const S3BucketSchema = Type.String({ ref: 'S3Bucket', maxLength: 255 })

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3KeySchema = Type.String({ ref: 'S3Key', maxLength: 1024 })

export type S3Key = Static<typeof S3KeySchema>

export const S3LocationSchema = Type.Object(
  {
    S3Bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({ description: 'The Amazon S3 bucket where the data is located.' }),
      ]),
    ),
    S3Key: Type.Optional(
      Type.Intersect([
        S3KeySchema,
        Type.Any({ description: 'The Amazon S3 key where the data is located.' }),
      ]),
    ),
  },
  { ref: 'S3Location', description: 'The bucket and key of an item stored in Amazon S3.' },
)

export type S3Location = Static<typeof S3LocationSchema>

export const ApplicationVersionStatusSchema = Type.Union(
  [
    Type.Literal('Processed'),
    Type.Literal('Unprocessed'),
    Type.Literal('Failed'),
    Type.Literal('Processing'),
    Type.Literal('Building'),
  ],
  { ref: 'ApplicationVersionStatus' },
)

export type ApplicationVersionStatus = Static<typeof ApplicationVersionStatusSchema>

export const ApplicationVersionDescriptionSchema = Type.Object(
  {
    ApplicationVersionArn: Type.Optional(
      Type.Intersect([
        ApplicationVersionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the application version.' }),
      ]),
    ),
    ApplicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({
          description: 'The name of the application to which the application version belongs.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the application version.' }),
      ]),
    ),
    VersionLabel: Type.Optional(
      Type.Intersect([
        VersionLabelSchema,
        Type.Any({ description: 'A unique identifier for the application version.' }),
      ]),
    ),
    SourceBuildInformation: Type.Optional(
      Type.Intersect([
        SourceBuildInformationSchema,
        Type.Any({
          description:
            "If the version's source code was retrieved from AWS CodeCommit, the location of the source code for the application version.",
        }),
      ]),
    ),
    BuildArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Reference to the artifact from the AWS CodeBuild build.' }),
      ]),
    ),
    SourceBundle: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description:
            "The storage location of the application version's source bundle in Amazon S3.",
        }),
      ]),
    ),
    DateCreated: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({ description: 'The creation date of the application version.' }),
      ]),
    ),
    DateUpdated: Type.Optional(
      Type.Intersect([
        UpdateDateSchema,
        Type.Any({ description: 'The last modified date of the application version.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ApplicationVersionStatusSchema,
        Type.Any({
          description:
            "<p>The processing status of the application version. Reflects the state of the application version during its creation. Many of the values are only applicable if you specified <code>True</code> for the <code>Process</code> parameter of the <code>CreateApplicationVersion</code> action. The following list describes the possible values.</p> <ul> <li> <p> <code>Unprocessed</code> – Application version wasn't pre-processed or validated. Elastic Beanstalk will validate configuration files during deployment of the application version to an environment.</p> </li> <li> <p> <code>Processing</code> – Elastic Beanstalk is currently processing the application version.</p> </li> <li> <p> <code>Building</code> – Application version is currently undergoing an AWS CodeBuild build.</p> </li> <li> <p> <code>Processed</code> – Elastic Beanstalk was successfully pre-processed and validated.</p> </li> <li> <p> <code>Failed</code> – Either the AWS CodeBuild build failed or configuration files didn't pass validation. This application version isn't usable.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationVersionDescription',
    description: 'Describes the properties of an application version.',
  },
)

export type ApplicationVersionDescription = Static<typeof ApplicationVersionDescriptionSchema>

export const ApplicationVersionDescriptionMessageSchema = Type.Object(
  {
    ApplicationVersion: Type.Optional(
      Type.Intersect([
        ApplicationVersionDescriptionSchema,
        Type.Any({
          description: ' The <a>ApplicationVersionDescription</a> of the application version. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationVersionDescriptionMessage',
    description: 'Result message wrapping a single description of an application version.',
    examples: [
      {
        ApplicationVersion: {
          ApplicationName: 'my-app',
          DateCreated: '2015-08-19T18:59:17.646Z',
          DateUpdated: '2015-08-20T22:53:28.871Z',
          Description: 'new description',
          SourceBundle: {
            S3Bucket: 'elasticbeanstalk-us-west-2-0123456789012',
            S3Key: 'my-app/22a0-stage-150819_185942.war',
          },
          VersionLabel: '22a0-stage-150819_185942',
        },
      },
    ],
  },
)

export type ApplicationVersionDescriptionMessage = Static<
  typeof ApplicationVersionDescriptionMessageSchema
>

export const NonEmptyStringSchema = Type.String({ ref: 'NonEmptyString', pattern: '.*\\S.*' })

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const ComputeTypeSchema = Type.Union(
  [
    Type.Literal('BUILD_GENERAL1_SMALL'),
    Type.Literal('BUILD_GENERAL1_MEDIUM'),
    Type.Literal('BUILD_GENERAL1_LARGE'),
  ],
  { ref: 'ComputeType' },
)

export type ComputeType = Static<typeof ComputeTypeSchema>

export const TooManyApplicationVersionsExceptionSchema = Type.Any({
  ref: 'TooManyApplicationVersionsException',
})

export type TooManyApplicationVersionsException = Static<
  typeof TooManyApplicationVersionsExceptionSchema
>

export const S3LocationNotInServiceRegionExceptionSchema = Type.Any({
  ref: 'S3LocationNotInServiceRegionException',
})

export type S3LocationNotInServiceRegionException = Static<
  typeof S3LocationNotInServiceRegionExceptionSchema
>

export const CodeBuildNotInServiceRegionExceptionSchema = Type.Any({
  ref: 'CodeBuildNotInServiceRegionException',
})

export type CodeBuildNotInServiceRegionException = Static<
  typeof CodeBuildNotInServiceRegionExceptionSchema
>

export const ConfigurationDeploymentStatusSchema = Type.Union(
  [Type.Literal('deployed'), Type.Literal('pending'), Type.Literal('failed')],
  { ref: 'ConfigurationDeploymentStatus' },
)

export type ConfigurationDeploymentStatus = Static<typeof ConfigurationDeploymentStatusSchema>

export const ResourceNameSchema = Type.String({ ref: 'ResourceName', minLength: 1, maxLength: 256 })

export type ResourceName = Static<typeof ResourceNameSchema>

export const OptionNamespaceSchema = Type.String({ ref: 'OptionNamespace' })

export type OptionNamespace = Static<typeof OptionNamespaceSchema>

export const ConfigurationOptionNameSchema = Type.String({ ref: 'ConfigurationOptionName' })

export type ConfigurationOptionName = Static<typeof ConfigurationOptionNameSchema>

export const ConfigurationOptionValueSchema = Type.String({ ref: 'ConfigurationOptionValue' })

export type ConfigurationOptionValue = Static<typeof ConfigurationOptionValueSchema>

export const ConfigurationOptionSettingSchema = Type.Object(
  {
    ResourceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'A unique resource name for the option setting. Use it for a time–based scaling configuration option.',
        }),
      ]),
    ),
    Namespace: Type.Optional(
      Type.Intersect([
        OptionNamespaceSchema,
        Type.Any({
          description: "A unique namespace that identifies the option's associated AWS resource.",
        }),
      ]),
    ),
    OptionName: Type.Optional(
      Type.Intersect([
        ConfigurationOptionNameSchema,
        Type.Any({ description: 'The name of the configuration option.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        ConfigurationOptionValueSchema,
        Type.Any({ description: 'The current value for the configuration option.' }),
      ]),
    ),
  },
  {
    ref: 'ConfigurationOptionSetting',
    description:
      'A specification identifying an individual configuration option along with its current value. For a list of possible namespaces and option values, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/command-options.html">Option Values</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>. ',
  },
)

export type ConfigurationOptionSetting = Static<typeof ConfigurationOptionSettingSchema>

export const ConfigurationOptionSettingsListSchema = Type.Array(ConfigurationOptionSettingSchema, {
  ref: 'ConfigurationOptionSettingsList',
})

export type ConfigurationOptionSettingsList = Static<typeof ConfigurationOptionSettingsListSchema>

export const ConfigurationSettingsDescriptionSchema = Type.Object(
  {
    SolutionStackName: Type.Optional(
      Type.Intersect([
        SolutionStackNameSchema,
        Type.Any({ description: 'The name of the solution stack this configuration set uses.' }),
      ]),
    ),
    PlatformArn: Type.Optional(
      Type.Intersect([
        PlatformArnSchema,
        Type.Any({ description: 'The ARN of the platform version.' }),
      ]),
    ),
    ApplicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({
          description: 'The name of the application associated with this configuration set.',
        }),
      ]),
    ),
    TemplateName: Type.Optional(
      Type.Intersect([
        ConfigurationTemplateNameSchema,
        Type.Any({
          description:
            ' If not <code>null</code>, the name of the configuration template for this configuration set. ',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Describes this configuration set.' }),
      ]),
    ),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            ' If not <code>null</code>, the name of the environment for this configuration set. ',
        }),
      ]),
    ),
    DeploymentStatus: Type.Optional(
      Type.Intersect([
        ConfigurationDeploymentStatusSchema,
        Type.Any({
          description:
            '<p> If this configuration set is associated with an environment, the <code>DeploymentStatus</code> parameter indicates the deployment status of this configuration set: </p> <ul> <li> <p> <code>null</code>: This configuration is not associated with a running environment.</p> </li> <li> <p> <code>pending</code>: This is a draft configuration that is not deployed to the associated environment but is in the process of deploying.</p> </li> <li> <p> <code>deployed</code>: This is the configuration that is currently deployed to the associated running environment.</p> </li> <li> <p> <code>failed</code>: This is a draft configuration that failed to successfully deploy.</p> </li> </ul>',
        }),
      ]),
    ),
    DateCreated: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({
          description: 'The date (in UTC time) when this configuration set was created.',
        }),
      ]),
    ),
    DateUpdated: Type.Optional(
      Type.Intersect([
        UpdateDateSchema,
        Type.Any({
          description: 'The date (in UTC time) when this configuration set was last modified.',
        }),
      ]),
    ),
    OptionSettings: Type.Optional(
      Type.Intersect([
        ConfigurationOptionSettingsListSchema,
        Type.Any({
          description:
            'A list of the configuration options and their values in this configuration set.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfigurationSettingsDescription',
    description: 'Describes the settings for a configuration set.',
    examples: [
      {
        ApplicationName: 'my-app',
        DateCreated: '2015-08-20T22:39:31Z',
        DateUpdated: '2015-08-20T22:43:11Z',
        SolutionStackName: '64bit Amazon Linux 2015.03 v2.0.0 running Tomcat 8 Java 8',
        TemplateName: 'my-template',
      },
    ],
  },
)

export type ConfigurationSettingsDescription = Static<typeof ConfigurationSettingsDescriptionSchema>

export const TooManyBucketsExceptionSchema = Type.Any({ ref: 'TooManyBucketsException' })

export type TooManyBucketsException = Static<typeof TooManyBucketsExceptionSchema>

export const TooManyConfigurationTemplatesExceptionSchema = Type.Any({
  ref: 'TooManyConfigurationTemplatesException',
})

export type TooManyConfigurationTemplatesException = Static<
  typeof TooManyConfigurationTemplatesExceptionSchema
>

export const OptionSpecificationSchema = Type.Object(
  {
    ResourceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description: 'A unique resource name for a time-based scaling configuration option.',
        }),
      ]),
    ),
    Namespace: Type.Optional(
      Type.Intersect([
        OptionNamespaceSchema,
        Type.Any({
          description: "A unique namespace identifying the option's associated AWS resource.",
        }),
      ]),
    ),
    OptionName: Type.Optional(
      Type.Intersect([
        ConfigurationOptionNameSchema,
        Type.Any({ description: 'The name of the configuration option.' }),
      ]),
    ),
  },
  {
    ref: 'OptionSpecification',
    description: 'A specification identifying an individual configuration option.',
  },
)

export type OptionSpecification = Static<typeof OptionSpecificationSchema>

export const PlatformOwnerSchema = Type.String({ ref: 'PlatformOwner' })

export type PlatformOwner = Static<typeof PlatformOwnerSchema>

export const PlatformStatusSchema = Type.Union(
  [
    Type.Literal('Creating'),
    Type.Literal('Failed'),
    Type.Literal('Ready'),
    Type.Literal('Deleting'),
    Type.Literal('Deleted'),
  ],
  { ref: 'PlatformStatus' },
)

export type PlatformStatus = Static<typeof PlatformStatusSchema>

export const PlatformCategorySchema = Type.String({ ref: 'PlatformCategory' })

export type PlatformCategory = Static<typeof PlatformCategorySchema>

export const OperatingSystemNameSchema = Type.String({ ref: 'OperatingSystemName' })

export type OperatingSystemName = Static<typeof OperatingSystemNameSchema>

export const OperatingSystemVersionSchema = Type.String({ ref: 'OperatingSystemVersion' })

export type OperatingSystemVersion = Static<typeof OperatingSystemVersionSchema>

export const SupportedTierSchema = Type.String({ ref: 'SupportedTier' })

export type SupportedTier = Static<typeof SupportedTierSchema>

export const SupportedTierListSchema = Type.Array(SupportedTierSchema, { ref: 'SupportedTierList' })

export type SupportedTierList = Static<typeof SupportedTierListSchema>

export const SupportedAddonSchema = Type.String({ ref: 'SupportedAddon' })

export type SupportedAddon = Static<typeof SupportedAddonSchema>

export const SupportedAddonListSchema = Type.Array(SupportedAddonSchema, {
  ref: 'SupportedAddonList',
})

export type SupportedAddonList = Static<typeof SupportedAddonListSchema>

export const PlatformLifecycleStateSchema = Type.String({ ref: 'PlatformLifecycleState' })

export type PlatformLifecycleState = Static<typeof PlatformLifecycleStateSchema>

export const PlatformVersionSchema = Type.String({ ref: 'PlatformVersion' })

export type PlatformVersion = Static<typeof PlatformVersionSchema>

export const BranchNameSchema = Type.String({ ref: 'BranchName' })

export type BranchName = Static<typeof BranchNameSchema>

export const PlatformBranchLifecycleStateSchema = Type.String({
  ref: 'PlatformBranchLifecycleState',
})

export type PlatformBranchLifecycleState = Static<typeof PlatformBranchLifecycleStateSchema>

export const PlatformSummarySchema = Type.Object(
  {
    PlatformArn: Type.Optional(
      Type.Intersect([
        PlatformArnSchema,
        Type.Any({ description: 'The ARN of the platform version.' }),
      ]),
    ),
    PlatformOwner: Type.Optional(
      Type.Intersect([
        PlatformOwnerSchema,
        Type.Any({
          description: 'The AWS account ID of the person who created the platform version.',
        }),
      ]),
    ),
    PlatformStatus: Type.Optional(
      Type.Intersect([
        PlatformStatusSchema,
        Type.Any({
          description:
            'The status of the platform version. You can create an environment from the platform version once it is ready.',
        }),
      ]),
    ),
    PlatformCategory: Type.Optional(
      Type.Intersect([
        PlatformCategorySchema,
        Type.Any({ description: 'The category of platform version.' }),
      ]),
    ),
    OperatingSystemName: Type.Optional(
      Type.Intersect([
        OperatingSystemNameSchema,
        Type.Any({ description: 'The operating system used by the platform version.' }),
      ]),
    ),
    OperatingSystemVersion: Type.Optional(
      Type.Intersect([
        OperatingSystemVersionSchema,
        Type.Any({
          description: 'The version of the operating system used by the platform version.',
        }),
      ]),
    ),
    SupportedTierList: Type.Optional(
      Type.Intersect([
        SupportedTierListSchema,
        Type.Any({ description: 'The tiers in which the platform version runs.' }),
      ]),
    ),
    SupportedAddonList: Type.Optional(
      Type.Intersect([
        SupportedAddonListSchema,
        Type.Any({ description: 'The additions associated with the platform version.' }),
      ]),
    ),
    PlatformLifecycleState: Type.Optional(
      Type.Intersect([
        PlatformLifecycleStateSchema,
        Type.Any({
          description:
            "<p>The state of the platform version in its lifecycle.</p> <p>Possible values: <code>recommended</code> | empty</p> <p>If an empty value is returned, the platform version is supported but isn't the recommended one for its branch.</p>",
        }),
      ]),
    ),
    PlatformVersion: Type.Optional(
      Type.Intersect([
        PlatformVersionSchema,
        Type.Any({ description: 'The version string of the platform version.' }),
      ]),
    ),
    PlatformBranchName: Type.Optional(
      Type.Intersect([
        BranchNameSchema,
        Type.Any({ description: 'The platform branch to which the platform version belongs.' }),
      ]),
    ),
    PlatformBranchLifecycleState: Type.Optional(
      Type.Intersect([
        PlatformBranchLifecycleStateSchema,
        Type.Any({
          description:
            "<p>The state of the platform version's branch in its lifecycle.</p> <p>Possible values: <code>beta</code> | <code>supported</code> | <code>deprecated</code> | <code>retired</code> </p>",
        }),
      ]),
    ),
  },
  { ref: 'PlatformSummary', description: 'Summary information about a platform version.' },
)

export type PlatformSummary = Static<typeof PlatformSummarySchema>

export const ARNSchema = Type.String({ ref: 'ARN' })

export type ARN = Static<typeof ARNSchema>

export const BuilderSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([ARNSchema, Type.Any({ description: 'The ARN of the builder.' })]),
    ),
  },
  { ref: 'Builder', description: 'The builder used to build the custom platform.' },
)

export type Builder = Static<typeof BuilderSchema>

export const CreatePlatformVersionResultSchema = Type.Object(
  {
    PlatformSummary: Type.Optional(
      Type.Intersect([
        PlatformSummarySchema,
        Type.Any({
          description: 'Detailed information about the new version of the custom platform.',
        }),
      ]),
    ),
    Builder: Type.Optional(
      Type.Intersect([
        BuilderSchema,
        Type.Any({ description: 'The builder used to create the custom platform.' }),
      ]),
    ),
  },
  { ref: 'CreatePlatformVersionResult' },
)

export type CreatePlatformVersionResult = Static<typeof CreatePlatformVersionResultSchema>

export const TooManyPlatformsExceptionSchema = Type.Any({ ref: 'TooManyPlatformsException' })

export type TooManyPlatformsException = Static<typeof TooManyPlatformsExceptionSchema>

export const CreateStorageLocationResultMessageSchema = Type.Object(
  {
    S3Bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({ description: 'The name of the Amazon S3 bucket created.' }),
      ]),
    ),
  },
  {
    ref: 'CreateStorageLocationResultMessage',
    description: 'Results of a <a>CreateStorageLocationResult</a> call.',
    examples: [{ S3Bucket: 'elasticbeanstalk-us-west-2-0123456789012' }],
  },
)

export type CreateStorageLocationResultMessage = Static<
  typeof CreateStorageLocationResultMessageSchema
>

export const S3SubscriptionRequiredExceptionSchema = Type.Any({
  ref: 'S3SubscriptionRequiredException',
})

export type S3SubscriptionRequiredException = Static<typeof S3SubscriptionRequiredExceptionSchema>

export const OperationInProgressExceptionSchema = Type.Any({ ref: 'OperationInProgressException' })

export type OperationInProgressException = Static<typeof OperationInProgressExceptionSchema>

export const SourceBundleDeletionExceptionSchema = Type.Any({
  ref: 'SourceBundleDeletionException',
})

export type SourceBundleDeletionException = Static<typeof SourceBundleDeletionExceptionSchema>

export const DeletePlatformVersionResultSchema = Type.Object(
  {
    PlatformSummary: Type.Optional(
      Type.Intersect([
        PlatformSummarySchema,
        Type.Any({ description: 'Detailed information about the version of the custom platform.' }),
      ]),
    ),
  },
  { ref: 'DeletePlatformVersionResult' },
)

export type DeletePlatformVersionResult = Static<typeof DeletePlatformVersionResultSchema>

export const PlatformVersionStillReferencedExceptionSchema = Type.Any({
  ref: 'PlatformVersionStillReferencedException',
})

export type PlatformVersionStillReferencedException = Static<
  typeof PlatformVersionStillReferencedExceptionSchema
>

export const ResourceQuotaSchema = Type.Object(
  {
    Maximum: Type.Optional(
      Type.Intersect([
        BoxedIntSchema,
        Type.Any({
          description:
            'The maximum number of instances of this Elastic Beanstalk resource type that an AWS account can use.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceQuota',
    description:
      "The AWS Elastic Beanstalk quota information for a single resource type in an AWS account. It reflects the resource's limits for this account.",
  },
)

export type ResourceQuota = Static<typeof ResourceQuotaSchema>

export const ResourceQuotasSchema = Type.Object(
  {
    ApplicationQuota: Type.Optional(
      Type.Intersect([
        ResourceQuotaSchema,
        Type.Any({ description: 'The quota for applications in the AWS account.' }),
      ]),
    ),
    ApplicationVersionQuota: Type.Optional(
      Type.Intersect([
        ResourceQuotaSchema,
        Type.Any({ description: 'The quota for application versions in the AWS account.' }),
      ]),
    ),
    EnvironmentQuota: Type.Optional(
      Type.Intersect([
        ResourceQuotaSchema,
        Type.Any({ description: 'The quota for environments in the AWS account.' }),
      ]),
    ),
    ConfigurationTemplateQuota: Type.Optional(
      Type.Intersect([
        ResourceQuotaSchema,
        Type.Any({ description: 'The quota for configuration templates in the AWS account.' }),
      ]),
    ),
    CustomPlatformQuota: Type.Optional(
      Type.Intersect([
        ResourceQuotaSchema,
        Type.Any({ description: 'The quota for custom platforms in the AWS account.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceQuotas',
    description:
      'A set of per-resource AWS Elastic Beanstalk quotas associated with an AWS account. They reflect Elastic Beanstalk resource limits for this account.',
  },
)

export type ResourceQuotas = Static<typeof ResourceQuotasSchema>

export const DescribeAccountAttributesResultSchema = Type.Object(
  {
    ResourceQuotas: Type.Optional(
      Type.Intersect([
        ResourceQuotasSchema,
        Type.Any({
          description:
            'The Elastic Beanstalk resource quotas associated with the calling AWS account.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAccountAttributesResult' },
)

export type DescribeAccountAttributesResult = Static<typeof DescribeAccountAttributesResultSchema>

export const ApplicationVersionDescriptionListSchema = Type.Array(
  ApplicationVersionDescriptionSchema,
  { ref: 'ApplicationVersionDescriptionList' },
)

export type ApplicationVersionDescriptionList = Static<
  typeof ApplicationVersionDescriptionListSchema
>

export const ApplicationVersionDescriptionsMessageSchema = Type.Object(
  {
    ApplicationVersions: Type.Optional(
      Type.Intersect([
        ApplicationVersionDescriptionListSchema,
        Type.Any({
          description:
            'List of <code>ApplicationVersionDescription</code> objects sorted in order of creation.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'In a paginated request, the token that you can pass in a subsequent request to get the next response page.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationVersionDescriptionsMessage',
    description: 'Result message wrapping a list of application version descriptions.',
    examples: [
      {
        ApplicationVersions: [
          {
            ApplicationName: 'my-app',
            DateCreated: '2015-07-23T01:32:26.079Z',
            DateUpdated: '2015-07-23T01:32:26.079Z',
            Description: 'update cover page',
            SourceBundle: {
              S3Bucket: 'elasticbeanstalk-us-west-2-015321684451',
              S3Key: 'my-app/5026-stage-150723_224258.war',
            },
            VersionLabel: 'v2',
          },
          {
            ApplicationName: 'my-app',
            DateCreated: '2015-07-23T22:26:10.816Z',
            DateUpdated: '2015-07-23T22:26:10.816Z',
            Description: 'initial version',
            SourceBundle: {
              S3Bucket: 'elasticbeanstalk-us-west-2-015321684451',
              S3Key: 'my-app/5026-stage-150723_222618.war',
            },
            VersionLabel: 'v1',
          },
        ],
      },
    ],
  },
)

export type ApplicationVersionDescriptionsMessage = Static<
  typeof ApplicationVersionDescriptionsMessageSchema
>

export const ApplicationDescriptionListSchema = Type.Array(ApplicationDescriptionSchema, {
  ref: 'ApplicationDescriptionList',
})

export type ApplicationDescriptionList = Static<typeof ApplicationDescriptionListSchema>

export const ApplicationDescriptionsMessageSchema = Type.Object(
  {
    Applications: Type.Optional(
      Type.Intersect([
        ApplicationDescriptionListSchema,
        Type.Any({
          description: 'This parameter contains a list of <a>ApplicationDescription</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationDescriptionsMessage',
    description: 'Result message containing a list of application descriptions.',
    examples: [
      {
        Applications: [
          {
            ApplicationName: 'ruby',
            ConfigurationTemplates: [],
            DateCreated: '2015-08-13T21:05:44.376Z',
            DateUpdated: '2015-08-13T21:05:44.376Z',
            Versions: ['Sample Application'],
          },
          {
            ApplicationName: 'pythonsample',
            ConfigurationTemplates: [],
            DateCreated: '2015-08-13T19:05:43.637Z',
            DateUpdated: '2015-08-13T19:05:43.637Z',
            Description: 'Application created from the EB CLI using "eb init"',
            Versions: ['Sample Application'],
          },
          {
            ApplicationName: 'nodejs-example',
            ConfigurationTemplates: [],
            DateCreated: '2015-08-06T17:50:02.486Z',
            DateUpdated: '2015-08-06T17:50:02.486Z',
            Versions: ['add elasticache', 'First Release'],
          },
        ],
      },
    ],
  },
)

export type ApplicationDescriptionsMessage = Static<typeof ApplicationDescriptionsMessageSchema>

export const ConfigurationOptionDefaultValueSchema = Type.String({
  ref: 'ConfigurationOptionDefaultValue',
})

export type ConfigurationOptionDefaultValue = Static<typeof ConfigurationOptionDefaultValueSchema>

export const ConfigurationOptionSeveritySchema = Type.String({ ref: 'ConfigurationOptionSeverity' })

export type ConfigurationOptionSeverity = Static<typeof ConfigurationOptionSeveritySchema>

export const UserDefinedOptionSchema = Type.Boolean({ ref: 'UserDefinedOption' })

export type UserDefinedOption = Static<typeof UserDefinedOptionSchema>

export const ConfigurationOptionValueTypeSchema = Type.Union(
  [Type.Literal('Scalar'), Type.Literal('List')],
  { ref: 'ConfigurationOptionValueType' },
)

export type ConfigurationOptionValueType = Static<typeof ConfigurationOptionValueTypeSchema>

export const ConfigurationOptionPossibleValueSchema = Type.String({
  ref: 'ConfigurationOptionPossibleValue',
})

export type ConfigurationOptionPossibleValue = Static<typeof ConfigurationOptionPossibleValueSchema>

export const ConfigurationOptionPossibleValuesSchema = Type.Array(
  ConfigurationOptionPossibleValueSchema,
  { ref: 'ConfigurationOptionPossibleValues' },
)

export type ConfigurationOptionPossibleValues = Static<
  typeof ConfigurationOptionPossibleValuesSchema
>

export const OptionRestrictionMinValueSchema = Type.Integer({ ref: 'OptionRestrictionMinValue' })

export type OptionRestrictionMinValue = Static<typeof OptionRestrictionMinValueSchema>

export const OptionRestrictionMaxValueSchema = Type.Integer({ ref: 'OptionRestrictionMaxValue' })

export type OptionRestrictionMaxValue = Static<typeof OptionRestrictionMaxValueSchema>

export const OptionRestrictionMaxLengthSchema = Type.Integer({ ref: 'OptionRestrictionMaxLength' })

export type OptionRestrictionMaxLength = Static<typeof OptionRestrictionMaxLengthSchema>

export const RegexPatternSchema = Type.String({ ref: 'RegexPattern' })

export type RegexPattern = Static<typeof RegexPatternSchema>

export const RegexLabelSchema = Type.String({ ref: 'RegexLabel' })

export type RegexLabel = Static<typeof RegexLabelSchema>

export const OptionRestrictionRegexSchema = Type.Object(
  {
    Pattern: Type.Optional(
      Type.Intersect([
        RegexPatternSchema,
        Type.Any({
          description:
            'The regular expression pattern that a string configuration option value with this restriction must match.',
        }),
      ]),
    ),
    Label: Type.Optional(
      Type.Intersect([
        RegexLabelSchema,
        Type.Any({ description: 'A unique name representing this regular expression.' }),
      ]),
    ),
  },
  {
    ref: 'OptionRestrictionRegex',
    description:
      'A regular expression representing a restriction on a string configuration option value.',
  },
)

export type OptionRestrictionRegex = Static<typeof OptionRestrictionRegexSchema>

export const ConfigurationOptionDescriptionSchema = Type.Object(
  {
    Namespace: Type.Optional(
      Type.Intersect([
        OptionNamespaceSchema,
        Type.Any({
          description: "A unique namespace identifying the option's associated AWS resource.",
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ConfigurationOptionNameSchema,
        Type.Any({ description: 'The name of the configuration option.' }),
      ]),
    ),
    DefaultValue: Type.Optional(
      Type.Intersect([
        ConfigurationOptionDefaultValueSchema,
        Type.Any({ description: 'The default value for this configuration option.' }),
      ]),
    ),
    ChangeSeverity: Type.Optional(
      Type.Intersect([
        ConfigurationOptionSeveritySchema,
        Type.Any({
          description:
            '<p>An indication of which action is required if the value for this configuration option changes:</p> <ul> <li> <p> <code>NoInterruption</code> : There is no interruption to the environment or application availability.</p> </li> <li> <p> <code>RestartEnvironment</code> : The environment is entirely restarted, all AWS resources are deleted and recreated, and the environment is unavailable during the process.</p> </li> <li> <p> <code>RestartApplicationServer</code> : The environment is available the entire time. However, a short application outage occurs when the application servers on the running Amazon EC2 instances are restarted.</p> </li> </ul>',
        }),
      ]),
    ),
    UserDefined: Type.Optional(
      Type.Intersect([
        UserDefinedOptionSchema,
        Type.Any({
          description:
            '<p>An indication of whether the user defined this configuration option:</p> <ul> <li> <p> <code>true</code> : This configuration option was defined by the user. It is a valid choice for specifying if this as an <code>Option to Remove</code> when updating configuration settings. </p> </li> <li> <p> <code>false</code> : This configuration was not defined by the user.</p> </li> </ul> <p> Constraint: You can remove only <code>UserDefined</code> options from a configuration. </p> <p> Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    ValueType: Type.Optional(
      Type.Intersect([
        ConfigurationOptionValueTypeSchema,
        Type.Any({
          description:
            '<p>An indication of which type of values this option has and whether it is allowable to select one or more than one of the possible values:</p> <ul> <li> <p> <code>Scalar</code> : Values for this option are a single selection from the possible values, or an unformatted string, or numeric value governed by the <code>MIN/MAX/Regex</code> constraints.</p> </li> <li> <p> <code>List</code> : Values for this option are multiple selections from the possible values.</p> </li> <li> <p> <code>Boolean</code> : Values for this option are either <code>true</code> or <code>false</code> .</p> </li> <li> <p> <code>Json</code> : Values for this option are a JSON representation of a <code>ConfigDocument</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    ValueOptions: Type.Optional(
      Type.Intersect([
        ConfigurationOptionPossibleValuesSchema,
        Type.Any({
          description:
            'If specified, values for the configuration option are selected from this list.',
        }),
      ]),
    ),
    MinValue: Type.Optional(
      Type.Intersect([
        OptionRestrictionMinValueSchema,
        Type.Any({
          description:
            'If specified, the configuration option must be a numeric value greater than this value.',
        }),
      ]),
    ),
    MaxValue: Type.Optional(
      Type.Intersect([
        OptionRestrictionMaxValueSchema,
        Type.Any({
          description:
            'If specified, the configuration option must be a numeric value less than this value.',
        }),
      ]),
    ),
    MaxLength: Type.Optional(
      Type.Intersect([
        OptionRestrictionMaxLengthSchema,
        Type.Any({
          description:
            'If specified, the configuration option must be a string value no longer than this value.',
        }),
      ]),
    ),
    Regex: Type.Optional(
      Type.Intersect([
        OptionRestrictionRegexSchema,
        Type.Any({
          description:
            'If specified, the configuration option must be a string value that satisfies this regular expression.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfigurationOptionDescription',
    description: 'Describes the possible values for a configuration option.',
  },
)

export type ConfigurationOptionDescription = Static<typeof ConfigurationOptionDescriptionSchema>

export const ConfigurationOptionDescriptionsListSchema = Type.Array(
  ConfigurationOptionDescriptionSchema,
  { ref: 'ConfigurationOptionDescriptionsList' },
)

export type ConfigurationOptionDescriptionsList = Static<
  typeof ConfigurationOptionDescriptionsListSchema
>

export const ConfigurationOptionsDescriptionSchema = Type.Object(
  {
    SolutionStackName: Type.Optional(
      Type.Intersect([
        SolutionStackNameSchema,
        Type.Any({
          description: 'The name of the solution stack these configuration options belong to.',
        }),
      ]),
    ),
    PlatformArn: Type.Optional(
      Type.Intersect([
        PlatformArnSchema,
        Type.Any({ description: 'The ARN of the platform version.' }),
      ]),
    ),
    Options: Type.Optional(
      Type.Intersect([
        ConfigurationOptionDescriptionsListSchema,
        Type.Any({ description: ' A list of <a>ConfigurationOptionDescription</a>. ' }),
      ]),
    ),
  },
  {
    ref: 'ConfigurationOptionsDescription',
    description: 'Describes the settings for a specified configuration set.',
    examples: [
      {
        Options: [
          {
            ChangeSeverity: 'NoInterruption',
            DefaultValue: '30',
            MaxValue: 300,
            MinValue: 5,
            Name: 'Interval',
            Namespace: 'aws:elb:healthcheck',
            UserDefined: false,
            ValueType: 'Scalar',
          },
          {
            ChangeSeverity: 'NoInterruption',
            DefaultValue: '2000000',
            MinValue: 0,
            Name: 'LowerThreshold',
            Namespace: 'aws:autoscaling:trigger',
            UserDefined: false,
            ValueType: 'Scalar',
          },
        ],
      },
    ],
  },
)

export type ConfigurationOptionsDescription = Static<typeof ConfigurationOptionsDescriptionSchema>

export const ConfigurationSettingsDescriptionListSchema = Type.Array(
  ConfigurationSettingsDescriptionSchema,
  { ref: 'ConfigurationSettingsDescriptionList' },
)

export type ConfigurationSettingsDescriptionList = Static<
  typeof ConfigurationSettingsDescriptionListSchema
>

export const ConfigurationSettingsDescriptionsSchema = Type.Object(
  {
    ConfigurationSettings: Type.Optional(
      Type.Intersect([
        ConfigurationSettingsDescriptionListSchema,
        Type.Any({ description: ' A list of <a>ConfigurationSettingsDescription</a>. ' }),
      ]),
    ),
  },
  {
    ref: 'ConfigurationSettingsDescriptions',
    description:
      'The results from a request to change the configuration settings of an environment.',
    examples: [
      {
        ConfigurationSettings: [
          {
            ApplicationName: 'my-app',
            DateCreated: '2015-08-13T19:16:25Z',
            DateUpdated: '2015-08-13T23:30:07Z',
            DeploymentStatus: 'deployed',
            Description: 'Environment created from the EB CLI using "eb create"',
            EnvironmentName: 'my-env',
            OptionSettings: [
              {
                Namespace: 'aws:autoscaling:asg',
                OptionName: 'Availability Zones',
                ResourceName: 'AWSEBAutoScalingGroup',
                Value: 'Any',
              },
              {
                Namespace: 'aws:autoscaling:asg',
                OptionName: 'Cooldown',
                ResourceName: 'AWSEBAutoScalingGroup',
                Value: '360',
              },
              {
                Namespace: 'aws:elb:policies',
                OptionName: 'ConnectionDrainingTimeout',
                ResourceName: 'AWSEBLoadBalancer',
                Value: '20',
              },
              {
                Namespace: 'aws:elb:policies',
                OptionName: 'ConnectionSettingIdleTimeout',
                ResourceName: 'AWSEBLoadBalancer',
                Value: '60',
              },
            ],
            SolutionStackName: '64bit Amazon Linux 2015.03 v2.0.0 running Tomcat 8 Java 8',
          },
        ],
      },
    ],
  },
)

export type ConfigurationSettingsDescriptions = Static<
  typeof ConfigurationSettingsDescriptionsSchema
>

export const CauseSchema = Type.String({ ref: 'Cause', minLength: 1, maxLength: 255 })

export type Cause = Static<typeof CauseSchema>

export const CausesSchema = Type.Array(CauseSchema, { ref: 'Causes' })

export type Causes = Static<typeof CausesSchema>

export const NullableIntegerSchema = Type.Integer({ ref: 'NullableInteger' })

export type NullableInteger = Static<typeof NullableIntegerSchema>

export const RequestCountSchema = Type.Integer({ ref: 'RequestCount' })

export type RequestCount = Static<typeof RequestCountSchema>

export const StatusCodesSchema = Type.Object(
  {
    Status2xx: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The percentage of requests over the last 10 seconds that resulted in a 2xx (200, 201, etc.) status code.',
        }),
      ]),
    ),
    Status3xx: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The percentage of requests over the last 10 seconds that resulted in a 3xx (300, 301, etc.) status code.',
        }),
      ]),
    ),
    Status4xx: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The percentage of requests over the last 10 seconds that resulted in a 4xx (400, 401, etc.) status code.',
        }),
      ]),
    ),
    Status5xx: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The percentage of requests over the last 10 seconds that resulted in a 5xx (500, 501, etc.) status code.',
        }),
      ]),
    ),
  },
  {
    ref: 'StatusCodes',
    description:
      'Represents the percentage of requests over the last 10 seconds that resulted in each type of status code response. For more information, see <a href="http://www.w3.org/Protocols/rfc2616/rfc2616-sec10.html">Status Code Definitions</a>.',
  },
)

export type StatusCodes = Static<typeof StatusCodesSchema>

export const NullableDoubleSchema = Type.Number({ ref: 'NullableDouble' })

export type NullableDouble = Static<typeof NullableDoubleSchema>

export const LatencySchema = Type.Object(
  {
    P999: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'The average latency for the slowest 0.1 percent of requests over the last 10 seconds.',
        }),
      ]),
    ),
    P99: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'The average latency for the slowest 1 percent of requests over the last 10 seconds.',
        }),
      ]),
    ),
    P95: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'The average latency for the slowest 5 percent of requests over the last 10 seconds.',
        }),
      ]),
    ),
    P90: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'The average latency for the slowest 10 percent of requests over the last 10 seconds.',
        }),
      ]),
    ),
    P85: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'The average latency for the slowest 15 percent of requests over the last 10 seconds.',
        }),
      ]),
    ),
    P75: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'The average latency for the slowest 25 percent of requests over the last 10 seconds.',
        }),
      ]),
    ),
    P50: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'The average latency for the slowest 50 percent of requests over the last 10 seconds.',
        }),
      ]),
    ),
    P10: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'The average latency for the slowest 90 percent of requests over the last 10 seconds.',
        }),
      ]),
    ),
  },
  {
    ref: 'Latency',
    description:
      'Represents the average latency for the slowest X percent of requests over the last 10 seconds.',
  },
)

export type Latency = Static<typeof LatencySchema>

export const ApplicationMetricsSchema = Type.Object(
  {
    Duration: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The amount of time that the metrics cover (usually 10 seconds). For example, you might have 5 requests (<code>request_count</code>) within the most recent time slice of 10 seconds (<code>duration</code>).',
        }),
      ]),
    ),
    RequestCount: Type.Optional(
      Type.Intersect([
        RequestCountSchema,
        Type.Any({
          description:
            'Average number of requests handled by the web server per second over the last 10 seconds.',
        }),
      ]),
    ),
    StatusCodes: Type.Optional(
      Type.Intersect([
        StatusCodesSchema,
        Type.Any({
          description:
            'Represents the percentage of requests over the last 10 seconds that resulted in each type of status code response.',
        }),
      ]),
    ),
    Latency: Type.Optional(
      Type.Intersect([
        LatencySchema,
        Type.Any({
          description:
            'Represents the average latency for the slowest X percent of requests over the last 10 seconds. Latencies are in seconds with one millisecond resolution.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationMetrics',
    description: 'Application request metrics for an AWS Elastic Beanstalk environment.',
  },
)

export type ApplicationMetrics = Static<typeof ApplicationMetricsSchema>

export const InstanceHealthSummarySchema = Type.Object(
  {
    NoData: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            ' <b>Grey.</b> AWS Elastic Beanstalk and the health agent are reporting no data on an instance.',
        }),
      ]),
    ),
    Unknown: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            ' <b>Grey.</b> AWS Elastic Beanstalk and the health agent are reporting an insufficient amount of data on an instance.',
        }),
      ]),
    ),
    Pending: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            ' <b>Grey.</b> An operation is in progress on an instance within the command timeout.',
        }),
      ]),
    ),
    Ok: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            ' <b>Green.</b> An instance is passing health checks and the health agent is not reporting any problems.',
        }),
      ]),
    ),
    Info: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: ' <b>Green.</b> An operation is in progress on an instance.' }),
      ]),
    ),
    Warning: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            ' <b>Yellow.</b> The health agent is reporting a moderate number of request failures or other issues for an instance or environment.',
        }),
      ]),
    ),
    Degraded: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            ' <b>Red.</b> The health agent is reporting a high number of request failures or other issues for an instance or environment.',
        }),
      ]),
    ),
    Severe: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            ' <b>Red.</b> The health agent is reporting a very high number of request failures or other issues for an instance or environment.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceHealthSummary',
    description:
      'Represents summary information about the health of an instance. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
  },
)

export type InstanceHealthSummary = Static<typeof InstanceHealthSummarySchema>

export const RefreshedAtSchema = Type.String({ ref: 'RefreshedAt', format: 'date-time' })

export type RefreshedAt = Static<typeof RefreshedAtSchema>

export const DescribeEnvironmentHealthResultSchema = Type.Object(
  {
    EnvironmentName: Type.Optional(
      Type.Intersect([EnvironmentNameSchema, Type.Any({ description: "The environment's name." })]),
    ),
    HealthStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">health status</a> of the environment. For example, <code>Ok</code>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EnvironmentHealthSchema,
        Type.Any({
          description:
            "The environment's operational status. <code>Ready</code>, <code>Launching</code>, <code>Updating</code>, <code>Terminating</code>, or <code>Terminated</code>.",
        }),
      ]),
    ),
    Color: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">health color</a> of the environment.',
        }),
      ]),
    ),
    Causes: Type.Optional(
      Type.Intersect([
        CausesSchema,
        Type.Any({
          description:
            "Descriptions of the data that contributed to the environment's current health status.",
        }),
      ]),
    ),
    ApplicationMetrics: Type.Optional(
      Type.Intersect([
        ApplicationMetricsSchema,
        Type.Any({ description: 'Application request metrics for the environment.' }),
      ]),
    ),
    InstancesHealth: Type.Optional(
      Type.Intersect([
        InstanceHealthSummarySchema,
        Type.Any({
          description: 'Summary health information for the instances in the environment.',
        }),
      ]),
    ),
    RefreshedAt: Type.Optional(
      Type.Intersect([
        RefreshedAtSchema,
        Type.Any({ description: 'The date and time that the health information was retrieved.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeEnvironmentHealthResult',
    description: 'Health details for an AWS Elastic Beanstalk environment.',
    examples: [
      {
        ApplicationMetrics: {
          Duration: 10,
          Latency: {
            P10: 0.001,
            P50: 0.001,
            P75: 0.002,
            P85: 0.003,
            P90: 0.003,
            P95: 0.004,
            P99: 0.004,
            P999: 0.004,
          },
          RequestCount: 45,
          StatusCodes: { Status2xx: 45, Status3xx: 0, Status4xx: 0, Status5xx: 0 },
        },
        Causes: [],
        Color: 'Green',
        EnvironmentName: 'my-env',
        HealthStatus: 'Ok',
        InstancesHealth: {
          Degraded: 0,
          Info: 0,
          NoData: 0,
          Ok: 1,
          Pending: 0,
          Severe: 0,
          Unknown: 0,
          Warning: 0,
        },
        RefreshedAt: '2015-08-20T21:09:18Z',
      },
    ],
  },
)

export type DescribeEnvironmentHealthResult = Static<typeof DescribeEnvironmentHealthResultSchema>

export const EnvironmentHealthAttributeSchema = Type.Union(
  [
    Type.Literal('Status'),
    Type.Literal('Color'),
    Type.Literal('Causes'),
    Type.Literal('ApplicationMetrics'),
    Type.Literal('InstancesHealth'),
    Type.Literal('All'),
    Type.Literal('HealthStatus'),
    Type.Literal('RefreshedAt'),
  ],
  { ref: 'EnvironmentHealthAttribute' },
)

export type EnvironmentHealthAttribute = Static<typeof EnvironmentHealthAttributeSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const FailureTypeSchema = Type.Union(
  [
    Type.Literal('UpdateCancelled'),
    Type.Literal('CancellationFailed'),
    Type.Literal('RollbackFailed'),
    Type.Literal('RollbackSuccessful'),
    Type.Literal('InternalFailure'),
    Type.Literal('InvalidEnvironmentState'),
    Type.Literal('PermissionsError'),
  ],
  { ref: 'FailureType' },
)

export type FailureType = Static<typeof FailureTypeSchema>

export const ActionHistoryStatusSchema = Type.Union(
  [Type.Literal('Completed'), Type.Literal('Failed'), Type.Literal('Unknown')],
  { ref: 'ActionHistoryStatus' },
)

export type ActionHistoryStatus = Static<typeof ActionHistoryStatusSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ManagedActionHistoryItemSchema = Type.Object(
  {
    ActionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the managed action.' }),
      ]),
    ),
    ActionType: Type.Optional(
      Type.Intersect([
        ActionTypeSchema,
        Type.Any({ description: 'The type of the managed action.' }),
      ]),
    ),
    ActionDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the managed action.' }),
      ]),
    ),
    FailureType: Type.Optional(
      Type.Intersect([
        FailureTypeSchema,
        Type.Any({ description: 'If the action failed, the type of failure.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ActionHistoryStatusSchema,
        Type.Any({ description: 'The status of the action.' }),
      ]),
    ),
    FailureDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the action failed, a description of the failure.' }),
      ]),
    ),
    ExecutedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the action started executing.' }),
      ]),
    ),
    FinishedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the action finished executing.' }),
      ]),
    ),
  },
  {
    ref: 'ManagedActionHistoryItem',
    description: 'The record of a completed or failed managed action.',
  },
)

export type ManagedActionHistoryItem = Static<typeof ManagedActionHistoryItemSchema>

export const ManagedActionHistoryItemsSchema = Type.Array(ManagedActionHistoryItemSchema, {
  ref: 'ManagedActionHistoryItems',
  minItems: 1,
  maxItems: 100,
})

export type ManagedActionHistoryItems = Static<typeof ManagedActionHistoryItemsSchema>

export const DescribeEnvironmentManagedActionHistoryResultSchema = Type.Object(
  {
    ManagedActionHistoryItems: Type.Optional(
      Type.Intersect([
        ManagedActionHistoryItemsSchema,
        Type.Any({ description: 'A list of completed and failed managed actions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A pagination token that you pass to <a>DescribeEnvironmentManagedActionHistory</a> to get the next page of results.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeEnvironmentManagedActionHistoryResult',
    description: 'A result message containing a list of completed and failed managed actions.',
  },
)

export type DescribeEnvironmentManagedActionHistoryResult = Static<
  typeof DescribeEnvironmentManagedActionHistoryResultSchema
>

export const ActionStatusSchema = Type.Union(
  [
    Type.Literal('Scheduled'),
    Type.Literal('Pending'),
    Type.Literal('Running'),
    Type.Literal('Unknown'),
  ],
  { ref: 'ActionStatus' },
)

export type ActionStatus = Static<typeof ActionStatusSchema>

export const ManagedActionSchema = Type.Object(
  {
    ActionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the managed action.' }),
      ]),
    ),
    ActionDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the managed action.' }),
      ]),
    ),
    ActionType: Type.Optional(
      Type.Intersect([ActionTypeSchema, Type.Any({ description: 'The type of managed action.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ActionStatusSchema,
        Type.Any({
          description:
            'The status of the managed action. If the action is <code>Scheduled</code>, you can apply it immediately with <a>ApplyEnvironmentManagedAction</a>.',
        }),
      ]),
    ),
    WindowStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The start time of the maintenance window in which the managed action will execute.',
        }),
      ]),
    ),
  },
  { ref: 'ManagedAction', description: 'The record of an upcoming or in-progress managed action.' },
)

export type ManagedAction = Static<typeof ManagedActionSchema>

export const ManagedActionsSchema = Type.Array(ManagedActionSchema, {
  ref: 'ManagedActions',
  minItems: 1,
  maxItems: 100,
})

export type ManagedActions = Static<typeof ManagedActionsSchema>

export const DescribeEnvironmentManagedActionsResultSchema = Type.Object(
  {
    ManagedActions: Type.Optional(
      Type.Intersect([
        ManagedActionsSchema,
        Type.Any({ description: 'A list of upcoming and in-progress managed actions.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeEnvironmentManagedActionsResult',
    description: 'The result message containing a list of managed actions.',
  },
)

export type DescribeEnvironmentManagedActionsResult = Static<
  typeof DescribeEnvironmentManagedActionsResultSchema
>

export const ResourceIdSchema = Type.String({ ref: 'ResourceId' })

export type ResourceId = Static<typeof ResourceIdSchema>

export const AutoScalingGroupSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The name of the <code>AutoScalingGroup</code> . ' }),
      ]),
    ),
  },
  { ref: 'AutoScalingGroup', description: 'Describes an Auto Scaling launch configuration.' },
)

export type AutoScalingGroup = Static<typeof AutoScalingGroupSchema>

export const AutoScalingGroupListSchema = Type.Array(AutoScalingGroupSchema, {
  ref: 'AutoScalingGroupList',
})

export type AutoScalingGroupList = Static<typeof AutoScalingGroupListSchema>

export const InstanceSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the Amazon EC2 instance.' }),
      ]),
    ),
  },
  { ref: 'Instance', description: 'The description of an Amazon EC2 instance.' },
)

export type Instance = Static<typeof InstanceSchema>

export const InstanceListSchema = Type.Array(InstanceSchema, { ref: 'InstanceList' })

export type InstanceList = Static<typeof InstanceListSchema>

export const LaunchConfigurationSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The name of the launch configuration.' }),
      ]),
    ),
  },
  { ref: 'LaunchConfiguration', description: 'Describes an Auto Scaling launch configuration.' },
)

export type LaunchConfiguration = Static<typeof LaunchConfigurationSchema>

export const LaunchConfigurationListSchema = Type.Array(LaunchConfigurationSchema, {
  ref: 'LaunchConfigurationList',
})

export type LaunchConfigurationList = Static<typeof LaunchConfigurationListSchema>

export const LaunchTemplateSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the launch template.' }),
      ]),
    ),
  },
  { ref: 'LaunchTemplate', description: 'Describes an Amazon EC2 launch template.' },
)

export type LaunchTemplate = Static<typeof LaunchTemplateSchema>

export const LaunchTemplateListSchema = Type.Array(LaunchTemplateSchema, {
  ref: 'LaunchTemplateList',
})

export type LaunchTemplateList = Static<typeof LaunchTemplateListSchema>

export const LoadBalancerSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The name of the LoadBalancer.' }),
      ]),
    ),
  },
  { ref: 'LoadBalancer', description: 'Describes a LoadBalancer.' },
)

export type LoadBalancer = Static<typeof LoadBalancerSchema>

export const LoadBalancerListSchema = Type.Array(LoadBalancerSchema, { ref: 'LoadBalancerList' })

export type LoadBalancerList = Static<typeof LoadBalancerListSchema>

export const TriggerSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The name of the trigger.' })]),
    ),
  },
  { ref: 'Trigger', description: 'Describes a trigger.' },
)

export type Trigger = Static<typeof TriggerSchema>

export const TriggerListSchema = Type.Array(TriggerSchema, { ref: 'TriggerList' })

export type TriggerList = Static<typeof TriggerListSchema>

export const QueueSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the queue.' })]),
    ),
    URL: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The URL of the queue.' })]),
    ),
  },
  { ref: 'Queue', description: 'Describes a queue.' },
)

export type Queue = Static<typeof QueueSchema>

export const QueueListSchema = Type.Array(QueueSchema, { ref: 'QueueList' })

export type QueueList = Static<typeof QueueListSchema>

export const EnvironmentResourceDescriptionSchema = Type.Object(
  {
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({ description: 'The name of the environment.' }),
      ]),
    ),
    AutoScalingGroups: Type.Optional(
      Type.Intersect([
        AutoScalingGroupListSchema,
        Type.Any({ description: ' The <code>AutoScalingGroups</code> used by this environment. ' }),
      ]),
    ),
    Instances: Type.Optional(
      Type.Intersect([
        InstanceListSchema,
        Type.Any({ description: 'The Amazon EC2 instances used by this environment.' }),
      ]),
    ),
    LaunchConfigurations: Type.Optional(
      Type.Intersect([
        LaunchConfigurationListSchema,
        Type.Any({
          description: 'The Auto Scaling launch configurations in use by this environment.',
        }),
      ]),
    ),
    LaunchTemplates: Type.Optional(
      Type.Intersect([
        LaunchTemplateListSchema,
        Type.Any({ description: 'The Amazon EC2 launch templates in use by this environment.' }),
      ]),
    ),
    LoadBalancers: Type.Optional(
      Type.Intersect([
        LoadBalancerListSchema,
        Type.Any({ description: 'The LoadBalancers in use by this environment.' }),
      ]),
    ),
    Triggers: Type.Optional(
      Type.Intersect([
        TriggerListSchema,
        Type.Any({
          description: 'The <code>AutoScaling</code> triggers in use by this environment. ',
        }),
      ]),
    ),
    Queues: Type.Optional(
      Type.Intersect([
        QueueListSchema,
        Type.Any({ description: 'The queues used by this environment.' }),
      ]),
    ),
  },
  {
    ref: 'EnvironmentResourceDescription',
    description: 'Describes the AWS resources in use by this environment. This data is live.',
  },
)

export type EnvironmentResourceDescription = Static<typeof EnvironmentResourceDescriptionSchema>

export const EnvironmentResourceDescriptionsMessageSchema = Type.Object(
  {
    EnvironmentResources: Type.Optional(
      Type.Intersect([
        EnvironmentResourceDescriptionSchema,
        Type.Any({ description: ' A list of <a>EnvironmentResourceDescription</a>. ' }),
      ]),
    ),
  },
  {
    ref: 'EnvironmentResourceDescriptionsMessage',
    description: 'Result message containing a list of environment resource descriptions.',
    examples: [
      {
        EnvironmentResources: {
          AutoScalingGroups: [
            { Name: 'awseb-e-qu3fyyjyjs-stack-AWSEBAutoScalingGroup-QSB2ZO88SXZT' },
          ],
          EnvironmentName: 'my-env',
          Instances: [{ Id: 'i-0c91c786' }],
          LaunchConfigurations: [
            { Name: 'awseb-e-qu3fyyjyjs-stack-AWSEBAutoScalingLaunchConfiguration-1UUVQIBC96TQ2' },
          ],
          LoadBalancers: [{ Name: 'awseb-e-q-AWSEBLoa-1EEPZ0K98BIF0' }],
          Queues: [],
          Triggers: [],
        },
      },
    ],
  },
)

export type EnvironmentResourceDescriptionsMessage = Static<
  typeof EnvironmentResourceDescriptionsMessageSchema
>

export const EventDateSchema = Type.String({ ref: 'EventDate', format: 'date-time' })

export type EventDate = Static<typeof EventDateSchema>

export const EventMessageSchema = Type.String({ ref: 'EventMessage' })

export type EventMessage = Static<typeof EventMessageSchema>

export const RequestIdSchema = Type.String({ ref: 'RequestId' })

export type RequestId = Static<typeof RequestIdSchema>

export const EventSeveritySchema = Type.Union(
  [
    Type.Literal('TRACE'),
    Type.Literal('DEBUG'),
    Type.Literal('INFO'),
    Type.Literal('WARN'),
    Type.Literal('ERROR'),
    Type.Literal('FATAL'),
  ],
  { ref: 'EventSeverity' },
)

export type EventSeverity = Static<typeof EventSeveritySchema>

export const EventDescriptionSchema = Type.Object(
  {
    EventDate: Type.Optional(
      Type.Intersect([
        EventDateSchema,
        Type.Any({ description: 'The date when the event occurred.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([EventMessageSchema, Type.Any({ description: 'The event message.' })]),
    ),
    ApplicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({ description: 'The application associated with the event.' }),
      ]),
    ),
    VersionLabel: Type.Optional(
      Type.Intersect([
        VersionLabelSchema,
        Type.Any({
          description: 'The release label for the application version associated with this event.',
        }),
      ]),
    ),
    TemplateName: Type.Optional(
      Type.Intersect([
        ConfigurationTemplateNameSchema,
        Type.Any({ description: 'The name of the configuration associated with this event.' }),
      ]),
    ),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({ description: 'The name of the environment associated with this event.' }),
      ]),
    ),
    PlatformArn: Type.Optional(
      Type.Intersect([
        PlatformArnSchema,
        Type.Any({ description: 'The ARN of the platform version.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        RequestIdSchema,
        Type.Any({ description: 'The web service request ID for the activity of this event.' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        EventSeveritySchema,
        Type.Any({ description: 'The severity level of this event.' }),
      ]),
    ),
  },
  { ref: 'EventDescription', description: 'Describes an event.' },
)

export type EventDescription = Static<typeof EventDescriptionSchema>

export const EventDescriptionListSchema = Type.Array(EventDescriptionSchema, {
  ref: 'EventDescriptionList',
})

export type EventDescriptionList = Static<typeof EventDescriptionListSchema>

export const EventDescriptionsMessageSchema = Type.Object(
  {
    Events: Type.Optional(
      Type.Intersect([
        EventDescriptionListSchema,
        Type.Any({ description: ' A list of <a>EventDescription</a>. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            ' If returned, this indicates that there are more results to obtain. Use this token in the next <a>DescribeEvents</a> call to get the next batch of events. ',
        }),
      ]),
    ),
  },
  {
    ref: 'EventDescriptionsMessage',
    description: 'Result message wrapping a list of event descriptions.',
    examples: [
      {
        Events: [
          {
            ApplicationName: 'my-app',
            EnvironmentName: 'my-env',
            EventDate: '2015-08-20T07:06:53.535Z',
            Message: 'Environment health has transitioned from Info to Ok.',
            Severity: 'INFO',
          },
          {
            ApplicationName: 'my-app',
            EnvironmentName: 'my-env',
            EventDate: '2015-08-20T07:06:02.049Z',
            Message: 'Environment update completed successfully.',
            RequestId: 'b7f3960b-4709-11e5-ba1e-07e16200da41',
            Severity: 'INFO',
          },
          {
            ApplicationName: 'my-app',
            EnvironmentName: 'my-env',
            EventDate: '2015-08-13T19:16:27.561Z',
            Message:
              'Using elasticbeanstalk-us-west-2-012445113685 as Amazon S3 storage bucket for environment data.',
            RequestId: 'ca8dfbf6-41ef-11e5-988b-651aa638f46b',
            Severity: 'INFO',
          },
          {
            ApplicationName: 'my-app',
            EnvironmentName: 'my-env',
            EventDate: '2015-08-13T19:16:26.581Z',
            Message: 'createEnvironment is starting.',
            RequestId: 'cdfba8f6-41ef-11e5-988b-65638f41aa6b',
            Severity: 'INFO',
          },
        ],
      },
    ],
  },
)

export type EventDescriptionsMessage = Static<typeof EventDescriptionsMessageSchema>

export const InstanceIdSchema = Type.String({ ref: 'InstanceId', minLength: 1, maxLength: 255 })

export type InstanceId = Static<typeof InstanceIdSchema>

export const LaunchedAtSchema = Type.String({ ref: 'LaunchedAt', format: 'date-time' })

export type LaunchedAt = Static<typeof LaunchedAtSchema>

export const CPUUtilizationSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'Percentage of time that the CPU has spent in the <code>User</code> state over the last 10 seconds.',
        }),
      ]),
    ),
    Nice: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>Nice</code> state over the last 10 seconds.</p>',
        }),
      ]),
    ),
    System: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>System</code> state over the last 10 seconds.</p>',
        }),
      ]),
    ),
    Idle: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'Percentage of time that the CPU has spent in the <code>Idle</code> state over the last 10 seconds.',
        }),
      ]),
    ),
    IOWait: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>I/O Wait</code> state over the last 10 seconds.</p>',
        }),
      ]),
    ),
    IRQ: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>IRQ</code> state over the last 10 seconds.</p>',
        }),
      ]),
    ),
    SoftIRQ: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>SoftIRQ</code> state over the last 10 seconds.</p>',
        }),
      ]),
    ),
    Privileged: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            '<p>Available on Windows environments only.</p> <p>Percentage of time that the CPU has spent in the <code>Privileged</code> state over the last 10 seconds.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CPUUtilization', description: 'CPU utilization metrics for an instance.' },
)

export type CPUUtilization = Static<typeof CPUUtilizationSchema>

export const LoadAverageValueSchema = Type.Number({ ref: 'LoadAverageValue' })

export type LoadAverageValue = Static<typeof LoadAverageValueSchema>

export const LoadAverageSchema = Type.Array(LoadAverageValueSchema, { ref: 'LoadAverage' })

export type LoadAverage = Static<typeof LoadAverageSchema>

export const SystemStatusSchema = Type.Object(
  {
    CPUUtilization: Type.Optional(
      Type.Intersect([
        CPUUtilizationSchema,
        Type.Any({ description: 'CPU utilization metrics for the instance.' }),
      ]),
    ),
    LoadAverage: Type.Optional(
      Type.Intersect([
        LoadAverageSchema,
        Type.Any({
          description:
            'Load average in the last 1-minute, 5-minute, and 15-minute periods. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-metrics.html#health-enhanced-metrics-os">Operating System Metrics</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'SystemStatus',
    description: 'CPU utilization and load average metrics for an Amazon EC2 instance.',
  },
)

export type SystemStatus = Static<typeof SystemStatusSchema>

export const NullableLongSchema = Type.Integer({ ref: 'NullableLong' })

export type NullableLong = Static<typeof NullableLongSchema>

export const DeploymentTimestampSchema = Type.String({
  ref: 'DeploymentTimestamp',
  format: 'date-time',
})

export type DeploymentTimestamp = Static<typeof DeploymentTimestampSchema>

export const DeploymentSchema = Type.Object(
  {
    VersionLabel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The version label of the application version in the deployment.',
        }),
      ]),
    ),
    DeploymentId: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({
          description:
            'The ID of the deployment. This number increases by one each time that you deploy source code or change instance configuration settings.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the deployment:</p> <ul> <li> <p> <code>In Progress</code> : The deployment is in progress.</p> </li> <li> <p> <code>Deployed</code> : The deployment succeeded.</p> </li> <li> <p> <code>Failed</code> : The deployment failed.</p> </li> </ul>',
        }),
      ]),
    ),
    DeploymentTime: Type.Optional(
      Type.Intersect([
        DeploymentTimestampSchema,
        Type.Any({
          description:
            '<p>For in-progress deployments, the time that the deployment started.</p> <p>For completed deployments, the time that the deployment ended.</p>',
        }),
      ]),
    ),
  },
  { ref: 'Deployment', description: 'Information about an application version deployment.' },
)

export type Deployment = Static<typeof DeploymentSchema>

export const SingleInstanceHealthSchema = Type.Object(
  {
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({ description: 'The ID of the Amazon EC2 instance.' }),
      ]),
    ),
    HealthStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Returns the health status of the specified instance. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
        }),
      ]),
    ),
    Color: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Represents the color indicator that gives you information about the health of the EC2 instance. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
        }),
      ]),
    ),
    Causes: Type.Optional(
      Type.Intersect([
        CausesSchema,
        Type.Any({
          description:
            'Represents the causes, which provide more information about the current health status.',
        }),
      ]),
    ),
    LaunchedAt: Type.Optional(
      Type.Intersect([
        LaunchedAtSchema,
        Type.Any({ description: 'The time at which the EC2 instance was launched.' }),
      ]),
    ),
    ApplicationMetrics: Type.Optional(
      Type.Intersect([
        ApplicationMetricsSchema,
        Type.Any({ description: 'Request metrics from your application.' }),
      ]),
    ),
    System: Type.Optional(
      Type.Intersect([
        SystemStatusSchema,
        Type.Any({ description: 'Operating system metrics from the instance.' }),
      ]),
    ),
    Deployment: Type.Optional(
      Type.Intersect([
        DeploymentSchema,
        Type.Any({ description: 'Information about the most recent deployment to an instance.' }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The availability zone in which the instance runs.' }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The instance's type." })]),
    ),
  },
  {
    ref: 'SingleInstanceHealth',
    description:
      'Detailed health information about an Amazon EC2 instance in your Elastic Beanstalk environment.',
  },
)

export type SingleInstanceHealth = Static<typeof SingleInstanceHealthSchema>

export const InstanceHealthListSchema = Type.Array(SingleInstanceHealthSchema, {
  ref: 'InstanceHealthList',
})

export type InstanceHealthList = Static<typeof InstanceHealthListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 1, maxLength: 100 })

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeInstancesHealthResultSchema = Type.Object(
  {
    InstanceHealthList: Type.Optional(
      Type.Intersect([
        InstanceHealthListSchema,
        Type.Any({
          description:
            '<p>Detailed health information about each instance.</p> <p>The output differs slightly between Linux and Windows environments. There is a difference in the members that are supported under the <code>&lt;CPUUtilization&gt;</code> type.</p>',
        }),
      ]),
    ),
    RefreshedAt: Type.Optional(
      Type.Intersect([
        RefreshedAtSchema,
        Type.Any({ description: 'The date and time that the health information was retrieved.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'Pagination token for the next page of results, if available.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeInstancesHealthResult',
    description:
      'Detailed health information about the Amazon EC2 instances in an AWS Elastic Beanstalk environment.',
    examples: [
      {
        InstanceHealthList: [
          {
            ApplicationMetrics: {
              Duration: 10,
              Latency: {
                P10: 0,
                P50: 0.001,
                P75: 0.002,
                P85: 0.003,
                P90: 0.004,
                P95: 0.005,
                P99: 0.006,
                P999: 0.006,
              },
              RequestCount: 48,
              StatusCodes: { Status2xx: 47, Status3xx: 0, Status4xx: 1, Status5xx: 0 },
            },
            Causes: [],
            Color: 'Green',
            HealthStatus: 'Ok',
            InstanceId: 'i-08691cc7',
            LaunchedAt: '2015-08-13T19:17:09Z',
            System: {
              CPUUtilization: {
                IOWait: 0.2,
                IRQ: 0,
                Idle: 97.8,
                Nice: 0.1,
                SoftIRQ: 0.1,
                System: 0.3,
                User: 1.5,
              },
              LoadAverage: [0, 0.02, 0.05],
            },
          },
        ],
        RefreshedAt: '2015-08-20T21:09:08Z',
      },
    ],
  },
)

export type DescribeInstancesHealthResult = Static<typeof DescribeInstancesHealthResultSchema>

export const InstancesHealthAttributeSchema = Type.Union(
  [
    Type.Literal('HealthStatus'),
    Type.Literal('Color'),
    Type.Literal('Causes'),
    Type.Literal('ApplicationMetrics'),
    Type.Literal('RefreshedAt'),
    Type.Literal('LaunchedAt'),
    Type.Literal('System'),
    Type.Literal('Deployment'),
    Type.Literal('AvailabilityZone'),
    Type.Literal('InstanceType'),
    Type.Literal('All'),
  ],
  { ref: 'InstancesHealthAttribute' },
)

export type InstancesHealthAttribute = Static<typeof InstancesHealthAttributeSchema>

export const PlatformNameSchema = Type.String({ ref: 'PlatformName' })

export type PlatformName = Static<typeof PlatformNameSchema>

export const MaintainerSchema = Type.String({ ref: 'Maintainer' })

export type Maintainer = Static<typeof MaintainerSchema>

export const PlatformProgrammingLanguageSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the programming language.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version of the programming language.' }),
      ]),
    ),
  },
  {
    ref: 'PlatformProgrammingLanguage',
    description: 'A programming language supported by the platform.',
  },
)

export type PlatformProgrammingLanguage = Static<typeof PlatformProgrammingLanguageSchema>

export const PlatformProgrammingLanguagesSchema = Type.Array(PlatformProgrammingLanguageSchema, {
  ref: 'PlatformProgrammingLanguages',
})

export type PlatformProgrammingLanguages = Static<typeof PlatformProgrammingLanguagesSchema>

export const PlatformFrameworkSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the framework.' })]),
    ),
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The version of the framework.' })]),
    ),
  },
  { ref: 'PlatformFramework', description: 'A framework supported by the platform.' },
)

export type PlatformFramework = Static<typeof PlatformFrameworkSchema>

export const PlatformFrameworksSchema = Type.Array(PlatformFrameworkSchema, {
  ref: 'PlatformFrameworks',
})

export type PlatformFrameworks = Static<typeof PlatformFrameworksSchema>

export const VirtualizationTypeSchema = Type.String({ ref: 'VirtualizationType' })

export type VirtualizationType = Static<typeof VirtualizationTypeSchema>

export const ImageIdSchema = Type.String({ ref: 'ImageId' })

export type ImageId = Static<typeof ImageIdSchema>

export const CustomAmiSchema = Type.Object(
  {
    VirtualizationType: Type.Optional(
      Type.Intersect([
        VirtualizationTypeSchema,
        Type.Any({ description: 'The type of virtualization used to create the custom AMI.' }),
      ]),
    ),
    ImageId: Type.Optional(
      Type.Intersect([
        ImageIdSchema,
        Type.Any({ description: 'THe ID of the image used to create the custom AMI.' }),
      ]),
    ),
  },
  { ref: 'CustomAmi', description: 'A custom AMI available to platforms.' },
)

export type CustomAmi = Static<typeof CustomAmiSchema>

export const CustomAmiListSchema = Type.Array(CustomAmiSchema, { ref: 'CustomAmiList' })

export type CustomAmiList = Static<typeof CustomAmiListSchema>

export const PlatformDescriptionSchema = Type.Object(
  {
    PlatformArn: Type.Optional(
      Type.Intersect([
        PlatformArnSchema,
        Type.Any({ description: 'The ARN of the platform version.' }),
      ]),
    ),
    PlatformOwner: Type.Optional(
      Type.Intersect([
        PlatformOwnerSchema,
        Type.Any({
          description: 'The AWS account ID of the person who created the platform version.',
        }),
      ]),
    ),
    PlatformName: Type.Optional(
      Type.Intersect([
        PlatformNameSchema,
        Type.Any({ description: 'The name of the platform version.' }),
      ]),
    ),
    PlatformVersion: Type.Optional(
      Type.Intersect([
        PlatformVersionSchema,
        Type.Any({ description: 'The version of the platform version.' }),
      ]),
    ),
    SolutionStackName: Type.Optional(
      Type.Intersect([
        SolutionStackNameSchema,
        Type.Any({ description: 'The name of the solution stack used by the platform version.' }),
      ]),
    ),
    PlatformStatus: Type.Optional(
      Type.Intersect([
        PlatformStatusSchema,
        Type.Any({ description: 'The status of the platform version.' }),
      ]),
    ),
    DateCreated: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({ description: 'The date when the platform version was created.' }),
      ]),
    ),
    DateUpdated: Type.Optional(
      Type.Intersect([
        UpdateDateSchema,
        Type.Any({ description: 'The date when the platform version was last updated.' }),
      ]),
    ),
    PlatformCategory: Type.Optional(
      Type.Intersect([
        PlatformCategorySchema,
        Type.Any({ description: 'The category of the platform version.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the platform version.' }),
      ]),
    ),
    Maintainer: Type.Optional(
      Type.Intersect([
        MaintainerSchema,
        Type.Any({ description: 'Information about the maintainer of the platform version.' }),
      ]),
    ),
    OperatingSystemName: Type.Optional(
      Type.Intersect([
        OperatingSystemNameSchema,
        Type.Any({ description: 'The operating system used by the platform version.' }),
      ]),
    ),
    OperatingSystemVersion: Type.Optional(
      Type.Intersect([
        OperatingSystemVersionSchema,
        Type.Any({
          description: 'The version of the operating system used by the platform version.',
        }),
      ]),
    ),
    ProgrammingLanguages: Type.Optional(
      Type.Intersect([
        PlatformProgrammingLanguagesSchema,
        Type.Any({ description: 'The programming languages supported by the platform version.' }),
      ]),
    ),
    Frameworks: Type.Optional(
      Type.Intersect([
        PlatformFrameworksSchema,
        Type.Any({ description: 'The frameworks supported by the platform version.' }),
      ]),
    ),
    CustomAmiList: Type.Optional(
      Type.Intersect([
        CustomAmiListSchema,
        Type.Any({ description: 'The custom AMIs supported by the platform version.' }),
      ]),
    ),
    SupportedTierList: Type.Optional(
      Type.Intersect([
        SupportedTierListSchema,
        Type.Any({ description: 'The tiers supported by the platform version.' }),
      ]),
    ),
    SupportedAddonList: Type.Optional(
      Type.Intersect([
        SupportedAddonListSchema,
        Type.Any({ description: 'The additions supported by the platform version.' }),
      ]),
    ),
    PlatformLifecycleState: Type.Optional(
      Type.Intersect([
        PlatformLifecycleStateSchema,
        Type.Any({
          description:
            "<p>The state of the platform version in its lifecycle.</p> <p>Possible values: <code>Recommended</code> | <code>null</code> </p> <p>If a null value is returned, the platform version isn't the recommended one for its branch. Each platform branch has a single recommended platform version, typically the most recent one.</p>",
        }),
      ]),
    ),
    PlatformBranchName: Type.Optional(
      Type.Intersect([
        BranchNameSchema,
        Type.Any({ description: 'The platform branch to which the platform version belongs.' }),
      ]),
    ),
    PlatformBranchLifecycleState: Type.Optional(
      Type.Intersect([
        PlatformBranchLifecycleStateSchema,
        Type.Any({
          description:
            "<p>The state of the platform version's branch in its lifecycle.</p> <p>Possible values: <code>Beta</code> | <code>Supported</code> | <code>Deprecated</code> | <code>Retired</code> </p>",
        }),
      ]),
    ),
  },
  { ref: 'PlatformDescription', description: 'Detailed information about a platform version.' },
)

export type PlatformDescription = Static<typeof PlatformDescriptionSchema>

export const DescribePlatformVersionResultSchema = Type.Object(
  {
    PlatformDescription: Type.Optional(
      Type.Intersect([
        PlatformDescriptionSchema,
        Type.Any({ description: 'Detailed information about the platform version.' }),
      ]),
    ),
  },
  { ref: 'DescribePlatformVersionResult' },
)

export type DescribePlatformVersionResult = Static<typeof DescribePlatformVersionResultSchema>

export const AvailableSolutionStackNamesListSchema = Type.Array(SolutionStackNameSchema, {
  ref: 'AvailableSolutionStackNamesList',
})

export type AvailableSolutionStackNamesList = Static<typeof AvailableSolutionStackNamesListSchema>

export const FileTypeExtensionSchema = Type.String({
  ref: 'FileTypeExtension',
  minLength: 1,
  maxLength: 100,
})

export type FileTypeExtension = Static<typeof FileTypeExtensionSchema>

export const SolutionStackFileTypeListSchema = Type.Array(FileTypeExtensionSchema, {
  ref: 'SolutionStackFileTypeList',
})

export type SolutionStackFileTypeList = Static<typeof SolutionStackFileTypeListSchema>

export const SolutionStackDescriptionSchema = Type.Object(
  {
    SolutionStackName: Type.Optional(
      Type.Intersect([
        SolutionStackNameSchema,
        Type.Any({ description: 'The name of the solution stack.' }),
      ]),
    ),
    PermittedFileTypes: Type.Optional(
      Type.Intersect([
        SolutionStackFileTypeListSchema,
        Type.Any({ description: 'The permitted file types allowed for a solution stack.' }),
      ]),
    ),
  },
  { ref: 'SolutionStackDescription', description: 'Describes the solution stack.' },
)

export type SolutionStackDescription = Static<typeof SolutionStackDescriptionSchema>

export const AvailableSolutionStackDetailsListSchema = Type.Array(SolutionStackDescriptionSchema, {
  ref: 'AvailableSolutionStackDetailsList',
})

export type AvailableSolutionStackDetailsList = Static<
  typeof AvailableSolutionStackDetailsListSchema
>

export const ListAvailableSolutionStacksResultMessageSchema = Type.Object(
  {
    SolutionStacks: Type.Optional(
      Type.Intersect([
        AvailableSolutionStackNamesListSchema,
        Type.Any({ description: 'A list of available solution stacks.' }),
      ]),
    ),
    SolutionStackDetails: Type.Optional(
      Type.Intersect([
        AvailableSolutionStackDetailsListSchema,
        Type.Any({
          description:
            ' A list of available solution stacks and their <a>SolutionStackDescription</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListAvailableSolutionStacksResultMessage',
    description: 'A list of available AWS Elastic Beanstalk solution stacks.',
    examples: [
      {
        SolutionStackDetails: [
          {
            PermittedFileTypes: ['zip'],
            SolutionStackName: '64bit Amazon Linux 2015.03 v2.0.0 running Node.js',
          },
        ],
        SolutionStacks: [
          '64bit Amazon Linux 2015.03 v2.0.0 running Node.js',
          '64bit Amazon Linux 2015.03 v2.0.0 running PHP 5.6',
          '64bit Amazon Linux 2015.03 v2.0.0 running PHP 5.5',
          '64bit Amazon Linux 2015.03 v2.0.0 running PHP 5.4',
          '64bit Amazon Linux 2015.03 v2.0.0 running Python 3.4',
          '64bit Amazon Linux 2015.03 v2.0.0 running Python 2.7',
          '64bit Amazon Linux 2015.03 v2.0.0 running Python',
          '64bit Amazon Linux 2015.03 v2.0.0 running Ruby 2.2 (Puma)',
          '64bit Amazon Linux 2015.03 v2.0.0 running Ruby 2.2 (Passenger Standalone)',
          '64bit Amazon Linux 2015.03 v2.0.0 running Ruby 2.1 (Puma)',
          '64bit Amazon Linux 2015.03 v2.0.0 running Ruby 2.1 (Passenger Standalone)',
          '64bit Amazon Linux 2015.03 v2.0.0 running Ruby 2.0 (Puma)',
          '64bit Amazon Linux 2015.03 v2.0.0 running Ruby 2.0 (Passenger Standalone)',
          '64bit Amazon Linux 2015.03 v2.0.0 running Ruby 1.9.3',
          '64bit Amazon Linux 2015.03 v2.0.0 running Tomcat 8 Java 8',
          '64bit Amazon Linux 2015.03 v2.0.0 running Tomcat 7 Java 7',
          '64bit Amazon Linux 2015.03 v2.0.0 running Tomcat 7 Java 6',
          '64bit Windows Server Core 2012 R2 running IIS 8.5',
          '64bit Windows Server 2012 R2 running IIS 8.5',
          '64bit Windows Server 2012 running IIS 8',
          '64bit Windows Server 2008 R2 running IIS 7.5',
          '64bit Amazon Linux 2015.03 v2.0.0 running Docker 1.6.2',
          '64bit Amazon Linux 2015.03 v2.0.0 running Multi-container Docker 1.6.2 (Generic)',
          '64bit Debian jessie v2.0.0 running GlassFish 4.1 Java 8 (Preconfigured - Docker)',
          '64bit Debian jessie v2.0.0 running GlassFish 4.0 Java 7 (Preconfigured - Docker)',
          '64bit Debian jessie v2.0.0 running Go 1.4 (Preconfigured - Docker)',
          '64bit Debian jessie v2.0.0 running Go 1.3 (Preconfigured - Docker)',
          '64bit Debian jessie v2.0.0 running Python 3.4 (Preconfigured - Docker)',
        ],
      },
    ],
  },
)

export type ListAvailableSolutionStacksResultMessage = Static<
  typeof ListAvailableSolutionStacksResultMessageSchema
>

export const BranchOrderSchema = Type.Integer({ ref: 'BranchOrder' })

export type BranchOrder = Static<typeof BranchOrderSchema>

export const PlatformBranchSummarySchema = Type.Object(
  {
    PlatformName: Type.Optional(
      Type.Intersect([
        PlatformNameSchema,
        Type.Any({
          description: 'The name of the platform to which this platform branch belongs.',
        }),
      ]),
    ),
    BranchName: Type.Optional(
      Type.Intersect([
        BranchNameSchema,
        Type.Any({ description: 'The name of the platform branch.' }),
      ]),
    ),
    LifecycleState: Type.Optional(
      Type.Intersect([
        PlatformBranchLifecycleStateSchema,
        Type.Any({
          description:
            '<p>The support life cycle state of the platform branch.</p> <p>Possible values: <code>beta</code> | <code>supported</code> | <code>deprecated</code> | <code>retired</code> </p>',
        }),
      ]),
    ),
    BranchOrder: Type.Optional(
      Type.Intersect([
        BranchOrderSchema,
        Type.Any({
          description:
            '<p>An ordinal number that designates the order in which platform branches have been added to a platform. This can be helpful, for example, if your code calls the <code>ListPlatformBranches</code> action and then displays a list of platform branches.</p> <p>A larger <code>BranchOrder</code> value designates a newer platform branch within the platform.</p>',
        }),
      ]),
    ),
    SupportedTierList: Type.Optional(
      Type.Intersect([
        SupportedTierListSchema,
        Type.Any({
          description:
            '<p>The environment tiers that platform versions in this branch support.</p> <p>Possible values: <code>WebServer/Standard</code> | <code>Worker/SQS/HTTP</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'PlatformBranchSummary', description: 'Summary information about a platform branch.' },
)

export type PlatformBranchSummary = Static<typeof PlatformBranchSummarySchema>

export const PlatformBranchSummaryListSchema = Type.Array(PlatformBranchSummarySchema, {
  ref: 'PlatformBranchSummaryList',
})

export type PlatformBranchSummaryList = Static<typeof PlatformBranchSummaryListSchema>

export const ListPlatformBranchesResultSchema = Type.Object(
  {
    PlatformBranchSummaryList: Type.Optional(
      Type.Intersect([
        PlatformBranchSummaryListSchema,
        Type.Any({ description: 'Summary information about the platform branches.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            "In a paginated request, if this value isn't <code>null</code>, it's the token that you can pass in a subsequent request to get the next response page.",
        }),
      ]),
    ),
  },
  { ref: 'ListPlatformBranchesResult' },
)

export type ListPlatformBranchesResult = Static<typeof ListPlatformBranchesResultSchema>

export const SearchFilterAttributeSchema = Type.String({ ref: 'SearchFilterAttribute' })

export type SearchFilterAttribute = Static<typeof SearchFilterAttributeSchema>

export const SearchFilterOperatorSchema = Type.String({ ref: 'SearchFilterOperator' })

export type SearchFilterOperator = Static<typeof SearchFilterOperatorSchema>

export const SearchFilterValueSchema = Type.String({ ref: 'SearchFilterValue' })

export type SearchFilterValue = Static<typeof SearchFilterValueSchema>

export const SearchFilterValuesSchema = Type.Array(SearchFilterValueSchema, {
  ref: 'SearchFilterValues',
})

export type SearchFilterValues = Static<typeof SearchFilterValuesSchema>

export const SearchFilterSchema = Type.Object(
  {
    Attribute: Type.Optional(
      Type.Intersect([
        SearchFilterAttributeSchema,
        Type.Any({
          description:
            'The result attribute to which the filter values are applied. Valid values vary by API action.',
        }),
      ]),
    ),
    Operator: Type.Optional(
      Type.Intersect([
        SearchFilterOperatorSchema,
        Type.Any({
          description:
            'The operator to apply to the <code>Attribute</code> with each of the <code>Values</code>. Valid values vary by <code>Attribute</code>.',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        SearchFilterValuesSchema,
        Type.Any({
          description:
            'The list of values applied to the <code>Attribute</code> and <code>Operator</code> attributes. Number of values and valid values vary by <code>Attribute</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'SearchFilter',
    description:
      "<p>Describes criteria to restrict a list of results.</p> <p>For operators that apply a single value to the attribute, the filter is evaluated as follows: <code>Attribute Operator Values[1]</code> </p> <p>Some operators, e.g. <code>in</code>, can apply multiple values. In this case, the filter is evaluated as a logical union (OR) of applications of the operator to the attribute with each one of the values: <code>(Attribute Operator Values[1]) OR (Attribute Operator Values[2]) OR ...</code> </p> <p>The valid values for attributes of <code>SearchFilter</code> depend on the API action. For valid values, see the reference page for the API action you're calling that takes a <code>SearchFilter</code> parameter.</p>",
  },
)

export type SearchFilter = Static<typeof SearchFilterSchema>

export const PlatformSummaryListSchema = Type.Array(PlatformSummarySchema, {
  ref: 'PlatformSummaryList',
})

export type PlatformSummaryList = Static<typeof PlatformSummaryListSchema>

export const ListPlatformVersionsResultSchema = Type.Object(
  {
    PlatformSummaryList: Type.Optional(
      Type.Intersect([
        PlatformSummaryListSchema,
        Type.Any({ description: 'Summary information about the platform versions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            "In a paginated request, if this value isn't <code>null</code>, it's the token that you can pass in a subsequent request to get the next response page.",
        }),
      ]),
    ),
  },
  { ref: 'ListPlatformVersionsResult' },
)

export type ListPlatformVersionsResult = Static<typeof ListPlatformVersionsResultSchema>

export const PlatformFilterTypeSchema = Type.String({ ref: 'PlatformFilterType' })

export type PlatformFilterType = Static<typeof PlatformFilterTypeSchema>

export const PlatformFilterOperatorSchema = Type.String({ ref: 'PlatformFilterOperator' })

export type PlatformFilterOperator = Static<typeof PlatformFilterOperatorSchema>

export const PlatformFilterValueSchema = Type.String({ ref: 'PlatformFilterValue' })

export type PlatformFilterValue = Static<typeof PlatformFilterValueSchema>

export const PlatformFilterValueListSchema = Type.Array(PlatformFilterValueSchema, {
  ref: 'PlatformFilterValueList',
})

export type PlatformFilterValueList = Static<typeof PlatformFilterValueListSchema>

export const PlatformFilterSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        PlatformFilterTypeSchema,
        Type.Any({
          description:
            '<p>The platform version attribute to which the filter values are applied.</p> <p>Valid values: <code>PlatformName</code> | <code>PlatformVersion</code> | <code>PlatformStatus</code> | <code>PlatformBranchName</code> | <code>PlatformLifecycleState</code> | <code>PlatformOwner</code> | <code>SupportedTier</code> | <code>SupportedAddon</code> | <code>ProgrammingLanguageName</code> | <code>OperatingSystemName</code> </p>',
        }),
      ]),
    ),
    Operator: Type.Optional(
      Type.Intersect([
        PlatformFilterOperatorSchema,
        Type.Any({
          description:
            '<p>The operator to apply to the <code>Type</code> with each of the <code>Values</code>.</p> <p>Valid values: <code>=</code> | <code>!=</code> | <code>&lt;</code> | <code>&lt;=</code> | <code>&gt;</code> | <code>&gt;=</code> | <code>contains</code> | <code>begins_with</code> | <code>ends_with</code> </p>',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        PlatformFilterValueListSchema,
        Type.Any({
          description:
            '<p>The list of values applied to the filtering platform version attribute. Only one value is supported for all current operators.</p> <p>The following list shows valid filter values for some filter attributes.</p> <ul> <li> <p> <code>PlatformStatus</code>: <code>Creating</code> | <code>Failed</code> | <code>Ready</code> | <code>Deleting</code> | <code>Deleted</code> </p> </li> <li> <p> <code>PlatformLifecycleState</code>: <code>recommended</code> </p> </li> <li> <p> <code>SupportedTier</code>: <code>WebServer/Standard</code> | <code>Worker/SQS/HTTP</code> </p> </li> <li> <p> <code>SupportedAddon</code>: <code>Log/S3</code> | <code>Monitoring/Healthd</code> | <code>WorkerDaemon/SQSD</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'PlatformFilter',
    description:
      '<p>Describes criteria to restrict the results when listing platform versions.</p> <p>The filter is evaluated as follows: <code>Type Operator Values[1]</code> </p>',
  },
)

export type PlatformFilter = Static<typeof PlatformFilterSchema>

export const ResourceArnSchema = Type.String({ ref: 'ResourceArn' })

export type ResourceArn = Static<typeof ResourceArnSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const ResourceTagsDescriptionMessageSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the resource for which a tag list was requested.',
        }),
      ]),
    ),
    ResourceTags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag key-value pairs.' })]),
    ),
  },
  { ref: 'ResourceTagsDescriptionMessage' },
)

export type ResourceTagsDescriptionMessage = Static<typeof ResourceTagsDescriptionMessageSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourceTypeNotSupportedExceptionSchema = Type.Any({
  ref: 'ResourceTypeNotSupportedException',
})

export type ResourceTypeNotSupportedException = Static<
  typeof ResourceTypeNotSupportedExceptionSchema
>

export const EnvironmentInfoTypeSchema = Type.Union(
  [Type.Literal('tail'), Type.Literal('bundle')],
  { ref: 'EnvironmentInfoType' },
)

export type EnvironmentInfoType = Static<typeof EnvironmentInfoTypeSchema>

export const Ec2InstanceIdSchema = Type.String({ ref: 'Ec2InstanceId' })

export type Ec2InstanceId = Static<typeof Ec2InstanceIdSchema>

export const SampleTimestampSchema = Type.String({ ref: 'SampleTimestamp', format: 'date-time' })

export type SampleTimestamp = Static<typeof SampleTimestampSchema>

export const MessageSchema = Type.String({ ref: 'Message' })

export type Message = Static<typeof MessageSchema>

export const EnvironmentInfoDescriptionSchema = Type.Object(
  {
    InfoType: Type.Optional(
      Type.Intersect([
        EnvironmentInfoTypeSchema,
        Type.Any({ description: 'The type of information retrieved.' }),
      ]),
    ),
    Ec2InstanceId: Type.Optional(
      Type.Intersect([
        Ec2InstanceIdSchema,
        Type.Any({ description: 'The Amazon EC2 Instance ID for this information.' }),
      ]),
    ),
    SampleTimestamp: Type.Optional(
      Type.Intersect([
        SampleTimestampSchema,
        Type.Any({ description: 'The time stamp when this information was retrieved.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            '<p>The retrieved information. Currently contains a presigned Amazon S3 URL. The files are deleted after 15 minutes.</p> <p>Anyone in possession of this URL can access the files before they are deleted. Make the URL available only to trusted parties.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'EnvironmentInfoDescription',
    description: 'The information retrieved from the Amazon EC2 instances.',
  },
)

export type EnvironmentInfoDescription = Static<typeof EnvironmentInfoDescriptionSchema>

export const EnvironmentInfoDescriptionListSchema = Type.Array(EnvironmentInfoDescriptionSchema, {
  ref: 'EnvironmentInfoDescriptionList',
})

export type EnvironmentInfoDescriptionList = Static<typeof EnvironmentInfoDescriptionListSchema>

export const RetrieveEnvironmentInfoResultMessageSchema = Type.Object(
  {
    EnvironmentInfo: Type.Optional(
      Type.Intersect([
        EnvironmentInfoDescriptionListSchema,
        Type.Any({ description: ' The <a>EnvironmentInfoDescription</a> of the environment. ' }),
      ]),
    ),
  },
  {
    ref: 'RetrieveEnvironmentInfoResultMessage',
    description: 'Result message containing a description of the requested environment info.',
    examples: [
      {
        EnvironmentInfo: [
          {
            Ec2InstanceId: 'i-09c1c867',
            InfoType: 'tail',
            Message:
              'https://elasticbeanstalk-us-west-2-0123456789012.s3.amazonaws.com/resources/environments/logs/tail/e-fyqyju3yjs/i-09c1c867/TailLogs-1440109397703.out?AWSAccessKeyId=AKGPT4J56IAJ2EUBL5CQ&Expires=1440195891&Signature=n%2BEalOV6A2HIOx4Rcfb7LT16bBM%3D',
            SampleTimestamp: '2015-08-20T22:23:17.703Z',
          },
        ],
      },
    ],
  },
)

export type RetrieveEnvironmentInfoResultMessage = Static<
  typeof RetrieveEnvironmentInfoResultMessageSchema
>

export const ApplicationResourceLifecycleDescriptionMessageSchema = Type.Object(
  {
    ApplicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({ description: 'The name of the application.' }),
      ]),
    ),
    ResourceLifecycleConfig: Type.Optional(
      Type.Intersect([
        ApplicationResourceLifecycleConfigSchema,
        Type.Any({ description: 'The lifecycle configuration.' }),
      ]),
    ),
  },
  { ref: 'ApplicationResourceLifecycleDescriptionMessage' },
)

export type ApplicationResourceLifecycleDescriptionMessage = Static<
  typeof ApplicationResourceLifecycleDescriptionMessageSchema
>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const ValidationMessageStringSchema = Type.String({ ref: 'ValidationMessageString' })

export type ValidationMessageString = Static<typeof ValidationMessageStringSchema>

export const ValidationSeveritySchema = Type.Union(
  [Type.Literal('error'), Type.Literal('warning')],
  { ref: 'ValidationSeverity' },
)

export type ValidationSeverity = Static<typeof ValidationSeveritySchema>

export const ValidationMessageSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([
        ValidationMessageStringSchema,
        Type.Any({ description: 'A message describing the error or warning.' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        ValidationSeveritySchema,
        Type.Any({
          description:
            '<p>An indication of the severity of this message:</p> <ul> <li> <p> <code>error</code>: This message indicates that this is not a valid setting for an option.</p> </li> <li> <p> <code>warning</code>: This message is providing information you should take into account.</p> </li> </ul>',
        }),
      ]),
    ),
    Namespace: Type.Optional(
      Type.Intersect([
        OptionNamespaceSchema,
        Type.Any({ description: 'The namespace to which the option belongs.' }),
      ]),
    ),
    OptionName: Type.Optional(
      Type.Intersect([
        ConfigurationOptionNameSchema,
        Type.Any({ description: 'The name of the option.' }),
      ]),
    ),
  },
  {
    ref: 'ValidationMessage',
    description: 'An error or warning for a desired configuration option value.',
  },
)

export type ValidationMessage = Static<typeof ValidationMessageSchema>

export const ValidationMessagesListSchema = Type.Array(ValidationMessageSchema, {
  ref: 'ValidationMessagesList',
})

export type ValidationMessagesList = Static<typeof ValidationMessagesListSchema>

export const ConfigurationSettingsValidationMessagesSchema = Type.Object(
  {
    Messages: Type.Optional(
      Type.Intersect([
        ValidationMessagesListSchema,
        Type.Any({ description: ' A list of <a>ValidationMessage</a>. ' }),
      ]),
    ),
  },
  {
    ref: 'ConfigurationSettingsValidationMessages',
    description: 'Provides a list of validation messages.',
    examples: [{ Messages: [] }],
  },
)

export type ConfigurationSettingsValidationMessages = Static<
  typeof ConfigurationSettingsValidationMessagesSchema
>

export const AbortEnvironmentUpdateMessageSchema = Type.Object(
  {
    EnvironmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({
          description:
            'This specifies the ID of the environment with the in-progress update that you want to cancel.',
        }),
      ]),
    ),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            'This specifies the name of the environment with the in-progress update that you want to cancel.',
        }),
      ]),
    ),
  },
  { ref: 'AbortEnvironmentUpdateMessage', description: '<p/>' },
)

export type AbortEnvironmentUpdateMessage = Static<typeof AbortEnvironmentUpdateMessageSchema>

export const ApplicationNamesListSchema = Type.Array(ApplicationNameSchema, {
  ref: 'ApplicationNamesList',
})

export type ApplicationNamesList = Static<typeof ApplicationNamesListSchema>

export const ApplicationVersionProccessSchema = Type.Boolean({ ref: 'ApplicationVersionProccess' })

export type ApplicationVersionProccess = Static<typeof ApplicationVersionProccessSchema>

export const ApplyEnvironmentManagedActionRequestSchema = Type.Object(
  {
    EnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the target environment.' }),
      ]),
    ),
    EnvironmentId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The environment ID of the target environment.' }),
      ]),
    ),
    ActionId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The action ID of the scheduled managed action to execute.' }),
    ]),
  },
  {
    ref: 'ApplyEnvironmentManagedActionRequest',
    description: 'Request to execute a scheduled managed action immediately.',
  },
)

export type ApplyEnvironmentManagedActionRequest = Static<
  typeof ApplyEnvironmentManagedActionRequestSchema
>

export const AssociateEnvironmentOperationsRoleMessageSchema = Type.Object(
  {
    EnvironmentName: Type.Intersect([
      EnvironmentNameSchema,
      Type.Any({ description: 'The name of the environment to which to set the operations role.' }),
    ]),
    OperationsRole: Type.Intersect([
      OperationsRoleSchema,
      Type.Any({
        description:
          "The Amazon Resource Name (ARN) of an existing IAM role to be used as the environment's operations role.",
      }),
    ]),
  },
  {
    ref: 'AssociateEnvironmentOperationsRoleMessage',
    description: 'Request to add or change the operations role used by an environment.',
  },
)

export type AssociateEnvironmentOperationsRoleMessage = Static<
  typeof AssociateEnvironmentOperationsRoleMessageSchema
>

export const AutoCreateApplicationSchema = Type.Boolean({ ref: 'AutoCreateApplication' })

export type AutoCreateApplication = Static<typeof AutoCreateApplicationSchema>

export const BuildConfigurationSchema = Type.Object(
  {
    ArtifactName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the artifact of the CodeBuild build. If provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>-<i>artifact-name</i>.zip. If not provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>.zip. ',
        }),
      ]),
    ),
    CodeBuildServiceRole: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that enables AWS CodeBuild to interact with dependent AWS services on behalf of the AWS account.',
      }),
    ]),
    ComputeType: Type.Optional(
      Type.Intersect([
        ComputeTypeSchema,
        Type.Any({
          description:
            '<p>Information about the compute resources the build project will use.</p> <ul> <li> <p> <code>BUILD_GENERAL1_SMALL: Use up to 3 GB memory and 2 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_MEDIUM: Use up to 7 GB memory and 4 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_LARGE: Use up to 15 GB memory and 8 vCPUs for builds</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Image: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The ID of the Docker image to use for this build project.' }),
    ]),
    TimeoutInMinutes: Type.Optional(
      Type.Intersect([
        BoxedIntSchema,
        Type.Any({
          description:
            'How long in minutes, from 5 to 480 (8 hours), for AWS CodeBuild to wait until timing out any related build that does not get marked as completed. The default is 60 minutes.',
        }),
      ]),
    ),
  },
  { ref: 'BuildConfiguration', description: 'Settings for an AWS CodeBuild build.' },
)

export type BuildConfiguration = Static<typeof BuildConfigurationSchema>

export const DNSCnamePrefixSchema = Type.String({
  ref: 'DNSCnamePrefix',
  minLength: 4,
  maxLength: 63,
})

export type DNSCnamePrefix = Static<typeof DNSCnamePrefixSchema>

export const CheckDNSAvailabilityMessageSchema = Type.Object(
  {
    CNAMEPrefix: Type.Intersect([
      DNSCnamePrefixSchema,
      Type.Any({ description: 'The prefix used when this CNAME is reserved.' }),
    ]),
  },
  {
    ref: 'CheckDNSAvailabilityMessage',
    description: 'Results message indicating whether a CNAME is available.',
  },
)

export type CheckDNSAvailabilityMessage = Static<typeof CheckDNSAvailabilityMessageSchema>

export const GroupNameSchema = Type.String({ ref: 'GroupName', minLength: 1, maxLength: 19 })

export type GroupName = Static<typeof GroupNameSchema>

export const VersionLabelsSchema = Type.Array(VersionLabelSchema, { ref: 'VersionLabels' })

export type VersionLabels = Static<typeof VersionLabelsSchema>

export const ComposeEnvironmentsMessageSchema = Type.Object(
  {
    ApplicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({
          description: 'The name of the application to which the specified source bundles belong.',
        }),
      ]),
    ),
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({
          description:
            'The name of the group to which the target environments belong. Specify a group name only if the environment name defined in each target environment\'s manifest ends with a + (plus) character. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
        }),
      ]),
    ),
    VersionLabels: Type.Optional(
      Type.Intersect([
        VersionLabelsSchema,
        Type.Any({
          description:
            'A list of version labels, specifying one or more application source bundles that belong to the target application. Each source bundle must include an environment manifest that specifies the name of the environment and the name of the solution stack to use, and optionally can specify environment links to create.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComposeEnvironmentsMessage',
    description: 'Request to create or update a group of environments.',
  },
)

export type ComposeEnvironmentsMessage = Static<typeof ComposeEnvironmentsMessageSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const CreateApplicationMessageSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of the application. Must be unique within your account.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Your description of the application.' }),
      ]),
    ),
    ResourceLifecycleConfig: Type.Optional(
      Type.Intersect([
        ApplicationResourceLifecycleConfigSchema,
        Type.Any({
          description:
            'Specifies an application resource lifecycle configuration to prevent your application from accumulating too many versions.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>Specifies the tags applied to the application.</p> <p>Elastic Beanstalk applies these tags only to the application. Environments that you create in the application don't inherit the tags.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateApplicationMessage', description: 'Request to create an application.' },
)

export type CreateApplicationMessage = Static<typeof CreateApplicationMessageSchema>

export const CreateApplicationVersionMessageSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          ' The name of the application. If no application is found with this name, and <code>AutoCreateApplication</code> is <code>false</code>, returns an <code>InvalidParameterValue</code> error. ',
      }),
    ]),
    VersionLabel: Type.Intersect([
      VersionLabelSchema,
      Type.Any({
        description:
          '<p>A label identifying this version.</p> <p>Constraint: Must be unique per application. If an application version already exists with this label for the specified application, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. </p>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of this application version.' }),
      ]),
    ),
    SourceBuildInformation: Type.Optional(
      Type.Intersect([
        SourceBuildInformationSchema,
        Type.Any({
          description:
            'Specify a commit in an AWS CodeCommit Git repository to use as the source code for the application version.',
        }),
      ]),
    ),
    SourceBundle: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description:
            '<p>The Amazon S3 bucket and key that identify the location of the source bundle for this version.</p> <note> <p>The Amazon S3 bucket must be in the same region as the environment.</p> </note> <p>Specify a source bundle in S3 or a commit in an AWS CodeCommit repository (with <code>SourceBuildInformation</code>), but not both. If neither <code>SourceBundle</code> nor <code>SourceBuildInformation</code> are provided, Elastic Beanstalk uses a sample application.</p>',
        }),
      ]),
    ),
    BuildConfiguration: Type.Optional(
      Type.Intersect([
        BuildConfigurationSchema,
        Type.Any({ description: 'Settings for an AWS CodeBuild build.' }),
      ]),
    ),
    AutoCreateApplication: Type.Optional(
      Type.Intersect([
        AutoCreateApplicationSchema,
        Type.Any({
          description:
            "Set to <code>true</code> to create an application with the specified name if it doesn't already exist.",
        }),
      ]),
    ),
    Process: Type.Optional(
      Type.Intersect([
        ApplicationVersionProccessSchema,
        Type.Any({
          description:
            "<p>Pre-processes and validates the environment manifest (<code>env.yaml</code>) and configuration files (<code>*.config</code> files in the <code>.ebextensions</code> folder) in the source bundle. Validating configuration files can identify issues prior to deploying the application version to an environment.</p> <p>You must turn processing on for application versions that you create using AWS CodeBuild or AWS CodeCommit. For application versions built from a source bundle in Amazon S3, processing is optional.</p> <note> <p>The <code>Process</code> option validates Elastic Beanstalk configuration files. It doesn't validate your application's configuration files, like proxy server or Docker configuration.</p> </note>",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>Specifies the tags applied to the application version.</p> <p>Elastic Beanstalk applies these tags only to the application version. Environments that use the application version don't inherit the tags.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateApplicationVersionMessage', description: '<p/>' },
)

export type CreateApplicationVersionMessage = Static<typeof CreateApplicationVersionMessageSchema>

export const SourceConfigurationSchema = Type.Object(
  {
    ApplicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({ description: 'The name of the application associated with the configuration.' }),
      ]),
    ),
    TemplateName: Type.Optional(
      Type.Intersect([
        ConfigurationTemplateNameSchema,
        Type.Any({ description: 'The name of the configuration template.' }),
      ]),
    ),
  },
  { ref: 'SourceConfiguration', description: 'A specification for an environment configuration.' },
)

export type SourceConfiguration = Static<typeof SourceConfigurationSchema>

export const CreateConfigurationTemplateMessageSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of the Elastic Beanstalk application to associate with this configuration template.',
      }),
    ]),
    TemplateName: Type.Intersect([
      ConfigurationTemplateNameSchema,
      Type.Any({
        description:
          '<p>The name of the configuration template.</p> <p>Constraint: This name must be unique per application.</p>',
      }),
    ]),
    SolutionStackName: Type.Optional(
      Type.Intersect([
        SolutionStackNameSchema,
        Type.Any({
          description:
            '<p>The name of an Elastic Beanstalk solution stack (platform version) that this configuration uses. For example, <code>64bit Amazon Linux 2013.09 running Tomcat 7 Java 7</code>. A solution stack specifies the operating system, runtime, and application server for a configuration template. It also determines the set of configuration options as well as the possible and default values. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/concepts.platforms.html">Supported Platforms</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.</p> <p>You must specify <code>SolutionStackName</code> if you don\'t specify <code>PlatformArn</code>, <code>EnvironmentId</code>, or <code>SourceConfiguration</code>.</p> <p>Use the <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/api/API_ListAvailableSolutionStacks.html"> <code>ListAvailableSolutionStacks</code> </a> API to obtain a list of available solution stacks.</p>',
        }),
      ]),
    ),
    PlatformArn: Type.Optional(
      Type.Intersect([
        PlatformArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the custom platform. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/custom-platforms.html"> Custom Platforms</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.</p> <note> <p>If you specify <code>PlatformArn</code>, then don\'t specify <code>SolutionStackName</code>.</p> </note>',
        }),
      ]),
    ),
    SourceConfiguration: Type.Optional(
      Type.Intersect([
        SourceConfigurationSchema,
        Type.Any({
          description:
            "<p>An Elastic Beanstalk configuration template to base this one on. If specified, Elastic Beanstalk uses the configuration values from the specified configuration template to create a new configuration.</p> <p>Values specified in <code>OptionSettings</code> override any values obtained from the <code>SourceConfiguration</code>.</p> <p>You must specify <code>SourceConfiguration</code> if you don't specify <code>PlatformArn</code>, <code>EnvironmentId</code>, or <code>SolutionStackName</code>.</p> <p>Constraint: If both solution stack name and source configuration are specified, the solution stack of the source configuration template must match the specified solution stack name.</p>",
        }),
      ]),
    ),
    EnvironmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({
          description:
            "The ID of an environment whose settings you want to use to create the configuration template. You must specify <code>EnvironmentId</code> if you don't specify <code>PlatformArn</code>, <code>SolutionStackName</code>, or <code>SourceConfiguration</code>.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'An optional description for this configuration.' }),
      ]),
    ),
    OptionSettings: Type.Optional(
      Type.Intersect([
        ConfigurationOptionSettingsListSchema,
        Type.Any({
          description:
            'Option values for the Elastic Beanstalk configuration, such as the instance type. If specified, these values override the values obtained from the solution stack or the source configuration template. For a complete list of Elastic Beanstalk configuration options, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/command-options.html">Option Values</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'Specifies the tags applied to the configuration template.' }),
      ]),
    ),
  },
  {
    ref: 'CreateConfigurationTemplateMessage',
    description: 'Request to create a configuration template.',
  },
)

export type CreateConfigurationTemplateMessage = Static<
  typeof CreateConfigurationTemplateMessageSchema
>

export const OptionsSpecifierListSchema = Type.Array(OptionSpecificationSchema, {
  ref: 'OptionsSpecifierList',
})

export type OptionsSpecifierList = Static<typeof OptionsSpecifierListSchema>

export const CreateEnvironmentMessageSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description: 'The name of the application that is associated with this environment.',
      }),
    ]),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            "<p>A unique name for the environment.</p> <p>Constraint: Must be from 4 to 40 characters in length. The name can contain only letters, numbers, and hyphens. It can't start or end with a hyphen. This name must be unique within a region in your account. If the specified name already exists in the region, Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. </p> <p>If you don't specify the <code>CNAMEPrefix</code> parameter, the environment name becomes part of the CNAME, and therefore part of the visible URL for your application.</p>",
        }),
      ]),
    ),
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({
          description:
            'The name of the group to which the target environment belongs. Specify a group name only if the environment\'s name is specified in an environment manifest and not with the environment name parameter. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Your description for this environment.' }),
      ]),
    ),
    CNAMEPrefix: Type.Optional(
      Type.Intersect([
        DNSCnamePrefixSchema,
        Type.Any({
          description:
            'If specified, the environment attempts to use this value as the prefix for the CNAME in your Elastic Beanstalk environment URL. If not specified, the CNAME is generated automatically by appending a random alphanumeric string to the environment name.',
        }),
      ]),
    ),
    Tier: Type.Optional(
      Type.Intersect([
        EnvironmentTierSchema,
        Type.Any({
          description:
            'Specifies the tier to use in creating this environment. The environment tier that you choose determines whether Elastic Beanstalk provisions resources to support a web application that handles HTTP(S) requests or a web application that handles background-processing tasks.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'Specifies the tags applied to resources in the environment.' }),
      ]),
    ),
    VersionLabel: Type.Optional(
      Type.Intersect([
        VersionLabelSchema,
        Type.Any({
          description:
            '<p>The name of the application version to deploy.</p> <p>Default: If not specified, Elastic Beanstalk attempts to deploy the sample application.</p>',
        }),
      ]),
    ),
    TemplateName: Type.Optional(
      Type.Intersect([
        ConfigurationTemplateNameSchema,
        Type.Any({
          description:
            "<p>The name of the Elastic Beanstalk configuration template to use with the environment.</p> <note> <p>If you specify <code>TemplateName</code>, then don't specify <code>SolutionStackName</code>.</p> </note>",
        }),
      ]),
    ),
    SolutionStackName: Type.Optional(
      Type.Intersect([
        SolutionStackNameSchema,
        Type.Any({
          description:
            '<p>The name of an Elastic Beanstalk solution stack (platform version) to use with the environment. If specified, Elastic Beanstalk sets the configuration values to the default values associated with the specified solution stack. For a list of current solution stacks, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/platforms/platforms-supported.html">Elastic Beanstalk Supported Platforms</a> in the <i>AWS Elastic Beanstalk Platforms</i> guide.</p> <note> <p>If you specify <code>SolutionStackName</code>, don\'t specify <code>PlatformArn</code> or <code>TemplateName</code>.</p> </note>',
        }),
      ]),
    ),
    PlatformArn: Type.Optional(
      Type.Intersect([
        PlatformArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the custom platform to use with the environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/custom-platforms.html">Custom Platforms</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.</p> <note> <p>If you specify <code>PlatformArn</code>, don\'t specify <code>SolutionStackName</code>.</p> </note>',
        }),
      ]),
    ),
    OptionSettings: Type.Optional(
      Type.Intersect([
        ConfigurationOptionSettingsListSchema,
        Type.Any({
          description:
            'If specified, AWS Elastic Beanstalk sets the specified configuration options to the requested value in the configuration set for the new environment. These override the values obtained from the solution stack or the configuration template.',
        }),
      ]),
    ),
    OptionsToRemove: Type.Optional(
      Type.Intersect([
        OptionsSpecifierListSchema,
        Type.Any({
          description:
            'A list of custom user-defined configuration options to remove from the configuration set for this new environment.',
        }),
      ]),
    ),
    OperationsRole: Type.Optional(
      Type.Intersect([
        OperationsRoleSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an existing IAM role to be used as the environment\'s operations role. If specified, Elastic Beanstalk uses the operations role for permissions to downstream services during this call and during subsequent calls acting on this environment. To specify an operations role, you must have the <code>iam:PassRole</code> permission for the role. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateEnvironmentMessage', description: '<p/>' },
)

export type CreateEnvironmentMessage = Static<typeof CreateEnvironmentMessageSchema>

export const CreatePlatformVersionRequestSchema = Type.Object(
  {
    PlatformName: Type.Intersect([
      PlatformNameSchema,
      Type.Any({ description: 'The name of your custom platform.' }),
    ]),
    PlatformVersion: Type.Intersect([
      PlatformVersionSchema,
      Type.Any({ description: 'The number, such as 1.0.2, for the new platform version.' }),
    ]),
    PlatformDefinitionBundle: Type.Intersect([
      S3LocationSchema,
      Type.Any({ description: 'The location of the platform definition archive in Amazon S3.' }),
    ]),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({ description: 'The name of the builder environment.' }),
      ]),
    ),
    OptionSettings: Type.Optional(
      Type.Intersect([
        ConfigurationOptionSettingsListSchema,
        Type.Any({
          description: 'The configuration option settings to apply to the builder environment.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>Specifies the tags applied to the new platform version.</p> <p>Elastic Beanstalk applies these tags only to the platform version. Environments that you create using the platform version don't inherit the tags.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreatePlatformVersionRequest', description: 'Request to create a new platform version.' },
)

export type CreatePlatformVersionRequest = Static<typeof CreatePlatformVersionRequestSchema>

export const TerminateEnvForceSchema = Type.Boolean({ ref: 'TerminateEnvForce' })

export type TerminateEnvForce = Static<typeof TerminateEnvForceSchema>

export const DeleteApplicationMessageSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of the application to delete.' }),
    ]),
    TerminateEnvByForce: Type.Optional(
      Type.Intersect([
        TerminateEnvForceSchema,
        Type.Any({
          description:
            'When set to true, running environments will be terminated before deleting the application.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteApplicationMessage', description: 'Request to delete an application.' },
)

export type DeleteApplicationMessage = Static<typeof DeleteApplicationMessageSchema>

export const DeleteSourceBundleSchema = Type.Boolean({ ref: 'DeleteSourceBundle' })

export type DeleteSourceBundle = Static<typeof DeleteSourceBundleSchema>

export const DeleteApplicationVersionMessageSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of the application to which the version belongs.' }),
    ]),
    VersionLabel: Type.Intersect([
      VersionLabelSchema,
      Type.Any({ description: 'The label of the version to delete.' }),
    ]),
    DeleteSourceBundle: Type.Optional(
      Type.Intersect([
        DeleteSourceBundleSchema,
        Type.Any({
          description:
            'Set to <code>true</code> to delete the source bundle from your storage bucket. Otherwise, the application version is deleted only from Elastic Beanstalk and the source bundle remains in Amazon S3.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteApplicationVersionMessage',
    description: 'Request to delete an application version.',
  },
)

export type DeleteApplicationVersionMessage = Static<typeof DeleteApplicationVersionMessageSchema>

export const DeleteConfigurationTemplateMessageSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description: 'The name of the application to delete the configuration template from.',
      }),
    ]),
    TemplateName: Type.Intersect([
      ConfigurationTemplateNameSchema,
      Type.Any({ description: 'The name of the configuration template to delete.' }),
    ]),
  },
  {
    ref: 'DeleteConfigurationTemplateMessage',
    description: 'Request to delete a configuration template.',
  },
)

export type DeleteConfigurationTemplateMessage = Static<
  typeof DeleteConfigurationTemplateMessageSchema
>

export const DeleteEnvironmentConfigurationMessageSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of the application the environment is associated with.' }),
    ]),
    EnvironmentName: Type.Intersect([
      EnvironmentNameSchema,
      Type.Any({
        description: 'The name of the environment to delete the draft configuration from.',
      }),
    ]),
  },
  {
    ref: 'DeleteEnvironmentConfigurationMessage',
    description: 'Request to delete a draft environment configuration.',
  },
)

export type DeleteEnvironmentConfigurationMessage = Static<
  typeof DeleteEnvironmentConfigurationMessageSchema
>

export const DeletePlatformVersionRequestSchema = Type.Object(
  {
    PlatformArn: Type.Optional(
      Type.Intersect([
        PlatformArnSchema,
        Type.Any({ description: 'The ARN of the version of the custom platform.' }),
      ]),
    ),
  },
  { ref: 'DeletePlatformVersionRequest' },
)

export type DeletePlatformVersionRequest = Static<typeof DeletePlatformVersionRequestSchema>

export const MaxRecordsSchema = Type.Integer({ ref: 'MaxRecords', minimum: 1, maximum: 1000 })

export type MaxRecords = Static<typeof MaxRecordsSchema>

export const DescribeApplicationVersionsMessageSchema = Type.Object(
  {
    ApplicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({
          description:
            'Specify an application name to show only application versions for that application.',
        }),
      ]),
    ),
    VersionLabels: Type.Optional(
      Type.Intersect([
        VersionLabelsListSchema,
        Type.Any({
          description: 'Specify a version label to show a specific application version.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({
          description:
            '<p>For a paginated request. Specify a maximum number of application versions to include in each response.</p> <p>If no <code>MaxRecords</code> is specified, all available application versions are retrieved in a single response.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeApplicationVersionsMessage',
    description: 'Request to describe application versions.',
  },
)

export type DescribeApplicationVersionsMessage = Static<
  typeof DescribeApplicationVersionsMessageSchema
>

export const DescribeApplicationsMessageSchema = Type.Object(
  {
    ApplicationNames: Type.Optional(
      Type.Intersect([
        ApplicationNamesListSchema,
        Type.Any({
          description:
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to only include those with the specified names.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeApplicationsMessage',
    description: 'Request to describe one or more applications.',
  },
)

export type DescribeApplicationsMessage = Static<typeof DescribeApplicationsMessageSchema>

export const DescribeConfigurationOptionsMessageSchema = Type.Object(
  {
    ApplicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({
          description:
            'The name of the application associated with the configuration template or environment. Only needed if you want to describe the configuration options associated with either the configuration template or environment.',
        }),
      ]),
    ),
    TemplateName: Type.Optional(
      Type.Intersect([
        ConfigurationTemplateNameSchema,
        Type.Any({
          description:
            'The name of the configuration template whose configuration options you want to describe.',
        }),
      ]),
    ),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            'The name of the environment whose configuration options you want to describe.',
        }),
      ]),
    ),
    SolutionStackName: Type.Optional(
      Type.Intersect([
        SolutionStackNameSchema,
        Type.Any({
          description:
            'The name of the solution stack whose configuration options you want to describe.',
        }),
      ]),
    ),
    PlatformArn: Type.Optional(
      Type.Intersect([
        PlatformArnSchema,
        Type.Any({ description: 'The ARN of the custom platform.' }),
      ]),
    ),
    Options: Type.Optional(
      Type.Intersect([
        OptionsSpecifierListSchema,
        Type.Any({
          description: 'If specified, restricts the descriptions to only the specified options.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeConfigurationOptionsMessage',
    description: 'Result message containing a list of application version descriptions.',
  },
)

export type DescribeConfigurationOptionsMessage = Static<
  typeof DescribeConfigurationOptionsMessageSchema
>

export const DescribeConfigurationSettingsMessageSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The application for the environment or configuration template.' }),
    ]),
    TemplateName: Type.Optional(
      Type.Intersect([
        ConfigurationTemplateNameSchema,
        Type.Any({
          description:
            '<p>The name of the configuration template to describe.</p> <p> Conditional: You must specify either this parameter or an EnvironmentName, but not both. If you specify both, AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. If you do not specify either, AWS Elastic Beanstalk returns a <code>MissingRequiredParameter</code> error. </p>',
        }),
      ]),
    ),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            '<p>The name of the environment to describe.</p> <p> Condition: You must specify either this or a TemplateName, but not both. If you specify both, AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeConfigurationSettingsMessage',
    description:
      'Result message containing all of the configuration settings for a specified solution stack or configuration template.',
  },
)

export type DescribeConfigurationSettingsMessage = Static<
  typeof DescribeConfigurationSettingsMessageSchema
>

export const EnvironmentHealthAttributesSchema = Type.Array(EnvironmentHealthAttributeSchema, {
  ref: 'EnvironmentHealthAttributes',
})

export type EnvironmentHealthAttributes = Static<typeof EnvironmentHealthAttributesSchema>

export const DescribeEnvironmentHealthRequestSchema = Type.Object(
  {
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            '<p>Specify the environment by name.</p> <p>You must specify either this or an EnvironmentName, or both.</p>',
        }),
      ]),
    ),
    EnvironmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({
          description:
            '<p>Specify the environment by ID.</p> <p>You must specify either this or an EnvironmentName, or both.</p>',
        }),
      ]),
    ),
    AttributeNames: Type.Optional(
      Type.Intersect([
        EnvironmentHealthAttributesSchema,
        Type.Any({
          description:
            'Specify the response elements to return. To retrieve all attributes, set to <code>All</code>. If no attribute names are specified, returns the name of the environment.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeEnvironmentHealthRequest',
    description: 'See the example below to learn how to create a request body.',
  },
)

export type DescribeEnvironmentHealthRequest = Static<typeof DescribeEnvironmentHealthRequestSchema>

export const ManagedActionHistoryMaxItemsSchema = Type.Integer({
  ref: 'ManagedActionHistoryMaxItems',
  minimum: 1,
  maximum: 100,
})

export type ManagedActionHistoryMaxItems = Static<typeof ManagedActionHistoryMaxItemsSchema>

export const DescribeEnvironmentManagedActionHistoryRequestSchema = Type.Object(
  {
    EnvironmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({ description: 'The environment ID of the target environment.' }),
      ]),
    ),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({ description: 'The name of the target environment.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The pagination token returned by a previous request.' }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        ManagedActionHistoryMaxItemsSchema,
        Type.Any({ description: 'The maximum number of items to return for a single request.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeEnvironmentManagedActionHistoryRequest',
    description: 'Request to list completed and failed managed actions.',
  },
)

export type DescribeEnvironmentManagedActionHistoryRequest = Static<
  typeof DescribeEnvironmentManagedActionHistoryRequestSchema
>

export const DescribeEnvironmentManagedActionsRequestSchema = Type.Object(
  {
    EnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the target environment.' }),
      ]),
    ),
    EnvironmentId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The environment ID of the target environment.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ActionStatusSchema,
        Type.Any({
          description: 'To show only actions with a particular status, specify a status.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeEnvironmentManagedActionsRequest',
    description: "Request to list an environment's upcoming and in-progress managed actions.",
  },
)

export type DescribeEnvironmentManagedActionsRequest = Static<
  typeof DescribeEnvironmentManagedActionsRequestSchema
>

export const DescribeEnvironmentResourcesMessageSchema = Type.Object(
  {
    EnvironmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({
          description:
            '<p>The ID of the environment to retrieve AWS resource usage data.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
        }),
      ]),
    ),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            '<p>The name of the environment to retrieve AWS resource usage data.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeEnvironmentResourcesMessage',
    description: 'Request to describe the resources in an environment.',
  },
)

export type DescribeEnvironmentResourcesMessage = Static<
  typeof DescribeEnvironmentResourcesMessageSchema
>

export const EnvironmentIdListSchema = Type.Array(EnvironmentIdSchema, { ref: 'EnvironmentIdList' })

export type EnvironmentIdList = Static<typeof EnvironmentIdListSchema>

export const EnvironmentNamesListSchema = Type.Array(EnvironmentNameSchema, {
  ref: 'EnvironmentNamesList',
})

export type EnvironmentNamesList = Static<typeof EnvironmentNamesListSchema>

export const IncludeDeletedSchema = Type.Boolean({ ref: 'IncludeDeleted' })

export type IncludeDeleted = Static<typeof IncludeDeletedSchema>

export const IncludeDeletedBackToSchema = Type.String({
  ref: 'IncludeDeletedBackTo',
  format: 'date-time',
})

export type IncludeDeletedBackTo = Static<typeof IncludeDeletedBackToSchema>

export const DescribeEnvironmentsMessageSchema = Type.Object(
  {
    ApplicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({
          description:
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that are associated with this application.',
        }),
      ]),
    ),
    VersionLabel: Type.Optional(
      Type.Intersect([
        VersionLabelSchema,
        Type.Any({
          description:
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that are associated with this application version.',
        }),
      ]),
    ),
    EnvironmentIds: Type.Optional(
      Type.Intersect([
        EnvironmentIdListSchema,
        Type.Any({
          description:
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that have the specified IDs.',
        }),
      ]),
    ),
    EnvironmentNames: Type.Optional(
      Type.Intersect([
        EnvironmentNamesListSchema,
        Type.Any({
          description:
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that have the specified names.',
        }),
      ]),
    ),
    IncludeDeleted: Type.Optional(
      Type.Intersect([
        IncludeDeletedSchema,
        Type.Any({
          description:
            '<p>Indicates whether to include deleted environments:</p> <p> <code>true</code>: Environments that have been deleted after <code>IncludedDeletedBackTo</code> are displayed.</p> <p> <code>false</code>: Do not include deleted environments.</p>',
        }),
      ]),
    ),
    IncludedDeletedBackTo: Type.Optional(
      Type.Intersect([
        IncludeDeletedBackToSchema,
        Type.Any({
          description:
            ' If specified when <code>IncludeDeleted</code> is set to <code>true</code>, then environments deleted after this date are displayed. ',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({
          description:
            '<p>For a paginated request. Specify a maximum number of environments to include in each response.</p> <p>If no <code>MaxRecords</code> is specified, all available environments are retrieved in a single response.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeEnvironmentsMessage',
    description: 'Request to describe one or more environments.',
  },
)

export type DescribeEnvironmentsMessage = Static<typeof DescribeEnvironmentsMessageSchema>

export const TimeFilterStartSchema = Type.String({ ref: 'TimeFilterStart', format: 'date-time' })

export type TimeFilterStart = Static<typeof TimeFilterStartSchema>

export const TimeFilterEndSchema = Type.String({ ref: 'TimeFilterEnd', format: 'date-time' })

export type TimeFilterEnd = Static<typeof TimeFilterEndSchema>

export const DescribeEventsMessageSchema = Type.Object(
  {
    ApplicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({
          description:
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those associated with this application.',
        }),
      ]),
    ),
    VersionLabel: Type.Optional(
      Type.Intersect([
        VersionLabelSchema,
        Type.Any({
          description:
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this application version.',
        }),
      ]),
    ),
    TemplateName: Type.Optional(
      Type.Intersect([
        ConfigurationTemplateNameSchema,
        Type.Any({
          description:
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those that are associated with this environment configuration.',
        }),
      ]),
    ),
    EnvironmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({
          description:
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this environment.',
        }),
      ]),
    ),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this environment.',
        }),
      ]),
    ),
    PlatformArn: Type.Optional(
      Type.Intersect([
        PlatformArnSchema,
        Type.Any({
          description:
            'The ARN of a custom platform version. If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this custom platform version.',
        }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        RequestIdSchema,
        Type.Any({
          description:
            'If specified, AWS Elastic Beanstalk restricts the described events to include only those associated with this request ID.',
        }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        EventSeveritySchema,
        Type.Any({
          description:
            'If specified, limits the events returned from this call to include only those with the specified severity or higher.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimeFilterStartSchema,
        Type.Any({
          description:
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those that occur on or after this time.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimeFilterEndSchema,
        Type.Any({
          description:
            ' If specified, AWS Elastic Beanstalk restricts the returned descriptions to those that occur up to, but not including, the <code>EndTime</code>. ',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({
          description:
            'Specifies the maximum number of events that can be returned, beginning with the most recent event.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'Pagination token. If specified, the events return the next batch of results.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeEventsMessage',
    description: 'Request to retrieve a list of events for an environment.',
  },
)

export type DescribeEventsMessage = Static<typeof DescribeEventsMessageSchema>

export const InstancesHealthAttributesSchema = Type.Array(InstancesHealthAttributeSchema, {
  ref: 'InstancesHealthAttributes',
})

export type InstancesHealthAttributes = Static<typeof InstancesHealthAttributesSchema>

export const DescribeInstancesHealthRequestSchema = Type.Object(
  {
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({ description: 'Specify the AWS Elastic Beanstalk environment by name.' }),
      ]),
    ),
    EnvironmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({ description: 'Specify the AWS Elastic Beanstalk environment by ID.' }),
      ]),
    ),
    AttributeNames: Type.Optional(
      Type.Intersect([
        InstancesHealthAttributesSchema,
        Type.Any({
          description:
            'Specifies the response elements you wish to receive. To retrieve all attributes, set to <code>All</code>. If no attribute names are specified, returns a list of instances.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'Specify the pagination token returned by a previous call.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeInstancesHealthRequest',
    description: 'Parameters for a call to <code>DescribeInstancesHealth</code>.',
  },
)

export type DescribeInstancesHealthRequest = Static<typeof DescribeInstancesHealthRequestSchema>

export const DescribePlatformVersionRequestSchema = Type.Object(
  {
    PlatformArn: Type.Optional(
      Type.Intersect([
        PlatformArnSchema,
        Type.Any({ description: 'The ARN of the platform version.' }),
      ]),
    ),
  },
  { ref: 'DescribePlatformVersionRequest' },
)

export type DescribePlatformVersionRequest = Static<typeof DescribePlatformVersionRequestSchema>

export const DisassociateEnvironmentOperationsRoleMessageSchema = Type.Object(
  {
    EnvironmentName: Type.Intersect([
      EnvironmentNameSchema,
      Type.Any({
        description: 'The name of the environment from which to disassociate the operations role.',
      }),
    ]),
  },
  {
    ref: 'DisassociateEnvironmentOperationsRoleMessage',
    description: 'Request to disassociate the operations role from an environment.',
  },
)

export type DisassociateEnvironmentOperationsRoleMessage = Static<
  typeof DisassociateEnvironmentOperationsRoleMessageSchema
>

export const ForceTerminateSchema = Type.Boolean({ ref: 'ForceTerminate' })

export type ForceTerminate = Static<typeof ForceTerminateSchema>

export const SearchFiltersSchema = Type.Array(SearchFilterSchema, { ref: 'SearchFilters' })

export type SearchFilters = Static<typeof SearchFiltersSchema>

export const PlatformBranchMaxRecordsSchema = Type.Integer({
  ref: 'PlatformBranchMaxRecords',
  minimum: 1,
})

export type PlatformBranchMaxRecords = Static<typeof PlatformBranchMaxRecordsSchema>

export const ListPlatformBranchesRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        SearchFiltersSchema,
        Type.Any({
          description:
            '<p>Criteria for restricting the resulting list of platform branches. The filter is evaluated as a logical conjunction (AND) of the separate <code>SearchFilter</code> terms.</p> <p>The following list shows valid attribute values for each of the <code>SearchFilter</code> terms. Most operators take a single value. The <code>in</code> and <code>not_in</code> operators can take multiple values.</p> <ul> <li> <p> <code>Attribute = BranchName</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> | <code>begins_with</code> | <code>ends_with</code> | <code>contains</code> | <code>in</code> | <code>not_in</code> </p> </li> </ul> </li> <li> <p> <code>Attribute = LifecycleState</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> | <code>in</code> | <code>not_in</code> </p> </li> <li> <p> <code>Values</code>: <code>beta</code> | <code>supported</code> | <code>deprecated</code> | <code>retired</code> </p> </li> </ul> </li> <li> <p> <code>Attribute = PlatformName</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> | <code>begins_with</code> | <code>ends_with</code> | <code>contains</code> | <code>in</code> | <code>not_in</code> </p> </li> </ul> </li> <li> <p> <code>Attribute = TierType</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> </p> </li> <li> <p> <code>Values</code>: <code>WebServer/Standard</code> | <code>Worker/SQS/HTTP</code> </p> </li> </ul> </li> </ul> <p>Array size: limited to 10 <code>SearchFilter</code> objects.</p> <p>Within each <code>SearchFilter</code> item, the <code>Values</code> array is limited to 10 items.</p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        PlatformBranchMaxRecordsSchema,
        Type.Any({
          description: 'The maximum number of platform branch values returned in one call.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListPlatformBranchesRequest' },
)

export type ListPlatformBranchesRequest = Static<typeof ListPlatformBranchesRequestSchema>

export const PlatformFiltersSchema = Type.Array(PlatformFilterSchema, { ref: 'PlatformFilters' })

export type PlatformFilters = Static<typeof PlatformFiltersSchema>

export const PlatformMaxRecordsSchema = Type.Integer({ ref: 'PlatformMaxRecords', minimum: 1 })

export type PlatformMaxRecords = Static<typeof PlatformMaxRecordsSchema>

export const ListPlatformVersionsRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        PlatformFiltersSchema,
        Type.Any({
          description:
            'Criteria for restricting the resulting list of platform versions. The filter is interpreted as a logical conjunction (AND) of the separate <code>PlatformFilter</code> terms.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        PlatformMaxRecordsSchema,
        Type.Any({
          description: 'The maximum number of platform version values returned in one call.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListPlatformVersionsRequest' },
)

export type ListPlatformVersionsRequest = Static<typeof ListPlatformVersionsRequestSchema>

export const ListTagsForResourceMessageSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the resouce for which a tag list is requested.</p> <p>Must be the ARN of an Elastic Beanstalk resource.</p>',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceMessage' },
)

export type ListTagsForResourceMessage = Static<typeof ListTagsForResourceMessageSchema>

export const RebuildEnvironmentMessageSchema = Type.Object(
  {
    EnvironmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({
          description:
            '<p>The ID of the environment to rebuild.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
        }),
      ]),
    ),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            '<p>The name of the environment to rebuild.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
        }),
      ]),
    ),
  },
  { ref: 'RebuildEnvironmentMessage', description: '<p/>' },
)

export type RebuildEnvironmentMessage = Static<typeof RebuildEnvironmentMessageSchema>

export const RequestEnvironmentInfoMessageSchema = Type.Object(
  {
    EnvironmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({
          description:
            '<p>The ID of the environment of the requested data.</p> <p>If no such environment is found, <code>RequestEnvironmentInfo</code> returns an <code>InvalidParameterValue</code> error. </p> <p>Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
        }),
      ]),
    ),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            '<p>The name of the environment of the requested data.</p> <p>If no such environment is found, <code>RequestEnvironmentInfo</code> returns an <code>InvalidParameterValue</code> error. </p> <p>Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
        }),
      ]),
    ),
    InfoType: Type.Intersect([
      EnvironmentInfoTypeSchema,
      Type.Any({ description: 'The type of information to request.' }),
    ]),
  },
  {
    ref: 'RequestEnvironmentInfoMessage',
    description:
      'Request to retrieve logs from an environment and store them in your Elastic Beanstalk storage bucket.',
  },
)

export type RequestEnvironmentInfoMessage = Static<typeof RequestEnvironmentInfoMessageSchema>

export const RestartAppServerMessageSchema = Type.Object(
  {
    EnvironmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({
          description:
            '<p>The ID of the environment to restart the server for.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
        }),
      ]),
    ),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            '<p>The name of the environment to restart the server for.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
        }),
      ]),
    ),
  },
  { ref: 'RestartAppServerMessage', description: '<p/>' },
)

export type RestartAppServerMessage = Static<typeof RestartAppServerMessageSchema>

export const RetrieveEnvironmentInfoMessageSchema = Type.Object(
  {
    EnvironmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({
          description:
            "<p>The ID of the data's environment.</p> <p>If no such environment is found, returns an <code>InvalidParameterValue</code> error.</p> <p>Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error.</p>",
        }),
      ]),
    ),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            "<p>The name of the data's environment.</p> <p> If no such environment is found, returns an <code>InvalidParameterValue</code> error. </p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
        }),
      ]),
    ),
    InfoType: Type.Intersect([
      EnvironmentInfoTypeSchema,
      Type.Any({ description: 'The type of information to retrieve.' }),
    ]),
  },
  {
    ref: 'RetrieveEnvironmentInfoMessage',
    description: 'Request to download logs retrieved with <a>RequestEnvironmentInfo</a>.',
  },
)

export type RetrieveEnvironmentInfoMessage = Static<typeof RetrieveEnvironmentInfoMessageSchema>

export const SwapEnvironmentCNAMEsMessageSchema = Type.Object(
  {
    SourceEnvironmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({
          description:
            '<p>The ID of the source environment.</p> <p> Condition: You must specify at least the <code>SourceEnvironmentID</code> or the <code>SourceEnvironmentName</code>. You may also specify both. If you specify the <code>SourceEnvironmentId</code>, you must specify the <code>DestinationEnvironmentId</code>. </p>',
        }),
      ]),
    ),
    SourceEnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            '<p>The name of the source environment.</p> <p> Condition: You must specify at least the <code>SourceEnvironmentID</code> or the <code>SourceEnvironmentName</code>. You may also specify both. If you specify the <code>SourceEnvironmentName</code>, you must specify the <code>DestinationEnvironmentName</code>. </p>',
        }),
      ]),
    ),
    DestinationEnvironmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({
          description:
            '<p>The ID of the destination environment.</p> <p> Condition: You must specify at least the <code>DestinationEnvironmentID</code> or the <code>DestinationEnvironmentName</code>. You may also specify both. You must specify the <code>SourceEnvironmentId</code> with the <code>DestinationEnvironmentId</code>. </p>',
        }),
      ]),
    ),
    DestinationEnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            '<p>The name of the destination environment.</p> <p> Condition: You must specify at least the <code>DestinationEnvironmentID</code> or the <code>DestinationEnvironmentName</code>. You may also specify both. You must specify the <code>SourceEnvironmentName</code> with the <code>DestinationEnvironmentName</code>. </p>',
        }),
      ]),
    ),
  },
  { ref: 'SwapEnvironmentCNAMEsMessage', description: 'Swaps the CNAMEs of two environments.' },
)

export type SwapEnvironmentCNAMEsMessage = Static<typeof SwapEnvironmentCNAMEsMessageSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TerminateEnvironmentResourcesSchema = Type.Boolean({
  ref: 'TerminateEnvironmentResources',
})

export type TerminateEnvironmentResources = Static<typeof TerminateEnvironmentResourcesSchema>

export const TerminateEnvironmentMessageSchema = Type.Object(
  {
    EnvironmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({
          description:
            '<p>The ID of the environment to terminate.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
        }),
      ]),
    ),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            '<p>The name of the environment to terminate.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
        }),
      ]),
    ),
    TerminateResources: Type.Optional(
      Type.Intersect([
        TerminateEnvironmentResourcesSchema,
        Type.Any({
          description:
            '<p>Indicates whether the associated AWS resources should shut down when the environment is terminated:</p> <ul> <li> <p> <code>true</code>: The specified environment as well as the associated AWS resources, such as Auto Scaling group and LoadBalancer, are terminated.</p> </li> <li> <p> <code>false</code>: AWS Elastic Beanstalk resource management is removed from the environment, but the AWS resources continue to operate.</p> </li> </ul> <p> For more information, see the <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/ug/"> AWS Elastic Beanstalk User Guide. </a> </p> <p> Default: <code>true</code> </p> <p> Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    ForceTerminate: Type.Optional(
      Type.Intersect([
        ForceTerminateSchema,
        Type.Any({
          description:
            'Terminates the target environment even if another environment in the same group is dependent on it.',
        }),
      ]),
    ),
  },
  { ref: 'TerminateEnvironmentMessage', description: 'Request to terminate an environment.' },
)

export type TerminateEnvironmentMessage = Static<typeof TerminateEnvironmentMessageSchema>

export const UpdateApplicationMessageSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of the application to update. If no such application is found, <code>UpdateApplication</code> returns an <code>InvalidParameterValue</code> error. ',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            '<p>A new description for the application.</p> <p>Default: If not specified, AWS Elastic Beanstalk does not update the description.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateApplicationMessage', description: 'Request to update an application.' },
)

export type UpdateApplicationMessage = Static<typeof UpdateApplicationMessageSchema>

export const UpdateApplicationResourceLifecycleMessageSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of the application.' }),
    ]),
    ResourceLifecycleConfig: Type.Intersect([
      ApplicationResourceLifecycleConfigSchema,
      Type.Any({ description: 'The lifecycle configuration.' }),
    ]),
  },
  { ref: 'UpdateApplicationResourceLifecycleMessage' },
)

export type UpdateApplicationResourceLifecycleMessage = Static<
  typeof UpdateApplicationResourceLifecycleMessageSchema
>

export const UpdateApplicationVersionMessageSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          '<p>The name of the application associated with this version.</p> <p> If no application is found with this name, <code>UpdateApplication</code> returns an <code>InvalidParameterValue</code> error.</p>',
      }),
    ]),
    VersionLabel: Type.Intersect([
      VersionLabelSchema,
      Type.Any({
        description:
          '<p>The name of the version to update.</p> <p>If no application version is found with this label, <code>UpdateApplication</code> returns an <code>InvalidParameterValue</code> error. </p>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A new description for this version.' }),
      ]),
    ),
  },
  { ref: 'UpdateApplicationVersionMessage', description: '<p/>' },
)

export type UpdateApplicationVersionMessage = Static<typeof UpdateApplicationVersionMessageSchema>

export const UpdateConfigurationTemplateMessageSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          '<p>The name of the application associated with the configuration template to update.</p> <p> If no application is found with this name, <code>UpdateConfigurationTemplate</code> returns an <code>InvalidParameterValue</code> error. </p>',
      }),
    ]),
    TemplateName: Type.Intersect([
      ConfigurationTemplateNameSchema,
      Type.Any({
        description:
          '<p>The name of the configuration template to update.</p> <p> If no configuration template is found with this name, <code>UpdateConfigurationTemplate</code> returns an <code>InvalidParameterValue</code> error. </p>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A new description for the configuration.' }),
      ]),
    ),
    OptionSettings: Type.Optional(
      Type.Intersect([
        ConfigurationOptionSettingsListSchema,
        Type.Any({
          description:
            'A list of configuration option settings to update with the new specified option value.',
        }),
      ]),
    ),
    OptionsToRemove: Type.Optional(
      Type.Intersect([
        OptionsSpecifierListSchema,
        Type.Any({
          description:
            '<p>A list of configuration options to remove from the configuration set.</p> <p> Constraint: You can remove only <code>UserDefined</code> configuration options. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateConfigurationTemplateMessage',
    description: 'The result message containing the options for the specified solution stack.',
  },
)

export type UpdateConfigurationTemplateMessage = Static<
  typeof UpdateConfigurationTemplateMessageSchema
>

export const UpdateEnvironmentMessageSchema = Type.Object(
  {
    ApplicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({
          description: 'The name of the application with which the environment is associated.',
        }),
      ]),
    ),
    EnvironmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({
          description:
            '<p>The ID of the environment to update.</p> <p>If no environment with this ID exists, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error.</p> <p>Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
        }),
      ]),
    ),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            '<p>The name of the environment to update. If no environment with this name exists, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. </p> <p>Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
        }),
      ]),
    ),
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({
          description:
            'The name of the group to which the target environment belongs. Specify a group name only if the environment\'s name is specified in an environment manifest and not with the environment name or environment ID parameters. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'If this parameter is specified, AWS Elastic Beanstalk updates the description of this environment.',
        }),
      ]),
    ),
    Tier: Type.Optional(
      Type.Intersect([
        EnvironmentTierSchema,
        Type.Any({
          description:
            '<p>This specifies the tier to use to update the environment.</p> <p>Condition: At this time, if you change the tier version, name, or type, AWS Elastic Beanstalk returns <code>InvalidParameterValue</code> error. </p>',
        }),
      ]),
    ),
    VersionLabel: Type.Optional(
      Type.Intersect([
        VersionLabelSchema,
        Type.Any({
          description:
            'If this parameter is specified, AWS Elastic Beanstalk deploys the named application version to the environment. If no such application version is found, returns an <code>InvalidParameterValue</code> error. ',
        }),
      ]),
    ),
    TemplateName: Type.Optional(
      Type.Intersect([
        ConfigurationTemplateNameSchema,
        Type.Any({
          description:
            'If this parameter is specified, AWS Elastic Beanstalk deploys this configuration template to the environment. If no such configuration template is found, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. ',
        }),
      ]),
    ),
    SolutionStackName: Type.Optional(
      Type.Intersect([
        SolutionStackNameSchema,
        Type.Any({
          description:
            'This specifies the platform version that the environment will run after the environment is updated.',
        }),
      ]),
    ),
    PlatformArn: Type.Optional(
      Type.Intersect([
        PlatformArnSchema,
        Type.Any({ description: 'The ARN of the platform, if used.' }),
      ]),
    ),
    OptionSettings: Type.Optional(
      Type.Intersect([
        ConfigurationOptionSettingsListSchema,
        Type.Any({
          description:
            'If specified, AWS Elastic Beanstalk updates the configuration set associated with the running environment and sets the specified configuration options to the requested value.',
        }),
      ]),
    ),
    OptionsToRemove: Type.Optional(
      Type.Intersect([
        OptionsSpecifierListSchema,
        Type.Any({
          description:
            'A list of custom user-defined configuration options to remove from the configuration set for this environment.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateEnvironmentMessage', description: 'Request to update an environment.' },
)

export type UpdateEnvironmentMessage = Static<typeof UpdateEnvironmentMessageSchema>

export const UpdateTagsForResourceMessageSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the resouce to be updated.</p> <p>Must be the ARN of an Elastic Beanstalk resource.</p>',
      }),
    ]),
    TagsToAdd: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>A list of tags to add or update. If a key of an existing tag is added, the tag's value is updated.</p> <p>Specify at least one of these parameters: <code>TagsToAdd</code>, <code>TagsToRemove</code>.</p>",
        }),
      ]),
    ),
    TagsToRemove: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({
          description:
            "<p>A list of tag keys to remove. If a tag key doesn't exist, it is silently ignored.</p> <p>Specify at least one of these parameters: <code>TagsToAdd</code>, <code>TagsToRemove</code>.</p>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateTagsForResourceMessage' },
)

export type UpdateTagsForResourceMessage = Static<typeof UpdateTagsForResourceMessageSchema>

export const ValidateConfigurationSettingsMessageSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of the application that the configuration template or environment belongs to.',
      }),
    ]),
    TemplateName: Type.Optional(
      Type.Intersect([
        ConfigurationTemplateNameSchema,
        Type.Any({
          description:
            '<p>The name of the configuration template to validate the settings against.</p> <p>Condition: You cannot specify both this and an environment name.</p>',
        }),
      ]),
    ),
    EnvironmentName: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            '<p>The name of the environment to validate the settings against.</p> <p>Condition: You cannot specify both this and a configuration template name.</p>',
        }),
      ]),
    ),
    OptionSettings: Type.Intersect([
      ConfigurationOptionSettingsListSchema,
      Type.Any({ description: 'A list of the options and desired values to evaluate.' }),
    ]),
  },
  {
    ref: 'ValidateConfigurationSettingsMessage',
    description: 'A list of validation messages for a specified configuration template.',
  },
)

export type ValidateConfigurationSettingsMessage = Static<
  typeof ValidateConfigurationSettingsMessageSchema
>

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
