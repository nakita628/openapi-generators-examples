import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const InsufficientPrivilegesExceptionSchema = type('unknown')

export type InsufficientPrivilegesException = typeof InsufficientPrivilegesExceptionSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const ActionTypeSchema = type("'InstanceRefresh' | 'PlatformUpdate' | 'Unknown'")

export type ActionType = typeof ActionTypeSchema.infer

export const ApplyEnvironmentManagedActionResultSchema = type({
  'ActionId?': type(StringSchema).and(
    type('unknown').describe('The action ID of the managed action.'),
  ),
  'ActionDescription?': type(StringSchema).and(
    type('unknown').describe('A description of the managed action.'),
  ),
  'ActionType?': type(ActionTypeSchema).and(
    type('unknown').describe('The type of managed action.'),
  ),
  'Status?': type(StringSchema).and(type('unknown').describe('The status of the managed action.')),
}).describe('The result message containing information about the managed action.')

export type ApplyEnvironmentManagedActionResult =
  typeof ApplyEnvironmentManagedActionResultSchema.infer

export const ElasticBeanstalkServiceExceptionSchema = type('unknown')

export type ElasticBeanstalkServiceException = typeof ElasticBeanstalkServiceExceptionSchema.infer

export const ManagedActionInvalidStateExceptionSchema = type('unknown')

export type ManagedActionInvalidStateException =
  typeof ManagedActionInvalidStateExceptionSchema.infer

export const CnameAvailabilitySchema = type('boolean')

export type CnameAvailability = typeof CnameAvailabilitySchema.infer

export const DNSCnameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type DNSCname = typeof DNSCnameSchema.infer

export const CheckDNSAvailabilityResultMessageSchema = type({
  'Available?': type(CnameAvailabilitySchema).and(
    type('unknown').describe(
      '<p>Indicates if the specified CNAME is available:</p> <ul> <li> <p> <code>true</code> : The CNAME is available.</p> </li> <li> <p> <code>false</code> : The CNAME is not available.</p> </li> </ul>',
    ),
  ),
  'FullyQualifiedCNAME?': type(DNSCnameSchema).and(
    type('unknown').describe(
      'The fully qualified CNAME to reserve when <a>CreateEnvironment</a> is called with the provided prefix.',
    ),
  ),
}).describe('Indicates if the specified CNAME is available.')

export type CheckDNSAvailabilityResultMessage = typeof CheckDNSAvailabilityResultMessageSchema.infer

export const EnvironmentNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type EnvironmentName = typeof EnvironmentNameSchema.infer

export const EnvironmentIdSchema = type('string')

export type EnvironmentId = typeof EnvironmentIdSchema.infer

export const ApplicationNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ApplicationName = typeof ApplicationNameSchema.infer

export const VersionLabelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type VersionLabel = typeof VersionLabelSchema.infer

export const SolutionStackNameSchema = type('string')

export type SolutionStackName = typeof SolutionStackNameSchema.infer

export const PlatformArnSchema = type('string')

export type PlatformArn = typeof PlatformArnSchema.infer

export const ConfigurationTemplateNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ConfigurationTemplateName = typeof ConfigurationTemplateNameSchema.infer

export const DescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
)

export type Description = typeof DescriptionSchema.infer

export const EndpointURLSchema = type('string')

export type EndpointURL = typeof EndpointURLSchema.infer

export const CreationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreationDate = typeof CreationDateSchema.infer

export const UpdateDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type UpdateDate = typeof UpdateDateSchema.infer

export const EnvironmentStatusSchema = type(
  "'Aborting' | 'Launching' | 'Updating' | 'LinkingFrom' | 'LinkingTo' | 'Ready' | 'Terminating' | 'Terminated'",
)

export type EnvironmentStatus = typeof EnvironmentStatusSchema.infer

export const AbortableOperationInProgressSchema = type('boolean')

export type AbortableOperationInProgress = typeof AbortableOperationInProgressSchema.infer

export const EnvironmentHealthSchema = type("'Green' | 'Yellow' | 'Red' | 'Grey'")

export type EnvironmentHealth = typeof EnvironmentHealthSchema.infer

export const EnvironmentHealthStatusSchema = type(
  "'NoData' | 'Unknown' | 'Pending' | 'Ok' | 'Info' | 'Warning' | 'Degraded' | 'Severe' | 'Suspended'",
)

export type EnvironmentHealthStatus = typeof EnvironmentHealthStatusSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const ListenerSchema = type({
  'Protocol?': type(StringSchema).and(
    type('unknown').describe('The protocol that is used by the Listener.'),
  ),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe('The port that is used by the Listener.'),
  ),
}).describe('Describes the properties of a Listener for the LoadBalancer.')

export type Listener = typeof ListenerSchema.infer

export const LoadBalancerListenersDescriptionSchema = type(ListenerSchema).array()

export type LoadBalancerListenersDescription = typeof LoadBalancerListenersDescriptionSchema.infer

export const LoadBalancerDescriptionSchema = type({
  'LoadBalancerName?': type(StringSchema).and(
    type('unknown').describe('The name of the LoadBalancer.'),
  ),
  'Domain?': type(StringSchema).and(
    type('unknown').describe('The domain name of the LoadBalancer.'),
  ),
  'Listeners?': type(LoadBalancerListenersDescriptionSchema).and(
    type('unknown').describe('A list of Listeners used by the LoadBalancer.'),
  ),
}).describe('Describes the details of a LoadBalancer.')

export type LoadBalancerDescription = typeof LoadBalancerDescriptionSchema.infer

export const EnvironmentResourcesDescriptionSchema = type({
  'LoadBalancer?': type(LoadBalancerDescriptionSchema).and(
    type('unknown').describe('Describes the LoadBalancer.'),
  ),
}).describe('Describes the AWS resources in use by this environment. This data is not live data.')

export type EnvironmentResourcesDescription = typeof EnvironmentResourcesDescriptionSchema.infer

export const EnvironmentTierSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>WebServer</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>Worker</code> </p> </li> </ul>',
    ),
  ),
  'Type?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>Standard</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>SQS/HTTP</code> </p> </li> </ul>',
    ),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.</p> <note> <p>This member is deprecated. Any specific version that you set may become out of date. We recommend leaving it unspecified.</p> </note>",
    ),
  ),
}).describe('Describes the properties of an environment tier')

export type EnvironmentTier = typeof EnvironmentTierSchema.infer

export const EnvironmentLinkSchema = type({
  'LinkName?': type(StringSchema).and(type('unknown').describe('The name of the link.')),
  'EnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the linked environment (the dependency).'),
  ),
}).describe(
  'A link to another environment, defined in the environment\'s manifest. Links provide connection information in system properties that can be used to connect to another environment in the same group. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
)

export type EnvironmentLink = typeof EnvironmentLinkSchema.infer

export const EnvironmentLinksSchema = type(EnvironmentLinkSchema).array()

export type EnvironmentLinks = typeof EnvironmentLinksSchema.infer

export const EnvironmentArnSchema = type('string')

export type EnvironmentArn = typeof EnvironmentArnSchema.infer

export const OperationsRoleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type OperationsRole = typeof OperationsRoleSchema.infer

export const EnvironmentDescriptionSchema = type({
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe('The name of this environment.'),
  ),
  'EnvironmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe('The ID of this environment.'),
  ),
  'ApplicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application associated with this environment.'),
  ),
  'VersionLabel?': type(VersionLabelSchema).and(
    type('unknown').describe('The application version deployed in this environment.'),
  ),
  'SolutionStackName?': type(SolutionStackNameSchema).and(
    type('unknown').describe(
      ' The name of the <code>SolutionStack</code> deployed with this environment. ',
    ),
  ),
  'PlatformArn?': type(PlatformArnSchema).and(
    type('unknown').describe('The ARN of the platform version.'),
  ),
  'TemplateName?': type(ConfigurationTemplateNameSchema).and(
    type('unknown').describe(
      'The name of the configuration template used to originally launch this environment.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Describes this environment.'),
  ),
  'EndpointURL?': type(EndpointURLSchema).and(
    type('unknown').describe(
      'For load-balanced, autoscaling environments, the URL to the LoadBalancer. For single-instance environments, the IP address of the instance.',
    ),
  ),
  'CNAME?': type(DNSCnameSchema).and(
    type('unknown').describe('The URL to the CNAME for this environment.'),
  ),
  'DateCreated?': type(CreationDateSchema).and(
    type('unknown').describe('The creation date for this environment.'),
  ),
  'DateUpdated?': type(UpdateDateSchema).and(
    type('unknown').describe('The last modified date for this environment.'),
  ),
  'Status?': type(EnvironmentStatusSchema).and(
    type('unknown').describe(
      '<p>The current operational status of the environment:</p> <ul> <li> <p> <code>Launching</code>: Environment is in the process of initial deployment.</p> </li> <li> <p> <code>Updating</code>: Environment is in the process of updating its configuration settings or application version.</p> </li> <li> <p> <code>Ready</code>: Environment is available to have an action performed on it, such as update or terminate.</p> </li> <li> <p> <code>Terminating</code>: Environment is in the shut-down process.</p> </li> <li> <p> <code>Terminated</code>: Environment is not running.</p> </li> </ul>',
    ),
  ),
  'AbortableOperationInProgress?': type(AbortableOperationInProgressSchema).and(
    type('unknown').describe(
      '<p>Indicates if there is an in-progress environment configuration update or application version deployment that you can cancel.</p> <p> <code>true:</code> There is an update in progress. </p> <p> <code>false:</code> There are no updates currently in progress. </p>',
    ),
  ),
  'Health?': type(EnvironmentHealthSchema).and(
    type('unknown').describe(
      '<p>Describes the health status of the environment. AWS Elastic Beanstalk indicates the failure levels for a running environment:</p> <ul> <li> <p> <code>Red</code>: Indicates the environment is not responsive. Occurs when three or more consecutive failures occur for an environment.</p> </li> <li> <p> <code>Yellow</code>: Indicates that something is wrong. Occurs when two consecutive failures occur for an environment.</p> </li> <li> <p> <code>Green</code>: Indicates the environment is healthy and fully functional.</p> </li> <li> <p> <code>Grey</code>: Default health for a new environment. The environment is not fully launched and health checks have not started or health checks are suspended during an <code>UpdateEnvironment</code> or <code>RestartEnvironment</code> request.</p> </li> </ul> <p> Default: <code>Grey</code> </p>',
    ),
  ),
  'HealthStatus?': type(EnvironmentHealthStatusSchema).and(
    type('unknown').describe(
      'Returns the health status of the application running in your environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
    ),
  ),
  'Resources?': type(EnvironmentResourcesDescriptionSchema).and(
    type('unknown').describe('The description of the AWS resources used by this environment.'),
  ),
  'Tier?': type(EnvironmentTierSchema).and(
    type('unknown').describe('Describes the current tier of this environment.'),
  ),
  'EnvironmentLinks?': type(EnvironmentLinksSchema).and(
    type('unknown').describe('A list of links to other environments in the same group.'),
  ),
  'EnvironmentArn?': type(EnvironmentArnSchema).and(
    type('unknown').describe(
      "The environment's Amazon Resource Name (ARN), which can be used in other API requests that require an ARN.",
    ),
  ),
  'OperationsRole?': type(OperationsRoleSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the environment\'s operations role. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
    ),
  ),
}).describe('Describes the properties of an environment.')

export type EnvironmentDescription = typeof EnvironmentDescriptionSchema.infer

export const EnvironmentDescriptionsListSchema = type(EnvironmentDescriptionSchema).array()

export type EnvironmentDescriptionsList = typeof EnvironmentDescriptionsListSchema.infer

export const TokenSchema = type('string')

export type Token = typeof TokenSchema.infer

export const EnvironmentDescriptionsMessageSchema = type({
  'Environments?': type(EnvironmentDescriptionsListSchema).and(
    type('unknown').describe(' Returns an <a>EnvironmentDescription</a> list. '),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'In a paginated request, the token that you can pass in a subsequent request to get the next response page.',
    ),
  ),
}).describe('Result message containing a list of environment descriptions.')

export type EnvironmentDescriptionsMessage = typeof EnvironmentDescriptionsMessageSchema.infer

export const TooManyEnvironmentsExceptionSchema = type('unknown')

export type TooManyEnvironmentsException = typeof TooManyEnvironmentsExceptionSchema.infer

export const ApplicationArnSchema = type('string')

export type ApplicationArn = typeof ApplicationArnSchema.infer

export const VersionLabelsListSchema = type(VersionLabelSchema).array()

export type VersionLabelsList = typeof VersionLabelsListSchema.infer

export const ConfigurationTemplateNamesListSchema = type(ConfigurationTemplateNameSchema).array()

export type ConfigurationTemplateNamesList = typeof ConfigurationTemplateNamesListSchema.infer

export const BoxedBooleanSchema = type('boolean')

export type BoxedBoolean = typeof BoxedBooleanSchema.infer

export const BoxedIntSchema = type('number.integer')

export type BoxedInt = typeof BoxedIntSchema.infer

export const MaxCountRuleSchema = type({
  Enabled: type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
    ),
  ),
  'MaxCount?': type(BoxedIntSchema).and(
    type('unknown').describe('Specify the maximum number of application versions to retain.'),
  ),
  'DeleteSourceFromS3?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
    ),
  ),
}).describe(
  'A lifecycle rule that deletes the oldest application version when the maximum count is exceeded.',
)

export type MaxCountRule = typeof MaxCountRuleSchema.infer

export const MaxAgeRuleSchema = type({
  Enabled: type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
    ),
  ),
  'MaxAgeInDays?': type(BoxedIntSchema).and(
    type('unknown').describe('Specify the number of days to retain an application versions.'),
  ),
  'DeleteSourceFromS3?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
    ),
  ),
}).describe(
  'A lifecycle rule that deletes application versions after the specified number of days.',
)

export type MaxAgeRule = typeof MaxAgeRuleSchema.infer

export const ApplicationVersionLifecycleConfigSchema = type({
  'MaxCountRule?': type(MaxCountRuleSchema).and(
    type('unknown').describe(
      'Specify a max count rule to restrict the number of application versions that are retained for an application.',
    ),
  ),
  'MaxAgeRule?': type(MaxAgeRuleSchema).and(
    type('unknown').describe(
      'Specify a max age rule to restrict the length of time that application versions are retained for an application.',
    ),
  ),
}).describe(
  "<p>The application version lifecycle settings for an application. Defines the rules that Elastic Beanstalk applies to an application's versions in order to avoid hitting the per-region limit for application versions.</p> <p>When Elastic Beanstalk deletes an application version from its database, you can no longer deploy that version to an environment. The source bundle remains in S3 unless you configure the rule to delete it.</p>",
)

export type ApplicationVersionLifecycleConfig = typeof ApplicationVersionLifecycleConfigSchema.infer

export const ApplicationResourceLifecycleConfigSchema = type({
  'ServiceRole?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The ARN of an IAM service role that Elastic Beanstalk has permission to assume.</p> <p>The <code>ServiceRole</code> property is required the first time that you provide a <code>VersionLifecycleConfig</code> for the application in one of the supporting calls (<code>CreateApplication</code> or <code>UpdateApplicationResourceLifecycle</code>). After you provide it once, in either one of the calls, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again in subsequent <code>UpdateApplicationResourceLifecycle</code> calls. You can, however, specify it in subsequent calls to change the Service Role to another value.</p>",
    ),
  ),
  'VersionLifecycleConfig?': type(ApplicationVersionLifecycleConfigSchema).and(
    type('unknown').describe('Defines lifecycle settings for application versions.'),
  ),
}).describe(
  'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
)

export type ApplicationResourceLifecycleConfig =
  typeof ApplicationResourceLifecycleConfigSchema.infer

export const ApplicationDescriptionSchema = type({
  'ApplicationArn?': type(ApplicationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the application.'),
  ),
  'ApplicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('User-defined description of the application.'),
  ),
  'DateCreated?': type(CreationDateSchema).and(
    type('unknown').describe('The date when the application was created.'),
  ),
  'DateUpdated?': type(UpdateDateSchema).and(
    type('unknown').describe('The date when the application was last modified.'),
  ),
  'Versions?': type(VersionLabelsListSchema).and(
    type('unknown').describe('The names of the versions for this application.'),
  ),
  'ConfigurationTemplates?': type(ConfigurationTemplateNamesListSchema).and(
    type('unknown').describe(
      'The names of the configuration templates associated with this application.',
    ),
  ),
  'ResourceLifecycleConfig?': type(ApplicationResourceLifecycleConfigSchema).and(
    type('unknown').describe('The lifecycle settings for the application.'),
  ),
}).describe('Describes the properties of an application.')

export type ApplicationDescription = typeof ApplicationDescriptionSchema.infer

export const ApplicationDescriptionMessageSchema = type({
  'Application?': type(ApplicationDescriptionSchema).and(
    type('unknown').describe(' The <a>ApplicationDescription</a> of the application. '),
  ),
}).describe('Result message containing a single description of an application.')

export type ApplicationDescriptionMessage = typeof ApplicationDescriptionMessageSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'Key?': type(TagKeySchema).and(type('unknown').describe('The key of the tag.')),
  'Value?': type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
}).describe('Describes a tag applied to a resource in an environment.')

export type Tag = typeof TagSchema.infer

export const TooManyApplicationsExceptionSchema = type('unknown')

export type TooManyApplicationsException = typeof TooManyApplicationsExceptionSchema.infer

export const ApplicationVersionArnSchema = type('string')

export type ApplicationVersionArn = typeof ApplicationVersionArnSchema.infer

export const SourceTypeSchema = type("'Git' | 'Zip'")

export type SourceType = typeof SourceTypeSchema.infer

export const SourceRepositorySchema = type("'CodeCommit' | 'S3'")

export type SourceRepository = typeof SourceRepositorySchema.infer

