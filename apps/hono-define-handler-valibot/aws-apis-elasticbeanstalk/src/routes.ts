import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const InsufficientPrivilegesExceptionSchema = v.any()

export type InsufficientPrivilegesException = v.InferOutput<
  typeof InsufficientPrivilegesExceptionSchema
>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const ActionTypeSchema = v.picklist(['InstanceRefresh', 'PlatformUpdate', 'Unknown'])

export type ActionType = v.InferOutput<typeof ActionTypeSchema>

export const ApplyEnvironmentManagedActionResultSchema = v.pipe(
  v.partial(
    v.object({
      ActionId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The action ID of the managed action.')),
      ]),
      ActionDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the managed action.')),
      ]),
      ActionType: v.intersect([
        ActionTypeSchema,
        v.pipe(v.any(), v.description('The type of managed action.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the managed action.')),
      ]),
    }),
  ),
  v.description('The result message containing information about the managed action.'),
)

export type ApplyEnvironmentManagedActionResult = v.InferOutput<
  typeof ApplyEnvironmentManagedActionResultSchema
>

export const ElasticBeanstalkServiceExceptionSchema = v.any()

export type ElasticBeanstalkServiceException = v.InferOutput<
  typeof ElasticBeanstalkServiceExceptionSchema
>

export const ManagedActionInvalidStateExceptionSchema = v.any()

export type ManagedActionInvalidStateException = v.InferOutput<
  typeof ManagedActionInvalidStateExceptionSchema
>

export const CnameAvailabilitySchema = v.boolean()

export type CnameAvailability = v.InferOutput<typeof CnameAvailabilitySchema>

export const DNSCnameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type DNSCname = v.InferOutput<typeof DNSCnameSchema>

export const CheckDNSAvailabilityResultMessageSchema = v.pipe(
  v.partial(
    v.object({
      Available: v.intersect([
        CnameAvailabilitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates if the specified CNAME is available:</p> <ul> <li> <p> <code>true</code> : The CNAME is available.</p> </li> <li> <p> <code>false</code> : The CNAME is not available.</p> </li> </ul>',
          ),
        ),
      ]),
      FullyQualifiedCNAME: v.intersect([
        DNSCnameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fully qualified CNAME to reserve when <a>CreateEnvironment</a> is called with the provided prefix.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Indicates if the specified CNAME is available.'),
  v.metadata({
    examples: [{ Available: true, FullyQualifiedCNAME: 'my-cname.us-west-2.elasticbeanstalk.com' }],
  }),
)

export type CheckDNSAvailabilityResultMessage = v.InferOutput<
  typeof CheckDNSAvailabilityResultMessageSchema
>

export const EnvironmentNameSchema = v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))

export type EnvironmentName = v.InferOutput<typeof EnvironmentNameSchema>

export const EnvironmentIdSchema = v.string()

export type EnvironmentId = v.InferOutput<typeof EnvironmentIdSchema>

export const ApplicationNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type ApplicationName = v.InferOutput<typeof ApplicationNameSchema>

export const VersionLabelSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type VersionLabel = v.InferOutput<typeof VersionLabelSchema>

export const SolutionStackNameSchema = v.string()

export type SolutionStackName = v.InferOutput<typeof SolutionStackNameSchema>

export const PlatformArnSchema = v.string()

export type PlatformArn = v.InferOutput<typeof PlatformArnSchema>

export const ConfigurationTemplateNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ConfigurationTemplateName = v.InferOutput<typeof ConfigurationTemplateNameSchema>

export const DescriptionSchema = v.pipe(v.string(), v.maxCodePoints(200))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const EndpointURLSchema = v.string()

export type EndpointURL = v.InferOutput<typeof EndpointURLSchema>

export const CreationDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreationDate = v.InferOutput<typeof CreationDateSchema>

export const UpdateDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type UpdateDate = v.InferOutput<typeof UpdateDateSchema>

export const EnvironmentStatusSchema = v.picklist([
  'Aborting',
  'Launching',
  'Updating',
  'LinkingFrom',
  'LinkingTo',
  'Ready',
  'Terminating',
  'Terminated',
])

export type EnvironmentStatus = v.InferOutput<typeof EnvironmentStatusSchema>

export const AbortableOperationInProgressSchema = v.boolean()

export type AbortableOperationInProgress = v.InferOutput<typeof AbortableOperationInProgressSchema>

export const EnvironmentHealthSchema = v.picklist(['Green', 'Yellow', 'Red', 'Grey'])

export type EnvironmentHealth = v.InferOutput<typeof EnvironmentHealthSchema>

export const EnvironmentHealthStatusSchema = v.picklist([
  'NoData',
  'Unknown',
  'Pending',
  'Ok',
  'Info',
  'Warning',
  'Degraded',
  'Severe',
  'Suspended',
])

export type EnvironmentHealthStatus = v.InferOutput<typeof EnvironmentHealthStatusSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ListenerSchema = v.pipe(
  v.partial(
    v.object({
      Protocol: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The protocol that is used by the Listener.')),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The port that is used by the Listener.')),
      ]),
    }),
  ),
  v.description('Describes the properties of a Listener for the LoadBalancer.'),
)

export type Listener = v.InferOutput<typeof ListenerSchema>

export const LoadBalancerListenersDescriptionSchema = v.array(ListenerSchema)

export type LoadBalancerListenersDescription = v.InferOutput<
  typeof LoadBalancerListenersDescriptionSchema
>

export const LoadBalancerDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      LoadBalancerName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the LoadBalancer.')),
      ]),
      Domain: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The domain name of the LoadBalancer.')),
      ]),
      Listeners: v.intersect([
        LoadBalancerListenersDescriptionSchema,
        v.pipe(v.any(), v.description('A list of Listeners used by the LoadBalancer.')),
      ]),
    }),
  ),
  v.description('Describes the details of a LoadBalancer.'),
)

export type LoadBalancerDescription = v.InferOutput<typeof LoadBalancerDescriptionSchema>

export const EnvironmentResourcesDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      LoadBalancer: v.intersect([
        LoadBalancerDescriptionSchema,
        v.pipe(v.any(), v.description('Describes the LoadBalancer.')),
      ]),
    }),
  ),
  v.description(
    'Describes the AWS resources in use by this environment. This data is not live data.',
  ),
)

export type EnvironmentResourcesDescription = v.InferOutput<
  typeof EnvironmentResourcesDescriptionSchema
>

export const EnvironmentTierSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>WebServer</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>Worker</code> </p> </li> </ul>',
          ),
        ),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>Standard</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>SQS/HTTP</code> </p> </li> </ul>',
          ),
        ),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.</p> <note> <p>This member is deprecated. Any specific version that you set may become out of date. We recommend leaving it unspecified.</p> </note>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the properties of an environment tier'),
)

export type EnvironmentTier = v.InferOutput<typeof EnvironmentTierSchema>

export const EnvironmentLinkSchema = v.pipe(
  v.partial(
    v.object({
      LinkName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the link.')),
      ]),
      EnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the linked environment (the dependency).')),
      ]),
    }),
  ),
  v.description(
    'A link to another environment, defined in the environment\'s manifest. Links provide connection information in system properties that can be used to connect to another environment in the same group. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
  ),
)

export type EnvironmentLink = v.InferOutput<typeof EnvironmentLinkSchema>

export const EnvironmentLinksSchema = v.array(EnvironmentLinkSchema)

export type EnvironmentLinks = v.InferOutput<typeof EnvironmentLinksSchema>

export const EnvironmentArnSchema = v.string()

export type EnvironmentArn = v.InferOutput<typeof EnvironmentArnSchema>

export const OperationsRoleSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type OperationsRole = v.InferOutput<typeof OperationsRoleSchema>

export const EnvironmentDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      EnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(v.any(), v.description('The name of this environment.')),
      ]),
      EnvironmentId: v.intersect([
        EnvironmentIdSchema,
        v.pipe(v.any(), v.description('The ID of this environment.')),
      ]),
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the application associated with this environment.'),
        ),
      ]),
      VersionLabel: v.intersect([
        VersionLabelSchema,
        v.pipe(v.any(), v.description('The application version deployed in this environment.')),
      ]),
      SolutionStackName: v.intersect([
        SolutionStackNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of the <code>SolutionStack</code> deployed with this environment. ',
          ),
        ),
      ]),
      PlatformArn: v.intersect([
        PlatformArnSchema,
        v.pipe(v.any(), v.description('The ARN of the platform version.')),
      ]),
      TemplateName: v.intersect([
        ConfigurationTemplateNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the configuration template used to originally launch this environment.',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('Describes this environment.')),
      ]),
      EndpointURL: v.intersect([
        EndpointURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'For load-balanced, autoscaling environments, the URL to the LoadBalancer. For single-instance environments, the IP address of the instance.',
          ),
        ),
      ]),
      CNAME: v.intersect([
        DNSCnameSchema,
        v.pipe(v.any(), v.description('The URL to the CNAME for this environment.')),
      ]),
      DateCreated: v.intersect([
        CreationDateSchema,
        v.pipe(v.any(), v.description('The creation date for this environment.')),
      ]),
      DateUpdated: v.intersect([
        UpdateDateSchema,
        v.pipe(v.any(), v.description('The last modified date for this environment.')),
      ]),
      Status: v.intersect([
        EnvironmentStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current operational status of the environment:</p> <ul> <li> <p> <code>Launching</code>: Environment is in the process of initial deployment.</p> </li> <li> <p> <code>Updating</code>: Environment is in the process of updating its configuration settings or application version.</p> </li> <li> <p> <code>Ready</code>: Environment is available to have an action performed on it, such as update or terminate.</p> </li> <li> <p> <code>Terminating</code>: Environment is in the shut-down process.</p> </li> <li> <p> <code>Terminated</code>: Environment is not running.</p> </li> </ul>',
          ),
        ),
      ]),
      AbortableOperationInProgress: v.intersect([
        AbortableOperationInProgressSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates if there is an in-progress environment configuration update or application version deployment that you can cancel.</p> <p> <code>true:</code> There is an update in progress. </p> <p> <code>false:</code> There are no updates currently in progress. </p>',
          ),
        ),
      ]),
      Health: v.intersect([
        EnvironmentHealthSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes the health status of the environment. AWS Elastic Beanstalk indicates the failure levels for a running environment:</p> <ul> <li> <p> <code>Red</code>: Indicates the environment is not responsive. Occurs when three or more consecutive failures occur for an environment.</p> </li> <li> <p> <code>Yellow</code>: Indicates that something is wrong. Occurs when two consecutive failures occur for an environment.</p> </li> <li> <p> <code>Green</code>: Indicates the environment is healthy and fully functional.</p> </li> <li> <p> <code>Grey</code>: Default health for a new environment. The environment is not fully launched and health checks have not started or health checks are suspended during an <code>UpdateEnvironment</code> or <code>RestartEnvironment</code> request.</p> </li> </ul> <p> Default: <code>Grey</code> </p>',
          ),
        ),
      ]),
      HealthStatus: v.intersect([
        EnvironmentHealthStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns the health status of the application running in your environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
          ),
        ),
      ]),
      Resources: v.intersect([
        EnvironmentResourcesDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('The description of the AWS resources used by this environment.'),
        ),
      ]),
      Tier: v.intersect([
        EnvironmentTierSchema,
        v.pipe(v.any(), v.description('Describes the current tier of this environment.')),
      ]),
      EnvironmentLinks: v.intersect([
        EnvironmentLinksSchema,
        v.pipe(v.any(), v.description('A list of links to other environments in the same group.')),
      ]),
      EnvironmentArn: v.intersect([
        EnvironmentArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The environment's Amazon Resource Name (ARN), which can be used in other API requests that require an ARN.",
          ),
        ),
      ]),
      OperationsRole: v.intersect([
        OperationsRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the environment\'s operations role. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the properties of an environment.'),
  v.metadata({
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
  }),
)

export type EnvironmentDescription = v.InferOutput<typeof EnvironmentDescriptionSchema>

export const EnvironmentDescriptionsListSchema = v.array(EnvironmentDescriptionSchema)

export type EnvironmentDescriptionsList = v.InferOutput<typeof EnvironmentDescriptionsListSchema>

export const TokenSchema = v.string()

export type Token = v.InferOutput<typeof TokenSchema>

export const EnvironmentDescriptionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Environments: v.intersect([
        EnvironmentDescriptionsListSchema,
        v.pipe(v.any(), v.description(' Returns an <a>EnvironmentDescription</a> list. ')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'In a paginated request, the token that you can pass in a subsequent request to get the next response page.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Result message containing a list of environment descriptions.'),
  v.metadata({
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
  }),
)

export type EnvironmentDescriptionsMessage = v.InferOutput<
  typeof EnvironmentDescriptionsMessageSchema
>

export const TooManyEnvironmentsExceptionSchema = v.any()

export type TooManyEnvironmentsException = v.InferOutput<typeof TooManyEnvironmentsExceptionSchema>

export const ApplicationArnSchema = v.string()

export type ApplicationArn = v.InferOutput<typeof ApplicationArnSchema>

export const VersionLabelsListSchema = v.array(VersionLabelSchema)

export type VersionLabelsList = v.InferOutput<typeof VersionLabelsListSchema>

export const ConfigurationTemplateNamesListSchema = v.array(ConfigurationTemplateNameSchema)

export type ConfigurationTemplateNamesList = v.InferOutput<
  typeof ConfigurationTemplateNamesListSchema
>

export const BoxedBooleanSchema = v.boolean()

export type BoxedBoolean = v.InferOutput<typeof BoxedBooleanSchema>

export const BoxedIntSchema = v.pipe(v.number(), v.integer())

export type BoxedInt = v.InferOutput<typeof BoxedIntSchema>

export const MaxCountRuleSchema = v.pipe(
  v.object({
    Enabled: v.intersect([
      BoxedBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
        ),
      ),
    ]),
    MaxCount: v.optional(
      v.intersect([
        BoxedIntSchema,
        v.pipe(
          v.any(),
          v.description('Specify the maximum number of application versions to retain.'),
        ),
      ]),
    ),
    DeleteSourceFromS3: v.optional(
      v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A lifecycle rule that deletes the oldest application version when the maximum count is exceeded.',
  ),
)

export type MaxCountRule = v.InferOutput<typeof MaxCountRuleSchema>

export const MaxAgeRuleSchema = v.pipe(
  v.object({
    Enabled: v.intersect([
      BoxedBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
        ),
      ),
    ]),
    MaxAgeInDays: v.optional(
      v.intersect([
        BoxedIntSchema,
        v.pipe(
          v.any(),
          v.description('Specify the number of days to retain an application versions.'),
        ),
      ]),
    ),
    DeleteSourceFromS3: v.optional(
      v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A lifecycle rule that deletes application versions after the specified number of days.',
  ),
)

export type MaxAgeRule = v.InferOutput<typeof MaxAgeRuleSchema>

export const ApplicationVersionLifecycleConfigSchema = v.pipe(
  v.partial(
    v.object({
      MaxCountRule: v.intersect([
        MaxCountRuleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify a max count rule to restrict the number of application versions that are retained for an application.',
          ),
        ),
      ]),
      MaxAgeRule: v.intersect([
        MaxAgeRuleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify a max age rule to restrict the length of time that application versions are retained for an application.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>The application version lifecycle settings for an application. Defines the rules that Elastic Beanstalk applies to an application's versions in order to avoid hitting the per-region limit for application versions.</p> <p>When Elastic Beanstalk deletes an application version from its database, you can no longer deploy that version to an environment. The source bundle remains in S3 unless you configure the rule to delete it.</p>",
  ),
)

export type ApplicationVersionLifecycleConfig = v.InferOutput<
  typeof ApplicationVersionLifecycleConfigSchema
>

export const ApplicationResourceLifecycleConfigSchema = v.pipe(
  v.partial(
    v.object({
      ServiceRole: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ARN of an IAM service role that Elastic Beanstalk has permission to assume.</p> <p>The <code>ServiceRole</code> property is required the first time that you provide a <code>VersionLifecycleConfig</code> for the application in one of the supporting calls (<code>CreateApplication</code> or <code>UpdateApplicationResourceLifecycle</code>). After you provide it once, in either one of the calls, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again in subsequent <code>UpdateApplicationResourceLifecycle</code> calls. You can, however, specify it in subsequent calls to change the Service Role to another value.</p>",
          ),
        ),
      ]),
      VersionLifecycleConfig: v.intersect([
        ApplicationVersionLifecycleConfigSchema,
        v.pipe(v.any(), v.description('Defines lifecycle settings for application versions.')),
      ]),
    }),
  ),
  v.description(
    'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
  ),
)

export type ApplicationResourceLifecycleConfig = v.InferOutput<
  typeof ApplicationResourceLifecycleConfigSchema
>

export const ApplicationDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationArn: v.intersect([
        ApplicationArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the application.')),
      ]),
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(v.any(), v.description('The name of the application.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('User-defined description of the application.')),
      ]),
      DateCreated: v.intersect([
        CreationDateSchema,
        v.pipe(v.any(), v.description('The date when the application was created.')),
      ]),
      DateUpdated: v.intersect([
        UpdateDateSchema,
        v.pipe(v.any(), v.description('The date when the application was last modified.')),
      ]),
      Versions: v.intersect([
        VersionLabelsListSchema,
        v.pipe(v.any(), v.description('The names of the versions for this application.')),
      ]),
      ConfigurationTemplates: v.intersect([
        ConfigurationTemplateNamesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of the configuration templates associated with this application.',
          ),
        ),
      ]),
      ResourceLifecycleConfig: v.intersect([
        ApplicationResourceLifecycleConfigSchema,
        v.pipe(v.any(), v.description('The lifecycle settings for the application.')),
      ]),
    }),
  ),
  v.description('Describes the properties of an application.'),
)

export type ApplicationDescription = v.InferOutput<typeof ApplicationDescriptionSchema>

export const ApplicationDescriptionMessageSchema = v.pipe(
  v.partial(
    v.object({
      Application: v.intersect([
        ApplicationDescriptionSchema,
        v.pipe(v.any(), v.description(' The <a>ApplicationDescription</a> of the application. ')),
      ]),
    }),
  ),
  v.description('Result message containing a single description of an application.'),
  v.metadata({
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
  }),
)

export type ApplicationDescriptionMessage = v.InferOutput<
  typeof ApplicationDescriptionMessageSchema
>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key of the tag.'))]),
      Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
    }),
  ),
  v.description('Describes a tag applied to a resource in an environment.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TooManyApplicationsExceptionSchema = v.any()

export type TooManyApplicationsException = v.InferOutput<typeof TooManyApplicationsExceptionSchema>

export const ApplicationVersionArnSchema = v.string()

export type ApplicationVersionArn = v.InferOutput<typeof ApplicationVersionArnSchema>

export const SourceTypeSchema = v.picklist(['Git', 'Zip'])

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const SourceRepositorySchema = v.picklist(['CodeCommit', 'S3'])

export type SourceRepository = v.InferOutput<typeof SourceRepositorySchema>

export const SourceLocationSchema = v.pipe(
  v.string(),
  v.regex(/.+\/.+/),
  v.minCodePoints(3),
  v.maxCodePoints(255),
)

export type SourceLocation = v.InferOutput<typeof SourceLocationSchema>

export const SourceBuildInformationSchema = v.pipe(
  v.object({
    SourceType: v.intersect([
      SourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of repository.</p> <ul> <li> <p> <code>Git</code> </p> </li> <li> <p> <code>Zip</code> </p> </li> </ul>',
        ),
      ),
    ]),
    SourceRepository: v.intersect([
      SourceRepositorySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Location where the repository is stored.</p> <ul> <li> <p> <code>CodeCommit</code> </p> </li> <li> <p> <code>S3</code> </p> </li> </ul>',
        ),
      ),
    ]),
    SourceLocation: v.intersect([
      SourceLocationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The location of the source code, as a formatted string, depending on the value of <code>SourceRepository</code> </p> <ul> <li> <p>For <code>CodeCommit</code>, the format is the repository name and commit ID, separated by a forward slash. For example, <code>my-git-repo/265cfa0cf6af46153527f55d6503ec030551f57a</code>.</p> </li> <li> <p>For <code>S3</code>, the format is the S3 bucket name and object key, separated by a forward slash. For example, <code>my-s3-bucket/Folders/my-source-file</code>.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('Location of the source code for an application version.'),
)

export type SourceBuildInformation = v.InferOutput<typeof SourceBuildInformationSchema>

export const S3BucketSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3KeySchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const S3LocationSchema = v.pipe(
  v.partial(
    v.object({
      S3Bucket: v.intersect([
        S3BucketSchema,
        v.pipe(v.any(), v.description('The Amazon S3 bucket where the data is located.')),
      ]),
      S3Key: v.intersect([
        S3KeySchema,
        v.pipe(v.any(), v.description('The Amazon S3 key where the data is located.')),
      ]),
    }),
  ),
  v.description('The bucket and key of an item stored in Amazon S3.'),
)

export type S3Location = v.InferOutput<typeof S3LocationSchema>

export const ApplicationVersionStatusSchema = v.picklist([
  'Processed',
  'Unprocessed',
  'Failed',
  'Processing',
  'Building',
])

export type ApplicationVersionStatus = v.InferOutput<typeof ApplicationVersionStatusSchema>

export const ApplicationVersionDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationVersionArn: v.intersect([
        ApplicationVersionArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the application version.'),
        ),
      ]),
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the application to which the application version belongs.'),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the application version.')),
      ]),
      VersionLabel: v.intersect([
        VersionLabelSchema,
        v.pipe(v.any(), v.description('A unique identifier for the application version.')),
      ]),
      SourceBuildInformation: v.intersect([
        SourceBuildInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the version's source code was retrieved from AWS CodeCommit, the location of the source code for the application version.",
          ),
        ),
      ]),
      BuildArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Reference to the artifact from the AWS CodeBuild build.')),
      ]),
      SourceBundle: v.intersect([
        S3LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            "The storage location of the application version's source bundle in Amazon S3.",
          ),
        ),
      ]),
      DateCreated: v.intersect([
        CreationDateSchema,
        v.pipe(v.any(), v.description('The creation date of the application version.')),
      ]),
      DateUpdated: v.intersect([
        UpdateDateSchema,
        v.pipe(v.any(), v.description('The last modified date of the application version.')),
      ]),
      Status: v.intersect([
        ApplicationVersionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The processing status of the application version. Reflects the state of the application version during its creation. Many of the values are only applicable if you specified <code>True</code> for the <code>Process</code> parameter of the <code>CreateApplicationVersion</code> action. The following list describes the possible values.</p> <ul> <li> <p> <code>Unprocessed</code> – Application version wasn't pre-processed or validated. Elastic Beanstalk will validate configuration files during deployment of the application version to an environment.</p> </li> <li> <p> <code>Processing</code> – Elastic Beanstalk is currently processing the application version.</p> </li> <li> <p> <code>Building</code> – Application version is currently undergoing an AWS CodeBuild build.</p> </li> <li> <p> <code>Processed</code> – Elastic Beanstalk was successfully pre-processed and validated.</p> </li> <li> <p> <code>Failed</code> – Either the AWS CodeBuild build failed or configuration files didn't pass validation. This application version isn't usable.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the properties of an application version.'),
)

