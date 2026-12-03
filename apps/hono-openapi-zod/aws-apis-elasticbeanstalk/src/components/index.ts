import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const InsufficientPrivilegesExceptionSchema = z
  .any()
  .meta({ ref: 'InsufficientPrivilegesException' })

export type InsufficientPrivilegesException = z.infer<typeof InsufficientPrivilegesExceptionSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const ActionTypeSchema = z
  .enum(['InstanceRefresh', 'PlatformUpdate', 'Unknown'])
  .meta({ ref: 'ActionType' })

export type ActionType = z.infer<typeof ActionTypeSchema>

export const ApplyEnvironmentManagedActionResultSchema = z
  .object({
    ActionId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The action ID of the managed action.' }),
      )
      .exactOptional(),
    ActionDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description of the managed action.' }),
      )
      .exactOptional(),
    ActionType: z
      .intersection(ActionTypeSchema, z.any().meta({ description: 'The type of managed action.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of the managed action.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The result message containing information about the managed action.' })
  .meta({ ref: 'ApplyEnvironmentManagedActionResult' })

export type ApplyEnvironmentManagedActionResult = z.infer<
  typeof ApplyEnvironmentManagedActionResultSchema
>

export const ElasticBeanstalkServiceExceptionSchema = z
  .any()
  .meta({ ref: 'ElasticBeanstalkServiceException' })

export type ElasticBeanstalkServiceException = z.infer<
  typeof ElasticBeanstalkServiceExceptionSchema
>

export const ManagedActionInvalidStateExceptionSchema = z
  .any()
  .meta({ ref: 'ManagedActionInvalidStateException' })

export type ManagedActionInvalidStateException = z.infer<
  typeof ManagedActionInvalidStateExceptionSchema
>

export const CnameAvailabilitySchema = z.boolean().meta({ ref: 'CnameAvailability' })

export type CnameAvailability = z.infer<typeof CnameAvailabilitySchema>

export const DNSCnameSchema = z.string().min(1).max(255).meta({ ref: 'DNSCname' })

export type DNSCname = z.infer<typeof DNSCnameSchema>

export const CheckDNSAvailabilityResultMessageSchema = z
  .object({
    Available: z
      .intersection(
        CnameAvailabilitySchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates if the specified CNAME is available:</p> <ul> <li> <p> <code>true</code> : The CNAME is available.</p> </li> <li> <p> <code>false</code> : The CNAME is not available.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    FullyQualifiedCNAME: z
      .intersection(
        DNSCnameSchema,
        z
          .any()
          .meta({
            description:
              'The fully qualified CNAME to reserve when <a>CreateEnvironment</a> is called with the provided prefix.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Indicates if the specified CNAME is available.',
    examples: [{ Available: true, FullyQualifiedCNAME: 'my-cname.us-west-2.elasticbeanstalk.com' }],
  })
  .meta({ ref: 'CheckDNSAvailabilityResultMessage' })

export type CheckDNSAvailabilityResultMessage = z.infer<
  typeof CheckDNSAvailabilityResultMessageSchema
>

export const EnvironmentNameSchema = z.string().min(4).max(40).meta({ ref: 'EnvironmentName' })

export type EnvironmentName = z.infer<typeof EnvironmentNameSchema>

export const EnvironmentIdSchema = z.string().meta({ ref: 'EnvironmentId' })

export type EnvironmentId = z.infer<typeof EnvironmentIdSchema>

export const ApplicationNameSchema = z.string().min(1).max(100).meta({ ref: 'ApplicationName' })

export type ApplicationName = z.infer<typeof ApplicationNameSchema>

export const VersionLabelSchema = z.string().min(1).max(100).meta({ ref: 'VersionLabel' })

export type VersionLabel = z.infer<typeof VersionLabelSchema>

export const SolutionStackNameSchema = z.string().meta({ ref: 'SolutionStackName' })

export type SolutionStackName = z.infer<typeof SolutionStackNameSchema>

export const PlatformArnSchema = z.string().meta({ ref: 'PlatformArn' })

export type PlatformArn = z.infer<typeof PlatformArnSchema>

export const ConfigurationTemplateNameSchema = z
  .string()
  .min(1)
  .max(100)
  .meta({ ref: 'ConfigurationTemplateName' })

export type ConfigurationTemplateName = z.infer<typeof ConfigurationTemplateNameSchema>

export const DescriptionSchema = z.string().max(200).meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const EndpointURLSchema = z.string().meta({ ref: 'EndpointURL' })

export type EndpointURL = z.infer<typeof EndpointURLSchema>

export const CreationDateSchema = z.iso.datetime({ offset: true }).meta({ ref: 'CreationDate' })

export type CreationDate = z.infer<typeof CreationDateSchema>

export const UpdateDateSchema = z.iso.datetime({ offset: true }).meta({ ref: 'UpdateDate' })

export type UpdateDate = z.infer<typeof UpdateDateSchema>

export const EnvironmentStatusSchema = z
  .enum([
    'Aborting',
    'Launching',
    'Updating',
    'LinkingFrom',
    'LinkingTo',
    'Ready',
    'Terminating',
    'Terminated',
  ])
  .meta({ ref: 'EnvironmentStatus' })

export type EnvironmentStatus = z.infer<typeof EnvironmentStatusSchema>

export const AbortableOperationInProgressSchema = z
  .boolean()
  .meta({ ref: 'AbortableOperationInProgress' })

export type AbortableOperationInProgress = z.infer<typeof AbortableOperationInProgressSchema>

export const EnvironmentHealthSchema = z
  .enum(['Green', 'Yellow', 'Red', 'Grey'])
  .meta({ ref: 'EnvironmentHealth' })

export type EnvironmentHealth = z.infer<typeof EnvironmentHealthSchema>

export const EnvironmentHealthStatusSchema = z
  .enum([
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
  .meta({ ref: 'EnvironmentHealthStatus' })

export type EnvironmentHealthStatus = z.infer<typeof EnvironmentHealthStatusSchema>

export const IntegerSchema = z.int().meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const ListenerSchema = z
  .object({
    Protocol: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The protocol that is used by the Listener.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The port that is used by the Listener.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the properties of a Listener for the LoadBalancer.' })
  .meta({ ref: 'Listener' })

export type Listener = z.infer<typeof ListenerSchema>

export const LoadBalancerListenersDescriptionSchema = z
  .array(ListenerSchema)
  .meta({ ref: 'LoadBalancerListenersDescription' })

export type LoadBalancerListenersDescription = z.infer<
  typeof LoadBalancerListenersDescriptionSchema
>

export const LoadBalancerDescriptionSchema = z
  .object({
    LoadBalancerName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the LoadBalancer.' }))
      .exactOptional(),
    Domain: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The domain name of the LoadBalancer.' }),
      )
      .exactOptional(),
    Listeners: z
      .intersection(
        LoadBalancerListenersDescriptionSchema,
        z.any().meta({ description: 'A list of Listeners used by the LoadBalancer.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the details of a LoadBalancer.' })
  .meta({ ref: 'LoadBalancerDescription' })

export type LoadBalancerDescription = z.infer<typeof LoadBalancerDescriptionSchema>

export const EnvironmentResourcesDescriptionSchema = z
  .object({
    LoadBalancer: z
      .intersection(
        LoadBalancerDescriptionSchema,
        z.any().meta({ description: 'Describes the LoadBalancer.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the AWS resources in use by this environment. This data is not live data.',
  })
  .meta({ ref: 'EnvironmentResourcesDescription' })

export type EnvironmentResourcesDescription = z.infer<typeof EnvironmentResourcesDescriptionSchema>

export const EnvironmentTierSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>WebServer</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>Worker</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>Standard</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>SQS/HTTP</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.</p> <note> <p>This member is deprecated. Any specific version that you set may become out of date. We recommend leaving it unspecified.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the properties of an environment tier' })
  .meta({ ref: 'EnvironmentTier' })

export type EnvironmentTier = z.infer<typeof EnvironmentTierSchema>

export const EnvironmentLinkSchema = z
  .object({
    LinkName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the link.' }))
      .exactOptional(),
    EnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the linked environment (the dependency).' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A link to another environment, defined in the environment\'s manifest. Links provide connection information in system properties that can be used to connect to another environment in the same group. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
  })
  .meta({ ref: 'EnvironmentLink' })

export type EnvironmentLink = z.infer<typeof EnvironmentLinkSchema>

export const EnvironmentLinksSchema = z
  .array(EnvironmentLinkSchema)
  .meta({ ref: 'EnvironmentLinks' })

export type EnvironmentLinks = z.infer<typeof EnvironmentLinksSchema>

export const EnvironmentArnSchema = z.string().meta({ ref: 'EnvironmentArn' })

export type EnvironmentArn = z.infer<typeof EnvironmentArnSchema>

export const OperationsRoleSchema = z.string().min(1).max(256).meta({ ref: 'OperationsRole' })

export type OperationsRole = z.infer<typeof OperationsRoleSchema>

export const EnvironmentDescriptionSchema = z
  .object({
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z.any().meta({ description: 'The name of this environment.' }),
      )
      .exactOptional(),
    EnvironmentId: z
      .intersection(
        EnvironmentIdSchema,
        z.any().meta({ description: 'The ID of this environment.' }),
      )
      .exactOptional(),
    ApplicationName: z
      .intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({ description: 'The name of the application associated with this environment.' }),
      )
      .exactOptional(),
    VersionLabel: z
      .intersection(
        VersionLabelSchema,
        z.any().meta({ description: 'The application version deployed in this environment.' }),
      )
      .exactOptional(),
    SolutionStackName: z
      .intersection(
        SolutionStackNameSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the <code>SolutionStack</code> deployed with this environment. ',
          }),
      )
      .exactOptional(),
    PlatformArn: z
      .intersection(
        PlatformArnSchema,
        z.any().meta({ description: 'The ARN of the platform version.' }),
      )
      .exactOptional(),
    TemplateName: z
      .intersection(
        ConfigurationTemplateNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the configuration template used to originally launch this environment.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'Describes this environment.' }))
      .exactOptional(),
    EndpointURL: z
      .intersection(
        EndpointURLSchema,
        z
          .any()
          .meta({
            description:
              'For load-balanced, autoscaling environments, the URL to the LoadBalancer. For single-instance environments, the IP address of the instance.',
          }),
      )
      .exactOptional(),
    CNAME: z
      .intersection(
        DNSCnameSchema,
        z.any().meta({ description: 'The URL to the CNAME for this environment.' }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        CreationDateSchema,
        z.any().meta({ description: 'The creation date for this environment.' }),
      )
      .exactOptional(),
    DateUpdated: z
      .intersection(
        UpdateDateSchema,
        z.any().meta({ description: 'The last modified date for this environment.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        EnvironmentStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current operational status of the environment:</p> <ul> <li> <p> <code>Launching</code>: Environment is in the process of initial deployment.</p> </li> <li> <p> <code>Updating</code>: Environment is in the process of updating its configuration settings or application version.</p> </li> <li> <p> <code>Ready</code>: Environment is available to have an action performed on it, such as update or terminate.</p> </li> <li> <p> <code>Terminating</code>: Environment is in the shut-down process.</p> </li> <li> <p> <code>Terminated</code>: Environment is not running.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    AbortableOperationInProgress: z
      .intersection(
        AbortableOperationInProgressSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates if there is an in-progress environment configuration update or application version deployment that you can cancel.</p> <p> <code>true:</code> There is an update in progress. </p> <p> <code>false:</code> There are no updates currently in progress. </p>',
          }),
      )
      .exactOptional(),
    Health: z
      .intersection(
        EnvironmentHealthSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the health status of the environment. AWS Elastic Beanstalk indicates the failure levels for a running environment:</p> <ul> <li> <p> <code>Red</code>: Indicates the environment is not responsive. Occurs when three or more consecutive failures occur for an environment.</p> </li> <li> <p> <code>Yellow</code>: Indicates that something is wrong. Occurs when two consecutive failures occur for an environment.</p> </li> <li> <p> <code>Green</code>: Indicates the environment is healthy and fully functional.</p> </li> <li> <p> <code>Grey</code>: Default health for a new environment. The environment is not fully launched and health checks have not started or health checks are suspended during an <code>UpdateEnvironment</code> or <code>RestartEnvironment</code> request.</p> </li> </ul> <p> Default: <code>Grey</code> </p>',
          }),
      )
      .exactOptional(),
    HealthStatus: z
      .intersection(
        EnvironmentHealthStatusSchema,
        z
          .any()
          .meta({
            description:
              'Returns the health status of the application running in your environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
          }),
      )
      .exactOptional(),
    Resources: z
      .intersection(
        EnvironmentResourcesDescriptionSchema,
        z
          .any()
          .meta({ description: 'The description of the AWS resources used by this environment.' }),
      )
      .exactOptional(),
    Tier: z
      .intersection(
        EnvironmentTierSchema,
        z.any().meta({ description: 'Describes the current tier of this environment.' }),
      )
      .exactOptional(),
    EnvironmentLinks: z
      .intersection(
        EnvironmentLinksSchema,
        z.any().meta({ description: 'A list of links to other environments in the same group.' }),
      )
      .exactOptional(),
    EnvironmentArn: z
      .intersection(
        EnvironmentArnSchema,
        z
          .any()
          .meta({
            description:
              "The environment's Amazon Resource Name (ARN), which can be used in other API requests that require an ARN.",
          }),
      )
      .exactOptional(),
    OperationsRole: z
      .intersection(
        OperationsRoleSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the environment\'s operations role. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'EnvironmentDescription' })

export type EnvironmentDescription = z.infer<typeof EnvironmentDescriptionSchema>

export const EnvironmentDescriptionsListSchema = z
  .array(EnvironmentDescriptionSchema)
  .meta({ ref: 'EnvironmentDescriptionsList' })

export type EnvironmentDescriptionsList = z.infer<typeof EnvironmentDescriptionsListSchema>

export const TokenSchema = z.string().meta({ ref: 'Token' })

export type Token = z.infer<typeof TokenSchema>

export const EnvironmentDescriptionsMessageSchema = z
  .object({
    Environments: z
      .intersection(
        EnvironmentDescriptionsListSchema,
        z.any().meta({ description: ' Returns an <a>EnvironmentDescription</a> list. ' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'In a paginated request, the token that you can pass in a subsequent request to get the next response page.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'EnvironmentDescriptionsMessage' })

export type EnvironmentDescriptionsMessage = z.infer<typeof EnvironmentDescriptionsMessageSchema>

export const TooManyEnvironmentsExceptionSchema = z
  .any()
  .meta({ ref: 'TooManyEnvironmentsException' })

export type TooManyEnvironmentsException = z.infer<typeof TooManyEnvironmentsExceptionSchema>

export const ApplicationArnSchema = z.string().meta({ ref: 'ApplicationArn' })

export type ApplicationArn = z.infer<typeof ApplicationArnSchema>

export const VersionLabelsListSchema = z
  .array(VersionLabelSchema)
  .meta({ ref: 'VersionLabelsList' })

export type VersionLabelsList = z.infer<typeof VersionLabelsListSchema>

export const ConfigurationTemplateNamesListSchema = z
  .array(ConfigurationTemplateNameSchema)
  .meta({ ref: 'ConfigurationTemplateNamesList' })

export type ConfigurationTemplateNamesList = z.infer<typeof ConfigurationTemplateNamesListSchema>

export const BoxedBooleanSchema = z.boolean().meta({ ref: 'BoxedBoolean' })

export type BoxedBoolean = z.infer<typeof BoxedBooleanSchema>

export const BoxedIntSchema = z.int().meta({ ref: 'BoxedInt' })

export type BoxedInt = z.infer<typeof BoxedIntSchema>

export const MaxCountRuleSchema = z
  .object({
    Enabled: z.intersection(
      BoxedBooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
        }),
    ),
    MaxCount: z
      .intersection(
        BoxedIntSchema,
        z
          .any()
          .meta({ description: 'Specify the maximum number of application versions to retain.' }),
      )
      .exactOptional(),
    DeleteSourceFromS3: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A lifecycle rule that deletes the oldest application version when the maximum count is exceeded.',
  })
  .meta({ ref: 'MaxCountRule' })

export type MaxCountRule = z.infer<typeof MaxCountRuleSchema>

export const MaxAgeRuleSchema = z
  .object({
    Enabled: z.intersection(
      BoxedBooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
        }),
    ),
    MaxAgeInDays: z
      .intersection(
        BoxedIntSchema,
        z
          .any()
          .meta({ description: 'Specify the number of days to retain an application versions.' }),
      )
      .exactOptional(),
    DeleteSourceFromS3: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A lifecycle rule that deletes application versions after the specified number of days.',
  })
  .meta({ ref: 'MaxAgeRule' })

export type MaxAgeRule = z.infer<typeof MaxAgeRuleSchema>

export const ApplicationVersionLifecycleConfigSchema = z
  .object({
    MaxCountRule: z
      .intersection(
        MaxCountRuleSchema,
        z
          .any()
          .meta({
            description:
              'Specify a max count rule to restrict the number of application versions that are retained for an application.',
          }),
      )
      .exactOptional(),
    MaxAgeRule: z
      .intersection(
        MaxAgeRuleSchema,
        z
          .any()
          .meta({
            description:
              'Specify a max age rule to restrict the length of time that application versions are retained for an application.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The application version lifecycle settings for an application. Defines the rules that Elastic Beanstalk applies to an application's versions in order to avoid hitting the per-region limit for application versions.</p> <p>When Elastic Beanstalk deletes an application version from its database, you can no longer deploy that version to an environment. The source bundle remains in S3 unless you configure the rule to delete it.</p>",
  })
  .meta({ ref: 'ApplicationVersionLifecycleConfig' })

export type ApplicationVersionLifecycleConfig = z.infer<
  typeof ApplicationVersionLifecycleConfigSchema
>

export const ApplicationResourceLifecycleConfigSchema = z
  .object({
    ServiceRole: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The ARN of an IAM service role that Elastic Beanstalk has permission to assume.</p> <p>The <code>ServiceRole</code> property is required the first time that you provide a <code>VersionLifecycleConfig</code> for the application in one of the supporting calls (<code>CreateApplication</code> or <code>UpdateApplicationResourceLifecycle</code>). After you provide it once, in either one of the calls, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again in subsequent <code>UpdateApplicationResourceLifecycle</code> calls. You can, however, specify it in subsequent calls to change the Service Role to another value.</p>",
          }),
      )
      .exactOptional(),
    VersionLifecycleConfig: z
      .intersection(
        ApplicationVersionLifecycleConfigSchema,
        z.any().meta({ description: 'Defines lifecycle settings for application versions.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
  })
  .meta({ ref: 'ApplicationResourceLifecycleConfig' })

export type ApplicationResourceLifecycleConfig = z.infer<
  typeof ApplicationResourceLifecycleConfigSchema
>

export const ApplicationDescriptionSchema = z
  .object({
    ApplicationArn: z
      .intersection(
        ApplicationArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the application.' }),
      )
      .exactOptional(),
    ApplicationName: z
      .intersection(
        ApplicationNameSchema,
        z.any().meta({ description: 'The name of the application.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'User-defined description of the application.' }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        CreationDateSchema,
        z.any().meta({ description: 'The date when the application was created.' }),
      )
      .exactOptional(),
    DateUpdated: z
      .intersection(
        UpdateDateSchema,
        z.any().meta({ description: 'The date when the application was last modified.' }),
      )
      .exactOptional(),
    Versions: z
      .intersection(
        VersionLabelsListSchema,
        z.any().meta({ description: 'The names of the versions for this application.' }),
      )
      .exactOptional(),
    ConfigurationTemplates: z
      .intersection(
        ConfigurationTemplateNamesListSchema,
        z
          .any()
          .meta({
            description:
              'The names of the configuration templates associated with this application.',
          }),
      )
      .exactOptional(),
    ResourceLifecycleConfig: z
      .intersection(
        ApplicationResourceLifecycleConfigSchema,
        z.any().meta({ description: 'The lifecycle settings for the application.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the properties of an application.' })
  .meta({ ref: 'ApplicationDescription' })

export type ApplicationDescription = z.infer<typeof ApplicationDescriptionSchema>

export const ApplicationDescriptionMessageSchema = z
  .object({
    Application: z
      .intersection(
        ApplicationDescriptionSchema,
        z.any().meta({ description: ' The <a>ApplicationDescription</a> of the application. ' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ApplicationDescriptionMessage' })

export type ApplicationDescriptionMessage = z.infer<typeof ApplicationDescriptionMessageSchema>

export const TagKeySchema = z.string().min(1).max(128).meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(1).max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(TagKeySchema, z.any().meta({ description: 'The key of the tag.' }))
      .exactOptional(),
    Value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a tag applied to a resource in an environment.' })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TooManyApplicationsExceptionSchema = z
  .any()
  .meta({ ref: 'TooManyApplicationsException' })

export type TooManyApplicationsException = z.infer<typeof TooManyApplicationsExceptionSchema>

export const ApplicationVersionArnSchema = z.string().meta({ ref: 'ApplicationVersionArn' })

export type ApplicationVersionArn = z.infer<typeof ApplicationVersionArnSchema>

export const SourceTypeSchema = z.enum(['Git', 'Zip']).meta({ ref: 'SourceType' })

export type SourceType = z.infer<typeof SourceTypeSchema>

export const SourceRepositorySchema = z.enum(['CodeCommit', 'S3']).meta({ ref: 'SourceRepository' })

export type SourceRepository = z.infer<typeof SourceRepositorySchema>

export const SourceLocationSchema = z
  .string()
  .regex(/.+\/.+/)
  .min(3)
  .max(255)
  .meta({ ref: 'SourceLocation' })

export type SourceLocation = z.infer<typeof SourceLocationSchema>

export const SourceBuildInformationSchema = z
  .object({
    SourceType: z.intersection(
      SourceTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of repository.</p> <ul> <li> <p> <code>Git</code> </p> </li> <li> <p> <code>Zip</code> </p> </li> </ul>',
        }),
    ),
    SourceRepository: z.intersection(
      SourceRepositorySchema,
      z
        .any()
        .meta({
          description:
            '<p>Location where the repository is stored.</p> <ul> <li> <p> <code>CodeCommit</code> </p> </li> <li> <p> <code>S3</code> </p> </li> </ul>',
        }),
    ),
    SourceLocation: z.intersection(
      SourceLocationSchema,
      z
        .any()
        .meta({
          description:
            '<p>The location of the source code, as a formatted string, depending on the value of <code>SourceRepository</code> </p> <ul> <li> <p>For <code>CodeCommit</code>, the format is the repository name and commit ID, separated by a forward slash. For example, <code>my-git-repo/265cfa0cf6af46153527f55d6503ec030551f57a</code>.</p> </li> <li> <p>For <code>S3</code>, the format is the S3 bucket name and object key, separated by a forward slash. For example, <code>my-s3-bucket/Folders/my-source-file</code>.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'Location of the source code for an application version.' })
  .meta({ ref: 'SourceBuildInformation' })

export type SourceBuildInformation = z.infer<typeof SourceBuildInformationSchema>

export const S3BucketSchema = z.string().max(255).meta({ ref: 'S3Bucket' })

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3KeySchema = z.string().max(1024).meta({ ref: 'S3Key' })

export type S3Key = z.infer<typeof S3KeySchema>

export const S3LocationSchema = z
  .object({
    S3Bucket: z
      .intersection(
        S3BucketSchema,
        z.any().meta({ description: 'The Amazon S3 bucket where the data is located.' }),
      )
      .exactOptional(),
    S3Key: z
      .intersection(
        S3KeySchema,
        z.any().meta({ description: 'The Amazon S3 key where the data is located.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The bucket and key of an item stored in Amazon S3.' })
  .meta({ ref: 'S3Location' })

export type S3Location = z.infer<typeof S3LocationSchema>

export const ApplicationVersionStatusSchema = z
  .enum(['Processed', 'Unprocessed', 'Failed', 'Processing', 'Building'])
  .meta({ ref: 'ApplicationVersionStatus' })

export type ApplicationVersionStatus = z.infer<typeof ApplicationVersionStatusSchema>

export const ApplicationVersionDescriptionSchema = z
  .object({
    ApplicationVersionArn: z
      .intersection(
        ApplicationVersionArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the application version.' }),
      )
      .exactOptional(),
    ApplicationName: z
      .intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the application to which the application version belongs.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the application version.' }),
      )
      .exactOptional(),
    VersionLabel: z
      .intersection(
        VersionLabelSchema,
        z.any().meta({ description: 'A unique identifier for the application version.' }),
      )
      .exactOptional(),
    SourceBuildInformation: z
      .intersection(
        SourceBuildInformationSchema,
        z
          .any()
          .meta({
            description:
              "If the version's source code was retrieved from AWS CodeCommit, the location of the source code for the application version.",
          }),
      )
      .exactOptional(),
    BuildArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Reference to the artifact from the AWS CodeBuild build.' }),
      )
      .exactOptional(),
    SourceBundle: z
      .intersection(
        S3LocationSchema,
        z
          .any()
          .meta({
            description:
              "The storage location of the application version's source bundle in Amazon S3.",
          }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        CreationDateSchema,
        z.any().meta({ description: 'The creation date of the application version.' }),
      )
      .exactOptional(),
    DateUpdated: z
      .intersection(
        UpdateDateSchema,
        z.any().meta({ description: 'The last modified date of the application version.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ApplicationVersionStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The processing status of the application version. Reflects the state of the application version during its creation. Many of the values are only applicable if you specified <code>True</code> for the <code>Process</code> parameter of the <code>CreateApplicationVersion</code> action. The following list describes the possible values.</p> <ul> <li> <p> <code>Unprocessed</code> – Application version wasn't pre-processed or validated. Elastic Beanstalk will validate configuration files during deployment of the application version to an environment.</p> </li> <li> <p> <code>Processing</code> – Elastic Beanstalk is currently processing the application version.</p> </li> <li> <p> <code>Building</code> – Application version is currently undergoing an AWS CodeBuild build.</p> </li> <li> <p> <code>Processed</code> – Elastic Beanstalk was successfully pre-processed and validated.</p> </li> <li> <p> <code>Failed</code> – Either the AWS CodeBuild build failed or configuration files didn't pass validation. This application version isn't usable.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the properties of an application version.' })
  .meta({ ref: 'ApplicationVersionDescription' })

export type ApplicationVersionDescription = z.infer<typeof ApplicationVersionDescriptionSchema>

export const ApplicationVersionDescriptionMessageSchema = z
  .object({
    ApplicationVersion: z
      .intersection(
        ApplicationVersionDescriptionSchema,
        z
          .any()
          .meta({
            description: ' The <a>ApplicationVersionDescription</a> of the application version. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ApplicationVersionDescriptionMessage' })

export type ApplicationVersionDescriptionMessage = z.infer<
  typeof ApplicationVersionDescriptionMessageSchema
>

export const NonEmptyStringSchema = z
  .string()
  .regex(/.*\S.*/)
  .meta({ ref: 'NonEmptyString' })

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const ComputeTypeSchema = z
  .enum(['BUILD_GENERAL1_SMALL', 'BUILD_GENERAL1_MEDIUM', 'BUILD_GENERAL1_LARGE'])
  .meta({ ref: 'ComputeType' })

export type ComputeType = z.infer<typeof ComputeTypeSchema>

export const TooManyApplicationVersionsExceptionSchema = z
  .any()
  .meta({ ref: 'TooManyApplicationVersionsException' })

export type TooManyApplicationVersionsException = z.infer<
  typeof TooManyApplicationVersionsExceptionSchema
>

export const S3LocationNotInServiceRegionExceptionSchema = z
  .any()
  .meta({ ref: 'S3LocationNotInServiceRegionException' })

export type S3LocationNotInServiceRegionException = z.infer<
  typeof S3LocationNotInServiceRegionExceptionSchema
>

export const CodeBuildNotInServiceRegionExceptionSchema = z
  .any()
  .meta({ ref: 'CodeBuildNotInServiceRegionException' })

export type CodeBuildNotInServiceRegionException = z.infer<
  typeof CodeBuildNotInServiceRegionExceptionSchema
>

export const ConfigurationDeploymentStatusSchema = z
  .enum(['deployed', 'pending', 'failed'])
  .meta({ ref: 'ConfigurationDeploymentStatus' })

export type ConfigurationDeploymentStatus = z.infer<typeof ConfigurationDeploymentStatusSchema>

export const ResourceNameSchema = z.string().min(1).max(256).meta({ ref: 'ResourceName' })

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const OptionNamespaceSchema = z.string().meta({ ref: 'OptionNamespace' })

export type OptionNamespace = z.infer<typeof OptionNamespaceSchema>

export const ConfigurationOptionNameSchema = z.string().meta({ ref: 'ConfigurationOptionName' })

export type ConfigurationOptionName = z.infer<typeof ConfigurationOptionNameSchema>

export const ConfigurationOptionValueSchema = z.string().meta({ ref: 'ConfigurationOptionValue' })

export type ConfigurationOptionValue = z.infer<typeof ConfigurationOptionValueSchema>

export const ConfigurationOptionSettingSchema = z
  .object({
    ResourceName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'A unique resource name for the option setting. Use it for a time–based scaling configuration option.',
          }),
      )
      .exactOptional(),
    Namespace: z
      .intersection(
        OptionNamespaceSchema,
        z
          .any()
          .meta({
            description: "A unique namespace that identifies the option's associated AWS resource.",
          }),
      )
      .exactOptional(),
    OptionName: z
      .intersection(
        ConfigurationOptionNameSchema,
        z.any().meta({ description: 'The name of the configuration option.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        ConfigurationOptionValueSchema,
        z.any().meta({ description: 'The current value for the configuration option.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A specification identifying an individual configuration option along with its current value. For a list of possible namespaces and option values, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/command-options.html">Option Values</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>. ',
  })
  .meta({ ref: 'ConfigurationOptionSetting' })

export type ConfigurationOptionSetting = z.infer<typeof ConfigurationOptionSettingSchema>

export const ConfigurationOptionSettingsListSchema = z
  .array(ConfigurationOptionSettingSchema)
  .meta({ ref: 'ConfigurationOptionSettingsList' })

export type ConfigurationOptionSettingsList = z.infer<typeof ConfigurationOptionSettingsListSchema>

export const ConfigurationSettingsDescriptionSchema = z
  .object({
    SolutionStackName: z
      .intersection(
        SolutionStackNameSchema,
        z
          .any()
          .meta({ description: 'The name of the solution stack this configuration set uses.' }),
      )
      .exactOptional(),
    PlatformArn: z
      .intersection(
        PlatformArnSchema,
        z.any().meta({ description: 'The ARN of the platform version.' }),
      )
      .exactOptional(),
    ApplicationName: z
      .intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the application associated with this configuration set.',
          }),
      )
      .exactOptional(),
    TemplateName: z
      .intersection(
        ConfigurationTemplateNameSchema,
        z
          .any()
          .meta({
            description:
              ' If not <code>null</code>, the name of the configuration template for this configuration set. ',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'Describes this configuration set.' }),
      )
      .exactOptional(),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              ' If not <code>null</code>, the name of the environment for this configuration set. ',
          }),
      )
      .exactOptional(),
    DeploymentStatus: z
      .intersection(
        ConfigurationDeploymentStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p> If this configuration set is associated with an environment, the <code>DeploymentStatus</code> parameter indicates the deployment status of this configuration set: </p> <ul> <li> <p> <code>null</code>: This configuration is not associated with a running environment.</p> </li> <li> <p> <code>pending</code>: This is a draft configuration that is not deployed to the associated environment but is in the process of deploying.</p> </li> <li> <p> <code>deployed</code>: This is the configuration that is currently deployed to the associated running environment.</p> </li> <li> <p> <code>failed</code>: This is a draft configuration that failed to successfully deploy.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        CreationDateSchema,
        z
          .any()
          .meta({ description: 'The date (in UTC time) when this configuration set was created.' }),
      )
      .exactOptional(),
    DateUpdated: z
      .intersection(
        UpdateDateSchema,
        z
          .any()
          .meta({
            description: 'The date (in UTC time) when this configuration set was last modified.',
          }),
      )
      .exactOptional(),
    OptionSettings: z
      .intersection(
        ConfigurationOptionSettingsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the configuration options and their values in this configuration set.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConfigurationSettingsDescription' })

export type ConfigurationSettingsDescription = z.infer<
  typeof ConfigurationSettingsDescriptionSchema
>

export const TooManyBucketsExceptionSchema = z.any().meta({ ref: 'TooManyBucketsException' })

export type TooManyBucketsException = z.infer<typeof TooManyBucketsExceptionSchema>

export const TooManyConfigurationTemplatesExceptionSchema = z
  .any()
  .meta({ ref: 'TooManyConfigurationTemplatesException' })

export type TooManyConfigurationTemplatesException = z.infer<
  typeof TooManyConfigurationTemplatesExceptionSchema
>

export const OptionSpecificationSchema = z
  .object({
    ResourceName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description: 'A unique resource name for a time-based scaling configuration option.',
          }),
      )
      .exactOptional(),
    Namespace: z
      .intersection(
        OptionNamespaceSchema,
        z
          .any()
          .meta({
            description: "A unique namespace identifying the option's associated AWS resource.",
          }),
      )
      .exactOptional(),
    OptionName: z
      .intersection(
        ConfigurationOptionNameSchema,
        z.any().meta({ description: 'The name of the configuration option.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A specification identifying an individual configuration option.' })
  .meta({ ref: 'OptionSpecification' })

export type OptionSpecification = z.infer<typeof OptionSpecificationSchema>

export const PlatformOwnerSchema = z.string().meta({ ref: 'PlatformOwner' })

export type PlatformOwner = z.infer<typeof PlatformOwnerSchema>

export const PlatformStatusSchema = z
  .enum(['Creating', 'Failed', 'Ready', 'Deleting', 'Deleted'])
  .meta({ ref: 'PlatformStatus' })

export type PlatformStatus = z.infer<typeof PlatformStatusSchema>

export const PlatformCategorySchema = z.string().meta({ ref: 'PlatformCategory' })

export type PlatformCategory = z.infer<typeof PlatformCategorySchema>

export const OperatingSystemNameSchema = z.string().meta({ ref: 'OperatingSystemName' })

export type OperatingSystemName = z.infer<typeof OperatingSystemNameSchema>

export const OperatingSystemVersionSchema = z.string().meta({ ref: 'OperatingSystemVersion' })

export type OperatingSystemVersion = z.infer<typeof OperatingSystemVersionSchema>

export const SupportedTierSchema = z.string().meta({ ref: 'SupportedTier' })

export type SupportedTier = z.infer<typeof SupportedTierSchema>

export const SupportedTierListSchema = z
  .array(SupportedTierSchema)
  .meta({ ref: 'SupportedTierList' })

export type SupportedTierList = z.infer<typeof SupportedTierListSchema>

export const SupportedAddonSchema = z.string().meta({ ref: 'SupportedAddon' })

export type SupportedAddon = z.infer<typeof SupportedAddonSchema>

export const SupportedAddonListSchema = z
  .array(SupportedAddonSchema)
  .meta({ ref: 'SupportedAddonList' })

export type SupportedAddonList = z.infer<typeof SupportedAddonListSchema>

export const PlatformLifecycleStateSchema = z.string().meta({ ref: 'PlatformLifecycleState' })

export type PlatformLifecycleState = z.infer<typeof PlatformLifecycleStateSchema>

export const PlatformVersionSchema = z.string().meta({ ref: 'PlatformVersion' })

export type PlatformVersion = z.infer<typeof PlatformVersionSchema>

export const BranchNameSchema = z.string().meta({ ref: 'BranchName' })

export type BranchName = z.infer<typeof BranchNameSchema>

export const PlatformBranchLifecycleStateSchema = z
  .string()
  .meta({ ref: 'PlatformBranchLifecycleState' })

export type PlatformBranchLifecycleState = z.infer<typeof PlatformBranchLifecycleStateSchema>

export const PlatformSummarySchema = z
  .object({
    PlatformArn: z
      .intersection(
        PlatformArnSchema,
        z.any().meta({ description: 'The ARN of the platform version.' }),
      )
      .exactOptional(),
    PlatformOwner: z
      .intersection(
        PlatformOwnerSchema,
        z
          .any()
          .meta({
            description: 'The AWS account ID of the person who created the platform version.',
          }),
      )
      .exactOptional(),
    PlatformStatus: z
      .intersection(
        PlatformStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the platform version. You can create an environment from the platform version once it is ready.',
          }),
      )
      .exactOptional(),
    PlatformCategory: z
      .intersection(
        PlatformCategorySchema,
        z.any().meta({ description: 'The category of platform version.' }),
      )
      .exactOptional(),
    OperatingSystemName: z
      .intersection(
        OperatingSystemNameSchema,
        z.any().meta({ description: 'The operating system used by the platform version.' }),
      )
      .exactOptional(),
    OperatingSystemVersion: z
      .intersection(
        OperatingSystemVersionSchema,
        z
          .any()
          .meta({
            description: 'The version of the operating system used by the platform version.',
          }),
      )
      .exactOptional(),
    SupportedTierList: z
      .intersection(
        SupportedTierListSchema,
        z.any().meta({ description: 'The tiers in which the platform version runs.' }),
      )
      .exactOptional(),
    SupportedAddonList: z
      .intersection(
        SupportedAddonListSchema,
        z.any().meta({ description: 'The additions associated with the platform version.' }),
      )
      .exactOptional(),
    PlatformLifecycleState: z
      .intersection(
        PlatformLifecycleStateSchema,
        z
          .any()
          .meta({
            description:
              "<p>The state of the platform version in its lifecycle.</p> <p>Possible values: <code>recommended</code> | empty</p> <p>If an empty value is returned, the platform version is supported but isn't the recommended one for its branch.</p>",
          }),
      )
      .exactOptional(),
    PlatformVersion: z
      .intersection(
        PlatformVersionSchema,
        z.any().meta({ description: 'The version string of the platform version.' }),
      )
      .exactOptional(),
    PlatformBranchName: z
      .intersection(
        BranchNameSchema,
        z.any().meta({ description: 'The platform branch to which the platform version belongs.' }),
      )
      .exactOptional(),
    PlatformBranchLifecycleState: z
      .intersection(
        PlatformBranchLifecycleStateSchema,
        z
          .any()
          .meta({
            description:
              "<p>The state of the platform version's branch in its lifecycle.</p> <p>Possible values: <code>beta</code> | <code>supported</code> | <code>deprecated</code> | <code>retired</code> </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a platform version.' })
  .meta({ ref: 'PlatformSummary' })

export type PlatformSummary = z.infer<typeof PlatformSummarySchema>

export const ARNSchema = z.string().meta({ ref: 'ARN' })

export type ARN = z.infer<typeof ARNSchema>

export const BuilderSchema = z
  .object({
    ARN: z
      .intersection(ARNSchema, z.any().meta({ description: 'The ARN of the builder.' }))
      .exactOptional(),
  })
  .meta({ description: 'The builder used to build the custom platform.' })
  .meta({ ref: 'Builder' })

export type Builder = z.infer<typeof BuilderSchema>

export const CreatePlatformVersionResultSchema = z
  .object({
    PlatformSummary: z
      .intersection(
        PlatformSummarySchema,
        z
          .any()
          .meta({
            description: 'Detailed information about the new version of the custom platform.',
          }),
      )
      .exactOptional(),
    Builder: z
      .intersection(
        BuilderSchema,
        z.any().meta({ description: 'The builder used to create the custom platform.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreatePlatformVersionResult' })

export type CreatePlatformVersionResult = z.infer<typeof CreatePlatformVersionResultSchema>

export const TooManyPlatformsExceptionSchema = z.any().meta({ ref: 'TooManyPlatformsException' })

export type TooManyPlatformsException = z.infer<typeof TooManyPlatformsExceptionSchema>

export const CreateStorageLocationResultMessageSchema = z
  .object({
    S3Bucket: z
      .intersection(
        S3BucketSchema,
        z.any().meta({ description: 'The name of the Amazon S3 bucket created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Results of a <a>CreateStorageLocationResult</a> call.',
    examples: [{ S3Bucket: 'elasticbeanstalk-us-west-2-0123456789012' }],
  })
  .meta({ ref: 'CreateStorageLocationResultMessage' })

export type CreateStorageLocationResultMessage = z.infer<
  typeof CreateStorageLocationResultMessageSchema
>

export const S3SubscriptionRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'S3SubscriptionRequiredException' })

export type S3SubscriptionRequiredException = z.infer<typeof S3SubscriptionRequiredExceptionSchema>

export const OperationInProgressExceptionSchema = z
  .any()
  .meta({ ref: 'OperationInProgressException' })

export type OperationInProgressException = z.infer<typeof OperationInProgressExceptionSchema>

export const SourceBundleDeletionExceptionSchema = z
  .any()
  .meta({ ref: 'SourceBundleDeletionException' })

export type SourceBundleDeletionException = z.infer<typeof SourceBundleDeletionExceptionSchema>

export const DeletePlatformVersionResultSchema = z
  .object({
    PlatformSummary: z
      .intersection(
        PlatformSummarySchema,
        z
          .any()
          .meta({ description: 'Detailed information about the version of the custom platform.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeletePlatformVersionResult' })

export type DeletePlatformVersionResult = z.infer<typeof DeletePlatformVersionResultSchema>

export const PlatformVersionStillReferencedExceptionSchema = z
  .any()
  .meta({ ref: 'PlatformVersionStillReferencedException' })

export type PlatformVersionStillReferencedException = z.infer<
  typeof PlatformVersionStillReferencedExceptionSchema
>

export const ResourceQuotaSchema = z
  .object({
    Maximum: z
      .intersection(
        BoxedIntSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of instances of this Elastic Beanstalk resource type that an AWS account can use.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The AWS Elastic Beanstalk quota information for a single resource type in an AWS account. It reflects the resource's limits for this account.",
  })
  .meta({ ref: 'ResourceQuota' })

export type ResourceQuota = z.infer<typeof ResourceQuotaSchema>

export const ResourceQuotasSchema = z
  .object({
    ApplicationQuota: z
      .intersection(
        ResourceQuotaSchema,
        z.any().meta({ description: 'The quota for applications in the AWS account.' }),
      )
      .exactOptional(),
    ApplicationVersionQuota: z
      .intersection(
        ResourceQuotaSchema,
        z.any().meta({ description: 'The quota for application versions in the AWS account.' }),
      )
      .exactOptional(),
    EnvironmentQuota: z
      .intersection(
        ResourceQuotaSchema,
        z.any().meta({ description: 'The quota for environments in the AWS account.' }),
      )
      .exactOptional(),
    ConfigurationTemplateQuota: z
      .intersection(
        ResourceQuotaSchema,
        z.any().meta({ description: 'The quota for configuration templates in the AWS account.' }),
      )
      .exactOptional(),
    CustomPlatformQuota: z
      .intersection(
        ResourceQuotaSchema,
        z.any().meta({ description: 'The quota for custom platforms in the AWS account.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A set of per-resource AWS Elastic Beanstalk quotas associated with an AWS account. They reflect Elastic Beanstalk resource limits for this account.',
  })
  .meta({ ref: 'ResourceQuotas' })

export type ResourceQuotas = z.infer<typeof ResourceQuotasSchema>

export const DescribeAccountAttributesResultSchema = z
  .object({
    ResourceQuotas: z
      .intersection(
        ResourceQuotasSchema,
        z
          .any()
          .meta({
            description:
              'The Elastic Beanstalk resource quotas associated with the calling AWS account.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAccountAttributesResult' })

export type DescribeAccountAttributesResult = z.infer<typeof DescribeAccountAttributesResultSchema>

export const ApplicationVersionDescriptionListSchema = z
  .array(ApplicationVersionDescriptionSchema)
  .meta({ ref: 'ApplicationVersionDescriptionList' })

export type ApplicationVersionDescriptionList = z.infer<
  typeof ApplicationVersionDescriptionListSchema
>

export const ApplicationVersionDescriptionsMessageSchema = z
  .object({
    ApplicationVersions: z
      .intersection(
        ApplicationVersionDescriptionListSchema,
        z
          .any()
          .meta({
            description:
              'List of <code>ApplicationVersionDescription</code> objects sorted in order of creation.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'In a paginated request, the token that you can pass in a subsequent request to get the next response page.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ApplicationVersionDescriptionsMessage' })

export type ApplicationVersionDescriptionsMessage = z.infer<
  typeof ApplicationVersionDescriptionsMessageSchema
>

export const ApplicationDescriptionListSchema = z
  .array(ApplicationDescriptionSchema)
  .meta({ ref: 'ApplicationDescriptionList' })

export type ApplicationDescriptionList = z.infer<typeof ApplicationDescriptionListSchema>

export const ApplicationDescriptionsMessageSchema = z
  .object({
    Applications: z
      .intersection(
        ApplicationDescriptionListSchema,
        z
          .any()
          .meta({
            description: 'This parameter contains a list of <a>ApplicationDescription</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ApplicationDescriptionsMessage' })

export type ApplicationDescriptionsMessage = z.infer<typeof ApplicationDescriptionsMessageSchema>

export const ConfigurationOptionDefaultValueSchema = z
  .string()
  .meta({ ref: 'ConfigurationOptionDefaultValue' })

export type ConfigurationOptionDefaultValue = z.infer<typeof ConfigurationOptionDefaultValueSchema>

export const ConfigurationOptionSeveritySchema = z
  .string()
  .meta({ ref: 'ConfigurationOptionSeverity' })

export type ConfigurationOptionSeverity = z.infer<typeof ConfigurationOptionSeveritySchema>

export const UserDefinedOptionSchema = z.boolean().meta({ ref: 'UserDefinedOption' })

export type UserDefinedOption = z.infer<typeof UserDefinedOptionSchema>

export const ConfigurationOptionValueTypeSchema = z
  .enum(['Scalar', 'List'])
  .meta({ ref: 'ConfigurationOptionValueType' })

export type ConfigurationOptionValueType = z.infer<typeof ConfigurationOptionValueTypeSchema>

export const ConfigurationOptionPossibleValueSchema = z
  .string()
  .meta({ ref: 'ConfigurationOptionPossibleValue' })

export type ConfigurationOptionPossibleValue = z.infer<
  typeof ConfigurationOptionPossibleValueSchema
>

export const ConfigurationOptionPossibleValuesSchema = z
  .array(ConfigurationOptionPossibleValueSchema)
  .meta({ ref: 'ConfigurationOptionPossibleValues' })

export type ConfigurationOptionPossibleValues = z.infer<
  typeof ConfigurationOptionPossibleValuesSchema
>

export const OptionRestrictionMinValueSchema = z.int().meta({ ref: 'OptionRestrictionMinValue' })

export type OptionRestrictionMinValue = z.infer<typeof OptionRestrictionMinValueSchema>

export const OptionRestrictionMaxValueSchema = z.int().meta({ ref: 'OptionRestrictionMaxValue' })

export type OptionRestrictionMaxValue = z.infer<typeof OptionRestrictionMaxValueSchema>

export const OptionRestrictionMaxLengthSchema = z.int().meta({ ref: 'OptionRestrictionMaxLength' })

export type OptionRestrictionMaxLength = z.infer<typeof OptionRestrictionMaxLengthSchema>

export const RegexPatternSchema = z.string().meta({ ref: 'RegexPattern' })

export type RegexPattern = z.infer<typeof RegexPatternSchema>

export const RegexLabelSchema = z.string().meta({ ref: 'RegexLabel' })

export type RegexLabel = z.infer<typeof RegexLabelSchema>

export const OptionRestrictionRegexSchema = z
  .object({
    Pattern: z
      .intersection(
        RegexPatternSchema,
        z
          .any()
          .meta({
            description:
              'The regular expression pattern that a string configuration option value with this restriction must match.',
          }),
      )
      .exactOptional(),
    Label: z
      .intersection(
        RegexLabelSchema,
        z.any().meta({ description: 'A unique name representing this regular expression.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A regular expression representing a restriction on a string configuration option value.',
  })
  .meta({ ref: 'OptionRestrictionRegex' })

export type OptionRestrictionRegex = z.infer<typeof OptionRestrictionRegexSchema>

export const ConfigurationOptionDescriptionSchema = z
  .object({
    Namespace: z
      .intersection(
        OptionNamespaceSchema,
        z
          .any()
          .meta({
            description: "A unique namespace identifying the option's associated AWS resource.",
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ConfigurationOptionNameSchema,
        z.any().meta({ description: 'The name of the configuration option.' }),
      )
      .exactOptional(),
    DefaultValue: z
      .intersection(
        ConfigurationOptionDefaultValueSchema,
        z.any().meta({ description: 'The default value for this configuration option.' }),
      )
      .exactOptional(),
    ChangeSeverity: z
      .intersection(
        ConfigurationOptionSeveritySchema,
        z
          .any()
          .meta({
            description:
              '<p>An indication of which action is required if the value for this configuration option changes:</p> <ul> <li> <p> <code>NoInterruption</code> : There is no interruption to the environment or application availability.</p> </li> <li> <p> <code>RestartEnvironment</code> : The environment is entirely restarted, all AWS resources are deleted and recreated, and the environment is unavailable during the process.</p> </li> <li> <p> <code>RestartApplicationServer</code> : The environment is available the entire time. However, a short application outage occurs when the application servers on the running Amazon EC2 instances are restarted.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    UserDefined: z
      .intersection(
        UserDefinedOptionSchema,
        z
          .any()
          .meta({
            description:
              '<p>An indication of whether the user defined this configuration option:</p> <ul> <li> <p> <code>true</code> : This configuration option was defined by the user. It is a valid choice for specifying if this as an <code>Option to Remove</code> when updating configuration settings. </p> </li> <li> <p> <code>false</code> : This configuration was not defined by the user.</p> </li> </ul> <p> Constraint: You can remove only <code>UserDefined</code> options from a configuration. </p> <p> Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    ValueType: z
      .intersection(
        ConfigurationOptionValueTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>An indication of which type of values this option has and whether it is allowable to select one or more than one of the possible values:</p> <ul> <li> <p> <code>Scalar</code> : Values for this option are a single selection from the possible values, or an unformatted string, or numeric value governed by the <code>MIN/MAX/Regex</code> constraints.</p> </li> <li> <p> <code>List</code> : Values for this option are multiple selections from the possible values.</p> </li> <li> <p> <code>Boolean</code> : Values for this option are either <code>true</code> or <code>false</code> .</p> </li> <li> <p> <code>Json</code> : Values for this option are a JSON representation of a <code>ConfigDocument</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ValueOptions: z
      .intersection(
        ConfigurationOptionPossibleValuesSchema,
        z
          .any()
          .meta({
            description:
              'If specified, values for the configuration option are selected from this list.',
          }),
      )
      .exactOptional(),
    MinValue: z
      .intersection(
        OptionRestrictionMinValueSchema,
        z
          .any()
          .meta({
            description:
              'If specified, the configuration option must be a numeric value greater than this value.',
          }),
      )
      .exactOptional(),
    MaxValue: z
      .intersection(
        OptionRestrictionMaxValueSchema,
        z
          .any()
          .meta({
            description:
              'If specified, the configuration option must be a numeric value less than this value.',
          }),
      )
      .exactOptional(),
    MaxLength: z
      .intersection(
        OptionRestrictionMaxLengthSchema,
        z
          .any()
          .meta({
            description:
              'If specified, the configuration option must be a string value no longer than this value.',
          }),
      )
      .exactOptional(),
    Regex: z
      .intersection(
        OptionRestrictionRegexSchema,
        z
          .any()
          .meta({
            description:
              'If specified, the configuration option must be a string value that satisfies this regular expression.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the possible values for a configuration option.' })
  .meta({ ref: 'ConfigurationOptionDescription' })

export type ConfigurationOptionDescription = z.infer<typeof ConfigurationOptionDescriptionSchema>

export const ConfigurationOptionDescriptionsListSchema = z
  .array(ConfigurationOptionDescriptionSchema)
  .meta({ ref: 'ConfigurationOptionDescriptionsList' })

export type ConfigurationOptionDescriptionsList = z.infer<
  typeof ConfigurationOptionDescriptionsListSchema
>

export const ConfigurationOptionsDescriptionSchema = z
  .object({
    SolutionStackName: z
      .intersection(
        SolutionStackNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the solution stack these configuration options belong to.',
          }),
      )
      .exactOptional(),
    PlatformArn: z
      .intersection(
        PlatformArnSchema,
        z.any().meta({ description: 'The ARN of the platform version.' }),
      )
      .exactOptional(),
    Options: z
      .intersection(
        ConfigurationOptionDescriptionsListSchema,
        z.any().meta({ description: ' A list of <a>ConfigurationOptionDescription</a>. ' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConfigurationOptionsDescription' })

export type ConfigurationOptionsDescription = z.infer<typeof ConfigurationOptionsDescriptionSchema>

export const ConfigurationSettingsDescriptionListSchema = z
  .array(ConfigurationSettingsDescriptionSchema)
  .meta({ ref: 'ConfigurationSettingsDescriptionList' })

export type ConfigurationSettingsDescriptionList = z.infer<
  typeof ConfigurationSettingsDescriptionListSchema
>

export const ConfigurationSettingsDescriptionsSchema = z
  .object({
    ConfigurationSettings: z
      .intersection(
        ConfigurationSettingsDescriptionListSchema,
        z.any().meta({ description: ' A list of <a>ConfigurationSettingsDescription</a>. ' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConfigurationSettingsDescriptions' })

export type ConfigurationSettingsDescriptions = z.infer<
  typeof ConfigurationSettingsDescriptionsSchema
>

export const CauseSchema = z.string().min(1).max(255).meta({ ref: 'Cause' })

export type Cause = z.infer<typeof CauseSchema>

export const CausesSchema = z.array(CauseSchema).meta({ ref: 'Causes' })

export type Causes = z.infer<typeof CausesSchema>

export const NullableIntegerSchema = z.int().meta({ ref: 'NullableInteger' })

export type NullableInteger = z.infer<typeof NullableIntegerSchema>

export const RequestCountSchema = z.int().meta({ ref: 'RequestCount' })

export type RequestCount = z.infer<typeof RequestCountSchema>

export const StatusCodesSchema = z
  .object({
    Status2xx: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of requests over the last 10 seconds that resulted in a 2xx (200, 201, etc.) status code.',
          }),
      )
      .exactOptional(),
    Status3xx: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of requests over the last 10 seconds that resulted in a 3xx (300, 301, etc.) status code.',
          }),
      )
      .exactOptional(),
    Status4xx: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of requests over the last 10 seconds that resulted in a 4xx (400, 401, etc.) status code.',
          }),
      )
      .exactOptional(),
    Status5xx: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of requests over the last 10 seconds that resulted in a 5xx (500, 501, etc.) status code.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the percentage of requests over the last 10 seconds that resulted in each type of status code response. For more information, see <a href="http://www.w3.org/Protocols/rfc2616/rfc2616-sec10.html">Status Code Definitions</a>.',
  })
  .meta({ ref: 'StatusCodes' })

export type StatusCodes = z.infer<typeof StatusCodesSchema>

export const NullableDoubleSchema = z.number().meta({ ref: 'NullableDouble' })

export type NullableDouble = z.infer<typeof NullableDoubleSchema>

export const LatencySchema = z
  .object({
    P999: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The average latency for the slowest 0.1 percent of requests over the last 10 seconds.',
          }),
      )
      .exactOptional(),
    P99: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The average latency for the slowest 1 percent of requests over the last 10 seconds.',
          }),
      )
      .exactOptional(),
    P95: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The average latency for the slowest 5 percent of requests over the last 10 seconds.',
          }),
      )
      .exactOptional(),
    P90: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The average latency for the slowest 10 percent of requests over the last 10 seconds.',
          }),
      )
      .exactOptional(),
    P85: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The average latency for the slowest 15 percent of requests over the last 10 seconds.',
          }),
      )
      .exactOptional(),
    P75: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The average latency for the slowest 25 percent of requests over the last 10 seconds.',
          }),
      )
      .exactOptional(),
    P50: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The average latency for the slowest 50 percent of requests over the last 10 seconds.',
          }),
      )
      .exactOptional(),
    P10: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The average latency for the slowest 90 percent of requests over the last 10 seconds.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the average latency for the slowest X percent of requests over the last 10 seconds.',
  })
  .meta({ ref: 'Latency' })

export type Latency = z.infer<typeof LatencySchema>

export const ApplicationMetricsSchema = z
  .object({
    Duration: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time that the metrics cover (usually 10 seconds). For example, you might have 5 requests (<code>request_count</code>) within the most recent time slice of 10 seconds (<code>duration</code>).',
          }),
      )
      .exactOptional(),
    RequestCount: z
      .intersection(
        RequestCountSchema,
        z
          .any()
          .meta({
            description:
              'Average number of requests handled by the web server per second over the last 10 seconds.',
          }),
      )
      .exactOptional(),
    StatusCodes: z
      .intersection(
        StatusCodesSchema,
        z
          .any()
          .meta({
            description:
              'Represents the percentage of requests over the last 10 seconds that resulted in each type of status code response.',
          }),
      )
      .exactOptional(),
    Latency: z
      .intersection(
        LatencySchema,
        z
          .any()
          .meta({
            description:
              'Represents the average latency for the slowest X percent of requests over the last 10 seconds. Latencies are in seconds with one millisecond resolution.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Application request metrics for an AWS Elastic Beanstalk environment.' })
  .meta({ ref: 'ApplicationMetrics' })

export type ApplicationMetrics = z.infer<typeof ApplicationMetricsSchema>

export const InstanceHealthSummarySchema = z
  .object({
    NoData: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              ' <b>Grey.</b> AWS Elastic Beanstalk and the health agent are reporting no data on an instance.',
          }),
      )
      .exactOptional(),
    Unknown: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              ' <b>Grey.</b> AWS Elastic Beanstalk and the health agent are reporting an insufficient amount of data on an instance.',
          }),
      )
      .exactOptional(),
    Pending: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              ' <b>Grey.</b> An operation is in progress on an instance within the command timeout.',
          }),
      )
      .exactOptional(),
    Ok: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              ' <b>Green.</b> An instance is passing health checks and the health agent is not reporting any problems.',
          }),
      )
      .exactOptional(),
    Info: z
      .intersection(
        NullableIntegerSchema,
        z.any().meta({ description: ' <b>Green.</b> An operation is in progress on an instance.' }),
      )
      .exactOptional(),
    Warning: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              ' <b>Yellow.</b> The health agent is reporting a moderate number of request failures or other issues for an instance or environment.',
          }),
      )
      .exactOptional(),
    Degraded: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              ' <b>Red.</b> The health agent is reporting a high number of request failures or other issues for an instance or environment.',
          }),
      )
      .exactOptional(),
    Severe: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              ' <b>Red.</b> The health agent is reporting a very high number of request failures or other issues for an instance or environment.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents summary information about the health of an instance. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
  })
  .meta({ ref: 'InstanceHealthSummary' })

export type InstanceHealthSummary = z.infer<typeof InstanceHealthSummarySchema>

export const RefreshedAtSchema = z.iso.datetime({ offset: true }).meta({ ref: 'RefreshedAt' })

export type RefreshedAt = z.infer<typeof RefreshedAtSchema>

export const DescribeEnvironmentHealthResultSchema = z
  .object({
    EnvironmentName: z
      .intersection(EnvironmentNameSchema, z.any().meta({ description: "The environment's name." }))
      .exactOptional(),
    HealthStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">health status</a> of the environment. For example, <code>Ok</code>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        EnvironmentHealthSchema,
        z
          .any()
          .meta({
            description:
              "The environment's operational status. <code>Ready</code>, <code>Launching</code>, <code>Updating</code>, <code>Terminating</code>, or <code>Terminated</code>.",
          }),
      )
      .exactOptional(),
    Color: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">health color</a> of the environment.',
          }),
      )
      .exactOptional(),
    Causes: z
      .intersection(
        CausesSchema,
        z
          .any()
          .meta({
            description:
              "Descriptions of the data that contributed to the environment's current health status.",
          }),
      )
      .exactOptional(),
    ApplicationMetrics: z
      .intersection(
        ApplicationMetricsSchema,
        z.any().meta({ description: 'Application request metrics for the environment.' }),
      )
      .exactOptional(),
    InstancesHealth: z
      .intersection(
        InstanceHealthSummarySchema,
        z
          .any()
          .meta({
            description: 'Summary health information for the instances in the environment.',
          }),
      )
      .exactOptional(),
    RefreshedAt: z
      .intersection(
        RefreshedAtSchema,
        z
          .any()
          .meta({ description: 'The date and time that the health information was retrieved.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DescribeEnvironmentHealthResult' })

export type DescribeEnvironmentHealthResult = z.infer<typeof DescribeEnvironmentHealthResultSchema>

export const EnvironmentHealthAttributeSchema = z
  .enum([
    'Status',
    'Color',
    'Causes',
    'ApplicationMetrics',
    'InstancesHealth',
    'All',
    'HealthStatus',
    'RefreshedAt',
  ])
  .meta({ ref: 'EnvironmentHealthAttribute' })

export type EnvironmentHealthAttribute = z.infer<typeof EnvironmentHealthAttributeSchema>

export const InvalidRequestExceptionSchema = z.any().meta({ ref: 'InvalidRequestException' })

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const FailureTypeSchema = z
  .enum([
    'UpdateCancelled',
    'CancellationFailed',
    'RollbackFailed',
    'RollbackSuccessful',
    'InternalFailure',
    'InvalidEnvironmentState',
    'PermissionsError',
  ])
  .meta({ ref: 'FailureType' })

export type FailureType = z.infer<typeof FailureTypeSchema>

export const ActionHistoryStatusSchema = z
  .enum(['Completed', 'Failed', 'Unknown'])
  .meta({ ref: 'ActionHistoryStatus' })

export type ActionHistoryStatus = z.infer<typeof ActionHistoryStatusSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ManagedActionHistoryItemSchema = z
  .object({
    ActionId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A unique identifier for the managed action.' }),
      )
      .exactOptional(),
    ActionType: z
      .intersection(
        ActionTypeSchema,
        z.any().meta({ description: 'The type of the managed action.' }),
      )
      .exactOptional(),
    ActionDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description of the managed action.' }),
      )
      .exactOptional(),
    FailureType: z
      .intersection(
        FailureTypeSchema,
        z.any().meta({ description: 'If the action failed, the type of failure.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ActionHistoryStatusSchema,
        z.any().meta({ description: 'The status of the action.' }),
      )
      .exactOptional(),
    FailureDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the action failed, a description of the failure.' }),
      )
      .exactOptional(),
    ExecutedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the action started executing.' }),
      )
      .exactOptional(),
    FinishedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the action finished executing.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The record of a completed or failed managed action.' })
  .meta({ ref: 'ManagedActionHistoryItem' })

export type ManagedActionHistoryItem = z.infer<typeof ManagedActionHistoryItemSchema>

export const ManagedActionHistoryItemsSchema = z
  .array(ManagedActionHistoryItemSchema)
  .min(1)
  .max(100)
  .meta({ ref: 'ManagedActionHistoryItems' })

export type ManagedActionHistoryItems = z.infer<typeof ManagedActionHistoryItemsSchema>

export const DescribeEnvironmentManagedActionHistoryResultSchema = z
  .object({
    ManagedActionHistoryItems: z
      .intersection(
        ManagedActionHistoryItemsSchema,
        z.any().meta({ description: 'A list of completed and failed managed actions.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A pagination token that you pass to <a>DescribeEnvironmentManagedActionHistory</a> to get the next page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A result message containing a list of completed and failed managed actions.',
  })
  .meta({ ref: 'DescribeEnvironmentManagedActionHistoryResult' })

export type DescribeEnvironmentManagedActionHistoryResult = z.infer<
  typeof DescribeEnvironmentManagedActionHistoryResultSchema
>

export const ActionStatusSchema = z
  .enum(['Scheduled', 'Pending', 'Running', 'Unknown'])
  .meta({ ref: 'ActionStatus' })

export type ActionStatus = z.infer<typeof ActionStatusSchema>

export const ManagedActionSchema = z
  .object({
    ActionId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A unique identifier for the managed action.' }),
      )
      .exactOptional(),
    ActionDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description of the managed action.' }),
      )
      .exactOptional(),
    ActionType: z
      .intersection(ActionTypeSchema, z.any().meta({ description: 'The type of managed action.' }))
      .exactOptional(),
    Status: z
      .intersection(
        ActionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the managed action. If the action is <code>Scheduled</code>, you can apply it immediately with <a>ApplyEnvironmentManagedAction</a>.',
          }),
      )
      .exactOptional(),
    WindowStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The start time of the maintenance window in which the managed action will execute.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The record of an upcoming or in-progress managed action.' })
  .meta({ ref: 'ManagedAction' })

export type ManagedAction = z.infer<typeof ManagedActionSchema>

export const ManagedActionsSchema = z
  .array(ManagedActionSchema)
  .min(1)
  .max(100)
  .meta({ ref: 'ManagedActions' })

export type ManagedActions = z.infer<typeof ManagedActionsSchema>

export const DescribeEnvironmentManagedActionsResultSchema = z
  .object({
    ManagedActions: z
      .intersection(
        ManagedActionsSchema,
        z.any().meta({ description: 'A list of upcoming and in-progress managed actions.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The result message containing a list of managed actions.' })
  .meta({ ref: 'DescribeEnvironmentManagedActionsResult' })

export type DescribeEnvironmentManagedActionsResult = z.infer<
  typeof DescribeEnvironmentManagedActionsResultSchema
>

export const ResourceIdSchema = z.string().meta({ ref: 'ResourceId' })

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const AutoScalingGroupSchema = z
  .object({
    Name: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The name of the <code>AutoScalingGroup</code> . ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Auto Scaling launch configuration.' })
  .meta({ ref: 'AutoScalingGroup' })

export type AutoScalingGroup = z.infer<typeof AutoScalingGroupSchema>

export const AutoScalingGroupListSchema = z
  .array(AutoScalingGroupSchema)
  .meta({ ref: 'AutoScalingGroupList' })

export type AutoScalingGroupList = z.infer<typeof AutoScalingGroupListSchema>

export const InstanceSchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The ID of the Amazon EC2 instance.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The description of an Amazon EC2 instance.' })
  .meta({ ref: 'Instance' })

export type Instance = z.infer<typeof InstanceSchema>

export const InstanceListSchema = z.array(InstanceSchema).meta({ ref: 'InstanceList' })

export type InstanceList = z.infer<typeof InstanceListSchema>

export const LaunchConfigurationSchema = z
  .object({
    Name: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The name of the launch configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Auto Scaling launch configuration.' })
  .meta({ ref: 'LaunchConfiguration' })

export type LaunchConfiguration = z.infer<typeof LaunchConfigurationSchema>

export const LaunchConfigurationListSchema = z
  .array(LaunchConfigurationSchema)
  .meta({ ref: 'LaunchConfigurationList' })

export type LaunchConfigurationList = z.infer<typeof LaunchConfigurationListSchema>

export const LaunchTemplateSchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The ID of the launch template.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Amazon EC2 launch template.' })
  .meta({ ref: 'LaunchTemplate' })

export type LaunchTemplate = z.infer<typeof LaunchTemplateSchema>

export const LaunchTemplateListSchema = z
  .array(LaunchTemplateSchema)
  .meta({ ref: 'LaunchTemplateList' })

export type LaunchTemplateList = z.infer<typeof LaunchTemplateListSchema>

export const LoadBalancerSchema = z
  .object({
    Name: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The name of the LoadBalancer.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a LoadBalancer.' })
  .meta({ ref: 'LoadBalancer' })

export type LoadBalancer = z.infer<typeof LoadBalancerSchema>

export const LoadBalancerListSchema = z.array(LoadBalancerSchema).meta({ ref: 'LoadBalancerList' })

export type LoadBalancerList = z.infer<typeof LoadBalancerListSchema>

export const TriggerSchema = z
  .object({
    Name: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The name of the trigger.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a trigger.' })
  .meta({ ref: 'Trigger' })

export type Trigger = z.infer<typeof TriggerSchema>

export const TriggerListSchema = z.array(TriggerSchema).meta({ ref: 'TriggerList' })

export type TriggerList = z.infer<typeof TriggerListSchema>

export const QueueSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the queue.' }))
      .exactOptional(),
    URL: z
      .intersection(StringSchema, z.any().meta({ description: 'The URL of the queue.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a queue.' })
  .meta({ ref: 'Queue' })

export type Queue = z.infer<typeof QueueSchema>

export const QueueListSchema = z.array(QueueSchema).meta({ ref: 'QueueList' })

export type QueueList = z.infer<typeof QueueListSchema>

export const EnvironmentResourceDescriptionSchema = z
  .object({
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z.any().meta({ description: 'The name of the environment.' }),
      )
      .exactOptional(),
    AutoScalingGroups: z
      .intersection(
        AutoScalingGroupListSchema,
        z
          .any()
          .meta({ description: ' The <code>AutoScalingGroups</code> used by this environment. ' }),
      )
      .exactOptional(),
    Instances: z
      .intersection(
        InstanceListSchema,
        z.any().meta({ description: 'The Amazon EC2 instances used by this environment.' }),
      )
      .exactOptional(),
    LaunchConfigurations: z
      .intersection(
        LaunchConfigurationListSchema,
        z
          .any()
          .meta({
            description: 'The Auto Scaling launch configurations in use by this environment.',
          }),
      )
      .exactOptional(),
    LaunchTemplates: z
      .intersection(
        LaunchTemplateListSchema,
        z
          .any()
          .meta({ description: 'The Amazon EC2 launch templates in use by this environment.' }),
      )
      .exactOptional(),
    LoadBalancers: z
      .intersection(
        LoadBalancerListSchema,
        z.any().meta({ description: 'The LoadBalancers in use by this environment.' }),
      )
      .exactOptional(),
    Triggers: z
      .intersection(
        TriggerListSchema,
        z
          .any()
          .meta({
            description: 'The <code>AutoScaling</code> triggers in use by this environment. ',
          }),
      )
      .exactOptional(),
    Queues: z
      .intersection(
        QueueListSchema,
        z.any().meta({ description: 'The queues used by this environment.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the AWS resources in use by this environment. This data is live.',
  })
  .meta({ ref: 'EnvironmentResourceDescription' })

export type EnvironmentResourceDescription = z.infer<typeof EnvironmentResourceDescriptionSchema>

export const EnvironmentResourceDescriptionsMessageSchema = z
  .object({
    EnvironmentResources: z
      .intersection(
        EnvironmentResourceDescriptionSchema,
        z.any().meta({ description: ' A list of <a>EnvironmentResourceDescription</a>. ' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'EnvironmentResourceDescriptionsMessage' })

export type EnvironmentResourceDescriptionsMessage = z.infer<
  typeof EnvironmentResourceDescriptionsMessageSchema
>

export const EventDateSchema = z.iso.datetime({ offset: true }).meta({ ref: 'EventDate' })

export type EventDate = z.infer<typeof EventDateSchema>

export const EventMessageSchema = z.string().meta({ ref: 'EventMessage' })

export type EventMessage = z.infer<typeof EventMessageSchema>

export const RequestIdSchema = z.string().meta({ ref: 'RequestId' })

export type RequestId = z.infer<typeof RequestIdSchema>

export const EventSeveritySchema = z
  .enum(['TRACE', 'DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL'])
  .meta({ ref: 'EventSeverity' })

export type EventSeverity = z.infer<typeof EventSeveritySchema>

export const EventDescriptionSchema = z
  .object({
    EventDate: z
      .intersection(
        EventDateSchema,
        z.any().meta({ description: 'The date when the event occurred.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(EventMessageSchema, z.any().meta({ description: 'The event message.' }))
      .exactOptional(),
    ApplicationName: z
      .intersection(
        ApplicationNameSchema,
        z.any().meta({ description: 'The application associated with the event.' }),
      )
      .exactOptional(),
    VersionLabel: z
      .intersection(
        VersionLabelSchema,
        z
          .any()
          .meta({
            description:
              'The release label for the application version associated with this event.',
          }),
      )
      .exactOptional(),
    TemplateName: z
      .intersection(
        ConfigurationTemplateNameSchema,
        z.any().meta({ description: 'The name of the configuration associated with this event.' }),
      )
      .exactOptional(),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z.any().meta({ description: 'The name of the environment associated with this event.' }),
      )
      .exactOptional(),
    PlatformArn: z
      .intersection(
        PlatformArnSchema,
        z.any().meta({ description: 'The ARN of the platform version.' }),
      )
      .exactOptional(),
    RequestId: z
      .intersection(
        RequestIdSchema,
        z.any().meta({ description: 'The web service request ID for the activity of this event.' }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        EventSeveritySchema,
        z.any().meta({ description: 'The severity level of this event.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an event.' })
  .meta({ ref: 'EventDescription' })

export type EventDescription = z.infer<typeof EventDescriptionSchema>

export const EventDescriptionListSchema = z
  .array(EventDescriptionSchema)
  .meta({ ref: 'EventDescriptionList' })

export type EventDescriptionList = z.infer<typeof EventDescriptionListSchema>

export const EventDescriptionsMessageSchema = z
  .object({
    Events: z
      .intersection(
        EventDescriptionListSchema,
        z.any().meta({ description: ' A list of <a>EventDescription</a>. ' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              ' If returned, this indicates that there are more results to obtain. Use this token in the next <a>DescribeEvents</a> call to get the next batch of events. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'EventDescriptionsMessage' })

export type EventDescriptionsMessage = z.infer<typeof EventDescriptionsMessageSchema>

export const InstanceIdSchema = z.string().min(1).max(255).meta({ ref: 'InstanceId' })

export type InstanceId = z.infer<typeof InstanceIdSchema>

export const LaunchedAtSchema = z.iso.datetime({ offset: true }).meta({ ref: 'LaunchedAt' })

export type LaunchedAt = z.infer<typeof LaunchedAtSchema>

export const CPUUtilizationSchema = z
  .object({
    User: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'Percentage of time that the CPU has spent in the <code>User</code> state over the last 10 seconds.',
          }),
      )
      .exactOptional(),
    Nice: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>Nice</code> state over the last 10 seconds.</p>',
          }),
      )
      .exactOptional(),
    System: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>System</code> state over the last 10 seconds.</p>',
          }),
      )
      .exactOptional(),
    Idle: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'Percentage of time that the CPU has spent in the <code>Idle</code> state over the last 10 seconds.',
          }),
      )
      .exactOptional(),
    IOWait: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>I/O Wait</code> state over the last 10 seconds.</p>',
          }),
      )
      .exactOptional(),
    IRQ: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>IRQ</code> state over the last 10 seconds.</p>',
          }),
      )
      .exactOptional(),
    SoftIRQ: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>SoftIRQ</code> state over the last 10 seconds.</p>',
          }),
      )
      .exactOptional(),
    Privileged: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>Available on Windows environments only.</p> <p>Percentage of time that the CPU has spent in the <code>Privileged</code> state over the last 10 seconds.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CPU utilization metrics for an instance.' })
  .meta({ ref: 'CPUUtilization' })

export type CPUUtilization = z.infer<typeof CPUUtilizationSchema>

export const LoadAverageValueSchema = z.number().meta({ ref: 'LoadAverageValue' })

export type LoadAverageValue = z.infer<typeof LoadAverageValueSchema>

export const LoadAverageSchema = z.array(LoadAverageValueSchema).meta({ ref: 'LoadAverage' })

export type LoadAverage = z.infer<typeof LoadAverageSchema>

export const SystemStatusSchema = z
  .object({
    CPUUtilization: z
      .intersection(
        CPUUtilizationSchema,
        z.any().meta({ description: 'CPU utilization metrics for the instance.' }),
      )
      .exactOptional(),
    LoadAverage: z
      .intersection(
        LoadAverageSchema,
        z
          .any()
          .meta({
            description:
              'Load average in the last 1-minute, 5-minute, and 15-minute periods. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-metrics.html#health-enhanced-metrics-os">Operating System Metrics</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CPU utilization and load average metrics for an Amazon EC2 instance.' })
  .meta({ ref: 'SystemStatus' })

export type SystemStatus = z.infer<typeof SystemStatusSchema>

export const NullableLongSchema = z.int().meta({ ref: 'NullableLong' })

export type NullableLong = z.infer<typeof NullableLongSchema>

export const DeploymentTimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'DeploymentTimestamp' })

export type DeploymentTimestamp = z.infer<typeof DeploymentTimestampSchema>

export const DeploymentSchema = z
  .object({
    VersionLabel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The version label of the application version in the deployment.' }),
      )
      .exactOptional(),
    DeploymentId: z
      .intersection(
        NullableLongSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the deployment. This number increases by one each time that you deploy source code or change instance configuration settings.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the deployment:</p> <ul> <li> <p> <code>In Progress</code> : The deployment is in progress.</p> </li> <li> <p> <code>Deployed</code> : The deployment succeeded.</p> </li> <li> <p> <code>Failed</code> : The deployment failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DeploymentTime: z
      .intersection(
        DeploymentTimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>For in-progress deployments, the time that the deployment started.</p> <p>For completed deployments, the time that the deployment ended.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an application version deployment.' })
  .meta({ ref: 'Deployment' })

export type Deployment = z.infer<typeof DeploymentSchema>

export const SingleInstanceHealthSchema = z
  .object({
    InstanceId: z
      .intersection(
        InstanceIdSchema,
        z.any().meta({ description: 'The ID of the Amazon EC2 instance.' }),
      )
      .exactOptional(),
    HealthStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Returns the health status of the specified instance. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
          }),
      )
      .exactOptional(),
    Color: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Represents the color indicator that gives you information about the health of the EC2 instance. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
          }),
      )
      .exactOptional(),
    Causes: z
      .intersection(
        CausesSchema,
        z
          .any()
          .meta({
            description:
              'Represents the causes, which provide more information about the current health status.',
          }),
      )
      .exactOptional(),
    LaunchedAt: z
      .intersection(
        LaunchedAtSchema,
        z.any().meta({ description: 'The time at which the EC2 instance was launched.' }),
      )
      .exactOptional(),
    ApplicationMetrics: z
      .intersection(
        ApplicationMetricsSchema,
        z.any().meta({ description: 'Request metrics from your application.' }),
      )
      .exactOptional(),
    System: z
      .intersection(
        SystemStatusSchema,
        z.any().meta({ description: 'Operating system metrics from the instance.' }),
      )
      .exactOptional(),
    Deployment: z
      .intersection(
        DeploymentSchema,
        z
          .any()
          .meta({ description: 'Information about the most recent deployment to an instance.' }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The availability zone in which the instance runs.' }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(StringSchema, z.any().meta({ description: "The instance's type." }))
      .exactOptional(),
  })
  .meta({
    description:
      'Detailed health information about an Amazon EC2 instance in your Elastic Beanstalk environment.',
  })
  .meta({ ref: 'SingleInstanceHealth' })

export type SingleInstanceHealth = z.infer<typeof SingleInstanceHealthSchema>

export const InstanceHealthListSchema = z
  .array(SingleInstanceHealthSchema)
  .meta({ ref: 'InstanceHealthList' })

export type InstanceHealthList = z.infer<typeof InstanceHealthListSchema>

export const NextTokenSchema = z.string().min(1).max(100).meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeInstancesHealthResultSchema = z
  .object({
    InstanceHealthList: z
      .intersection(
        InstanceHealthListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Detailed health information about each instance.</p> <p>The output differs slightly between Linux and Windows environments. There is a difference in the members that are supported under the <code>&lt;CPUUtilization&gt;</code> type.</p>',
          }),
      )
      .exactOptional(),
    RefreshedAt: z
      .intersection(
        RefreshedAtSchema,
        z
          .any()
          .meta({ description: 'The date and time that the health information was retrieved.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({ description: 'Pagination token for the next page of results, if available.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DescribeInstancesHealthResult' })

export type DescribeInstancesHealthResult = z.infer<typeof DescribeInstancesHealthResultSchema>

export const InstancesHealthAttributeSchema = z
  .enum([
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
  .meta({ ref: 'InstancesHealthAttribute' })

export type InstancesHealthAttribute = z.infer<typeof InstancesHealthAttributeSchema>

export const PlatformNameSchema = z.string().meta({ ref: 'PlatformName' })

export type PlatformName = z.infer<typeof PlatformNameSchema>

export const MaintainerSchema = z.string().meta({ ref: 'Maintainer' })

export type Maintainer = z.infer<typeof MaintainerSchema>

export const PlatformProgrammingLanguageSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the programming language.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the programming language.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A programming language supported by the platform.' })
  .meta({ ref: 'PlatformProgrammingLanguage' })

export type PlatformProgrammingLanguage = z.infer<typeof PlatformProgrammingLanguageSchema>

export const PlatformProgrammingLanguagesSchema = z
  .array(PlatformProgrammingLanguageSchema)
  .meta({ ref: 'PlatformProgrammingLanguages' })

export type PlatformProgrammingLanguages = z.infer<typeof PlatformProgrammingLanguagesSchema>

export const PlatformFrameworkSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the framework.' }))
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'The version of the framework.' }))
      .exactOptional(),
  })
  .meta({ description: 'A framework supported by the platform.' })
  .meta({ ref: 'PlatformFramework' })

export type PlatformFramework = z.infer<typeof PlatformFrameworkSchema>

export const PlatformFrameworksSchema = z
  .array(PlatformFrameworkSchema)
  .meta({ ref: 'PlatformFrameworks' })

export type PlatformFrameworks = z.infer<typeof PlatformFrameworksSchema>

export const VirtualizationTypeSchema = z.string().meta({ ref: 'VirtualizationType' })

export type VirtualizationType = z.infer<typeof VirtualizationTypeSchema>

export const ImageIdSchema = z.string().meta({ ref: 'ImageId' })

export type ImageId = z.infer<typeof ImageIdSchema>

export const CustomAmiSchema = z
  .object({
    VirtualizationType: z
      .intersection(
        VirtualizationTypeSchema,
        z.any().meta({ description: 'The type of virtualization used to create the custom AMI.' }),
      )
      .exactOptional(),
    ImageId: z
      .intersection(
        ImageIdSchema,
        z.any().meta({ description: 'THe ID of the image used to create the custom AMI.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A custom AMI available to platforms.' })
  .meta({ ref: 'CustomAmi' })

export type CustomAmi = z.infer<typeof CustomAmiSchema>

export const CustomAmiListSchema = z.array(CustomAmiSchema).meta({ ref: 'CustomAmiList' })

export type CustomAmiList = z.infer<typeof CustomAmiListSchema>

export const PlatformDescriptionSchema = z
  .object({
    PlatformArn: z
      .intersection(
        PlatformArnSchema,
        z.any().meta({ description: 'The ARN of the platform version.' }),
      )
      .exactOptional(),
    PlatformOwner: z
      .intersection(
        PlatformOwnerSchema,
        z
          .any()
          .meta({
            description: 'The AWS account ID of the person who created the platform version.',
          }),
      )
      .exactOptional(),
    PlatformName: z
      .intersection(
        PlatformNameSchema,
        z.any().meta({ description: 'The name of the platform version.' }),
      )
      .exactOptional(),
    PlatformVersion: z
      .intersection(
        PlatformVersionSchema,
        z.any().meta({ description: 'The version of the platform version.' }),
      )
      .exactOptional(),
    SolutionStackName: z
      .intersection(
        SolutionStackNameSchema,
        z
          .any()
          .meta({ description: 'The name of the solution stack used by the platform version.' }),
      )
      .exactOptional(),
    PlatformStatus: z
      .intersection(
        PlatformStatusSchema,
        z.any().meta({ description: 'The status of the platform version.' }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        CreationDateSchema,
        z.any().meta({ description: 'The date when the platform version was created.' }),
      )
      .exactOptional(),
    DateUpdated: z
      .intersection(
        UpdateDateSchema,
        z.any().meta({ description: 'The date when the platform version was last updated.' }),
      )
      .exactOptional(),
    PlatformCategory: z
      .intersection(
        PlatformCategorySchema,
        z.any().meta({ description: 'The category of the platform version.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the platform version.' }),
      )
      .exactOptional(),
    Maintainer: z
      .intersection(
        MaintainerSchema,
        z.any().meta({ description: 'Information about the maintainer of the platform version.' }),
      )
      .exactOptional(),
    OperatingSystemName: z
      .intersection(
        OperatingSystemNameSchema,
        z.any().meta({ description: 'The operating system used by the platform version.' }),
      )
      .exactOptional(),
    OperatingSystemVersion: z
      .intersection(
        OperatingSystemVersionSchema,
        z
          .any()
          .meta({
            description: 'The version of the operating system used by the platform version.',
          }),
      )
      .exactOptional(),
    ProgrammingLanguages: z
      .intersection(
        PlatformProgrammingLanguagesSchema,
        z
          .any()
          .meta({ description: 'The programming languages supported by the platform version.' }),
      )
      .exactOptional(),
    Frameworks: z
      .intersection(
        PlatformFrameworksSchema,
        z.any().meta({ description: 'The frameworks supported by the platform version.' }),
      )
      .exactOptional(),
    CustomAmiList: z
      .intersection(
        CustomAmiListSchema,
        z.any().meta({ description: 'The custom AMIs supported by the platform version.' }),
      )
      .exactOptional(),
    SupportedTierList: z
      .intersection(
        SupportedTierListSchema,
        z.any().meta({ description: 'The tiers supported by the platform version.' }),
      )
      .exactOptional(),
    SupportedAddonList: z
      .intersection(
        SupportedAddonListSchema,
        z.any().meta({ description: 'The additions supported by the platform version.' }),
      )
      .exactOptional(),
    PlatformLifecycleState: z
      .intersection(
        PlatformLifecycleStateSchema,
        z
          .any()
          .meta({
            description:
              "<p>The state of the platform version in its lifecycle.</p> <p>Possible values: <code>Recommended</code> | <code>null</code> </p> <p>If a null value is returned, the platform version isn't the recommended one for its branch. Each platform branch has a single recommended platform version, typically the most recent one.</p>",
          }),
      )
      .exactOptional(),
    PlatformBranchName: z
      .intersection(
        BranchNameSchema,
        z.any().meta({ description: 'The platform branch to which the platform version belongs.' }),
      )
      .exactOptional(),
    PlatformBranchLifecycleState: z
      .intersection(
        PlatformBranchLifecycleStateSchema,
        z
          .any()
          .meta({
            description:
              "<p>The state of the platform version's branch in its lifecycle.</p> <p>Possible values: <code>Beta</code> | <code>Supported</code> | <code>Deprecated</code> | <code>Retired</code> </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about a platform version.' })
  .meta({ ref: 'PlatformDescription' })

export type PlatformDescription = z.infer<typeof PlatformDescriptionSchema>

export const DescribePlatformVersionResultSchema = z
  .object({
    PlatformDescription: z
      .intersection(
        PlatformDescriptionSchema,
        z.any().meta({ description: 'Detailed information about the platform version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribePlatformVersionResult' })

export type DescribePlatformVersionResult = z.infer<typeof DescribePlatformVersionResultSchema>

export const AvailableSolutionStackNamesListSchema = z
  .array(SolutionStackNameSchema)
  .meta({ ref: 'AvailableSolutionStackNamesList' })

export type AvailableSolutionStackNamesList = z.infer<typeof AvailableSolutionStackNamesListSchema>

export const FileTypeExtensionSchema = z.string().min(1).max(100).meta({ ref: 'FileTypeExtension' })

export type FileTypeExtension = z.infer<typeof FileTypeExtensionSchema>

export const SolutionStackFileTypeListSchema = z
  .array(FileTypeExtensionSchema)
  .meta({ ref: 'SolutionStackFileTypeList' })

export type SolutionStackFileTypeList = z.infer<typeof SolutionStackFileTypeListSchema>

export const SolutionStackDescriptionSchema = z
  .object({
    SolutionStackName: z
      .intersection(
        SolutionStackNameSchema,
        z.any().meta({ description: 'The name of the solution stack.' }),
      )
      .exactOptional(),
    PermittedFileTypes: z
      .intersection(
        SolutionStackFileTypeListSchema,
        z.any().meta({ description: 'The permitted file types allowed for a solution stack.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the solution stack.' })
  .meta({ ref: 'SolutionStackDescription' })

export type SolutionStackDescription = z.infer<typeof SolutionStackDescriptionSchema>

export const AvailableSolutionStackDetailsListSchema = z
  .array(SolutionStackDescriptionSchema)
  .meta({ ref: 'AvailableSolutionStackDetailsList' })

export type AvailableSolutionStackDetailsList = z.infer<
  typeof AvailableSolutionStackDetailsListSchema
>

export const ListAvailableSolutionStacksResultMessageSchema = z
  .object({
    SolutionStacks: z
      .intersection(
        AvailableSolutionStackNamesListSchema,
        z.any().meta({ description: 'A list of available solution stacks.' }),
      )
      .exactOptional(),
    SolutionStackDetails: z
      .intersection(
        AvailableSolutionStackDetailsListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of available solution stacks and their <a>SolutionStackDescription</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ListAvailableSolutionStacksResultMessage' })

export type ListAvailableSolutionStacksResultMessage = z.infer<
  typeof ListAvailableSolutionStacksResultMessageSchema
>

export const BranchOrderSchema = z.int().meta({ ref: 'BranchOrder' })

export type BranchOrder = z.infer<typeof BranchOrderSchema>

export const PlatformBranchSummarySchema = z
  .object({
    PlatformName: z
      .intersection(
        PlatformNameSchema,
        z
          .any()
          .meta({ description: 'The name of the platform to which this platform branch belongs.' }),
      )
      .exactOptional(),
    BranchName: z
      .intersection(
        BranchNameSchema,
        z.any().meta({ description: 'The name of the platform branch.' }),
      )
      .exactOptional(),
    LifecycleState: z
      .intersection(
        PlatformBranchLifecycleStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The support life cycle state of the platform branch.</p> <p>Possible values: <code>beta</code> | <code>supported</code> | <code>deprecated</code> | <code>retired</code> </p>',
          }),
      )
      .exactOptional(),
    BranchOrder: z
      .intersection(
        BranchOrderSchema,
        z
          .any()
          .meta({
            description:
              '<p>An ordinal number that designates the order in which platform branches have been added to a platform. This can be helpful, for example, if your code calls the <code>ListPlatformBranches</code> action and then displays a list of platform branches.</p> <p>A larger <code>BranchOrder</code> value designates a newer platform branch within the platform.</p>',
          }),
      )
      .exactOptional(),
    SupportedTierList: z
      .intersection(
        SupportedTierListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The environment tiers that platform versions in this branch support.</p> <p>Possible values: <code>WebServer/Standard</code> | <code>Worker/SQS/HTTP</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a platform branch.' })
  .meta({ ref: 'PlatformBranchSummary' })

export type PlatformBranchSummary = z.infer<typeof PlatformBranchSummarySchema>

export const PlatformBranchSummaryListSchema = z
  .array(PlatformBranchSummarySchema)
  .meta({ ref: 'PlatformBranchSummaryList' })

export type PlatformBranchSummaryList = z.infer<typeof PlatformBranchSummaryListSchema>

export const ListPlatformBranchesResultSchema = z
  .object({
    PlatformBranchSummaryList: z
      .intersection(
        PlatformBranchSummaryListSchema,
        z.any().meta({ description: 'Summary information about the platform branches.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              "In a paginated request, if this value isn't <code>null</code>, it's the token that you can pass in a subsequent request to get the next response page.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPlatformBranchesResult' })

export type ListPlatformBranchesResult = z.infer<typeof ListPlatformBranchesResultSchema>

export const SearchFilterAttributeSchema = z.string().meta({ ref: 'SearchFilterAttribute' })

export type SearchFilterAttribute = z.infer<typeof SearchFilterAttributeSchema>

export const SearchFilterOperatorSchema = z.string().meta({ ref: 'SearchFilterOperator' })

export type SearchFilterOperator = z.infer<typeof SearchFilterOperatorSchema>

export const SearchFilterValueSchema = z.string().meta({ ref: 'SearchFilterValue' })

export type SearchFilterValue = z.infer<typeof SearchFilterValueSchema>

export const SearchFilterValuesSchema = z
  .array(SearchFilterValueSchema)
  .meta({ ref: 'SearchFilterValues' })

export type SearchFilterValues = z.infer<typeof SearchFilterValuesSchema>

export const SearchFilterSchema = z
  .object({
    Attribute: z
      .intersection(
        SearchFilterAttributeSchema,
        z
          .any()
          .meta({
            description:
              'The result attribute to which the filter values are applied. Valid values vary by API action.',
          }),
      )
      .exactOptional(),
    Operator: z
      .intersection(
        SearchFilterOperatorSchema,
        z
          .any()
          .meta({
            description:
              'The operator to apply to the <code>Attribute</code> with each of the <code>Values</code>. Valid values vary by <code>Attribute</code>.',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        SearchFilterValuesSchema,
        z
          .any()
          .meta({
            description:
              'The list of values applied to the <code>Attribute</code> and <code>Operator</code> attributes. Number of values and valid values vary by <code>Attribute</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Describes criteria to restrict a list of results.</p> <p>For operators that apply a single value to the attribute, the filter is evaluated as follows: <code>Attribute Operator Values[1]</code> </p> <p>Some operators, e.g. <code>in</code>, can apply multiple values. In this case, the filter is evaluated as a logical union (OR) of applications of the operator to the attribute with each one of the values: <code>(Attribute Operator Values[1]) OR (Attribute Operator Values[2]) OR ...</code> </p> <p>The valid values for attributes of <code>SearchFilter</code> depend on the API action. For valid values, see the reference page for the API action you're calling that takes a <code>SearchFilter</code> parameter.</p>",
  })
  .meta({ ref: 'SearchFilter' })

export type SearchFilter = z.infer<typeof SearchFilterSchema>

export const PlatformSummaryListSchema = z
  .array(PlatformSummarySchema)
  .meta({ ref: 'PlatformSummaryList' })

export type PlatformSummaryList = z.infer<typeof PlatformSummaryListSchema>

export const ListPlatformVersionsResultSchema = z
  .object({
    PlatformSummaryList: z
      .intersection(
        PlatformSummaryListSchema,
        z.any().meta({ description: 'Summary information about the platform versions.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              "In a paginated request, if this value isn't <code>null</code>, it's the token that you can pass in a subsequent request to get the next response page.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPlatformVersionsResult' })

export type ListPlatformVersionsResult = z.infer<typeof ListPlatformVersionsResultSchema>

export const PlatformFilterTypeSchema = z.string().meta({ ref: 'PlatformFilterType' })

export type PlatformFilterType = z.infer<typeof PlatformFilterTypeSchema>

export const PlatformFilterOperatorSchema = z.string().meta({ ref: 'PlatformFilterOperator' })

export type PlatformFilterOperator = z.infer<typeof PlatformFilterOperatorSchema>

export const PlatformFilterValueSchema = z.string().meta({ ref: 'PlatformFilterValue' })

export type PlatformFilterValue = z.infer<typeof PlatformFilterValueSchema>

export const PlatformFilterValueListSchema = z
  .array(PlatformFilterValueSchema)
  .meta({ ref: 'PlatformFilterValueList' })

export type PlatformFilterValueList = z.infer<typeof PlatformFilterValueListSchema>

export const PlatformFilterSchema = z
  .object({
    Type: z
      .intersection(
        PlatformFilterTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The platform version attribute to which the filter values are applied.</p> <p>Valid values: <code>PlatformName</code> | <code>PlatformVersion</code> | <code>PlatformStatus</code> | <code>PlatformBranchName</code> | <code>PlatformLifecycleState</code> | <code>PlatformOwner</code> | <code>SupportedTier</code> | <code>SupportedAddon</code> | <code>ProgrammingLanguageName</code> | <code>OperatingSystemName</code> </p>',
          }),
      )
      .exactOptional(),
    Operator: z
      .intersection(
        PlatformFilterOperatorSchema,
        z
          .any()
          .meta({
            description:
              '<p>The operator to apply to the <code>Type</code> with each of the <code>Values</code>.</p> <p>Valid values: <code>=</code> | <code>!=</code> | <code>&lt;</code> | <code>&lt;=</code> | <code>&gt;</code> | <code>&gt;=</code> | <code>contains</code> | <code>begins_with</code> | <code>ends_with</code> </p>',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        PlatformFilterValueListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The list of values applied to the filtering platform version attribute. Only one value is supported for all current operators.</p> <p>The following list shows valid filter values for some filter attributes.</p> <ul> <li> <p> <code>PlatformStatus</code>: <code>Creating</code> | <code>Failed</code> | <code>Ready</code> | <code>Deleting</code> | <code>Deleted</code> </p> </li> <li> <p> <code>PlatformLifecycleState</code>: <code>recommended</code> </p> </li> <li> <p> <code>SupportedTier</code>: <code>WebServer/Standard</code> | <code>Worker/SQS/HTTP</code> </p> </li> <li> <p> <code>SupportedAddon</code>: <code>Log/S3</code> | <code>Monitoring/Healthd</code> | <code>WorkerDaemon/SQSD</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes criteria to restrict the results when listing platform versions.</p> <p>The filter is evaluated as follows: <code>Type Operator Values[1]</code> </p>',
  })
  .meta({ ref: 'PlatformFilter' })

export type PlatformFilter = z.infer<typeof PlatformFilterSchema>

export const ResourceArnSchema = z.string().meta({ ref: 'ResourceArn' })

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const TagListSchema = z.array(TagSchema).meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const ResourceTagsDescriptionMessageSchema = z
  .object({
    ResourceArn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource for which a tag list was requested.',
          }),
      )
      .exactOptional(),
    ResourceTags: z
      .intersection(TagListSchema, z.any().meta({ description: 'A list of tag key-value pairs.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ResourceTagsDescriptionMessage' })

export type ResourceTagsDescriptionMessage = z.infer<typeof ResourceTagsDescriptionMessageSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourceTypeNotSupportedExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceTypeNotSupportedException' })

export type ResourceTypeNotSupportedException = z.infer<
  typeof ResourceTypeNotSupportedExceptionSchema
>

export const EnvironmentInfoTypeSchema = z
  .enum(['tail', 'bundle'])
  .meta({ ref: 'EnvironmentInfoType' })

export type EnvironmentInfoType = z.infer<typeof EnvironmentInfoTypeSchema>

export const Ec2InstanceIdSchema = z.string().meta({ ref: 'Ec2InstanceId' })

export type Ec2InstanceId = z.infer<typeof Ec2InstanceIdSchema>

export const SampleTimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'SampleTimestamp' })

export type SampleTimestamp = z.infer<typeof SampleTimestampSchema>

export const MessageSchema = z.string().meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const EnvironmentInfoDescriptionSchema = z
  .object({
    InfoType: z
      .intersection(
        EnvironmentInfoTypeSchema,
        z.any().meta({ description: 'The type of information retrieved.' }),
      )
      .exactOptional(),
    Ec2InstanceId: z
      .intersection(
        Ec2InstanceIdSchema,
        z.any().meta({ description: 'The Amazon EC2 Instance ID for this information.' }),
      )
      .exactOptional(),
    SampleTimestamp: z
      .intersection(
        SampleTimestampSchema,
        z.any().meta({ description: 'The time stamp when this information was retrieved.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The retrieved information. Currently contains a presigned Amazon S3 URL. The files are deleted after 15 minutes.</p> <p>Anyone in possession of this URL can access the files before they are deleted. Make the URL available only to trusted parties.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The information retrieved from the Amazon EC2 instances.' })
  .meta({ ref: 'EnvironmentInfoDescription' })

export type EnvironmentInfoDescription = z.infer<typeof EnvironmentInfoDescriptionSchema>

export const EnvironmentInfoDescriptionListSchema = z
  .array(EnvironmentInfoDescriptionSchema)
  .meta({ ref: 'EnvironmentInfoDescriptionList' })

export type EnvironmentInfoDescriptionList = z.infer<typeof EnvironmentInfoDescriptionListSchema>

export const RetrieveEnvironmentInfoResultMessageSchema = z
  .object({
    EnvironmentInfo: z
      .intersection(
        EnvironmentInfoDescriptionListSchema,
        z
          .any()
          .meta({ description: ' The <a>EnvironmentInfoDescription</a> of the environment. ' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RetrieveEnvironmentInfoResultMessage' })

export type RetrieveEnvironmentInfoResultMessage = z.infer<
  typeof RetrieveEnvironmentInfoResultMessageSchema
>

export const ApplicationResourceLifecycleDescriptionMessageSchema = z
  .object({
    ApplicationName: z
      .intersection(
        ApplicationNameSchema,
        z.any().meta({ description: 'The name of the application.' }),
      )
      .exactOptional(),
    ResourceLifecycleConfig: z
      .intersection(
        ApplicationResourceLifecycleConfigSchema,
        z.any().meta({ description: 'The lifecycle configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ApplicationResourceLifecycleDescriptionMessage' })

export type ApplicationResourceLifecycleDescriptionMessage = z.infer<
  typeof ApplicationResourceLifecycleDescriptionMessageSchema
>

export const TooManyTagsExceptionSchema = z.any().meta({ ref: 'TooManyTagsException' })

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const ValidationMessageStringSchema = z.string().meta({ ref: 'ValidationMessageString' })

export type ValidationMessageString = z.infer<typeof ValidationMessageStringSchema>

export const ValidationSeveritySchema = z
  .enum(['error', 'warning'])
  .meta({ ref: 'ValidationSeverity' })

export type ValidationSeverity = z.infer<typeof ValidationSeveritySchema>

export const ValidationMessageSchema = z
  .object({
    Message: z
      .intersection(
        ValidationMessageStringSchema,
        z.any().meta({ description: 'A message describing the error or warning.' }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        ValidationSeveritySchema,
        z
          .any()
          .meta({
            description:
              '<p>An indication of the severity of this message:</p> <ul> <li> <p> <code>error</code>: This message indicates that this is not a valid setting for an option.</p> </li> <li> <p> <code>warning</code>: This message is providing information you should take into account.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Namespace: z
      .intersection(
        OptionNamespaceSchema,
        z.any().meta({ description: 'The namespace to which the option belongs.' }),
      )
      .exactOptional(),
    OptionName: z
      .intersection(
        ConfigurationOptionNameSchema,
        z.any().meta({ description: 'The name of the option.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An error or warning for a desired configuration option value.' })
  .meta({ ref: 'ValidationMessage' })

export type ValidationMessage = z.infer<typeof ValidationMessageSchema>

export const ValidationMessagesListSchema = z
  .array(ValidationMessageSchema)
  .meta({ ref: 'ValidationMessagesList' })

export type ValidationMessagesList = z.infer<typeof ValidationMessagesListSchema>

export const ConfigurationSettingsValidationMessagesSchema = z
  .object({
    Messages: z
      .intersection(
        ValidationMessagesListSchema,
        z.any().meta({ description: ' A list of <a>ValidationMessage</a>. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides a list of validation messages.', examples: [{ Messages: [] }] })
  .meta({ ref: 'ConfigurationSettingsValidationMessages' })

export type ConfigurationSettingsValidationMessages = z.infer<
  typeof ConfigurationSettingsValidationMessagesSchema
>

export const AbortEnvironmentUpdateMessageSchema = z
  .object({
    EnvironmentId: z
      .intersection(
        EnvironmentIdSchema,
        z
          .any()
          .meta({
            description:
              'This specifies the ID of the environment with the in-progress update that you want to cancel.',
          }),
      )
      .exactOptional(),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              'This specifies the name of the environment with the in-progress update that you want to cancel.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'AbortEnvironmentUpdateMessage' })

export type AbortEnvironmentUpdateMessage = z.infer<typeof AbortEnvironmentUpdateMessageSchema>

export const ApplicationNamesListSchema = z
  .array(ApplicationNameSchema)
  .meta({ ref: 'ApplicationNamesList' })

export type ApplicationNamesList = z.infer<typeof ApplicationNamesListSchema>

export const ApplicationVersionProccessSchema = z
  .boolean()
  .meta({ ref: 'ApplicationVersionProccess' })

export type ApplicationVersionProccess = z.infer<typeof ApplicationVersionProccessSchema>

export const ApplyEnvironmentManagedActionRequestSchema = z
  .object({
    EnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the target environment.' }),
      )
      .exactOptional(),
    EnvironmentId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The environment ID of the target environment.' }),
      )
      .exactOptional(),
    ActionId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The action ID of the scheduled managed action to execute.' }),
    ),
  })
  .meta({ description: 'Request to execute a scheduled managed action immediately.' })
  .meta({ ref: 'ApplyEnvironmentManagedActionRequest' })

export type ApplyEnvironmentManagedActionRequest = z.infer<
  typeof ApplyEnvironmentManagedActionRequestSchema
>

export const AssociateEnvironmentOperationsRoleMessageSchema = z
  .object({
    EnvironmentName: z.intersection(
      EnvironmentNameSchema,
      z
        .any()
        .meta({ description: 'The name of the environment to which to set the operations role.' }),
    ),
    OperationsRole: z.intersection(
      OperationsRoleSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon Resource Name (ARN) of an existing IAM role to be used as the environment's operations role.",
        }),
    ),
  })
  .meta({ description: 'Request to add or change the operations role used by an environment.' })
  .meta({ ref: 'AssociateEnvironmentOperationsRoleMessage' })

export type AssociateEnvironmentOperationsRoleMessage = z.infer<
  typeof AssociateEnvironmentOperationsRoleMessageSchema
>

export const AutoCreateApplicationSchema = z.boolean().meta({ ref: 'AutoCreateApplication' })

export type AutoCreateApplication = z.infer<typeof AutoCreateApplicationSchema>

export const BuildConfigurationSchema = z
  .object({
    ArtifactName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the artifact of the CodeBuild build. If provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>-<i>artifact-name</i>.zip. If not provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>.zip. ',
          }),
      )
      .exactOptional(),
    CodeBuildServiceRole: z.intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that enables AWS CodeBuild to interact with dependent AWS services on behalf of the AWS account.',
        }),
    ),
    ComputeType: z
      .intersection(
        ComputeTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the compute resources the build project will use.</p> <ul> <li> <p> <code>BUILD_GENERAL1_SMALL: Use up to 3 GB memory and 2 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_MEDIUM: Use up to 7 GB memory and 4 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_LARGE: Use up to 15 GB memory and 8 vCPUs for builds</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Image: z.intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The ID of the Docker image to use for this build project.' }),
    ),
    TimeoutInMinutes: z
      .intersection(
        BoxedIntSchema,
        z
          .any()
          .meta({
            description:
              'How long in minutes, from 5 to 480 (8 hours), for AWS CodeBuild to wait until timing out any related build that does not get marked as completed. The default is 60 minutes.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for an AWS CodeBuild build.' })
  .meta({ ref: 'BuildConfiguration' })

export type BuildConfiguration = z.infer<typeof BuildConfigurationSchema>

export const DNSCnamePrefixSchema = z.string().min(4).max(63).meta({ ref: 'DNSCnamePrefix' })

export type DNSCnamePrefix = z.infer<typeof DNSCnamePrefixSchema>

export const CheckDNSAvailabilityMessageSchema = z
  .object({
    CNAMEPrefix: z.intersection(
      DNSCnamePrefixSchema,
      z.any().meta({ description: 'The prefix used when this CNAME is reserved.' }),
    ),
  })
  .meta({ description: 'Results message indicating whether a CNAME is available.' })
  .meta({ ref: 'CheckDNSAvailabilityMessage' })

export type CheckDNSAvailabilityMessage = z.infer<typeof CheckDNSAvailabilityMessageSchema>

export const GroupNameSchema = z.string().min(1).max(19).meta({ ref: 'GroupName' })

export type GroupName = z.infer<typeof GroupNameSchema>

export const VersionLabelsSchema = z.array(VersionLabelSchema).meta({ ref: 'VersionLabels' })

export type VersionLabels = z.infer<typeof VersionLabelsSchema>

export const ComposeEnvironmentsMessageSchema = z
  .object({
    ApplicationName: z
      .intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the application to which the specified source bundles belong.',
          }),
      )
      .exactOptional(),
    GroupName: z
      .intersection(
        GroupNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the group to which the target environments belong. Specify a group name only if the environment name defined in each target environment\'s manifest ends with a + (plus) character. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
          }),
      )
      .exactOptional(),
    VersionLabels: z
      .intersection(
        VersionLabelsSchema,
        z
          .any()
          .meta({
            description:
              'A list of version labels, specifying one or more application source bundles that belong to the target application. Each source bundle must include an environment manifest that specifies the name of the environment and the name of the solution stack to use, and optionally can specify environment links to create.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to create or update a group of environments.' })
  .meta({ ref: 'ComposeEnvironmentsMessage' })

export type ComposeEnvironmentsMessage = z.infer<typeof ComposeEnvironmentsMessageSchema>

export const TagsSchema = z.array(TagSchema).meta({ ref: 'Tags' })

export type Tags = z.infer<typeof TagsSchema>

export const CreateApplicationMessageSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({ description: 'The name of the application. Must be unique within your account.' }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'Your description of the application.' }),
      )
      .exactOptional(),
    ResourceLifecycleConfig: z
      .intersection(
        ApplicationResourceLifecycleConfigSchema,
        z
          .any()
          .meta({
            description:
              'Specifies an application resource lifecycle configuration to prevent your application from accumulating too many versions.',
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
              "<p>Specifies the tags applied to the application.</p> <p>Elastic Beanstalk applies these tags only to the application. Environments that you create in the application don't inherit the tags.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to create an application.' })
  .meta({ ref: 'CreateApplicationMessage' })

export type CreateApplicationMessage = z.infer<typeof CreateApplicationMessageSchema>

export const CreateApplicationVersionMessageSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the application. If no application is found with this name, and <code>AutoCreateApplication</code> is <code>false</code>, returns an <code>InvalidParameterValue</code> error. ',
        }),
    ),
    VersionLabel: z.intersection(
      VersionLabelSchema,
      z
        .any()
        .meta({
          description:
            '<p>A label identifying this version.</p> <p>Constraint: Must be unique per application. If an application version already exists with this label for the specified application, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. </p>',
        }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of this application version.' }),
      )
      .exactOptional(),
    SourceBuildInformation: z
      .intersection(
        SourceBuildInformationSchema,
        z
          .any()
          .meta({
            description:
              'Specify a commit in an AWS CodeCommit Git repository to use as the source code for the application version.',
          }),
      )
      .exactOptional(),
    SourceBundle: z
      .intersection(
        S3LocationSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon S3 bucket and key that identify the location of the source bundle for this version.</p> <note> <p>The Amazon S3 bucket must be in the same region as the environment.</p> </note> <p>Specify a source bundle in S3 or a commit in an AWS CodeCommit repository (with <code>SourceBuildInformation</code>), but not both. If neither <code>SourceBundle</code> nor <code>SourceBuildInformation</code> are provided, Elastic Beanstalk uses a sample application.</p>',
          }),
      )
      .exactOptional(),
    BuildConfiguration: z
      .intersection(
        BuildConfigurationSchema,
        z.any().meta({ description: 'Settings for an AWS CodeBuild build.' }),
      )
      .exactOptional(),
    AutoCreateApplication: z
      .intersection(
        AutoCreateApplicationSchema,
        z
          .any()
          .meta({
            description:
              "Set to <code>true</code> to create an application with the specified name if it doesn't already exist.",
          }),
      )
      .exactOptional(),
    Process: z
      .intersection(
        ApplicationVersionProccessSchema,
        z
          .any()
          .meta({
            description:
              "<p>Pre-processes and validates the environment manifest (<code>env.yaml</code>) and configuration files (<code>*.config</code> files in the <code>.ebextensions</code> folder) in the source bundle. Validating configuration files can identify issues prior to deploying the application version to an environment.</p> <p>You must turn processing on for application versions that you create using AWS CodeBuild or AWS CodeCommit. For application versions built from a source bundle in Amazon S3, processing is optional.</p> <note> <p>The <code>Process</code> option validates Elastic Beanstalk configuration files. It doesn't validate your application's configuration files, like proxy server or Docker configuration.</p> </note>",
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
              "<p>Specifies the tags applied to the application version.</p> <p>Elastic Beanstalk applies these tags only to the application version. Environments that use the application version don't inherit the tags.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CreateApplicationVersionMessage' })

export type CreateApplicationVersionMessage = z.infer<typeof CreateApplicationVersionMessageSchema>

export const SourceConfigurationSchema = z
  .object({
    ApplicationName: z
      .intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({ description: 'The name of the application associated with the configuration.' }),
      )
      .exactOptional(),
    TemplateName: z
      .intersection(
        ConfigurationTemplateNameSchema,
        z.any().meta({ description: 'The name of the configuration template.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A specification for an environment configuration.' })
  .meta({ ref: 'SourceConfiguration' })

export type SourceConfiguration = z.infer<typeof SourceConfigurationSchema>

export const CreateConfigurationTemplateMessageSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Elastic Beanstalk application to associate with this configuration template.',
        }),
    ),
    TemplateName: z.intersection(
      ConfigurationTemplateNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the configuration template.</p> <p>Constraint: This name must be unique per application.</p>',
        }),
    ),
    SolutionStackName: z
      .intersection(
        SolutionStackNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of an Elastic Beanstalk solution stack (platform version) that this configuration uses. For example, <code>64bit Amazon Linux 2013.09 running Tomcat 7 Java 7</code>. A solution stack specifies the operating system, runtime, and application server for a configuration template. It also determines the set of configuration options as well as the possible and default values. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/concepts.platforms.html">Supported Platforms</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.</p> <p>You must specify <code>SolutionStackName</code> if you don\'t specify <code>PlatformArn</code>, <code>EnvironmentId</code>, or <code>SourceConfiguration</code>.</p> <p>Use the <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/api/API_ListAvailableSolutionStacks.html"> <code>ListAvailableSolutionStacks</code> </a> API to obtain a list of available solution stacks.</p>',
          }),
      )
      .exactOptional(),
    PlatformArn: z
      .intersection(
        PlatformArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the custom platform. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/custom-platforms.html"> Custom Platforms</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.</p> <note> <p>If you specify <code>PlatformArn</code>, then don\'t specify <code>SolutionStackName</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    SourceConfiguration: z
      .intersection(
        SourceConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "<p>An Elastic Beanstalk configuration template to base this one on. If specified, Elastic Beanstalk uses the configuration values from the specified configuration template to create a new configuration.</p> <p>Values specified in <code>OptionSettings</code> override any values obtained from the <code>SourceConfiguration</code>.</p> <p>You must specify <code>SourceConfiguration</code> if you don't specify <code>PlatformArn</code>, <code>EnvironmentId</code>, or <code>SolutionStackName</code>.</p> <p>Constraint: If both solution stack name and source configuration are specified, the solution stack of the source configuration template must match the specified solution stack name.</p>",
          }),
      )
      .exactOptional(),
    EnvironmentId: z
      .intersection(
        EnvironmentIdSchema,
        z
          .any()
          .meta({
            description:
              "The ID of an environment whose settings you want to use to create the configuration template. You must specify <code>EnvironmentId</code> if you don't specify <code>PlatformArn</code>, <code>SolutionStackName</code>, or <code>SourceConfiguration</code>.",
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'An optional description for this configuration.' }),
      )
      .exactOptional(),
    OptionSettings: z
      .intersection(
        ConfigurationOptionSettingsListSchema,
        z
          .any()
          .meta({
            description:
              'Option values for the Elastic Beanstalk configuration, such as the instance type. If specified, these values override the values obtained from the solution stack or the source configuration template. For a complete list of Elastic Beanstalk configuration options, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/command-options.html">Option Values</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Specifies the tags applied to the configuration template.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to create a configuration template.' })
  .meta({ ref: 'CreateConfigurationTemplateMessage' })

export type CreateConfigurationTemplateMessage = z.infer<
  typeof CreateConfigurationTemplateMessageSchema
>

export const OptionsSpecifierListSchema = z
  .array(OptionSpecificationSchema)
  .meta({ ref: 'OptionsSpecifierList' })

export type OptionsSpecifierList = z.infer<typeof OptionsSpecifierListSchema>

export const CreateEnvironmentMessageSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the application that is associated with this environment.',
        }),
    ),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>A unique name for the environment.</p> <p>Constraint: Must be from 4 to 40 characters in length. The name can contain only letters, numbers, and hyphens. It can't start or end with a hyphen. This name must be unique within a region in your account. If the specified name already exists in the region, Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. </p> <p>If you don't specify the <code>CNAMEPrefix</code> parameter, the environment name becomes part of the CNAME, and therefore part of the visible URL for your application.</p>",
          }),
      )
      .exactOptional(),
    GroupName: z
      .intersection(
        GroupNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the group to which the target environment belongs. Specify a group name only if the environment\'s name is specified in an environment manifest and not with the environment name parameter. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'Your description for this environment.' }),
      )
      .exactOptional(),
    CNAMEPrefix: z
      .intersection(
        DNSCnamePrefixSchema,
        z
          .any()
          .meta({
            description:
              'If specified, the environment attempts to use this value as the prefix for the CNAME in your Elastic Beanstalk environment URL. If not specified, the CNAME is generated automatically by appending a random alphanumeric string to the environment name.',
          }),
      )
      .exactOptional(),
    Tier: z
      .intersection(
        EnvironmentTierSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the tier to use in creating this environment. The environment tier that you choose determines whether Elastic Beanstalk provisions resources to support a web application that handles HTTP(S) requests or a web application that handles background-processing tasks.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({ description: 'Specifies the tags applied to resources in the environment.' }),
      )
      .exactOptional(),
    VersionLabel: z
      .intersection(
        VersionLabelSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the application version to deploy.</p> <p>Default: If not specified, Elastic Beanstalk attempts to deploy the sample application.</p>',
          }),
      )
      .exactOptional(),
    TemplateName: z
      .intersection(
        ConfigurationTemplateNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the Elastic Beanstalk configuration template to use with the environment.</p> <note> <p>If you specify <code>TemplateName</code>, then don't specify <code>SolutionStackName</code>.</p> </note>",
          }),
      )
      .exactOptional(),
    SolutionStackName: z
      .intersection(
        SolutionStackNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of an Elastic Beanstalk solution stack (platform version) to use with the environment. If specified, Elastic Beanstalk sets the configuration values to the default values associated with the specified solution stack. For a list of current solution stacks, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/platforms/platforms-supported.html">Elastic Beanstalk Supported Platforms</a> in the <i>AWS Elastic Beanstalk Platforms</i> guide.</p> <note> <p>If you specify <code>SolutionStackName</code>, don\'t specify <code>PlatformArn</code> or <code>TemplateName</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    PlatformArn: z
      .intersection(
        PlatformArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the custom platform to use with the environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/custom-platforms.html">Custom Platforms</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.</p> <note> <p>If you specify <code>PlatformArn</code>, don\'t specify <code>SolutionStackName</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    OptionSettings: z
      .intersection(
        ConfigurationOptionSettingsListSchema,
        z
          .any()
          .meta({
            description:
              'If specified, AWS Elastic Beanstalk sets the specified configuration options to the requested value in the configuration set for the new environment. These override the values obtained from the solution stack or the configuration template.',
          }),
      )
      .exactOptional(),
    OptionsToRemove: z
      .intersection(
        OptionsSpecifierListSchema,
        z
          .any()
          .meta({
            description:
              'A list of custom user-defined configuration options to remove from the configuration set for this new environment.',
          }),
      )
      .exactOptional(),
    OperationsRole: z
      .intersection(
        OperationsRoleSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an existing IAM role to be used as the environment\'s operations role. If specified, Elastic Beanstalk uses the operations role for permissions to downstream services during this call and during subsequent calls acting on this environment. To specify an operations role, you must have the <code>iam:PassRole</code> permission for the role. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CreateEnvironmentMessage' })

export type CreateEnvironmentMessage = z.infer<typeof CreateEnvironmentMessageSchema>

export const CreatePlatformVersionRequestSchema = z
  .object({
    PlatformName: z.intersection(
      PlatformNameSchema,
      z.any().meta({ description: 'The name of your custom platform.' }),
    ),
    PlatformVersion: z.intersection(
      PlatformVersionSchema,
      z.any().meta({ description: 'The number, such as 1.0.2, for the new platform version.' }),
    ),
    PlatformDefinitionBundle: z.intersection(
      S3LocationSchema,
      z
        .any()
        .meta({ description: 'The location of the platform definition archive in Amazon S3.' }),
    ),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z.any().meta({ description: 'The name of the builder environment.' }),
      )
      .exactOptional(),
    OptionSettings: z
      .intersection(
        ConfigurationOptionSettingsListSchema,
        z
          .any()
          .meta({
            description: 'The configuration option settings to apply to the builder environment.',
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
              "<p>Specifies the tags applied to the new platform version.</p> <p>Elastic Beanstalk applies these tags only to the platform version. Environments that you create using the platform version don't inherit the tags.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to create a new platform version.' })
  .meta({ ref: 'CreatePlatformVersionRequest' })

export type CreatePlatformVersionRequest = z.infer<typeof CreatePlatformVersionRequestSchema>

export const TerminateEnvForceSchema = z.boolean().meta({ ref: 'TerminateEnvForce' })

export type TerminateEnvForce = z.infer<typeof TerminateEnvForceSchema>

export const DeleteApplicationMessageSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of the application to delete.' }),
    ),
    TerminateEnvByForce: z
      .intersection(
        TerminateEnvForceSchema,
        z
          .any()
          .meta({
            description:
              'When set to true, running environments will be terminated before deleting the application.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to delete an application.' })
  .meta({ ref: 'DeleteApplicationMessage' })

export type DeleteApplicationMessage = z.infer<typeof DeleteApplicationMessageSchema>

export const DeleteSourceBundleSchema = z.boolean().meta({ ref: 'DeleteSourceBundle' })

export type DeleteSourceBundle = z.infer<typeof DeleteSourceBundleSchema>

export const DeleteApplicationVersionMessageSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of the application to which the version belongs.' }),
    ),
    VersionLabel: z.intersection(
      VersionLabelSchema,
      z.any().meta({ description: 'The label of the version to delete.' }),
    ),
    DeleteSourceBundle: z
      .intersection(
        DeleteSourceBundleSchema,
        z
          .any()
          .meta({
            description:
              'Set to <code>true</code> to delete the source bundle from your storage bucket. Otherwise, the application version is deleted only from Elastic Beanstalk and the source bundle remains in Amazon S3.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to delete an application version.' })
  .meta({ ref: 'DeleteApplicationVersionMessage' })

export type DeleteApplicationVersionMessage = z.infer<typeof DeleteApplicationVersionMessageSchema>

export const DeleteConfigurationTemplateMessageSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the application to delete the configuration template from.',
        }),
    ),
    TemplateName: z.intersection(
      ConfigurationTemplateNameSchema,
      z.any().meta({ description: 'The name of the configuration template to delete.' }),
    ),
  })
  .meta({ description: 'Request to delete a configuration template.' })
  .meta({ ref: 'DeleteConfigurationTemplateMessage' })

export type DeleteConfigurationTemplateMessage = z.infer<
  typeof DeleteConfigurationTemplateMessageSchema
>

export const DeleteEnvironmentConfigurationMessageSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({ description: 'The name of the application the environment is associated with.' }),
    ),
    EnvironmentName: z.intersection(
      EnvironmentNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the environment to delete the draft configuration from.',
        }),
    ),
  })
  .meta({ description: 'Request to delete a draft environment configuration.' })
  .meta({ ref: 'DeleteEnvironmentConfigurationMessage' })

export type DeleteEnvironmentConfigurationMessage = z.infer<
  typeof DeleteEnvironmentConfigurationMessageSchema
>

export const DeletePlatformVersionRequestSchema = z
  .object({
    PlatformArn: z
      .intersection(
        PlatformArnSchema,
        z.any().meta({ description: 'The ARN of the version of the custom platform.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeletePlatformVersionRequest' })

export type DeletePlatformVersionRequest = z.infer<typeof DeletePlatformVersionRequestSchema>

export const MaxRecordsSchema = z.int().min(1).max(1000).meta({ ref: 'MaxRecords' })

export type MaxRecords = z.infer<typeof MaxRecordsSchema>

export const DescribeApplicationVersionsMessageSchema = z
  .object({
    ApplicationName: z
      .intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({
            description:
              'Specify an application name to show only application versions for that application.',
          }),
      )
      .exactOptional(),
    VersionLabels: z
      .intersection(
        VersionLabelsListSchema,
        z
          .any()
          .meta({ description: 'Specify a version label to show a specific application version.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        MaxRecordsSchema,
        z
          .any()
          .meta({
            description:
              '<p>For a paginated request. Specify a maximum number of application versions to include in each response.</p> <p>If no <code>MaxRecords</code> is specified, all available application versions are retrieved in a single response.</p>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to describe application versions.' })
  .meta({ ref: 'DescribeApplicationVersionsMessage' })

export type DescribeApplicationVersionsMessage = z.infer<
  typeof DescribeApplicationVersionsMessageSchema
>

export const DescribeApplicationsMessageSchema = z
  .object({
    ApplicationNames: z
      .intersection(
        ApplicationNamesListSchema,
        z
          .any()
          .meta({
            description:
              'If specified, AWS Elastic Beanstalk restricts the returned descriptions to only include those with the specified names.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to describe one or more applications.' })
  .meta({ ref: 'DescribeApplicationsMessage' })

export type DescribeApplicationsMessage = z.infer<typeof DescribeApplicationsMessageSchema>

export const DescribeConfigurationOptionsMessageSchema = z
  .object({
    ApplicationName: z
      .intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the application associated with the configuration template or environment. Only needed if you want to describe the configuration options associated with either the configuration template or environment.',
          }),
      )
      .exactOptional(),
    TemplateName: z
      .intersection(
        ConfigurationTemplateNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the configuration template whose configuration options you want to describe.',
          }),
      )
      .exactOptional(),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the environment whose configuration options you want to describe.',
          }),
      )
      .exactOptional(),
    SolutionStackName: z
      .intersection(
        SolutionStackNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the solution stack whose configuration options you want to describe.',
          }),
      )
      .exactOptional(),
    PlatformArn: z
      .intersection(
        PlatformArnSchema,
        z.any().meta({ description: 'The ARN of the custom platform.' }),
      )
      .exactOptional(),
    Options: z
      .intersection(
        OptionsSpecifierListSchema,
        z
          .any()
          .meta({
            description: 'If specified, restricts the descriptions to only the specified options.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Result message containing a list of application version descriptions.' })
  .meta({ ref: 'DescribeConfigurationOptionsMessage' })

export type DescribeConfigurationOptionsMessage = z.infer<
  typeof DescribeConfigurationOptionsMessageSchema
>

export const DescribeConfigurationSettingsMessageSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({ description: 'The application for the environment or configuration template.' }),
    ),
    TemplateName: z
      .intersection(
        ConfigurationTemplateNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the configuration template to describe.</p> <p> Conditional: You must specify either this parameter or an EnvironmentName, but not both. If you specify both, AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. If you do not specify either, AWS Elastic Beanstalk returns a <code>MissingRequiredParameter</code> error. </p>',
          }),
      )
      .exactOptional(),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the environment to describe.</p> <p> Condition: You must specify either this or a TemplateName, but not both. If you specify both, AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Result message containing all of the configuration settings for a specified solution stack or configuration template.',
  })
  .meta({ ref: 'DescribeConfigurationSettingsMessage' })

export type DescribeConfigurationSettingsMessage = z.infer<
  typeof DescribeConfigurationSettingsMessageSchema
>

export const EnvironmentHealthAttributesSchema = z
  .array(EnvironmentHealthAttributeSchema)
  .meta({ ref: 'EnvironmentHealthAttributes' })

export type EnvironmentHealthAttributes = z.infer<typeof EnvironmentHealthAttributesSchema>

export const DescribeEnvironmentHealthRequestSchema = z
  .object({
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify the environment by name.</p> <p>You must specify either this or an EnvironmentName, or both.</p>',
          }),
      )
      .exactOptional(),
    EnvironmentId: z
      .intersection(
        EnvironmentIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify the environment by ID.</p> <p>You must specify either this or an EnvironmentName, or both.</p>',
          }),
      )
      .exactOptional(),
    AttributeNames: z
      .intersection(
        EnvironmentHealthAttributesSchema,
        z
          .any()
          .meta({
            description:
              'Specify the response elements to return. To retrieve all attributes, set to <code>All</code>. If no attribute names are specified, returns the name of the environment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'See the example below to learn how to create a request body.' })
  .meta({ ref: 'DescribeEnvironmentHealthRequest' })

export type DescribeEnvironmentHealthRequest = z.infer<
  typeof DescribeEnvironmentHealthRequestSchema
>

export const ManagedActionHistoryMaxItemsSchema = z
  .int()
  .min(1)
  .max(100)
  .meta({ ref: 'ManagedActionHistoryMaxItems' })

export type ManagedActionHistoryMaxItems = z.infer<typeof ManagedActionHistoryMaxItemsSchema>

export const DescribeEnvironmentManagedActionHistoryRequestSchema = z
  .object({
    EnvironmentId: z
      .intersection(
        EnvironmentIdSchema,
        z.any().meta({ description: 'The environment ID of the target environment.' }),
      )
      .exactOptional(),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z.any().meta({ description: 'The name of the target environment.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The pagination token returned by a previous request.' }),
      )
      .exactOptional(),
    MaxItems: z
      .intersection(
        ManagedActionHistoryMaxItemsSchema,
        z
          .any()
          .meta({ description: 'The maximum number of items to return for a single request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to list completed and failed managed actions.' })
  .meta({ ref: 'DescribeEnvironmentManagedActionHistoryRequest' })

export type DescribeEnvironmentManagedActionHistoryRequest = z.infer<
  typeof DescribeEnvironmentManagedActionHistoryRequestSchema
>

export const DescribeEnvironmentManagedActionsRequestSchema = z
  .object({
    EnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the target environment.' }),
      )
      .exactOptional(),
    EnvironmentId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The environment ID of the target environment.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ActionStatusSchema,
        z
          .any()
          .meta({
            description: 'To show only actions with a particular status, specify a status.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: "Request to list an environment's upcoming and in-progress managed actions.",
  })
  .meta({ ref: 'DescribeEnvironmentManagedActionsRequest' })

export type DescribeEnvironmentManagedActionsRequest = z.infer<
  typeof DescribeEnvironmentManagedActionsRequestSchema
>

export const DescribeEnvironmentResourcesMessageSchema = z
  .object({
    EnvironmentId: z
      .intersection(
        EnvironmentIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the environment to retrieve AWS resource usage data.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          }),
      )
      .exactOptional(),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the environment to retrieve AWS resource usage data.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to describe the resources in an environment.' })
  .meta({ ref: 'DescribeEnvironmentResourcesMessage' })

export type DescribeEnvironmentResourcesMessage = z.infer<
  typeof DescribeEnvironmentResourcesMessageSchema
>

export const EnvironmentIdListSchema = z
  .array(EnvironmentIdSchema)
  .meta({ ref: 'EnvironmentIdList' })

export type EnvironmentIdList = z.infer<typeof EnvironmentIdListSchema>

export const EnvironmentNamesListSchema = z
  .array(EnvironmentNameSchema)
  .meta({ ref: 'EnvironmentNamesList' })

export type EnvironmentNamesList = z.infer<typeof EnvironmentNamesListSchema>

export const IncludeDeletedSchema = z.boolean().meta({ ref: 'IncludeDeleted' })

export type IncludeDeleted = z.infer<typeof IncludeDeletedSchema>

export const IncludeDeletedBackToSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'IncludeDeletedBackTo' })

export type IncludeDeletedBackTo = z.infer<typeof IncludeDeletedBackToSchema>

export const DescribeEnvironmentsMessageSchema = z
  .object({
    ApplicationName: z
      .intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({
            description:
              'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that are associated with this application.',
          }),
      )
      .exactOptional(),
    VersionLabel: z
      .intersection(
        VersionLabelSchema,
        z
          .any()
          .meta({
            description:
              'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that are associated with this application version.',
          }),
      )
      .exactOptional(),
    EnvironmentIds: z
      .intersection(
        EnvironmentIdListSchema,
        z
          .any()
          .meta({
            description:
              'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that have the specified IDs.',
          }),
      )
      .exactOptional(),
    EnvironmentNames: z
      .intersection(
        EnvironmentNamesListSchema,
        z
          .any()
          .meta({
            description:
              'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that have the specified names.',
          }),
      )
      .exactOptional(),
    IncludeDeleted: z
      .intersection(
        IncludeDeletedSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether to include deleted environments:</p> <p> <code>true</code>: Environments that have been deleted after <code>IncludedDeletedBackTo</code> are displayed.</p> <p> <code>false</code>: Do not include deleted environments.</p>',
          }),
      )
      .exactOptional(),
    IncludedDeletedBackTo: z
      .intersection(
        IncludeDeletedBackToSchema,
        z
          .any()
          .meta({
            description:
              ' If specified when <code>IncludeDeleted</code> is set to <code>true</code>, then environments deleted after this date are displayed. ',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        MaxRecordsSchema,
        z
          .any()
          .meta({
            description:
              '<p>For a paginated request. Specify a maximum number of environments to include in each response.</p> <p>If no <code>MaxRecords</code> is specified, all available environments are retrieved in a single response.</p>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to describe one or more environments.' })
  .meta({ ref: 'DescribeEnvironmentsMessage' })

export type DescribeEnvironmentsMessage = z.infer<typeof DescribeEnvironmentsMessageSchema>

export const TimeFilterStartSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'TimeFilterStart' })

export type TimeFilterStart = z.infer<typeof TimeFilterStartSchema>

export const TimeFilterEndSchema = z.iso.datetime({ offset: true }).meta({ ref: 'TimeFilterEnd' })

export type TimeFilterEnd = z.infer<typeof TimeFilterEndSchema>

export const DescribeEventsMessageSchema = z
  .object({
    ApplicationName: z
      .intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({
            description:
              'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those associated with this application.',
          }),
      )
      .exactOptional(),
    VersionLabel: z
      .intersection(
        VersionLabelSchema,
        z
          .any()
          .meta({
            description:
              'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this application version.',
          }),
      )
      .exactOptional(),
    TemplateName: z
      .intersection(
        ConfigurationTemplateNameSchema,
        z
          .any()
          .meta({
            description:
              'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those that are associated with this environment configuration.',
          }),
      )
      .exactOptional(),
    EnvironmentId: z
      .intersection(
        EnvironmentIdSchema,
        z
          .any()
          .meta({
            description:
              'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this environment.',
          }),
      )
      .exactOptional(),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this environment.',
          }),
      )
      .exactOptional(),
    PlatformArn: z
      .intersection(
        PlatformArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of a custom platform version. If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this custom platform version.',
          }),
      )
      .exactOptional(),
    RequestId: z
      .intersection(
        RequestIdSchema,
        z
          .any()
          .meta({
            description:
              'If specified, AWS Elastic Beanstalk restricts the described events to include only those associated with this request ID.',
          }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        EventSeveritySchema,
        z
          .any()
          .meta({
            description:
              'If specified, limits the events returned from this call to include only those with the specified severity or higher.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimeFilterStartSchema,
        z
          .any()
          .meta({
            description:
              'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those that occur on or after this time.',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimeFilterEndSchema,
        z
          .any()
          .meta({
            description:
              ' If specified, AWS Elastic Beanstalk restricts the returned descriptions to those that occur up to, but not including, the <code>EndTime</code>. ',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        MaxRecordsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the maximum number of events that can be returned, beginning with the most recent event.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'Pagination token. If specified, the events return the next batch of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to retrieve a list of events for an environment.' })
  .meta({ ref: 'DescribeEventsMessage' })

export type DescribeEventsMessage = z.infer<typeof DescribeEventsMessageSchema>

export const InstancesHealthAttributesSchema = z
  .array(InstancesHealthAttributeSchema)
  .meta({ ref: 'InstancesHealthAttributes' })

export type InstancesHealthAttributes = z.infer<typeof InstancesHealthAttributesSchema>

export const DescribeInstancesHealthRequestSchema = z
  .object({
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z.any().meta({ description: 'Specify the AWS Elastic Beanstalk environment by name.' }),
      )
      .exactOptional(),
    EnvironmentId: z
      .intersection(
        EnvironmentIdSchema,
        z.any().meta({ description: 'Specify the AWS Elastic Beanstalk environment by ID.' }),
      )
      .exactOptional(),
    AttributeNames: z
      .intersection(
        InstancesHealthAttributesSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the response elements you wish to receive. To retrieve all attributes, set to <code>All</code>. If no attribute names are specified, returns a list of instances.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'Specify the pagination token returned by a previous call.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Parameters for a call to <code>DescribeInstancesHealth</code>.' })
  .meta({ ref: 'DescribeInstancesHealthRequest' })

export type DescribeInstancesHealthRequest = z.infer<typeof DescribeInstancesHealthRequestSchema>

export const DescribePlatformVersionRequestSchema = z
  .object({
    PlatformArn: z
      .intersection(
        PlatformArnSchema,
        z.any().meta({ description: 'The ARN of the platform version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribePlatformVersionRequest' })

export type DescribePlatformVersionRequest = z.infer<typeof DescribePlatformVersionRequestSchema>

export const DisassociateEnvironmentOperationsRoleMessageSchema = z
  .object({
    EnvironmentName: z.intersection(
      EnvironmentNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the environment from which to disassociate the operations role.',
        }),
    ),
  })
  .meta({ description: 'Request to disassociate the operations role from an environment.' })
  .meta({ ref: 'DisassociateEnvironmentOperationsRoleMessage' })

export type DisassociateEnvironmentOperationsRoleMessage = z.infer<
  typeof DisassociateEnvironmentOperationsRoleMessageSchema
>

export const ForceTerminateSchema = z.boolean().meta({ ref: 'ForceTerminate' })

export type ForceTerminate = z.infer<typeof ForceTerminateSchema>

export const SearchFiltersSchema = z.array(SearchFilterSchema).meta({ ref: 'SearchFilters' })

export type SearchFilters = z.infer<typeof SearchFiltersSchema>

export const PlatformBranchMaxRecordsSchema = z
  .int()
  .min(1)
  .meta({ ref: 'PlatformBranchMaxRecords' })

export type PlatformBranchMaxRecords = z.infer<typeof PlatformBranchMaxRecordsSchema>

export const ListPlatformBranchesRequestSchema = z
  .object({
    Filters: z
      .intersection(
        SearchFiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>Criteria for restricting the resulting list of platform branches. The filter is evaluated as a logical conjunction (AND) of the separate <code>SearchFilter</code> terms.</p> <p>The following list shows valid attribute values for each of the <code>SearchFilter</code> terms. Most operators take a single value. The <code>in</code> and <code>not_in</code> operators can take multiple values.</p> <ul> <li> <p> <code>Attribute = BranchName</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> | <code>begins_with</code> | <code>ends_with</code> | <code>contains</code> | <code>in</code> | <code>not_in</code> </p> </li> </ul> </li> <li> <p> <code>Attribute = LifecycleState</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> | <code>in</code> | <code>not_in</code> </p> </li> <li> <p> <code>Values</code>: <code>beta</code> | <code>supported</code> | <code>deprecated</code> | <code>retired</code> </p> </li> </ul> </li> <li> <p> <code>Attribute = PlatformName</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> | <code>begins_with</code> | <code>ends_with</code> | <code>contains</code> | <code>in</code> | <code>not_in</code> </p> </li> </ul> </li> <li> <p> <code>Attribute = TierType</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> </p> </li> <li> <p> <code>Values</code>: <code>WebServer/Standard</code> | <code>Worker/SQS/HTTP</code> </p> </li> </ul> </li> </ul> <p>Array size: limited to 10 <code>SearchFilter</code> objects.</p> <p>Within each <code>SearchFilter</code> item, the <code>Values</code> array is limited to 10 items.</p>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        PlatformBranchMaxRecordsSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of platform branch values returned in one call.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPlatformBranchesRequest' })

export type ListPlatformBranchesRequest = z.infer<typeof ListPlatformBranchesRequestSchema>

export const PlatformFiltersSchema = z.array(PlatformFilterSchema).meta({ ref: 'PlatformFilters' })

export type PlatformFilters = z.infer<typeof PlatformFiltersSchema>

export const PlatformMaxRecordsSchema = z.int().min(1).meta({ ref: 'PlatformMaxRecords' })

export type PlatformMaxRecords = z.infer<typeof PlatformMaxRecordsSchema>

export const ListPlatformVersionsRequestSchema = z
  .object({
    Filters: z
      .intersection(
        PlatformFiltersSchema,
        z
          .any()
          .meta({
            description:
              'Criteria for restricting the resulting list of platform versions. The filter is interpreted as a logical conjunction (AND) of the separate <code>PlatformFilter</code> terms.',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        PlatformMaxRecordsSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of platform version values returned in one call.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPlatformVersionsRequest' })

export type ListPlatformVersionsRequest = z.infer<typeof ListPlatformVersionsRequestSchema>

export const ListTagsForResourceMessageSchema = z
  .object({
    ResourceArn: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the resouce for which a tag list is requested.</p> <p>Must be the ARN of an Elastic Beanstalk resource.</p>',
        }),
    ),
  })
  .meta({ ref: 'ListTagsForResourceMessage' })

export type ListTagsForResourceMessage = z.infer<typeof ListTagsForResourceMessageSchema>

export const RebuildEnvironmentMessageSchema = z
  .object({
    EnvironmentId: z
      .intersection(
        EnvironmentIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the environment to rebuild.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          }),
      )
      .exactOptional(),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the environment to rebuild.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'RebuildEnvironmentMessage' })

export type RebuildEnvironmentMessage = z.infer<typeof RebuildEnvironmentMessageSchema>

export const RequestEnvironmentInfoMessageSchema = z
  .object({
    EnvironmentId: z
      .intersection(
        EnvironmentIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the environment of the requested data.</p> <p>If no such environment is found, <code>RequestEnvironmentInfo</code> returns an <code>InvalidParameterValue</code> error. </p> <p>Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          }),
      )
      .exactOptional(),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the environment of the requested data.</p> <p>If no such environment is found, <code>RequestEnvironmentInfo</code> returns an <code>InvalidParameterValue</code> error. </p> <p>Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          }),
      )
      .exactOptional(),
    InfoType: z.intersection(
      EnvironmentInfoTypeSchema,
      z.any().meta({ description: 'The type of information to request.' }),
    ),
  })
  .meta({
    description:
      'Request to retrieve logs from an environment and store them in your Elastic Beanstalk storage bucket.',
  })
  .meta({ ref: 'RequestEnvironmentInfoMessage' })

export type RequestEnvironmentInfoMessage = z.infer<typeof RequestEnvironmentInfoMessageSchema>

export const RestartAppServerMessageSchema = z
  .object({
    EnvironmentId: z
      .intersection(
        EnvironmentIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the environment to restart the server for.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          }),
      )
      .exactOptional(),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the environment to restart the server for.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'RestartAppServerMessage' })

export type RestartAppServerMessage = z.infer<typeof RestartAppServerMessageSchema>

export const RetrieveEnvironmentInfoMessageSchema = z
  .object({
    EnvironmentId: z
      .intersection(
        EnvironmentIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The ID of the data's environment.</p> <p>If no such environment is found, returns an <code>InvalidParameterValue</code> error.</p> <p>Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error.</p>",
          }),
      )
      .exactOptional(),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the data's environment.</p> <p> If no such environment is found, returns an <code>InvalidParameterValue</code> error. </p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
          }),
      )
      .exactOptional(),
    InfoType: z.intersection(
      EnvironmentInfoTypeSchema,
      z.any().meta({ description: 'The type of information to retrieve.' }),
    ),
  })
  .meta({ description: 'Request to download logs retrieved with <a>RequestEnvironmentInfo</a>.' })
  .meta({ ref: 'RetrieveEnvironmentInfoMessage' })

export type RetrieveEnvironmentInfoMessage = z.infer<typeof RetrieveEnvironmentInfoMessageSchema>

export const SwapEnvironmentCNAMEsMessageSchema = z
  .object({
    SourceEnvironmentId: z
      .intersection(
        EnvironmentIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the source environment.</p> <p> Condition: You must specify at least the <code>SourceEnvironmentID</code> or the <code>SourceEnvironmentName</code>. You may also specify both. If you specify the <code>SourceEnvironmentId</code>, you must specify the <code>DestinationEnvironmentId</code>. </p>',
          }),
      )
      .exactOptional(),
    SourceEnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the source environment.</p> <p> Condition: You must specify at least the <code>SourceEnvironmentID</code> or the <code>SourceEnvironmentName</code>. You may also specify both. If you specify the <code>SourceEnvironmentName</code>, you must specify the <code>DestinationEnvironmentName</code>. </p>',
          }),
      )
      .exactOptional(),
    DestinationEnvironmentId: z
      .intersection(
        EnvironmentIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the destination environment.</p> <p> Condition: You must specify at least the <code>DestinationEnvironmentID</code> or the <code>DestinationEnvironmentName</code>. You may also specify both. You must specify the <code>SourceEnvironmentId</code> with the <code>DestinationEnvironmentId</code>. </p>',
          }),
      )
      .exactOptional(),
    DestinationEnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the destination environment.</p> <p> Condition: You must specify at least the <code>DestinationEnvironmentID</code> or the <code>DestinationEnvironmentName</code>. You may also specify both. You must specify the <code>SourceEnvironmentName</code> with the <code>DestinationEnvironmentName</code>. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Swaps the CNAMEs of two environments.' })
  .meta({ ref: 'SwapEnvironmentCNAMEsMessage' })

export type SwapEnvironmentCNAMEsMessage = z.infer<typeof SwapEnvironmentCNAMEsMessageSchema>

export const TagKeyListSchema = z.array(TagKeySchema).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TerminateEnvironmentResourcesSchema = z
  .boolean()
  .meta({ ref: 'TerminateEnvironmentResources' })

export type TerminateEnvironmentResources = z.infer<typeof TerminateEnvironmentResourcesSchema>

export const TerminateEnvironmentMessageSchema = z
  .object({
    EnvironmentId: z
      .intersection(
        EnvironmentIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the environment to terminate.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          }),
      )
      .exactOptional(),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the environment to terminate.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          }),
      )
      .exactOptional(),
    TerminateResources: z
      .intersection(
        TerminateEnvironmentResourcesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the associated AWS resources should shut down when the environment is terminated:</p> <ul> <li> <p> <code>true</code>: The specified environment as well as the associated AWS resources, such as Auto Scaling group and LoadBalancer, are terminated.</p> </li> <li> <p> <code>false</code>: AWS Elastic Beanstalk resource management is removed from the environment, but the AWS resources continue to operate.</p> </li> </ul> <p> For more information, see the <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/ug/"> AWS Elastic Beanstalk User Guide. </a> </p> <p> Default: <code>true</code> </p> <p> Valid Values: <code>true</code> | <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    ForceTerminate: z
      .intersection(
        ForceTerminateSchema,
        z
          .any()
          .meta({
            description:
              'Terminates the target environment even if another environment in the same group is dependent on it.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to terminate an environment.' })
  .meta({ ref: 'TerminateEnvironmentMessage' })

export type TerminateEnvironmentMessage = z.infer<typeof TerminateEnvironmentMessageSchema>

export const UpdateApplicationMessageSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the application to update. If no such application is found, <code>UpdateApplication</code> returns an <code>InvalidParameterValue</code> error. ',
        }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              '<p>A new description for the application.</p> <p>Default: If not specified, AWS Elastic Beanstalk does not update the description.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to update an application.' })
  .meta({ ref: 'UpdateApplicationMessage' })

export type UpdateApplicationMessage = z.infer<typeof UpdateApplicationMessageSchema>

export const UpdateApplicationResourceLifecycleMessageSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of the application.' }),
    ),
    ResourceLifecycleConfig: z.intersection(
      ApplicationResourceLifecycleConfigSchema,
      z.any().meta({ description: 'The lifecycle configuration.' }),
    ),
  })
  .meta({ ref: 'UpdateApplicationResourceLifecycleMessage' })

export type UpdateApplicationResourceLifecycleMessage = z.infer<
  typeof UpdateApplicationResourceLifecycleMessageSchema
>

export const UpdateApplicationVersionMessageSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the application associated with this version.</p> <p> If no application is found with this name, <code>UpdateApplication</code> returns an <code>InvalidParameterValue</code> error.</p>',
        }),
    ),
    VersionLabel: z.intersection(
      VersionLabelSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the version to update.</p> <p>If no application version is found with this label, <code>UpdateApplication</code> returns an <code>InvalidParameterValue</code> error. </p>',
        }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A new description for this version.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'UpdateApplicationVersionMessage' })

export type UpdateApplicationVersionMessage = z.infer<typeof UpdateApplicationVersionMessageSchema>

export const UpdateConfigurationTemplateMessageSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the application associated with the configuration template to update.</p> <p> If no application is found with this name, <code>UpdateConfigurationTemplate</code> returns an <code>InvalidParameterValue</code> error. </p>',
        }),
    ),
    TemplateName: z.intersection(
      ConfigurationTemplateNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the configuration template to update.</p> <p> If no configuration template is found with this name, <code>UpdateConfigurationTemplate</code> returns an <code>InvalidParameterValue</code> error. </p>',
        }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A new description for the configuration.' }),
      )
      .exactOptional(),
    OptionSettings: z
      .intersection(
        ConfigurationOptionSettingsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of configuration option settings to update with the new specified option value.',
          }),
      )
      .exactOptional(),
    OptionsToRemove: z
      .intersection(
        OptionsSpecifierListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of configuration options to remove from the configuration set.</p> <p> Constraint: You can remove only <code>UserDefined</code> configuration options. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The result message containing the options for the specified solution stack.',
  })
  .meta({ ref: 'UpdateConfigurationTemplateMessage' })

export type UpdateConfigurationTemplateMessage = z.infer<
  typeof UpdateConfigurationTemplateMessageSchema
>

export const UpdateEnvironmentMessageSchema = z
  .object({
    ApplicationName: z
      .intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the application with which the environment is associated.',
          }),
      )
      .exactOptional(),
    EnvironmentId: z
      .intersection(
        EnvironmentIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the environment to update.</p> <p>If no environment with this ID exists, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error.</p> <p>Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          }),
      )
      .exactOptional(),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the environment to update. If no environment with this name exists, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. </p> <p>Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
          }),
      )
      .exactOptional(),
    GroupName: z
      .intersection(
        GroupNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the group to which the target environment belongs. Specify a group name only if the environment\'s name is specified in an environment manifest and not with the environment name or environment ID parameters. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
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
              'If this parameter is specified, AWS Elastic Beanstalk updates the description of this environment.',
          }),
      )
      .exactOptional(),
    Tier: z
      .intersection(
        EnvironmentTierSchema,
        z
          .any()
          .meta({
            description:
              '<p>This specifies the tier to use to update the environment.</p> <p>Condition: At this time, if you change the tier version, name, or type, AWS Elastic Beanstalk returns <code>InvalidParameterValue</code> error. </p>',
          }),
      )
      .exactOptional(),
    VersionLabel: z
      .intersection(
        VersionLabelSchema,
        z
          .any()
          .meta({
            description:
              'If this parameter is specified, AWS Elastic Beanstalk deploys the named application version to the environment. If no such application version is found, returns an <code>InvalidParameterValue</code> error. ',
          }),
      )
      .exactOptional(),
    TemplateName: z
      .intersection(
        ConfigurationTemplateNameSchema,
        z
          .any()
          .meta({
            description:
              'If this parameter is specified, AWS Elastic Beanstalk deploys this configuration template to the environment. If no such configuration template is found, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. ',
          }),
      )
      .exactOptional(),
    SolutionStackName: z
      .intersection(
        SolutionStackNameSchema,
        z
          .any()
          .meta({
            description:
              'This specifies the platform version that the environment will run after the environment is updated.',
          }),
      )
      .exactOptional(),
    PlatformArn: z
      .intersection(
        PlatformArnSchema,
        z.any().meta({ description: 'The ARN of the platform, if used.' }),
      )
      .exactOptional(),
    OptionSettings: z
      .intersection(
        ConfigurationOptionSettingsListSchema,
        z
          .any()
          .meta({
            description:
              'If specified, AWS Elastic Beanstalk updates the configuration set associated with the running environment and sets the specified configuration options to the requested value.',
          }),
      )
      .exactOptional(),
    OptionsToRemove: z
      .intersection(
        OptionsSpecifierListSchema,
        z
          .any()
          .meta({
            description:
              'A list of custom user-defined configuration options to remove from the configuration set for this environment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to update an environment.' })
  .meta({ ref: 'UpdateEnvironmentMessage' })

export type UpdateEnvironmentMessage = z.infer<typeof UpdateEnvironmentMessageSchema>

export const UpdateTagsForResourceMessageSchema = z
  .object({
    ResourceArn: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the resouce to be updated.</p> <p>Must be the ARN of an Elastic Beanstalk resource.</p>',
        }),
    ),
    TagsToAdd: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of tags to add or update. If a key of an existing tag is added, the tag's value is updated.</p> <p>Specify at least one of these parameters: <code>TagsToAdd</code>, <code>TagsToRemove</code>.</p>",
          }),
      )
      .exactOptional(),
    TagsToRemove: z
      .intersection(
        TagKeyListSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of tag keys to remove. If a tag key doesn't exist, it is silently ignored.</p> <p>Specify at least one of these parameters: <code>TagsToAdd</code>, <code>TagsToRemove</code>.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateTagsForResourceMessage' })

export type UpdateTagsForResourceMessage = z.infer<typeof UpdateTagsForResourceMessageSchema>

export const ValidateConfigurationSettingsMessageSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the application that the configuration template or environment belongs to.',
        }),
    ),
    TemplateName: z
      .intersection(
        ConfigurationTemplateNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the configuration template to validate the settings against.</p> <p>Condition: You cannot specify both this and an environment name.</p>',
          }),
      )
      .exactOptional(),
    EnvironmentName: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the environment to validate the settings against.</p> <p>Condition: You cannot specify both this and a configuration template name.</p>',
          }),
      )
      .exactOptional(),
    OptionSettings: z.intersection(
      ConfigurationOptionSettingsListSchema,
      z.any().meta({ description: 'A list of the options and desired values to evaluate.' }),
    ),
  })
  .meta({ description: 'A list of validation messages for a specified configuration template.' })
  .meta({ ref: 'ValidateConfigurationSettingsMessage' })

export type ValidateConfigurationSettingsMessage = z.infer<
  typeof ValidateConfigurationSettingsMessageSchema
>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
