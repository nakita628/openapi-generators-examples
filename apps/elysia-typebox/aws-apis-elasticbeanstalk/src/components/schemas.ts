import { t } from 'elysia'

export const InsufficientPrivilegesExceptionSchema = t.Unknown()

export const StringSchema = t.String()

export const ActionTypeSchema = t.UnionEnum(['InstanceRefresh', 'PlatformUpdate', 'Unknown'], {
  default: undefined,
})

export const ApplyEnvironmentManagedActionResultSchema = t.Object(
  {
    ActionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActionDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActionType: t.Optional(t.Intersect([ActionTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The result message containing information about the managed action.' },
)

export const ElasticBeanstalkServiceExceptionSchema = t.Unknown()

export const ManagedActionInvalidStateExceptionSchema = t.Unknown()

export const CnameAvailabilitySchema = t.Boolean()

export const DNSCnameSchema = t.String({ minLength: 1, maxLength: 255 })

export const CheckDNSAvailabilityResultMessageSchema = t.Object(
  {
    Available: t.Optional(t.Intersect([CnameAvailabilitySchema, t.Unknown()])),
    FullyQualifiedCNAME: t.Optional(t.Intersect([DNSCnameSchema, t.Unknown()])),
  },
  {
    example: { Available: true, FullyQualifiedCNAME: 'my-cname.us-west-2.elasticbeanstalk.com' },
    description: 'Indicates if the specified CNAME is available.',
  },
)

export const EnvironmentNameSchema = t.String({ minLength: 4, maxLength: 40 })

export const EnvironmentIdSchema = t.String()

export const ApplicationNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const VersionLabelSchema = t.String({ minLength: 1, maxLength: 100 })

export const SolutionStackNameSchema = t.String()

export const PlatformArnSchema = t.String()

export const ConfigurationTemplateNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const DescriptionSchema = t.String({ maxLength: 200 })

export const EndpointURLSchema = t.String()

export const CreationDateSchema = t.Date()

export const UpdateDateSchema = t.Date()

export const EnvironmentStatusSchema = t.UnionEnum(
  [
    'Aborting',
    'Launching',
    'Updating',
    'LinkingFrom',
    'LinkingTo',
    'Ready',
    'Terminating',
    'Terminated',
  ],
  { default: undefined },
)

export const AbortableOperationInProgressSchema = t.Boolean()

export const EnvironmentHealthSchema = t.UnionEnum(['Green', 'Yellow', 'Red', 'Grey'], {
  default: undefined,
})

export const EnvironmentHealthStatusSchema = t.UnionEnum(
  ['NoData', 'Unknown', 'Pending', 'Ok', 'Info', 'Warning', 'Degraded', 'Severe', 'Suspended'],
  { default: undefined },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ListenerSchema = t.Object(
  {
    Protocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes the properties of a Listener for the LoadBalancer.' },
)

export const LoadBalancerListenersDescriptionSchema = t.Array(ListenerSchema)

export const LoadBalancerDescriptionSchema = t.Object(
  {
    LoadBalancerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Listeners: t.Optional(t.Intersect([LoadBalancerListenersDescriptionSchema, t.Unknown()])),
  },
  { description: 'Describes the details of a LoadBalancer.' },
)

export const EnvironmentResourcesDescriptionSchema = t.Object(
  { LoadBalancer: t.Optional(t.Intersect([LoadBalancerDescriptionSchema, t.Unknown()])) },
  {
    description:
      'Describes the AWS resources in use by this environment. This data is not live data.',
  },
)

export const EnvironmentTierSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the properties of an environment tier' },
)

export const EnvironmentLinkSchema = t.Object(
  {
    LinkName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A link to another environment, defined in the environment\'s manifest. Links provide connection information in system properties that can be used to connect to another environment in the same group. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html">Environment Manifest (env.yaml)</a> for details.',
  },
)

export const EnvironmentLinksSchema = t.Array(EnvironmentLinkSchema)

export const EnvironmentArnSchema = t.String()

export const OperationsRoleSchema = t.String({ minLength: 1, maxLength: 256 })

export const EnvironmentDescriptionSchema = t.Object(
  {
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    EnvironmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    ApplicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    VersionLabel: t.Optional(t.Intersect([VersionLabelSchema, t.Unknown()])),
    SolutionStackName: t.Optional(t.Intersect([SolutionStackNameSchema, t.Unknown()])),
    PlatformArn: t.Optional(t.Intersect([PlatformArnSchema, t.Unknown()])),
    TemplateName: t.Optional(t.Intersect([ConfigurationTemplateNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    EndpointURL: t.Optional(t.Intersect([EndpointURLSchema, t.Unknown()])),
    CNAME: t.Optional(t.Intersect([DNSCnameSchema, t.Unknown()])),
    DateCreated: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
    DateUpdated: t.Optional(t.Intersect([UpdateDateSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([EnvironmentStatusSchema, t.Unknown()])),
    AbortableOperationInProgress: t.Optional(
      t.Intersect([AbortableOperationInProgressSchema, t.Unknown()]),
    ),
    Health: t.Optional(t.Intersect([EnvironmentHealthSchema, t.Unknown()])),
    HealthStatus: t.Optional(t.Intersect([EnvironmentHealthStatusSchema, t.Unknown()])),
    Resources: t.Optional(t.Intersect([EnvironmentResourcesDescriptionSchema, t.Unknown()])),
    Tier: t.Optional(t.Intersect([EnvironmentTierSchema, t.Unknown()])),
    EnvironmentLinks: t.Optional(t.Intersect([EnvironmentLinksSchema, t.Unknown()])),
    EnvironmentArn: t.Optional(t.Intersect([EnvironmentArnSchema, t.Unknown()])),
    OperationsRole: t.Optional(t.Intersect([OperationsRoleSchema, t.Unknown()])),
  },
  {
    example: {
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
    description: 'Describes the properties of an environment.',
  },
)

export const EnvironmentDescriptionsListSchema = t.Array(EnvironmentDescriptionSchema)

export const TokenSchema = t.String()

export const EnvironmentDescriptionsMessageSchema = t.Object(
  {
    Environments: t.Optional(t.Intersect([EnvironmentDescriptionsListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  {
    example: {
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
    description: 'Result message containing a list of environment descriptions.',
  },
)

export const TooManyEnvironmentsExceptionSchema = t.Unknown()

export const ApplicationArnSchema = t.String()

export const VersionLabelsListSchema = t.Array(VersionLabelSchema)

export const ConfigurationTemplateNamesListSchema = t.Array(ConfigurationTemplateNameSchema)

export const BoxedBooleanSchema = t.Boolean()

export const BoxedIntSchema = t.Integer({ maximum: 9007199254740991 })

export const MaxCountRuleSchema = t.Object(
  {
    Enabled: t.Intersect([BoxedBooleanSchema, t.Unknown()]),
    MaxCount: t.Optional(t.Intersect([BoxedIntSchema, t.Unknown()])),
    DeleteSourceFromS3: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'A lifecycle rule that deletes the oldest application version when the maximum count is exceeded.',
  },
)

export const MaxAgeRuleSchema = t.Object(
  {
    Enabled: t.Intersect([BoxedBooleanSchema, t.Unknown()]),
    MaxAgeInDays: t.Optional(t.Intersect([BoxedIntSchema, t.Unknown()])),
    DeleteSourceFromS3: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'A lifecycle rule that deletes application versions after the specified number of days.',
  },
)

export const ApplicationVersionLifecycleConfigSchema = t.Object(
  {
    MaxCountRule: t.Optional(t.Intersect([MaxCountRuleSchema, t.Unknown()])),
    MaxAgeRule: t.Optional(t.Intersect([MaxAgeRuleSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The application version lifecycle settings for an application. Defines the rules that Elastic Beanstalk applies to an application's versions in order to avoid hitting the per-region limit for application versions.</p> <p>When Elastic Beanstalk deletes an application version from its database, you can no longer deploy that version to an environment. The source bundle remains in S3 unless you configure the rule to delete it.</p>",
  },
)

export const ApplicationResourceLifecycleConfigSchema = t.Object(
  {
    ServiceRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VersionLifecycleConfig: t.Optional(
      t.Intersect([ApplicationVersionLifecycleConfigSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
  },
)

export const ApplicationDescriptionSchema = t.Object(
  {
    ApplicationArn: t.Optional(t.Intersect([ApplicationArnSchema, t.Unknown()])),
    ApplicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DateCreated: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
    DateUpdated: t.Optional(t.Intersect([UpdateDateSchema, t.Unknown()])),
    Versions: t.Optional(t.Intersect([VersionLabelsListSchema, t.Unknown()])),
    ConfigurationTemplates: t.Optional(
      t.Intersect([ConfigurationTemplateNamesListSchema, t.Unknown()]),
    ),
    ResourceLifecycleConfig: t.Optional(
      t.Intersect([ApplicationResourceLifecycleConfigSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the properties of an application.' },
)

export const ApplicationDescriptionMessageSchema = t.Object(
  { Application: t.Optional(t.Intersect([ApplicationDescriptionSchema, t.Unknown()])) },
  {
    example: {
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
    description: 'Result message containing a single description of an application.',
  },
)

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { description: 'Describes a tag applied to a resource in an environment.' },
)

export const TooManyApplicationsExceptionSchema = t.Unknown()

export const ApplicationVersionArnSchema = t.String()

export const SourceTypeSchema = t.UnionEnum(['Git', 'Zip'], { default: undefined })

export const SourceRepositorySchema = t.UnionEnum(['CodeCommit', 'S3'], { default: undefined })

export const SourceLocationSchema = t.String({ pattern: '.+/.+', minLength: 3, maxLength: 255 })

export const SourceBuildInformationSchema = t.Object(
  {
    SourceType: t.Intersect([SourceTypeSchema, t.Unknown()]),
    SourceRepository: t.Intersect([SourceRepositorySchema, t.Unknown()]),
    SourceLocation: t.Intersect([SourceLocationSchema, t.Unknown()]),
  },
  { description: 'Location of the source code for an application version.' },
)

export const S3BucketSchema = t.String({ maxLength: 255 })

export const S3KeySchema = t.String({ maxLength: 1024 })

export const S3LocationSchema = t.Object(
  {
    S3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    S3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
  },
  { description: 'The bucket and key of an item stored in Amazon S3.' },
)

export const ApplicationVersionStatusSchema = t.UnionEnum(
  ['Processed', 'Unprocessed', 'Failed', 'Processing', 'Building'],
  { default: undefined },
)

export const ApplicationVersionDescriptionSchema = t.Object(
  {
    ApplicationVersionArn: t.Optional(t.Intersect([ApplicationVersionArnSchema, t.Unknown()])),
    ApplicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    VersionLabel: t.Optional(t.Intersect([VersionLabelSchema, t.Unknown()])),
    SourceBuildInformation: t.Optional(t.Intersect([SourceBuildInformationSchema, t.Unknown()])),
    BuildArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceBundle: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
    DateCreated: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
    DateUpdated: t.Optional(t.Intersect([UpdateDateSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ApplicationVersionStatusSchema, t.Unknown()])),
  },
  { description: 'Describes the properties of an application version.' },
)

export const ApplicationVersionDescriptionMessageSchema = t.Object(
  {
    ApplicationVersion: t.Optional(t.Intersect([ApplicationVersionDescriptionSchema, t.Unknown()])),
  },
  {
    example: {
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
    description: 'Result message wrapping a single description of an application version.',
  },
)

export const NonEmptyStringSchema = t.String({ pattern: '.*\\S.*' })

export const ComputeTypeSchema = t.UnionEnum(
  ['BUILD_GENERAL1_SMALL', 'BUILD_GENERAL1_MEDIUM', 'BUILD_GENERAL1_LARGE'],
  { default: undefined },
)

export const TooManyApplicationVersionsExceptionSchema = t.Unknown()

export const S3LocationNotInServiceRegionExceptionSchema = t.Unknown()

export const CodeBuildNotInServiceRegionExceptionSchema = t.Unknown()

export const ConfigurationDeploymentStatusSchema = t.UnionEnum(['deployed', 'pending', 'failed'], {
  default: undefined,
})

export const ResourceNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const OptionNamespaceSchema = t.String()

export const ConfigurationOptionNameSchema = t.String()

export const ConfigurationOptionValueSchema = t.String()

export const ConfigurationOptionSettingSchema = t.Object(
  {
    ResourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Namespace: t.Optional(t.Intersect([OptionNamespaceSchema, t.Unknown()])),
    OptionName: t.Optional(t.Intersect([ConfigurationOptionNameSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ConfigurationOptionValueSchema, t.Unknown()])),
  },
  {
    description:
      'A specification identifying an individual configuration option along with its current value. For a list of possible namespaces and option values, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/command-options.html">Option Values</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>. ',
  },
)

export const ConfigurationOptionSettingsListSchema = t.Array(ConfigurationOptionSettingSchema)

export const ConfigurationSettingsDescriptionSchema = t.Object(
  {
    SolutionStackName: t.Optional(t.Intersect([SolutionStackNameSchema, t.Unknown()])),
    PlatformArn: t.Optional(t.Intersect([PlatformArnSchema, t.Unknown()])),
    ApplicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    TemplateName: t.Optional(t.Intersect([ConfigurationTemplateNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    DeploymentStatus: t.Optional(t.Intersect([ConfigurationDeploymentStatusSchema, t.Unknown()])),
    DateCreated: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
    DateUpdated: t.Optional(t.Intersect([UpdateDateSchema, t.Unknown()])),
    OptionSettings: t.Optional(t.Intersect([ConfigurationOptionSettingsListSchema, t.Unknown()])),
  },
  {
    example: {
      ApplicationName: 'my-app',
      DateCreated: '2015-08-20T22:39:31Z',
      DateUpdated: '2015-08-20T22:43:11Z',
      SolutionStackName: '64bit Amazon Linux 2015.03 v2.0.0 running Tomcat 8 Java 8',
      TemplateName: 'my-template',
    },
    description: 'Describes the settings for a configuration set.',
  },
)

export const TooManyBucketsExceptionSchema = t.Unknown()

export const TooManyConfigurationTemplatesExceptionSchema = t.Unknown()

export const OptionSpecificationSchema = t.Object(
  {
    ResourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Namespace: t.Optional(t.Intersect([OptionNamespaceSchema, t.Unknown()])),
    OptionName: t.Optional(t.Intersect([ConfigurationOptionNameSchema, t.Unknown()])),
  },
  { description: 'A specification identifying an individual configuration option.' },
)

export const PlatformOwnerSchema = t.String()

export const PlatformStatusSchema = t.UnionEnum(
  ['Creating', 'Failed', 'Ready', 'Deleting', 'Deleted'],
  { default: undefined },
)

export const PlatformCategorySchema = t.String()

export const OperatingSystemNameSchema = t.String()

export const OperatingSystemVersionSchema = t.String()

export const SupportedTierSchema = t.String()

export const SupportedTierListSchema = t.Array(SupportedTierSchema)

export const SupportedAddonSchema = t.String()

export const SupportedAddonListSchema = t.Array(SupportedAddonSchema)

export const PlatformLifecycleStateSchema = t.String()

export const PlatformVersionSchema = t.String()

export const BranchNameSchema = t.String()

export const PlatformBranchLifecycleStateSchema = t.String()

export const PlatformSummarySchema = t.Object(
  {
    PlatformArn: t.Optional(t.Intersect([PlatformArnSchema, t.Unknown()])),
    PlatformOwner: t.Optional(t.Intersect([PlatformOwnerSchema, t.Unknown()])),
    PlatformStatus: t.Optional(t.Intersect([PlatformStatusSchema, t.Unknown()])),
    PlatformCategory: t.Optional(t.Intersect([PlatformCategorySchema, t.Unknown()])),
    OperatingSystemName: t.Optional(t.Intersect([OperatingSystemNameSchema, t.Unknown()])),
    OperatingSystemVersion: t.Optional(t.Intersect([OperatingSystemVersionSchema, t.Unknown()])),
    SupportedTierList: t.Optional(t.Intersect([SupportedTierListSchema, t.Unknown()])),
    SupportedAddonList: t.Optional(t.Intersect([SupportedAddonListSchema, t.Unknown()])),
    PlatformLifecycleState: t.Optional(t.Intersect([PlatformLifecycleStateSchema, t.Unknown()])),
    PlatformVersion: t.Optional(t.Intersect([PlatformVersionSchema, t.Unknown()])),
    PlatformBranchName: t.Optional(t.Intersect([BranchNameSchema, t.Unknown()])),
    PlatformBranchLifecycleState: t.Optional(
      t.Intersect([PlatformBranchLifecycleStateSchema, t.Unknown()]),
    ),
  },
  { description: 'Summary information about a platform version.' },
)

export const ARNSchema = t.String()

export const BuilderSchema = t.Object(
  { ARN: t.Optional(t.Intersect([ARNSchema, t.Unknown()])) },
  { description: 'The builder used to build the custom platform.' },
)

export const CreatePlatformVersionResultSchema = t.Object({
  PlatformSummary: t.Optional(t.Intersect([PlatformSummarySchema, t.Unknown()])),
  Builder: t.Optional(t.Intersect([BuilderSchema, t.Unknown()])),
})

export const TooManyPlatformsExceptionSchema = t.Unknown()

export const CreateStorageLocationResultMessageSchema = t.Object(
  { S3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])) },
  {
    example: { S3Bucket: 'elasticbeanstalk-us-west-2-0123456789012' },
    description: 'Results of a <a>CreateStorageLocationResult</a> call.',
  },
)

export const S3SubscriptionRequiredExceptionSchema = t.Unknown()

export const OperationInProgressExceptionSchema = t.Unknown()

export const SourceBundleDeletionExceptionSchema = t.Unknown()

export const DeletePlatformVersionResultSchema = t.Object({
  PlatformSummary: t.Optional(t.Intersect([PlatformSummarySchema, t.Unknown()])),
})

export const PlatformVersionStillReferencedExceptionSchema = t.Unknown()

export const ResourceQuotaSchema = t.Object(
  { Maximum: t.Optional(t.Intersect([BoxedIntSchema, t.Unknown()])) },
  {
    description:
      "The AWS Elastic Beanstalk quota information for a single resource type in an AWS account. It reflects the resource's limits for this account.",
  },
)

export const ResourceQuotasSchema = t.Object(
  {
    ApplicationQuota: t.Optional(t.Intersect([ResourceQuotaSchema, t.Unknown()])),
    ApplicationVersionQuota: t.Optional(t.Intersect([ResourceQuotaSchema, t.Unknown()])),
    EnvironmentQuota: t.Optional(t.Intersect([ResourceQuotaSchema, t.Unknown()])),
    ConfigurationTemplateQuota: t.Optional(t.Intersect([ResourceQuotaSchema, t.Unknown()])),
    CustomPlatformQuota: t.Optional(t.Intersect([ResourceQuotaSchema, t.Unknown()])),
  },
  {
    description:
      'A set of per-resource AWS Elastic Beanstalk quotas associated with an AWS account. They reflect Elastic Beanstalk resource limits for this account.',
  },
)

export const DescribeAccountAttributesResultSchema = t.Object({
  ResourceQuotas: t.Optional(t.Intersect([ResourceQuotasSchema, t.Unknown()])),
})

export const ApplicationVersionDescriptionListSchema = t.Array(ApplicationVersionDescriptionSchema)

export const ApplicationVersionDescriptionsMessageSchema = t.Object(
  {
    ApplicationVersions: t.Optional(
      t.Intersect([ApplicationVersionDescriptionListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  {
    example: {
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
    description: 'Result message wrapping a list of application version descriptions.',
  },
)

export const ApplicationDescriptionListSchema = t.Array(ApplicationDescriptionSchema)

export const ApplicationDescriptionsMessageSchema = t.Object(
  { Applications: t.Optional(t.Intersect([ApplicationDescriptionListSchema, t.Unknown()])) },
  {
    example: {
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
    description: 'Result message containing a list of application descriptions.',
  },
)

export const ConfigurationOptionDefaultValueSchema = t.String()

export const ConfigurationOptionSeveritySchema = t.String()

export const UserDefinedOptionSchema = t.Boolean()

export const ConfigurationOptionValueTypeSchema = t.UnionEnum(['Scalar', 'List'], {
  default: undefined,
})

export const ConfigurationOptionPossibleValueSchema = t.String()

export const ConfigurationOptionPossibleValuesSchema = t.Array(
  ConfigurationOptionPossibleValueSchema,
)

export const OptionRestrictionMinValueSchema = t.Integer({ maximum: 9007199254740991 })

export const OptionRestrictionMaxValueSchema = t.Integer({ maximum: 9007199254740991 })

export const OptionRestrictionMaxLengthSchema = t.Integer({ maximum: 9007199254740991 })

export const RegexPatternSchema = t.String()

export const RegexLabelSchema = t.String()

export const OptionRestrictionRegexSchema = t.Object(
  {
    Pattern: t.Optional(t.Intersect([RegexPatternSchema, t.Unknown()])),
    Label: t.Optional(t.Intersect([RegexLabelSchema, t.Unknown()])),
  },
  {
    description:
      'A regular expression representing a restriction on a string configuration option value.',
  },
)

export const ConfigurationOptionDescriptionSchema = t.Object(
  {
    Namespace: t.Optional(t.Intersect([OptionNamespaceSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ConfigurationOptionNameSchema, t.Unknown()])),
    DefaultValue: t.Optional(t.Intersect([ConfigurationOptionDefaultValueSchema, t.Unknown()])),
    ChangeSeverity: t.Optional(t.Intersect([ConfigurationOptionSeveritySchema, t.Unknown()])),
    UserDefined: t.Optional(t.Intersect([UserDefinedOptionSchema, t.Unknown()])),
    ValueType: t.Optional(t.Intersect([ConfigurationOptionValueTypeSchema, t.Unknown()])),
    ValueOptions: t.Optional(t.Intersect([ConfigurationOptionPossibleValuesSchema, t.Unknown()])),
    MinValue: t.Optional(t.Intersect([OptionRestrictionMinValueSchema, t.Unknown()])),
    MaxValue: t.Optional(t.Intersect([OptionRestrictionMaxValueSchema, t.Unknown()])),
    MaxLength: t.Optional(t.Intersect([OptionRestrictionMaxLengthSchema, t.Unknown()])),
    Regex: t.Optional(t.Intersect([OptionRestrictionRegexSchema, t.Unknown()])),
  },
  { description: 'Describes the possible values for a configuration option.' },
)

export const ConfigurationOptionDescriptionsListSchema = t.Array(
  ConfigurationOptionDescriptionSchema,
)

export const ConfigurationOptionsDescriptionSchema = t.Object(
  {
    SolutionStackName: t.Optional(t.Intersect([SolutionStackNameSchema, t.Unknown()])),
    PlatformArn: t.Optional(t.Intersect([PlatformArnSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([ConfigurationOptionDescriptionsListSchema, t.Unknown()])),
  },
  {
    example: {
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
    description: 'Describes the settings for a specified configuration set.',
  },
)

export const ConfigurationSettingsDescriptionListSchema = t.Array(
  ConfigurationSettingsDescriptionSchema,
)

export const ConfigurationSettingsDescriptionsSchema = t.Object(
  {
    ConfigurationSettings: t.Optional(
      t.Intersect([ConfigurationSettingsDescriptionListSchema, t.Unknown()]),
    ),
  },
  {
    example: {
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
    description:
      'The results from a request to change the configuration settings of an environment.',
  },
)

export const CauseSchema = t.String({ minLength: 1, maxLength: 255 })

export const CausesSchema = t.Array(CauseSchema)

export const NullableIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const RequestCountSchema = t.Integer({ maximum: 9007199254740991 })

export const StatusCodesSchema = t.Object(
  {
    Status2xx: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Status3xx: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Status4xx: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Status5xx: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the percentage of requests over the last 10 seconds that resulted in each type of status code response. For more information, see <a href="http://www.w3.org/Protocols/rfc2616/rfc2616-sec10.html">Status Code Definitions</a>.',
  },
)

export const NullableDoubleSchema = t.Number({ format: 'double' })

export const LatencySchema = t.Object(
  {
    P999: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    P99: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    P95: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    P90: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    P85: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    P75: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    P50: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    P10: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the average latency for the slowest X percent of requests over the last 10 seconds.',
  },
)

export const ApplicationMetricsSchema = t.Object(
  {
    Duration: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    RequestCount: t.Optional(t.Intersect([RequestCountSchema, t.Unknown()])),
    StatusCodes: t.Optional(t.Intersect([StatusCodesSchema, t.Unknown()])),
    Latency: t.Optional(t.Intersect([LatencySchema, t.Unknown()])),
  },
  { description: 'Application request metrics for an AWS Elastic Beanstalk environment.' },
)

export const InstanceHealthSummarySchema = t.Object(
  {
    NoData: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Unknown: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Pending: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Ok: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Info: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Warning: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Degraded: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Severe: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Represents summary information about the health of an instance. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html">Health Colors and Statuses</a>.',
  },
)

export const RefreshedAtSchema = t.Date()

export const DescribeEnvironmentHealthResultSchema = t.Object(
  {
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    HealthStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([EnvironmentHealthSchema, t.Unknown()])),
    Color: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Causes: t.Optional(t.Intersect([CausesSchema, t.Unknown()])),
    ApplicationMetrics: t.Optional(t.Intersect([ApplicationMetricsSchema, t.Unknown()])),
    InstancesHealth: t.Optional(t.Intersect([InstanceHealthSummarySchema, t.Unknown()])),
    RefreshedAt: t.Optional(t.Intersect([RefreshedAtSchema, t.Unknown()])),
  },
  {
    example: {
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
    description: 'Health details for an AWS Elastic Beanstalk environment.',
  },
)

export const EnvironmentHealthAttributeSchema = t.UnionEnum(
  [
    'Status',
    'Color',
    'Causes',
    'ApplicationMetrics',
    'InstancesHealth',
    'All',
    'HealthStatus',
    'RefreshedAt',
  ],
  { default: undefined },
)

export const InvalidRequestExceptionSchema = t.Unknown()

export const FailureTypeSchema = t.UnionEnum(
  [
    'UpdateCancelled',
    'CancellationFailed',
    'RollbackFailed',
    'RollbackSuccessful',
    'InternalFailure',
    'InvalidEnvironmentState',
    'PermissionsError',
  ],
  { default: undefined },
)

export const ActionHistoryStatusSchema = t.UnionEnum(['Completed', 'Failed', 'Unknown'], {
  default: undefined,
})

export const TimestampSchema = t.Date()

export const ManagedActionHistoryItemSchema = t.Object(
  {
    ActionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActionType: t.Optional(t.Intersect([ActionTypeSchema, t.Unknown()])),
    ActionDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FailureType: t.Optional(t.Intersect([FailureTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ActionHistoryStatusSchema, t.Unknown()])),
    FailureDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExecutedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    FinishedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The record of a completed or failed managed action.' },
)

export const ManagedActionHistoryItemsSchema = t.Array(ManagedActionHistoryItemSchema, {
  minItems: 1,
  maxItems: 100,
})

export const DescribeEnvironmentManagedActionHistoryResultSchema = t.Object(
  {
    ManagedActionHistoryItems: t.Optional(
      t.Intersect([ManagedActionHistoryItemsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A result message containing a list of completed and failed managed actions.' },
)

export const ActionStatusSchema = t.UnionEnum(['Scheduled', 'Pending', 'Running', 'Unknown'], {
  default: undefined,
})

export const ManagedActionSchema = t.Object(
  {
    ActionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActionDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActionType: t.Optional(t.Intersect([ActionTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ActionStatusSchema, t.Unknown()])),
    WindowStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The record of an upcoming or in-progress managed action.' },
)

export const ManagedActionsSchema = t.Array(ManagedActionSchema, { minItems: 1, maxItems: 100 })

export const DescribeEnvironmentManagedActionsResultSchema = t.Object(
  { ManagedActions: t.Optional(t.Intersect([ManagedActionsSchema, t.Unknown()])) },
  { description: 'The result message containing a list of managed actions.' },
)

export const ResourceIdSchema = t.String()

export const AutoScalingGroupSchema = t.Object(
  { Name: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])) },
  { description: 'Describes an Auto Scaling launch configuration.' },
)

export const AutoScalingGroupListSchema = t.Array(AutoScalingGroupSchema)

export const InstanceSchema = t.Object(
  { Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])) },
  { description: 'The description of an Amazon EC2 instance.' },
)

export const InstanceListSchema = t.Array(InstanceSchema)

export const LaunchConfigurationSchema = t.Object(
  { Name: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])) },
  { description: 'Describes an Auto Scaling launch configuration.' },
)

export const LaunchConfigurationListSchema = t.Array(LaunchConfigurationSchema)

export const LaunchTemplateSchema = t.Object(
  { Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])) },
  { description: 'Describes an Amazon EC2 launch template.' },
)

export const LaunchTemplateListSchema = t.Array(LaunchTemplateSchema)

export const LoadBalancerSchema = t.Object(
  { Name: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])) },
  { description: 'Describes a LoadBalancer.' },
)

export const LoadBalancerListSchema = t.Array(LoadBalancerSchema)

export const TriggerSchema = t.Object(
  { Name: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])) },
  { description: 'Describes a trigger.' },
)

export const TriggerListSchema = t.Array(TriggerSchema)

export const QueueSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    URL: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a queue.' },
)

export const QueueListSchema = t.Array(QueueSchema)

export const EnvironmentResourceDescriptionSchema = t.Object(
  {
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    AutoScalingGroups: t.Optional(t.Intersect([AutoScalingGroupListSchema, t.Unknown()])),
    Instances: t.Optional(t.Intersect([InstanceListSchema, t.Unknown()])),
    LaunchConfigurations: t.Optional(t.Intersect([LaunchConfigurationListSchema, t.Unknown()])),
    LaunchTemplates: t.Optional(t.Intersect([LaunchTemplateListSchema, t.Unknown()])),
    LoadBalancers: t.Optional(t.Intersect([LoadBalancerListSchema, t.Unknown()])),
    Triggers: t.Optional(t.Intersect([TriggerListSchema, t.Unknown()])),
    Queues: t.Optional(t.Intersect([QueueListSchema, t.Unknown()])),
  },
  { description: 'Describes the AWS resources in use by this environment. This data is live.' },
)

export const EnvironmentResourceDescriptionsMessageSchema = t.Object(
  {
    EnvironmentResources: t.Optional(
      t.Intersect([EnvironmentResourceDescriptionSchema, t.Unknown()]),
    ),
  },
  {
    example: {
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
    description: 'Result message containing a list of environment resource descriptions.',
  },
)

export const EventDateSchema = t.Date()

export const EventMessageSchema = t.String()

export const RequestIdSchema = t.String()

export const EventSeveritySchema = t.UnionEnum(
  ['TRACE', 'DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL'],
  { default: undefined },
)

export const EventDescriptionSchema = t.Object(
  {
    EventDate: t.Optional(t.Intersect([EventDateSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([EventMessageSchema, t.Unknown()])),
    ApplicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    VersionLabel: t.Optional(t.Intersect([VersionLabelSchema, t.Unknown()])),
    TemplateName: t.Optional(t.Intersect([ConfigurationTemplateNameSchema, t.Unknown()])),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    PlatformArn: t.Optional(t.Intersect([PlatformArnSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([RequestIdSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([EventSeveritySchema, t.Unknown()])),
  },
  { description: 'Describes an event.' },
)

export const EventDescriptionListSchema = t.Array(EventDescriptionSchema)

export const EventDescriptionsMessageSchema = t.Object(
  {
    Events: t.Optional(t.Intersect([EventDescriptionListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  {
    example: {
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
    description: 'Result message wrapping a list of event descriptions.',
  },
)

export const InstanceIdSchema = t.String({ minLength: 1, maxLength: 255 })

export const LaunchedAtSchema = t.Date()

export const CPUUtilizationSchema = t.Object(
  {
    User: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    Nice: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    System: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    Idle: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    IOWait: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    IRQ: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    SoftIRQ: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    Privileged: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
  },
  { description: 'CPU utilization metrics for an instance.' },
)

export const LoadAverageValueSchema = t.Number({ format: 'double' })

export const LoadAverageSchema = t.Array(LoadAverageValueSchema)

export const SystemStatusSchema = t.Object(
  {
    CPUUtilization: t.Optional(t.Intersect([CPUUtilizationSchema, t.Unknown()])),
    LoadAverage: t.Optional(t.Intersect([LoadAverageSchema, t.Unknown()])),
  },
  { description: 'CPU utilization and load average metrics for an Amazon EC2 instance.' },
)

export const NullableLongSchema = t.Integer({ maximum: 9007199254740991 })

export const DeploymentTimestampSchema = t.Date()

export const DeploymentSchema = t.Object(
  {
    VersionLabel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeploymentId: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeploymentTime: t.Optional(t.Intersect([DeploymentTimestampSchema, t.Unknown()])),
  },
  { description: 'Information about an application version deployment.' },
)

export const SingleInstanceHealthSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    HealthStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Color: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Causes: t.Optional(t.Intersect([CausesSchema, t.Unknown()])),
    LaunchedAt: t.Optional(t.Intersect([LaunchedAtSchema, t.Unknown()])),
    ApplicationMetrics: t.Optional(t.Intersect([ApplicationMetricsSchema, t.Unknown()])),
    System: t.Optional(t.Intersect([SystemStatusSchema, t.Unknown()])),
    Deployment: t.Optional(t.Intersect([DeploymentSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Detailed health information about an Amazon EC2 instance in your Elastic Beanstalk environment.',
  },
)

export const InstanceHealthListSchema = t.Array(SingleInstanceHealthSchema)

export const NextTokenSchema = t.String({ minLength: 1, maxLength: 100 })

export const DescribeInstancesHealthResultSchema = t.Object(
  {
    InstanceHealthList: t.Optional(t.Intersect([InstanceHealthListSchema, t.Unknown()])),
    RefreshedAt: t.Optional(t.Intersect([RefreshedAtSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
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
    description:
      'Detailed health information about the Amazon EC2 instances in an AWS Elastic Beanstalk environment.',
  },
)

export const InstancesHealthAttributeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const PlatformNameSchema = t.String()

export const MaintainerSchema = t.String()

export const PlatformProgrammingLanguageSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A programming language supported by the platform.' },
)

export const PlatformProgrammingLanguagesSchema = t.Array(PlatformProgrammingLanguageSchema)

export const PlatformFrameworkSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A framework supported by the platform.' },
)

export const PlatformFrameworksSchema = t.Array(PlatformFrameworkSchema)

export const VirtualizationTypeSchema = t.String()

export const ImageIdSchema = t.String()

export const CustomAmiSchema = t.Object(
  {
    VirtualizationType: t.Optional(t.Intersect([VirtualizationTypeSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([ImageIdSchema, t.Unknown()])),
  },
  { description: 'A custom AMI available to platforms.' },
)

export const CustomAmiListSchema = t.Array(CustomAmiSchema)

export const PlatformDescriptionSchema = t.Object(
  {
    PlatformArn: t.Optional(t.Intersect([PlatformArnSchema, t.Unknown()])),
    PlatformOwner: t.Optional(t.Intersect([PlatformOwnerSchema, t.Unknown()])),
    PlatformName: t.Optional(t.Intersect([PlatformNameSchema, t.Unknown()])),
    PlatformVersion: t.Optional(t.Intersect([PlatformVersionSchema, t.Unknown()])),
    SolutionStackName: t.Optional(t.Intersect([SolutionStackNameSchema, t.Unknown()])),
    PlatformStatus: t.Optional(t.Intersect([PlatformStatusSchema, t.Unknown()])),
    DateCreated: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
    DateUpdated: t.Optional(t.Intersect([UpdateDateSchema, t.Unknown()])),
    PlatformCategory: t.Optional(t.Intersect([PlatformCategorySchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Maintainer: t.Optional(t.Intersect([MaintainerSchema, t.Unknown()])),
    OperatingSystemName: t.Optional(t.Intersect([OperatingSystemNameSchema, t.Unknown()])),
    OperatingSystemVersion: t.Optional(t.Intersect([OperatingSystemVersionSchema, t.Unknown()])),
    ProgrammingLanguages: t.Optional(
      t.Intersect([PlatformProgrammingLanguagesSchema, t.Unknown()]),
    ),
    Frameworks: t.Optional(t.Intersect([PlatformFrameworksSchema, t.Unknown()])),
    CustomAmiList: t.Optional(t.Intersect([CustomAmiListSchema, t.Unknown()])),
    SupportedTierList: t.Optional(t.Intersect([SupportedTierListSchema, t.Unknown()])),
    SupportedAddonList: t.Optional(t.Intersect([SupportedAddonListSchema, t.Unknown()])),
    PlatformLifecycleState: t.Optional(t.Intersect([PlatformLifecycleStateSchema, t.Unknown()])),
    PlatformBranchName: t.Optional(t.Intersect([BranchNameSchema, t.Unknown()])),
    PlatformBranchLifecycleState: t.Optional(
      t.Intersect([PlatformBranchLifecycleStateSchema, t.Unknown()]),
    ),
  },
  { description: 'Detailed information about a platform version.' },
)

export const DescribePlatformVersionResultSchema = t.Object({
  PlatformDescription: t.Optional(t.Intersect([PlatformDescriptionSchema, t.Unknown()])),
})

export const AvailableSolutionStackNamesListSchema = t.Array(SolutionStackNameSchema)

export const FileTypeExtensionSchema = t.String({ minLength: 1, maxLength: 100 })

export const SolutionStackFileTypeListSchema = t.Array(FileTypeExtensionSchema)

export const SolutionStackDescriptionSchema = t.Object(
  {
    SolutionStackName: t.Optional(t.Intersect([SolutionStackNameSchema, t.Unknown()])),
    PermittedFileTypes: t.Optional(t.Intersect([SolutionStackFileTypeListSchema, t.Unknown()])),
  },
  { description: 'Describes the solution stack.' },
)

export const AvailableSolutionStackDetailsListSchema = t.Array(SolutionStackDescriptionSchema)

export const ListAvailableSolutionStacksResultMessageSchema = t.Object(
  {
    SolutionStacks: t.Optional(t.Intersect([AvailableSolutionStackNamesListSchema, t.Unknown()])),
    SolutionStackDetails: t.Optional(
      t.Intersect([AvailableSolutionStackDetailsListSchema, t.Unknown()]),
    ),
  },
  {
    example: {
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
    description: 'A list of available AWS Elastic Beanstalk solution stacks.',
  },
)

export const BranchOrderSchema = t.Integer({ maximum: 9007199254740991 })

export const PlatformBranchSummarySchema = t.Object(
  {
    PlatformName: t.Optional(t.Intersect([PlatformNameSchema, t.Unknown()])),
    BranchName: t.Optional(t.Intersect([BranchNameSchema, t.Unknown()])),
    LifecycleState: t.Optional(t.Intersect([PlatformBranchLifecycleStateSchema, t.Unknown()])),
    BranchOrder: t.Optional(t.Intersect([BranchOrderSchema, t.Unknown()])),
    SupportedTierList: t.Optional(t.Intersect([SupportedTierListSchema, t.Unknown()])),
  },
  { description: 'Summary information about a platform branch.' },
)

export const PlatformBranchSummaryListSchema = t.Array(PlatformBranchSummarySchema)

export const ListPlatformBranchesResultSchema = t.Object({
  PlatformBranchSummaryList: t.Optional(
    t.Intersect([PlatformBranchSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const SearchFilterAttributeSchema = t.String()

export const SearchFilterOperatorSchema = t.String()

export const SearchFilterValueSchema = t.String()

export const SearchFilterValuesSchema = t.Array(SearchFilterValueSchema)

export const SearchFilterSchema = t.Object(
  {
    Attribute: t.Optional(t.Intersect([SearchFilterAttributeSchema, t.Unknown()])),
    Operator: t.Optional(t.Intersect([SearchFilterOperatorSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([SearchFilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Describes criteria to restrict a list of results.</p> <p>For operators that apply a single value to the attribute, the filter is evaluated as follows: <code>Attribute Operator Values[1]</code> </p> <p>Some operators, e.g. <code>in</code>, can apply multiple values. In this case, the filter is evaluated as a logical union (OR) of applications of the operator to the attribute with each one of the values: <code>(Attribute Operator Values[1]) OR (Attribute Operator Values[2]) OR ...</code> </p> <p>The valid values for attributes of <code>SearchFilter</code> depend on the API action. For valid values, see the reference page for the API action you're calling that takes a <code>SearchFilter</code> parameter.</p>",
  },
)

export const PlatformSummaryListSchema = t.Array(PlatformSummarySchema)

export const ListPlatformVersionsResultSchema = t.Object({
  PlatformSummaryList: t.Optional(t.Intersect([PlatformSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const PlatformFilterTypeSchema = t.String()

export const PlatformFilterOperatorSchema = t.String()

export const PlatformFilterValueSchema = t.String()

export const PlatformFilterValueListSchema = t.Array(PlatformFilterValueSchema)

export const PlatformFilterSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([PlatformFilterTypeSchema, t.Unknown()])),
    Operator: t.Optional(t.Intersect([PlatformFilterOperatorSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([PlatformFilterValueListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes criteria to restrict the results when listing platform versions.</p> <p>The filter is evaluated as follows: <code>Type Operator Values[1]</code> </p>',
  },
)

export const ResourceArnSchema = t.String()

export const TagListSchema = t.Array(TagSchema)

export const ResourceTagsDescriptionMessageSchema = t.Object({
  ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  ResourceTags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourceTypeNotSupportedExceptionSchema = t.Unknown()

export const EnvironmentInfoTypeSchema = t.UnionEnum(['tail', 'bundle'], { default: undefined })

export const Ec2InstanceIdSchema = t.String()

export const SampleTimestampSchema = t.Date()

export const MessageSchema = t.String()

export const EnvironmentInfoDescriptionSchema = t.Object(
  {
    InfoType: t.Optional(t.Intersect([EnvironmentInfoTypeSchema, t.Unknown()])),
    Ec2InstanceId: t.Optional(t.Intersect([Ec2InstanceIdSchema, t.Unknown()])),
    SampleTimestamp: t.Optional(t.Intersect([SampleTimestampSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  },
  { description: 'The information retrieved from the Amazon EC2 instances.' },
)

export const EnvironmentInfoDescriptionListSchema = t.Array(EnvironmentInfoDescriptionSchema)

export const RetrieveEnvironmentInfoResultMessageSchema = t.Object(
  { EnvironmentInfo: t.Optional(t.Intersect([EnvironmentInfoDescriptionListSchema, t.Unknown()])) },
  {
    example: {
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
    description: 'Result message containing a description of the requested environment info.',
  },
)

export const ApplicationResourceLifecycleDescriptionMessageSchema = t.Object({
  ApplicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
  ResourceLifecycleConfig: t.Optional(
    t.Intersect([ApplicationResourceLifecycleConfigSchema, t.Unknown()]),
  ),
})

export const TooManyTagsExceptionSchema = t.Unknown()

export const ValidationMessageStringSchema = t.String()

export const ValidationSeveritySchema = t.UnionEnum(['error', 'warning'], { default: undefined })

export const ValidationMessageSchema = t.Object(
  {
    Message: t.Optional(t.Intersect([ValidationMessageStringSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([ValidationSeveritySchema, t.Unknown()])),
    Namespace: t.Optional(t.Intersect([OptionNamespaceSchema, t.Unknown()])),
    OptionName: t.Optional(t.Intersect([ConfigurationOptionNameSchema, t.Unknown()])),
  },
  { description: 'An error or warning for a desired configuration option value.' },
)

export const ValidationMessagesListSchema = t.Array(ValidationMessageSchema)

export const ConfigurationSettingsValidationMessagesSchema = t.Object(
  { Messages: t.Optional(t.Intersect([ValidationMessagesListSchema, t.Unknown()])) },
  { example: { Messages: [] }, description: 'Provides a list of validation messages.' },
)

export const AbortEnvironmentUpdateMessageSchema = t.Object(
  {
    EnvironmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
  },
  { title: 'AbortEnvironmentUpdateMessage', description: '<p/>' },
)

export const ApplicationNamesListSchema = t.Array(ApplicationNameSchema)

export const ApplicationVersionProccessSchema = t.Boolean()

export const ApplyEnvironmentManagedActionRequestSchema = t.Object(
  {
    EnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnvironmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActionId: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'ApplyEnvironmentManagedActionRequest',
    description: 'Request to execute a scheduled managed action immediately.',
  },
)

export const AssociateEnvironmentOperationsRoleMessageSchema = t.Object(
  {
    EnvironmentName: t.Intersect([EnvironmentNameSchema, t.Unknown()]),
    OperationsRole: t.Intersect([OperationsRoleSchema, t.Unknown()]),
  },
  {
    title: 'AssociateEnvironmentOperationsRoleMessage',
    description: 'Request to add or change the operations role used by an environment.',
  },
)

export const AutoCreateApplicationSchema = t.Boolean()

export const BuildConfigurationSchema = t.Object(
  {
    ArtifactName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CodeBuildServiceRole: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ComputeType: t.Optional(t.Intersect([ComputeTypeSchema, t.Unknown()])),
    Image: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    TimeoutInMinutes: t.Optional(t.Intersect([BoxedIntSchema, t.Unknown()])),
  },
  { description: 'Settings for an AWS CodeBuild build.' },
)

export const DNSCnamePrefixSchema = t.String({ minLength: 4, maxLength: 63 })

export const CheckDNSAvailabilityMessageSchema = t.Object(
  { CNAMEPrefix: t.Intersect([DNSCnamePrefixSchema, t.Unknown()]) },
  {
    title: 'CheckDNSAvailabilityMessage',
    description: 'Results message indicating whether a CNAME is available.',
  },
)

export const GroupNameSchema = t.String({ minLength: 1, maxLength: 19 })

export const VersionLabelsSchema = t.Array(VersionLabelSchema)

export const ComposeEnvironmentsMessageSchema = t.Object(
  {
    ApplicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    VersionLabels: t.Optional(t.Intersect([VersionLabelsSchema, t.Unknown()])),
  },
  {
    title: 'ComposeEnvironmentsMessage',
    description: 'Request to create or update a group of environments.',
  },
)

export const TagsSchema = t.Array(TagSchema)

export const CreateApplicationMessageSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ResourceLifecycleConfig: t.Optional(
      t.Intersect([ApplicationResourceLifecycleConfigSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateApplicationMessage', description: 'Request to create an application.' },
)

export const CreateApplicationVersionMessageSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    VersionLabel: t.Intersect([VersionLabelSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    SourceBuildInformation: t.Optional(t.Intersect([SourceBuildInformationSchema, t.Unknown()])),
    SourceBundle: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
    BuildConfiguration: t.Optional(t.Intersect([BuildConfigurationSchema, t.Unknown()])),
    AutoCreateApplication: t.Optional(t.Intersect([AutoCreateApplicationSchema, t.Unknown()])),
    Process: t.Optional(t.Intersect([ApplicationVersionProccessSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateApplicationVersionMessage', description: '<p/>' },
)

export const SourceConfigurationSchema = t.Object(
  {
    ApplicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    TemplateName: t.Optional(t.Intersect([ConfigurationTemplateNameSchema, t.Unknown()])),
  },
  { description: 'A specification for an environment configuration.' },
)

export const CreateConfigurationTemplateMessageSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    TemplateName: t.Intersect([ConfigurationTemplateNameSchema, t.Unknown()]),
    SolutionStackName: t.Optional(t.Intersect([SolutionStackNameSchema, t.Unknown()])),
    PlatformArn: t.Optional(t.Intersect([PlatformArnSchema, t.Unknown()])),
    SourceConfiguration: t.Optional(t.Intersect([SourceConfigurationSchema, t.Unknown()])),
    EnvironmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    OptionSettings: t.Optional(t.Intersect([ConfigurationOptionSettingsListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    title: 'CreateConfigurationTemplateMessage',
    description: 'Request to create a configuration template.',
  },
)

export const OptionsSpecifierListSchema = t.Array(OptionSpecificationSchema)

export const CreateEnvironmentMessageSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    CNAMEPrefix: t.Optional(t.Intersect([DNSCnamePrefixSchema, t.Unknown()])),
    Tier: t.Optional(t.Intersect([EnvironmentTierSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    VersionLabel: t.Optional(t.Intersect([VersionLabelSchema, t.Unknown()])),
    TemplateName: t.Optional(t.Intersect([ConfigurationTemplateNameSchema, t.Unknown()])),
    SolutionStackName: t.Optional(t.Intersect([SolutionStackNameSchema, t.Unknown()])),
    PlatformArn: t.Optional(t.Intersect([PlatformArnSchema, t.Unknown()])),
    OptionSettings: t.Optional(t.Intersect([ConfigurationOptionSettingsListSchema, t.Unknown()])),
    OptionsToRemove: t.Optional(t.Intersect([OptionsSpecifierListSchema, t.Unknown()])),
    OperationsRole: t.Optional(t.Intersect([OperationsRoleSchema, t.Unknown()])),
  },
  { title: 'CreateEnvironmentMessage', description: '<p/>' },
)

export const CreatePlatformVersionRequestSchema = t.Object(
  {
    PlatformName: t.Intersect([PlatformNameSchema, t.Unknown()]),
    PlatformVersion: t.Intersect([PlatformVersionSchema, t.Unknown()]),
    PlatformDefinitionBundle: t.Intersect([S3LocationSchema, t.Unknown()]),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    OptionSettings: t.Optional(t.Intersect([ConfigurationOptionSettingsListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    title: 'CreatePlatformVersionRequest',
    description: 'Request to create a new platform version.',
  },
)

export const TerminateEnvForceSchema = t.Boolean()

export const DeleteApplicationMessageSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    TerminateEnvByForce: t.Optional(t.Intersect([TerminateEnvForceSchema, t.Unknown()])),
  },
  { title: 'DeleteApplicationMessage', description: 'Request to delete an application.' },
)

export const DeleteSourceBundleSchema = t.Boolean()

export const DeleteApplicationVersionMessageSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    VersionLabel: t.Intersect([VersionLabelSchema, t.Unknown()]),
    DeleteSourceBundle: t.Optional(t.Intersect([DeleteSourceBundleSchema, t.Unknown()])),
  },
  {
    title: 'DeleteApplicationVersionMessage',
    description: 'Request to delete an application version.',
  },
)

export const DeleteConfigurationTemplateMessageSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    TemplateName: t.Intersect([ConfigurationTemplateNameSchema, t.Unknown()]),
  },
  {
    title: 'DeleteConfigurationTemplateMessage',
    description: 'Request to delete a configuration template.',
  },
)

export const DeleteEnvironmentConfigurationMessageSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    EnvironmentName: t.Intersect([EnvironmentNameSchema, t.Unknown()]),
  },
  {
    title: 'DeleteEnvironmentConfigurationMessage',
    description: 'Request to delete a draft environment configuration.',
  },
)

export const DeletePlatformVersionRequestSchema = t.Object(
  { PlatformArn: t.Optional(t.Intersect([PlatformArnSchema, t.Unknown()])) },
  { title: 'DeletePlatformVersionRequest' },
)

export const MaxRecordsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const DescribeApplicationVersionsMessageSchema = t.Object(
  {
    ApplicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    VersionLabels: t.Optional(t.Intersect([VersionLabelsListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  {
    title: 'DescribeApplicationVersionsMessage',
    description: 'Request to describe application versions.',
  },
)

export const DescribeApplicationsMessageSchema = t.Object(
  { ApplicationNames: t.Optional(t.Intersect([ApplicationNamesListSchema, t.Unknown()])) },
  {
    title: 'DescribeApplicationsMessage',
    description: 'Request to describe one or more applications.',
  },
)

export const DescribeConfigurationOptionsMessageSchema = t.Object(
  {
    ApplicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    TemplateName: t.Optional(t.Intersect([ConfigurationTemplateNameSchema, t.Unknown()])),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    SolutionStackName: t.Optional(t.Intersect([SolutionStackNameSchema, t.Unknown()])),
    PlatformArn: t.Optional(t.Intersect([PlatformArnSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([OptionsSpecifierListSchema, t.Unknown()])),
  },
  {
    title: 'DescribeConfigurationOptionsMessage',
    description: 'Result message containing a list of application version descriptions.',
  },
)

export const DescribeConfigurationSettingsMessageSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    TemplateName: t.Optional(t.Intersect([ConfigurationTemplateNameSchema, t.Unknown()])),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
  },
  {
    title: 'DescribeConfigurationSettingsMessage',
    description:
      'Result message containing all of the configuration settings for a specified solution stack or configuration template.',
  },
)

export const EnvironmentHealthAttributesSchema = t.Array(EnvironmentHealthAttributeSchema)

export const DescribeEnvironmentHealthRequestSchema = t.Object(
  {
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    EnvironmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    AttributeNames: t.Optional(t.Intersect([EnvironmentHealthAttributesSchema, t.Unknown()])),
  },
  {
    title: 'DescribeEnvironmentHealthRequest',
    description: 'See the example below to learn how to create a request body.',
  },
)

export const ManagedActionHistoryMaxItemsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeEnvironmentManagedActionHistoryRequestSchema = t.Object(
  {
    EnvironmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([ManagedActionHistoryMaxItemsSchema, t.Unknown()])),
  },
  {
    title: 'DescribeEnvironmentManagedActionHistoryRequest',
    description: 'Request to list completed and failed managed actions.',
  },
)

export const DescribeEnvironmentManagedActionsRequestSchema = t.Object(
  {
    EnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EnvironmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ActionStatusSchema, t.Unknown()])),
  },
  {
    title: 'DescribeEnvironmentManagedActionsRequest',
    description: "Request to list an environment's upcoming and in-progress managed actions.",
  },
)

export const DescribeEnvironmentResourcesMessageSchema = t.Object(
  {
    EnvironmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
  },
  {
    title: 'DescribeEnvironmentResourcesMessage',
    description: 'Request to describe the resources in an environment.',
  },
)

export const EnvironmentIdListSchema = t.Array(EnvironmentIdSchema)

export const EnvironmentNamesListSchema = t.Array(EnvironmentNameSchema)

export const IncludeDeletedSchema = t.Boolean()

export const IncludeDeletedBackToSchema = t.Date()

export const DescribeEnvironmentsMessageSchema = t.Object(
  {
    ApplicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    VersionLabel: t.Optional(t.Intersect([VersionLabelSchema, t.Unknown()])),
    EnvironmentIds: t.Optional(t.Intersect([EnvironmentIdListSchema, t.Unknown()])),
    EnvironmentNames: t.Optional(t.Intersect([EnvironmentNamesListSchema, t.Unknown()])),
    IncludeDeleted: t.Optional(t.Intersect([IncludeDeletedSchema, t.Unknown()])),
    IncludedDeletedBackTo: t.Optional(t.Intersect([IncludeDeletedBackToSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  {
    title: 'DescribeEnvironmentsMessage',
    description: 'Request to describe one or more environments.',
  },
)

export const TimeFilterStartSchema = t.Date()

export const TimeFilterEndSchema = t.Date()

export const DescribeEventsMessageSchema = t.Object(
  {
    ApplicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    VersionLabel: t.Optional(t.Intersect([VersionLabelSchema, t.Unknown()])),
    TemplateName: t.Optional(t.Intersect([ConfigurationTemplateNameSchema, t.Unknown()])),
    EnvironmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    PlatformArn: t.Optional(t.Intersect([PlatformArnSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([RequestIdSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([EventSeveritySchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimeFilterStartSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimeFilterEndSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([MaxRecordsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  {
    title: 'DescribeEventsMessage',
    description: 'Request to retrieve a list of events for an environment.',
  },
)

export const InstancesHealthAttributesSchema = t.Array(InstancesHealthAttributeSchema)

export const DescribeInstancesHealthRequestSchema = t.Object(
  {
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    EnvironmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    AttributeNames: t.Optional(t.Intersect([InstancesHealthAttributesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'DescribeInstancesHealthRequest',
    description: 'Parameters for a call to <code>DescribeInstancesHealth</code>.',
  },
)

export const DescribePlatformVersionRequestSchema = t.Object(
  { PlatformArn: t.Optional(t.Intersect([PlatformArnSchema, t.Unknown()])) },
  { title: 'DescribePlatformVersionRequest' },
)

export const DisassociateEnvironmentOperationsRoleMessageSchema = t.Object(
  { EnvironmentName: t.Intersect([EnvironmentNameSchema, t.Unknown()]) },
  {
    title: 'DisassociateEnvironmentOperationsRoleMessage',
    description: 'Request to disassociate the operations role from an environment.',
  },
)

export const ForceTerminateSchema = t.Boolean()

export const SearchFiltersSchema = t.Array(SearchFilterSchema)

export const PlatformBranchMaxRecordsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ListPlatformBranchesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([SearchFiltersSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([PlatformBranchMaxRecordsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListPlatformBranchesRequest' },
)

export const PlatformFiltersSchema = t.Array(PlatformFilterSchema)

export const PlatformMaxRecordsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ListPlatformVersionsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([PlatformFiltersSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([PlatformMaxRecordsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListPlatformVersionsRequest' },
)

export const ListTagsForResourceMessageSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceMessage' },
)

export const RebuildEnvironmentMessageSchema = t.Object(
  {
    EnvironmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
  },
  { title: 'RebuildEnvironmentMessage', description: '<p/>' },
)

export const RequestEnvironmentInfoMessageSchema = t.Object(
  {
    EnvironmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    InfoType: t.Intersect([EnvironmentInfoTypeSchema, t.Unknown()]),
  },
  {
    title: 'RequestEnvironmentInfoMessage',
    description:
      'Request to retrieve logs from an environment and store them in your Elastic Beanstalk storage bucket.',
  },
)

export const RestartAppServerMessageSchema = t.Object(
  {
    EnvironmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
  },
  { title: 'RestartAppServerMessage', description: '<p/>' },
)

export const RetrieveEnvironmentInfoMessageSchema = t.Object(
  {
    EnvironmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    InfoType: t.Intersect([EnvironmentInfoTypeSchema, t.Unknown()]),
  },
  {
    title: 'RetrieveEnvironmentInfoMessage',
    description: 'Request to download logs retrieved with <a>RequestEnvironmentInfo</a>.',
  },
)

export const SwapEnvironmentCNAMEsMessageSchema = t.Object(
  {
    SourceEnvironmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    SourceEnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    DestinationEnvironmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    DestinationEnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
  },
  { title: 'SwapEnvironmentCNAMEsMessage', description: 'Swaps the CNAMEs of two environments.' },
)

export const TagKeyListSchema = t.Array(TagKeySchema)

export const TerminateEnvironmentResourcesSchema = t.Boolean()

export const TerminateEnvironmentMessageSchema = t.Object(
  {
    EnvironmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    TerminateResources: t.Optional(t.Intersect([TerminateEnvironmentResourcesSchema, t.Unknown()])),
    ForceTerminate: t.Optional(t.Intersect([ForceTerminateSchema, t.Unknown()])),
  },
  { title: 'TerminateEnvironmentMessage', description: 'Request to terminate an environment.' },
)

export const UpdateApplicationMessageSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateApplicationMessage', description: 'Request to update an application.' },
)

export const UpdateApplicationResourceLifecycleMessageSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    ResourceLifecycleConfig: t.Intersect([ApplicationResourceLifecycleConfigSchema, t.Unknown()]),
  },
  { title: 'UpdateApplicationResourceLifecycleMessage' },
)

export const UpdateApplicationVersionMessageSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    VersionLabel: t.Intersect([VersionLabelSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateApplicationVersionMessage', description: '<p/>' },
)

export const UpdateConfigurationTemplateMessageSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    TemplateName: t.Intersect([ConfigurationTemplateNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    OptionSettings: t.Optional(t.Intersect([ConfigurationOptionSettingsListSchema, t.Unknown()])),
    OptionsToRemove: t.Optional(t.Intersect([OptionsSpecifierListSchema, t.Unknown()])),
  },
  {
    title: 'UpdateConfigurationTemplateMessage',
    description: 'The result message containing the options for the specified solution stack.',
  },
)

export const UpdateEnvironmentMessageSchema = t.Object(
  {
    ApplicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    EnvironmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Tier: t.Optional(t.Intersect([EnvironmentTierSchema, t.Unknown()])),
    VersionLabel: t.Optional(t.Intersect([VersionLabelSchema, t.Unknown()])),
    TemplateName: t.Optional(t.Intersect([ConfigurationTemplateNameSchema, t.Unknown()])),
    SolutionStackName: t.Optional(t.Intersect([SolutionStackNameSchema, t.Unknown()])),
    PlatformArn: t.Optional(t.Intersect([PlatformArnSchema, t.Unknown()])),
    OptionSettings: t.Optional(t.Intersect([ConfigurationOptionSettingsListSchema, t.Unknown()])),
    OptionsToRemove: t.Optional(t.Intersect([OptionsSpecifierListSchema, t.Unknown()])),
  },
  { title: 'UpdateEnvironmentMessage', description: 'Request to update an environment.' },
)

export const UpdateTagsForResourceMessageSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    TagsToAdd: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    TagsToRemove: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
  },
  { title: 'UpdateTagsForResourceMessage' },
)

export const ValidateConfigurationSettingsMessageSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    TemplateName: t.Optional(t.Intersect([ConfigurationTemplateNameSchema, t.Unknown()])),
    EnvironmentName: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    OptionSettings: t.Intersect([ConfigurationOptionSettingsListSchema, t.Unknown()]),
  },
  {
    title: 'ValidateConfigurationSettingsMessage',
    description: 'A list of validation messages for a specified configuration template.',
  },
)