export type ApplicationVersionDescription = v.InferOutput<
  typeof ApplicationVersionDescriptionSchema
>

export const ApplicationVersionDescriptionMessageSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationVersion: v.intersect([
        ApplicationVersionDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(' The <a>ApplicationVersionDescription</a> of the application version. '),
        ),
      ]),
    }),
  ),
  v.description('Result message wrapping a single description of an application version.'),
  v.metadata({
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
  }),
)

export type ApplicationVersionDescriptionMessage = v.InferOutput<
  typeof ApplicationVersionDescriptionMessageSchema
>

export const NonEmptyStringSchema = v.pipe(v.string(), v.regex(/.*\S.*/))

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const ComputeTypeSchema = v.picklist([
  'BUILD_GENERAL1_SMALL',
  'BUILD_GENERAL1_MEDIUM',
  'BUILD_GENERAL1_LARGE',
])

export type ComputeType = v.InferOutput<typeof ComputeTypeSchema>

export const TooManyApplicationVersionsExceptionSchema = v.any()

export type TooManyApplicationVersionsException = v.InferOutput<
  typeof TooManyApplicationVersionsExceptionSchema
>

export const S3LocationNotInServiceRegionExceptionSchema = v.any()

export type S3LocationNotInServiceRegionException = v.InferOutput<
  typeof S3LocationNotInServiceRegionExceptionSchema
>

export const CodeBuildNotInServiceRegionExceptionSchema = v.any()

export type CodeBuildNotInServiceRegionException = v.InferOutput<
  typeof CodeBuildNotInServiceRegionExceptionSchema
>

export const ConfigurationDeploymentStatusSchema = v.picklist(['deployed', 'pending', 'failed'])

export type ConfigurationDeploymentStatus = v.InferOutput<
  typeof ConfigurationDeploymentStatusSchema
>

export const ResourceNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const OptionNamespaceSchema = v.string()

export type OptionNamespace = v.InferOutput<typeof OptionNamespaceSchema>

export const ConfigurationOptionNameSchema = v.string()

export type ConfigurationOptionName = v.InferOutput<typeof ConfigurationOptionNameSchema>

export const ConfigurationOptionValueSchema = v.string()

export type ConfigurationOptionValue = v.InferOutput<typeof ConfigurationOptionValueSchema>

export const ConfigurationOptionSettingSchema = v.pipe(
  v.partial(
    v.object({
      ResourceName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique resource name for the option setting. Use it for a time–based scaling configuration option.',
          ),
        ),
      ]),
      Namespace: v.intersect([
        OptionNamespaceSchema,
        v.pipe(
          v.any(),
          v.description("A unique namespace that identifies the option's associated AWS resource."),
        ),
      ]),
      OptionName: v.intersect([
        ConfigurationOptionNameSchema,
        v.pipe(v.any(), v.description('The name of the configuration option.')),
      ]),
      Value: v.intersect([
        ConfigurationOptionValueSchema,
        v.pipe(v.any(), v.description('The current value for the configuration option.')),
      ]),
    }),
  ),
  v.description(
    'A specification identifying an individual configuration option along with its current value. For a list of possible namespaces and option values, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/command-options.html">Option Values</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>. ',
  ),
)

export type ConfigurationOptionSetting = v.InferOutput<typeof ConfigurationOptionSettingSchema>

export const ConfigurationOptionSettingsListSchema = v.array(ConfigurationOptionSettingSchema)

export type ConfigurationOptionSettingsList = v.InferOutput<
  typeof ConfigurationOptionSettingsListSchema
>

export const ConfigurationSettingsDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      SolutionStackName: v.intersect([
        SolutionStackNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the solution stack this configuration set uses.'),
        ),
      ]),
      PlatformArn: v.intersect([
        PlatformArnSchema,
        v.pipe(v.any(), v.description('The ARN of the platform version.')),
      ]),
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the application associated with this configuration set.'),
        ),
      ]),
      TemplateName: v.intersect([
        ConfigurationTemplateNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If not <code>null</code>, the name of the configuration template for this configuration set. ',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('Describes this configuration set.')),
      ]),
      EnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If not <code>null</code>, the name of the environment for this configuration set. ',
          ),
        ),
      ]),
      DeploymentStatus: v.intersect([
        ConfigurationDeploymentStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> If this configuration set is associated with an environment, the <code>DeploymentStatus</code> parameter indicates the deployment status of this configuration set: </p> <ul> <li> <p> <code>null</code>: This configuration is not associated with a running environment.</p> </li> <li> <p> <code>pending</code>: This is a draft configuration that is not deployed to the associated environment but is in the process of deploying.</p> </li> <li> <p> <code>deployed</code>: This is the configuration that is currently deployed to the associated running environment.</p> </li> <li> <p> <code>failed</code>: This is a draft configuration that failed to successfully deploy.</p> </li> </ul>',
          ),
        ),
      ]),
      DateCreated: v.intersect([
        CreationDateSchema,
        v.pipe(
          v.any(),
          v.description('The date (in UTC time) when this configuration set was created.'),
        ),
      ]),
      DateUpdated: v.intersect([
        UpdateDateSchema,
        v.pipe(
          v.any(),
          v.description('The date (in UTC time) when this configuration set was last modified.'),
        ),
      ]),
      OptionSettings: v.intersect([
        ConfigurationOptionSettingsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the configuration options and their values in this configuration set.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the settings for a configuration set.'),
  v.metadata({
    examples: [
      {
        ApplicationName: 'my-app',
        DateCreated: '2015-08-20T22:39:31Z',
        DateUpdated: '2015-08-20T22:43:11Z',
        SolutionStackName: '64bit Amazon Linux 2015.03 v2.0.0 running Tomcat 8 Java 8',
        TemplateName: 'my-template',
      },
    ],
  }),
)

export type ConfigurationSettingsDescription = v.InferOutput<
  typeof ConfigurationSettingsDescriptionSchema
>

export const TooManyBucketsExceptionSchema = v.any()

export type TooManyBucketsException = v.InferOutput<typeof TooManyBucketsExceptionSchema>

export const TooManyConfigurationTemplatesExceptionSchema = v.any()

export type TooManyConfigurationTemplatesException = v.InferOutput<
  typeof TooManyConfigurationTemplatesExceptionSchema
>

export const OptionSpecificationSchema = v.pipe(
  v.partial(
    v.object({
      ResourceName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('A unique resource name for a time-based scaling configuration option.'),
        ),
      ]),
      Namespace: v.intersect([
        OptionNamespaceSchema,
        v.pipe(
          v.any(),
          v.description("A unique namespace identifying the option's associated AWS resource."),
        ),
      ]),
      OptionName: v.intersect([
        ConfigurationOptionNameSchema,
        v.pipe(v.any(), v.description('The name of the configuration option.')),
      ]),
    }),
  ),
  v.description('A specification identifying an individual configuration option.'),
)

export type OptionSpecification = v.InferOutput<typeof OptionSpecificationSchema>

export const PlatformOwnerSchema = v.string()

export type PlatformOwner = v.InferOutput<typeof PlatformOwnerSchema>

export const PlatformStatusSchema = v.picklist([
  'Creating',
  'Failed',
  'Ready',
  'Deleting',
  'Deleted',
])

export type PlatformStatus = v.InferOutput<typeof PlatformStatusSchema>

export const PlatformCategorySchema = v.string()

export type PlatformCategory = v.InferOutput<typeof PlatformCategorySchema>

export const OperatingSystemNameSchema = v.string()

export type OperatingSystemName = v.InferOutput<typeof OperatingSystemNameSchema>

export const OperatingSystemVersionSchema = v.string()

export type OperatingSystemVersion = v.InferOutput<typeof OperatingSystemVersionSchema>

export const SupportedTierSchema = v.string()

export type SupportedTier = v.InferOutput<typeof SupportedTierSchema>

export const SupportedTierListSchema = v.array(SupportedTierSchema)

export type SupportedTierList = v.InferOutput<typeof SupportedTierListSchema>

export const SupportedAddonSchema = v.string()

export type SupportedAddon = v.InferOutput<typeof SupportedAddonSchema>

export const SupportedAddonListSchema = v.array(SupportedAddonSchema)

export type SupportedAddonList = v.InferOutput<typeof SupportedAddonListSchema>

export const PlatformLifecycleStateSchema = v.string()

export type PlatformLifecycleState = v.InferOutput<typeof PlatformLifecycleStateSchema>

export const PlatformVersionSchema = v.string()

export type PlatformVersion = v.InferOutput<typeof PlatformVersionSchema>

export const BranchNameSchema = v.string()

export type BranchName = v.InferOutput<typeof BranchNameSchema>

export const PlatformBranchLifecycleStateSchema = v.string()

export type PlatformBranchLifecycleState = v.InferOutput<typeof PlatformBranchLifecycleStateSchema>

export const PlatformSummarySchema = v.pipe(
  v.partial(
    v.object({
      PlatformArn: v.intersect([
        PlatformArnSchema,
        v.pipe(v.any(), v.description('The ARN of the platform version.')),
      ]),
      PlatformOwner: v.intersect([
        PlatformOwnerSchema,
        v.pipe(
          v.any(),
          v.description('The AWS account ID of the person who created the platform version.'),
        ),
      ]),
      PlatformStatus: v.intersect([
        PlatformStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the platform version. You can create an environment from the platform version once it is ready.',
          ),
        ),
      ]),
      PlatformCategory: v.intersect([
        PlatformCategorySchema,
        v.pipe(v.any(), v.description('The category of platform version.')),
      ]),
      OperatingSystemName: v.intersect([
        OperatingSystemNameSchema,
        v.pipe(v.any(), v.description('The operating system used by the platform version.')),
      ]),
      OperatingSystemVersion: v.intersect([
        OperatingSystemVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the operating system used by the platform version.'),
        ),
      ]),
      SupportedTierList: v.intersect([
        SupportedTierListSchema,
        v.pipe(v.any(), v.description('The tiers in which the platform version runs.')),
      ]),
      SupportedAddonList: v.intersect([
        SupportedAddonListSchema,
        v.pipe(v.any(), v.description('The additions associated with the platform version.')),
      ]),
      PlatformLifecycleState: v.intersect([
        PlatformLifecycleStateSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The state of the platform version in its lifecycle.</p> <p>Possible values: <code>recommended</code> | empty</p> <p>If an empty value is returned, the platform version is supported but isn't the recommended one for its branch.</p>",
          ),
        ),
      ]),
      PlatformVersion: v.intersect([
        PlatformVersionSchema,
        v.pipe(v.any(), v.description('The version string of the platform version.')),
      ]),
      PlatformBranchName: v.intersect([
        BranchNameSchema,
        v.pipe(
          v.any(),
          v.description('The platform branch to which the platform version belongs.'),
        ),
      ]),
      PlatformBranchLifecycleState: v.intersect([
        PlatformBranchLifecycleStateSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The state of the platform version's branch in its lifecycle.</p> <p>Possible values: <code>beta</code> | <code>supported</code> | <code>deprecated</code> | <code>retired</code> </p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Summary information about a platform version.'),
)

export type PlatformSummary = v.InferOutput<typeof PlatformSummarySchema>

export const ARNSchema = v.string()

export type ARN = v.InferOutput<typeof ARNSchema>

export const BuilderSchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([ARNSchema, v.pipe(v.any(), v.description('The ARN of the builder.'))]),
    }),
  ),
  v.description('The builder used to build the custom platform.'),
)

export type Builder = v.InferOutput<typeof BuilderSchema>

export const CreatePlatformVersionResultSchema = v.partial(
  v.object({
    PlatformSummary: v.intersect([
      PlatformSummarySchema,
      v.pipe(
        v.any(),
        v.description('Detailed information about the new version of the custom platform.'),
      ),
    ]),
    Builder: v.intersect([
      BuilderSchema,
      v.pipe(v.any(), v.description('The builder used to create the custom platform.')),
    ]),
  }),
)

export type CreatePlatformVersionResult = v.InferOutput<typeof CreatePlatformVersionResultSchema>

export const TooManyPlatformsExceptionSchema = v.any()

export type TooManyPlatformsException = v.InferOutput<typeof TooManyPlatformsExceptionSchema>

export const CreateStorageLocationResultMessageSchema = v.pipe(
  v.partial(
    v.object({
      S3Bucket: v.intersect([
        S3BucketSchema,
        v.pipe(v.any(), v.description('The name of the Amazon S3 bucket created.')),
      ]),
    }),
  ),
  v.description('Results of a <a>CreateStorageLocationResult</a> call.'),
  v.metadata({ examples: [{ S3Bucket: 'elasticbeanstalk-us-west-2-0123456789012' }] }),
)

export type CreateStorageLocationResultMessage = v.InferOutput<
  typeof CreateStorageLocationResultMessageSchema
>

export const S3SubscriptionRequiredExceptionSchema = v.any()

export type S3SubscriptionRequiredException = v.InferOutput<
  typeof S3SubscriptionRequiredExceptionSchema
>

export const OperationInProgressExceptionSchema = v.any()

export type OperationInProgressException = v.InferOutput<typeof OperationInProgressExceptionSchema>

export const SourceBundleDeletionExceptionSchema = v.any()

export type SourceBundleDeletionException = v.InferOutput<
  typeof SourceBundleDeletionExceptionSchema
>

export const DeletePlatformVersionResultSchema = v.partial(
  v.object({
    PlatformSummary: v.intersect([
      PlatformSummarySchema,
      v.pipe(
        v.any(),
        v.description('Detailed information about the version of the custom platform.'),
      ),
    ]),
  }),
)

export type DeletePlatformVersionResult = v.InferOutput<typeof DeletePlatformVersionResultSchema>

export const PlatformVersionStillReferencedExceptionSchema = v.any()

export type PlatformVersionStillReferencedException = v.InferOutput<
  typeof PlatformVersionStillReferencedExceptionSchema
>

export const ResourceQuotaSchema = v.pipe(
  v.partial(
    v.object({
      Maximum: v.intersect([
        BoxedIntSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of instances of this Elastic Beanstalk resource type that an AWS account can use.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "The AWS Elastic Beanstalk quota information for a single resource type in an AWS account. It reflects the resource's limits for this account.",
  ),
)

export type ResourceQuota = v.InferOutput<typeof ResourceQuotaSchema>

export const ResourceQuotasSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationQuota: v.intersect([
        ResourceQuotaSchema,
        v.pipe(v.any(), v.description('The quota for applications in the AWS account.')),
      ]),
      ApplicationVersionQuota: v.intersect([
        ResourceQuotaSchema,
        v.pipe(v.any(), v.description('The quota for application versions in the AWS account.')),
      ]),
      EnvironmentQuota: v.intersect([
        ResourceQuotaSchema,
        v.pipe(v.any(), v.description('The quota for environments in the AWS account.')),
      ]),
      ConfigurationTemplateQuota: v.intersect([
        ResourceQuotaSchema,
        v.pipe(v.any(), v.description('The quota for configuration templates in the AWS account.')),
      ]),
      CustomPlatformQuota: v.intersect([
        ResourceQuotaSchema,
        v.pipe(v.any(), v.description('The quota for custom platforms in the AWS account.')),
      ]),
    }),
  ),
  v.description(
    'A set of per-resource AWS Elastic Beanstalk quotas associated with an AWS account. They reflect Elastic Beanstalk resource limits for this account.',
  ),
)

export type ResourceQuotas = v.InferOutput<typeof ResourceQuotasSchema>

export const DescribeAccountAttributesResultSchema = v.partial(
  v.object({
    ResourceQuotas: v.intersect([
      ResourceQuotasSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Elastic Beanstalk resource quotas associated with the calling AWS account.',
        ),
      ),
    ]),
  }),
)

export type DescribeAccountAttributesResult = v.InferOutput<
  typeof DescribeAccountAttributesResultSchema
>

export const ApplicationVersionDescriptionListSchema = v.array(ApplicationVersionDescriptionSchema)

export type ApplicationVersionDescriptionList = v.InferOutput<
  typeof ApplicationVersionDescriptionListSchema
>

export const ApplicationVersionDescriptionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationVersions: v.intersect([
        ApplicationVersionDescriptionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of <code>ApplicationVersionDescription</code> objects sorted in order of creation.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'In a paginated request, the token that you can pass in a subsequent request to get the next response page.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Result message wrapping a list of application version descriptions.'),
  v.metadata({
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
  }),
)

export type ApplicationVersionDescriptionsMessage = v.InferOutput<
  typeof ApplicationVersionDescriptionsMessageSchema
>

export const ApplicationDescriptionListSchema = v.array(ApplicationDescriptionSchema)

export type ApplicationDescriptionList = v.InferOutput<typeof ApplicationDescriptionListSchema>

export const ApplicationDescriptionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Applications: v.intersect([
        ApplicationDescriptionListSchema,
        v.pipe(
          v.any(),
          v.description('This parameter contains a list of <a>ApplicationDescription</a>.'),
        ),
      ]),
    }),
  ),
  v.description('Result message containing a list of application descriptions.'),
  v.metadata({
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
  }),
)

export type ApplicationDescriptionsMessage = v.InferOutput<
  typeof ApplicationDescriptionsMessageSchema
>

export const ConfigurationOptionDefaultValueSchema = v.string()

export type ConfigurationOptionDefaultValue = v.InferOutput<
  typeof ConfigurationOptionDefaultValueSchema
>

export const ConfigurationOptionSeveritySchema = v.string()

export type ConfigurationOptionSeverity = v.InferOutput<typeof ConfigurationOptionSeveritySchema>

export const UserDefinedOptionSchema = v.boolean()

export type UserDefinedOption = v.InferOutput<typeof UserDefinedOptionSchema>

export const ConfigurationOptionValueTypeSchema = v.picklist(['Scalar', 'List'])

export type ConfigurationOptionValueType = v.InferOutput<typeof ConfigurationOptionValueTypeSchema>

export const ConfigurationOptionPossibleValueSchema = v.string()

export type ConfigurationOptionPossibleValue = v.InferOutput<
  typeof ConfigurationOptionPossibleValueSchema
>

export const ConfigurationOptionPossibleValuesSchema = v.array(
  ConfigurationOptionPossibleValueSchema,
)

export type ConfigurationOptionPossibleValues = v.InferOutput<
  typeof ConfigurationOptionPossibleValuesSchema
>

export const OptionRestrictionMinValueSchema = v.pipe(v.number(), v.integer())

export type OptionRestrictionMinValue = v.InferOutput<typeof OptionRestrictionMinValueSchema>

export const OptionRestrictionMaxValueSchema = v.pipe(v.number(), v.integer())

export type OptionRestrictionMaxValue = v.InferOutput<typeof OptionRestrictionMaxValueSchema>

export const OptionRestrictionMaxLengthSchema = v.pipe(v.number(), v.integer())

export type OptionRestrictionMaxLength = v.InferOutput<typeof OptionRestrictionMaxLengthSchema>

export const RegexPatternSchema = v.string()

export type RegexPattern = v.InferOutput<typeof RegexPatternSchema>

export const RegexLabelSchema = v.string()

export type RegexLabel = v.InferOutput<typeof RegexLabelSchema>

export const OptionRestrictionRegexSchema = v.pipe(
  v.partial(
    v.object({
      Pattern: v.intersect([
        RegexPatternSchema,
        v.pipe(
          v.any(),
          v.description(
            'The regular expression pattern that a string configuration option value with this restriction must match.',
          ),
        ),
      ]),
      Label: v.intersect([
        RegexLabelSchema,
        v.pipe(v.any(), v.description('A unique name representing this regular expression.')),
      ]),
    }),
  ),
  v.description(
    'A regular expression representing a restriction on a string configuration option value.',
  ),
)

export type OptionRestrictionRegex = v.InferOutput<typeof OptionRestrictionRegexSchema>