export const SourceLocationSchema = type('string')
  .and(/.+\/.+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SourceLocation = typeof SourceLocationSchema.infer

export const SourceBuildInformationSchema = type({
  SourceType: type(SourceTypeSchema).and(
    type('unknown').describe(
      '<p>The type of repository.</p> <ul> <li> <p> <code>Git</code> </p> </li> <li> <p> <code>Zip</code> </p> </li> </ul>',
    ),
  ),
  SourceRepository: type(SourceRepositorySchema).and(
    type('unknown').describe(
      '<p>Location where the repository is stored.</p> <ul> <li> <p> <code>CodeCommit</code> </p> </li> <li> <p> <code>S3</code> </p> </li> </ul>',
    ),
  ),
  SourceLocation: type(SourceLocationSchema).and(
    type('unknown').describe(
      '<p>The location of the source code, as a formatted string, depending on the value of <code>SourceRepository</code> </p> <ul> <li> <p>For <code>CodeCommit</code>, the format is the repository name and commit ID, separated by a forward slash. For example, <code>my-git-repo/265cfa0cf6af46153527f55d6503ec030551f57a</code>.</p> </li> <li> <p>For <code>S3</code>, the format is the S3 bucket name and object key, separated by a forward slash. For example, <code>my-s3-bucket/Folders/my-source-file</code>.</p> </li> </ul>',
    ),
  ),
}).describe('Location of the source code for an application version.')

export type SourceBuildInformation = typeof SourceBuildInformationSchema.infer

export const S3BucketSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type S3Bucket = typeof S3BucketSchema.infer

export const S3KeySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type S3Key = typeof S3KeySchema.infer

export const S3LocationSchema = type({
  'S3Bucket?': type(S3BucketSchema).and(
    type('unknown').describe('The Amazon S3 bucket where the data is located.'),
  ),
  'S3Key?': type(S3KeySchema).and(
    type('unknown').describe('The Amazon S3 key where the data is located.'),
  ),
}).describe('The bucket and key of an item stored in Amazon S3.')

export type S3Location = typeof S3LocationSchema.infer

export const ApplicationVersionStatusSchema = type(
  "'Processed' | 'Unprocessed' | 'Failed' | 'Processing' | 'Building'",
)

export type ApplicationVersionStatus = typeof ApplicationVersionStatusSchema.infer

export const ApplicationVersionDescriptionSchema = type({
  'ApplicationVersionArn?': type(ApplicationVersionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the application version.'),
  ),
  'ApplicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of the application to which the application version belongs.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the application version.'),
  ),
  'VersionLabel?': type(VersionLabelSchema).and(
    type('unknown').describe('A unique identifier for the application version.'),
  ),
  'SourceBuildInformation?': type(SourceBuildInformationSchema).and(
    type('unknown').describe(
      "If the version's source code was retrieved from AWS CodeCommit, the location of the source code for the application version.",
    ),
  ),
  'BuildArn?': type(StringSchema).and(
    type('unknown').describe('Reference to the artifact from the AWS CodeBuild build.'),
  ),
  'SourceBundle?': type(S3LocationSchema).and(
    type('unknown').describe(
      "The storage location of the application version's source bundle in Amazon S3.",
    ),
  ),
  'DateCreated?': type(CreationDateSchema).and(
    type('unknown').describe('The creation date of the application version.'),
  ),
  'DateUpdated?': type(UpdateDateSchema).and(
    type('unknown').describe('The last modified date of the application version.'),
  ),
  'Status?': type(ApplicationVersionStatusSchema).and(
    type('unknown').describe(
      "<p>The processing status of the application version. Reflects the state of the application version during its creation. Many of the values are only applicable if you specified <code>True</code> for the <code>Process</code> parameter of the <code>CreateApplicationVersion</code> action. The following list describes the possible values.</p> <ul> <li> <p> <code>Unprocessed</code> – Application version wasn't pre-processed or validated. Elastic Beanstalk will validate configuration files during deployment of the application version to an environment.</p> </li> <li> <p> <code>Processing</code> – Elastic Beanstalk is currently processing the application version.</p> </li> <li> <p> <code>Building</code> – Application version is currently undergoing an AWS CodeBuild build.</p> </li> <li> <p> <code>Processed</code> – Elastic Beanstalk was successfully pre-processed and validated.</p> </li> <li> <p> <code>Failed</code> – Either the AWS CodeBuild build failed or configuration files didn't pass validation. This application version isn't usable.</p> </li> </ul>",
    ),
  ),
}).describe('Describes the properties of an application version.')

export type ApplicationVersionDescription = typeof ApplicationVersionDescriptionSchema.infer

export const ApplicationVersionDescriptionMessageSchema = type({
  'ApplicationVersion?': type(ApplicationVersionDescriptionSchema).and(
    type('unknown').describe(
      ' The <a>ApplicationVersionDescription</a> of the application version. ',
    ),
  ),
}).describe('Result message wrapping a single description of an application version.')

export type ApplicationVersionDescriptionMessage =
  typeof ApplicationVersionDescriptionMessageSchema.infer

export const NonEmptyStringSchema = type('string').and(/.*\S.*/)

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const ComputeTypeSchema = type(
  "'BUILD_GENERAL1_SMALL' | 'BUILD_GENERAL1_MEDIUM' | 'BUILD_GENERAL1_LARGE'",
)

export type ComputeType = typeof ComputeTypeSchema.infer

export const TooManyApplicationVersionsExceptionSchema = type('unknown')

export type TooManyApplicationVersionsException =
  typeof TooManyApplicationVersionsExceptionSchema.infer

export const S3LocationNotInServiceRegionExceptionSchema = type('unknown')

export type S3LocationNotInServiceRegionException =
  typeof S3LocationNotInServiceRegionExceptionSchema.infer

export const CodeBuildNotInServiceRegionExceptionSchema = type('unknown')

export type CodeBuildNotInServiceRegionException =
  typeof CodeBuildNotInServiceRegionExceptionSchema.infer

export const ConfigurationDeploymentStatusSchema = type("'deployed' | 'pending' | 'failed'")

export type ConfigurationDeploymentStatus = typeof ConfigurationDeploymentStatusSchema.infer

export const ResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceName = typeof ResourceNameSchema.infer

export const OptionNamespaceSchema = type('string')

export type OptionNamespace = typeof OptionNamespaceSchema.infer

export const ConfigurationOptionNameSchema = type('string')

export type ConfigurationOptionName = typeof ConfigurationOptionNameSchema.infer

export const ConfigurationOptionValueSchema = type('string')

export type ConfigurationOptionValue = typeof ConfigurationOptionValueSchema.infer

export const ConfigurationOptionSettingSchema = type({
  'ResourceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'A unique resource name for the option setting. Use it for a time–based scaling configuration option.',
    ),
  ),
  'Namespace?': type(OptionNamespaceSchema).and(
    type('unknown').describe(
      "A unique namespace that identifies the option's associated AWS resource.",
    ),
  ),
  'OptionName?': type(ConfigurationOptionNameSchema).and(
    type('unknown').describe('The name of the configuration option.'),
  ),
  'Value?': type(ConfigurationOptionValueSchema).and(
    type('unknown').describe('The current value for the configuration option.'),
  ),
}).describe(
  'A specification identifying an individual configuration option along with its current value. For a list of possible namespaces and option values, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/command-options.html">Option Values</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>. ',
)

export type ConfigurationOptionSetting = typeof ConfigurationOptionSettingSchema.infer

export const ConfigurationOptionSettingsListSchema = type(ConfigurationOptionSettingSchema).array()

export type ConfigurationOptionSettingsList = typeof ConfigurationOptionSettingsListSchema.infer

export const ConfigurationSettingsDescriptionSchema = type({
  'SolutionStackName?': type(SolutionStackNameSchema).and(
    type('unknown').describe('The name of the solution stack this configuration set uses.'),
  ),
  'PlatformArn?': type(PlatformArnSchema).and(
    type('unknown').describe('The ARN of the platform version.'),
  ),
  'ApplicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application associated with this configuration set.'),
  ),
  'TemplateName?': type(ConfigurationTemplateNameSchema).and(
    type('unknown').describe(
      ' If not <code>null</code>, the name of the configuration template for this configuration set. ',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Describes this configuration set.'),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      ' If not <code>null</code>, the name of the environment for this configuration set. ',
    ),
  ),
  'DeploymentStatus?': type(ConfigurationDeploymentStatusSchema).and(
    type('unknown').describe(
      '<p> If this configuration set is associated with an environment, the <code>DeploymentStatus</code> parameter indicates the deployment status of this configuration set: </p> <ul> <li> <p> <code>null</code>: This configuration is not associated with a running environment.</p> </li> <li> <p> <code>pending</code>: This is a draft configuration that is not deployed to the associated environment but is in the process of deploying.</p> </li> <li> <p> <code>deployed</code>: This is the configuration that is currently deployed to the associated running environment.</p> </li> <li> <p> <code>failed</code>: This is a draft configuration that failed to successfully deploy.</p> </li> </ul>',
    ),
  ),
  'DateCreated?': type(CreationDateSchema).and(
    type('unknown').describe('The date (in UTC time) when this configuration set was created.'),
  ),
  'DateUpdated?': type(UpdateDateSchema).and(
    type('unknown').describe(
      'The date (in UTC time) when this configuration set was last modified.',
    ),
  ),
  'OptionSettings?': type(ConfigurationOptionSettingsListSchema).and(
    type('unknown').describe(
      'A list of the configuration options and their values in this configuration set.',
    ),
  ),
}).describe('Describes the settings for a configuration set.')

export type ConfigurationSettingsDescription = typeof ConfigurationSettingsDescriptionSchema.infer

export const TooManyBucketsExceptionSchema = type('unknown')

export type TooManyBucketsException = typeof TooManyBucketsExceptionSchema.infer

export const TooManyConfigurationTemplatesExceptionSchema = type('unknown')

export type TooManyConfigurationTemplatesException =
  typeof TooManyConfigurationTemplatesExceptionSchema.infer

export const OptionSpecificationSchema = type({
  'ResourceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'A unique resource name for a time-based scaling configuration option.',
    ),
  ),
  'Namespace?': type(OptionNamespaceSchema).and(
    type('unknown').describe(
      "A unique namespace identifying the option's associated AWS resource.",
    ),
  ),
  'OptionName?': type(ConfigurationOptionNameSchema).and(
    type('unknown').describe('The name of the configuration option.'),
  ),
}).describe('A specification identifying an individual configuration option.')

export type OptionSpecification = typeof OptionSpecificationSchema.infer

export const PlatformOwnerSchema = type('string')

export type PlatformOwner = typeof PlatformOwnerSchema.infer

export const PlatformStatusSchema = type("'Creating' | 'Failed' | 'Ready' | 'Deleting' | 'Deleted'")

export type PlatformStatus = typeof PlatformStatusSchema.infer

export const PlatformCategorySchema = type('string')

export type PlatformCategory = typeof PlatformCategorySchema.infer

export const OperatingSystemNameSchema = type('string')

export type OperatingSystemName = typeof OperatingSystemNameSchema.infer

export const OperatingSystemVersionSchema = type('string')

export type OperatingSystemVersion = typeof OperatingSystemVersionSchema.infer

export const SupportedTierSchema = type('string')

export type SupportedTier = typeof SupportedTierSchema.infer

export const SupportedTierListSchema = type(SupportedTierSchema).array()

export type SupportedTierList = typeof SupportedTierListSchema.infer

export const SupportedAddonSchema = type('string')

export type SupportedAddon = typeof SupportedAddonSchema.infer

export const SupportedAddonListSchema = type(SupportedAddonSchema).array()

export type SupportedAddonList = typeof SupportedAddonListSchema.infer

export const PlatformLifecycleStateSchema = type('string')

export type PlatformLifecycleState = typeof PlatformLifecycleStateSchema.infer

export const PlatformVersionSchema = type('string')

export type PlatformVersion = typeof PlatformVersionSchema.infer

export const BranchNameSchema = type('string')

export type BranchName = typeof BranchNameSchema.infer

export const PlatformBranchLifecycleStateSchema = type('string')

export type PlatformBranchLifecycleState = typeof PlatformBranchLifecycleStateSchema.infer

export const PlatformSummarySchema = type({
  'PlatformArn?': type(PlatformArnSchema).and(
    type('unknown').describe('The ARN of the platform version.'),
  ),
  'PlatformOwner?': type(PlatformOwnerSchema).and(
    type('unknown').describe('The AWS account ID of the person who created the platform version.'),
  ),
  'PlatformStatus?': type(PlatformStatusSchema).and(
    type('unknown').describe(
      'The status of the platform version. You can create an environment from the platform version once it is ready.',
    ),
  ),
  'PlatformCategory?': type(PlatformCategorySchema).and(
    type('unknown').describe('The category of platform version.'),
  ),
  'OperatingSystemName?': type(OperatingSystemNameSchema).and(
    type('unknown').describe('The operating system used by the platform version.'),
  ),
  'OperatingSystemVersion?': type(OperatingSystemVersionSchema).and(
    type('unknown').describe('The version of the operating system used by the platform version.'),
  ),
  'SupportedTierList?': type(SupportedTierListSchema).and(
    type('unknown').describe('The tiers in which the platform version runs.'),
  ),
  'SupportedAddonList?': type(SupportedAddonListSchema).and(
    type('unknown').describe('The additions associated with the platform version.'),
  ),
  'PlatformLifecycleState?': type(PlatformLifecycleStateSchema).and(
    type('unknown').describe(
      "<p>The state of the platform version in its lifecycle.</p> <p>Possible values: <code>recommended</code> | empty</p> <p>If an empty value is returned, the platform version is supported but isn't the recommended one for its branch.</p>",
    ),
  ),
  'PlatformVersion?': type(PlatformVersionSchema).and(
    type('unknown').describe('The version string of the platform version.'),
  ),
  'PlatformBranchName?': type(BranchNameSchema).and(
    type('unknown').describe('The platform branch to which the platform version belongs.'),
  ),
  'PlatformBranchLifecycleState?': type(PlatformBranchLifecycleStateSchema).and(
    type('unknown').describe(
      "<p>The state of the platform version's branch in its lifecycle.</p> <p>Possible values: <code>beta</code> | <code>supported</code> | <code>deprecated</code> | <code>retired</code> </p>",
    ),
  ),
}).describe('Summary information about a platform version.')

export type PlatformSummary = typeof PlatformSummarySchema.infer

export const ARNSchema = type('string')

export type ARN = typeof ARNSchema.infer

export const BuilderSchema = type({
  'ARN?': type(ARNSchema).and(type('unknown').describe('The ARN of the builder.')),
}).describe('The builder used to build the custom platform.')

export type Builder = typeof BuilderSchema.infer

export const CreatePlatformVersionResultSchema = type({
  'PlatformSummary?': type(PlatformSummarySchema).and(
    type('unknown').describe('Detailed information about the new version of the custom platform.'),
  ),
  'Builder?': type(BuilderSchema).and(
    type('unknown').describe('The builder used to create the custom platform.'),
  ),
})

export type CreatePlatformVersionResult = typeof CreatePlatformVersionResultSchema.infer

export const TooManyPlatformsExceptionSchema = type('unknown')

export type TooManyPlatformsException = typeof TooManyPlatformsExceptionSchema.infer

export const CreateStorageLocationResultMessageSchema = type({
  'S3Bucket?': type(S3BucketSchema).and(
    type('unknown').describe('The name of the Amazon S3 bucket created.'),
  ),
}).describe('Results of a <a>CreateStorageLocationResult</a> call.')

export type CreateStorageLocationResultMessage =
  typeof CreateStorageLocationResultMessageSchema.infer

export const S3SubscriptionRequiredExceptionSchema = type('unknown')

export type S3SubscriptionRequiredException = typeof S3SubscriptionRequiredExceptionSchema.infer

export const OperationInProgressExceptionSchema = type('unknown')

export type OperationInProgressException = typeof OperationInProgressExceptionSchema.infer

export const SourceBundleDeletionExceptionSchema = type('unknown')

export type SourceBundleDeletionException = typeof SourceBundleDeletionExceptionSchema.infer

export const DeletePlatformVersionResultSchema = type({
  'PlatformSummary?': type(PlatformSummarySchema).and(
    type('unknown').describe('Detailed information about the version of the custom platform.'),
  ),
})

export type DeletePlatformVersionResult = typeof DeletePlatformVersionResultSchema.infer

export const PlatformVersionStillReferencedExceptionSchema = type('unknown')

export type PlatformVersionStillReferencedException =
  typeof PlatformVersionStillReferencedExceptionSchema.infer

export const ResourceQuotaSchema = type({
  'Maximum?': type(BoxedIntSchema).and(
    type('unknown').describe(
      'The maximum number of instances of this Elastic Beanstalk resource type that an AWS account can use.',
    ),
  ),
}).describe(
  "The AWS Elastic Beanstalk quota information for a single resource type in an AWS account. It reflects the resource's limits for this account.",
)

export type ResourceQuota = typeof ResourceQuotaSchema.infer

export const ResourceQuotasSchema = type({
  'ApplicationQuota?': type(ResourceQuotaSchema).and(
    type('unknown').describe('The quota for applications in the AWS account.'),
  ),
  'ApplicationVersionQuota?': type(ResourceQuotaSchema).and(
    type('unknown').describe('The quota for application versions in the AWS account.'),
  ),
  'EnvironmentQuota?': type(ResourceQuotaSchema).and(
    type('unknown').describe('The quota for environments in the AWS account.'),
  ),
  'ConfigurationTemplateQuota?': type(ResourceQuotaSchema).and(
    type('unknown').describe('The quota for configuration templates in the AWS account.'),
  ),
  'CustomPlatformQuota?': type(ResourceQuotaSchema).and(
    type('unknown').describe('The quota for custom platforms in the AWS account.'),
  ),
}).describe(
  'A set of per-resource AWS Elastic Beanstalk quotas associated with an AWS account. They reflect Elastic Beanstalk resource limits for this account.',
)

export type ResourceQuotas = typeof ResourceQuotasSchema.infer

export const DescribeAccountAttributesResultSchema = type({
  'ResourceQuotas?': type(ResourceQuotasSchema).and(
    type('unknown').describe(
      'The Elastic Beanstalk resource quotas associated with the calling AWS account.',
    ),
  ),
})

export type DescribeAccountAttributesResult = typeof DescribeAccountAttributesResultSchema.infer

export const ApplicationVersionDescriptionListSchema = type(
  ApplicationVersionDescriptionSchema,
).array()

export type ApplicationVersionDescriptionList = typeof ApplicationVersionDescriptionListSchema.infer

export const ApplicationVersionDescriptionsMessageSchema = type({
  'ApplicationVersions?': type(ApplicationVersionDescriptionListSchema).and(
    type('unknown').describe(
      'List of <code>ApplicationVersionDescription</code> objects sorted in order of creation.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'In a paginated request, the token that you can pass in a subsequent request to get the next response page.',
    ),
  ),
}).describe('Result message wrapping a list of application version descriptions.')

export type ApplicationVersionDescriptionsMessage =
  typeof ApplicationVersionDescriptionsMessageSchema.infer

export const ApplicationDescriptionListSchema = type(ApplicationDescriptionSchema).array()

export type ApplicationDescriptionList = typeof ApplicationDescriptionListSchema.infer

export const ApplicationDescriptionsMessageSchema = type({
  'Applications?': type(ApplicationDescriptionListSchema).and(
    type('unknown').describe('This parameter contains a list of <a>ApplicationDescription</a>.'),
  ),
}).describe('Result message containing a list of application descriptions.')

export type ApplicationDescriptionsMessage = typeof ApplicationDescriptionsMessageSchema.infer

export const ConfigurationOptionDefaultValueSchema = type('string')

export type ConfigurationOptionDefaultValue = typeof ConfigurationOptionDefaultValueSchema.infer

export const ConfigurationOptionSeveritySchema = type('string')

export type ConfigurationOptionSeverity = typeof ConfigurationOptionSeveritySchema.infer

export const UserDefinedOptionSchema = type('boolean')

export type UserDefinedOption = typeof UserDefinedOptionSchema.infer

export const ConfigurationOptionValueTypeSchema = type("'Scalar' | 'List'")

export type ConfigurationOptionValueType = typeof ConfigurationOptionValueTypeSchema.infer

export const ConfigurationOptionPossibleValueSchema = type('string')

export type ConfigurationOptionPossibleValue = typeof ConfigurationOptionPossibleValueSchema.infer

export const ConfigurationOptionPossibleValuesSchema = type(
  ConfigurationOptionPossibleValueSchema,
).array()

export type ConfigurationOptionPossibleValues = typeof ConfigurationOptionPossibleValuesSchema.infer

export const OptionRestrictionMinValueSchema = type('number.integer')

export type OptionRestrictionMinValue = typeof OptionRestrictionMinValueSchema.infer

export const OptionRestrictionMaxValueSchema = type('number.integer')

export type OptionRestrictionMaxValue = typeof OptionRestrictionMaxValueSchema.infer

export const OptionRestrictionMaxLengthSchema = type('number.integer')

export type OptionRestrictionMaxLength = typeof OptionRestrictionMaxLengthSchema.infer

export const RegexPatternSchema = type('string')

export type RegexPattern = typeof RegexPatternSchema.infer

export const RegexLabelSchema = type('string')

export type RegexLabel = typeof RegexLabelSchema.infer