export const ConfigurationOptionDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      Namespace: v.intersect([
        OptionNamespaceSchema,
        v.pipe(
          v.any(),
          v.description("A unique namespace identifying the option's associated AWS resource."),
        ),
      ]),
      Name: v.intersect([
        ConfigurationOptionNameSchema,
        v.pipe(v.any(), v.description('The name of the configuration option.')),
      ]),
      DefaultValue: v.intersect([
        ConfigurationOptionDefaultValueSchema,
        v.pipe(v.any(), v.description('The default value for this configuration option.')),
      ]),
      ChangeSeverity: v.intersect([
        ConfigurationOptionSeveritySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An indication of which action is required if the value for this configuration option changes:</p> <ul> <li> <p> <code>NoInterruption</code> : There is no interruption to the environment or application availability.</p> </li> <li> <p> <code>RestartEnvironment</code> : The environment is entirely restarted, all AWS resources are deleted and recreated, and the environment is unavailable during the process.</p> </li> <li> <p> <code>RestartApplicationServer</code> : The environment is available the entire time. However, a short application outage occurs when the application servers on the running Amazon EC2 instances are restarted.</p> </li> </ul>',
          ),
        ),
      ]),
      UserDefined: v.intersect([
        UserDefinedOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An indication of whether the user defined this configuration option:</p> <ul> <li> <p> <code>true</code> : This configuration option was defined by the user. It is a valid choice for specifying if this as an <code>Option to Remove</code> when updating configuration settings. </p> </li> <li> <p> <code>false</code> : This configuration was not defined by the user.</p> </li> </ul> <p> Constraint: You can remove only <code>UserDefined</code> options from a configuration. </p> <p> Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
      ValueType: v.intersect([
        ConfigurationOptionValueTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An indication of which type of values this option has and whether it is allowable to select one or more than one of the possible values:</p> <ul> <li> <p> <code>Scalar</code> : Values for this option are a single selection from the possible values, or an unformatted string, or numeric value governed by the <code>MIN/MAX/Regex</code> constraints.</p> </li> <li> <p> <code>List</code> : Values for this option are multiple selections from the possible values.</p> </li> <li> <p> <code>Boolean</code> : Values for this option are either <code>true</code> or <code>false</code> .</p> </li> <li> <p> <code>Json</code> : Values for this option are a JSON representation of a <code>ConfigDocument</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      ValueOptions: v.intersect([
        ConfigurationOptionPossibleValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, values for the configuration option are selected from this list.',
          ),
        ),
      ]),
      MinValue: v.intersect([
        OptionRestrictionMinValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, the configuration option must be a numeric value greater than this value.',
          ),
        ),
      ]),
      MaxValue: v.intersect([
        OptionRestrictionMaxValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, the configuration option must be a numeric value less than this value.',
          ),
        ),
      ]),
      MaxLength: v.intersect([
        OptionRestrictionMaxLengthSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, the configuration option must be a string value no longer than this value.',
          ),
        ),
      ]),
      Regex: v.intersect([
        OptionRestrictionRegexSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, the configuration option must be a string value that satisfies this regular expression.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the possible values for a configuration option.'),
)

export type ConfigurationOptionDescription = v.InferOutput<
  typeof ConfigurationOptionDescriptionSchema
>

export const ConfigurationOptionDescriptionsListSchema = v.array(
  ConfigurationOptionDescriptionSchema,
)

export type ConfigurationOptionDescriptionsList = v.InferOutput<
  typeof ConfigurationOptionDescriptionsListSchema
>

export const ConfigurationOptionsDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      SolutionStackName: v.intersect([
        SolutionStackNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the solution stack these configuration options belong to.'),
        ),
      ]),
      PlatformArn: v.intersect([
        PlatformArnSchema,
        v.pipe(v.any(), v.description('The ARN of the platform version.')),
      ]),
      Options: v.intersect([
        ConfigurationOptionDescriptionsListSchema,
        v.pipe(v.any(), v.description(' A list of <a>ConfigurationOptionDescription</a>. ')),
      ]),
    }),
  ),
  v.description('Describes the settings for a specified configuration set.'),
  v.metadata({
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
  }),
)

export type ConfigurationOptionsDescription = v.InferOutput<
  typeof ConfigurationOptionsDescriptionSchema
>

export const ConfigurationSettingsDescriptionListSchema = v.array(
  ConfigurationSettingsDescriptionSchema,
)

export type ConfigurationSettingsDescriptionList = v.InferOutput<
  typeof ConfigurationSettingsDescriptionListSchema
>

export const ConfigurationSettingsDescriptionsSchema = v.pipe(
  v.partial(
    v.object({
      ConfigurationSettings: v.intersect([
        ConfigurationSettingsDescriptionListSchema,
        v.pipe(v.any(), v.description(' A list of <a>ConfigurationSettingsDescription</a>. ')),
      ]),
    }),
  ),
  v.description(
    'The results from a request to change the configuration settings of an environment.',
  ),
  v.metadata({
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
  }),
)

export type ConfigurationSettingsDescriptions = v.InferOutput<
  typeof ConfigurationSettingsDescriptionsSchema
>

export const CauseSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type Cause = v.InferOutput<typeof CauseSchema>

export const CausesSchema = v.array(CauseSchema)

export type Causes = v.InferOutput<typeof CausesSchema>

export const NullableIntegerSchema = v.pipe(v.number(), v.integer())

export type NullableInteger = v.InferOutput<typeof NullableIntegerSchema>

export const RequestCountSchema = v.pipe(v.number(), v.integer())

export type RequestCount = v.InferOutput<typeof RequestCountSchema>

export const StatusCodesSchema = v.pipe(
  v.partial(
    v.object({
      Status2xx: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of requests over the last 10 seconds that resulted in a 2xx (200, 201, etc.) status code.',
          ),
        ),
      ]),
      Status3xx: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of requests over the last 10 seconds that resulted in a 3xx (300, 301, etc.) status code.',
          ),
        ),
      ]),
      Status4xx: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of requests over the last 10 seconds that resulted in a 4xx (400, 401, etc.) status code.',
          ),
        ),
      ]),
      Status5xx: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of requests over the last 10 seconds that resulted in a 5xx (500, 501, etc.) status code.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the percentage of requests over the last 10 seconds that resulted in each type of status code response. For more information, see <a href="http://www.w3.org/Protocols/rfc2616/rfc2616-sec10.html">Status Code Definitions</a>.',
  ),
)

export type StatusCodes = v.InferOutput<typeof StatusCodesSchema>

export const NullableDoubleSchema = v.number()

export type NullableDouble = v.InferOutput<typeof NullableDoubleSchema>

export const LatencySchema = v.pipe(
  v.partial(
    v.object({
      P999: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The average latency for the slowest 0.1 percent of requests over the last 10 seconds.',
          ),
        ),
      ]),
      P99: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The average latency for the slowest 1 percent of requests over the last 10 seconds.',
          ),
        ),
      ]),
      P95: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The average latency for the slowest 5 percent of requests over the last 10 seconds.',
          ),
        ),
      ]),
      P90: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The average latency for the slowest 10 percent of requests over the last 10 seconds.',
          ),
        ),
      ]),
      P85: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The average latency for the slowest 15 percent of requests over the last 10 seconds.',
          ),
        ),
      ]),
      P75: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The average latency for the slowest 25 percent of requests over the last 10 seconds.',
          ),
        ),
      ]),
      P50: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The average latency for the slowest 50 percent of requests over the last 10 seconds.',
          ),
        ),
      ]),
      P10: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The average latency for the slowest 90 percent of requests over the last 10 seconds.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the average latency for the slowest X percent of requests over the last 10 seconds.',
  ),
)

export type Latency = v.InferOutput<typeof LatencySchema>

export const ApplicationMetricsSchema = v.pipe(
  v.partial(
    v.object({
      Duration: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time that the metrics cover (usually 10 seconds). For example, you might have 5 requests (<code>request_count</code>) within the most recent time slice of 10 seconds (<code>duration</code>).',
          ),
        ),
      ]),
      RequestCount: v.intersect([
        RequestCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'Average number of requests handled by the web server per second over the last 10 seconds.',
          ),
        ),
      ]),
      StatusCodes: v.intersect([
        StatusCodesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the percentage of requests over the last 10 seconds that resulted in each type of status code response.',
          ),
        ),
      ]),
      Latency: v.intersect([
        LatencySchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the average latency for the slowest X percent of requests over the last 10 seconds. Latencies are in seconds with one millisecond resolution.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Application request metrics for an AWS Elastic Beanstalk environment.'),
)

export type ApplicationMetrics = v.InferOutput<typeof ApplicationMetricsSchema>

export const InstanceHealthSummarySchema = v.pipe(
  v.partial(
    v.object({
      NoData: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <b>Grey.</b> AWS Elastic Beanstalk and the health agent are reporting no data on an instance.',
          ),
        ),
      ]),
      Unknown: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <b>Grey.</b> AWS Elastic Beanstalk and the health agent are reporting an insufficient amount of data on an instance.',
          ),
        ),
      ]),
      Pending: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <b>Grey.</b> An operation is in progress on an instance within the command timeout.',
          ),
        ),
      ]),
      Ok: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <b>Green.</b> An instance is passing health checks and the health agent is not reporting any problems.',
          ),
        ),
      ]),
      Info: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(' <b>Green.</b> An operation is in progress on an instance.'),
        ),
      ]),
      Warning: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <b>Yellow.</b> The health agent is reporting a moderate number of request failures or other issues for an instance or environment.',
          ),
        ),
      ]),
      Degraded: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <b>Red.</b> The health agent is reporting a high number of request failures or other issues for an instance or environment.',
          ),
        ),
      ]),
      Severe: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <b>Red.</b> The health agent is reporting a very high number of request failures or other issues for an instance or environment.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents summary information about the health of an instance. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
  ),
)

export type InstanceHealthSummary = v.InferOutput<typeof InstanceHealthSummarySchema>

export const RefreshedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type RefreshedAt = v.InferOutput<typeof RefreshedAtSchema>

export const DescribeEnvironmentHealthResultSchema = v.pipe(
  v.partial(
    v.object({
      EnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(v.any(), v.description("The environment's name.")),
      ]),
      HealthStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">health status</a> of the environment. For example, <code>Ok</code>.',
          ),
        ),
      ]),
      Status: v.intersect([
        EnvironmentHealthSchema,
        v.pipe(
          v.any(),
          v.description(
            "The environment's operational status. <code>Ready</code>, <code>Launching</code>, <code>Updating</code>, <code>Terminating</code>, or <code>Terminated</code>.",
          ),
        ),
      ]),
      Color: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">health color</a> of the environment.',
          ),
        ),
      ]),
      Causes: v.intersect([
        CausesSchema,
        v.pipe(
          v.any(),
          v.description(
            "Descriptions of the data that contributed to the environment's current health status.",
          ),
        ),
      ]),
      ApplicationMetrics: v.intersect([
        ApplicationMetricsSchema,
        v.pipe(v.any(), v.description('Application request metrics for the environment.')),
      ]),
      InstancesHealth: v.intersect([
        InstanceHealthSummarySchema,
        v.pipe(
          v.any(),
          v.description('Summary health information for the instances in the environment.'),
        ),
      ]),
      RefreshedAt: v.intersect([
        RefreshedAtSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the health information was retrieved.'),
        ),
      ]),
    }),
  ),
  v.description('Health details for an AWS Elastic Beanstalk environment.'),
  v.metadata({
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
  }),
)

export type DescribeEnvironmentHealthResult = v.InferOutput<
  typeof DescribeEnvironmentHealthResultSchema
>

export const EnvironmentHealthAttributeSchema = v.picklist([
  'Status',
  'Color',
  'Causes',
  'ApplicationMetrics',
  'InstancesHealth',
  'All',
  'HealthStatus',
  'RefreshedAt',
])

export type EnvironmentHealthAttribute = v.InferOutput<typeof EnvironmentHealthAttributeSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const FailureTypeSchema = v.picklist([
  'UpdateCancelled',
  'CancellationFailed',
  'RollbackFailed',
  'RollbackSuccessful',
  'InternalFailure',
  'InvalidEnvironmentState',
  'PermissionsError',
])

export type FailureType = v.InferOutput<typeof FailureTypeSchema>

export const ActionHistoryStatusSchema = v.picklist(['Completed', 'Failed', 'Unknown'])

export type ActionHistoryStatus = v.InferOutput<typeof ActionHistoryStatusSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ManagedActionHistoryItemSchema = v.pipe(
  v.partial(
    v.object({
      ActionId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A unique identifier for the managed action.')),
      ]),
      ActionType: v.intersect([
        ActionTypeSchema,
        v.pipe(v.any(), v.description('The type of the managed action.')),
      ]),
      ActionDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the managed action.')),
      ]),
      FailureType: v.intersect([
        FailureTypeSchema,
        v.pipe(v.any(), v.description('If the action failed, the type of failure.')),
      ]),
      Status: v.intersect([
        ActionHistoryStatusSchema,
        v.pipe(v.any(), v.description('The status of the action.')),
      ]),
      FailureDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the action failed, a description of the failure.')),
      ]),
      ExecutedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the action started executing.')),
      ]),
      FinishedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the action finished executing.')),
      ]),
    }),
  ),
  v.description('The record of a completed or failed managed action.'),
)

export type ManagedActionHistoryItem = v.InferOutput<typeof ManagedActionHistoryItemSchema>

export const ManagedActionHistoryItemsSchema = v.pipe(
  v.array(ManagedActionHistoryItemSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type ManagedActionHistoryItems = v.InferOutput<typeof ManagedActionHistoryItemsSchema>

export const DescribeEnvironmentManagedActionHistoryResultSchema = v.pipe(
  v.partial(
    v.object({
      ManagedActionHistoryItems: v.intersect([
        ManagedActionHistoryItemsSchema,
        v.pipe(v.any(), v.description('A list of completed and failed managed actions.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A pagination token that you pass to <a>DescribeEnvironmentManagedActionHistory</a> to get the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A result message containing a list of completed and failed managed actions.'),
)

export type DescribeEnvironmentManagedActionHistoryResult = v.InferOutput<
  typeof DescribeEnvironmentManagedActionHistoryResultSchema
>

export const ActionStatusSchema = v.picklist(['Scheduled', 'Pending', 'Running', 'Unknown'])

export type ActionStatus = v.InferOutput<typeof ActionStatusSchema>

export const ManagedActionSchema = v.pipe(
  v.partial(
    v.object({
      ActionId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A unique identifier for the managed action.')),
      ]),
      ActionDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the managed action.')),
      ]),
      ActionType: v.intersect([
        ActionTypeSchema,
        v.pipe(v.any(), v.description('The type of managed action.')),
      ]),
      Status: v.intersect([
        ActionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the managed action. If the action is <code>Scheduled</code>, you can apply it immediately with <a>ApplyEnvironmentManagedAction</a>.',
          ),
        ),
      ]),
      WindowStartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The start time of the maintenance window in which the managed action will execute.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The record of an upcoming or in-progress managed action.'),
)

export type ManagedAction = v.InferOutput<typeof ManagedActionSchema>

export const ManagedActionsSchema = v.pipe(
  v.array(ManagedActionSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type ManagedActions = v.InferOutput<typeof ManagedActionsSchema>

export const DescribeEnvironmentManagedActionsResultSchema = v.pipe(
  v.partial(
    v.object({
      ManagedActions: v.intersect([
        ManagedActionsSchema,
        v.pipe(v.any(), v.description('A list of upcoming and in-progress managed actions.')),
      ]),
    }),
  ),
  v.description('The result message containing a list of managed actions.'),
)

export type DescribeEnvironmentManagedActionsResult = v.InferOutput<
  typeof DescribeEnvironmentManagedActionsResultSchema
>

export const ResourceIdSchema = v.string()

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const AutoScalingGroupSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The name of the <code>AutoScalingGroup</code> . ')),
      ]),
    }),
  ),
  v.description('Describes an Auto Scaling launch configuration.'),
)

export type AutoScalingGroup = v.InferOutput<typeof AutoScalingGroupSchema>

export const AutoScalingGroupListSchema = v.array(AutoScalingGroupSchema)

export type AutoScalingGroupList = v.InferOutput<typeof AutoScalingGroupListSchema>

export const InstanceSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the Amazon EC2 instance.')),
      ]),
    }),
  ),
  v.description('The description of an Amazon EC2 instance.'),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const InstanceListSchema = v.array(InstanceSchema)

export type InstanceList = v.InferOutput<typeof InstanceListSchema>

export const LaunchConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The name of the launch configuration.')),
      ]),
    }),
  ),
  v.description('Describes an Auto Scaling launch configuration.'),
)

export type LaunchConfiguration = v.InferOutput<typeof LaunchConfigurationSchema>

export const LaunchConfigurationListSchema = v.array(LaunchConfigurationSchema)

export type LaunchConfigurationList = v.InferOutput<typeof LaunchConfigurationListSchema>

export const LaunchTemplateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the launch template.')),
      ]),
    }),
  ),
  v.description('Describes an Amazon EC2 launch template.'),
)

export type LaunchTemplate = v.InferOutput<typeof LaunchTemplateSchema>

export const LaunchTemplateListSchema = v.array(LaunchTemplateSchema)

export type LaunchTemplateList = v.InferOutput<typeof LaunchTemplateListSchema>

export const LoadBalancerSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The name of the LoadBalancer.')),
      ]),
    }),
  ),
  v.description('Describes a LoadBalancer.'),
)

export type LoadBalancer = v.InferOutput<typeof LoadBalancerSchema>

export const LoadBalancerListSchema = v.array(LoadBalancerSchema)

export type LoadBalancerList = v.InferOutput<typeof LoadBalancerListSchema>

export const TriggerSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The name of the trigger.')),
      ]),
    }),
  ),
  v.description('Describes a trigger.'),
)

export type Trigger = v.InferOutput<typeof TriggerSchema>

export const TriggerListSchema = v.array(TriggerSchema)

export type TriggerList = v.InferOutput<typeof TriggerListSchema>

export const QueueSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the queue.'))]),
      URL: v.intersect([StringSchema, v.pipe(v.any(), v.description('The URL of the queue.'))]),
    }),
  ),
  v.description('Describes a queue.'),
)

export type Queue = v.InferOutput<typeof QueueSchema>

export const QueueListSchema = v.array(QueueSchema)

export type QueueList = v.InferOutput<typeof QueueListSchema>

export const EnvironmentResourceDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      EnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(v.any(), v.description('The name of the environment.')),
      ]),
      AutoScalingGroups: v.intersect([
        AutoScalingGroupListSchema,
        v.pipe(
          v.any(),
          v.description(' The <code>AutoScalingGroups</code> used by this environment. '),
        ),
      ]),
      Instances: v.intersect([
        InstanceListSchema,
        v.pipe(v.any(), v.description('The Amazon EC2 instances used by this environment.')),
      ]),
      LaunchConfigurations: v.intersect([
        LaunchConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description('The Auto Scaling launch configurations in use by this environment.'),
        ),
      ]),
      LaunchTemplates: v.intersect([
        LaunchTemplateListSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon EC2 launch templates in use by this environment.'),
        ),
      ]),
      LoadBalancers: v.intersect([
        LoadBalancerListSchema,
        v.pipe(v.any(), v.description('The LoadBalancers in use by this environment.')),
      ]),
      Triggers: v.intersect([
        TriggerListSchema,
        v.pipe(
          v.any(),
          v.description('The <code>AutoScaling</code> triggers in use by this environment. '),
        ),
      ]),
      Queues: v.intersect([
        QueueListSchema,
        v.pipe(v.any(), v.description('The queues used by this environment.')),
      ]),
    }),
  ),
  v.description('Describes the AWS resources in use by this environment. This data is live.'),
)

export type EnvironmentResourceDescription = v.InferOutput<
  typeof EnvironmentResourceDescriptionSchema
>

export const EnvironmentResourceDescriptionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      EnvironmentResources: v.intersect([
        EnvironmentResourceDescriptionSchema,
        v.pipe(v.any(), v.description(' A list of <a>EnvironmentResourceDescription</a>. ')),
      ]),
    }),
  ),
  v.description('Result message containing a list of environment resource descriptions.'),
  v.metadata({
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
  }),
)

export type EnvironmentResourceDescriptionsMessage = v.InferOutput<
  typeof EnvironmentResourceDescriptionsMessageSchema
>

export const EventDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type EventDate = v.InferOutput<typeof EventDateSchema>

export const EventMessageSchema = v.string()

export type EventMessage = v.InferOutput<typeof EventMessageSchema>

export const RequestIdSchema = v.string()

export type RequestId = v.InferOutput<typeof RequestIdSchema>

export const EventSeveritySchema = v.picklist(['TRACE', 'DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL'])

export type EventSeverity = v.InferOutput<typeof EventSeveritySchema>

export const EventDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      EventDate: v.intersect([
        EventDateSchema,
        v.pipe(v.any(), v.description('The date when the event occurred.')),
      ]),
      Message: v.intersect([
        EventMessageSchema,
        v.pipe(v.any(), v.description('The event message.')),
      ]),
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(v.any(), v.description('The application associated with the event.')),
      ]),
      VersionLabel: v.intersect([
        VersionLabelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The release label for the application version associated with this event.',
          ),
        ),
      ]),
      TemplateName: v.intersect([
        ConfigurationTemplateNameSchema,
        v.pipe(v.any(), v.description('The name of the configuration associated with this event.')),
      ]),
      EnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(v.any(), v.description('The name of the environment associated with this event.')),
      ]),
      PlatformArn: v.intersect([
        PlatformArnSchema,
        v.pipe(v.any(), v.description('The ARN of the platform version.')),
      ]),
      RequestId: v.intersect([
        RequestIdSchema,
        v.pipe(
          v.any(),
          v.description('The web service request ID for the activity of this event.'),
        ),
      ]),
      Severity: v.intersect([
        EventSeveritySchema,
        v.pipe(v.any(), v.description('The severity level of this event.')),
      ]),
    }),
  ),
  v.description('Describes an event.'),
)