export const OptionRestrictionRegexSchema = type({
  'Pattern?': type(RegexPatternSchema).and(
    type('unknown').describe(
      'The regular expression pattern that a string configuration option value with this restriction must match.',
    ),
  ),
  'Label?': type(RegexLabelSchema).and(
    type('unknown').describe('A unique name representing this regular expression.'),
  ),
}).describe(
  'A regular expression representing a restriction on a string configuration option value.',
)

export type OptionRestrictionRegex = typeof OptionRestrictionRegexSchema.infer

export const ConfigurationOptionDescriptionSchema = type({
  'Namespace?': type(OptionNamespaceSchema).and(
    type('unknown').describe(
      "A unique namespace identifying the option's associated AWS resource.",
    ),
  ),
  'Name?': type(ConfigurationOptionNameSchema).and(
    type('unknown').describe('The name of the configuration option.'),
  ),
  'DefaultValue?': type(ConfigurationOptionDefaultValueSchema).and(
    type('unknown').describe('The default value for this configuration option.'),
  ),
  'ChangeSeverity?': type(ConfigurationOptionSeveritySchema).and(
    type('unknown').describe(
      '<p>An indication of which action is required if the value for this configuration option changes:</p> <ul> <li> <p> <code>NoInterruption</code> : There is no interruption to the environment or application availability.</p> </li> <li> <p> <code>RestartEnvironment</code> : The environment is entirely restarted, all AWS resources are deleted and recreated, and the environment is unavailable during the process.</p> </li> <li> <p> <code>RestartApplicationServer</code> : The environment is available the entire time. However, a short application outage occurs when the application servers on the running Amazon EC2 instances are restarted.</p> </li> </ul>',
    ),
  ),
  'UserDefined?': type(UserDefinedOptionSchema).and(
    type('unknown').describe(
      '<p>An indication of whether the user defined this configuration option:</p> <ul> <li> <p> <code>true</code> : This configuration option was defined by the user. It is a valid choice for specifying if this as an <code>Option to Remove</code> when updating configuration settings. </p> </li> <li> <p> <code>false</code> : This configuration was not defined by the user.</p> </li> </ul> <p> Constraint: You can remove only <code>UserDefined</code> options from a configuration. </p> <p> Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'ValueType?': type(ConfigurationOptionValueTypeSchema).and(
    type('unknown').describe(
      '<p>An indication of which type of values this option has and whether it is allowable to select one or more than one of the possible values:</p> <ul> <li> <p> <code>Scalar</code> : Values for this option are a single selection from the possible values, or an unformatted string, or numeric value governed by the <code>MIN/MAX/Regex</code> constraints.</p> </li> <li> <p> <code>List</code> : Values for this option are multiple selections from the possible values.</p> </li> <li> <p> <code>Boolean</code> : Values for this option are either <code>true</code> or <code>false</code> .</p> </li> <li> <p> <code>Json</code> : Values for this option are a JSON representation of a <code>ConfigDocument</code>.</p> </li> </ul>',
    ),
  ),
  'ValueOptions?': type(ConfigurationOptionPossibleValuesSchema).and(
    type('unknown').describe(
      'If specified, values for the configuration option are selected from this list.',
    ),
  ),
  'MinValue?': type(OptionRestrictionMinValueSchema).and(
    type('unknown').describe(
      'If specified, the configuration option must be a numeric value greater than this value.',
    ),
  ),
  'MaxValue?': type(OptionRestrictionMaxValueSchema).and(
    type('unknown').describe(
      'If specified, the configuration option must be a numeric value less than this value.',
    ),
  ),
  'MaxLength?': type(OptionRestrictionMaxLengthSchema).and(
    type('unknown').describe(
      'If specified, the configuration option must be a string value no longer than this value.',
    ),
  ),
  'Regex?': type(OptionRestrictionRegexSchema).and(
    type('unknown').describe(
      'If specified, the configuration option must be a string value that satisfies this regular expression.',
    ),
  ),
}).describe('Describes the possible values for a configuration option.')

export type ConfigurationOptionDescription = typeof ConfigurationOptionDescriptionSchema.infer

export const ConfigurationOptionDescriptionsListSchema = type(
  ConfigurationOptionDescriptionSchema,
).array()

export type ConfigurationOptionDescriptionsList =
  typeof ConfigurationOptionDescriptionsListSchema.infer

export const ConfigurationOptionsDescriptionSchema = type({
  'SolutionStackName?': type(SolutionStackNameSchema).and(
    type('unknown').describe(
      'The name of the solution stack these configuration options belong to.',
    ),
  ),
  'PlatformArn?': type(PlatformArnSchema).and(
    type('unknown').describe('The ARN of the platform version.'),
  ),
  'Options?': type(ConfigurationOptionDescriptionsListSchema).and(
    type('unknown').describe(' A list of <a>ConfigurationOptionDescription</a>. '),
  ),
}).describe('Describes the settings for a specified configuration set.')

export type ConfigurationOptionsDescription = typeof ConfigurationOptionsDescriptionSchema.infer

export const ConfigurationSettingsDescriptionListSchema = type(
  ConfigurationSettingsDescriptionSchema,
).array()

export type ConfigurationSettingsDescriptionList =
  typeof ConfigurationSettingsDescriptionListSchema.infer

export const ConfigurationSettingsDescriptionsSchema = type({
  'ConfigurationSettings?': type(ConfigurationSettingsDescriptionListSchema).and(
    type('unknown').describe(' A list of <a>ConfigurationSettingsDescription</a>. '),
  ),
}).describe('The results from a request to change the configuration settings of an environment.')

export type ConfigurationSettingsDescriptions = typeof ConfigurationSettingsDescriptionsSchema.infer

export const CauseSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Cause = typeof CauseSchema.infer

export const CausesSchema = type(CauseSchema).array()

export type Causes = typeof CausesSchema.infer

export const NullableIntegerSchema = type('number.integer')

export type NullableInteger = typeof NullableIntegerSchema.infer

export const RequestCountSchema = type('number.integer')

export type RequestCount = typeof RequestCountSchema.infer

export const StatusCodesSchema = type({
  'Status2xx?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The percentage of requests over the last 10 seconds that resulted in a 2xx (200, 201, etc.) status code.',
    ),
  ),
  'Status3xx?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The percentage of requests over the last 10 seconds that resulted in a 3xx (300, 301, etc.) status code.',
    ),
  ),
  'Status4xx?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The percentage of requests over the last 10 seconds that resulted in a 4xx (400, 401, etc.) status code.',
    ),
  ),
  'Status5xx?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The percentage of requests over the last 10 seconds that resulted in a 5xx (500, 501, etc.) status code.',
    ),
  ),
}).describe(
  'Represents the percentage of requests over the last 10 seconds that resulted in each type of status code response. For more information, see <a href="http://www.w3.org/Protocols/rfc2616/rfc2616-sec10.html">Status Code Definitions</a>.',
)

export type StatusCodes = typeof StatusCodesSchema.infer

export const NullableDoubleSchema = type('number')

export type NullableDouble = typeof NullableDoubleSchema.infer

export const LatencySchema = type({
  'P999?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'The average latency for the slowest 0.1 percent of requests over the last 10 seconds.',
    ),
  ),
  'P99?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'The average latency for the slowest 1 percent of requests over the last 10 seconds.',
    ),
  ),
  'P95?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'The average latency for the slowest 5 percent of requests over the last 10 seconds.',
    ),
  ),
  'P90?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'The average latency for the slowest 10 percent of requests over the last 10 seconds.',
    ),
  ),
  'P85?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'The average latency for the slowest 15 percent of requests over the last 10 seconds.',
    ),
  ),
  'P75?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'The average latency for the slowest 25 percent of requests over the last 10 seconds.',
    ),
  ),
  'P50?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'The average latency for the slowest 50 percent of requests over the last 10 seconds.',
    ),
  ),
  'P10?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'The average latency for the slowest 90 percent of requests over the last 10 seconds.',
    ),
  ),
}).describe(
  'Represents the average latency for the slowest X percent of requests over the last 10 seconds.',
)

export type Latency = typeof LatencySchema.infer

export const ApplicationMetricsSchema = type({
  'Duration?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The amount of time that the metrics cover (usually 10 seconds). For example, you might have 5 requests (<code>request_count</code>) within the most recent time slice of 10 seconds (<code>duration</code>).',
    ),
  ),
  'RequestCount?': type(RequestCountSchema).and(
    type('unknown').describe(
      'Average number of requests handled by the web server per second over the last 10 seconds.',
    ),
  ),
  'StatusCodes?': type(StatusCodesSchema).and(
    type('unknown').describe(
      'Represents the percentage of requests over the last 10 seconds that resulted in each type of status code response.',
    ),
  ),
  'Latency?': type(LatencySchema).and(
    type('unknown').describe(
      'Represents the average latency for the slowest X percent of requests over the last 10 seconds. Latencies are in seconds with one millisecond resolution.',
    ),
  ),
}).describe('Application request metrics for an AWS Elastic Beanstalk environment.')

export type ApplicationMetrics = typeof ApplicationMetricsSchema.infer

export const InstanceHealthSummarySchema = type({
  'NoData?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      ' <b>Grey.</b> AWS Elastic Beanstalk and the health agent are reporting no data on an instance.',
    ),
  ),
  'Unknown?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      ' <b>Grey.</b> AWS Elastic Beanstalk and the health agent are reporting an insufficient amount of data on an instance.',
    ),
  ),
  'Pending?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      ' <b>Grey.</b> An operation is in progress on an instance within the command timeout.',
    ),
  ),
  'Ok?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      ' <b>Green.</b> An instance is passing health checks and the health agent is not reporting any problems.',
    ),
  ),
  'Info?': type(NullableIntegerSchema).and(
    type('unknown').describe(' <b>Green.</b> An operation is in progress on an instance.'),
  ),
  'Warning?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      ' <b>Yellow.</b> The health agent is reporting a moderate number of request failures or other issues for an instance or environment.',
    ),
  ),
  'Degraded?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      ' <b>Red.</b> The health agent is reporting a high number of request failures or other issues for an instance or environment.',
    ),
  ),
  'Severe?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      ' <b>Red.</b> The health agent is reporting a very high number of request failures or other issues for an instance or environment.',
    ),
  ),
}).describe(
  'Represents summary information about the health of an instance. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
)

export type InstanceHealthSummary = typeof InstanceHealthSummarySchema.infer

export const RefreshedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type RefreshedAt = typeof RefreshedAtSchema.infer

export const DescribeEnvironmentHealthResultSchema = type({
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe("The environment's name."),
  ),
  'HealthStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">health status</a> of the environment. For example, <code>Ok</code>.',
    ),
  ),
  'Status?': type(EnvironmentHealthSchema).and(
    type('unknown').describe(
      "The environment's operational status. <code>Ready</code>, <code>Launching</code>, <code>Updating</code>, <code>Terminating</code>, or <code>Terminated</code>.",
    ),
  ),
  'Color?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">health color</a> of the environment.',
    ),
  ),
  'Causes?': type(CausesSchema).and(
    type('unknown').describe(
      "Descriptions of the data that contributed to the environment's current health status.",
    ),
  ),
  'ApplicationMetrics?': type(ApplicationMetricsSchema).and(
    type('unknown').describe('Application request metrics for the environment.'),
  ),
  'InstancesHealth?': type(InstanceHealthSummarySchema).and(
    type('unknown').describe('Summary health information for the instances in the environment.'),
  ),
  'RefreshedAt?': type(RefreshedAtSchema).and(
    type('unknown').describe('The date and time that the health information was retrieved.'),
  ),
}).describe('Health details for an AWS Elastic Beanstalk environment.')

export type DescribeEnvironmentHealthResult = typeof DescribeEnvironmentHealthResultSchema.infer

export const EnvironmentHealthAttributeSchema = type(
  "'Status' | 'Color' | 'Causes' | 'ApplicationMetrics' | 'InstancesHealth' | 'All' | 'HealthStatus' | 'RefreshedAt'",
)

export type EnvironmentHealthAttribute = typeof EnvironmentHealthAttributeSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const FailureTypeSchema = type(
  "'UpdateCancelled' | 'CancellationFailed' | 'RollbackFailed' | 'RollbackSuccessful' | 'InternalFailure' | 'InvalidEnvironmentState' | 'PermissionsError'",
)

export type FailureType = typeof FailureTypeSchema.infer

export const ActionHistoryStatusSchema = type("'Completed' | 'Failed' | 'Unknown'")

export type ActionHistoryStatus = typeof ActionHistoryStatusSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const ManagedActionHistoryItemSchema = type({
  'ActionId?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the managed action.'),
  ),
  'ActionType?': type(ActionTypeSchema).and(
    type('unknown').describe('The type of the managed action.'),
  ),
  'ActionDescription?': type(StringSchema).and(
    type('unknown').describe('A description of the managed action.'),
  ),
  'FailureType?': type(FailureTypeSchema).and(
    type('unknown').describe('If the action failed, the type of failure.'),
  ),
  'Status?': type(ActionHistoryStatusSchema).and(
    type('unknown').describe('The status of the action.'),
  ),
  'FailureDescription?': type(StringSchema).and(
    type('unknown').describe('If the action failed, a description of the failure.'),
  ),
  'ExecutedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the action started executing.'),
  ),
  'FinishedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the action finished executing.'),
  ),
}).describe('The record of a completed or failed managed action.')

export type ManagedActionHistoryItem = typeof ManagedActionHistoryItemSchema.infer

export const ManagedActionHistoryItemsSchema = type(
  type(ManagedActionHistoryItemSchema).array(),
).and(type('1 <= unknown[] <= 100'))

export type ManagedActionHistoryItems = typeof ManagedActionHistoryItemsSchema.infer

export const DescribeEnvironmentManagedActionHistoryResultSchema = type({
  'ManagedActionHistoryItems?': type(ManagedActionHistoryItemsSchema).and(
    type('unknown').describe('A list of completed and failed managed actions.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A pagination token that you pass to <a>DescribeEnvironmentManagedActionHistory</a> to get the next page of results.',
    ),
  ),
}).describe('A result message containing a list of completed and failed managed actions.')

export type DescribeEnvironmentManagedActionHistoryResult =
  typeof DescribeEnvironmentManagedActionHistoryResultSchema.infer

export const ActionStatusSchema = type("'Scheduled' | 'Pending' | 'Running' | 'Unknown'")

export type ActionStatus = typeof ActionStatusSchema.infer

export const ManagedActionSchema = type({
  'ActionId?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the managed action.'),
  ),
  'ActionDescription?': type(StringSchema).and(
    type('unknown').describe('A description of the managed action.'),
  ),
  'ActionType?': type(ActionTypeSchema).and(
    type('unknown').describe('The type of managed action.'),
  ),
  'Status?': type(ActionStatusSchema).and(
    type('unknown').describe(
      'The status of the managed action. If the action is <code>Scheduled</code>, you can apply it immediately with <a>ApplyEnvironmentManagedAction</a>.',
    ),
  ),
  'WindowStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The start time of the maintenance window in which the managed action will execute.',
    ),
  ),
}).describe('The record of an upcoming or in-progress managed action.')

export type ManagedAction = typeof ManagedActionSchema.infer

export const ManagedActionsSchema = type(type(ManagedActionSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type ManagedActions = typeof ManagedActionsSchema.infer

export const DescribeEnvironmentManagedActionsResultSchema = type({
  'ManagedActions?': type(ManagedActionsSchema).and(
    type('unknown').describe('A list of upcoming and in-progress managed actions.'),
  ),
}).describe('The result message containing a list of managed actions.')

export type DescribeEnvironmentManagedActionsResult =
  typeof DescribeEnvironmentManagedActionsResultSchema.infer

export const ResourceIdSchema = type('string')

export type ResourceId = typeof ResourceIdSchema.infer

export const AutoScalingGroupSchema = type({
  'Name?': type(ResourceIdSchema).and(
    type('unknown').describe('The name of the <code>AutoScalingGroup</code> . '),
  ),
}).describe('Describes an Auto Scaling launch configuration.')

export type AutoScalingGroup = typeof AutoScalingGroupSchema.infer

export const AutoScalingGroupListSchema = type(AutoScalingGroupSchema).array()

export type AutoScalingGroupList = typeof AutoScalingGroupListSchema.infer

export const InstanceSchema = type({
  'Id?': type(ResourceIdSchema).and(type('unknown').describe('The ID of the Amazon EC2 instance.')),
}).describe('The description of an Amazon EC2 instance.')

export type Instance = typeof InstanceSchema.infer

export const InstanceListSchema = type(InstanceSchema).array()

export type InstanceList = typeof InstanceListSchema.infer

export const LaunchConfigurationSchema = type({
  'Name?': type(ResourceIdSchema).and(
    type('unknown').describe('The name of the launch configuration.'),
  ),
}).describe('Describes an Auto Scaling launch configuration.')

export type LaunchConfiguration = typeof LaunchConfigurationSchema.infer

export const LaunchConfigurationListSchema = type(LaunchConfigurationSchema).array()

export type LaunchConfigurationList = typeof LaunchConfigurationListSchema.infer

export const LaunchTemplateSchema = type({
  'Id?': type(ResourceIdSchema).and(type('unknown').describe('The ID of the launch template.')),
}).describe('Describes an Amazon EC2 launch template.')

export type LaunchTemplate = typeof LaunchTemplateSchema.infer

export const LaunchTemplateListSchema = type(LaunchTemplateSchema).array()

export type LaunchTemplateList = typeof LaunchTemplateListSchema.infer

export const LoadBalancerSchema = type({
  'Name?': type(ResourceIdSchema).and(type('unknown').describe('The name of the LoadBalancer.')),
}).describe('Describes a LoadBalancer.')

export type LoadBalancer = typeof LoadBalancerSchema.infer

export const LoadBalancerListSchema = type(LoadBalancerSchema).array()

export type LoadBalancerList = typeof LoadBalancerListSchema.infer

export const TriggerSchema = type({
  'Name?': type(ResourceIdSchema).and(type('unknown').describe('The name of the trigger.')),
}).describe('Describes a trigger.')

export type Trigger = typeof TriggerSchema.infer

export const TriggerListSchema = type(TriggerSchema).array()

export type TriggerList = typeof TriggerListSchema.infer

export const QueueSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the queue.')),
  'URL?': type(StringSchema).and(type('unknown').describe('The URL of the queue.')),
}).describe('Describes a queue.')

export type Queue = typeof QueueSchema.infer

export const QueueListSchema = type(QueueSchema).array()

export type QueueList = typeof QueueListSchema.infer

export const EnvironmentResourceDescriptionSchema = type({
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe('The name of the environment.'),
  ),
  'AutoScalingGroups?': type(AutoScalingGroupListSchema).and(
    type('unknown').describe(' The <code>AutoScalingGroups</code> used by this environment. '),
  ),
  'Instances?': type(InstanceListSchema).and(
    type('unknown').describe('The Amazon EC2 instances used by this environment.'),
  ),
  'LaunchConfigurations?': type(LaunchConfigurationListSchema).and(
    type('unknown').describe('The Auto Scaling launch configurations in use by this environment.'),
  ),
  'LaunchTemplates?': type(LaunchTemplateListSchema).and(
    type('unknown').describe('The Amazon EC2 launch templates in use by this environment.'),
  ),
  'LoadBalancers?': type(LoadBalancerListSchema).and(
    type('unknown').describe('The LoadBalancers in use by this environment.'),
  ),
  'Triggers?': type(TriggerListSchema).and(
    type('unknown').describe('The <code>AutoScaling</code> triggers in use by this environment. '),
  ),
  'Queues?': type(QueueListSchema).and(
    type('unknown').describe('The queues used by this environment.'),
  ),
}).describe('Describes the AWS resources in use by this environment. This data is live.')

export type EnvironmentResourceDescription = typeof EnvironmentResourceDescriptionSchema.infer

export const EnvironmentResourceDescriptionsMessageSchema = type({
  'EnvironmentResources?': type(EnvironmentResourceDescriptionSchema).and(
    type('unknown').describe(' A list of <a>EnvironmentResourceDescription</a>. '),
  ),
}).describe('Result message containing a list of environment resource descriptions.')

export type EnvironmentResourceDescriptionsMessage =
  typeof EnvironmentResourceDescriptionsMessageSchema.infer

export const EventDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type EventDate = typeof EventDateSchema.infer

export const EventMessageSchema = type('string')

export type EventMessage = typeof EventMessageSchema.infer

export const RequestIdSchema = type('string')

export type RequestId = typeof RequestIdSchema.infer

export const EventSeveritySchema = type("'TRACE' | 'DEBUG' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL'")

export type EventSeverity = typeof EventSeveritySchema.infer

export const EventDescriptionSchema = type({
  'EventDate?': type(EventDateSchema).and(
    type('unknown').describe('The date when the event occurred.'),
  ),
  'Message?': type(EventMessageSchema).and(type('unknown').describe('The event message.')),
  'ApplicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe('The application associated with the event.'),
  ),
  'VersionLabel?': type(VersionLabelSchema).and(
    type('unknown').describe(
      'The release label for the application version associated with this event.',
    ),
  ),
  'TemplateName?': type(ConfigurationTemplateNameSchema).and(
    type('unknown').describe('The name of the configuration associated with this event.'),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe('The name of the environment associated with this event.'),
  ),
  'PlatformArn?': type(PlatformArnSchema).and(
    type('unknown').describe('The ARN of the platform version.'),
  ),
  'RequestId?': type(RequestIdSchema).and(
    type('unknown').describe('The web service request ID for the activity of this event.'),
  ),
  'Severity?': type(EventSeveritySchema).and(
    type('unknown').describe('The severity level of this event.'),
  ),
}).describe('Describes an event.')

export type EventDescription = typeof EventDescriptionSchema.infer

export const EventDescriptionListSchema = type(EventDescriptionSchema).array()

export type EventDescriptionList = typeof EventDescriptionListSchema.infer

export const EventDescriptionsMessageSchema = type({
  'Events?': type(EventDescriptionListSchema).and(
    type('unknown').describe(' A list of <a>EventDescription</a>. '),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      ' If returned, this indicates that there are more results to obtain. Use this token in the next <a>DescribeEvents</a> call to get the next batch of events. ',
    ),
  ),
}).describe('Result message wrapping a list of event descriptions.')

export type EventDescriptionsMessage = typeof EventDescriptionsMessageSchema.infer

export const InstanceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type InstanceId = typeof InstanceIdSchema.infer

export const LaunchedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LaunchedAt = typeof LaunchedAtSchema.infer

export const CPUUtilizationSchema = type({
  'User?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'Percentage of time that the CPU has spent in the <code>User</code> state over the last 10 seconds.',
    ),
  ),
  'Nice?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>Nice</code> state over the last 10 seconds.</p>',
    ),
  ),
  'System?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>System</code> state over the last 10 seconds.</p>',
    ),
  ),
  'Idle?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'Percentage of time that the CPU has spent in the <code>Idle</code> state over the last 10 seconds.',
    ),
  ),
  'IOWait?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>I/O Wait</code> state over the last 10 seconds.</p>',
    ),
  ),
  'IRQ?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>IRQ</code> state over the last 10 seconds.</p>',
    ),
  ),
  'SoftIRQ?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      '<p>Available on Linux environments only.</p> <p>Percentage of time that the CPU has spent in the <code>SoftIRQ</code> state over the last 10 seconds.</p>',
    ),
  ),
  'Privileged?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      '<p>Available on Windows environments only.</p> <p>Percentage of time that the CPU has spent in the <code>Privileged</code> state over the last 10 seconds.</p>',
    ),
  ),
}).describe('CPU utilization metrics for an instance.')

export type CPUUtilization = typeof CPUUtilizationSchema.infer

export const LoadAverageValueSchema = type('number')

export type LoadAverageValue = typeof LoadAverageValueSchema.infer

export const LoadAverageSchema = type(LoadAverageValueSchema).array()

export type LoadAverage = typeof LoadAverageSchema.infer

export const SystemStatusSchema = type({
  'CPUUtilization?': type(CPUUtilizationSchema).and(
    type('unknown').describe('CPU utilization metrics for the instance.'),
  ),
  'LoadAverage?': type(LoadAverageSchema).and(
    type('unknown').describe(
      'Load average in the last 1-minute, 5-minute, and 15-minute periods. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-metrics.html#health-enhanced-metrics-os">Operating System Metrics</a>.',
    ),
  ),
}).describe('CPU utilization and load average metrics for an Amazon EC2 instance.')

export type SystemStatus = typeof SystemStatusSchema.infer

export const NullableLongSchema = type('number.integer')

export type NullableLong = typeof NullableLongSchema.infer

export const DeploymentTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DeploymentTimestamp = typeof DeploymentTimestampSchema.infer

export const DeploymentSchema = type({
  'VersionLabel?': type(StringSchema).and(
    type('unknown').describe('The version label of the application version in the deployment.'),
  ),
  'DeploymentId?': type(NullableLongSchema).and(
    type('unknown').describe(
      'The ID of the deployment. This number increases by one each time that you deploy source code or change instance configuration settings.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the deployment:</p> <ul> <li> <p> <code>In Progress</code> : The deployment is in progress.</p> </li> <li> <p> <code>Deployed</code> : The deployment succeeded.</p> </li> <li> <p> <code>Failed</code> : The deployment failed.</p> </li> </ul>',
    ),
  ),
  'DeploymentTime?': type(DeploymentTimestampSchema).and(
    type('unknown').describe(
      '<p>For in-progress deployments, the time that the deployment started.</p> <p>For completed deployments, the time that the deployment ended.</p>',
    ),
  ),
}).describe('Information about an application version deployment.')

export type Deployment = typeof DeploymentSchema.infer

export const SingleInstanceHealthSchema = type({
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe('The ID of the Amazon EC2 instance.'),
  ),
  'HealthStatus?': type(StringSchema).and(
    type('unknown').describe(
      'Returns the health status of the specified instance. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
    ),
  ),
  'Color?': type(StringSchema).and(
    type('unknown').describe(
      'Represents the color indicator that gives you information about the health of the EC2 instance. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
    ),
  ),
  'Causes?': type(CausesSchema).and(
    type('unknown').describe(
      'Represents the causes, which provide more information about the current health status.',
    ),
  ),
  'LaunchedAt?': type(LaunchedAtSchema).and(
    type('unknown').describe('The time at which the EC2 instance was launched.'),
  ),
  'ApplicationMetrics?': type(ApplicationMetricsSchema).and(
    type('unknown').describe('Request metrics from your application.'),
  ),
  'System?': type(SystemStatusSchema).and(
    type('unknown').describe('Operating system metrics from the instance.'),
  ),
  'Deployment?': type(DeploymentSchema).and(
    type('unknown').describe('Information about the most recent deployment to an instance.'),
  ),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe('The availability zone in which the instance runs.'),
  ),
  'InstanceType?': type(StringSchema).and(type('unknown').describe("The instance's type.")),
}).describe(
  'Detailed health information about an Amazon EC2 instance in your Elastic Beanstalk environment.',
)

export type SingleInstanceHealth = typeof SingleInstanceHealthSchema.infer

export const InstanceHealthListSchema = type(SingleInstanceHealthSchema).array()

export type InstanceHealthList = typeof InstanceHealthListSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const DescribeInstancesHealthResultSchema = type({
  'InstanceHealthList?': type(InstanceHealthListSchema).and(
    type('unknown').describe(
      '<p>Detailed health information about each instance.</p> <p>The output differs slightly between Linux and Windows environments. There is a difference in the members that are supported under the <code>&lt;CPUUtilization&gt;</code> type.</p>',
    ),
  ),
  'RefreshedAt?': type(RefreshedAtSchema).and(
    type('unknown').describe('The date and time that the health information was retrieved.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('Pagination token for the next page of results, if available.'),
  ),
}).describe(
  'Detailed health information about the Amazon EC2 instances in an AWS Elastic Beanstalk environment.',
)

export type DescribeInstancesHealthResult = typeof DescribeInstancesHealthResultSchema.infer

export const InstancesHealthAttributeSchema = type(
  "'HealthStatus' | 'Color' | 'Causes' | 'ApplicationMetrics' | 'RefreshedAt' | 'LaunchedAt' | 'System' | 'Deployment' | 'AvailabilityZone' | 'InstanceType' | 'All'",
)

export type InstancesHealthAttribute = typeof InstancesHealthAttributeSchema.infer

export const PlatformNameSchema = type('string')

export type PlatformName = typeof PlatformNameSchema.infer

export const MaintainerSchema = type('string')

export type Maintainer = typeof MaintainerSchema.infer

export const PlatformProgrammingLanguageSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of the programming language.'),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe('The version of the programming language.'),
  ),
}).describe('A programming language supported by the platform.')

export type PlatformProgrammingLanguage = typeof PlatformProgrammingLanguageSchema.infer

export const PlatformProgrammingLanguagesSchema = type(PlatformProgrammingLanguageSchema).array()

export type PlatformProgrammingLanguages = typeof PlatformProgrammingLanguagesSchema.infer

export const PlatformFrameworkSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the framework.')),
  'Version?': type(StringSchema).and(type('unknown').describe('The version of the framework.')),
}).describe('A framework supported by the platform.')

export type PlatformFramework = typeof PlatformFrameworkSchema.infer

export const PlatformFrameworksSchema = type(PlatformFrameworkSchema).array()

export type PlatformFrameworks = typeof PlatformFrameworksSchema.infer

export const VirtualizationTypeSchema = type('string')

export type VirtualizationType = typeof VirtualizationTypeSchema.infer

export const ImageIdSchema = type('string')

export type ImageId = typeof ImageIdSchema.infer

export const CustomAmiSchema = type({
  'VirtualizationType?': type(VirtualizationTypeSchema).and(
    type('unknown').describe('The type of virtualization used to create the custom AMI.'),
  ),
  'ImageId?': type(ImageIdSchema).and(
    type('unknown').describe('THe ID of the image used to create the custom AMI.'),
  ),
}).describe('A custom AMI available to platforms.')

export type CustomAmi = typeof CustomAmiSchema.infer

export const CustomAmiListSchema = type(CustomAmiSchema).array()

export type CustomAmiList = typeof CustomAmiListSchema.infer

export const PlatformDescriptionSchema = type({
  'PlatformArn?': type(PlatformArnSchema).and(
    type('unknown').describe('The ARN of the platform version.'),
  ),
  'PlatformOwner?': type(PlatformOwnerSchema).and(
    type('unknown').describe('The AWS account ID of the person who created the platform version.'),
  ),
  'PlatformName?': type(PlatformNameSchema).and(
    type('unknown').describe('The name of the platform version.'),
  ),
  'PlatformVersion?': type(PlatformVersionSchema).and(
    type('unknown').describe('The version of the platform version.'),
  ),
  'SolutionStackName?': type(SolutionStackNameSchema).and(
    type('unknown').describe('The name of the solution stack used by the platform version.'),
  ),
  'PlatformStatus?': type(PlatformStatusSchema).and(
    type('unknown').describe('The status of the platform version.'),
  ),
  'DateCreated?': type(CreationDateSchema).and(
    type('unknown').describe('The date when the platform version was created.'),
  ),
  'DateUpdated?': type(UpdateDateSchema).and(
    type('unknown').describe('The date when the platform version was last updated.'),
  ),
  'PlatformCategory?': type(PlatformCategorySchema).and(
    type('unknown').describe('The category of the platform version.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the platform version.'),
  ),
  'Maintainer?': type(MaintainerSchema).and(
    type('unknown').describe('Information about the maintainer of the platform version.'),
  ),
  'OperatingSystemName?': type(OperatingSystemNameSchema).and(
    type('unknown').describe('The operating system used by the platform version.'),
  ),
  'OperatingSystemVersion?': type(OperatingSystemVersionSchema).and(
    type('unknown').describe('The version of the operating system used by the platform version.'),
  ),
  'ProgrammingLanguages?': type(PlatformProgrammingLanguagesSchema).and(
    type('unknown').describe('The programming languages supported by the platform version.'),
  ),
  'Frameworks?': type(PlatformFrameworksSchema).and(
    type('unknown').describe('The frameworks supported by the platform version.'),
  ),
  'CustomAmiList?': type(CustomAmiListSchema).and(
    type('unknown').describe('The custom AMIs supported by the platform version.'),
  ),
  'SupportedTierList?': type(SupportedTierListSchema).and(
    type('unknown').describe('The tiers supported by the platform version.'),
  ),
  'SupportedAddonList?': type(SupportedAddonListSchema).and(
    type('unknown').describe('The additions supported by the platform version.'),
  ),
  'PlatformLifecycleState?': type(PlatformLifecycleStateSchema).and(
    type('unknown').describe(
      "<p>The state of the platform version in its lifecycle.</p> <p>Possible values: <code>Recommended</code> | <code>null</code> </p> <p>If a null value is returned, the platform version isn't the recommended one for its branch. Each platform branch has a single recommended platform version, typically the most recent one.</p>",
    ),
  ),
  'PlatformBranchName?': type(BranchNameSchema).and(
    type('unknown').describe('The platform branch to which the platform version belongs.'),
  ),
  'PlatformBranchLifecycleState?': type(PlatformBranchLifecycleStateSchema).and(
    type('unknown').describe(
      "<p>The state of the platform version's branch in its lifecycle.</p> <p>Possible values: <code>Beta</code> | <code>Supported</code> | <code>Deprecated</code> | <code>Retired</code> </p>",
    ),
  ),
}).describe('Detailed information about a platform version.')

export type PlatformDescription = typeof PlatformDescriptionSchema.infer

export const DescribePlatformVersionResultSchema = type({
  'PlatformDescription?': type(PlatformDescriptionSchema).and(
    type('unknown').describe('Detailed information about the platform version.'),
  ),
})

export type DescribePlatformVersionResult = typeof DescribePlatformVersionResultSchema.infer

export const AvailableSolutionStackNamesListSchema = type(SolutionStackNameSchema).array()

export type AvailableSolutionStackNamesList = typeof AvailableSolutionStackNamesListSchema.infer

export const FileTypeExtensionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type FileTypeExtension = typeof FileTypeExtensionSchema.infer

export const SolutionStackFileTypeListSchema = type(FileTypeExtensionSchema).array()

export type SolutionStackFileTypeList = typeof SolutionStackFileTypeListSchema.infer

export const SolutionStackDescriptionSchema = type({
  'SolutionStackName?': type(SolutionStackNameSchema).and(
    type('unknown').describe('The name of the solution stack.'),
  ),
  'PermittedFileTypes?': type(SolutionStackFileTypeListSchema).and(
    type('unknown').describe('The permitted file types allowed for a solution stack.'),
  ),
}).describe('Describes the solution stack.')

export type SolutionStackDescription = typeof SolutionStackDescriptionSchema.infer

export const AvailableSolutionStackDetailsListSchema = type(SolutionStackDescriptionSchema).array()

export type AvailableSolutionStackDetailsList = typeof AvailableSolutionStackDetailsListSchema.infer

export const ListAvailableSolutionStacksResultMessageSchema = type({
  'SolutionStacks?': type(AvailableSolutionStackNamesListSchema).and(
    type('unknown').describe('A list of available solution stacks.'),
  ),
  'SolutionStackDetails?': type(AvailableSolutionStackDetailsListSchema).and(
    type('unknown').describe(
      ' A list of available solution stacks and their <a>SolutionStackDescription</a>. ',
    ),
  ),
}).describe('A list of available AWS Elastic Beanstalk solution stacks.')

export type ListAvailableSolutionStacksResultMessage =
  typeof ListAvailableSolutionStacksResultMessageSchema.infer

export const BranchOrderSchema = type('number.integer')

export type BranchOrder = typeof BranchOrderSchema.infer

export const PlatformBranchSummarySchema = type({
  'PlatformName?': type(PlatformNameSchema).and(
    type('unknown').describe('The name of the platform to which this platform branch belongs.'),
  ),
  'BranchName?': type(BranchNameSchema).and(
    type('unknown').describe('The name of the platform branch.'),
  ),
  'LifecycleState?': type(PlatformBranchLifecycleStateSchema).and(
    type('unknown').describe(
      '<p>The support life cycle state of the platform branch.</p> <p>Possible values: <code>beta</code> | <code>supported</code> | <code>deprecated</code> | <code>retired</code> </p>',
    ),
  ),
  'BranchOrder?': type(BranchOrderSchema).and(
    type('unknown').describe(
      '<p>An ordinal number that designates the order in which platform branches have been added to a platform. This can be helpful, for example, if your code calls the <code>ListPlatformBranches</code> action and then displays a list of platform branches.</p> <p>A larger <code>BranchOrder</code> value designates a newer platform branch within the platform.</p>',
    ),
  ),
  'SupportedTierList?': type(SupportedTierListSchema).and(
    type('unknown').describe(
      '<p>The environment tiers that platform versions in this branch support.</p> <p>Possible values: <code>WebServer/Standard</code> | <code>Worker/SQS/HTTP</code> </p>',
    ),
  ),
}).describe('Summary information about a platform branch.')

export type PlatformBranchSummary = typeof PlatformBranchSummarySchema.infer

export const PlatformBranchSummaryListSchema = type(PlatformBranchSummarySchema).array()

export type PlatformBranchSummaryList = typeof PlatformBranchSummaryListSchema.infer

export const ListPlatformBranchesResultSchema = type({
  'PlatformBranchSummaryList?': type(PlatformBranchSummaryListSchema).and(
    type('unknown').describe('Summary information about the platform branches.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      "In a paginated request, if this value isn't <code>null</code>, it's the token that you can pass in a subsequent request to get the next response page.",
    ),
  ),
})

export type ListPlatformBranchesResult = typeof ListPlatformBranchesResultSchema.infer

export const SearchFilterAttributeSchema = type('string')

export type SearchFilterAttribute = typeof SearchFilterAttributeSchema.infer

export const SearchFilterOperatorSchema = type('string')

export type SearchFilterOperator = typeof SearchFilterOperatorSchema.infer

export const SearchFilterValueSchema = type('string')

export type SearchFilterValue = typeof SearchFilterValueSchema.infer

export const SearchFilterValuesSchema = type(SearchFilterValueSchema).array()

export type SearchFilterValues = typeof SearchFilterValuesSchema.infer

export const SearchFilterSchema = type({
  'Attribute?': type(SearchFilterAttributeSchema).and(
    type('unknown').describe(
      'The result attribute to which the filter values are applied. Valid values vary by API action.',
    ),
  ),
  'Operator?': type(SearchFilterOperatorSchema).and(
    type('unknown').describe(
      'The operator to apply to the <code>Attribute</code> with each of the <code>Values</code>. Valid values vary by <code>Attribute</code>.',
    ),
  ),
  'Values?': type(SearchFilterValuesSchema).and(
    type('unknown').describe(
      'The list of values applied to the <code>Attribute</code> and <code>Operator</code> attributes. Number of values and valid values vary by <code>Attribute</code>.',
    ),
  ),
}).describe(
  "<p>Describes criteria to restrict a list of results.</p> <p>For operators that apply a single value to the attribute, the filter is evaluated as follows: <code>Attribute Operator Values[1]</code> </p> <p>Some operators, e.g. <code>in</code>, can apply multiple values. In this case, the filter is evaluated as a logical union (OR) of applications of the operator to the attribute with each one of the values: <code>(Attribute Operator Values[1]) OR (Attribute Operator Values[2]) OR ...</code> </p> <p>The valid values for attributes of <code>SearchFilter</code> depend on the API action. For valid values, see the reference page for the API action you're calling that takes a <code>SearchFilter</code> parameter.</p>",
)