export type EventDescription = v.InferOutput<typeof EventDescriptionSchema>

export const EventDescriptionListSchema = v.array(EventDescriptionSchema)

export type EventDescriptionList = v.InferOutput<typeof EventDescriptionListSchema>

export const EventDescriptionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Events: v.intersect([
        EventDescriptionListSchema,
        v.pipe(v.any(), v.description(' A list of <a>EventDescription</a>. ')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If returned, this indicates that there are more results to obtain. Use this token in the next <a>DescribeEvents</a> call to get the next batch of events. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Result message wrapping a list of event descriptions.'),
  v.metadata({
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
  }),
)

export type EventDescriptionsMessage = v.InferOutput<typeof EventDescriptionsMessageSchema>

export const InstanceIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type InstanceId = v.InferOutput<typeof InstanceIdSchema>

export const LaunchedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LaunchedAt = v.InferOutput<typeof LaunchedAtSchema>

export const CPUUtilizationSchema = v.pipe(
  v.partial(
    v.object({
      User: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Percentage of time that the CPU has spent in the <code>User</code> state over the last 10 seconds.',
          ),
        ),
      ]),
      Nice: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>Nice</code> state over the last 10 seconds.</p>',
          ),
        ),
      ]),
      System: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>System</code> state over the last 10 seconds.</p>',
          ),
        ),
      ]),
      Idle: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Percentage of time that the CPU has spent in the <code>Idle</code> state over the last 10 seconds.',
          ),
        ),
      ]),
      IOWait: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>I/O Wait</code> state over the last 10 seconds.</p>',
          ),
        ),
      ]),
      IRQ: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>IRQ</code> state over the last 10 seconds.</p>',
          ),
        ),
      ]),
      SoftIRQ: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>SoftIRQ</code> state over the last 10 seconds.</p>',
          ),
        ),
      ]),
      Privileged: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Available on Windows environments only.</p> <p>Percentage of time that the CPU has spent in the <code>Privileged</code> state over the last 10 seconds.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('CPU utilization metrics for an instance.'),
)

export type CPUUtilization = v.InferOutput<typeof CPUUtilizationSchema>

export const LoadAverageValueSchema = v.number()

export type LoadAverageValue = v.InferOutput<typeof LoadAverageValueSchema>

export const LoadAverageSchema = v.array(LoadAverageValueSchema)

export type LoadAverage = v.InferOutput<typeof LoadAverageSchema>

export const SystemStatusSchema = v.pipe(
  v.partial(
    v.object({
      CPUUtilization: v.intersect([
        CPUUtilizationSchema,
        v.pipe(v.any(), v.description('CPU utilization metrics for the instance.')),
      ]),
      LoadAverage: v.intersect([
        LoadAverageSchema,
        v.pipe(
          v.any(),
          v.description(
            'Load average in the last 1-minute, 5-minute, and 15-minute periods. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-metrics.html#health-enhanced-metrics-os">Operating System Metrics</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('CPU utilization and load average metrics for an Amazon EC2 instance.'),
)

export type SystemStatus = v.InferOutput<typeof SystemStatusSchema>

export const NullableLongSchema = v.pipe(v.number(), v.integer())

export type NullableLong = v.InferOutput<typeof NullableLongSchema>

export const DeploymentTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DeploymentTimestamp = v.InferOutput<typeof DeploymentTimestampSchema>

export const DeploymentSchema = v.pipe(
  v.partial(
    v.object({
      VersionLabel: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The version label of the application version in the deployment.'),
        ),
      ]),
      DeploymentId: v.intersect([
        NullableLongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the deployment. This number increases by one each time that you deploy source code or change instance configuration settings.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the deployment:</p> <ul> <li> <p> <code>In Progress</code> : The deployment is in progress.</p> </li> <li> <p> <code>Deployed</code> : The deployment succeeded.</p> </li> <li> <p> <code>Failed</code> : The deployment failed.</p> </li> </ul>',
          ),
        ),
      ]),
      DeploymentTime: v.intersect([
        DeploymentTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For in-progress deployments, the time that the deployment started.</p> <p>For completed deployments, the time that the deployment ended.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about an application version deployment.'),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const SingleInstanceHealthSchema = v.pipe(
  v.partial(
    v.object({
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(v.any(), v.description('The ID of the Amazon EC2 instance.')),
      ]),
      HealthStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns the health status of the specified instance. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
          ),
        ),
      ]),
      Color: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the color indicator that gives you information about the health of the EC2 instance. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
          ),
        ),
      ]),
      Causes: v.intersect([
        CausesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the causes, which provide more information about the current health status.',
          ),
        ),
      ]),
      LaunchedAt: v.intersect([
        LaunchedAtSchema,
        v.pipe(v.any(), v.description('The time at which the EC2 instance was launched.')),
      ]),
      ApplicationMetrics: v.intersect([
        ApplicationMetricsSchema,
        v.pipe(v.any(), v.description('Request metrics from your application.')),
      ]),
      System: v.intersect([
        SystemStatusSchema,
        v.pipe(v.any(), v.description('Operating system metrics from the instance.')),
      ]),
      Deployment: v.intersect([
        DeploymentSchema,
        v.pipe(
          v.any(),
          v.description('Information about the most recent deployment to an instance.'),
        ),
      ]),
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The availability zone in which the instance runs.')),
      ]),
      InstanceType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The instance's type.")),
      ]),
    }),
  ),
  v.description(
    'Detailed health information about an Amazon EC2 instance in your Elastic Beanstalk environment.',
  ),
)

export type SingleInstanceHealth = v.InferOutput<typeof SingleInstanceHealthSchema>

export const InstanceHealthListSchema = v.array(SingleInstanceHealthSchema)

export type InstanceHealthList = v.InferOutput<typeof InstanceHealthListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeInstancesHealthResultSchema = v.pipe(
  v.partial(
    v.object({
      InstanceHealthList: v.intersect([
        InstanceHealthListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Detailed health information about each instance.</p> <p>The output differs slightly between Linux and Windows environments. There is a difference in the members that are supported under the <code>&lt;CPUUtilization&gt;</code> type.</p>',
          ),
        ),
      ]),
      RefreshedAt: v.intersect([
        RefreshedAtSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the health information was retrieved.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('Pagination token for the next page of results, if available.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Detailed health information about the Amazon EC2 instances in an AWS Elastic Beanstalk environment.',
  ),
  v.metadata({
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
  }),
)

export type DescribeInstancesHealthResult = v.InferOutput<
  typeof DescribeInstancesHealthResultSchema
>

export const InstancesHealthAttributeSchema = v.picklist([
  'HealthStatus',
  'Color',
  'Causes',
  'ApplicationMetrics',
  'RefreshedAt',
  'LaunchedAt',
  'System',
  'Deployment',
  'AvailabilityZone',
  'InstanceType',
  'All',
])

export type InstancesHealthAttribute = v.InferOutput<typeof InstancesHealthAttributeSchema>

export const PlatformNameSchema = v.string()

export type PlatformName = v.InferOutput<typeof PlatformNameSchema>

export const MaintainerSchema = v.string()

export type Maintainer = v.InferOutput<typeof MaintainerSchema>

export const PlatformProgrammingLanguageSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the programming language.')),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the programming language.')),
      ]),
    }),
  ),
  v.description('A programming language supported by the platform.'),
)

export type PlatformProgrammingLanguage = v.InferOutput<typeof PlatformProgrammingLanguageSchema>

export const PlatformProgrammingLanguagesSchema = v.array(PlatformProgrammingLanguageSchema)

export type PlatformProgrammingLanguages = v.InferOutput<typeof PlatformProgrammingLanguagesSchema>

export const PlatformFrameworkSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the framework.')),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the framework.')),
      ]),
    }),
  ),
  v.description('A framework supported by the platform.'),
)

export type PlatformFramework = v.InferOutput<typeof PlatformFrameworkSchema>

export const PlatformFrameworksSchema = v.array(PlatformFrameworkSchema)

export type PlatformFrameworks = v.InferOutput<typeof PlatformFrameworksSchema>

export const VirtualizationTypeSchema = v.string()

export type VirtualizationType = v.InferOutput<typeof VirtualizationTypeSchema>

export const ImageIdSchema = v.string()

export type ImageId = v.InferOutput<typeof ImageIdSchema>

export const CustomAmiSchema = v.pipe(
  v.partial(
    v.object({
      VirtualizationType: v.intersect([
        VirtualizationTypeSchema,
        v.pipe(v.any(), v.description('The type of virtualization used to create the custom AMI.')),
      ]),
      ImageId: v.intersect([
        ImageIdSchema,
        v.pipe(v.any(), v.description('THe ID of the image used to create the custom AMI.')),
      ]),
    }),
  ),
  v.description('A custom AMI available to platforms.'),
)

export type CustomAmi = v.InferOutput<typeof CustomAmiSchema>

export const CustomAmiListSchema = v.array(CustomAmiSchema)

export type CustomAmiList = v.InferOutput<typeof CustomAmiListSchema>

export const PlatformDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      PlatformArn: v.intersect([
        PlatformArnSchema,
        v.pipe(v.any(), v.description('The ARN of the platform version.')),
      ]),
      PlatformOwner: v.intersect([
        PlatformOwnerSchema,
        v.pipe(
          v.any(),
          v.description('The AWS account ID of the person who created the platform version.'),
        ),
      ]),
      PlatformName: v.intersect([
        PlatformNameSchema,
        v.pipe(v.any(), v.description('The name of the platform version.')),
      ]),
      PlatformVersion: v.intersect([
        PlatformVersionSchema,
        v.pipe(v.any(), v.description('The version of the platform version.')),
      ]),
      SolutionStackName: v.intersect([
        SolutionStackNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the solution stack used by the platform version.'),
        ),
      ]),
      PlatformStatus: v.intersect([
        PlatformStatusSchema,
        v.pipe(v.any(), v.description('The status of the platform version.')),
      ]),
      DateCreated: v.intersect([
        CreationDateSchema,
        v.pipe(v.any(), v.description('The date when the platform version was created.')),
      ]),
      DateUpdated: v.intersect([
        UpdateDateSchema,
        v.pipe(v.any(), v.description('The date when the platform version was last updated.')),
      ]),
      PlatformCategory: v.intersect([
        PlatformCategorySchema,
        v.pipe(v.any(), v.description('The category of the platform version.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the platform version.')),
      ]),
      Maintainer: v.intersect([
        MaintainerSchema,
        v.pipe(v.any(), v.description('Information about the maintainer of the platform version.')),
      ]),
      OperatingSystemName: v.intersect([
        OperatingSystemNameSchema,
        v.pipe(v.any(), v.description('The operating system used by the platform version.')),
      ]),
      OperatingSystemVersion: v.intersect([
        OperatingSystemVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the operating system used by the platform version.'),
        ),
      ]),
      ProgrammingLanguages: v.intersect([
        PlatformProgrammingLanguagesSchema,
        v.pipe(
          v.any(),
          v.description('The programming languages supported by the platform version.'),
        ),
      ]),
      Frameworks: v.intersect([
        PlatformFrameworksSchema,
        v.pipe(v.any(), v.description('The frameworks supported by the platform version.')),
      ]),
      CustomAmiList: v.intersect([
        CustomAmiListSchema,
        v.pipe(v.any(), v.description('The custom AMIs supported by the platform version.')),
      ]),
      SupportedTierList: v.intersect([
        SupportedTierListSchema,
        v.pipe(v.any(), v.description('The tiers supported by the platform version.')),
      ]),
      SupportedAddonList: v.intersect([
        SupportedAddonListSchema,
        v.pipe(v.any(), v.description('The additions supported by the platform version.')),
      ]),
      PlatformLifecycleState: v.intersect([
        PlatformLifecycleStateSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The state of the platform version in its lifecycle.</p> <p>Possible values: <code>Recommended</code> | <code>null</code> </p> <p>If a null value is returned, the platform version isn't the recommended one for its branch. Each platform branch has a single recommended platform version, typically the most recent one.</p>",
          ),
        ),
      ]),
      PlatformBranchName: v.intersect([
        BranchNameSchema,
        v.pipe(
          v.any(),
          v.description('The platform branch to which the platform version belongs.'),
        ),
      ]),
      PlatformBranchLifecycleState: v.intersect([
        PlatformBranchLifecycleStateSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The state of the platform version's branch in its lifecycle.</p> <p>Possible values: <code>Beta</code> | <code>Supported</code> | <code>Deprecated</code> | <code>Retired</code> </p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Detailed information about a platform version.'),
)

export type PlatformDescription = v.InferOutput<typeof PlatformDescriptionSchema>

export const DescribePlatformVersionResultSchema = v.partial(
  v.object({
    PlatformDescription: v.intersect([
      PlatformDescriptionSchema,
      v.pipe(v.any(), v.description('Detailed information about the platform version.')),
    ]),
  }),
)

export type DescribePlatformVersionResult = v.InferOutput<
  typeof DescribePlatformVersionResultSchema
>

export const AvailableSolutionStackNamesListSchema = v.array(SolutionStackNameSchema)

export type AvailableSolutionStackNamesList = v.InferOutput<
  typeof AvailableSolutionStackNamesListSchema
>

export const FileTypeExtensionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type FileTypeExtension = v.InferOutput<typeof FileTypeExtensionSchema>

export const SolutionStackFileTypeListSchema = v.array(FileTypeExtensionSchema)

export type SolutionStackFileTypeList = v.InferOutput<typeof SolutionStackFileTypeListSchema>

export const SolutionStackDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      SolutionStackName: v.intersect([
        SolutionStackNameSchema,
        v.pipe(v.any(), v.description('The name of the solution stack.')),
      ]),
      PermittedFileTypes: v.intersect([
        SolutionStackFileTypeListSchema,
        v.pipe(v.any(), v.description('The permitted file types allowed for a solution stack.')),
      ]),
    }),
  ),
  v.description('Describes the solution stack.'),
)

export type SolutionStackDescription = v.InferOutput<typeof SolutionStackDescriptionSchema>

export const AvailableSolutionStackDetailsListSchema = v.array(SolutionStackDescriptionSchema)

export type AvailableSolutionStackDetailsList = v.InferOutput<
  typeof AvailableSolutionStackDetailsListSchema
>

export const ListAvailableSolutionStacksResultMessageSchema = v.pipe(
  v.partial(
    v.object({
      SolutionStacks: v.intersect([
        AvailableSolutionStackNamesListSchema,
        v.pipe(v.any(), v.description('A list of available solution stacks.')),
      ]),
      SolutionStackDetails: v.intersect([
        AvailableSolutionStackDetailsListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of available solution stacks and their <a>SolutionStackDescription</a>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('A list of available AWS Elastic Beanstalk solution stacks.'),
  v.metadata({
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
  }),
)

export type ListAvailableSolutionStacksResultMessage = v.InferOutput<
  typeof ListAvailableSolutionStacksResultMessageSchema
>

export const BranchOrderSchema = v.pipe(v.number(), v.integer())

export type BranchOrder = v.InferOutput<typeof BranchOrderSchema>

export const PlatformBranchSummarySchema = v.pipe(
  v.partial(
    v.object({
      PlatformName: v.intersect([
        PlatformNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the platform to which this platform branch belongs.'),
        ),
      ]),
      BranchName: v.intersect([
        BranchNameSchema,
        v.pipe(v.any(), v.description('The name of the platform branch.')),
      ]),
      LifecycleState: v.intersect([
        PlatformBranchLifecycleStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The support life cycle state of the platform branch.</p> <p>Possible values: <code>beta</code> | <code>supported</code> | <code>deprecated</code> | <code>retired</code> </p>',
          ),
        ),
      ]),
      BranchOrder: v.intersect([
        BranchOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An ordinal number that designates the order in which platform branches have been added to a platform. This can be helpful, for example, if your code calls the <code>ListPlatformBranches</code> action and then displays a list of platform branches.</p> <p>A larger <code>BranchOrder</code> value designates a newer platform branch within the platform.</p>',
          ),
        ),
      ]),
      SupportedTierList: v.intersect([
        SupportedTierListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The environment tiers that platform versions in this branch support.</p> <p>Possible values: <code>WebServer/Standard</code> | <code>Worker/SQS/HTTP</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Summary information about a platform branch.'),
)

export type PlatformBranchSummary = v.InferOutput<typeof PlatformBranchSummarySchema>

export const PlatformBranchSummaryListSchema = v.array(PlatformBranchSummarySchema)

export type PlatformBranchSummaryList = v.InferOutput<typeof PlatformBranchSummaryListSchema>

export const ListPlatformBranchesResultSchema = v.partial(
  v.object({
    PlatformBranchSummaryList: v.intersect([
      PlatformBranchSummaryListSchema,
      v.pipe(v.any(), v.description('Summary information about the platform branches.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "In a paginated request, if this value isn't <code>null</code>, it's the token that you can pass in a subsequent request to get the next response page.",
        ),
      ),
    ]),
  }),
)

export type ListPlatformBranchesResult = v.InferOutput<typeof ListPlatformBranchesResultSchema>

export const SearchFilterAttributeSchema = v.string()

export type SearchFilterAttribute = v.InferOutput<typeof SearchFilterAttributeSchema>

export const SearchFilterOperatorSchema = v.string()

export type SearchFilterOperator = v.InferOutput<typeof SearchFilterOperatorSchema>

export const SearchFilterValueSchema = v.string()

export type SearchFilterValue = v.InferOutput<typeof SearchFilterValueSchema>

export const SearchFilterValuesSchema = v.array(SearchFilterValueSchema)

export type SearchFilterValues = v.InferOutput<typeof SearchFilterValuesSchema>

export const SearchFilterSchema = v.pipe(
  v.partial(
    v.object({
      Attribute: v.intersect([
        SearchFilterAttributeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The result attribute to which the filter values are applied. Valid values vary by API action.',
          ),
        ),
      ]),
      Operator: v.intersect([
        SearchFilterOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operator to apply to the <code>Attribute</code> with each of the <code>Values</code>. Valid values vary by <code>Attribute</code>.',
          ),
        ),
      ]),
      Values: v.intersect([
        SearchFilterValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of values applied to the <code>Attribute</code> and <code>Operator</code> attributes. Number of values and valid values vary by <code>Attribute</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Describes criteria to restrict a list of results.</p> <p>For operators that apply a single value to the attribute, the filter is evaluated as follows: <code>Attribute Operator Values[1]</code> </p> <p>Some operators, e.g. <code>in</code>, can apply multiple values. In this case, the filter is evaluated as a logical union (OR) of applications of the operator to the attribute with each one of the values: <code>(Attribute Operator Values[1]) OR (Attribute Operator Values[2]) OR ...</code> </p> <p>The valid values for attributes of <code>SearchFilter</code> depend on the API action. For valid values, see the reference page for the API action you're calling that takes a <code>SearchFilter</code> parameter.</p>",
  ),
)

export type SearchFilter = v.InferOutput<typeof SearchFilterSchema>

export const PlatformSummaryListSchema = v.array(PlatformSummarySchema)

export type PlatformSummaryList = v.InferOutput<typeof PlatformSummaryListSchema>

export const ListPlatformVersionsResultSchema = v.partial(
  v.object({
    PlatformSummaryList: v.intersect([
      PlatformSummaryListSchema,
      v.pipe(v.any(), v.description('Summary information about the platform versions.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "In a paginated request, if this value isn't <code>null</code>, it's the token that you can pass in a subsequent request to get the next response page.",
        ),
      ),
    ]),
  }),
)

export type ListPlatformVersionsResult = v.InferOutput<typeof ListPlatformVersionsResultSchema>

export const PlatformFilterTypeSchema = v.string()

export type PlatformFilterType = v.InferOutput<typeof PlatformFilterTypeSchema>

export const PlatformFilterOperatorSchema = v.string()

export type PlatformFilterOperator = v.InferOutput<typeof PlatformFilterOperatorSchema>

export const PlatformFilterValueSchema = v.string()

export type PlatformFilterValue = v.InferOutput<typeof PlatformFilterValueSchema>

export const PlatformFilterValueListSchema = v.array(PlatformFilterValueSchema)

export type PlatformFilterValueList = v.InferOutput<typeof PlatformFilterValueListSchema>

export const PlatformFilterSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        PlatformFilterTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The platform version attribute to which the filter values are applied.</p> <p>Valid values: <code>PlatformName</code> | <code>PlatformVersion</code> | <code>PlatformStatus</code> | <code>PlatformBranchName</code> | <code>PlatformLifecycleState</code> | <code>PlatformOwner</code> | <code>SupportedTier</code> | <code>SupportedAddon</code> | <code>ProgrammingLanguageName</code> | <code>OperatingSystemName</code> </p>',
          ),
        ),
      ]),
      Operator: v.intersect([
        PlatformFilterOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The operator to apply to the <code>Type</code> with each of the <code>Values</code>.</p> <p>Valid values: <code>=</code> | <code>!=</code> | <code>&lt;</code> | <code>&lt;=</code> | <code>&gt;</code> | <code>&gt;=</code> | <code>contains</code> | <code>begins_with</code> | <code>ends_with</code> </p>',
          ),
        ),
      ]),
      Values: v.intersect([
        PlatformFilterValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of values applied to the filtering platform version attribute. Only one value is supported for all current operators.</p> <p>The following list shows valid filter values for some filter attributes.</p> <ul> <li> <p> <code>PlatformStatus</code>: <code>Creating</code> | <code>Failed</code> | <code>Ready</code> | <code>Deleting</code> | <code>Deleted</code> </p> </li> <li> <p> <code>PlatformLifecycleState</code>: <code>recommended</code> </p> </li> <li> <p> <code>SupportedTier</code>: <code>WebServer/Standard</code> | <code>Worker/SQS/HTTP</code> </p> </li> <li> <p> <code>SupportedAddon</code>: <code>Log/S3</code> | <code>Monitoring/Healthd</code> | <code>WorkerDaemon/SQSD</code> </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes criteria to restrict the results when listing platform versions.</p> <p>The filter is evaluated as follows: <code>Type Operator Values[1]</code> </p>',
  ),
)