export type SearchFilter = typeof SearchFilterSchema.infer

export const PlatformSummaryListSchema = type(PlatformSummarySchema).array()

export type PlatformSummaryList = typeof PlatformSummaryListSchema.infer

export const ListPlatformVersionsResultSchema = type({
  'PlatformSummaryList?': type(PlatformSummaryListSchema).and(
    type('unknown').describe('Summary information about the platform versions.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      "In a paginated request, if this value isn't <code>null</code>, it's the token that you can pass in a subsequent request to get the next response page.",
    ),
  ),
})

export type ListPlatformVersionsResult = typeof ListPlatformVersionsResultSchema.infer

export const PlatformFilterTypeSchema = type('string')

export type PlatformFilterType = typeof PlatformFilterTypeSchema.infer

export const PlatformFilterOperatorSchema = type('string')

export type PlatformFilterOperator = typeof PlatformFilterOperatorSchema.infer

export const PlatformFilterValueSchema = type('string')

export type PlatformFilterValue = typeof PlatformFilterValueSchema.infer

export const PlatformFilterValueListSchema = type(PlatformFilterValueSchema).array()

export type PlatformFilterValueList = typeof PlatformFilterValueListSchema.infer

export const PlatformFilterSchema = type({
  'Type?': type(PlatformFilterTypeSchema).and(
    type('unknown').describe(
      '<p>The platform version attribute to which the filter values are applied.</p> <p>Valid values: <code>PlatformName</code> | <code>PlatformVersion</code> | <code>PlatformStatus</code> | <code>PlatformBranchName</code> | <code>PlatformLifecycleState</code> | <code>PlatformOwner</code> | <code>SupportedTier</code> | <code>SupportedAddon</code> | <code>ProgrammingLanguageName</code> | <code>OperatingSystemName</code> </p>',
    ),
  ),
  'Operator?': type(PlatformFilterOperatorSchema).and(
    type('unknown').describe(
      '<p>The operator to apply to the <code>Type</code> with each of the <code>Values</code>.</p> <p>Valid values: <code>=</code> | <code>!=</code> | <code>&lt;</code> | <code>&lt;=</code> | <code>&gt;</code> | <code>&gt;=</code> | <code>contains</code> | <code>begins_with</code> | <code>ends_with</code> </p>',
    ),
  ),
  'Values?': type(PlatformFilterValueListSchema).and(
    type('unknown').describe(
      '<p>The list of values applied to the filtering platform version attribute. Only one value is supported for all current operators.</p> <p>The following list shows valid filter values for some filter attributes.</p> <ul> <li> <p> <code>PlatformStatus</code>: <code>Creating</code> | <code>Failed</code> | <code>Ready</code> | <code>Deleting</code> | <code>Deleted</code> </p> </li> <li> <p> <code>PlatformLifecycleState</code>: <code>recommended</code> </p> </li> <li> <p> <code>SupportedTier</code>: <code>WebServer/Standard</code> | <code>Worker/SQS/HTTP</code> </p> </li> <li> <p> <code>SupportedAddon</code>: <code>Log/S3</code> | <code>Monitoring/Healthd</code> | <code>WorkerDaemon/SQSD</code> </p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Describes criteria to restrict the results when listing platform versions.</p> <p>The filter is evaluated as follows: <code>Type Operator Values[1]</code> </p>',
)

export type PlatformFilter = typeof PlatformFilterSchema.infer

export const ResourceArnSchema = type('string')

export type ResourceArn = typeof ResourceArnSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const ResourceTagsDescriptionMessageSchema = type({
  'ResourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource for which a tag list was requested.',
    ),
  ),
  'ResourceTags?': type(TagListSchema).and(
    type('unknown').describe('A list of tag key-value pairs.'),
  ),
})

export type ResourceTagsDescriptionMessage = typeof ResourceTagsDescriptionMessageSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceTypeNotSupportedExceptionSchema = type('unknown')

export type ResourceTypeNotSupportedException = typeof ResourceTypeNotSupportedExceptionSchema.infer

export const EnvironmentInfoTypeSchema = type("'tail' | 'bundle'")

export type EnvironmentInfoType = typeof EnvironmentInfoTypeSchema.infer

export const Ec2InstanceIdSchema = type('string')

export type Ec2InstanceId = typeof Ec2InstanceIdSchema.infer

export const SampleTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type SampleTimestamp = typeof SampleTimestampSchema.infer

export const MessageSchema = type('string')

export type Message = typeof MessageSchema.infer

export const EnvironmentInfoDescriptionSchema = type({
  'InfoType?': type(EnvironmentInfoTypeSchema).and(
    type('unknown').describe('The type of information retrieved.'),
  ),
  'Ec2InstanceId?': type(Ec2InstanceIdSchema).and(
    type('unknown').describe('The Amazon EC2 Instance ID for this information.'),
  ),
  'SampleTimestamp?': type(SampleTimestampSchema).and(
    type('unknown').describe('The time stamp when this information was retrieved.'),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      '<p>The retrieved information. Currently contains a presigned Amazon S3 URL. The files are deleted after 15 minutes.</p> <p>Anyone in possession of this URL can access the files before they are deleted. Make the URL available only to trusted parties.</p>',
    ),
  ),
}).describe('The information retrieved from the Amazon EC2 instances.')

export type EnvironmentInfoDescription = typeof EnvironmentInfoDescriptionSchema.infer

export const EnvironmentInfoDescriptionListSchema = type(EnvironmentInfoDescriptionSchema).array()

export type EnvironmentInfoDescriptionList = typeof EnvironmentInfoDescriptionListSchema.infer

export const RetrieveEnvironmentInfoResultMessageSchema = type({
  'EnvironmentInfo?': type(EnvironmentInfoDescriptionListSchema).and(
    type('unknown').describe(' The <a>EnvironmentInfoDescription</a> of the environment. '),
  ),
}).describe('Result message containing a description of the requested environment info.')

export type RetrieveEnvironmentInfoResultMessage =
  typeof RetrieveEnvironmentInfoResultMessageSchema.infer

export const ApplicationResourceLifecycleDescriptionMessageSchema = type({
  'ApplicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application.'),
  ),
  'ResourceLifecycleConfig?': type(ApplicationResourceLifecycleConfigSchema).and(
    type('unknown').describe('The lifecycle configuration.'),
  ),
})

export type ApplicationResourceLifecycleDescriptionMessage =
  typeof ApplicationResourceLifecycleDescriptionMessageSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const ValidationMessageStringSchema = type('string')

export type ValidationMessageString = typeof ValidationMessageStringSchema.infer

export const ValidationSeveritySchema = type("'error' | 'warning'")

export type ValidationSeverity = typeof ValidationSeveritySchema.infer

export const ValidationMessageSchema = type({
  'Message?': type(ValidationMessageStringSchema).and(
    type('unknown').describe('A message describing the error or warning.'),
  ),
  'Severity?': type(ValidationSeveritySchema).and(
    type('unknown').describe(
      '<p>An indication of the severity of this message:</p> <ul> <li> <p> <code>error</code>: This message indicates that this is not a valid setting for an option.</p> </li> <li> <p> <code>warning</code>: This message is providing information you should take into account.</p> </li> </ul>',
    ),
  ),
  'Namespace?': type(OptionNamespaceSchema).and(
    type('unknown').describe('The namespace to which the option belongs.'),
  ),
  'OptionName?': type(ConfigurationOptionNameSchema).and(
    type('unknown').describe('The name of the option.'),
  ),
}).describe('An error or warning for a desired configuration option value.')

export type ValidationMessage = typeof ValidationMessageSchema.infer

export const ValidationMessagesListSchema = type(ValidationMessageSchema).array()

export type ValidationMessagesList = typeof ValidationMessagesListSchema.infer

export const ConfigurationSettingsValidationMessagesSchema = type({
  'Messages?': type(ValidationMessagesListSchema).and(
    type('unknown').describe(' A list of <a>ValidationMessage</a>. '),
  ),
}).describe('Provides a list of validation messages.')

export type ConfigurationSettingsValidationMessages =
  typeof ConfigurationSettingsValidationMessagesSchema.infer

export const AbortEnvironmentUpdateMessageSchema = type({
  'EnvironmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe(
      'This specifies the ID of the environment with the in-progress update that you want to cancel.',
    ),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      'This specifies the name of the environment with the in-progress update that you want to cancel.',
    ),
  ),
}).describe('<p/>')

export type AbortEnvironmentUpdateMessage = typeof AbortEnvironmentUpdateMessageSchema.infer

export const ApplicationNamesListSchema = type(ApplicationNameSchema).array()

export type ApplicationNamesList = typeof ApplicationNamesListSchema.infer

export const ApplicationVersionProccessSchema = type('boolean')

export type ApplicationVersionProccess = typeof ApplicationVersionProccessSchema.infer

export const ApplyEnvironmentManagedActionRequestSchema = type({
  'EnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the target environment.'),
  ),
  'EnvironmentId?': type(StringSchema).and(
    type('unknown').describe('The environment ID of the target environment.'),
  ),
  ActionId: type(StringSchema).and(
    type('unknown').describe('The action ID of the scheduled managed action to execute.'),
  ),
}).describe('Request to execute a scheduled managed action immediately.')

export type ApplyEnvironmentManagedActionRequest =
  typeof ApplyEnvironmentManagedActionRequestSchema.infer

export const AssociateEnvironmentOperationsRoleMessageSchema = type({
  EnvironmentName: type(EnvironmentNameSchema).and(
    type('unknown').describe('The name of the environment to which to set the operations role.'),
  ),
  OperationsRole: type(OperationsRoleSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of an existing IAM role to be used as the environment's operations role.",
    ),
  ),
}).describe('Request to add or change the operations role used by an environment.')

export type AssociateEnvironmentOperationsRoleMessage =
  typeof AssociateEnvironmentOperationsRoleMessageSchema.infer

export const AutoCreateApplicationSchema = type('boolean')

export type AutoCreateApplication = typeof AutoCreateApplicationSchema.infer

export const BuildConfigurationSchema = type({
  'ArtifactName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the artifact of the CodeBuild build. If provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>-<i>artifact-name</i>.zip. If not provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>.zip. ',
    ),
  ),
  CodeBuildServiceRole: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that enables AWS CodeBuild to interact with dependent AWS services on behalf of the AWS account.',
    ),
  ),
  'ComputeType?': type(ComputeTypeSchema).and(
    type('unknown').describe(
      '<p>Information about the compute resources the build project will use.</p> <ul> <li> <p> <code>BUILD_GENERAL1_SMALL: Use up to 3 GB memory and 2 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_MEDIUM: Use up to 7 GB memory and 4 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_LARGE: Use up to 15 GB memory and 8 vCPUs for builds</code> </p> </li> </ul>',
    ),
  ),
  Image: type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the Docker image to use for this build project.'),
  ),
  'TimeoutInMinutes?': type(BoxedIntSchema).and(
    type('unknown').describe(
      'How long in minutes, from 5 to 480 (8 hours), for AWS CodeBuild to wait until timing out any related build that does not get marked as completed. The default is 60 minutes.',
    ),
  ),
}).describe('Settings for an AWS CodeBuild build.')

export type BuildConfiguration = typeof BuildConfigurationSchema.infer

export const DNSCnamePrefixSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type DNSCnamePrefix = typeof DNSCnamePrefixSchema.infer

export const CheckDNSAvailabilityMessageSchema = type({
  CNAMEPrefix: type(DNSCnamePrefixSchema).and(
    type('unknown').describe('The prefix used when this CNAME is reserved.'),
  ),
}).describe('Results message indicating whether a CNAME is available.')

export type CheckDNSAvailabilityMessage = typeof CheckDNSAvailabilityMessageSchema.infer

export const GroupNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))

export type GroupName = typeof GroupNameSchema.infer

export const VersionLabelsSchema = type(VersionLabelSchema).array()

export type VersionLabels = typeof VersionLabelsSchema.infer

export const ComposeEnvironmentsMessageSchema = type({
  'ApplicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of the application to which the specified source bundles belong.',
    ),
  ),
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe(
      'The name of the group to which the target environments belong. Specify a group name only if the environment name defined in each target environment\'s manifest ends with a + (plus) character. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
    ),
  ),
  'VersionLabels?': type(VersionLabelsSchema).and(
    type('unknown').describe(
      'A list of version labels, specifying one or more application source bundles that belong to the target application. Each source bundle must include an environment manifest that specifies the name of the environment and the name of the solution stack to use, and optionally can specify environment links to create.',
    ),
  ),
}).describe('Request to create or update a group of environments.')

export type ComposeEnvironmentsMessage = typeof ComposeEnvironmentsMessageSchema.infer

export const TagsSchema = type(TagSchema).array()

export type Tags = typeof TagsSchema.infer

export const CreateApplicationMessageSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application. Must be unique within your account.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Your description of the application.'),
  ),
  'ResourceLifecycleConfig?': type(ApplicationResourceLifecycleConfigSchema).and(
    type('unknown').describe(
      'Specifies an application resource lifecycle configuration to prevent your application from accumulating too many versions.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>Specifies the tags applied to the application.</p> <p>Elastic Beanstalk applies these tags only to the application. Environments that you create in the application don't inherit the tags.</p>",
    ),
  ),
}).describe('Request to create an application.')

export type CreateApplicationMessage = typeof CreateApplicationMessageSchema.infer

export const CreateApplicationVersionMessageSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      ' The name of the application. If no application is found with this name, and <code>AutoCreateApplication</code> is <code>false</code>, returns an <code>InvalidParameterValue</code> error. ',
    ),
  ),
  VersionLabel: type(VersionLabelSchema).and(
    type('unknown').describe(
      '<p>A label identifying this version.</p> <p>Constraint: Must be unique per application. If an application version already exists with this label for the specified application, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. </p>',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of this application version.'),
  ),
  'SourceBuildInformation?': type(SourceBuildInformationSchema).and(
    type('unknown').describe(
      'Specify a commit in an AWS CodeCommit Git repository to use as the source code for the application version.',
    ),
  ),
  'SourceBundle?': type(S3LocationSchema).and(
    type('unknown').describe(
      '<p>The Amazon S3 bucket and key that identify the location of the source bundle for this version.</p> <note> <p>The Amazon S3 bucket must be in the same region as the environment.</p> </note> <p>Specify a source bundle in S3 or a commit in an AWS CodeCommit repository (with <code>SourceBuildInformation</code>), but not both. If neither <code>SourceBundle</code> nor <code>SourceBuildInformation</code> are provided, Elastic Beanstalk uses a sample application.</p>',
    ),
  ),
  'BuildConfiguration?': type(BuildConfigurationSchema).and(
    type('unknown').describe('Settings for an AWS CodeBuild build.'),
  ),
  'AutoCreateApplication?': type(AutoCreateApplicationSchema).and(
    type('unknown').describe(
      "Set to <code>true</code> to create an application with the specified name if it doesn't already exist.",
    ),
  ),
  'Process?': type(ApplicationVersionProccessSchema).and(
    type('unknown').describe(
      "<p>Pre-processes and validates the environment manifest (<code>env.yaml</code>) and configuration files (<code>*.config</code> files in the <code>.ebextensions</code> folder) in the source bundle. Validating configuration files can identify issues prior to deploying the application version to an environment.</p> <p>You must turn processing on for application versions that you create using AWS CodeBuild or AWS CodeCommit. For application versions built from a source bundle in Amazon S3, processing is optional.</p> <note> <p>The <code>Process</code> option validates Elastic Beanstalk configuration files. It doesn't validate your application's configuration files, like proxy server or Docker configuration.</p> </note>",
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>Specifies the tags applied to the application version.</p> <p>Elastic Beanstalk applies these tags only to the application version. Environments that use the application version don't inherit the tags.</p>",
    ),
  ),
}).describe('<p/>')

export type CreateApplicationVersionMessage = typeof CreateApplicationVersionMessageSchema.infer

export const SourceConfigurationSchema = type({
  'ApplicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application associated with the configuration.'),
  ),
  'TemplateName?': type(ConfigurationTemplateNameSchema).and(
    type('unknown').describe('The name of the configuration template.'),
  ),
}).describe('A specification for an environment configuration.')

export type SourceConfiguration = typeof SourceConfigurationSchema.infer

export const CreateConfigurationTemplateMessageSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of the Elastic Beanstalk application to associate with this configuration template.',
    ),
  ),
  TemplateName: type(ConfigurationTemplateNameSchema).and(
    type('unknown').describe(
      '<p>The name of the configuration template.</p> <p>Constraint: This name must be unique per application.</p>',
    ),
  ),
  'SolutionStackName?': type(SolutionStackNameSchema).and(
    type('unknown').describe(
      '<p>The name of an Elastic Beanstalk solution stack (platform version) that this configuration uses. For example, <code>64bit Amazon Linux 2013.09 running Tomcat 7 Java 7</code>. A solution stack specifies the operating system, runtime, and application server for a configuration template. It also determines the set of configuration options as well as the possible and default values. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/concepts.platforms.html">Supported Platforms</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.</p> <p>You must specify <code>SolutionStackName</code> if you don\'t specify <code>PlatformArn</code>, <code>EnvironmentId</code>, or <code>SourceConfiguration</code>.</p> <p>Use the <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/api/API_ListAvailableSolutionStacks.html"> <code>ListAvailableSolutionStacks</code> </a> API to obtain a list of available solution stacks.</p>',
    ),
  ),
  'PlatformArn?': type(PlatformArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the custom platform. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/custom-platforms.html"> Custom Platforms</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.</p> <note> <p>If you specify <code>PlatformArn</code>, then don\'t specify <code>SolutionStackName</code>.</p> </note>',
    ),
  ),
  'SourceConfiguration?': type(SourceConfigurationSchema).and(
    type('unknown').describe(
      "<p>An Elastic Beanstalk configuration template to base this one on. If specified, Elastic Beanstalk uses the configuration values from the specified configuration template to create a new configuration.</p> <p>Values specified in <code>OptionSettings</code> override any values obtained from the <code>SourceConfiguration</code>.</p> <p>You must specify <code>SourceConfiguration</code> if you don't specify <code>PlatformArn</code>, <code>EnvironmentId</code>, or <code>SolutionStackName</code>.</p> <p>Constraint: If both solution stack name and source configuration are specified, the solution stack of the source configuration template must match the specified solution stack name.</p>",
    ),
  ),
  'EnvironmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe(
      "The ID of an environment whose settings you want to use to create the configuration template. You must specify <code>EnvironmentId</code> if you don't specify <code>PlatformArn</code>, <code>SolutionStackName</code>, or <code>SourceConfiguration</code>.",
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('An optional description for this configuration.'),
  ),
  'OptionSettings?': type(ConfigurationOptionSettingsListSchema).and(
    type('unknown').describe(
      'Option values for the Elastic Beanstalk configuration, such as the instance type. If specified, these values override the values obtained from the solution stack or the source configuration template. For a complete list of Elastic Beanstalk configuration options, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/command-options.html">Option Values</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('Specifies the tags applied to the configuration template.'),
  ),
}).describe('Request to create a configuration template.')

export type CreateConfigurationTemplateMessage =
  typeof CreateConfigurationTemplateMessageSchema.infer

export const OptionsSpecifierListSchema = type(OptionSpecificationSchema).array()

export type OptionsSpecifierList = typeof OptionsSpecifierListSchema.infer

export const CreateEnvironmentMessageSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of the application that is associated with this environment.',
    ),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      "<p>A unique name for the environment.</p> <p>Constraint: Must be from 4 to 40 characters in length. The name can contain only letters, numbers, and hyphens. It can't start or end with a hyphen. This name must be unique within a region in your account. If the specified name already exists in the region, Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. </p> <p>If you don't specify the <code>CNAMEPrefix</code> parameter, the environment name becomes part of the CNAME, and therefore part of the visible URL for your application.</p>",
    ),
  ),
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe(
      'The name of the group to which the target environment belongs. Specify a group name only if the environment\'s name is specified in an environment manifest and not with the environment name parameter. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Your description for this environment.'),
  ),
  'CNAMEPrefix?': type(DNSCnamePrefixSchema).and(
    type('unknown').describe(
      'If specified, the environment attempts to use this value as the prefix for the CNAME in your Elastic Beanstalk environment URL. If not specified, the CNAME is generated automatically by appending a random alphanumeric string to the environment name.',
    ),
  ),
  'Tier?': type(EnvironmentTierSchema).and(
    type('unknown').describe(
      'Specifies the tier to use in creating this environment. The environment tier that you choose determines whether Elastic Beanstalk provisions resources to support a web application that handles HTTP(S) requests or a web application that handles background-processing tasks.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('Specifies the tags applied to resources in the environment.'),
  ),
  'VersionLabel?': type(VersionLabelSchema).and(
    type('unknown').describe(
      '<p>The name of the application version to deploy.</p> <p>Default: If not specified, Elastic Beanstalk attempts to deploy the sample application.</p>',
    ),
  ),
  'TemplateName?': type(ConfigurationTemplateNameSchema).and(
    type('unknown').describe(
      "<p>The name of the Elastic Beanstalk configuration template to use with the environment.</p> <note> <p>If you specify <code>TemplateName</code>, then don't specify <code>SolutionStackName</code>.</p> </note>",
    ),
  ),
  'SolutionStackName?': type(SolutionStackNameSchema).and(
    type('unknown').describe(
      '<p>The name of an Elastic Beanstalk solution stack (platform version) to use with the environment. If specified, Elastic Beanstalk sets the configuration values to the default values associated with the specified solution stack. For a list of current solution stacks, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/platforms/platforms-supported.html">Elastic Beanstalk Supported Platforms</a> in the <i>AWS Elastic Beanstalk Platforms</i> guide.</p> <note> <p>If you specify <code>SolutionStackName</code>, don\'t specify <code>PlatformArn</code> or <code>TemplateName</code>.</p> </note>',
    ),
  ),
  'PlatformArn?': type(PlatformArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the custom platform to use with the environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/custom-platforms.html">Custom Platforms</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.</p> <note> <p>If you specify <code>PlatformArn</code>, don\'t specify <code>SolutionStackName</code>.</p> </note>',
    ),
  ),
  'OptionSettings?': type(ConfigurationOptionSettingsListSchema).and(
    type('unknown').describe(
      'If specified, AWS Elastic Beanstalk sets the specified configuration options to the requested value in the configuration set for the new environment. These override the values obtained from the solution stack or the configuration template.',
    ),
  ),
  'OptionsToRemove?': type(OptionsSpecifierListSchema).and(
    type('unknown').describe(
      'A list of custom user-defined configuration options to remove from the configuration set for this new environment.',
    ),
  ),
  'OperationsRole?': type(OperationsRoleSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an existing IAM role to be used as the environment\'s operations role. If specified, Elastic Beanstalk uses the operations role for permissions to downstream services during this call and during subsequent calls acting on this environment. To specify an operations role, you must have the <code>iam:PassRole</code> permission for the role. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
    ),
  ),
}).describe('<p/>')

export type CreateEnvironmentMessage = typeof CreateEnvironmentMessageSchema.infer

export const CreatePlatformVersionRequestSchema = type({
  PlatformName: type(PlatformNameSchema).and(
    type('unknown').describe('The name of your custom platform.'),
  ),
  PlatformVersion: type(PlatformVersionSchema).and(
    type('unknown').describe('The number, such as 1.0.2, for the new platform version.'),
  ),
  PlatformDefinitionBundle: type(S3LocationSchema).and(
    type('unknown').describe('The location of the platform definition archive in Amazon S3.'),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe('The name of the builder environment.'),
  ),
  'OptionSettings?': type(ConfigurationOptionSettingsListSchema).and(
    type('unknown').describe(
      'The configuration option settings to apply to the builder environment.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>Specifies the tags applied to the new platform version.</p> <p>Elastic Beanstalk applies these tags only to the platform version. Environments that you create using the platform version don't inherit the tags.</p>",
    ),
  ),
}).describe('Request to create a new platform version.')

export type CreatePlatformVersionRequest = typeof CreatePlatformVersionRequestSchema.infer

export const TerminateEnvForceSchema = type('boolean')

export type TerminateEnvForce = typeof TerminateEnvForceSchema.infer

export const DeleteApplicationMessageSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application to delete.'),
  ),
  'TerminateEnvByForce?': type(TerminateEnvForceSchema).and(
    type('unknown').describe(
      'When set to true, running environments will be terminated before deleting the application.',
    ),
  ),
}).describe('Request to delete an application.')

export type DeleteApplicationMessage = typeof DeleteApplicationMessageSchema.infer

export const DeleteSourceBundleSchema = type('boolean')

export type DeleteSourceBundle = typeof DeleteSourceBundleSchema.infer

export const DeleteApplicationVersionMessageSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application to which the version belongs.'),
  ),
  VersionLabel: type(VersionLabelSchema).and(
    type('unknown').describe('The label of the version to delete.'),
  ),
  'DeleteSourceBundle?': type(DeleteSourceBundleSchema).and(
    type('unknown').describe(
      'Set to <code>true</code> to delete the source bundle from your storage bucket. Otherwise, the application version is deleted only from Elastic Beanstalk and the source bundle remains in Amazon S3.',
    ),
  ),
}).describe('Request to delete an application version.')

export type DeleteApplicationVersionMessage = typeof DeleteApplicationVersionMessageSchema.infer

export const DeleteConfigurationTemplateMessageSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of the application to delete the configuration template from.',
    ),
  ),
  TemplateName: type(ConfigurationTemplateNameSchema).and(
    type('unknown').describe('The name of the configuration template to delete.'),
  ),
}).describe('Request to delete a configuration template.')

export type DeleteConfigurationTemplateMessage =
  typeof DeleteConfigurationTemplateMessageSchema.infer

export const DeleteEnvironmentConfigurationMessageSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application the environment is associated with.'),
  ),
  EnvironmentName: type(EnvironmentNameSchema).and(
    type('unknown').describe('The name of the environment to delete the draft configuration from.'),
  ),
}).describe('Request to delete a draft environment configuration.')

export type DeleteEnvironmentConfigurationMessage =
  typeof DeleteEnvironmentConfigurationMessageSchema.infer

export const DeletePlatformVersionRequestSchema = type({
  'PlatformArn?': type(PlatformArnSchema).and(
    type('unknown').describe('The ARN of the version of the custom platform.'),
  ),
})

export type DeletePlatformVersionRequest = typeof DeletePlatformVersionRequestSchema.infer

export const MaxRecordsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxRecords = typeof MaxRecordsSchema.infer

export const DescribeApplicationVersionsMessageSchema = type({
  'ApplicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe(
      'Specify an application name to show only application versions for that application.',
    ),
  ),
  'VersionLabels?': type(VersionLabelsListSchema).and(
    type('unknown').describe('Specify a version label to show a specific application version.'),
  ),
  'MaxRecords?': type(MaxRecordsSchema).and(
    type('unknown').describe(
      '<p>For a paginated request. Specify a maximum number of application versions to include in each response.</p> <p>If no <code>MaxRecords</code> is specified, all available application versions are retrieved in a single response.</p>',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>',
    ),
  ),
}).describe('Request to describe application versions.')

export type DescribeApplicationVersionsMessage =
  typeof DescribeApplicationVersionsMessageSchema.infer

export const DescribeApplicationsMessageSchema = type({
  'ApplicationNames?': type(ApplicationNamesListSchema).and(
    type('unknown').describe(
      'If specified, AWS Elastic Beanstalk restricts the returned descriptions to only include those with the specified names.',
    ),
  ),
}).describe('Request to describe one or more applications.')

export type DescribeApplicationsMessage = typeof DescribeApplicationsMessageSchema.infer

export const DescribeConfigurationOptionsMessageSchema = type({
  'ApplicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of the application associated with the configuration template or environment. Only needed if you want to describe the configuration options associated with either the configuration template or environment.',
    ),
  ),
  'TemplateName?': type(ConfigurationTemplateNameSchema).and(
    type('unknown').describe(
      'The name of the configuration template whose configuration options you want to describe.',
    ),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      'The name of the environment whose configuration options you want to describe.',
    ),
  ),
  'SolutionStackName?': type(SolutionStackNameSchema).and(
    type('unknown').describe(
      'The name of the solution stack whose configuration options you want to describe.',
    ),
  ),
  'PlatformArn?': type(PlatformArnSchema).and(
    type('unknown').describe('The ARN of the custom platform.'),
  ),
  'Options?': type(OptionsSpecifierListSchema).and(
    type('unknown').describe(
      'If specified, restricts the descriptions to only the specified options.',
    ),
  ),
}).describe('Result message containing a list of application version descriptions.')

export type DescribeConfigurationOptionsMessage =
  typeof DescribeConfigurationOptionsMessageSchema.infer

export const DescribeConfigurationSettingsMessageSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The application for the environment or configuration template.'),
  ),
  'TemplateName?': type(ConfigurationTemplateNameSchema).and(
    type('unknown').describe(
      '<p>The name of the configuration template to describe.</p> <p> Conditional: You must specify either this parameter or an EnvironmentName, but not both. If you specify both, AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. If you do not specify either, AWS Elastic Beanstalk returns a <code>MissingRequiredParameter</code> error. </p>',
    ),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      '<p>The name of the environment to describe.</p> <p> Condition: You must specify either this or a TemplateName, but not both. If you specify both, AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
    ),
  ),
}).describe(
  'Result message containing all of the configuration settings for a specified solution stack or configuration template.',
)

export type DescribeConfigurationSettingsMessage =
  typeof DescribeConfigurationSettingsMessageSchema.infer

export const EnvironmentHealthAttributesSchema = type(EnvironmentHealthAttributeSchema).array()

export type EnvironmentHealthAttributes = typeof EnvironmentHealthAttributesSchema.infer

export const DescribeEnvironmentHealthRequestSchema = type({
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      '<p>Specify the environment by name.</p> <p>You must specify either this or an EnvironmentName, or both.</p>',
    ),
  ),
  'EnvironmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe(
      '<p>Specify the environment by ID.</p> <p>You must specify either this or an EnvironmentName, or both.</p>',
    ),
  ),
  'AttributeNames?': type(EnvironmentHealthAttributesSchema).and(
    type('unknown').describe(
      'Specify the response elements to return. To retrieve all attributes, set to <code>All</code>. If no attribute names are specified, returns the name of the environment.',
    ),
  ),
}).describe('See the example below to learn how to create a request body.')

export type DescribeEnvironmentHealthRequest = typeof DescribeEnvironmentHealthRequestSchema.infer

export const ManagedActionHistoryMaxItemsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type ManagedActionHistoryMaxItems = typeof ManagedActionHistoryMaxItemsSchema.infer

export const DescribeEnvironmentManagedActionHistoryRequestSchema = type({
  'EnvironmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe('The environment ID of the target environment.'),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe('The name of the target environment.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The pagination token returned by a previous request.'),
  ),
  'MaxItems?': type(ManagedActionHistoryMaxItemsSchema).and(
    type('unknown').describe('The maximum number of items to return for a single request.'),
  ),
}).describe('Request to list completed and failed managed actions.')

export type DescribeEnvironmentManagedActionHistoryRequest =
  typeof DescribeEnvironmentManagedActionHistoryRequestSchema.infer

export const DescribeEnvironmentManagedActionsRequestSchema = type({
  'EnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the target environment.'),
  ),
  'EnvironmentId?': type(StringSchema).and(
    type('unknown').describe('The environment ID of the target environment.'),
  ),
  'Status?': type(ActionStatusSchema).and(
    type('unknown').describe('To show only actions with a particular status, specify a status.'),
  ),
}).describe("Request to list an environment's upcoming and in-progress managed actions.")

export type DescribeEnvironmentManagedActionsRequest =
  typeof DescribeEnvironmentManagedActionsRequestSchema.infer

export const DescribeEnvironmentResourcesMessageSchema = type({
  'EnvironmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the environment to retrieve AWS resource usage data.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
    ),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      '<p>The name of the environment to retrieve AWS resource usage data.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
    ),
  ),
}).describe('Request to describe the resources in an environment.')

export type DescribeEnvironmentResourcesMessage =
  typeof DescribeEnvironmentResourcesMessageSchema.infer

export const EnvironmentIdListSchema = type(EnvironmentIdSchema).array()

export type EnvironmentIdList = typeof EnvironmentIdListSchema.infer

export const EnvironmentNamesListSchema = type(EnvironmentNameSchema).array()

export type EnvironmentNamesList = typeof EnvironmentNamesListSchema.infer

export const IncludeDeletedSchema = type('boolean')

export type IncludeDeleted = typeof IncludeDeletedSchema.infer

export const IncludeDeletedBackToSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type IncludeDeletedBackTo = typeof IncludeDeletedBackToSchema.infer

export const DescribeEnvironmentsMessageSchema = type({
  'ApplicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe(
      'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that are associated with this application.',
    ),
  ),
  'VersionLabel?': type(VersionLabelSchema).and(
    type('unknown').describe(
      'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that are associated with this application version.',
    ),
  ),
  'EnvironmentIds?': type(EnvironmentIdListSchema).and(
    type('unknown').describe(
      'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that have the specified IDs.',
    ),
  ),
  'EnvironmentNames?': type(EnvironmentNamesListSchema).and(
    type('unknown').describe(
      'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that have the specified names.',
    ),
  ),
  'IncludeDeleted?': type(IncludeDeletedSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to include deleted environments:</p> <p> <code>true</code>: Environments that have been deleted after <code>IncludedDeletedBackTo</code> are displayed.</p> <p> <code>false</code>: Do not include deleted environments.</p>',
    ),
  ),
  'IncludedDeletedBackTo?': type(IncludeDeletedBackToSchema).and(
    type('unknown').describe(
      ' If specified when <code>IncludeDeleted</code> is set to <code>true</code>, then environments deleted after this date are displayed. ',
    ),
  ),
  'MaxRecords?': type(MaxRecordsSchema).and(
    type('unknown').describe(
      '<p>For a paginated request. Specify a maximum number of environments to include in each response.</p> <p>If no <code>MaxRecords</code> is specified, all available environments are retrieved in a single response.</p>',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>',
    ),
  ),
}).describe('Request to describe one or more environments.')

export type DescribeEnvironmentsMessage = typeof DescribeEnvironmentsMessageSchema.infer

export const TimeFilterStartSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimeFilterStart = typeof TimeFilterStartSchema.infer

export const TimeFilterEndSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimeFilterEnd = typeof TimeFilterEndSchema.infer

export const DescribeEventsMessageSchema = type({
  'ApplicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe(
      'If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those associated with this application.',
    ),
  ),
  'VersionLabel?': type(VersionLabelSchema).and(
    type('unknown').describe(
      'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this application version.',
    ),
  ),
  'TemplateName?': type(ConfigurationTemplateNameSchema).and(
    type('unknown').describe(
      'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those that are associated with this environment configuration.',
    ),
  ),
  'EnvironmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe(
      'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this environment.',
    ),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this environment.',
    ),
  ),
  'PlatformArn?': type(PlatformArnSchema).and(
    type('unknown').describe(
      'The ARN of a custom platform version. If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this custom platform version.',
    ),
  ),
  'RequestId?': type(RequestIdSchema).and(
    type('unknown').describe(
      'If specified, AWS Elastic Beanstalk restricts the described events to include only those associated with this request ID.',
    ),
  ),
  'Severity?': type(EventSeveritySchema).and(
    type('unknown').describe(
      'If specified, limits the events returned from this call to include only those with the specified severity or higher.',
    ),
  ),
  'StartTime?': type(TimeFilterStartSchema).and(
    type('unknown').describe(
      'If specified, AWS Elastic Beanstalk restricts the returned descriptions to those that occur on or after this time.',
    ),
  ),
  'EndTime?': type(TimeFilterEndSchema).and(
    type('unknown').describe(
      ' If specified, AWS Elastic Beanstalk restricts the returned descriptions to those that occur up to, but not including, the <code>EndTime</code>. ',
    ),
  ),
  'MaxRecords?': type(MaxRecordsSchema).and(
    type('unknown').describe(
      'Specifies the maximum number of events that can be returned, beginning with the most recent event.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'Pagination token. If specified, the events return the next batch of results.',
    ),
  ),
}).describe('Request to retrieve a list of events for an environment.')

export type DescribeEventsMessage = typeof DescribeEventsMessageSchema.infer

export const InstancesHealthAttributesSchema = type(InstancesHealthAttributeSchema).array()

export type InstancesHealthAttributes = typeof InstancesHealthAttributesSchema.infer

export const DescribeInstancesHealthRequestSchema = type({
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe('Specify the AWS Elastic Beanstalk environment by name.'),
  ),
  'EnvironmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe('Specify the AWS Elastic Beanstalk environment by ID.'),
  ),
  'AttributeNames?': type(InstancesHealthAttributesSchema).and(
    type('unknown').describe(
      'Specifies the response elements you wish to receive. To retrieve all attributes, set to <code>All</code>. If no attribute names are specified, returns a list of instances.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('Specify the pagination token returned by a previous call.'),
  ),
}).describe('Parameters for a call to <code>DescribeInstancesHealth</code>.')

export type DescribeInstancesHealthRequest = typeof DescribeInstancesHealthRequestSchema.infer

export const DescribePlatformVersionRequestSchema = type({
  'PlatformArn?': type(PlatformArnSchema).and(
    type('unknown').describe('The ARN of the platform version.'),
  ),
})

export type DescribePlatformVersionRequest = typeof DescribePlatformVersionRequestSchema.infer

export const DisassociateEnvironmentOperationsRoleMessageSchema = type({
  EnvironmentName: type(EnvironmentNameSchema).and(
    type('unknown').describe(
      'The name of the environment from which to disassociate the operations role.',
    ),
  ),
}).describe('Request to disassociate the operations role from an environment.')

export type DisassociateEnvironmentOperationsRoleMessage =
  typeof DisassociateEnvironmentOperationsRoleMessageSchema.infer

export const ForceTerminateSchema = type('boolean')

export type ForceTerminate = typeof ForceTerminateSchema.infer

export const SearchFiltersSchema = type(SearchFilterSchema).array()

export type SearchFilters = typeof SearchFiltersSchema.infer

export const PlatformBranchMaxRecordsSchema = type('number.integer >= 1')

export type PlatformBranchMaxRecords = typeof PlatformBranchMaxRecordsSchema.infer