export type PlatformFilter = v.InferOutput<typeof PlatformFilterSchema>

export const ResourceArnSchema = v.string()

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const ResourceTagsDescriptionMessageSchema = v.partial(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource for which a tag list was requested.',
        ),
      ),
    ]),
    ResourceTags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A list of tag key-value pairs.')),
    ]),
  }),
)

export type ResourceTagsDescriptionMessage = v.InferOutput<
  typeof ResourceTagsDescriptionMessageSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceTypeNotSupportedExceptionSchema = v.any()

export type ResourceTypeNotSupportedException = v.InferOutput<
  typeof ResourceTypeNotSupportedExceptionSchema
>

export const EnvironmentInfoTypeSchema = v.picklist(['tail', 'bundle'])

export type EnvironmentInfoType = v.InferOutput<typeof EnvironmentInfoTypeSchema>

export const Ec2InstanceIdSchema = v.string()

export type Ec2InstanceId = v.InferOutput<typeof Ec2InstanceIdSchema>

export const SampleTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type SampleTimestamp = v.InferOutput<typeof SampleTimestampSchema>

export const MessageSchema = v.string()

export type Message = v.InferOutput<typeof MessageSchema>

export const EnvironmentInfoDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      InfoType: v.intersect([
        EnvironmentInfoTypeSchema,
        v.pipe(v.any(), v.description('The type of information retrieved.')),
      ]),
      Ec2InstanceId: v.intersect([
        Ec2InstanceIdSchema,
        v.pipe(v.any(), v.description('The Amazon EC2 Instance ID for this information.')),
      ]),
      SampleTimestamp: v.intersect([
        SampleTimestampSchema,
        v.pipe(v.any(), v.description('The time stamp when this information was retrieved.')),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The retrieved information. Currently contains a presigned Amazon S3 URL. The files are deleted after 15 minutes.</p> <p>Anyone in possession of this URL can access the files before they are deleted. Make the URL available only to trusted parties.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The information retrieved from the Amazon EC2 instances.'),
)

export type EnvironmentInfoDescription = v.InferOutput<typeof EnvironmentInfoDescriptionSchema>

export const EnvironmentInfoDescriptionListSchema = v.array(EnvironmentInfoDescriptionSchema)

export type EnvironmentInfoDescriptionList = v.InferOutput<
  typeof EnvironmentInfoDescriptionListSchema
>

export const RetrieveEnvironmentInfoResultMessageSchema = v.pipe(
  v.partial(
    v.object({
      EnvironmentInfo: v.intersect([
        EnvironmentInfoDescriptionListSchema,
        v.pipe(
          v.any(),
          v.description(' The <a>EnvironmentInfoDescription</a> of the environment. '),
        ),
      ]),
    }),
  ),
  v.description('Result message containing a description of the requested environment info.'),
  v.metadata({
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
  }),
)

export type RetrieveEnvironmentInfoResultMessage = v.InferOutput<
  typeof RetrieveEnvironmentInfoResultMessageSchema
>

export const ApplicationResourceLifecycleDescriptionMessageSchema = v.partial(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of the application.')),
    ]),
    ResourceLifecycleConfig: v.intersect([
      ApplicationResourceLifecycleConfigSchema,
      v.pipe(v.any(), v.description('The lifecycle configuration.')),
    ]),
  }),
)

export type ApplicationResourceLifecycleDescriptionMessage = v.InferOutput<
  typeof ApplicationResourceLifecycleDescriptionMessageSchema
>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const ValidationMessageStringSchema = v.string()

export type ValidationMessageString = v.InferOutput<typeof ValidationMessageStringSchema>

export const ValidationSeveritySchema = v.picklist(['error', 'warning'])

export type ValidationSeverity = v.InferOutput<typeof ValidationSeveritySchema>

export const ValidationMessageSchema = v.pipe(
  v.partial(
    v.object({
      Message: v.intersect([
        ValidationMessageStringSchema,
        v.pipe(v.any(), v.description('A message describing the error or warning.')),
      ]),
      Severity: v.intersect([
        ValidationSeveritySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An indication of the severity of this message:</p> <ul> <li> <p> <code>error</code>: This message indicates that this is not a valid setting for an option.</p> </li> <li> <p> <code>warning</code>: This message is providing information you should take into account.</p> </li> </ul>',
          ),
        ),
      ]),
      Namespace: v.intersect([
        OptionNamespaceSchema,
        v.pipe(v.any(), v.description('The namespace to which the option belongs.')),
      ]),
      OptionName: v.intersect([
        ConfigurationOptionNameSchema,
        v.pipe(v.any(), v.description('The name of the option.')),
      ]),
    }),
  ),
  v.description('An error or warning for a desired configuration option value.'),
)

export type ValidationMessage = v.InferOutput<typeof ValidationMessageSchema>

export const ValidationMessagesListSchema = v.array(ValidationMessageSchema)

export type ValidationMessagesList = v.InferOutput<typeof ValidationMessagesListSchema>

export const ConfigurationSettingsValidationMessagesSchema = v.pipe(
  v.partial(
    v.object({
      Messages: v.intersect([
        ValidationMessagesListSchema,
        v.pipe(v.any(), v.description(' A list of <a>ValidationMessage</a>. ')),
      ]),
    }),
  ),
  v.description('Provides a list of validation messages.'),
  v.metadata({ examples: [{ Messages: [] }] }),
)

export type ConfigurationSettingsValidationMessages = v.InferOutput<
  typeof ConfigurationSettingsValidationMessagesSchema
>

export const AbortEnvironmentUpdateMessageSchema = v.pipe(
  v.partial(
    v.object({
      EnvironmentId: v.intersect([
        EnvironmentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'This specifies the ID of the environment with the in-progress update that you want to cancel.',
          ),
        ),
      ]),
      EnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'This specifies the name of the environment with the in-progress update that you want to cancel.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type AbortEnvironmentUpdateMessage = v.InferOutput<
  typeof AbortEnvironmentUpdateMessageSchema
>

export const ApplicationNamesListSchema = v.array(ApplicationNameSchema)

export type ApplicationNamesList = v.InferOutput<typeof ApplicationNamesListSchema>

export const ApplicationVersionProccessSchema = v.boolean()

export type ApplicationVersionProccess = v.InferOutput<typeof ApplicationVersionProccessSchema>

export const ApplyEnvironmentManagedActionRequestSchema = v.pipe(
  v.object({
    EnvironmentName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the target environment.')),
      ]),
    ),
    EnvironmentId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The environment ID of the target environment.')),
      ]),
    ),
    ActionId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The action ID of the scheduled managed action to execute.')),
    ]),
  }),
  v.description('Request to execute a scheduled managed action immediately.'),
)

export type ApplyEnvironmentManagedActionRequest = v.InferOutput<
  typeof ApplyEnvironmentManagedActionRequestSchema
>

export const AssociateEnvironmentOperationsRoleMessageSchema = v.pipe(
  v.object({
    EnvironmentName: v.intersect([
      EnvironmentNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the environment to which to set the operations role.'),
      ),
    ]),
    OperationsRole: v.intersect([
      OperationsRoleSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon Resource Name (ARN) of an existing IAM role to be used as the environment's operations role.",
        ),
      ),
    ]),
  }),
  v.description('Request to add or change the operations role used by an environment.'),
)

export type AssociateEnvironmentOperationsRoleMessage = v.InferOutput<
  typeof AssociateEnvironmentOperationsRoleMessageSchema
>

export const AutoCreateApplicationSchema = v.boolean()

export type AutoCreateApplication = v.InferOutput<typeof AutoCreateApplicationSchema>

export const BuildConfigurationSchema = v.pipe(
  v.object({
    ArtifactName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the artifact of the CodeBuild build. If provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>-<i>artifact-name</i>.zip. If not provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>.zip. ',
          ),
        ),
      ]),
    ),
    CodeBuildServiceRole: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that enables AWS CodeBuild to interact with dependent AWS services on behalf of the AWS account.',
        ),
      ),
    ]),
    ComputeType: v.optional(
      v.intersect([
        ComputeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information about the compute resources the build project will use.</p> <ul> <li> <p> <code>BUILD_GENERAL1_SMALL: Use up to 3 GB memory and 2 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_MEDIUM: Use up to 7 GB memory and 4 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_LARGE: Use up to 15 GB memory and 8 vCPUs for builds</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Image: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The ID of the Docker image to use for this build project.')),
    ]),
    TimeoutInMinutes: v.optional(
      v.intersect([
        BoxedIntSchema,
        v.pipe(
          v.any(),
          v.description(
            'How long in minutes, from 5 to 480 (8 hours), for AWS CodeBuild to wait until timing out any related build that does not get marked as completed. The default is 60 minutes.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Settings for an AWS CodeBuild build.'),
)

export type BuildConfiguration = v.InferOutput<typeof BuildConfigurationSchema>

export const DNSCnamePrefixSchema = v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(63))

export type DNSCnamePrefix = v.InferOutput<typeof DNSCnamePrefixSchema>

export const CheckDNSAvailabilityMessageSchema = v.pipe(
  v.object({
    CNAMEPrefix: v.intersect([
      DNSCnamePrefixSchema,
      v.pipe(v.any(), v.description('The prefix used when this CNAME is reserved.')),
    ]),
  }),
  v.description('Results message indicating whether a CNAME is available.'),
)

export type CheckDNSAvailabilityMessage = v.InferOutput<typeof CheckDNSAvailabilityMessageSchema>

export const GroupNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))

export type GroupName = v.InferOutput<typeof GroupNameSchema>

export const VersionLabelsSchema = v.array(VersionLabelSchema)

export type VersionLabels = v.InferOutput<typeof VersionLabelsSchema>

export const ComposeEnvironmentsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the application to which the specified source bundles belong.',
          ),
        ),
      ]),
      GroupName: v.intersect([
        GroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the group to which the target environments belong. Specify a group name only if the environment name defined in each target environment\'s manifest ends with a + (plus) character. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
          ),
        ),
      ]),
      VersionLabels: v.intersect([
        VersionLabelsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of version labels, specifying one or more application source bundles that belong to the target application. Each source bundle must include an environment manifest that specifies the name of the environment and the name of the solution stack to use, and optionally can specify environment links to create.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Request to create or update a group of environments.'),
)

export type ComposeEnvironmentsMessage = v.InferOutput<typeof ComposeEnvironmentsMessageSchema>

export const TagsSchema = v.array(TagSchema)

export type Tags = v.InferOutput<typeof TagsSchema>

export const CreateApplicationMessageSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the application. Must be unique within your account.'),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('Your description of the application.')),
      ]),
    ),
    ResourceLifecycleConfig: v.optional(
      v.intersect([
        ApplicationResourceLifecycleConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies an application resource lifecycle configuration to prevent your application from accumulating too many versions.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies the tags applied to the application.</p> <p>Elastic Beanstalk applies these tags only to the application. Environments that you create in the application don't inherit the tags.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.description('Request to create an application.'),
)

export type CreateApplicationMessage = v.InferOutput<typeof CreateApplicationMessageSchema>

export const CreateApplicationVersionMessageSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The name of the application. If no application is found with this name, and <code>AutoCreateApplication</code> is <code>false</code>, returns an <code>InvalidParameterValue</code> error. ',
        ),
      ),
    ]),
    VersionLabel: v.intersect([
      VersionLabelSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A label identifying this version.</p> <p>Constraint: Must be unique per application. If an application version already exists with this label for the specified application, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. </p>',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of this application version.')),
      ]),
    ),
    SourceBuildInformation: v.optional(
      v.intersect([
        SourceBuildInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify a commit in an AWS CodeCommit Git repository to use as the source code for the application version.',
          ),
        ),
      ]),
    ),
    SourceBundle: v.optional(
      v.intersect([
        S3LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon S3 bucket and key that identify the location of the source bundle for this version.</p> <note> <p>The Amazon S3 bucket must be in the same region as the environment.</p> </note> <p>Specify a source bundle in S3 or a commit in an AWS CodeCommit repository (with <code>SourceBuildInformation</code>), but not both. If neither <code>SourceBundle</code> nor <code>SourceBuildInformation</code> are provided, Elastic Beanstalk uses a sample application.</p>',
          ),
        ),
      ]),
    ),
    BuildConfiguration: v.optional(
      v.intersect([
        BuildConfigurationSchema,
        v.pipe(v.any(), v.description('Settings for an AWS CodeBuild build.')),
      ]),
    ),
    AutoCreateApplication: v.optional(
      v.intersect([
        AutoCreateApplicationSchema,
        v.pipe(
          v.any(),
          v.description(
            "Set to <code>true</code> to create an application with the specified name if it doesn't already exist.",
          ),
        ),
      ]),
    ),
    Process: v.optional(
      v.intersect([
        ApplicationVersionProccessSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Pre-processes and validates the environment manifest (<code>env.yaml</code>) and configuration files (<code>*.config</code> files in the <code>.ebextensions</code> folder) in the source bundle. Validating configuration files can identify issues prior to deploying the application version to an environment.</p> <p>You must turn processing on for application versions that you create using AWS CodeBuild or AWS CodeCommit. For application versions built from a source bundle in Amazon S3, processing is optional.</p> <note> <p>The <code>Process</code> option validates Elastic Beanstalk configuration files. It doesn't validate your application's configuration files, like proxy server or Docker configuration.</p> </note>",
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies the tags applied to the application version.</p> <p>Elastic Beanstalk applies these tags only to the application version. Environments that use the application version don't inherit the tags.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateApplicationVersionMessage = v.InferOutput<
  typeof CreateApplicationVersionMessageSchema
>

export const SourceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the application associated with the configuration.'),
        ),
      ]),
      TemplateName: v.intersect([
        ConfigurationTemplateNameSchema,
        v.pipe(v.any(), v.description('The name of the configuration template.')),
      ]),
    }),
  ),
  v.description('A specification for an environment configuration.'),
)

export type SourceConfiguration = v.InferOutput<typeof SourceConfigurationSchema>

export const CreateConfigurationTemplateMessageSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Elastic Beanstalk application to associate with this configuration template.',
        ),
      ),
    ]),
    TemplateName: v.intersect([
      ConfigurationTemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the configuration template.</p> <p>Constraint: This name must be unique per application.</p>',
        ),
      ),
    ]),
    SolutionStackName: v.optional(
      v.intersect([
        SolutionStackNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of an Elastic Beanstalk solution stack (platform version) that this configuration uses. For example, <code>64bit Amazon Linux 2013.09 running Tomcat 7 Java 7</code>. A solution stack specifies the operating system, runtime, and application server for a configuration template. It also determines the set of configuration options as well as the possible and default values. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/concepts.platforms.html">Supported Platforms</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.</p> <p>You must specify <code>SolutionStackName</code> if you don\'t specify <code>PlatformArn</code>, <code>EnvironmentId</code>, or <code>SourceConfiguration</code>.</p> <p>Use the <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/api/API_ListAvailableSolutionStacks.html"> <code>ListAvailableSolutionStacks</code> </a> API to obtain a list of available solution stacks.</p>',
          ),
        ),
      ]),
    ),
    PlatformArn: v.optional(
      v.intersect([
        PlatformArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the custom platform. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/custom-platforms.html"> Custom Platforms</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.</p> <note> <p>If you specify <code>PlatformArn</code>, then don\'t specify <code>SolutionStackName</code>.</p> </note>',
          ),
        ),
      ]),
    ),
    SourceConfiguration: v.optional(
      v.intersect([
        SourceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An Elastic Beanstalk configuration template to base this one on. If specified, Elastic Beanstalk uses the configuration values from the specified configuration template to create a new configuration.</p> <p>Values specified in <code>OptionSettings</code> override any values obtained from the <code>SourceConfiguration</code>.</p> <p>You must specify <code>SourceConfiguration</code> if you don't specify <code>PlatformArn</code>, <code>EnvironmentId</code>, or <code>SolutionStackName</code>.</p> <p>Constraint: If both solution stack name and source configuration are specified, the solution stack of the source configuration template must match the specified solution stack name.</p>",
          ),
        ),
      ]),
    ),
    EnvironmentId: v.optional(
      v.intersect([
        EnvironmentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ID of an environment whose settings you want to use to create the configuration template. You must specify <code>EnvironmentId</code> if you don't specify <code>PlatformArn</code>, <code>SolutionStackName</code>, or <code>SourceConfiguration</code>.",
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('An optional description for this configuration.')),
      ]),
    ),
    OptionSettings: v.optional(
      v.intersect([
        ConfigurationOptionSettingsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Option values for the Elastic Beanstalk configuration, such as the instance type. If specified, these values override the values obtained from the solution stack or the source configuration template. For a complete list of Elastic Beanstalk configuration options, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/command-options.html">Option Values</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Specifies the tags applied to the configuration template.')),
      ]),
    ),
  }),
  v.description('Request to create a configuration template.'),
)

export type CreateConfigurationTemplateMessage = v.InferOutput<
  typeof CreateConfigurationTemplateMessageSchema
>

export const OptionsSpecifierListSchema = v.array(OptionSpecificationSchema)

export type OptionsSpecifierList = v.InferOutput<typeof OptionsSpecifierListSchema>

export const CreateEnvironmentMessageSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the application that is associated with this environment.'),
      ),
    ]),
    EnvironmentName: v.optional(
      v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A unique name for the environment.</p> <p>Constraint: Must be from 4 to 40 characters in length. The name can contain only letters, numbers, and hyphens. It can't start or end with a hyphen. This name must be unique within a region in your account. If the specified name already exists in the region, Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. </p> <p>If you don't specify the <code>CNAMEPrefix</code> parameter, the environment name becomes part of the CNAME, and therefore part of the visible URL for your application.</p>",
          ),
        ),
      ]),
    ),
    GroupName: v.optional(
      v.intersect([
        GroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the group to which the target environment belongs. Specify a group name only if the environment\'s name is specified in an environment manifest and not with the environment name parameter. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('Your description for this environment.')),
      ]),
    ),
    CNAMEPrefix: v.optional(
      v.intersect([
        DNSCnamePrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, the environment attempts to use this value as the prefix for the CNAME in your Elastic Beanstalk environment URL. If not specified, the CNAME is generated automatically by appending a random alphanumeric string to the environment name.',
          ),
        ),
      ]),
    ),
    Tier: v.optional(
      v.intersect([
        EnvironmentTierSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the tier to use in creating this environment. The environment tier that you choose determines whether Elastic Beanstalk provisions resources to support a web application that handles HTTP(S) requests or a web application that handles background-processing tasks.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the tags applied to resources in the environment.'),
        ),
      ]),
    ),
    VersionLabel: v.optional(
      v.intersect([
        VersionLabelSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the application version to deploy.</p> <p>Default: If not specified, Elastic Beanstalk attempts to deploy the sample application.</p>',
          ),
        ),
      ]),
    ),
    TemplateName: v.optional(
      v.intersect([
        ConfigurationTemplateNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the Elastic Beanstalk configuration template to use with the environment.</p> <note> <p>If you specify <code>TemplateName</code>, then don't specify <code>SolutionStackName</code>.</p> </note>",
          ),
        ),
      ]),
    ),
    SolutionStackName: v.optional(
      v.intersect([
        SolutionStackNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of an Elastic Beanstalk solution stack (platform version) to use with the environment. If specified, Elastic Beanstalk sets the configuration values to the default values associated with the specified solution stack. For a list of current solution stacks, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/platforms/platforms-supported.html">Elastic Beanstalk Supported Platforms</a> in the <i>AWS Elastic Beanstalk Platforms</i> guide.</p> <note> <p>If you specify <code>SolutionStackName</code>, don\'t specify <code>PlatformArn</code> or <code>TemplateName</code>.</p> </note>',
          ),
        ),
      ]),
    ),
    PlatformArn: v.optional(
      v.intersect([
        PlatformArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the custom platform to use with the environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/custom-platforms.html">Custom Platforms</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.</p> <note> <p>If you specify <code>PlatformArn</code>, don\'t specify <code>SolutionStackName</code>.</p> </note>',
          ),
        ),
      ]),
    ),
    OptionSettings: v.optional(
      v.intersect([
        ConfigurationOptionSettingsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, AWS Elastic Beanstalk sets the specified configuration options to the requested value in the configuration set for the new environment. These override the values obtained from the solution stack or the configuration template.',
          ),
        ),
      ]),
    ),
    OptionsToRemove: v.optional(
      v.intersect([
        OptionsSpecifierListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of custom user-defined configuration options to remove from the configuration set for this new environment.',
          ),
        ),
      ]),
    ),
    OperationsRole: v.optional(
      v.intersect([
        OperationsRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an existing IAM role to be used as the environment\'s operations role. If specified, Elastic Beanstalk uses the operations role for permissions to downstream services during this call and during subsequent calls acting on this environment. To specify an operations role, you must have the <code>iam:PassRole</code> permission for the role. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateEnvironmentMessage = v.InferOutput<typeof CreateEnvironmentMessageSchema>

export const CreatePlatformVersionRequestSchema = v.pipe(
  v.object({
    PlatformName: v.intersect([
      PlatformNameSchema,
      v.pipe(v.any(), v.description('The name of your custom platform.')),
    ]),
    PlatformVersion: v.intersect([
      PlatformVersionSchema,
      v.pipe(v.any(), v.description('The number, such as 1.0.2, for the new platform version.')),
    ]),
    PlatformDefinitionBundle: v.intersect([
      S3LocationSchema,
      v.pipe(
        v.any(),
        v.description('The location of the platform definition archive in Amazon S3.'),
      ),
    ]),
    EnvironmentName: v.optional(
      v.intersect([
        EnvironmentNameSchema,
        v.pipe(v.any(), v.description('The name of the builder environment.')),
      ]),
    ),
    OptionSettings: v.optional(
      v.intersect([
        ConfigurationOptionSettingsListSchema,
        v.pipe(
          v.any(),
          v.description('The configuration option settings to apply to the builder environment.'),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies the tags applied to the new platform version.</p> <p>Elastic Beanstalk applies these tags only to the platform version. Environments that you create using the platform version don't inherit the tags.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.description('Request to create a new platform version.'),
)

export type CreatePlatformVersionRequest = v.InferOutput<typeof CreatePlatformVersionRequestSchema>

export const TerminateEnvForceSchema = v.boolean()

export type TerminateEnvForce = v.InferOutput<typeof TerminateEnvForceSchema>

export const DeleteApplicationMessageSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of the application to delete.')),
    ]),
    TerminateEnvByForce: v.optional(
      v.intersect([
        TerminateEnvForceSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to true, running environments will be terminated before deleting the application.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Request to delete an application.'),
)

export type DeleteApplicationMessage = v.InferOutput<typeof DeleteApplicationMessageSchema>

export const DeleteSourceBundleSchema = v.boolean()

export type DeleteSourceBundle = v.InferOutput<typeof DeleteSourceBundleSchema>

export const DeleteApplicationVersionMessageSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of the application to which the version belongs.')),
    ]),
    VersionLabel: v.intersect([
      VersionLabelSchema,
      v.pipe(v.any(), v.description('The label of the version to delete.')),
    ]),
    DeleteSourceBundle: v.optional(
      v.intersect([
        DeleteSourceBundleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to <code>true</code> to delete the source bundle from your storage bucket. Otherwise, the application version is deleted only from Elastic Beanstalk and the source bundle remains in Amazon S3.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Request to delete an application version.'),
)

export type DeleteApplicationVersionMessage = v.InferOutput<
  typeof DeleteApplicationVersionMessageSchema
>

export const DeleteConfigurationTemplateMessageSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the application to delete the configuration template from.'),
      ),
    ]),
    TemplateName: v.intersect([
      ConfigurationTemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration template to delete.')),
    ]),
  }),
  v.description('Request to delete a configuration template.'),
)

export type DeleteConfigurationTemplateMessage = v.InferOutput<
  typeof DeleteConfigurationTemplateMessageSchema
>

export const DeleteEnvironmentConfigurationMessageSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the application the environment is associated with.'),
      ),
    ]),
    EnvironmentName: v.intersect([
      EnvironmentNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the environment to delete the draft configuration from.'),
      ),
    ]),
  }),
  v.description('Request to delete a draft environment configuration.'),
)