export const ListPlatformBranchesRequestSchema = type({
  'Filters?': type(SearchFiltersSchema).and(
    type('unknown').describe(
      '<p>Criteria for restricting the resulting list of platform branches. The filter is evaluated as a logical conjunction (AND) of the separate <code>SearchFilter</code> terms.</p> <p>The following list shows valid attribute values for each of the <code>SearchFilter</code> terms. Most operators take a single value. The <code>in</code> and <code>not_in</code> operators can take multiple values.</p> <ul> <li> <p> <code>Attribute = BranchName</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> | <code>begins_with</code> | <code>ends_with</code> | <code>contains</code> | <code>in</code> | <code>not_in</code> </p> </li> </ul> </li> <li> <p> <code>Attribute = LifecycleState</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> | <code>in</code> | <code>not_in</code> </p> </li> <li> <p> <code>Values</code>: <code>beta</code> | <code>supported</code> | <code>deprecated</code> | <code>retired</code> </p> </li> </ul> </li> <li> <p> <code>Attribute = PlatformName</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> | <code>begins_with</code> | <code>ends_with</code> | <code>contains</code> | <code>in</code> | <code>not_in</code> </p> </li> </ul> </li> <li> <p> <code>Attribute = TierType</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> </p> </li> <li> <p> <code>Values</code>: <code>WebServer/Standard</code> | <code>Worker/SQS/HTTP</code> </p> </li> </ul> </li> </ul> <p>Array size: limited to 10 <code>SearchFilter</code> objects.</p> <p>Within each <code>SearchFilter</code> item, the <code>Values</code> array is limited to 10 items.</p>',
    ),
  ),
  'MaxRecords?': type(PlatformBranchMaxRecordsSchema).and(
    type('unknown').describe('The maximum number of platform branch values returned in one call.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>',
    ),
  ),
})

export type ListPlatformBranchesRequest = typeof ListPlatformBranchesRequestSchema.infer

export const PlatformFiltersSchema = type(PlatformFilterSchema).array()

export type PlatformFilters = typeof PlatformFiltersSchema.infer

export const PlatformMaxRecordsSchema = type('number.integer >= 1')

export type PlatformMaxRecords = typeof PlatformMaxRecordsSchema.infer

export const ListPlatformVersionsRequestSchema = type({
  'Filters?': type(PlatformFiltersSchema).and(
    type('unknown').describe(
      'Criteria for restricting the resulting list of platform versions. The filter is interpreted as a logical conjunction (AND) of the separate <code>PlatformFilter</code> terms.',
    ),
  ),
  'MaxRecords?': type(PlatformMaxRecordsSchema).and(
    type('unknown').describe('The maximum number of platform version values returned in one call.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>',
    ),
  ),
})

export type ListPlatformVersionsRequest = typeof ListPlatformVersionsRequestSchema.infer

export const ListTagsForResourceMessageSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the resouce for which a tag list is requested.</p> <p>Must be the ARN of an Elastic Beanstalk resource.</p>',
    ),
  ),
})

export type ListTagsForResourceMessage = typeof ListTagsForResourceMessageSchema.infer

export const RebuildEnvironmentMessageSchema = type({
  'EnvironmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the environment to rebuild.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
    ),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      '<p>The name of the environment to rebuild.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
    ),
  ),
}).describe('<p/>')

export type RebuildEnvironmentMessage = typeof RebuildEnvironmentMessageSchema.infer

export const RequestEnvironmentInfoMessageSchema = type({
  'EnvironmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the environment of the requested data.</p> <p>If no such environment is found, <code>RequestEnvironmentInfo</code> returns an <code>InvalidParameterValue</code> error. </p> <p>Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
    ),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      '<p>The name of the environment of the requested data.</p> <p>If no such environment is found, <code>RequestEnvironmentInfo</code> returns an <code>InvalidParameterValue</code> error. </p> <p>Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
    ),
  ),
  InfoType: type(EnvironmentInfoTypeSchema).and(
    type('unknown').describe('The type of information to request.'),
  ),
}).describe(
  'Request to retrieve logs from an environment and store them in your Elastic Beanstalk storage bucket.',
)

export type RequestEnvironmentInfoMessage = typeof RequestEnvironmentInfoMessageSchema.infer

export const RestartAppServerMessageSchema = type({
  'EnvironmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the environment to restart the server for.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
    ),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      '<p>The name of the environment to restart the server for.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
    ),
  ),
}).describe('<p/>')

export type RestartAppServerMessage = typeof RestartAppServerMessageSchema.infer

export const RetrieveEnvironmentInfoMessageSchema = type({
  'EnvironmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe(
      "<p>The ID of the data's environment.</p> <p>If no such environment is found, returns an <code>InvalidParameterValue</code> error.</p> <p>Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error.</p>",
    ),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      "<p>The name of the data's environment.</p> <p> If no such environment is found, returns an <code>InvalidParameterValue</code> error. </p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
    ),
  ),
  InfoType: type(EnvironmentInfoTypeSchema).and(
    type('unknown').describe('The type of information to retrieve.'),
  ),
}).describe('Request to download logs retrieved with <a>RequestEnvironmentInfo</a>.')

export type RetrieveEnvironmentInfoMessage = typeof RetrieveEnvironmentInfoMessageSchema.infer

export const SwapEnvironmentCNAMEsMessageSchema = type({
  'SourceEnvironmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the source environment.</p> <p> Condition: You must specify at least the <code>SourceEnvironmentID</code> or the <code>SourceEnvironmentName</code>. You may also specify both. If you specify the <code>SourceEnvironmentId</code>, you must specify the <code>DestinationEnvironmentId</code>. </p>',
    ),
  ),
  'SourceEnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      '<p>The name of the source environment.</p> <p> Condition: You must specify at least the <code>SourceEnvironmentID</code> or the <code>SourceEnvironmentName</code>. You may also specify both. If you specify the <code>SourceEnvironmentName</code>, you must specify the <code>DestinationEnvironmentName</code>. </p>',
    ),
  ),
  'DestinationEnvironmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the destination environment.</p> <p> Condition: You must specify at least the <code>DestinationEnvironmentID</code> or the <code>DestinationEnvironmentName</code>. You may also specify both. You must specify the <code>SourceEnvironmentId</code> with the <code>DestinationEnvironmentId</code>. </p>',
    ),
  ),
  'DestinationEnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      '<p>The name of the destination environment.</p> <p> Condition: You must specify at least the <code>DestinationEnvironmentID</code> or the <code>DestinationEnvironmentName</code>. You may also specify both. You must specify the <code>SourceEnvironmentName</code> with the <code>DestinationEnvironmentName</code>. </p>',
    ),
  ),
}).describe('Swaps the CNAMEs of two environments.')

export type SwapEnvironmentCNAMEsMessage = typeof SwapEnvironmentCNAMEsMessageSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const TerminateEnvironmentResourcesSchema = type('boolean')

export type TerminateEnvironmentResources = typeof TerminateEnvironmentResourcesSchema.infer

export const TerminateEnvironmentMessageSchema = type({
  'EnvironmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the environment to terminate.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
    ),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      '<p>The name of the environment to terminate.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
    ),
  ),
  'TerminateResources?': type(TerminateEnvironmentResourcesSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the associated AWS resources should shut down when the environment is terminated:</p> <ul> <li> <p> <code>true</code>: The specified environment as well as the associated AWS resources, such as Auto Scaling group and LoadBalancer, are terminated.</p> </li> <li> <p> <code>false</code>: AWS Elastic Beanstalk resource management is removed from the environment, but the AWS resources continue to operate.</p> </li> </ul> <p> For more information, see the <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/ug/"> AWS Elastic Beanstalk User Guide. </a> </p> <p> Default: <code>true</code> </p> <p> Valid Values: <code>true</code> | <code>false</code> </p>',
    ),
  ),
  'ForceTerminate?': type(ForceTerminateSchema).and(
    type('unknown').describe(
      'Terminates the target environment even if another environment in the same group is dependent on it.',
    ),
  ),
}).describe('Request to terminate an environment.')

export type TerminateEnvironmentMessage = typeof TerminateEnvironmentMessageSchema.infer

export const UpdateApplicationMessageSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of the application to update. If no such application is found, <code>UpdateApplication</code> returns an <code>InvalidParameterValue</code> error. ',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      '<p>A new description for the application.</p> <p>Default: If not specified, AWS Elastic Beanstalk does not update the description.</p>',
    ),
  ),
}).describe('Request to update an application.')

export type UpdateApplicationMessage = typeof UpdateApplicationMessageSchema.infer

export const UpdateApplicationResourceLifecycleMessageSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application.'),
  ),
  ResourceLifecycleConfig: type(ApplicationResourceLifecycleConfigSchema).and(
    type('unknown').describe('The lifecycle configuration.'),
  ),
})

export type UpdateApplicationResourceLifecycleMessage =
  typeof UpdateApplicationResourceLifecycleMessageSchema.infer

export const UpdateApplicationVersionMessageSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      '<p>The name of the application associated with this version.</p> <p> If no application is found with this name, <code>UpdateApplication</code> returns an <code>InvalidParameterValue</code> error.</p>',
    ),
  ),
  VersionLabel: type(VersionLabelSchema).and(
    type('unknown').describe(
      '<p>The name of the version to update.</p> <p>If no application version is found with this label, <code>UpdateApplication</code> returns an <code>InvalidParameterValue</code> error. </p>',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A new description for this version.'),
  ),
}).describe('<p/>')

export type UpdateApplicationVersionMessage = typeof UpdateApplicationVersionMessageSchema.infer

export const UpdateConfigurationTemplateMessageSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      '<p>The name of the application associated with the configuration template to update.</p> <p> If no application is found with this name, <code>UpdateConfigurationTemplate</code> returns an <code>InvalidParameterValue</code> error. </p>',
    ),
  ),
  TemplateName: type(ConfigurationTemplateNameSchema).and(
    type('unknown').describe(
      '<p>The name of the configuration template to update.</p> <p> If no configuration template is found with this name, <code>UpdateConfigurationTemplate</code> returns an <code>InvalidParameterValue</code> error. </p>',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A new description for the configuration.'),
  ),
  'OptionSettings?': type(ConfigurationOptionSettingsListSchema).and(
    type('unknown').describe(
      'A list of configuration option settings to update with the new specified option value.',
    ),
  ),
  'OptionsToRemove?': type(OptionsSpecifierListSchema).and(
    type('unknown').describe(
      '<p>A list of configuration options to remove from the configuration set.</p> <p> Constraint: You can remove only <code>UserDefined</code> configuration options. </p>',
    ),
  ),
}).describe('The result message containing the options for the specified solution stack.')

export type UpdateConfigurationTemplateMessage =
  typeof UpdateConfigurationTemplateMessageSchema.infer

export const UpdateEnvironmentMessageSchema = type({
  'ApplicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of the application with which the environment is associated.',
    ),
  ),
  'EnvironmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the environment to update.</p> <p>If no environment with this ID exists, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error.</p> <p>Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
    ),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      '<p>The name of the environment to update. If no environment with this name exists, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. </p> <p>Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>',
    ),
  ),
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe(
      'The name of the group to which the target environment belongs. Specify a group name only if the environment\'s name is specified in an environment manifest and not with the environment name or environment ID parameters. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'If this parameter is specified, AWS Elastic Beanstalk updates the description of this environment.',
    ),
  ),
  'Tier?': type(EnvironmentTierSchema).and(
    type('unknown').describe(
      '<p>This specifies the tier to use to update the environment.</p> <p>Condition: At this time, if you change the tier version, name, or type, AWS Elastic Beanstalk returns <code>InvalidParameterValue</code> error. </p>',
    ),
  ),
  'VersionLabel?': type(VersionLabelSchema).and(
    type('unknown').describe(
      'If this parameter is specified, AWS Elastic Beanstalk deploys the named application version to the environment. If no such application version is found, returns an <code>InvalidParameterValue</code> error. ',
    ),
  ),
  'TemplateName?': type(ConfigurationTemplateNameSchema).and(
    type('unknown').describe(
      'If this parameter is specified, AWS Elastic Beanstalk deploys this configuration template to the environment. If no such configuration template is found, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. ',
    ),
  ),
  'SolutionStackName?': type(SolutionStackNameSchema).and(
    type('unknown').describe(
      'This specifies the platform version that the environment will run after the environment is updated.',
    ),
  ),
  'PlatformArn?': type(PlatformArnSchema).and(
    type('unknown').describe('The ARN of the platform, if used.'),
  ),
  'OptionSettings?': type(ConfigurationOptionSettingsListSchema).and(
    type('unknown').describe(
      'If specified, AWS Elastic Beanstalk updates the configuration set associated with the running environment and sets the specified configuration options to the requested value.',
    ),
  ),
  'OptionsToRemove?': type(OptionsSpecifierListSchema).and(
    type('unknown').describe(
      'A list of custom user-defined configuration options to remove from the configuration set for this environment.',
    ),
  ),
}).describe('Request to update an environment.')

export type UpdateEnvironmentMessage = typeof UpdateEnvironmentMessageSchema.infer

export const UpdateTagsForResourceMessageSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the resouce to be updated.</p> <p>Must be the ARN of an Elastic Beanstalk resource.</p>',
    ),
  ),
  'TagsToAdd?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>A list of tags to add or update. If a key of an existing tag is added, the tag's value is updated.</p> <p>Specify at least one of these parameters: <code>TagsToAdd</code>, <code>TagsToRemove</code>.</p>",
    ),
  ),
  'TagsToRemove?': type(TagKeyListSchema).and(
    type('unknown').describe(
      "<p>A list of tag keys to remove. If a tag key doesn't exist, it is silently ignored.</p> <p>Specify at least one of these parameters: <code>TagsToAdd</code>, <code>TagsToRemove</code>.</p>",
    ),
  ),
})

export type UpdateTagsForResourceMessage = typeof UpdateTagsForResourceMessageSchema.infer

export const ValidateConfigurationSettingsMessageSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of the application that the configuration template or environment belongs to.',
    ),
  ),
  'TemplateName?': type(ConfigurationTemplateNameSchema).and(
    type('unknown').describe(
      '<p>The name of the configuration template to validate the settings against.</p> <p>Condition: You cannot specify both this and an environment name.</p>',
    ),
  ),
  'EnvironmentName?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      '<p>The name of the environment to validate the settings against.</p> <p>Condition: You cannot specify both this and a configuration template name.</p>',
    ),
  ),
  OptionSettings: type(ConfigurationOptionSettingsListSchema).and(
    type('unknown').describe('A list of the options and desired values to evaluate.'),
  ),
}).describe('A list of validation messages for a specified configuration template.')