export type DeleteEnvironmentConfigurationMessage = v.InferOutput<
  typeof DeleteEnvironmentConfigurationMessageSchema
>

export const DeletePlatformVersionRequestSchema = v.partial(
  v.object({
    PlatformArn: v.intersect([
      PlatformArnSchema,
      v.pipe(v.any(), v.description('The ARN of the version of the custom platform.')),
    ]),
  }),
)

export type DeletePlatformVersionRequest = v.InferOutput<typeof DeletePlatformVersionRequestSchema>

export const MaxRecordsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))

export type MaxRecords = v.InferOutput<typeof MaxRecordsSchema>

export const DescribeApplicationVersionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify an application name to show only application versions for that application.',
          ),
        ),
      ]),
      VersionLabels: v.intersect([
        VersionLabelsListSchema,
        v.pipe(
          v.any(),
          v.description('Specify a version label to show a specific application version.'),
        ),
      ]),
      MaxRecords: v.intersect([
        MaxRecordsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For a paginated request. Specify a maximum number of application versions to include in each response.</p> <p>If no <code>MaxRecords</code> is specified, all available application versions are retrieved in a single response.</p>',
          ),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Request to describe application versions.'),
)

export type DescribeApplicationVersionsMessage = v.InferOutput<
  typeof DescribeApplicationVersionsMessageSchema
>

export const DescribeApplicationsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationNames: v.intersect([
        ApplicationNamesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to only include those with the specified names.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Request to describe one or more applications.'),
)

export type DescribeApplicationsMessage = v.InferOutput<typeof DescribeApplicationsMessageSchema>

export const DescribeConfigurationOptionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the application associated with the configuration template or environment. Only needed if you want to describe the configuration options associated with either the configuration template or environment.',
          ),
        ),
      ]),
      TemplateName: v.intersect([
        ConfigurationTemplateNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the configuration template whose configuration options you want to describe.',
          ),
        ),
      ]),
      EnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the environment whose configuration options you want to describe.',
          ),
        ),
      ]),
      SolutionStackName: v.intersect([
        SolutionStackNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the solution stack whose configuration options you want to describe.',
          ),
        ),
      ]),
      PlatformArn: v.intersect([
        PlatformArnSchema,
        v.pipe(v.any(), v.description('The ARN of the custom platform.')),
      ]),
      Options: v.intersect([
        OptionsSpecifierListSchema,
        v.pipe(
          v.any(),
          v.description('If specified, restricts the descriptions to only the specified options.'),
        ),
      ]),
    }),
  ),
  v.description('Result message containing a list of application version descriptions.'),
)

export type DescribeConfigurationOptionsMessage = v.InferOutput<
  typeof DescribeConfigurationOptionsMessageSchema
>

export const DescribeConfigurationSettingsMessageSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description('The application for the environment or configuration template.'),
      ),
    ]),
    TemplateName: v.optional(
      v.intersect([
        ConfigurationTemplateNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the configuration template to describe.</p> <p> Conditional: You must specify either this parameter or an EnvironmentName, but not both. If you specify both, AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. If you do not specify either, AWS Elastic Beanstalk returns a <code>MissingRequiredParameter</code> error. </p>',
          ),
        ),
      ]),
    ),
    EnvironmentName: v.optional(
      v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the environment to describe.</p> <p> Condition: You must specify either this or a TemplateName, but not both. If you specify both, AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Result message containing all of the configuration settings for a specified solution stack or configuration template.',
  ),
)

export type DescribeConfigurationSettingsMessage = v.InferOutput<
  typeof DescribeConfigurationSettingsMessageSchema
>

export const EnvironmentHealthAttributesSchema = v.array(EnvironmentHealthAttributeSchema)

export type EnvironmentHealthAttributes = v.InferOutput<typeof EnvironmentHealthAttributesSchema>

export const DescribeEnvironmentHealthRequestSchema = v.pipe(
  v.partial(
    v.object({
      EnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the environment by name.</p> <p>You must specify either this or an EnvironmentName, or both.</p>',
          ),
        ),
      ]),
      EnvironmentId: v.intersect([
        EnvironmentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the environment by ID.</p> <p>You must specify either this or an EnvironmentName, or both.</p>',
          ),
        ),
      ]),
      AttributeNames: v.intersect([
        EnvironmentHealthAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify the response elements to return. To retrieve all attributes, set to <code>All</code>. If no attribute names are specified, returns the name of the environment.',
          ),
        ),
      ]),
    }),
  ),
  v.description('See the example below to learn how to create a request body.'),
)

export type DescribeEnvironmentHealthRequest = v.InferOutput<
  typeof DescribeEnvironmentHealthRequestSchema
>

export const ManagedActionHistoryMaxItemsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ManagedActionHistoryMaxItems = v.InferOutput<typeof ManagedActionHistoryMaxItemsSchema>

export const DescribeEnvironmentManagedActionHistoryRequestSchema = v.pipe(
  v.partial(
    v.object({
      EnvironmentId: v.intersect([
        EnvironmentIdSchema,
        v.pipe(v.any(), v.description('The environment ID of the target environment.')),
      ]),
      EnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(v.any(), v.description('The name of the target environment.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The pagination token returned by a previous request.')),
      ]),
      MaxItems: v.intersect([
        ManagedActionHistoryMaxItemsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of items to return for a single request.'),
        ),
      ]),
    }),
  ),
  v.description('Request to list completed and failed managed actions.'),
)

export type DescribeEnvironmentManagedActionHistoryRequest = v.InferOutput<
  typeof DescribeEnvironmentManagedActionHistoryRequestSchema
>

export const DescribeEnvironmentManagedActionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      EnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the target environment.')),
      ]),
      EnvironmentId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The environment ID of the target environment.')),
      ]),
      Status: v.intersect([
        ActionStatusSchema,
        v.pipe(
          v.any(),
          v.description('To show only actions with a particular status, specify a status.'),
        ),
      ]),
    }),
  ),
  v.description("Request to list an environment's upcoming and in-progress managed actions."),
)

export type DescribeEnvironmentManagedActionsRequest = v.InferOutput<
  typeof DescribeEnvironmentManagedActionsRequestSchema
>

export const DescribeEnvironmentResourcesMessageSchema = v.pipe(
  v.partial(
    v.object({
      EnvironmentId: v.intersect([
        EnvironmentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the environment to retrieve AWS resource usage data.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          ),
        ),
      ]),
      EnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the environment to retrieve AWS resource usage data.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Request to describe the resources in an environment.'),
)

export type DescribeEnvironmentResourcesMessage = v.InferOutput<
  typeof DescribeEnvironmentResourcesMessageSchema
>

export const EnvironmentIdListSchema = v.array(EnvironmentIdSchema)

export type EnvironmentIdList = v.InferOutput<typeof EnvironmentIdListSchema>

export const EnvironmentNamesListSchema = v.array(EnvironmentNameSchema)

export type EnvironmentNamesList = v.InferOutput<typeof EnvironmentNamesListSchema>

export const IncludeDeletedSchema = v.boolean()

export type IncludeDeleted = v.InferOutput<typeof IncludeDeletedSchema>

export const IncludeDeletedBackToSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type IncludeDeletedBackTo = v.InferOutput<typeof IncludeDeletedBackToSchema>

export const DescribeEnvironmentsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that are associated with this application.',
          ),
        ),
      ]),
      VersionLabel: v.intersect([
        VersionLabelSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that are associated with this application version.',
          ),
        ),
      ]),
      EnvironmentIds: v.intersect([
        EnvironmentIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that have the specified IDs.',
          ),
        ),
      ]),
      EnvironmentNames: v.intersect([
        EnvironmentNamesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that have the specified names.',
          ),
        ),
      ]),
      IncludeDeleted: v.intersect([
        IncludeDeletedSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether to include deleted environments:</p> <p> <code>true</code>: Environments that have been deleted after <code>IncludedDeletedBackTo</code> are displayed.</p> <p> <code>false</code>: Do not include deleted environments.</p>',
          ),
        ),
      ]),
      IncludedDeletedBackTo: v.intersect([
        IncludeDeletedBackToSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If specified when <code>IncludeDeleted</code> is set to <code>true</code>, then environments deleted after this date are displayed. ',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        MaxRecordsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For a paginated request. Specify a maximum number of environments to include in each response.</p> <p>If no <code>MaxRecords</code> is specified, all available environments are retrieved in a single response.</p>',
          ),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Request to describe one or more environments.'),
)

export type DescribeEnvironmentsMessage = v.InferOutput<typeof DescribeEnvironmentsMessageSchema>

export const TimeFilterStartSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimeFilterStart = v.InferOutput<typeof TimeFilterStartSchema>

export const TimeFilterEndSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimeFilterEnd = v.InferOutput<typeof TimeFilterEndSchema>

export const DescribeEventsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those associated with this application.',
          ),
        ),
      ]),
      VersionLabel: v.intersect([
        VersionLabelSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this application version.',
          ),
        ),
      ]),
      TemplateName: v.intersect([
        ConfigurationTemplateNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those that are associated with this environment configuration.',
          ),
        ),
      ]),
      EnvironmentId: v.intersect([
        EnvironmentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this environment.',
          ),
        ),
      ]),
      EnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this environment.',
          ),
        ),
      ]),
      PlatformArn: v.intersect([
        PlatformArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of a custom platform version. If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this custom platform version.',
          ),
        ),
      ]),
      RequestId: v.intersect([
        RequestIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, AWS Elastic Beanstalk restricts the described events to include only those associated with this request ID.',
          ),
        ),
      ]),
      Severity: v.intersect([
        EventSeveritySchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, limits the events returned from this call to include only those with the specified severity or higher.',
          ),
        ),
      ]),
      StartTime: v.intersect([
        TimeFilterStartSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those that occur on or after this time.',
          ),
        ),
      ]),
      EndTime: v.intersect([
        TimeFilterEndSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If specified, AWS Elastic Beanstalk restricts the returned descriptions to those that occur up to, but not including, the <code>EndTime</code>. ',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        MaxRecordsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the maximum number of events that can be returned, beginning with the most recent event.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Pagination token. If specified, the events return the next batch of results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Request to retrieve a list of events for an environment.'),
)

export type DescribeEventsMessage = v.InferOutput<typeof DescribeEventsMessageSchema>

export const InstancesHealthAttributesSchema = v.array(InstancesHealthAttributeSchema)

export type InstancesHealthAttributes = v.InferOutput<typeof InstancesHealthAttributesSchema>

export const DescribeInstancesHealthRequestSchema = v.pipe(
  v.partial(
    v.object({
      EnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(v.any(), v.description('Specify the AWS Elastic Beanstalk environment by name.')),
      ]),
      EnvironmentId: v.intersect([
        EnvironmentIdSchema,
        v.pipe(v.any(), v.description('Specify the AWS Elastic Beanstalk environment by ID.')),
      ]),
      AttributeNames: v.intersect([
        InstancesHealthAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the response elements you wish to receive. To retrieve all attributes, set to <code>All</code>. If no attribute names are specified, returns a list of instances.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('Specify the pagination token returned by a previous call.')),
      ]),
    }),
  ),
  v.description('Parameters for a call to <code>DescribeInstancesHealth</code>.'),
)

export type DescribeInstancesHealthRequest = v.InferOutput<
  typeof DescribeInstancesHealthRequestSchema
>

export const DescribePlatformVersionRequestSchema = v.partial(
  v.object({
    PlatformArn: v.intersect([
      PlatformArnSchema,
      v.pipe(v.any(), v.description('The ARN of the platform version.')),
    ]),
  }),
)

export type DescribePlatformVersionRequest = v.InferOutput<
  typeof DescribePlatformVersionRequestSchema
>

export const DisassociateEnvironmentOperationsRoleMessageSchema = v.pipe(
  v.object({
    EnvironmentName: v.intersect([
      EnvironmentNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the environment from which to disassociate the operations role.',
        ),
      ),
    ]),
  }),
  v.description('Request to disassociate the operations role from an environment.'),
)

export type DisassociateEnvironmentOperationsRoleMessage = v.InferOutput<
  typeof DisassociateEnvironmentOperationsRoleMessageSchema
>

export const ForceTerminateSchema = v.boolean()

export type ForceTerminate = v.InferOutput<typeof ForceTerminateSchema>

export const SearchFiltersSchema = v.array(SearchFilterSchema)

export type SearchFilters = v.InferOutput<typeof SearchFiltersSchema>

export const PlatformBranchMaxRecordsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type PlatformBranchMaxRecords = v.InferOutput<typeof PlatformBranchMaxRecordsSchema>

export const ListPlatformBranchesRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      SearchFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Criteria for restricting the resulting list of platform branches. The filter is evaluated as a logical conjunction (AND) of the separate <code>SearchFilter</code> terms.</p> <p>The following list shows valid attribute values for each of the <code>SearchFilter</code> terms. Most operators take a single value. The <code>in</code> and <code>not_in</code> operators can take multiple values.</p> <ul> <li> <p> <code>Attribute = BranchName</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> | <code>begins_with</code> | <code>ends_with</code> | <code>contains</code> | <code>in</code> | <code>not_in</code> </p> </li> </ul> </li> <li> <p> <code>Attribute = LifecycleState</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> | <code>in</code> | <code>not_in</code> </p> </li> <li> <p> <code>Values</code>: <code>beta</code> | <code>supported</code> | <code>deprecated</code> | <code>retired</code> </p> </li> </ul> </li> <li> <p> <code>Attribute = PlatformName</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> | <code>begins_with</code> | <code>ends_with</code> | <code>contains</code> | <code>in</code> | <code>not_in</code> </p> </li> </ul> </li> <li> <p> <code>Attribute = TierType</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> </p> </li> <li> <p> <code>Values</code>: <code>WebServer/Standard</code> | <code>Worker/SQS/HTTP</code> </p> </li> </ul> </li> </ul> <p>Array size: limited to 10 <code>SearchFilter</code> objects.</p> <p>Within each <code>SearchFilter</code> item, the <code>Values</code> array is limited to 10 items.</p>',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      PlatformBranchMaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of platform branch values returned in one call.'),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>',
        ),
      ),
    ]),
  }),
)

export type ListPlatformBranchesRequest = v.InferOutput<typeof ListPlatformBranchesRequestSchema>

export const PlatformFiltersSchema = v.array(PlatformFilterSchema)

export type PlatformFilters = v.InferOutput<typeof PlatformFiltersSchema>

export const PlatformMaxRecordsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type PlatformMaxRecords = v.InferOutput<typeof PlatformMaxRecordsSchema>

export const ListPlatformVersionsRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      PlatformFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'Criteria for restricting the resulting list of platform versions. The filter is interpreted as a logical conjunction (AND) of the separate <code>PlatformFilter</code> terms.',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      PlatformMaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of platform version values returned in one call.'),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>',
        ),
      ),
    ]),
  }),
)

export type ListPlatformVersionsRequest = v.InferOutput<typeof ListPlatformVersionsRequestSchema>

export const ListTagsForResourceMessageSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the resouce for which a tag list is requested.</p> <p>Must be the ARN of an Elastic Beanstalk resource.</p>',
      ),
    ),
  ]),
})

export type ListTagsForResourceMessage = v.InferOutput<typeof ListTagsForResourceMessageSchema>

export const RebuildEnvironmentMessageSchema = v.pipe(
  v.partial(
    v.object({
      EnvironmentId: v.intersect([
        EnvironmentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the environment to rebuild.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          ),
        ),
      ]),
      EnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the environment to rebuild.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type RebuildEnvironmentMessage = v.InferOutput<typeof RebuildEnvironmentMessageSchema>

export const RequestEnvironmentInfoMessageSchema = v.pipe(
  v.object({
    EnvironmentId: v.optional(
      v.intersect([
        EnvironmentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the environment of the requested data.</p> <p>If no such environment is found, <code>RequestEnvironmentInfo</code> returns an <code>InvalidParameterValue</code> error. </p> <p>Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          ),
        ),
      ]),
    ),
    EnvironmentName: v.optional(
      v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the environment of the requested data.</p> <p>If no such environment is found, <code>RequestEnvironmentInfo</code> returns an <code>InvalidParameterValue</code> error. </p> <p>Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          ),
        ),
      ]),
    ),
    InfoType: v.intersect([
      EnvironmentInfoTypeSchema,
      v.pipe(v.any(), v.description('The type of information to request.')),
    ]),
  }),
  v.description(
    'Request to retrieve logs from an environment and store them in your Elastic Beanstalk storage bucket.',
  ),
)

export type RequestEnvironmentInfoMessage = v.InferOutput<
  typeof RequestEnvironmentInfoMessageSchema
>

export const RestartAppServerMessageSchema = v.pipe(
  v.partial(
    v.object({
      EnvironmentId: v.intersect([
        EnvironmentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the environment to restart the server for.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          ),
        ),
      ]),
      EnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the environment to restart the server for.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type RestartAppServerMessage = v.InferOutput<typeof RestartAppServerMessageSchema>

export const RetrieveEnvironmentInfoMessageSchema = v.pipe(
  v.object({
    EnvironmentId: v.optional(
      v.intersect([
        EnvironmentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ID of the data's environment.</p> <p>If no such environment is found, returns an <code>InvalidParameterValue</code> error.</p> <p>Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error.</p>",
          ),
        ),
      ]),
    ),
    EnvironmentName: v.optional(
      v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the data's environment.</p> <p> If no such environment is found, returns an <code>InvalidParameterValue</code> error. </p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
          ),
        ),
      ]),
    ),
    InfoType: v.intersect([
      EnvironmentInfoTypeSchema,
      v.pipe(v.any(), v.description('The type of information to retrieve.')),
    ]),
  }),
  v.description('Request to download logs retrieved with <a>RequestEnvironmentInfo</a>.'),
)

export type RetrieveEnvironmentInfoMessage = v.InferOutput<
  typeof RetrieveEnvironmentInfoMessageSchema
>

export const SwapEnvironmentCNAMEsMessageSchema = v.pipe(
  v.partial(
    v.object({
      SourceEnvironmentId: v.intersect([
        EnvironmentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the source environment.</p> <p> Condition: You must specify at least the <code>SourceEnvironmentID</code> or the <code>SourceEnvironmentName</code>. You may also specify both. If you specify the <code>SourceEnvironmentId</code>, you must specify the <code>DestinationEnvironmentId</code>. </p>',
          ),
        ),
      ]),
      SourceEnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the source environment.</p> <p> Condition: You must specify at least the <code>SourceEnvironmentID</code> or the <code>SourceEnvironmentName</code>. You may also specify both. If you specify the <code>SourceEnvironmentName</code>, you must specify the <code>DestinationEnvironmentName</code>. </p>',
          ),
        ),
      ]),
      DestinationEnvironmentId: v.intersect([
        EnvironmentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the destination environment.</p> <p> Condition: You must specify at least the <code>DestinationEnvironmentID</code> or the <code>DestinationEnvironmentName</code>. You may also specify both. You must specify the <code>SourceEnvironmentId</code> with the <code>DestinationEnvironmentId</code>. </p>',
          ),
        ),
      ]),
      DestinationEnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the destination environment.</p> <p> Condition: You must specify at least the <code>DestinationEnvironmentID</code> or the <code>DestinationEnvironmentName</code>. You may also specify both. You must specify the <code>SourceEnvironmentName</code> with the <code>DestinationEnvironmentName</code>. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Swaps the CNAMEs of two environments.'),
)

export type SwapEnvironmentCNAMEsMessage = v.InferOutput<typeof SwapEnvironmentCNAMEsMessageSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TerminateEnvironmentResourcesSchema = v.boolean()

export type TerminateEnvironmentResources = v.InferOutput<
  typeof TerminateEnvironmentResourcesSchema
>

export const TerminateEnvironmentMessageSchema = v.pipe(
  v.partial(
    v.object({
      EnvironmentId: v.intersect([
        EnvironmentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the environment to terminate.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          ),
        ),
      ]),
      EnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the environment to terminate.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          ),
        ),
      ]),
      TerminateResources: v.intersect([
        TerminateEnvironmentResourcesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the associated AWS resources should shut down when the environment is terminated:</p> <ul> <li> <p> <code>true</code>: The specified environment as well as the associated AWS resources, such as Auto Scaling group and LoadBalancer, are terminated.</p> </li> <li> <p> <code>false</code>: AWS Elastic Beanstalk resource management is removed from the environment, but the AWS resources continue to operate.</p> </li> </ul> <p> For more information, see the <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/ug/"> AWS Elastic Beanstalk User Guide. </a> </p> <p> Default: <code>true</code> </p> <p> Valid Values: <code>true</code> | <code>false</code> </p>',
          ),
        ),
      ]),
      ForceTerminate: v.intersect([
        ForceTerminateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Terminates the target environment even if another environment in the same group is dependent on it.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Request to terminate an environment.'),
)

export type TerminateEnvironmentMessage = v.InferOutput<typeof TerminateEnvironmentMessageSchema>

export const UpdateApplicationMessageSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the application to update. If no such application is found, <code>UpdateApplication</code> returns an <code>InvalidParameterValue</code> error. ',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A new description for the application.</p> <p>Default: If not specified, AWS Elastic Beanstalk does not update the description.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Request to update an application.'),
)

export type UpdateApplicationMessage = v.InferOutput<typeof UpdateApplicationMessageSchema>

export const UpdateApplicationResourceLifecycleMessageSchema = v.object({
  ApplicationName: v.intersect([
    ApplicationNameSchema,
    v.pipe(v.any(), v.description('The name of the application.')),
  ]),
  ResourceLifecycleConfig: v.intersect([
    ApplicationResourceLifecycleConfigSchema,
    v.pipe(v.any(), v.description('The lifecycle configuration.')),
  ]),
})

export type UpdateApplicationResourceLifecycleMessage = v.InferOutput<
  typeof UpdateApplicationResourceLifecycleMessageSchema
>

export const UpdateApplicationVersionMessageSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the application associated with this version.</p> <p> If no application is found with this name, <code>UpdateApplication</code> returns an <code>InvalidParameterValue</code> error.</p>',
        ),
      ),
    ]),
    VersionLabel: v.intersect([
      VersionLabelSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the version to update.</p> <p>If no application version is found with this label, <code>UpdateApplication</code> returns an <code>InvalidParameterValue</code> error. </p>',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A new description for this version.')),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type UpdateApplicationVersionMessage = v.InferOutput<
  typeof UpdateApplicationVersionMessageSchema
>

export const UpdateConfigurationTemplateMessageSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the application associated with the configuration template to update.</p> <p> If no application is found with this name, <code>UpdateConfigurationTemplate</code> returns an <code>InvalidParameterValue</code> error. </p>',
        ),
      ),
    ]),
    TemplateName: v.intersect([
      ConfigurationTemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the configuration template to update.</p> <p> If no configuration template is found with this name, <code>UpdateConfigurationTemplate</code> returns an <code>InvalidParameterValue</code> error. </p>',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A new description for the configuration.')),
      ]),
    ),
    OptionSettings: v.optional(
      v.intersect([
        ConfigurationOptionSettingsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of configuration option settings to update with the new specified option value.',
          ),
        ),
      ]),
    ),
    OptionsToRemove: v.optional(
      v.intersect([
        OptionsSpecifierListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of configuration options to remove from the configuration set.</p> <p> Constraint: You can remove only <code>UserDefined</code> configuration options. </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('The result message containing the options for the specified solution stack.'),
)

export type UpdateConfigurationTemplateMessage = v.InferOutput<
  typeof UpdateConfigurationTemplateMessageSchema
>

export const UpdateEnvironmentMessageSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the application with which the environment is associated.'),
        ),
      ]),
      EnvironmentId: v.intersect([
        EnvironmentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the environment to update.</p> <p>If no environment with this ID exists, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error.</p> <p>Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          ),
        ),
      ]),
      EnvironmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the environment to update. If no environment with this name exists, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. </p> <p>Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          ),
        ),
      ]),
      GroupName: v.intersect([
        GroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the group to which the target environment belongs. Specify a group name only if the environment\'s name is specified in an environment manifest and not with the environment name or environment ID parameters. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'If this parameter is specified, AWS Elastic Beanstalk updates the description of this environment.',
          ),
        ),
      ]),
      Tier: v.intersect([
        EnvironmentTierSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This specifies the tier to use to update the environment.</p> <p>Condition: At this time, if you change the tier version, name, or type, AWS Elastic Beanstalk returns <code>InvalidParameterValue</code> error. </p>',
          ),
        ),
      ]),
      VersionLabel: v.intersect([
        VersionLabelSchema,
        v.pipe(
          v.any(),
          v.description(
            'If this parameter is specified, AWS Elastic Beanstalk deploys the named application version to the environment. If no such application version is found, returns an <code>InvalidParameterValue</code> error. ',
          ),
        ),
      ]),
      TemplateName: v.intersect([
        ConfigurationTemplateNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'If this parameter is specified, AWS Elastic Beanstalk deploys this configuration template to the environment. If no such configuration template is found, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. ',
          ),
        ),
      ]),
      SolutionStackName: v.intersect([
        SolutionStackNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'This specifies the platform version that the environment will run after the environment is updated.',
          ),
        ),
      ]),
      PlatformArn: v.intersect([
        PlatformArnSchema,
        v.pipe(v.any(), v.description('The ARN of the platform, if used.')),
      ]),
      OptionSettings: v.intersect([
        ConfigurationOptionSettingsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, AWS Elastic Beanstalk updates the configuration set associated with the running environment and sets the specified configuration options to the requested value.',
          ),
        ),
      ]),
      OptionsToRemove: v.intersect([
        OptionsSpecifierListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of custom user-defined configuration options to remove from the configuration set for this environment.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Request to update an environment.'),
)

export type UpdateEnvironmentMessage = v.InferOutput<typeof UpdateEnvironmentMessageSchema>

export const UpdateTagsForResourceMessageSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the resouce to be updated.</p> <p>Must be the ARN of an Elastic Beanstalk resource.</p>',
      ),
    ),
  ]),
  TagsToAdd: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of tags to add or update. If a key of an existing tag is added, the tag's value is updated.</p> <p>Specify at least one of these parameters: <code>TagsToAdd</code>, <code>TagsToRemove</code>.</p>",
        ),
      ),
    ]),
  ),
  TagsToRemove: v.optional(
    v.intersect([
      TagKeyListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of tag keys to remove. If a tag key doesn't exist, it is silently ignored.</p> <p>Specify at least one of these parameters: <code>TagsToAdd</code>, <code>TagsToRemove</code>.</p>",
        ),
      ),
    ]),
  ),
})

export type UpdateTagsForResourceMessage = v.InferOutput<typeof UpdateTagsForResourceMessageSchema>

export const ValidateConfigurationSettingsMessageSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the application that the configuration template or environment belongs to.',
        ),
      ),
    ]),
    TemplateName: v.optional(
      v.intersect([
        ConfigurationTemplateNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the configuration template to validate the settings against.</p> <p>Condition: You cannot specify both this and an environment name.</p>',
          ),
        ),
      ]),
    ),
    EnvironmentName: v.optional(
      v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the environment to validate the settings against.</p> <p>Condition: You cannot specify both this and a configuration template name.</p>',
          ),
        ),
      ]),
    ),
    OptionSettings: v.intersect([
      ConfigurationOptionSettingsListSchema,
      v.pipe(v.any(), v.description('A list of the options and desired values to evaluate.')),
    ]),
  }),
  v.description('A list of validation messages for a specified configuration template.'),
)

export type ValidateConfigurationSettingsMessage = v.InferOutput<
  typeof ValidateConfigurationSettingsMessageSchema
>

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

export const getActionAbortEnvironmentUpdateHandler = defineHandler({
  query: v.object({
    EnvironmentId: v.optional(v.string()),
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    Action: v.literal('AbortEnvironmentUpdate'),
    Version: v.literal('2010-12-01'),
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

export const postActionAbortEnvironmentUpdateHandler = defineHandler({
  query: v.object({
    Action: v.literal('AbortEnvironmentUpdate'),
    Version: v.literal('2010-12-01'),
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

export const getActionApplyEnvironmentManagedActionHandler = defineHandler({
  query: v.object({
    EnvironmentName: v.optional(v.string()),
    EnvironmentId: v.optional(v.string()),
    ActionId: v.string(),
    Action: v.literal('ApplyEnvironmentManagedAction'),
    Version: v.literal('2010-12-01'),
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

export const postActionApplyEnvironmentManagedActionHandler = defineHandler({
  query: v.object({
    Action: v.literal('ApplyEnvironmentManagedAction'),
    Version: v.literal('2010-12-01'),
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

export const getActionAssociateEnvironmentOperationsRoleHandler = defineHandler({
  query: v.object({
    EnvironmentName: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
    OperationsRole: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    Action: v.literal('AssociateEnvironmentOperationsRole'),
    Version: v.literal('2010-12-01'),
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

export const postActionAssociateEnvironmentOperationsRoleHandler = defineHandler({
  query: v.object({
    Action: v.literal('AssociateEnvironmentOperationsRole'),
    Version: v.literal('2010-12-01'),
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

export const getActionCheckDNSAvailabilityHandler = defineHandler({
  query: v.object({
    CNAMEPrefix: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(63)),
    Action: v.literal('CheckDNSAvailability'),
    Version: v.literal('2010-12-01'),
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

export const postActionCheckDNSAvailabilityHandler = defineHandler({
  query: v.object({ Action: v.literal('CheckDNSAvailability'), Version: v.literal('2010-12-01') }),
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

export const getActionComposeEnvironmentsHandler = defineHandler({
  query: v.object({
    ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    GroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
    VersionLabels: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(VersionLabelSchema),
      ),
    ),
    Action: v.literal('ComposeEnvironments'),
    Version: v.literal('2010-12-01'),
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

export const postActionComposeEnvironmentsHandler = defineHandler({
  query: v.object({ Action: v.literal('ComposeEnvironments'), Version: v.literal('2010-12-01') }),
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

export const getActionCreateApplicationHandler = defineHandler({
  query: v.object({
    ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
    ResourceLifecycleConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            ServiceRole: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>The ARN of an IAM service role that Elastic Beanstalk has permission to assume.</p> <p>The <code>ServiceRole</code> property is required the first time that you provide a <code>VersionLifecycleConfig</code> for the application in one of the supporting calls (<code>CreateApplication</code> or <code>UpdateApplicationResourceLifecycle</code>). After you provide it once, in either one of the calls, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again in subsequent <code>UpdateApplicationResourceLifecycle</code> calls. You can, however, specify it in subsequent calls to change the Service Role to another value.</p>",
                ),
              ),
            ]),
            VersionLifecycleConfig: v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    MaxCountRule: v.intersect([
                      v.pipe(
                        v.object({
                          Enabled: v.intersect([
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.pipe(
                              v.any(),
                              v.description(
                                'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
                              ),
                            ),
                          ]),
                          MaxCount: v.optional(
                            v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  'Specify the maximum number of application versions to retain.',
                                ),
                              ),
                            ]),
                          ),
                          DeleteSourceFromS3: v.optional(
                            v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
                                ),
                              ),
                            ]),
                          ),
                        }),
                        v.description(
                          'A lifecycle rule that deletes the oldest application version when the maximum count is exceeded.',
                        ),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'Specify a max count rule to restrict the number of application versions that are retained for an application.',
                        ),
                      ),
                    ]),
                    MaxAgeRule: v.intersect([
                      v.pipe(
                        v.object({
                          Enabled: v.intersect([
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.pipe(
                              v.any(),
                              v.description(
                                'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
                              ),
                            ),
                          ]),
                          MaxAgeInDays: v.optional(
                            v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  'Specify the number of days to retain an application versions.',
                                ),
                              ),
                            ]),
                          ),
                          DeleteSourceFromS3: v.optional(
                            v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
                                ),
                              ),
                            ]),
                          ),
                        }),
                        v.description(
                          'A lifecycle rule that deletes application versions after the specified number of days.',
                        ),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'Specify a max age rule to restrict the length of time that application versions are retained for an application.',
                        ),
                      ),
                    ]),
                  }),
                ),
                v.description(
                  "<p>The application version lifecycle settings for an application. Defines the rules that Elastic Beanstalk applies to an application's versions in order to avoid hitting the per-region limit for application versions.</p> <p>When Elastic Beanstalk deletes an application version from its database, you can no longer deploy that version to an environment. The source bundle remains in S3 unless you configure the rule to delete it.</p>",
                ),
              ),
              v.pipe(
                v.any(),
                v.description('Defines lifecycle settings for application versions.'),
              ),
            ]),
          }),
        ),
        v.description(
          'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
      ),
    ),
    Action: v.literal('CreateApplication'),
    Version: v.literal('2010-12-01'),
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

export const postActionCreateApplicationHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateApplication'), Version: v.literal('2010-12-01') }),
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

export const getActionCreateApplicationVersionHandler = defineHandler({
  query: v.object({
    ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    VersionLabel: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
    SourceBuildInformation: v.optional(
      v.pipe(
        v.object({
          SourceType: v.intersect([
            SourceTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The type of repository.</p> <ul> <li> <p> <code>Git</code> </p> </li> <li> <p> <code>Zip</code> </p> </li> </ul>',
              ),
            ),
          ]),
          SourceRepository: v.intersect([
            SourceRepositorySchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Location where the repository is stored.</p> <ul> <li> <p> <code>CodeCommit</code> </p> </li> <li> <p> <code>S3</code> </p> </li> </ul>',
              ),
            ),
          ]),
          SourceLocation: v.intersect([
            SourceLocationSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The location of the source code, as a formatted string, depending on the value of <code>SourceRepository</code> </p> <ul> <li> <p>For <code>CodeCommit</code>, the format is the repository name and commit ID, separated by a forward slash. For example, <code>my-git-repo/265cfa0cf6af46153527f55d6503ec030551f57a</code>.</p> </li> <li> <p>For <code>S3</code>, the format is the S3 bucket name and object key, separated by a forward slash. For example, <code>my-s3-bucket/Folders/my-source-file</code>.</p> </li> </ul>',
              ),
            ),
          ]),
        }),
        v.description('Location of the source code for an application version.'),
      ),
    ),
    SourceBundle: v.optional(
      v.pipe(
        v.partial(
          v.object({
            S3Bucket: v.intersect([
              S3BucketSchema,
              v.pipe(v.any(), v.description('The Amazon S3 bucket where the data is located.')),
            ]),
            S3Key: v.intersect([
              S3KeySchema,
              v.pipe(v.any(), v.description('The Amazon S3 key where the data is located.')),
            ]),
          }),
        ),
        v.description('The bucket and key of an item stored in Amazon S3.'),
      ),
    ),
    BuildConfiguration: v.optional(
      v.pipe(
        v.object({
          ArtifactName: v.optional(
            v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the artifact of the CodeBuild build. If provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>-<i>artifact-name</i>.zip. If not provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>.zip. ',
                ),
              ),
            ]),
          ),
          CodeBuildServiceRole: v.intersect([
            NonEmptyStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that enables AWS CodeBuild to interact with dependent AWS services on behalf of the AWS account.',
              ),
            ),
          ]),
          ComputeType: v.optional(
            v.intersect([
              ComputeTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Information about the compute resources the build project will use.</p> <ul> <li> <p> <code>BUILD_GENERAL1_SMALL: Use up to 3 GB memory and 2 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_MEDIUM: Use up to 7 GB memory and 4 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_LARGE: Use up to 15 GB memory and 8 vCPUs for builds</code> </p> </li> </ul>',
                ),
              ),
            ]),
          ),
          Image: v.intersect([
            NonEmptyStringSchema,
            v.pipe(
              v.any(),
              v.description('The ID of the Docker image to use for this build project.'),
            ),
          ]),
          TimeoutInMinutes: v.optional(
            v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'How long in minutes, from 5 to 480 (8 hours), for AWS CodeBuild to wait until timing out any related build that does not get marked as completed. The default is 60 minutes.',
                ),
              ),
            ]),
          ),
        }),
        v.description('Settings for an AWS CodeBuild build.'),
      ),
    ),
    AutoCreateApplication: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Process: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
      ),
    ),
    Action: v.literal('CreateApplicationVersion'),
    Version: v.literal('2010-12-01'),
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

export const postActionCreateApplicationVersionHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateApplicationVersion'),
    Version: v.literal('2010-12-01'),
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

export const getActionCreateConfigurationTemplateHandler = defineHandler({
  query: v.object({
    ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    TemplateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    SolutionStackName: v.optional(v.string()),
    PlatformArn: v.optional(v.string()),
    SourceConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            ApplicationName: v.intersect([
              ApplicationNameSchema,
              v.pipe(
                v.any(),
                v.description('The name of the application associated with the configuration.'),
              ),
            ]),
            TemplateName: v.intersect([
              ConfigurationTemplateNameSchema,
              v.pipe(v.any(), v.description('The name of the configuration template.')),
            ]),
          }),
        ),
        v.description('A specification for an environment configuration.'),
      ),
    ),
    EnvironmentId: v.optional(v.string()),
    Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
    OptionSettings: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ConfigurationOptionSettingSchema),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
      ),
    ),
    Action: v.literal('CreateConfigurationTemplate'),
    Version: v.literal('2010-12-01'),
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

export const postActionCreateConfigurationTemplateHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateConfigurationTemplate'),
    Version: v.literal('2010-12-01'),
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

export const getActionCreateEnvironmentHandler = defineHandler({
  query: v.object({
    ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    GroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
    Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
    CNAMEPrefix: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(63))),
    Tier: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Name: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The name of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>WebServer</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>Worker</code> </p> </li> </ul>',
                ),
              ),
            ]),
            Type: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The type of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>Standard</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>SQS/HTTP</code> </p> </li> </ul>',
                ),
              ),
            ]),
            Version: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.</p> <note> <p>This member is deprecated. Any specific version that you set may become out of date. We recommend leaving it unspecified.</p> </note>",
                ),
              ),
            ]),
          }),
        ),
        v.description('Describes the properties of an environment tier'),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
      ),
    ),
    VersionLabel: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    SolutionStackName: v.optional(v.string()),
    PlatformArn: v.optional(v.string()),
    OptionSettings: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ConfigurationOptionSettingSchema),
      ),
    ),
    OptionsToRemove: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(OptionSpecificationSchema),
      ),
    ),
    OperationsRole: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
    Action: v.literal('CreateEnvironment'),
    Version: v.literal('2010-12-01'),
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

export const postActionCreateEnvironmentHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateEnvironment'), Version: v.literal('2010-12-01') }),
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