export type ValidateConfigurationSettingsMessage =
  typeof ValidateConfigurationSettingsMessageSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionAbortEnvironmentUpdateHandler = defineHandler({
  query: {
    '~standard': type({
      'EnvironmentId?': 'string',
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: "'AbortEnvironmentUpdate'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionAbortEnvironmentUpdateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AbortEnvironmentUpdate'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionApplyEnvironmentManagedActionHandler = defineHandler({
  query: {
    '~standard': type({
      'EnvironmentName?': 'string',
      'EnvironmentId?': 'string',
      ActionId: 'string',
      Action: "'ApplyEnvironmentManagedAction'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionApplyEnvironmentManagedActionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ApplyEnvironmentManagedAction'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionAssociateEnvironmentOperationsRoleHandler = defineHandler({
  query: {
    '~standard': type({
      EnvironmentName: type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      OperationsRole: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      Action: "'AssociateEnvironmentOperationsRole'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionAssociateEnvironmentOperationsRoleHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AssociateEnvironmentOperationsRole'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCheckDNSAvailabilityHandler = defineHandler({
  query: {
    '~standard': type({
      CNAMEPrefix: type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      Action: "'CheckDNSAvailability'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCheckDNSAvailabilityHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CheckDNSAvailability'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionComposeEnvironmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'ApplicationName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'GroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      'VersionLabels?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(VersionLabelSchema).array(),
      ),
      Action: "'ComposeEnvironments'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionComposeEnvironmentsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ComposeEnvironments'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateApplicationHandler = defineHandler({
  query: {
    '~standard': type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'Description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'ResourceLifecycleConfig?': type({
        'ServiceRole?': type(StringSchema).and(
          type('unknown').describe(
            "<p>The ARN of an IAM service role that Elastic Beanstalk has permission to assume.</p> <p>The <code>ServiceRole</code> property is required the first time that you provide a <code>VersionLifecycleConfig</code> for the application in one of the supporting calls (<code>CreateApplication</code> or <code>UpdateApplicationResourceLifecycle</code>). After you provide it once, in either one of the calls, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again in subsequent <code>UpdateApplicationResourceLifecycle</code> calls. You can, however, specify it in subsequent calls to change the Service Role to another value.</p>",
          ),
        ),
        'VersionLifecycleConfig?': type(
          type({
            'MaxCountRule?': type(
              type({
                Enabled: type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
                  ),
                ),
                'MaxCount?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    'Specify the maximum number of application versions to retain.',
                  ),
                ),
                'DeleteSourceFromS3?': type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
                  ),
                ),
              }).describe(
                'A lifecycle rule that deletes the oldest application version when the maximum count is exceeded.',
              ),
            ).and(
              type('unknown').describe(
                'Specify a max count rule to restrict the number of application versions that are retained for an application.',
              ),
            ),
            'MaxAgeRule?': type(
              type({
                Enabled: type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
                  ),
                ),
                'MaxAgeInDays?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    'Specify the number of days to retain an application versions.',
                  ),
                ),
                'DeleteSourceFromS3?': type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
                  ),
                ),
              }).describe(
                'A lifecycle rule that deletes application versions after the specified number of days.',
              ),
            ).and(
              type('unknown').describe(
                'Specify a max age rule to restrict the length of time that application versions are retained for an application.',
              ),
            ),
          }).describe(
            "<p>The application version lifecycle settings for an application. Defines the rules that Elastic Beanstalk applies to an application's versions in order to avoid hitting the per-region limit for application versions.</p> <p>When Elastic Beanstalk deletes an application version from its database, you can no longer deploy that version to an environment. The source bundle remains in S3 unless you configure the rule to delete it.</p>",
          ),
        ).and(type('unknown').describe('Defines lifecycle settings for application versions.')),
      }).describe(
        'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagSchema).array(),
      ),
      Action: "'CreateApplication'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateApplicationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateApplication'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateApplicationVersionHandler = defineHandler({
  query: {
    '~standard': type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      VersionLabel: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'Description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'SourceBuildInformation?': type({
        SourceType: type(SourceTypeSchema).and(
          type('unknown').describe(
            '<p>The type of repository.</p> <ul> <li> <p> <code>Git</code> </p> </li> <li> <p> <code>Zip</code> </p> </li> </ul>',
          ),
        ),
        SourceRepository: type(SourceRepositorySchema).and(
          type('unknown').describe(
            '<p>Location where the repository is stored.</p> <ul> <li> <p> <code>CodeCommit</code> </p> </li> <li> <p> <code>S3</code> </p> </li> </ul>',
          ),
        ),
        SourceLocation: type(SourceLocationSchema).and(
          type('unknown').describe(
            '<p>The location of the source code, as a formatted string, depending on the value of <code>SourceRepository</code> </p> <ul> <li> <p>For <code>CodeCommit</code>, the format is the repository name and commit ID, separated by a forward slash. For example, <code>my-git-repo/265cfa0cf6af46153527f55d6503ec030551f57a</code>.</p> </li> <li> <p>For <code>S3</code>, the format is the S3 bucket name and object key, separated by a forward slash. For example, <code>my-s3-bucket/Folders/my-source-file</code>.</p> </li> </ul>',
          ),
        ),
      }).describe('Location of the source code for an application version.'),
      'SourceBundle?': type({
        'S3Bucket?': type(S3BucketSchema).and(
          type('unknown').describe('The Amazon S3 bucket where the data is located.'),
        ),
        'S3Key?': type(S3KeySchema).and(
          type('unknown').describe('The Amazon S3 key where the data is located.'),
        ),
      }).describe('The bucket and key of an item stored in Amazon S3.'),
      'BuildConfiguration?': type({
        'ArtifactName?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the artifact of the CodeBuild build. If provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>-<i>artifact-name</i>.zip. If not provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>.zip. ',
          ),
        ),
        CodeBuildServiceRole: type(NonEmptyStringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that enables AWS CodeBuild to interact with dependent AWS services on behalf of the AWS account.',
          ),
        ),
        'ComputeType?': type(ComputeTypeSchema).and(
          type('unknown').describe(
            '<p>Information about the compute resources the build project will use.</p> <ul> <li> <p> <code>BUILD_GENERAL1_SMALL: Use up to 3 GB memory and 2 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_MEDIUM: Use up to 7 GB memory and 4 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_LARGE: Use up to 15 GB memory and 8 vCPUs for builds</code> </p> </li> </ul>',
          ),
        ),
        Image: type(NonEmptyStringSchema).and(
          type('unknown').describe('The ID of the Docker image to use for this build project.'),
        ),
        'TimeoutInMinutes?': type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).and(
          type('unknown').describe(
            'How long in minutes, from 5 to 480 (8 hours), for AWS CodeBuild to wait until timing out any related build that does not get marked as completed. The default is 60 minutes.',
          ),
        ),
      }).describe('Settings for an AWS CodeBuild build.'),
      'AutoCreateApplication?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'Process?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagSchema).array(),
      ),
      Action: "'CreateApplicationVersion'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateApplicationVersionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateApplicationVersion'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateConfigurationTemplateHandler = defineHandler({
  query: {
    '~standard': type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      TemplateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'SolutionStackName?': 'string',
      'PlatformArn?': 'string',
      'SourceConfiguration?': type({
        'ApplicationName?': type(ApplicationNameSchema).and(
          type('unknown').describe(
            'The name of the application associated with the configuration.',
          ),
        ),
        'TemplateName?': type(ConfigurationTemplateNameSchema).and(
          type('unknown').describe('The name of the configuration template.'),
        ),
      }).describe('A specification for an environment configuration.'),
      'EnvironmentId?': 'string',
      'Description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'OptionSettings?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ConfigurationOptionSettingSchema).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagSchema).array(),
      ),
      Action: "'CreateConfigurationTemplate'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateConfigurationTemplateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateConfigurationTemplate'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateEnvironmentHandler = defineHandler({
  query: {
    '~standard': type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'GroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      'Description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'CNAMEPrefix?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      'Tier?': type({
        'Name?': type(StringSchema).and(
          type('unknown').describe(
            '<p>The name of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>WebServer</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>Worker</code> </p> </li> </ul>',
          ),
        ),
        'Type?': type(StringSchema).and(
          type('unknown').describe(
            '<p>The type of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>Standard</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>SQS/HTTP</code> </p> </li> </ul>',
          ),
        ),
        'Version?': type(StringSchema).and(
          type('unknown').describe(
            "<p>The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.</p> <note> <p>This member is deprecated. Any specific version that you set may become out of date. We recommend leaving it unspecified.</p> </note>",
          ),
        ),
      }).describe('Describes the properties of an environment tier'),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagSchema).array(),
      ),
      'VersionLabel?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'TemplateName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'SolutionStackName?': 'string',
      'PlatformArn?': 'string',
      'OptionSettings?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ConfigurationOptionSettingSchema).array(),
      ),
      'OptionsToRemove?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(OptionSpecificationSchema).array(),
      ),
      'OperationsRole?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      Action: "'CreateEnvironment'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateEnvironmentHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateEnvironment'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreatePlatformVersionHandler = defineHandler({
  query: {
    '~standard': type({
      PlatformName: 'string',
      PlatformVersion: 'string',
      PlatformDefinitionBundle: type({
        'S3Bucket?': type(S3BucketSchema).and(
          type('unknown').describe('The Amazon S3 bucket where the data is located.'),
        ),
        'S3Key?': type(S3KeySchema).and(
          type('unknown').describe('The Amazon S3 key where the data is located.'),
        ),
      }).describe('The bucket and key of an item stored in Amazon S3.'),
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'OptionSettings?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ConfigurationOptionSettingSchema).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagSchema).array(),
      ),
      Action: "'CreatePlatformVersion'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreatePlatformVersionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreatePlatformVersion'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateStorageLocationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateStorageLocation'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateStorageLocationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateStorageLocation'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteApplicationHandler = defineHandler({
  query: {
    '~standard': type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'TerminateEnvByForce?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DeleteApplication'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteApplicationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteApplication'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteApplicationVersionHandler = defineHandler({
  query: {
    '~standard': type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      VersionLabel: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'DeleteSourceBundle?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'DeleteApplicationVersion'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteApplicationVersionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteApplicationVersion'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteConfigurationTemplateHandler = defineHandler({
  query: {
    '~standard': type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      TemplateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      Action: "'DeleteConfigurationTemplate'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteConfigurationTemplateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteConfigurationTemplate'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteEnvironmentConfigurationHandler = defineHandler({
  query: {
    '~standard': type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      EnvironmentName: type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: "'DeleteEnvironmentConfiguration'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteEnvironmentConfigurationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteEnvironmentConfiguration'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeletePlatformVersionHandler = defineHandler({
  query: {
    '~standard': type({
      'PlatformArn?': 'string',
      Action: "'DeletePlatformVersion'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeletePlatformVersionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeletePlatformVersion'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeAccountAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeAccountAttributes'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeAccountAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeAccountAttributes'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeApplicationVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'ApplicationName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'VersionLabels?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(VersionLabelSchema).array(),
      ),
      'MaxRecords?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'NextToken?': 'string',
      Action: "'DescribeApplicationVersions'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeApplicationVersionsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeApplicationVersions'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeApplicationsHandler = defineHandler({
  query: {
    '~standard': type({
      'ApplicationNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ApplicationNameSchema).array(),
      ),
      Action: "'DescribeApplications'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeApplicationsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeApplications'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeConfigurationOptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'ApplicationName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'TemplateName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'SolutionStackName?': 'string',
      'PlatformArn?': 'string',
      'Options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(OptionSpecificationSchema).array(),
      ),
      Action: "'DescribeConfigurationOptions'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeConfigurationOptionsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeConfigurationOptions'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeConfigurationSettingsHandler = defineHandler({
  query: {
    '~standard': type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'TemplateName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: "'DescribeConfigurationSettings'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeConfigurationSettingsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeConfigurationSettings'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeEnvironmentHealthHandler = defineHandler({
  query: {
    '~standard': type({
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'EnvironmentId?': 'string',
      'AttributeNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EnvironmentHealthAttributeSchema).array(),
      ),
      Action: "'DescribeEnvironmentHealth'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeEnvironmentHealthHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeEnvironmentHealth'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeEnvironmentManagedActionHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      'EnvironmentId?': 'string',
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'NextToken?': 'string',
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      Action: "'DescribeEnvironmentManagedActionHistory'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeEnvironmentManagedActionHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'NextToken?': 'string',
      Action: "'DescribeEnvironmentManagedActionHistory'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeEnvironmentManagedActionsHandler = defineHandler({
  query: {
    '~standard': type({
      'EnvironmentName?': 'string',
      'EnvironmentId?': 'string',
      'Status?': "'Scheduled' | 'Pending' | 'Running' | 'Unknown'",
      Action: "'DescribeEnvironmentManagedActions'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeEnvironmentManagedActionsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeEnvironmentManagedActions'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeEnvironmentResourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'EnvironmentId?': 'string',
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: "'DescribeEnvironmentResources'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeEnvironmentResourcesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeEnvironmentResources'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeEnvironmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'ApplicationName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'VersionLabel?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'EnvironmentIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EnvironmentIdSchema).array(),
      ),
      'EnvironmentNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EnvironmentNameSchema).array(),
      ),
      'IncludeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'IncludedDeletedBackTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'MaxRecords?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'NextToken?': 'string',
      Action: "'DescribeEnvironments'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeEnvironmentsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeEnvironments'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'ApplicationName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'VersionLabel?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'TemplateName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'EnvironmentId?': 'string',
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'PlatformArn?': 'string',
      'RequestId?': 'string',
      'Severity?': "'TRACE' | 'DEBUG' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL'",
      'StartTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'EndTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'MaxRecords?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'NextToken?': 'string',
      Action: "'DescribeEvents'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'NextToken?': 'string',
      Action: "'DescribeEvents'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeInstancesHealthHandler = defineHandler({
  query: {
    '~standard': type({
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'EnvironmentId?': 'string',
      'AttributeNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(InstancesHealthAttributeSchema).array(),
      ),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      Action: "'DescribeInstancesHealth'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeInstancesHealthHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeInstancesHealth'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribePlatformVersionHandler = defineHandler({
  query: {
    '~standard': type({
      'PlatformArn?': 'string',
      Action: "'DescribePlatformVersion'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribePlatformVersionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribePlatformVersion'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDisassociateEnvironmentOperationsRoleHandler = defineHandler({
  query: {
    '~standard': type({
      EnvironmentName: type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: "'DisassociateEnvironmentOperationsRole'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDisassociateEnvironmentOperationsRoleHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'DisassociateEnvironmentOperationsRole'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListAvailableSolutionStacksHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListAvailableSolutionStacks'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListAvailableSolutionStacksHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListAvailableSolutionStacks'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListPlatformBranchesHandler = defineHandler({
  query: {
    '~standard': type({
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'Attribute?': type(SearchFilterAttributeSchema).and(
              type('unknown').describe(
                'The result attribute to which the filter values are applied. Valid values vary by API action.',
              ),
            ),
            'Operator?': type(SearchFilterOperatorSchema).and(
              type('unknown').describe(
                'The operator to apply to the <code>Attribute</code> with each of the <code>Values</code>. Valid values vary by <code>Attribute</code>.',
              ),
            ),
            'Values?': type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(SearchFilterValueSchema).array(),
              ),
            ).and(
              type('unknown').describe(
                'The list of values applied to the <code>Attribute</code> and <code>Operator</code> attributes. Number of values and valid values vary by <code>Attribute</code>.',
              ),
            ),
          }).describe(
            "<p>Describes criteria to restrict a list of results.</p> <p>For operators that apply a single value to the attribute, the filter is evaluated as follows: <code>Attribute Operator Values[1]</code> </p> <p>Some operators, e.g. <code>in</code>, can apply multiple values. In this case, the filter is evaluated as a logical union (OR) of applications of the operator to the attribute with each one of the values: <code>(Attribute Operator Values[1]) OR (Attribute Operator Values[2]) OR ...</code> </p> <p>The valid values for attributes of <code>SearchFilter</code> depend on the API action. For valid values, see the reference page for the API action you're calling that takes a <code>SearchFilter</code> parameter.</p>",
          ),
        ).array(),
      ),
      'MaxRecords?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'NextToken?': 'string',
      Action: "'ListPlatformBranches'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListPlatformBranchesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'NextToken?': 'string',
      Action: "'ListPlatformBranches'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListPlatformVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'Type?': type(PlatformFilterTypeSchema).and(
              type('unknown').describe(
                '<p>The platform version attribute to which the filter values are applied.</p> <p>Valid values: <code>PlatformName</code> | <code>PlatformVersion</code> | <code>PlatformStatus</code> | <code>PlatformBranchName</code> | <code>PlatformLifecycleState</code> | <code>PlatformOwner</code> | <code>SupportedTier</code> | <code>SupportedAddon</code> | <code>ProgrammingLanguageName</code> | <code>OperatingSystemName</code> </p>',
              ),
            ),
            'Operator?': type(PlatformFilterOperatorSchema).and(
              type('unknown').describe(
                '<p>The operator to apply to the <code>Type</code> with each of the <code>Values</code>.</p> <p>Valid values: <code>=</code> | <code>!=</code> | <code>&lt;</code> | <code>&lt;=</code> | <code>&gt;</code> | <code>&gt;=</code> | <code>contains</code> | <code>begins_with</code> | <code>ends_with</code> </p>',
              ),
            ),
            'Values?': type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(PlatformFilterValueSchema).array(),
              ),
            ).and(
              type('unknown').describe(
                '<p>The list of values applied to the filtering platform version attribute. Only one value is supported for all current operators.</p> <p>The following list shows valid filter values for some filter attributes.</p> <ul> <li> <p> <code>PlatformStatus</code>: <code>Creating</code> | <code>Failed</code> | <code>Ready</code> | <code>Deleting</code> | <code>Deleted</code> </p> </li> <li> <p> <code>PlatformLifecycleState</code>: <code>recommended</code> </p> </li> <li> <p> <code>SupportedTier</code>: <code>WebServer/Standard</code> | <code>Worker/SQS/HTTP</code> </p> </li> <li> <p> <code>SupportedAddon</code>: <code>Log/S3</code> | <code>Monitoring/Healthd</code> | <code>WorkerDaemon/SQSD</code> </p> </li> </ul>',
              ),
            ),
          }).describe(
            '<p>Describes criteria to restrict the results when listing platform versions.</p> <p>The filter is evaluated as follows: <code>Type Operator Values[1]</code> </p>',
          ),
        ).array(),
      ),
      'MaxRecords?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'NextToken?': 'string',
      Action: "'ListPlatformVersions'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListPlatformVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxRecords?': 'string',
      'NextToken?': 'string',
      Action: "'ListPlatformVersions'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionListTagsForResourceHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceArn: 'string',
      Action: "'ListTagsForResource'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionListTagsForResourceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListTagsForResource'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionRebuildEnvironmentHandler = defineHandler({
  query: {
    '~standard': type({
      'EnvironmentId?': 'string',
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: "'RebuildEnvironment'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionRebuildEnvironmentHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RebuildEnvironment'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionRequestEnvironmentInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'EnvironmentId?': 'string',
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      InfoType: "'tail' | 'bundle'",
      Action: "'RequestEnvironmentInfo'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionRequestEnvironmentInfoHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RequestEnvironmentInfo'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionRestartAppServerHandler = defineHandler({
  query: {
    '~standard': type({
      'EnvironmentId?': 'string',
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: "'RestartAppServer'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionRestartAppServerHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RestartAppServer'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionRetrieveEnvironmentInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'EnvironmentId?': 'string',
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      InfoType: "'tail' | 'bundle'",
      Action: "'RetrieveEnvironmentInfo'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionRetrieveEnvironmentInfoHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RetrieveEnvironmentInfo'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSwapEnvironmentCNAMEsHandler = defineHandler({
  query: {
    '~standard': type({
      'SourceEnvironmentId?': 'string',
      'SourceEnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'DestinationEnvironmentId?': 'string',
      'DestinationEnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: "'SwapEnvironmentCNAMEs'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSwapEnvironmentCNAMEsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SwapEnvironmentCNAMEs'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionTerminateEnvironmentHandler = defineHandler({
  query: {
    '~standard': type({
      'EnvironmentId?': 'string',
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'TerminateResources?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ForceTerminate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'TerminateEnvironment'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionTerminateEnvironmentHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'TerminateEnvironment'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateApplicationHandler = defineHandler({
  query: {
    '~standard': type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'Description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      Action: "'UpdateApplication'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateApplicationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateApplication'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateApplicationResourceLifecycleHandler = defineHandler({
  query: {
    '~standard': type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      ResourceLifecycleConfig: type({
        'ServiceRole?': type(StringSchema).and(
          type('unknown').describe(
            "<p>The ARN of an IAM service role that Elastic Beanstalk has permission to assume.</p> <p>The <code>ServiceRole</code> property is required the first time that you provide a <code>VersionLifecycleConfig</code> for the application in one of the supporting calls (<code>CreateApplication</code> or <code>UpdateApplicationResourceLifecycle</code>). After you provide it once, in either one of the calls, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again in subsequent <code>UpdateApplicationResourceLifecycle</code> calls. You can, however, specify it in subsequent calls to change the Service Role to another value.</p>",
          ),
        ),
        'VersionLifecycleConfig?': type(
          type({
            'MaxCountRule?': type(
              type({
                Enabled: type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
                  ),
                ),
                'MaxCount?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    'Specify the maximum number of application versions to retain.',
                  ),
                ),
                'DeleteSourceFromS3?': type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
                  ),
                ),
              }).describe(
                'A lifecycle rule that deletes the oldest application version when the maximum count is exceeded.',
              ),
            ).and(
              type('unknown').describe(
                'Specify a max count rule to restrict the number of application versions that are retained for an application.',
              ),
            ),
            'MaxAgeRule?': type(
              type({
                Enabled: type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
                  ),
                ),
                'MaxAgeInDays?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    'Specify the number of days to retain an application versions.',
                  ),
                ),
                'DeleteSourceFromS3?': type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
                  ),
                ),
              }).describe(
                'A lifecycle rule that deletes application versions after the specified number of days.',
              ),
            ).and(
              type('unknown').describe(
                'Specify a max age rule to restrict the length of time that application versions are retained for an application.',
              ),
            ),
          }).describe(
            "<p>The application version lifecycle settings for an application. Defines the rules that Elastic Beanstalk applies to an application's versions in order to avoid hitting the per-region limit for application versions.</p> <p>When Elastic Beanstalk deletes an application version from its database, you can no longer deploy that version to an environment. The source bundle remains in S3 unless you configure the rule to delete it.</p>",
          ),
        ).and(type('unknown').describe('Defines lifecycle settings for application versions.')),
      }).describe(
        'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
      ),
      Action: "'UpdateApplicationResourceLifecycle'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateApplicationResourceLifecycleHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateApplicationResourceLifecycle'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateApplicationVersionHandler = defineHandler({
  query: {
    '~standard': type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      VersionLabel: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'Description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      Action: "'UpdateApplicationVersion'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateApplicationVersionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateApplicationVersion'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateConfigurationTemplateHandler = defineHandler({
  query: {
    '~standard': type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      TemplateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'Description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'OptionSettings?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ConfigurationOptionSettingSchema).array(),
      ),
      'OptionsToRemove?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(OptionSpecificationSchema).array(),
      ),
      Action: "'UpdateConfigurationTemplate'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateConfigurationTemplateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateConfigurationTemplate'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateEnvironmentHandler = defineHandler({
  query: {
    '~standard': type({
      'ApplicationName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'EnvironmentId?': 'string',
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'GroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      'Description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'Tier?': type({
        'Name?': type(StringSchema).and(
          type('unknown').describe(
            '<p>The name of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>WebServer</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>Worker</code> </p> </li> </ul>',
          ),
        ),
        'Type?': type(StringSchema).and(
          type('unknown').describe(
            '<p>The type of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>Standard</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>SQS/HTTP</code> </p> </li> </ul>',
          ),
        ),
        'Version?': type(StringSchema).and(
          type('unknown').describe(
            "<p>The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.</p> <note> <p>This member is deprecated. Any specific version that you set may become out of date. We recommend leaving it unspecified.</p> </note>",
          ),
        ),
      }).describe('Describes the properties of an environment tier'),
      'VersionLabel?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'TemplateName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'SolutionStackName?': 'string',
      'PlatformArn?': 'string',
      'OptionSettings?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ConfigurationOptionSettingSchema).array(),
      ),
      'OptionsToRemove?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(OptionSpecificationSchema).array(),
      ),
      Action: "'UpdateEnvironment'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateEnvironmentHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateEnvironment'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionUpdateTagsForResourceHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceArn: 'string',
      'TagsToAdd?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagSchema).array(),
      ),
      'TagsToRemove?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagKeySchema).array(),
      ),
      Action: "'UpdateTagsForResource'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionUpdateTagsForResourceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateTagsForResource'", Version: "'2010-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionValidateConfigurationSettingsHandler = defineHandler({
  query: {
    '~standard': type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'TemplateName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      OptionSettings: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ConfigurationOptionSettingSchema).array(),
      ),
      Action: "'ValidateConfigurationSettings'",
      Version: "'2010-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionValidateConfigurationSettingsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ValidateConfigurationSettings'", Version: "'2010-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})