export const getActionCreatePlatformVersionHandler = defineHandler({
  query: v.object({
    PlatformName: v.string(),
    PlatformVersion: v.string(),
    PlatformDefinitionBundle: v.pipe(
      v.partial(
        v.object({
          S3Bucket: v.intersect([
            S3BucketSchema,
            v.pipe(v.any(), v.description('The Amazon S3 bucket where the data is located.')),
          ]),
          S3Key: v.intersect([
            S3KeySchema,
            v.pipe(v.any(), v.description('The Amazon S3 key where the data is located.')),
          ]),
        }),
      ),
      v.description('The bucket and key of an item stored in Amazon S3.'),
    ),
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    OptionSettings: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ConfigurationOptionSettingSchema),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
      ),
    ),
    Action: v.literal('CreatePlatformVersion'),
    Version: v.literal('2010-12-01'),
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

export const postActionCreatePlatformVersionHandler = defineHandler({
  query: v.object({ Action: v.literal('CreatePlatformVersion'), Version: v.literal('2010-12-01') }),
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

export const getActionCreateStorageLocationHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateStorageLocation'), Version: v.literal('2010-12-01') }),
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

export const postActionCreateStorageLocationHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateStorageLocation'), Version: v.literal('2010-12-01') }),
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

export const getActionDeleteApplicationHandler = defineHandler({
  query: v.object({
    ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    TerminateEnvByForce: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('DeleteApplication'),
    Version: v.literal('2010-12-01'),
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

export const postActionDeleteApplicationHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteApplication'), Version: v.literal('2010-12-01') }),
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

export const getActionDeleteApplicationVersionHandler = defineHandler({
  query: v.object({
    ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    VersionLabel: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    DeleteSourceBundle: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('DeleteApplicationVersion'),
    Version: v.literal('2010-12-01'),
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

export const postActionDeleteApplicationVersionHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteApplicationVersion'),
    Version: v.literal('2010-12-01'),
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

export const getActionDeleteConfigurationTemplateHandler = defineHandler({
  query: v.object({
    ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    TemplateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    Action: v.literal('DeleteConfigurationTemplate'),
    Version: v.literal('2010-12-01'),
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

export const postActionDeleteConfigurationTemplateHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteConfigurationTemplate'),
    Version: v.literal('2010-12-01'),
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

export const getActionDeleteEnvironmentConfigurationHandler = defineHandler({
  query: v.object({
    ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    EnvironmentName: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
    Action: v.literal('DeleteEnvironmentConfiguration'),
    Version: v.literal('2010-12-01'),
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

export const postActionDeleteEnvironmentConfigurationHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteEnvironmentConfiguration'),
    Version: v.literal('2010-12-01'),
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

export const getActionDeletePlatformVersionHandler = defineHandler({
  query: v.object({
    PlatformArn: v.optional(v.string()),
    Action: v.literal('DeletePlatformVersion'),
    Version: v.literal('2010-12-01'),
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

export const postActionDeletePlatformVersionHandler = defineHandler({
  query: v.object({ Action: v.literal('DeletePlatformVersion'), Version: v.literal('2010-12-01') }),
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

export const getActionDescribeAccountAttributesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeAccountAttributes'),
    Version: v.literal('2010-12-01'),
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

export const postActionDescribeAccountAttributesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeAccountAttributes'),
    Version: v.literal('2010-12-01'),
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

export const getActionDescribeApplicationVersionsHandler = defineHandler({
  query: v.object({
    ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    VersionLabels: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(VersionLabelSchema),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeApplicationVersions'),
    Version: v.literal('2010-12-01'),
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

export const postActionDescribeApplicationVersionsHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeApplicationVersions'),
    Version: v.literal('2010-12-01'),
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

export const getActionDescribeApplicationsHandler = defineHandler({
  query: v.object({
    ApplicationNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ApplicationNameSchema),
      ),
    ),
    Action: v.literal('DescribeApplications'),
    Version: v.literal('2010-12-01'),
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

export const postActionDescribeApplicationsHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeApplications'), Version: v.literal('2010-12-01') }),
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

export const getActionDescribeConfigurationOptionsHandler = defineHandler({
  query: v.object({
    ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    SolutionStackName: v.optional(v.string()),
    PlatformArn: v.optional(v.string()),
    Options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(OptionSpecificationSchema),
      ),
    ),
    Action: v.literal('DescribeConfigurationOptions'),
    Version: v.literal('2010-12-01'),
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

export const postActionDescribeConfigurationOptionsHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeConfigurationOptions'),
    Version: v.literal('2010-12-01'),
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

export const getActionDescribeConfigurationSettingsHandler = defineHandler({
  query: v.object({
    ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    Action: v.literal('DescribeConfigurationSettings'),
    Version: v.literal('2010-12-01'),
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

export const postActionDescribeConfigurationSettingsHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeConfigurationSettings'),
    Version: v.literal('2010-12-01'),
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

export const getActionDescribeEnvironmentHealthHandler = defineHandler({
  query: v.object({
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    EnvironmentId: v.optional(v.string()),
    AttributeNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(EnvironmentHealthAttributeSchema),
      ),
    ),
    Action: v.literal('DescribeEnvironmentHealth'),
    Version: v.literal('2010-12-01'),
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

export const postActionDescribeEnvironmentHealthHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeEnvironmentHealth'),
    Version: v.literal('2010-12-01'),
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

export const getActionDescribeEnvironmentManagedActionHistoryHandler = defineHandler({
  query: v.object({
    EnvironmentId: v.optional(v.string()),
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    NextToken: v.optional(v.string()),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    Action: v.literal('DescribeEnvironmentManagedActionHistory'),
    Version: v.literal('2010-12-01'),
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

export const postActionDescribeEnvironmentManagedActionHistoryHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeEnvironmentManagedActionHistory'),
    Version: v.literal('2010-12-01'),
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

export const getActionDescribeEnvironmentManagedActionsHandler = defineHandler({
  query: v.object({
    EnvironmentName: v.optional(v.string()),
    EnvironmentId: v.optional(v.string()),
    Status: v.optional(v.picklist(['Scheduled', 'Pending', 'Running', 'Unknown'])),
    Action: v.literal('DescribeEnvironmentManagedActions'),
    Version: v.literal('2010-12-01'),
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

export const postActionDescribeEnvironmentManagedActionsHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeEnvironmentManagedActions'),
    Version: v.literal('2010-12-01'),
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

export const getActionDescribeEnvironmentResourcesHandler = defineHandler({
  query: v.object({
    EnvironmentId: v.optional(v.string()),
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    Action: v.literal('DescribeEnvironmentResources'),
    Version: v.literal('2010-12-01'),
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

export const postActionDescribeEnvironmentResourcesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeEnvironmentResources'),
    Version: v.literal('2010-12-01'),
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

export const getActionDescribeEnvironmentsHandler = defineHandler({
  query: v.object({
    ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    VersionLabel: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    EnvironmentIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(EnvironmentIdSchema),
      ),
    ),
    EnvironmentNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(EnvironmentNameSchema),
      ),
    ),
    IncludeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    IncludedDeletedBackTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeEnvironments'),
    Version: v.literal('2010-12-01'),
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

export const postActionDescribeEnvironmentsHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeEnvironments'), Version: v.literal('2010-12-01') }),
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

export const getActionDescribeEventsHandler = defineHandler({
  query: v.object({
    ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    VersionLabel: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    EnvironmentId: v.optional(v.string()),
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    PlatformArn: v.optional(v.string()),
    RequestId: v.optional(v.string()),
    Severity: v.optional(v.picklist(['TRACE', 'DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL'])),
    StartTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    EndTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeEvents'),
    Version: v.literal('2010-12-01'),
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

export const postActionDescribeEventsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeEvents'),
    Version: v.literal('2010-12-01'),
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

export const getActionDescribeInstancesHealthHandler = defineHandler({
  query: v.object({
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    EnvironmentId: v.optional(v.string()),
    AttributeNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(InstancesHealthAttributeSchema),
      ),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    Action: v.literal('DescribeInstancesHealth'),
    Version: v.literal('2010-12-01'),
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

export const postActionDescribeInstancesHealthHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeInstancesHealth'),
    Version: v.literal('2010-12-01'),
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

export const getActionDescribePlatformVersionHandler = defineHandler({
  query: v.object({
    PlatformArn: v.optional(v.string()),
    Action: v.literal('DescribePlatformVersion'),
    Version: v.literal('2010-12-01'),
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

export const postActionDescribePlatformVersionHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribePlatformVersion'),
    Version: v.literal('2010-12-01'),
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

export const getActionDisassociateEnvironmentOperationsRoleHandler = defineHandler({
  query: v.object({
    EnvironmentName: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
    Action: v.literal('DisassociateEnvironmentOperationsRole'),
    Version: v.literal('2010-12-01'),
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

export const postActionDisassociateEnvironmentOperationsRoleHandler = defineHandler({
  query: v.object({
    Action: v.literal('DisassociateEnvironmentOperationsRole'),
    Version: v.literal('2010-12-01'),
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

export const getActionListAvailableSolutionStacksHandler = defineHandler({
  query: v.object({
    Action: v.literal('ListAvailableSolutionStacks'),
    Version: v.literal('2010-12-01'),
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

export const postActionListAvailableSolutionStacksHandler = defineHandler({
  query: v.object({
    Action: v.literal('ListAvailableSolutionStacks'),
    Version: v.literal('2010-12-01'),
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

export const getActionListPlatformBranchesHandler = defineHandler({
  query: v.object({
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                Attribute: v.intersect([
                  SearchFilterAttributeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The result attribute to which the filter values are applied. Valid values vary by API action.',
                    ),
                  ),
                ]),
                Operator: v.intersect([
                  SearchFilterOperatorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The operator to apply to the <code>Attribute</code> with each of the <code>Values</code>. Valid values vary by <code>Attribute</code>.',
                    ),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(SearchFilterValueSchema),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of values applied to the <code>Attribute</code> and <code>Operator</code> attributes. Number of values and valid values vary by <code>Attribute</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "<p>Describes criteria to restrict a list of results.</p> <p>For operators that apply a single value to the attribute, the filter is evaluated as follows: <code>Attribute Operator Values[1]</code> </p> <p>Some operators, e.g. <code>in</code>, can apply multiple values. In this case, the filter is evaluated as a logical union (OR) of applications of the operator to the attribute with each one of the values: <code>(Attribute Operator Values[1]) OR (Attribute Operator Values[2]) OR ...</code> </p> <p>The valid values for attributes of <code>SearchFilter</code> depend on the API action. For valid values, see the reference page for the API action you're calling that takes a <code>SearchFilter</code> parameter.</p>",
            ),
          ),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListPlatformBranches'),
    Version: v.literal('2010-12-01'),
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

export const postActionListPlatformBranchesHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListPlatformBranches'),
    Version: v.literal('2010-12-01'),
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

export const getActionListPlatformVersionsHandler = defineHandler({
  query: v.object({
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                Type: v.intersect([
                  PlatformFilterTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The platform version attribute to which the filter values are applied.</p> <p>Valid values: <code>PlatformName</code> | <code>PlatformVersion</code> | <code>PlatformStatus</code> | <code>PlatformBranchName</code> | <code>PlatformLifecycleState</code> | <code>PlatformOwner</code> | <code>SupportedTier</code> | <code>SupportedAddon</code> | <code>ProgrammingLanguageName</code> | <code>OperatingSystemName</code> </p>',
                    ),
                  ),
                ]),
                Operator: v.intersect([
                  PlatformFilterOperatorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The operator to apply to the <code>Type</code> with each of the <code>Values</code>.</p> <p>Valid values: <code>=</code> | <code>!=</code> | <code>&lt;</code> | <code>&lt;=</code> | <code>&gt;</code> | <code>&gt;=</code> | <code>contains</code> | <code>begins_with</code> | <code>ends_with</code> </p>',
                    ),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(PlatformFilterValueSchema),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The list of values applied to the filtering platform version attribute. Only one value is supported for all current operators.</p> <p>The following list shows valid filter values for some filter attributes.</p> <ul> <li> <p> <code>PlatformStatus</code>: <code>Creating</code> | <code>Failed</code> | <code>Ready</code> | <code>Deleting</code> | <code>Deleted</code> </p> </li> <li> <p> <code>PlatformLifecycleState</code>: <code>recommended</code> </p> </li> <li> <p> <code>SupportedTier</code>: <code>WebServer/Standard</code> | <code>Worker/SQS/HTTP</code> </p> </li> <li> <p> <code>SupportedAddon</code>: <code>Log/S3</code> | <code>Monitoring/Healthd</code> | <code>WorkerDaemon/SQSD</code> </p> </li> </ul>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Describes criteria to restrict the results when listing platform versions.</p> <p>The filter is evaluated as follows: <code>Type Operator Values[1]</code> </p>',
            ),
          ),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListPlatformVersions'),
    Version: v.literal('2010-12-01'),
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

export const postActionListPlatformVersionsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListPlatformVersions'),
    Version: v.literal('2010-12-01'),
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

export const getActionListTagsForResourceHandler = defineHandler({
  query: v.object({
    ResourceArn: v.string(),
    Action: v.literal('ListTagsForResource'),
    Version: v.literal('2010-12-01'),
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

export const postActionListTagsForResourceHandler = defineHandler({
  query: v.object({ Action: v.literal('ListTagsForResource'), Version: v.literal('2010-12-01') }),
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

export const getActionRebuildEnvironmentHandler = defineHandler({
  query: v.object({
    EnvironmentId: v.optional(v.string()),
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    Action: v.literal('RebuildEnvironment'),
    Version: v.literal('2010-12-01'),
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

export const postActionRebuildEnvironmentHandler = defineHandler({
  query: v.object({ Action: v.literal('RebuildEnvironment'), Version: v.literal('2010-12-01') }),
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

export const getActionRequestEnvironmentInfoHandler = defineHandler({
  query: v.object({
    EnvironmentId: v.optional(v.string()),
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    InfoType: v.picklist(['tail', 'bundle']),
    Action: v.literal('RequestEnvironmentInfo'),
    Version: v.literal('2010-12-01'),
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

export const postActionRequestEnvironmentInfoHandler = defineHandler({
  query: v.object({
    Action: v.literal('RequestEnvironmentInfo'),
    Version: v.literal('2010-12-01'),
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

export const getActionRestartAppServerHandler = defineHandler({
  query: v.object({
    EnvironmentId: v.optional(v.string()),
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    Action: v.literal('RestartAppServer'),
    Version: v.literal('2010-12-01'),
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

export const postActionRestartAppServerHandler = defineHandler({
  query: v.object({ Action: v.literal('RestartAppServer'), Version: v.literal('2010-12-01') }),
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

export const getActionRetrieveEnvironmentInfoHandler = defineHandler({
  query: v.object({
    EnvironmentId: v.optional(v.string()),
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    InfoType: v.picklist(['tail', 'bundle']),
    Action: v.literal('RetrieveEnvironmentInfo'),
    Version: v.literal('2010-12-01'),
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

export const postActionRetrieveEnvironmentInfoHandler = defineHandler({
  query: v.object({
    Action: v.literal('RetrieveEnvironmentInfo'),
    Version: v.literal('2010-12-01'),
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

export const getActionSwapEnvironmentCNAMEsHandler = defineHandler({
  query: v.object({
    SourceEnvironmentId: v.optional(v.string()),
    SourceEnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    DestinationEnvironmentId: v.optional(v.string()),
    DestinationEnvironmentName: v.optional(
      v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
    ),
    Action: v.literal('SwapEnvironmentCNAMEs'),
    Version: v.literal('2010-12-01'),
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

export const postActionSwapEnvironmentCNAMEsHandler = defineHandler({
  query: v.object({ Action: v.literal('SwapEnvironmentCNAMEs'), Version: v.literal('2010-12-01') }),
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

export const getActionTerminateEnvironmentHandler = defineHandler({
  query: v.object({
    EnvironmentId: v.optional(v.string()),
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    TerminateResources: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    ForceTerminate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('TerminateEnvironment'),
    Version: v.literal('2010-12-01'),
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

export const postActionTerminateEnvironmentHandler = defineHandler({
  query: v.object({ Action: v.literal('TerminateEnvironment'), Version: v.literal('2010-12-01') }),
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

export const getActionUpdateApplicationHandler = defineHandler({
  query: v.object({
    ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
    Action: v.literal('UpdateApplication'),
    Version: v.literal('2010-12-01'),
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

export const postActionUpdateApplicationHandler = defineHandler({
  query: v.object({ Action: v.literal('UpdateApplication'), Version: v.literal('2010-12-01') }),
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

export const getActionUpdateApplicationResourceLifecycleHandler = defineHandler({
  query: v.object({
    ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    ResourceLifecycleConfig: v.pipe(
      v.partial(
        v.object({
          ServiceRole: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>The ARN of an IAM service role that Elastic Beanstalk has permission to assume.</p> <p>The <code>ServiceRole</code> property is required the first time that you provide a <code>VersionLifecycleConfig</code> for the application in one of the supporting calls (<code>CreateApplication</code> or <code>UpdateApplicationResourceLifecycle</code>). After you provide it once, in either one of the calls, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again in subsequent <code>UpdateApplicationResourceLifecycle</code> calls. You can, however, specify it in subsequent calls to change the Service Role to another value.</p>",
              ),
            ),
          ]),
          VersionLifecycleConfig: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  MaxCountRule: v.intersect([
                    v.pipe(
                      v.object({
                        Enabled: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
                            ),
                          ),
                        ]),
                        MaxCount: v.optional(
                          v.intersect([
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            v.pipe(
                              v.any(),
                              v.description(
                                'Specify the maximum number of application versions to retain.',
                              ),
                            ),
                          ]),
                        ),
                        DeleteSourceFromS3: v.optional(
                          v.intersect([
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.pipe(
                              v.any(),
                              v.description(
                                "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
                              ),
                            ),
                          ]),
                        ),
                      }),
                      v.description(
                        'A lifecycle rule that deletes the oldest application version when the maximum count is exceeded.',
                      ),
                    ),
                    v.pipe(
                      v.any(),
                      v.description(
                        'Specify a max count rule to restrict the number of application versions that are retained for an application.',
                      ),
                    ),
                  ]),
                  MaxAgeRule: v.intersect([
                    v.pipe(
                      v.object({
                        Enabled: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
                            ),
                          ),
                        ]),
                        MaxAgeInDays: v.optional(
                          v.intersect([
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            v.pipe(
                              v.any(),
                              v.description(
                                'Specify the number of days to retain an application versions.',
                              ),
                            ),
                          ]),
                        ),
                        DeleteSourceFromS3: v.optional(
                          v.intersect([
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.pipe(
                              v.any(),
                              v.description(
                                "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
                              ),
                            ),
                          ]),
                        ),
                      }),
                      v.description(
                        'A lifecycle rule that deletes application versions after the specified number of days.',
                      ),
                    ),
                    v.pipe(
                      v.any(),
                      v.description(
                        'Specify a max age rule to restrict the length of time that application versions are retained for an application.',
                      ),
                    ),
                  ]),
                }),
              ),
              v.description(
                "<p>The application version lifecycle settings for an application. Defines the rules that Elastic Beanstalk applies to an application's versions in order to avoid hitting the per-region limit for application versions.</p> <p>When Elastic Beanstalk deletes an application version from its database, you can no longer deploy that version to an environment. The source bundle remains in S3 unless you configure the rule to delete it.</p>",
              ),
            ),
            v.pipe(v.any(), v.description('Defines lifecycle settings for application versions.')),
          ]),
        }),
      ),
      v.description(
        'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
      ),
    ),
    Action: v.literal('UpdateApplicationResourceLifecycle'),
    Version: v.literal('2010-12-01'),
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

export const postActionUpdateApplicationResourceLifecycleHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateApplicationResourceLifecycle'),
    Version: v.literal('2010-12-01'),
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

export const getActionUpdateApplicationVersionHandler = defineHandler({
  query: v.object({
    ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    VersionLabel: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
    Action: v.literal('UpdateApplicationVersion'),
    Version: v.literal('2010-12-01'),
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

export const postActionUpdateApplicationVersionHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateApplicationVersion'),
    Version: v.literal('2010-12-01'),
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

export const getActionUpdateConfigurationTemplateHandler = defineHandler({
  query: v.object({
    ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    TemplateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
    OptionSettings: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ConfigurationOptionSettingSchema),
      ),
    ),
    OptionsToRemove: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(OptionSpecificationSchema),
      ),
    ),
    Action: v.literal('UpdateConfigurationTemplate'),
    Version: v.literal('2010-12-01'),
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

export const postActionUpdateConfigurationTemplateHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateConfigurationTemplate'),
    Version: v.literal('2010-12-01'),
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

export const getActionUpdateEnvironmentHandler = defineHandler({
  query: v.object({
    ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    EnvironmentId: v.optional(v.string()),
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    GroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
    Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
    Tier: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Name: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The name of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>WebServer</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>Worker</code> </p> </li> </ul>',
                ),
              ),
            ]),
            Type: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The type of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>Standard</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>SQS/HTTP</code> </p> </li> </ul>',
                ),
              ),
            ]),
            Version: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.</p> <note> <p>This member is deprecated. Any specific version that you set may become out of date. We recommend leaving it unspecified.</p> </note>",
                ),
              ),
            ]),
          }),
        ),
        v.description('Describes the properties of an environment tier'),
      ),
    ),
    VersionLabel: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    SolutionStackName: v.optional(v.string()),
    PlatformArn: v.optional(v.string()),
    OptionSettings: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ConfigurationOptionSettingSchema),
      ),
    ),
    OptionsToRemove: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(OptionSpecificationSchema),
      ),
    ),
    Action: v.literal('UpdateEnvironment'),
    Version: v.literal('2010-12-01'),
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

export const postActionUpdateEnvironmentHandler = defineHandler({
  query: v.object({ Action: v.literal('UpdateEnvironment'), Version: v.literal('2010-12-01') }),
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

export const getActionUpdateTagsForResourceHandler = defineHandler({
  query: v.object({
    ResourceArn: v.string(),
    TagsToAdd: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
      ),
    ),
    TagsToRemove: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
      ),
    ),
    Action: v.literal('UpdateTagsForResource'),
    Version: v.literal('2010-12-01'),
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

export const postActionUpdateTagsForResourceHandler = defineHandler({
  query: v.object({ Action: v.literal('UpdateTagsForResource'), Version: v.literal('2010-12-01') }),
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

export const getActionValidateConfigurationSettingsHandler = defineHandler({
  query: v.object({
    ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
    EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
    OptionSettings: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(ConfigurationOptionSettingSchema),
    ),
    Action: v.literal('ValidateConfigurationSettings'),
    Version: v.literal('2010-12-01'),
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

export const postActionValidateConfigurationSettingsHandler = defineHandler({
  query: v.object({
    Action: v.literal('ValidateConfigurationSettings'),
    Version: v.literal('2010-12-01'),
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
