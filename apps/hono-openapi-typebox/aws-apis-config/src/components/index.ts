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

export const VersionSchema = Type.String({ ref: 'Version' })

export type Version = Static<typeof VersionSchema>

export const AccountIdSchema = Type.String({ ref: 'AccountId', pattern: '\\d{12}' })

export type AccountId = Static<typeof AccountIdSchema>

export const ConfigurationItemCaptureTimeSchema = Type.String({
  ref: 'ConfigurationItemCaptureTime',
  format: 'date-time',
})

export type ConfigurationItemCaptureTime = Static<typeof ConfigurationItemCaptureTimeSchema>

export const ConfigurationItemStatusSchema = Type.Union(
  [
    Type.Literal('OK'),
    Type.Literal('ResourceDiscovered'),
    Type.Literal('ResourceNotRecorded'),
    Type.Literal('ResourceDeleted'),
    Type.Literal('ResourceDeletedNotRecorded'),
  ],
  { ref: 'ConfigurationItemStatus' },
)

export type ConfigurationItemStatus = Static<typeof ConfigurationItemStatusSchema>

export const ConfigurationStateIdSchema = Type.String({ ref: 'ConfigurationStateId' })

export type ConfigurationStateId = Static<typeof ConfigurationStateIdSchema>

export const ARNSchema = Type.String({ ref: 'ARN' })

export type ARN = Static<typeof ARNSchema>

export const ResourceTypeSchema = Type.Union(
  [
    Type.Literal('AWS::EC2::CustomerGateway'),
    Type.Literal('AWS::EC2::EIP'),
    Type.Literal('AWS::EC2::Host'),
    Type.Literal('AWS::EC2::Instance'),
    Type.Literal('AWS::EC2::InternetGateway'),
    Type.Literal('AWS::EC2::NetworkAcl'),
    Type.Literal('AWS::EC2::NetworkInterface'),
    Type.Literal('AWS::EC2::RouteTable'),
    Type.Literal('AWS::EC2::SecurityGroup'),
    Type.Literal('AWS::EC2::Subnet'),
    Type.Literal('AWS::CloudTrail::Trail'),
    Type.Literal('AWS::EC2::Volume'),
    Type.Literal('AWS::EC2::VPC'),
    Type.Literal('AWS::EC2::VPNConnection'),
    Type.Literal('AWS::EC2::VPNGateway'),
    Type.Literal('AWS::EC2::RegisteredHAInstance'),
    Type.Literal('AWS::EC2::NatGateway'),
    Type.Literal('AWS::EC2::EgressOnlyInternetGateway'),
    Type.Literal('AWS::EC2::VPCEndpoint'),
    Type.Literal('AWS::EC2::VPCEndpointService'),
    Type.Literal('AWS::EC2::FlowLog'),
    Type.Literal('AWS::EC2::VPCPeeringConnection'),
    Type.Literal('AWS::Elasticsearch::Domain'),
    Type.Literal('AWS::IAM::Group'),
    Type.Literal('AWS::IAM::Policy'),
    Type.Literal('AWS::IAM::Role'),
    Type.Literal('AWS::IAM::User'),
    Type.Literal('AWS::ElasticLoadBalancingV2::LoadBalancer'),
    Type.Literal('AWS::ACM::Certificate'),
    Type.Literal('AWS::RDS::DBInstance'),
    Type.Literal('AWS::RDS::DBSubnetGroup'),
    Type.Literal('AWS::RDS::DBSecurityGroup'),
    Type.Literal('AWS::RDS::DBSnapshot'),
    Type.Literal('AWS::RDS::DBCluster'),
    Type.Literal('AWS::RDS::DBClusterSnapshot'),
    Type.Literal('AWS::RDS::EventSubscription'),
    Type.Literal('AWS::S3::Bucket'),
    Type.Literal('AWS::S3::AccountPublicAccessBlock'),
    Type.Literal('AWS::Redshift::Cluster'),
    Type.Literal('AWS::Redshift::ClusterSnapshot'),
    Type.Literal('AWS::Redshift::ClusterParameterGroup'),
    Type.Literal('AWS::Redshift::ClusterSecurityGroup'),
    Type.Literal('AWS::Redshift::ClusterSubnetGroup'),
    Type.Literal('AWS::Redshift::EventSubscription'),
    Type.Literal('AWS::SSM::ManagedInstanceInventory'),
    Type.Literal('AWS::CloudWatch::Alarm'),
    Type.Literal('AWS::CloudFormation::Stack'),
    Type.Literal('AWS::ElasticLoadBalancing::LoadBalancer'),
    Type.Literal('AWS::AutoScaling::AutoScalingGroup'),
    Type.Literal('AWS::AutoScaling::LaunchConfiguration'),
    Type.Literal('AWS::AutoScaling::ScalingPolicy'),
    Type.Literal('AWS::AutoScaling::ScheduledAction'),
    Type.Literal('AWS::DynamoDB::Table'),
    Type.Literal('AWS::CodeBuild::Project'),
    Type.Literal('AWS::WAF::RateBasedRule'),
    Type.Literal('AWS::WAF::Rule'),
    Type.Literal('AWS::WAF::RuleGroup'),
    Type.Literal('AWS::WAF::WebACL'),
    Type.Literal('AWS::WAFRegional::RateBasedRule'),
    Type.Literal('AWS::WAFRegional::Rule'),
    Type.Literal('AWS::WAFRegional::RuleGroup'),
    Type.Literal('AWS::WAFRegional::WebACL'),
    Type.Literal('AWS::CloudFront::Distribution'),
    Type.Literal('AWS::CloudFront::StreamingDistribution'),
    Type.Literal('AWS::Lambda::Function'),
    Type.Literal('AWS::NetworkFirewall::Firewall'),
    Type.Literal('AWS::NetworkFirewall::FirewallPolicy'),
    Type.Literal('AWS::NetworkFirewall::RuleGroup'),
    Type.Literal('AWS::ElasticBeanstalk::Application'),
    Type.Literal('AWS::ElasticBeanstalk::ApplicationVersion'),
    Type.Literal('AWS::ElasticBeanstalk::Environment'),
    Type.Literal('AWS::WAFv2::WebACL'),
    Type.Literal('AWS::WAFv2::RuleGroup'),
    Type.Literal('AWS::WAFv2::IPSet'),
    Type.Literal('AWS::WAFv2::RegexPatternSet'),
    Type.Literal('AWS::WAFv2::ManagedRuleSet'),
    Type.Literal('AWS::XRay::EncryptionConfig'),
    Type.Literal('AWS::SSM::AssociationCompliance'),
    Type.Literal('AWS::SSM::PatchCompliance'),
    Type.Literal('AWS::Shield::Protection'),
    Type.Literal('AWS::ShieldRegional::Protection'),
    Type.Literal('AWS::Config::ConformancePackCompliance'),
    Type.Literal('AWS::Config::ResourceCompliance'),
    Type.Literal('AWS::ApiGateway::Stage'),
    Type.Literal('AWS::ApiGateway::RestApi'),
    Type.Literal('AWS::ApiGatewayV2::Stage'),
    Type.Literal('AWS::ApiGatewayV2::Api'),
    Type.Literal('AWS::CodePipeline::Pipeline'),
    Type.Literal('AWS::ServiceCatalog::CloudFormationProvisionedProduct'),
    Type.Literal('AWS::ServiceCatalog::CloudFormationProduct'),
    Type.Literal('AWS::ServiceCatalog::Portfolio'),
    Type.Literal('AWS::SQS::Queue'),
    Type.Literal('AWS::KMS::Key'),
    Type.Literal('AWS::QLDB::Ledger'),
    Type.Literal('AWS::SecretsManager::Secret'),
    Type.Literal('AWS::SNS::Topic'),
    Type.Literal('AWS::SSM::FileData'),
    Type.Literal('AWS::Backup::BackupPlan'),
    Type.Literal('AWS::Backup::BackupSelection'),
    Type.Literal('AWS::Backup::BackupVault'),
    Type.Literal('AWS::Backup::RecoveryPoint'),
    Type.Literal('AWS::ECR::Repository'),
    Type.Literal('AWS::ECS::Cluster'),
    Type.Literal('AWS::ECS::Service'),
    Type.Literal('AWS::ECS::TaskDefinition'),
    Type.Literal('AWS::EFS::AccessPoint'),
    Type.Literal('AWS::EFS::FileSystem'),
    Type.Literal('AWS::EKS::Cluster'),
    Type.Literal('AWS::OpenSearch::Domain'),
    Type.Literal('AWS::EC2::TransitGateway'),
    Type.Literal('AWS::Kinesis::Stream'),
    Type.Literal('AWS::Kinesis::StreamConsumer'),
    Type.Literal('AWS::CodeDeploy::Application'),
    Type.Literal('AWS::CodeDeploy::DeploymentConfig'),
    Type.Literal('AWS::CodeDeploy::DeploymentGroup'),
    Type.Literal('AWS::EC2::LaunchTemplate'),
    Type.Literal('AWS::ECR::PublicRepository'),
    Type.Literal('AWS::GuardDuty::Detector'),
    Type.Literal('AWS::EMR::SecurityConfiguration'),
    Type.Literal('AWS::SageMaker::CodeRepository'),
    Type.Literal('AWS::Route53Resolver::ResolverEndpoint'),
    Type.Literal('AWS::Route53Resolver::ResolverRule'),
    Type.Literal('AWS::Route53Resolver::ResolverRuleAssociation'),
    Type.Literal('AWS::DMS::ReplicationSubnetGroup'),
    Type.Literal('AWS::DMS::EventSubscription'),
    Type.Literal('AWS::MSK::Cluster'),
    Type.Literal('AWS::StepFunctions::Activity'),
    Type.Literal('AWS::WorkSpaces::Workspace'),
    Type.Literal('AWS::WorkSpaces::ConnectionAlias'),
    Type.Literal('AWS::SageMaker::Model'),
    Type.Literal('AWS::ElasticLoadBalancingV2::Listener'),
    Type.Literal('AWS::StepFunctions::StateMachine'),
    Type.Literal('AWS::Batch::JobQueue'),
    Type.Literal('AWS::Batch::ComputeEnvironment'),
    Type.Literal('AWS::AccessAnalyzer::Analyzer'),
    Type.Literal('AWS::Athena::WorkGroup'),
    Type.Literal('AWS::Athena::DataCatalog'),
    Type.Literal('AWS::Detective::Graph'),
    Type.Literal('AWS::GlobalAccelerator::Accelerator'),
    Type.Literal('AWS::GlobalAccelerator::EndpointGroup'),
    Type.Literal('AWS::GlobalAccelerator::Listener'),
    Type.Literal('AWS::EC2::TransitGatewayAttachment'),
    Type.Literal('AWS::EC2::TransitGatewayRouteTable'),
    Type.Literal('AWS::DMS::Certificate'),
    Type.Literal('AWS::AppConfig::Application'),
    Type.Literal('AWS::AppSync::GraphQLApi'),
    Type.Literal('AWS::DataSync::LocationSMB'),
    Type.Literal('AWS::DataSync::LocationFSxLustre'),
    Type.Literal('AWS::DataSync::LocationS3'),
    Type.Literal('AWS::DataSync::LocationEFS'),
    Type.Literal('AWS::DataSync::Task'),
    Type.Literal('AWS::DataSync::LocationNFS'),
    Type.Literal('AWS::EC2::NetworkInsightsAccessScopeAnalysis'),
    Type.Literal('AWS::EKS::FargateProfile'),
    Type.Literal('AWS::Glue::Job'),
    Type.Literal('AWS::GuardDuty::ThreatIntelSet'),
    Type.Literal('AWS::GuardDuty::IPSet'),
    Type.Literal('AWS::SageMaker::Workteam'),
    Type.Literal('AWS::SageMaker::NotebookInstanceLifecycleConfig'),
    Type.Literal('AWS::ServiceDiscovery::Service'),
    Type.Literal('AWS::ServiceDiscovery::PublicDnsNamespace'),
    Type.Literal('AWS::SES::ContactList'),
    Type.Literal('AWS::SES::ConfigurationSet'),
    Type.Literal('AWS::Route53::HostedZone'),
    Type.Literal('AWS::IoTEvents::Input'),
    Type.Literal('AWS::IoTEvents::DetectorModel'),
    Type.Literal('AWS::IoTEvents::AlarmModel'),
    Type.Literal('AWS::ServiceDiscovery::HttpNamespace'),
    Type.Literal('AWS::Events::EventBus'),
    Type.Literal('AWS::ImageBuilder::ContainerRecipe'),
    Type.Literal('AWS::ImageBuilder::DistributionConfiguration'),
    Type.Literal('AWS::ImageBuilder::InfrastructureConfiguration'),
    Type.Literal('AWS::DataSync::LocationObjectStorage'),
    Type.Literal('AWS::DataSync::LocationHDFS'),
    Type.Literal('AWS::Glue::Classifier'),
    Type.Literal('AWS::Route53RecoveryReadiness::Cell'),
    Type.Literal('AWS::Route53RecoveryReadiness::ReadinessCheck'),
    Type.Literal('AWS::ECR::RegistryPolicy'),
    Type.Literal('AWS::Backup::ReportPlan'),
    Type.Literal('AWS::Lightsail::Certificate'),
    Type.Literal('AWS::RUM::AppMonitor'),
    Type.Literal('AWS::Events::Endpoint'),
    Type.Literal('AWS::SES::ReceiptRuleSet'),
    Type.Literal('AWS::Events::Archive'),
    Type.Literal('AWS::Events::ApiDestination'),
    Type.Literal('AWS::Lightsail::Disk'),
    Type.Literal('AWS::FIS::ExperimentTemplate'),
    Type.Literal('AWS::DataSync::LocationFSxWindows'),
    Type.Literal('AWS::SES::ReceiptFilter'),
    Type.Literal('AWS::GuardDuty::Filter'),
    Type.Literal('AWS::SES::Template'),
    Type.Literal('AWS::AmazonMQ::Broker'),
    Type.Literal('AWS::AppConfig::Environment'),
    Type.Literal('AWS::AppConfig::ConfigurationProfile'),
    Type.Literal('AWS::Cloud9::EnvironmentEC2'),
    Type.Literal('AWS::EventSchemas::Registry'),
    Type.Literal('AWS::EventSchemas::RegistryPolicy'),
    Type.Literal('AWS::EventSchemas::Discoverer'),
    Type.Literal('AWS::FraudDetector::Label'),
    Type.Literal('AWS::FraudDetector::EntityType'),
    Type.Literal('AWS::FraudDetector::Variable'),
    Type.Literal('AWS::FraudDetector::Outcome'),
    Type.Literal('AWS::IoT::Authorizer'),
    Type.Literal('AWS::IoT::SecurityProfile'),
    Type.Literal('AWS::IoT::RoleAlias'),
    Type.Literal('AWS::IoT::Dimension'),
    Type.Literal('AWS::IoTAnalytics::Datastore'),
    Type.Literal('AWS::Lightsail::Bucket'),
    Type.Literal('AWS::Lightsail::StaticIp'),
    Type.Literal('AWS::MediaPackage::PackagingGroup'),
    Type.Literal('AWS::Route53RecoveryReadiness::RecoveryGroup'),
    Type.Literal('AWS::ResilienceHub::ResiliencyPolicy'),
    Type.Literal('AWS::Transfer::Workflow'),
    Type.Literal('AWS::EKS::IdentityProviderConfig'),
    Type.Literal('AWS::EKS::Addon'),
    Type.Literal('AWS::Glue::MLTransform'),
    Type.Literal('AWS::IoT::Policy'),
    Type.Literal('AWS::IoT::MitigationAction'),
    Type.Literal('AWS::IoTTwinMaker::Workspace'),
    Type.Literal('AWS::IoTTwinMaker::Entity'),
    Type.Literal('AWS::IoTAnalytics::Dataset'),
    Type.Literal('AWS::IoTAnalytics::Pipeline'),
    Type.Literal('AWS::IoTAnalytics::Channel'),
    Type.Literal('AWS::IoTSiteWise::Dashboard'),
    Type.Literal('AWS::IoTSiteWise::Project'),
    Type.Literal('AWS::IoTSiteWise::Portal'),
    Type.Literal('AWS::IoTSiteWise::AssetModel'),
    Type.Literal('AWS::IVS::Channel'),
    Type.Literal('AWS::IVS::RecordingConfiguration'),
    Type.Literal('AWS::IVS::PlaybackKeyPair'),
    Type.Literal('AWS::KinesisAnalyticsV2::Application'),
    Type.Literal('AWS::RDS::GlobalCluster'),
    Type.Literal('AWS::S3::MultiRegionAccessPoint'),
    Type.Literal('AWS::DeviceFarm::TestGridProject'),
    Type.Literal('AWS::Budgets::BudgetsAction'),
    Type.Literal('AWS::Lex::Bot'),
    Type.Literal('AWS::CodeGuruReviewer::RepositoryAssociation'),
    Type.Literal('AWS::IoT::CustomMetric'),
    Type.Literal('AWS::Route53Resolver::FirewallDomainList'),
    Type.Literal('AWS::RoboMaker::RobotApplicationVersion'),
    Type.Literal('AWS::EC2::TrafficMirrorSession'),
    Type.Literal('AWS::IoTSiteWise::Gateway'),
    Type.Literal('AWS::Lex::BotAlias'),
    Type.Literal('AWS::LookoutMetrics::Alert'),
    Type.Literal('AWS::IoT::AccountAuditConfiguration'),
    Type.Literal('AWS::EC2::TrafficMirrorTarget'),
    Type.Literal('AWS::S3::StorageLens'),
    Type.Literal('AWS::IoT::ScheduledAudit'),
    Type.Literal('AWS::Events::Connection'),
    Type.Literal('AWS::EventSchemas::Schema'),
    Type.Literal('AWS::MediaPackage::PackagingConfiguration'),
    Type.Literal('AWS::KinesisVideo::SignalingChannel'),
    Type.Literal('AWS::AppStream::DirectoryConfig'),
    Type.Literal('AWS::LookoutVision::Project'),
    Type.Literal('AWS::Route53RecoveryControl::Cluster'),
    Type.Literal('AWS::Route53RecoveryControl::SafetyRule'),
    Type.Literal('AWS::Route53RecoveryControl::ControlPanel'),
    Type.Literal('AWS::Route53RecoveryControl::RoutingControl'),
    Type.Literal('AWS::Route53RecoveryReadiness::ResourceSet'),
    Type.Literal('AWS::RoboMaker::SimulationApplication'),
    Type.Literal('AWS::RoboMaker::RobotApplication'),
    Type.Literal('AWS::HealthLake::FHIRDatastore'),
    Type.Literal('AWS::Pinpoint::Segment'),
    Type.Literal('AWS::Pinpoint::ApplicationSettings'),
    Type.Literal('AWS::Events::Rule'),
    Type.Literal('AWS::EC2::DHCPOptions'),
    Type.Literal('AWS::EC2::NetworkInsightsPath'),
    Type.Literal('AWS::EC2::TrafficMirrorFilter'),
    Type.Literal('AWS::EC2::IPAM'),
    Type.Literal('AWS::IoTTwinMaker::Scene'),
    Type.Literal('AWS::NetworkManager::TransitGatewayRegistration'),
    Type.Literal('AWS::CustomerProfiles::Domain'),
    Type.Literal('AWS::AutoScaling::WarmPool'),
    Type.Literal('AWS::Connect::PhoneNumber'),
  ],
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ResourceIdSchema = Type.String({ ref: 'ResourceId', minLength: 1, maxLength: 768 })

export type ResourceId = Static<typeof ResourceIdSchema>

export const ResourceNameSchema = Type.String({ ref: 'ResourceName' })

export type ResourceName = Static<typeof ResourceNameSchema>

export const AwsRegionSchema = Type.String({ ref: 'AwsRegion', minLength: 1, maxLength: 64 })

export type AwsRegion = Static<typeof AwsRegionSchema>

export const AvailabilityZoneSchema = Type.String({ ref: 'AvailabilityZone' })

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const ResourceCreationTimeSchema = Type.String({
  ref: 'ResourceCreationTime',
  format: 'date-time',
})

export type ResourceCreationTime = Static<typeof ResourceCreationTimeSchema>

export const ConfigurationSchema = Type.String({ ref: 'Configuration' })

export type Configuration = Static<typeof ConfigurationSchema>

export const SupplementaryConfigurationValueSchema = Type.String({
  ref: 'SupplementaryConfigurationValue',
})

export type SupplementaryConfigurationValue = Static<typeof SupplementaryConfigurationValueSchema>

export const SupplementaryConfigurationSchema = Type.Record(
  Type.String(),
  SupplementaryConfigurationValueSchema,
  { ref: 'SupplementaryConfiguration' },
)

export type SupplementaryConfiguration = Static<typeof SupplementaryConfigurationSchema>

export const BaseConfigurationItemSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version number of the resource configuration.' }),
      ]),
    ),
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The 12-digit Amazon Web Services account ID associated with the resource.',
        }),
      ]),
    ),
    configurationItemCaptureTime: Type.Optional(
      Type.Intersect([
        ConfigurationItemCaptureTimeSchema,
        Type.Any({ description: 'The time when the configuration recording was initiated.' }),
      ]),
    ),
    configurationItemStatus: Type.Optional(
      Type.Intersect([
        ConfigurationItemStatusSchema,
        Type.Any({
          description:
            '<p>The configuration item status. The valid values are:</p> <ul> <li> <p>OK – The resource configuration has been updated</p> </li> <li> <p>ResourceDiscovered – The resource was newly discovered</p> </li> <li> <p>ResourceNotRecorded – The resource was discovered but its configuration was not recorded since the recorder excludes the recording of resources of this type</p> </li> <li> <p>ResourceDeleted – The resource was deleted</p> </li> <li> <p>ResourceDeletedNotRecorded – The resource was deleted but its configuration was not recorded since the recorder excludes the recording of resources of this type</p> </li> </ul> <note> <p>The CIs do not incur any cost.</p> </note>',
        }),
      ]),
    ),
    configurationStateId: Type.Optional(
      Type.Intersect([
        ConfigurationStateIdSchema,
        Type.Any({
          description:
            'An identifier that indicates the ordering of the configuration items of a resource.',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The type of Amazon Web Services resource.' }),
      ]),
    ),
    resourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the resource (for example., sg-xxxxxx).' }),
      ]),
    ),
    resourceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The custom name of the resource, if available.' }),
      ]),
    ),
    awsRegion: Type.Optional(
      Type.Intersect([
        AwsRegionSchema,
        Type.Any({ description: 'The region where the resource resides.' }),
      ]),
    ),
    availabilityZone: Type.Optional(
      Type.Intersect([
        AvailabilityZoneSchema,
        Type.Any({ description: 'The Availability Zone associated with the resource.' }),
      ]),
    ),
    resourceCreationTime: Type.Optional(
      Type.Intersect([
        ResourceCreationTimeSchema,
        Type.Any({ description: 'The time stamp when the resource was created.' }),
      ]),
    ),
    configuration: Type.Optional(
      Type.Intersect([
        ConfigurationSchema,
        Type.Any({ description: 'The description of the resource configuration.' }),
      ]),
    ),
    supplementaryConfiguration: Type.Optional(
      Type.Intersect([
        SupplementaryConfigurationSchema,
        Type.Any({
          description:
            'Configuration attributes that Config returns for certain resource types to supplement the information returned for the configuration parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'BaseConfigurationItem',
    description: 'The detailed configuration of a specified resource.',
  },
)

export type BaseConfigurationItem = Static<typeof BaseConfigurationItemSchema>

export const BaseConfigurationItemsSchema = Type.Array(BaseConfigurationItemSchema, {
  ref: 'BaseConfigurationItems',
})

export type BaseConfigurationItems = Static<typeof BaseConfigurationItemsSchema>

export const AggregateResourceIdentifierSchema = Type.Object(
  {
    SourceAccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({ description: 'The 12-digit account ID of the source account.' }),
    ]),
    SourceRegion: Type.Intersect([
      AwsRegionSchema,
      Type.Any({ description: 'The source region where data is aggregated.' }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the Amazon Web Services resource.' }),
    ]),
    ResourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({ description: 'The type of the Amazon Web Services resource.' }),
    ]),
    ResourceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the Amazon Web Services resource.' }),
      ]),
    ),
  },
  {
    ref: 'AggregateResourceIdentifier',
    description:
      'The details that identify a resource that is collected by Config aggregator, including the resource type, ID, (if available) the custom resource name, the source account, and source region.',
  },
)

export type AggregateResourceIdentifier = Static<typeof AggregateResourceIdentifierSchema>

export const UnprocessedResourceIdentifierListSchema = Type.Array(
  AggregateResourceIdentifierSchema,
  { ref: 'UnprocessedResourceIdentifierList' },
)

export type UnprocessedResourceIdentifierList = Static<
  typeof UnprocessedResourceIdentifierListSchema
>

export const BatchGetAggregateResourceConfigResponseSchema = Type.Object(
  {
    BaseConfigurationItems: Type.Optional(
      Type.Intersect([
        BaseConfigurationItemsSchema,
        Type.Any({
          description: 'A list that contains the current configuration of one or more resources.',
        }),
      ]),
    ),
    UnprocessedResourceIdentifiers: Type.Optional(
      Type.Intersect([
        UnprocessedResourceIdentifierListSchema,
        Type.Any({
          description:
            'A list of resource identifiers that were not processed with current scope. The list is empty if all the resources are processed.',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetAggregateResourceConfigResponse' },
)

export type BatchGetAggregateResourceConfigResponse = Static<
  typeof BatchGetAggregateResourceConfigResponseSchema
>

export const ConfigurationAggregatorNameSchema = Type.String({
  ref: 'ConfigurationAggregatorName',
  pattern: '[\\w\\-]+',
  minLength: 1,
  maxLength: 256,
})

export type ConfigurationAggregatorName = Static<typeof ConfigurationAggregatorNameSchema>

export const ResourceIdentifiersListSchema = Type.Array(AggregateResourceIdentifierSchema, {
  ref: 'ResourceIdentifiersList',
  minItems: 1,
  maxItems: 100,
})

export type ResourceIdentifiersList = Static<typeof ResourceIdentifiersListSchema>

export const BatchGetAggregateResourceConfigRequestSchema = Type.Object(
  {
    ConfigurationAggregatorName: Type.Intersect([
      ConfigurationAggregatorNameSchema,
      Type.Any({ description: 'The name of the configuration aggregator.' }),
    ]),
    ResourceIdentifiers: Type.Intersect([
      ResourceIdentifiersListSchema,
      Type.Any({ description: 'A list of aggregate ResourceIdentifiers objects. ' }),
    ]),
  },
  { ref: 'BatchGetAggregateResourceConfigRequest' },
)

export type BatchGetAggregateResourceConfigRequest = Static<
  typeof BatchGetAggregateResourceConfigRequestSchema
>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const NoSuchConfigurationAggregatorExceptionSchema = Type.Any({
  ref: 'NoSuchConfigurationAggregatorException',
})

export type NoSuchConfigurationAggregatorException = Static<
  typeof NoSuchConfigurationAggregatorExceptionSchema
>

export const ResourceKeySchema = Type.Object(
  {
    resourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({ description: 'The resource type.' }),
    ]),
    resourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the resource (for example., sg-xxxxxx). ' }),
    ]),
  },
  {
    ref: 'ResourceKey',
    description:
      'The details that identify a resource within Config, including the resource type and resource ID.',
  },
)

export type ResourceKey = Static<typeof ResourceKeySchema>

export const ResourceKeysSchema = Type.Array(ResourceKeySchema, {
  ref: 'ResourceKeys',
  minItems: 1,
  maxItems: 100,
})

export type ResourceKeys = Static<typeof ResourceKeysSchema>

export const BatchGetResourceConfigResponseSchema = Type.Object(
  {
    baseConfigurationItems: Type.Optional(
      Type.Intersect([
        BaseConfigurationItemsSchema,
        Type.Any({
          description: 'A list that contains the current configuration of one or more resources.',
        }),
      ]),
    ),
    unprocessedResourceKeys: Type.Optional(
      Type.Intersect([
        ResourceKeysSchema,
        Type.Any({
          description:
            'A list of resource keys that were not processed with the current response. The unprocessesResourceKeys value is in the same form as ResourceKeys, so the value can be directly provided to a subsequent BatchGetResourceConfig operation. If there are no unprocessed resource keys, the response contains an empty unprocessedResourceKeys list. ',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetResourceConfigResponse' },
)

export type BatchGetResourceConfigResponse = Static<typeof BatchGetResourceConfigResponseSchema>

export const BatchGetResourceConfigRequestSchema = Type.Object(
  {
    resourceKeys: Type.Intersect([
      ResourceKeysSchema,
      Type.Any({
        description:
          'A list of resource keys to be processed with the current request. Each element in the list consists of the resource type and resource ID.',
      }),
    ]),
  },
  { ref: 'BatchGetResourceConfigRequest' },
)

export type BatchGetResourceConfigRequest = Static<typeof BatchGetResourceConfigRequestSchema>

export const NoAvailableConfigurationRecorderExceptionSchema = Type.Any({
  ref: 'NoAvailableConfigurationRecorderException',
})

export type NoAvailableConfigurationRecorderException = Static<
  typeof NoAvailableConfigurationRecorderExceptionSchema
>

export const DeleteAggregationAuthorizationRequestSchema = Type.Object(
  {
    AuthorizedAccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description: 'The 12-digit account ID of the account authorized to aggregate data.',
      }),
    ]),
    AuthorizedAwsRegion: Type.Intersect([
      AwsRegionSchema,
      Type.Any({ description: 'The region authorized to collect aggregated data.' }),
    ]),
  },
  { ref: 'DeleteAggregationAuthorizationRequest' },
)

export type DeleteAggregationAuthorizationRequest = Static<
  typeof DeleteAggregationAuthorizationRequestSchema
>

export const InvalidParameterValueExceptionSchema = Type.Any({
  ref: 'InvalidParameterValueException',
})

export type InvalidParameterValueException = Static<typeof InvalidParameterValueExceptionSchema>

export const ConfigRuleNameSchema = Type.String({
  ref: 'ConfigRuleName',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 128,
})

export type ConfigRuleName = Static<typeof ConfigRuleNameSchema>

export const DeleteConfigRuleRequestSchema = Type.Object(
  {
    ConfigRuleName: Type.Intersect([
      ConfigRuleNameSchema,
      Type.Any({ description: 'The name of the Config rule that you want to delete.' }),
    ]),
  },
  { ref: 'DeleteConfigRuleRequest', description: '<p/>' },
)

export type DeleteConfigRuleRequest = Static<typeof DeleteConfigRuleRequestSchema>

export const NoSuchConfigRuleExceptionSchema = Type.Any({ ref: 'NoSuchConfigRuleException' })

export type NoSuchConfigRuleException = Static<typeof NoSuchConfigRuleExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const DeleteConfigurationAggregatorRequestSchema = Type.Object(
  {
    ConfigurationAggregatorName: Type.Intersect([
      ConfigurationAggregatorNameSchema,
      Type.Any({ description: 'The name of the configuration aggregator.' }),
    ]),
  },
  { ref: 'DeleteConfigurationAggregatorRequest' },
)

export type DeleteConfigurationAggregatorRequest = Static<
  typeof DeleteConfigurationAggregatorRequestSchema
>

export const RecorderNameSchema = Type.String({ ref: 'RecorderName', minLength: 1, maxLength: 256 })

export type RecorderName = Static<typeof RecorderNameSchema>

export const DeleteConfigurationRecorderRequestSchema = Type.Object(
  {
    ConfigurationRecorderName: Type.Intersect([
      RecorderNameSchema,
      Type.Any({
        description:
          'The name of the configuration recorder to be deleted. You can retrieve the name of your configuration recorder by using the <code>DescribeConfigurationRecorders</code> action.',
      }),
    ]),
  },
  {
    ref: 'DeleteConfigurationRecorderRequest',
    description: 'The request object for the <code>DeleteConfigurationRecorder</code> action.',
  },
)

export type DeleteConfigurationRecorderRequest = Static<
  typeof DeleteConfigurationRecorderRequestSchema
>

export const NoSuchConfigurationRecorderExceptionSchema = Type.Any({
  ref: 'NoSuchConfigurationRecorderException',
})

export type NoSuchConfigurationRecorderException = Static<
  typeof NoSuchConfigurationRecorderExceptionSchema
>

export const ConformancePackNameSchema = Type.String({
  ref: 'ConformancePackName',
  pattern: '[a-zA-Z][-a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 256,
})

export type ConformancePackName = Static<typeof ConformancePackNameSchema>

export const DeleteConformancePackRequestSchema = Type.Object(
  {
    ConformancePackName: Type.Intersect([
      ConformancePackNameSchema,
      Type.Any({ description: 'Name of the conformance pack you want to delete.' }),
    ]),
  },
  { ref: 'DeleteConformancePackRequest' },
)

export type DeleteConformancePackRequest = Static<typeof DeleteConformancePackRequestSchema>

export const NoSuchConformancePackExceptionSchema = Type.Any({
  ref: 'NoSuchConformancePackException',
})

export type NoSuchConformancePackException = Static<typeof NoSuchConformancePackExceptionSchema>

export const ChannelNameSchema = Type.String({ ref: 'ChannelName', minLength: 1, maxLength: 256 })

export type ChannelName = Static<typeof ChannelNameSchema>

export const DeleteDeliveryChannelRequestSchema = Type.Object(
  {
    DeliveryChannelName: Type.Intersect([
      ChannelNameSchema,
      Type.Any({ description: 'The name of the delivery channel to delete.' }),
    ]),
  },
  {
    ref: 'DeleteDeliveryChannelRequest',
    description:
      'The input for the <a>DeleteDeliveryChannel</a> action. The action accepts the following data, in JSON format. ',
  },
)

export type DeleteDeliveryChannelRequest = Static<typeof DeleteDeliveryChannelRequestSchema>

export const NoSuchDeliveryChannelExceptionSchema = Type.Any({
  ref: 'NoSuchDeliveryChannelException',
})

export type NoSuchDeliveryChannelException = Static<typeof NoSuchDeliveryChannelExceptionSchema>

export const LastDeliveryChannelDeleteFailedExceptionSchema = Type.Any({
  ref: 'LastDeliveryChannelDeleteFailedException',
})

export type LastDeliveryChannelDeleteFailedException = Static<
  typeof LastDeliveryChannelDeleteFailedExceptionSchema
>

export const DeleteEvaluationResultsResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteEvaluationResultsResponse',
    description: 'The output when you delete the evaluation results for the specified Config rule.',
  },
)

export type DeleteEvaluationResultsResponse = Static<typeof DeleteEvaluationResultsResponseSchema>

export const StringWithCharLimit64Schema = Type.String({
  ref: 'StringWithCharLimit64',
  minLength: 1,
  maxLength: 64,
})

export type StringWithCharLimit64 = Static<typeof StringWithCharLimit64Schema>

export const DeleteEvaluationResultsRequestSchema = Type.Object(
  {
    ConfigRuleName: Type.Intersect([
      StringWithCharLimit64Schema,
      Type.Any({
        description:
          'The name of the Config rule for which you want to delete the evaluation results.',
      }),
    ]),
  },
  { ref: 'DeleteEvaluationResultsRequest', description: '<p/>' },
)

export type DeleteEvaluationResultsRequest = Static<typeof DeleteEvaluationResultsRequestSchema>

export const OrganizationConfigRuleNameSchema = Type.String({
  ref: 'OrganizationConfigRuleName',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 64,
})

export type OrganizationConfigRuleName = Static<typeof OrganizationConfigRuleNameSchema>

export const DeleteOrganizationConfigRuleRequestSchema = Type.Object(
  {
    OrganizationConfigRuleName: Type.Intersect([
      OrganizationConfigRuleNameSchema,
      Type.Any({ description: 'The name of organization Config rule that you want to delete.' }),
    ]),
  },
  { ref: 'DeleteOrganizationConfigRuleRequest' },
)

export type DeleteOrganizationConfigRuleRequest = Static<
  typeof DeleteOrganizationConfigRuleRequestSchema
>

export const NoSuchOrganizationConfigRuleExceptionSchema = Type.Any({
  ref: 'NoSuchOrganizationConfigRuleException',
})

export type NoSuchOrganizationConfigRuleException = Static<
  typeof NoSuchOrganizationConfigRuleExceptionSchema
>

export const OrganizationAccessDeniedExceptionSchema = Type.Any({
  ref: 'OrganizationAccessDeniedException',
})

export type OrganizationAccessDeniedException = Static<
  typeof OrganizationAccessDeniedExceptionSchema
>

export const OrganizationConformancePackNameSchema = Type.String({
  ref: 'OrganizationConformancePackName',
  pattern: '[a-zA-Z][-a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 128,
})

export type OrganizationConformancePackName = Static<typeof OrganizationConformancePackNameSchema>

export const DeleteOrganizationConformancePackRequestSchema = Type.Object(
  {
    OrganizationConformancePackName: Type.Intersect([
      OrganizationConformancePackNameSchema,
      Type.Any({
        description: 'The name of organization conformance pack that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteOrganizationConformancePackRequest' },
)

export type DeleteOrganizationConformancePackRequest = Static<
  typeof DeleteOrganizationConformancePackRequestSchema
>

export const NoSuchOrganizationConformancePackExceptionSchema = Type.Any({
  ref: 'NoSuchOrganizationConformancePackException',
})

export type NoSuchOrganizationConformancePackException = Static<
  typeof NoSuchOrganizationConformancePackExceptionSchema
>

export const DeletePendingAggregationRequestRequestSchema = Type.Object(
  {
    RequesterAccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description: 'The 12-digit account ID of the account requesting to aggregate data.',
      }),
    ]),
    RequesterAwsRegion: Type.Intersect([
      AwsRegionSchema,
      Type.Any({ description: 'The region requesting to aggregate data.' }),
    ]),
  },
  { ref: 'DeletePendingAggregationRequestRequest' },
)

export type DeletePendingAggregationRequestRequest = Static<
  typeof DeletePendingAggregationRequestRequestSchema
>

export const DeleteRemediationConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteRemediationConfigurationResponse' },
)

export type DeleteRemediationConfigurationResponse = Static<
  typeof DeleteRemediationConfigurationResponseSchema
>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const DeleteRemediationConfigurationRequestSchema = Type.Object(
  {
    ConfigRuleName: Type.Intersect([
      ConfigRuleNameSchema,
      Type.Any({
        description:
          'The name of the Config rule for which you want to delete remediation configuration.',
      }),
    ]),
    ResourceType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The type of a resource.' })]),
    ),
  },
  { ref: 'DeleteRemediationConfigurationRequest' },
)

export type DeleteRemediationConfigurationRequest = Static<
  typeof DeleteRemediationConfigurationRequestSchema
>

export const NoSuchRemediationConfigurationExceptionSchema = Type.Any({
  ref: 'NoSuchRemediationConfigurationException',
})

export type NoSuchRemediationConfigurationException = Static<
  typeof NoSuchRemediationConfigurationExceptionSchema
>

export const RemediationInProgressExceptionSchema = Type.Any({
  ref: 'RemediationInProgressException',
})

export type RemediationInProgressException = Static<typeof RemediationInProgressExceptionSchema>

export const InsufficientPermissionsExceptionSchema = Type.Any({
  ref: 'InsufficientPermissionsException',
})

export type InsufficientPermissionsException = Static<typeof InsufficientPermissionsExceptionSchema>

export const StringWithCharLimit256Schema = Type.String({
  ref: 'StringWithCharLimit256',
  minLength: 1,
  maxLength: 256,
})

export type StringWithCharLimit256 = Static<typeof StringWithCharLimit256Schema>

export const StringWithCharLimit1024Schema = Type.String({
  ref: 'StringWithCharLimit1024',
  minLength: 1,
  maxLength: 1024,
})

export type StringWithCharLimit1024 = Static<typeof StringWithCharLimit1024Schema>

export const RemediationExceptionResourceKeySchema = Type.Object(
  {
    ResourceType: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({ description: 'The type of a resource.' }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        StringWithCharLimit1024Schema,
        Type.Any({ description: 'The ID of the resource (for example., sg-xxxxxx).' }),
      ]),
    ),
  },
  {
    ref: 'RemediationExceptionResourceKey',
    description:
      'The details that identify a resource within Config, including the resource type and resource ID. ',
  },
)

export type RemediationExceptionResourceKey = Static<typeof RemediationExceptionResourceKeySchema>

export const RemediationExceptionResourceKeysSchema = Type.Array(
  RemediationExceptionResourceKeySchema,
  { ref: 'RemediationExceptionResourceKeys', minItems: 1, maxItems: 100 },
)

export type RemediationExceptionResourceKeys = Static<typeof RemediationExceptionResourceKeysSchema>

export const FailedDeleteRemediationExceptionsBatchSchema = Type.Object(
  {
    FailureMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Returns a failure message for delete remediation exception. For example, Config creates an exception due to an internal error.',
        }),
      ]),
    ),
    FailedItems: Type.Optional(
      Type.Intersect([
        RemediationExceptionResourceKeysSchema,
        Type.Any({
          description: 'Returns remediation exception resource key object of the failed items.',
        }),
      ]),
    ),
  },
  {
    ref: 'FailedDeleteRemediationExceptionsBatch',
    description: 'List of each of the failed delete remediation exceptions with specific reasons.',
  },
)

export type FailedDeleteRemediationExceptionsBatch = Static<
  typeof FailedDeleteRemediationExceptionsBatchSchema
>

export const FailedDeleteRemediationExceptionsBatchesSchema = Type.Array(
  FailedDeleteRemediationExceptionsBatchSchema,
  { ref: 'FailedDeleteRemediationExceptionsBatches' },
)

export type FailedDeleteRemediationExceptionsBatches = Static<
  typeof FailedDeleteRemediationExceptionsBatchesSchema
>

export const DeleteRemediationExceptionsResponseSchema = Type.Object(
  {
    FailedBatches: Type.Optional(
      Type.Intersect([
        FailedDeleteRemediationExceptionsBatchesSchema,
        Type.Any({
          description:
            'Returns a list of failed delete remediation exceptions batch objects. Each object in the batch consists of a list of failed items and failure messages.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteRemediationExceptionsResponse' },
)

export type DeleteRemediationExceptionsResponse = Static<
  typeof DeleteRemediationExceptionsResponseSchema
>

export const DeleteRemediationExceptionsRequestSchema = Type.Object(
  {
    ConfigRuleName: Type.Intersect([
      ConfigRuleNameSchema,
      Type.Any({
        description:
          'The name of the Config rule for which you want to delete remediation exception configuration.',
      }),
    ]),
    ResourceKeys: Type.Intersect([
      RemediationExceptionResourceKeysSchema,
      Type.Any({
        description:
          'An exception list of resource exception keys to be processed with the current request. Config adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource keys. ',
      }),
    ]),
  },
  { ref: 'DeleteRemediationExceptionsRequest' },
)

export type DeleteRemediationExceptionsRequest = Static<
  typeof DeleteRemediationExceptionsRequestSchema
>

export const NoSuchRemediationExceptionExceptionSchema = Type.Any({
  ref: 'NoSuchRemediationExceptionException',
})

export type NoSuchRemediationExceptionException = Static<
  typeof NoSuchRemediationExceptionExceptionSchema
>

export const ResourceTypeStringSchema = Type.String({
  ref: 'ResourceTypeString',
  minLength: 1,
  maxLength: 196,
})

export type ResourceTypeString = Static<typeof ResourceTypeStringSchema>

export const DeleteResourceConfigRequestSchema = Type.Object(
  {
    ResourceType: Type.Intersect([
      ResourceTypeStringSchema,
      Type.Any({ description: 'The type of the resource.' }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'Unique identifier of the resource.' }),
    ]),
  },
  { ref: 'DeleteResourceConfigRequest' },
)

export type DeleteResourceConfigRequest = Static<typeof DeleteResourceConfigRequestSchema>

export const NoRunningConfigurationRecorderExceptionSchema = Type.Any({
  ref: 'NoRunningConfigurationRecorderException',
})

export type NoRunningConfigurationRecorderException = Static<
  typeof NoRunningConfigurationRecorderExceptionSchema
>

export const RetentionConfigurationNameSchema = Type.String({
  ref: 'RetentionConfigurationName',
  pattern: '[\\w\\-]+',
  minLength: 1,
  maxLength: 256,
})

export type RetentionConfigurationName = Static<typeof RetentionConfigurationNameSchema>

export const DeleteRetentionConfigurationRequestSchema = Type.Object(
  {
    RetentionConfigurationName: Type.Intersect([
      RetentionConfigurationNameSchema,
      Type.Any({ description: 'The name of the retention configuration to delete.' }),
    ]),
  },
  { ref: 'DeleteRetentionConfigurationRequest' },
)

export type DeleteRetentionConfigurationRequest = Static<
  typeof DeleteRetentionConfigurationRequestSchema
>

export const NoSuchRetentionConfigurationExceptionSchema = Type.Any({
  ref: 'NoSuchRetentionConfigurationException',
})

export type NoSuchRetentionConfigurationException = Static<
  typeof NoSuchRetentionConfigurationExceptionSchema
>

export const DeleteStoredQueryResponseSchema = Type.Object({}, { ref: 'DeleteStoredQueryResponse' })

export type DeleteStoredQueryResponse = Static<typeof DeleteStoredQueryResponseSchema>

export const QueryNameSchema = Type.String({
  ref: 'QueryName',
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 64,
})

export type QueryName = Static<typeof QueryNameSchema>

export const DeleteStoredQueryRequestSchema = Type.Object(
  {
    QueryName: Type.Intersect([
      QueryNameSchema,
      Type.Any({ description: 'The name of the query that you want to delete.' }),
    ]),
  },
  { ref: 'DeleteStoredQueryRequest' },
)

export type DeleteStoredQueryRequest = Static<typeof DeleteStoredQueryRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const DeliverConfigSnapshotResponseSchema = Type.Object(
  {
    configSnapshotId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the snapshot that is being created.' }),
      ]),
    ),
  },
  {
    ref: 'DeliverConfigSnapshotResponse',
    description: 'The output for the <a>DeliverConfigSnapshot</a> action, in JSON format.',
  },
)

export type DeliverConfigSnapshotResponse = Static<typeof DeliverConfigSnapshotResponseSchema>

export const DeliverConfigSnapshotRequestSchema = Type.Object(
  {
    deliveryChannelName: Type.Intersect([
      ChannelNameSchema,
      Type.Any({
        description: 'The name of the delivery channel through which the snapshot is delivered.',
      }),
    ]),
  },
  {
    ref: 'DeliverConfigSnapshotRequest',
    description: 'The input for the <a>DeliverConfigSnapshot</a> action.',
  },
)

export type DeliverConfigSnapshotRequest = Static<typeof DeliverConfigSnapshotRequestSchema>

export const ComplianceTypeSchema = Type.Union(
  [
    Type.Literal('COMPLIANT'),
    Type.Literal('NON_COMPLIANT'),
    Type.Literal('NOT_APPLICABLE'),
    Type.Literal('INSUFFICIENT_DATA'),
  ],
  { ref: 'ComplianceType' },
)

export type ComplianceType = Static<typeof ComplianceTypeSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ComplianceContributorCountSchema = Type.Object(
  {
    CappedCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of Amazon Web Services resources or Config rules responsible for the current compliance of the item.',
        }),
      ]),
    ),
    CapExceeded: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether the maximum count is reached.' }),
      ]),
    ),
  },
  {
    ref: 'ComplianceContributorCount',
    description:
      'The number of Amazon Web Services resources or Config rules responsible for the current compliance of the item, up to a maximum number.',
  },
)

export type ComplianceContributorCount = Static<typeof ComplianceContributorCountSchema>

export const ComplianceSchema = Type.Object(
  {
    ComplianceType: Type.Optional(
      Type.Intersect([
        ComplianceTypeSchema,
        Type.Any({
          description:
            '<p>Indicates whether an Amazon Web Services resource or Config rule is compliant.</p> <p>A resource is compliant if it complies with all of the Config rules that evaluate it. A resource is noncompliant if it does not comply with one or more of these rules.</p> <p>A rule is compliant if all of the resources that the rule evaluates comply with it. A rule is noncompliant if any of these resources do not comply.</p> <p>Config returns the <code>INSUFFICIENT_DATA</code> value when no evaluation results are available for the Amazon Web Services resource or Config rule.</p> <p>For the <code>Compliance</code> data type, Config supports only <code>COMPLIANT</code>, <code>NON_COMPLIANT</code>, and <code>INSUFFICIENT_DATA</code> values. Config does not support the <code>NOT_APPLICABLE</code> value for the <code>Compliance</code> data type.</p>',
        }),
      ]),
    ),
    ComplianceContributorCount: Type.Optional(
      Type.Intersect([
        ComplianceContributorCountSchema,
        Type.Any({
          description:
            'The number of Amazon Web Services resources or Config rules that cause a result of <code>NON_COMPLIANT</code>, up to a maximum number.',
        }),
      ]),
    ),
  },
  {
    ref: 'Compliance',
    description:
      'Indicates whether an Amazon Web Services resource or Config rule is compliant and provides the number of contributors that affect the compliance.',
  },
)

export type Compliance = Static<typeof ComplianceSchema>

export const AggregateComplianceByConfigRuleSchema = Type.Object(
  {
    ConfigRuleName: Type.Optional(
      Type.Intersect([
        ConfigRuleNameSchema,
        Type.Any({ description: 'The name of the Config rule.' }),
      ]),
    ),
    Compliance: Type.Optional(
      Type.Intersect([
        ComplianceSchema,
        Type.Any({
          description:
            'Indicates whether an Amazon Web Services resource or Config rule is compliant and provides the number of contributors that affect the compliance.',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The 12-digit account ID of the source account.' }),
      ]),
    ),
    AwsRegion: Type.Optional(
      Type.Intersect([
        AwsRegionSchema,
        Type.Any({ description: 'The source region from where the data is aggregated.' }),
      ]),
    ),
  },
  {
    ref: 'AggregateComplianceByConfigRule',
    description:
      '<p>Indicates whether an Config rule is compliant based on account ID, region, compliance, and rule name.</p> <p>A rule is compliant if all of the resources that the rule evaluated comply with it. It is noncompliant if any of these resources do not comply.</p>',
  },
)

export type AggregateComplianceByConfigRule = Static<typeof AggregateComplianceByConfigRuleSchema>

export const AggregateComplianceByConfigRuleListSchema = Type.Array(
  AggregateComplianceByConfigRuleSchema,
  { ref: 'AggregateComplianceByConfigRuleList' },
)

export type AggregateComplianceByConfigRuleList = Static<
  typeof AggregateComplianceByConfigRuleListSchema
>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeAggregateComplianceByConfigRulesResponseSchema = Type.Object(
  {
    AggregateComplianceByConfigRules: Type.Optional(
      Type.Intersect([
        AggregateComplianceByConfigRuleListSchema,
        Type.Any({ description: 'Returns a list of AggregateComplianceByConfigRule object.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAggregateComplianceByConfigRulesResponse' },
)

export type DescribeAggregateComplianceByConfigRulesResponse = Static<
  typeof DescribeAggregateComplianceByConfigRulesResponseSchema
>

export const ConfigRuleComplianceFiltersSchema = Type.Object(
  {
    ConfigRuleName: Type.Optional(
      Type.Intersect([
        ConfigRuleNameSchema,
        Type.Any({ description: 'The name of the Config rule.' }),
      ]),
    ),
    ComplianceType: Type.Optional(
      Type.Intersect([
        ComplianceTypeSchema,
        Type.Any({
          description:
            '<p>The rule compliance status.</p> <p>For the <code>ConfigRuleComplianceFilters</code> data type, Config supports only <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. Config does not support the <code>NOT_APPLICABLE</code> and the <code>INSUFFICIENT_DATA</code> values.</p>',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The 12-digit account ID of the source account. ' }),
      ]),
    ),
    AwsRegion: Type.Optional(
      Type.Intersect([
        AwsRegionSchema,
        Type.Any({ description: 'The source region where the data is aggregated. ' }),
      ]),
    ),
  },
  {
    ref: 'ConfigRuleComplianceFilters',
    description:
      'Filters the compliance results based on account ID, region, compliance type, and rule name.',
  },
)

export type ConfigRuleComplianceFilters = Static<typeof ConfigRuleComplianceFiltersSchema>

export const GroupByAPILimitSchema = Type.Integer({
  ref: 'GroupByAPILimit',
  minimum: 0,
  maximum: 1000,
})

export type GroupByAPILimit = Static<typeof GroupByAPILimitSchema>

export const DescribeAggregateComplianceByConfigRulesRequestSchema = Type.Object(
  {
    ConfigurationAggregatorName: Type.Intersect([
      ConfigurationAggregatorNameSchema,
      Type.Any({ description: 'The name of the configuration aggregator.' }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        ConfigRuleComplianceFiltersSchema,
        Type.Any({ description: 'Filters the results by ConfigRuleComplianceFilters object. ' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        GroupByAPILimitSchema,
        Type.Any({
          description:
            'The maximum number of evaluation results returned on each page. The default is maximum. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAggregateComplianceByConfigRulesRequest' },
)

export type DescribeAggregateComplianceByConfigRulesRequest = Static<
  typeof DescribeAggregateComplianceByConfigRulesRequestSchema
>

export const InvalidLimitExceptionSchema = Type.Any({ ref: 'InvalidLimitException' })

export type InvalidLimitException = Static<typeof InvalidLimitExceptionSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const ConformancePackComplianceTypeSchema = Type.Union(
  [Type.Literal('COMPLIANT'), Type.Literal('NON_COMPLIANT'), Type.Literal('INSUFFICIENT_DATA')],
  { ref: 'ConformancePackComplianceType' },
)

export type ConformancePackComplianceType = Static<typeof ConformancePackComplianceTypeSchema>

export const AggregateConformancePackComplianceSchema = Type.Object(
  {
    ComplianceType: Type.Optional(
      Type.Intersect([
        ConformancePackComplianceTypeSchema,
        Type.Any({ description: 'The compliance status of the conformance pack.' }),
      ]),
    ),
    CompliantRuleCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of compliant Config Rules.' }),
      ]),
    ),
    NonCompliantRuleCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of noncompliant Config Rules.' }),
      ]),
    ),
    TotalRuleCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Total number of compliant rules, noncompliant rules, and the rules that do not have any applicable resources to evaluate upon resulting in insufficient data.',
        }),
      ]),
    ),
  },
  {
    ref: 'AggregateConformancePackCompliance',
    description:
      '<p>Provides the number of compliant and noncompliant rules within a conformance pack. Also provides the compliance status of the conformance pack and the total rule count which includes compliant rules, noncompliant rules, and rules that cannot be evaluated due to insufficient data.</p> <p>A conformance pack is compliant if all of the rules in a conformance packs are compliant. It is noncompliant if any of the rules are not compliant. The compliance status of a conformance pack is INSUFFICIENT_DATA only if all rules within a conformance pack cannot be evaluated due to insufficient data. If some of the rules in a conformance pack are compliant but the compliance status of other rules in that same conformance pack is INSUFFICIENT_DATA, the conformance pack shows compliant.</p>',
  },
)

export type AggregateConformancePackCompliance = Static<
  typeof AggregateConformancePackComplianceSchema
>

export const AggregateComplianceByConformancePackSchema = Type.Object(
  {
    ConformancePackName: Type.Optional(
      Type.Intersect([
        ConformancePackNameSchema,
        Type.Any({ description: 'The name of the conformance pack.' }),
      ]),
    ),
    Compliance: Type.Optional(
      Type.Intersect([
        AggregateConformancePackComplianceSchema,
        Type.Any({ description: 'The compliance status of the conformance pack.' }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The 12-digit Amazon Web Services account ID of the source account.',
        }),
      ]),
    ),
    AwsRegion: Type.Optional(
      Type.Intersect([
        AwsRegionSchema,
        Type.Any({
          description: 'The source Amazon Web Services Region from where the data is aggregated.',
        }),
      ]),
    ),
  },
  {
    ref: 'AggregateComplianceByConformancePack',
    description:
      '<p>Provides aggregate compliance of the conformance pack. Indicates whether a conformance pack is compliant based on the name of the conformance pack, account ID, and region.</p> <p>A conformance pack is compliant if all of the rules in a conformance packs are compliant. It is noncompliant if any of the rules are not compliant. The compliance status of a conformance pack is INSUFFICIENT_DATA only if all rules within a conformance pack cannot be evaluated due to insufficient data. If some of the rules in a conformance pack are compliant but the compliance status of other rules in that same conformance pack is INSUFFICIENT_DATA, the conformance pack shows compliant.</p>',
  },
)

export type AggregateComplianceByConformancePack = Static<
  typeof AggregateComplianceByConformancePackSchema
>

export const AggregateComplianceByConformancePackListSchema = Type.Array(
  AggregateComplianceByConformancePackSchema,
  { ref: 'AggregateComplianceByConformancePackList' },
)

export type AggregateComplianceByConformancePackList = Static<
  typeof AggregateComplianceByConformancePackListSchema
>

export const DescribeAggregateComplianceByConformancePacksResponseSchema = Type.Object(
  {
    AggregateComplianceByConformancePacks: Type.Optional(
      Type.Intersect([
        AggregateComplianceByConformancePackListSchema,
        Type.Any({
          description: 'Returns the <code>AggregateComplianceByConformancePack</code> object.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAggregateComplianceByConformancePacksResponse' },
)

export type DescribeAggregateComplianceByConformancePacksResponse = Static<
  typeof DescribeAggregateComplianceByConformancePacksResponseSchema
>

export const AggregateConformancePackComplianceFiltersSchema = Type.Object(
  {
    ConformancePackName: Type.Optional(
      Type.Intersect([
        ConformancePackNameSchema,
        Type.Any({ description: 'The name of the conformance pack.' }),
      ]),
    ),
    ComplianceType: Type.Optional(
      Type.Intersect([
        ConformancePackComplianceTypeSchema,
        Type.Any({ description: 'The compliance status of the conformance pack.' }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The 12-digit Amazon Web Services account ID of the source account.',
        }),
      ]),
    ),
    AwsRegion: Type.Optional(
      Type.Intersect([
        AwsRegionSchema,
        Type.Any({
          description: 'The source Amazon Web Services Region from where the data is aggregated.',
        }),
      ]),
    ),
  },
  {
    ref: 'AggregateConformancePackComplianceFilters',
    description:
      'Filters the conformance packs based on an account ID, region, compliance type, and the name of the conformance pack.',
  },
)

export type AggregateConformancePackComplianceFilters = Static<
  typeof AggregateConformancePackComplianceFiltersSchema
>

export const LimitSchema = Type.Integer({ ref: 'Limit', minimum: 0, maximum: 100 })

export type Limit = Static<typeof LimitSchema>

export const DescribeAggregateComplianceByConformancePacksRequestSchema = Type.Object(
  {
    ConfigurationAggregatorName: Type.Intersect([
      ConfigurationAggregatorNameSchema,
      Type.Any({ description: 'The name of the configuration aggregator.' }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        AggregateConformancePackComplianceFiltersSchema,
        Type.Any({
          description:
            'Filters the result by <code>AggregateConformancePackComplianceFilters</code> object.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of conformance packs compliance details returned on each page. The default is maximum. If you specify 0, Config uses the default. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAggregateComplianceByConformancePacksRequest' },
)

export type DescribeAggregateComplianceByConformancePacksRequest = Static<
  typeof DescribeAggregateComplianceByConformancePacksRequestSchema
>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const AggregationAuthorizationSchema = Type.Object(
  {
    AggregationAuthorizationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the aggregation object.' }),
      ]),
    ),
    AuthorizedAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The 12-digit account ID of the account authorized to aggregate data.',
        }),
      ]),
    ),
    AuthorizedAwsRegion: Type.Optional(
      Type.Intersect([
        AwsRegionSchema,
        Type.Any({ description: 'The region authorized to collect aggregated data.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time stamp when the aggregation authorization was created.' }),
      ]),
    ),
  },
  {
    ref: 'AggregationAuthorization',
    description:
      'An object that represents the authorizations granted to aggregator accounts and regions.',
  },
)

export type AggregationAuthorization = Static<typeof AggregationAuthorizationSchema>

export const AggregationAuthorizationListSchema = Type.Array(AggregationAuthorizationSchema, {
  ref: 'AggregationAuthorizationList',
})

export type AggregationAuthorizationList = Static<typeof AggregationAuthorizationListSchema>

export const DescribeAggregationAuthorizationsResponseSchema = Type.Object(
  {
    AggregationAuthorizations: Type.Optional(
      Type.Intersect([
        AggregationAuthorizationListSchema,
        Type.Any({
          description:
            'Returns a list of authorizations granted to various aggregator accounts and regions.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAggregationAuthorizationsResponse' },
)

export type DescribeAggregationAuthorizationsResponse = Static<
  typeof DescribeAggregationAuthorizationsResponseSchema
>

export const DescribeAggregationAuthorizationsRequestSchema = Type.Object(
  {
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of AggregationAuthorizations returned on each page. The default is maximum. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAggregationAuthorizationsRequest' },
)

export type DescribeAggregationAuthorizationsRequest = Static<
  typeof DescribeAggregationAuthorizationsRequestSchema
>

export const ComplianceByConfigRuleSchema = Type.Object(
  {
    ConfigRuleName: Type.Optional(
      Type.Intersect([
        StringWithCharLimit64Schema,
        Type.Any({ description: 'The name of the Config rule.' }),
      ]),
    ),
    Compliance: Type.Optional(
      Type.Intersect([
        ComplianceSchema,
        Type.Any({ description: 'Indicates whether the Config rule is compliant.' }),
      ]),
    ),
  },
  {
    ref: 'ComplianceByConfigRule',
    description:
      'Indicates whether an Config rule is compliant. A rule is compliant if all of the resources that the rule evaluated comply with it. A rule is noncompliant if any of these resources do not comply.',
  },
)

export type ComplianceByConfigRule = Static<typeof ComplianceByConfigRuleSchema>

export const ComplianceByConfigRulesSchema = Type.Array(ComplianceByConfigRuleSchema, {
  ref: 'ComplianceByConfigRules',
})

export type ComplianceByConfigRules = Static<typeof ComplianceByConfigRulesSchema>

export const DescribeComplianceByConfigRuleResponseSchema = Type.Object(
  {
    ComplianceByConfigRules: Type.Optional(
      Type.Intersect([
        ComplianceByConfigRulesSchema,
        Type.Any({
          description: 'Indicates whether each of the specified Config rules is compliant.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string that you use in a subsequent request to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeComplianceByConfigRuleResponse', description: '<p/>' },
)

export type DescribeComplianceByConfigRuleResponse = Static<
  typeof DescribeComplianceByConfigRuleResponseSchema
>

export const ConfigRuleNamesSchema = Type.Array(ConfigRuleNameSchema, {
  ref: 'ConfigRuleNames',
  minItems: 0,
  maxItems: 25,
})

export type ConfigRuleNames = Static<typeof ConfigRuleNamesSchema>

export const ComplianceTypesSchema = Type.Array(ComplianceTypeSchema, {
  ref: 'ComplianceTypes',
  minItems: 0,
  maxItems: 3,
})

export type ComplianceTypes = Static<typeof ComplianceTypesSchema>

export const DescribeComplianceByConfigRuleRequestSchema = Type.Object(
  {
    ConfigRuleNames: Type.Optional(
      Type.Intersect([
        ConfigRuleNamesSchema,
        Type.Any({
          description: 'Specify one or more Config rule names to filter the results by rule.',
        }),
      ]),
    ),
    ComplianceTypes: Type.Optional(
      Type.Intersect([
        ComplianceTypesSchema,
        Type.Any({ description: 'Filters the results by compliance.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeComplianceByConfigRuleRequest', description: '<p/>' },
)

export type DescribeComplianceByConfigRuleRequest = Static<
  typeof DescribeComplianceByConfigRuleRequestSchema
>

export const BaseResourceIdSchema = Type.String({
  ref: 'BaseResourceId',
  minLength: 1,
  maxLength: 768,
})

export type BaseResourceId = Static<typeof BaseResourceIdSchema>

export const ComplianceByResourceSchema = Type.Object(
  {
    ResourceType: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description: 'The type of the Amazon Web Services resource that was evaluated.',
        }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        BaseResourceIdSchema,
        Type.Any({ description: 'The ID of the Amazon Web Services resource that was evaluated.' }),
      ]),
    ),
    Compliance: Type.Optional(
      Type.Intersect([
        ComplianceSchema,
        Type.Any({
          description:
            'Indicates whether the Amazon Web Services resource complies with all of the Config rules that evaluated it.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComplianceByResource',
    description:
      'Indicates whether an Amazon Web Services resource that is evaluated according to one or more Config rules is compliant. A resource is compliant if it complies with all of the rules that evaluate it. A resource is noncompliant if it does not comply with one or more of these rules.',
  },
)

export type ComplianceByResource = Static<typeof ComplianceByResourceSchema>

export const ComplianceByResourcesSchema = Type.Array(ComplianceByResourceSchema, {
  ref: 'ComplianceByResources',
})

export type ComplianceByResources = Static<typeof ComplianceByResourcesSchema>

export const DescribeComplianceByResourceResponseSchema = Type.Object(
  {
    ComplianceByResources: Type.Optional(
      Type.Intersect([
        ComplianceByResourcesSchema,
        Type.Any({
          description:
            'Indicates whether the specified Amazon Web Services resource complies with all of the Config rules that evaluate it.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The string that you use in a subsequent request to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeComplianceByResourceResponse', description: '<p/>' },
)

export type DescribeComplianceByResourceResponse = Static<
  typeof DescribeComplianceByResourceResponseSchema
>

export const DescribeComplianceByResourceRequestSchema = Type.Object(
  {
    ResourceType: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            'The types of Amazon Web Services resources for which you want compliance information (for example, <code>AWS::EC2::Instance</code>). For this action, you can specify that the resource type is an Amazon Web Services account by specifying <code>AWS::::Account</code>.',
        }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        BaseResourceIdSchema,
        Type.Any({
          description:
            'The ID of the Amazon Web Services resource for which you want compliance information. You can specify only one resource ID. If you specify a resource ID, you must also specify a type for <code>ResourceType</code>.',
        }),
      ]),
    ),
    ComplianceTypes: Type.Optional(
      Type.Intersect([
        ComplianceTypesSchema,
        Type.Any({ description: 'Filters the results by compliance.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of evaluation results returned on each page. The default is 10. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeComplianceByResourceRequest', description: '<p/>' },
)

export type DescribeComplianceByResourceRequest = Static<
  typeof DescribeComplianceByResourceRequestSchema
>

export const ConfigRuleEvaluationStatusSchema = Type.Object(
  {
    ConfigRuleName: Type.Optional(
      Type.Intersect([
        ConfigRuleNameSchema,
        Type.Any({ description: 'The name of the Config rule.' }),
      ]),
    ),
    ConfigRuleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Config rule.' }),
      ]),
    ),
    ConfigRuleId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the Config rule.' })]),
    ),
    LastSuccessfulInvocationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The time that Config last successfully invoked the Config rule to evaluate your Amazon Web Services resources.',
        }),
      ]),
    ),
    LastFailedInvocationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The time that Config last failed to invoke the Config rule to evaluate your Amazon Web Services resources.',
        }),
      ]),
    ),
    LastSuccessfulEvaluationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The time that Config last successfully evaluated your Amazon Web Services resources against the rule.',
        }),
      ]),
    ),
    LastFailedEvaluationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The time that Config last failed to evaluate your Amazon Web Services resources against the rule.',
        }),
      ]),
    ),
    FirstActivatedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time that you first activated the Config rule.' }),
      ]),
    ),
    LastDeactivatedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time that you last turned off the Config rule.' }),
      ]),
    ),
    LastErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The error code that Config returned when the rule last failed.' }),
      ]),
    ),
    LastErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The error message that Config returned when the rule last failed.',
        }),
      ]),
    ),
    FirstEvaluationStarted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether Config has evaluated your resources against the rule at least once.</p> <ul> <li> <p> <code>true</code> - Config has evaluated your Amazon Web Services resources against the rule at least once.</p> </li> <li> <p> <code>false</code> - Config has not finished evaluating your Amazon Web Services resources against the rule at least once.</p> </li> </ul>',
        }),
      ]),
    ),
    LastDebugLogDeliveryStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The status of the last attempted delivery of a debug log for your Config Custom Policy rules. Either <code>Successful</code> or <code>Failed</code>.',
        }),
      ]),
    ),
    LastDebugLogDeliveryStatusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The reason Config was not able to deliver a debug log. This is for the last failed attempt to retrieve a debug log for your Config Custom Policy rules.',
        }),
      ]),
    ),
    LastDebugLogDeliveryTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The time Config last attempted to deliver a debug log for your Config Custom Policy rules.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfigRuleEvaluationStatus',
    description:
      '<p>Status information for your Config Managed rules and Config Custom Policy rules. The status includes information such as the last time the rule ran, the last time it failed, and the related error for the last failure.</p> <p>This action does not return status information about Config Custom Lambda rules.</p>',
  },
)

export type ConfigRuleEvaluationStatus = Static<typeof ConfigRuleEvaluationStatusSchema>

export const ConfigRuleEvaluationStatusListSchema = Type.Array(ConfigRuleEvaluationStatusSchema, {
  ref: 'ConfigRuleEvaluationStatusList',
})

export type ConfigRuleEvaluationStatusList = Static<typeof ConfigRuleEvaluationStatusListSchema>

export const DescribeConfigRuleEvaluationStatusResponseSchema = Type.Object(
  {
    ConfigRulesEvaluationStatus: Type.Optional(
      Type.Intersect([
        ConfigRuleEvaluationStatusListSchema,
        Type.Any({ description: 'Status information about your Config managed rules.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string that you use in a subsequent request to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConfigRuleEvaluationStatusResponse', description: '<p/>' },
)

export type DescribeConfigRuleEvaluationStatusResponse = Static<
  typeof DescribeConfigRuleEvaluationStatusResponseSchema
>

export const RuleLimitSchema = Type.Integer({ ref: 'RuleLimit', minimum: 0, maximum: 50 })

export type RuleLimit = Static<typeof RuleLimitSchema>

export const DescribeConfigRuleEvaluationStatusRequestSchema = Type.Object(
  {
    ConfigRuleNames: Type.Optional(
      Type.Intersect([
        ConfigRuleNamesSchema,
        Type.Any({
          description:
            'The name of the Config managed rules for which you want status information. If you do not specify any names, Config returns status information for all Config managed rules that you use.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        RuleLimitSchema,
        Type.Any({
          description:
            '<p>The number of rule evaluation results that you want returned.</p> <p>This parameter is required if the rule limit for your account is more than the default of 150 rules.</p> <p>For information about requesting a rule limit increase, see <a href="http://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html#limits_config">Config Limits</a> in the <i>Amazon Web Services General Reference Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConfigRuleEvaluationStatusRequest', description: '<p/>' },
)

export type DescribeConfigRuleEvaluationStatusRequest = Static<
  typeof DescribeConfigRuleEvaluationStatusRequestSchema
>

export const EmptiableStringWithCharLimit256Schema = Type.String({
  ref: 'EmptiableStringWithCharLimit256',
  minLength: 0,
  maxLength: 256,
})

export type EmptiableStringWithCharLimit256 = Static<typeof EmptiableStringWithCharLimit256Schema>

export const ComplianceResourceTypesSchema = Type.Array(StringWithCharLimit256Schema, {
  ref: 'ComplianceResourceTypes',
  minItems: 0,
  maxItems: 100,
})

export type ComplianceResourceTypes = Static<typeof ComplianceResourceTypesSchema>

export const StringWithCharLimit128Schema = Type.String({
  ref: 'StringWithCharLimit128',
  minLength: 1,
  maxLength: 128,
})

export type StringWithCharLimit128 = Static<typeof StringWithCharLimit128Schema>

export const ScopeSchema = Type.Object(
  {
    ComplianceResourceTypes: Type.Optional(
      Type.Intersect([
        ComplianceResourceTypesSchema,
        Type.Any({
          description:
            'The resource types of only those Amazon Web Services resources that you want to trigger an evaluation for the rule. You can only specify one type if you also specify a resource ID for <code>ComplianceResourceId</code>.',
        }),
      ]),
    ),
    TagKey: Type.Optional(
      Type.Intersect([
        StringWithCharLimit128Schema,
        Type.Any({
          description:
            'The tag key that is applied to only those Amazon Web Services resources that you want to trigger an evaluation for the rule.',
        }),
      ]),
    ),
    TagValue: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            'The tag value applied to only those Amazon Web Services resources that you want to trigger an evaluation for the rule. If you specify a value for <code>TagValue</code>, you must also specify a value for <code>TagKey</code>.',
        }),
      ]),
    ),
    ComplianceResourceId: Type.Optional(
      Type.Intersect([
        BaseResourceIdSchema,
        Type.Any({
          description:
            'The ID of the only Amazon Web Services resource that you want to trigger an evaluation for the rule. If you specify a resource ID, you must specify one resource type for <code>ComplianceResourceTypes</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Scope',
    description:
      'Defines which resources trigger an evaluation for an Config rule. The scope can include one or more resource types, a combination of a tag key and value, or a combination of one resource type and one resource ID. Specify a scope to constrain which resources trigger an evaluation for a rule. Otherwise, evaluations for the rule are triggered when any resource in your recording group changes in configuration.',
  },
)

export type Scope = Static<typeof ScopeSchema>

export const OwnerSchema = Type.Union(
  [Type.Literal('CUSTOM_LAMBDA'), Type.Literal('AWS'), Type.Literal('CUSTOM_POLICY')],
  { ref: 'Owner' },
)

export type Owner = Static<typeof OwnerSchema>

export const EventSourceSchema = Type.Literal('aws.config', { ref: 'EventSource' })

export type EventSource = Static<typeof EventSourceSchema>

export const MessageTypeSchema = Type.Union(
  [
    Type.Literal('ConfigurationItemChangeNotification'),
    Type.Literal('ConfigurationSnapshotDeliveryCompleted'),
    Type.Literal('ScheduledNotification'),
    Type.Literal('OversizedConfigurationItemChangeNotification'),
  ],
  { ref: 'MessageType' },
)

export type MessageType = Static<typeof MessageTypeSchema>

export const MaximumExecutionFrequencySchema = Type.Union(
  [
    Type.Literal('One_Hour'),
    Type.Literal('Three_Hours'),
    Type.Literal('Six_Hours'),
    Type.Literal('Twelve_Hours'),
    Type.Literal('TwentyFour_Hours'),
  ],
  { ref: 'MaximumExecutionFrequency' },
)

export type MaximumExecutionFrequency = Static<typeof MaximumExecutionFrequencySchema>

export const SourceDetailSchema = Type.Object(
  {
    EventSource: Type.Optional(
      Type.Intersect([
        EventSourceSchema,
        Type.Any({
          description:
            'The source of the event, such as an Amazon Web Services service, that triggers Config to evaluate your Amazon Web Services resources.',
        }),
      ]),
    ),
    MessageType: Type.Optional(
      Type.Intersect([
        MessageTypeSchema,
        Type.Any({
          description:
            '<p>The type of notification that triggers Config to run an evaluation for a rule. You can specify the following notification types:</p> <ul> <li> <p> <code>ConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers a configuration item as a result of a resource change.</p> </li> <li> <p> <code>OversizedConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers an oversized configuration item. Config may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.</p> </li> <li> <p> <code>ScheduledNotification</code> - Triggers a periodic evaluation at the frequency specified for <code>MaximumExecutionFrequency</code>.</p> </li> <li> <p> <code>ConfigurationSnapshotDeliveryCompleted</code> - Triggers a periodic evaluation when Config delivers a configuration snapshot.</p> </li> </ul> <p>If you want your custom rule to be triggered by configuration changes, specify two SourceDetail objects, one for <code>ConfigurationItemChangeNotification</code> and one for <code>OversizedConfigurationItemChangeNotification</code>.</p>',
        }),
      ]),
    ),
    MaximumExecutionFrequency: Type.Optional(
      Type.Intersect([
        MaximumExecutionFrequencySchema,
        Type.Any({
          description:
            '<p>The frequency at which you want Config to run evaluations for a custom rule with a periodic trigger. If you specify a value for <code>MaximumExecutionFrequency</code>, then <code>MessageType</code> must use the <code>ScheduledNotification</code> value.</p> <note> <p>By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the <code>MaximumExecutionFrequency</code> parameter.</p> <p>Based on the valid value you choose, Config runs evaluations once for each valid value. For example, if you choose <code>Three_Hours</code>, Config runs evaluations once every three hours. In this case, <code>Three_Hours</code> is the frequency of this rule. </p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceDetail',
    description:
      'Provides the source and the message types that trigger Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic. You can specify the parameter values for <code>SourceDetail</code> only for custom rules. ',
  },
)

export type SourceDetail = Static<typeof SourceDetailSchema>

export const SourceDetailsSchema = Type.Array(SourceDetailSchema, {
  ref: 'SourceDetails',
  minItems: 0,
  maxItems: 25,
})

export type SourceDetails = Static<typeof SourceDetailsSchema>

export const PolicyRuntimeSchema = Type.String({
  ref: 'PolicyRuntime',
  pattern: 'guard\\-2\\.x\\.x',
  minLength: 1,
  maxLength: 64,
})

export type PolicyRuntime = Static<typeof PolicyRuntimeSchema>

export const PolicyTextSchema = Type.String({ ref: 'PolicyText', minLength: 0, maxLength: 10000 })

export type PolicyText = Static<typeof PolicyTextSchema>

export const CustomPolicyDetailsSchema = Type.Object(
  {
    PolicyRuntime: Type.Intersect([
      PolicyRuntimeSchema,
      Type.Any({
        description:
          'The runtime system for your Config Custom Policy rule. Guard is a policy-as-code language that allows you to write policies that are enforced by Config Custom Policy rules. For more information about Guard, see the <a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>.',
      }),
    ]),
    PolicyText: Type.Intersect([
      PolicyTextSchema,
      Type.Any({
        description:
          'The policy definition containing the logic for your Config Custom Policy rule.',
      }),
    ]),
    EnableDebugLogDelivery: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The boolean expression for enabling debug logging for your Config Custom Policy rule. The default value is <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomPolicyDetails',
    description:
      'Provides the runtime system, policy definition, and whether debug logging enabled. You can specify the following CustomPolicyDetails parameter values only for Config Custom Policy rules.',
  },
)

export type CustomPolicyDetails = Static<typeof CustomPolicyDetailsSchema>

export const SourceSchema = Type.Object(
  {
    Owner: Type.Intersect([
      OwnerSchema,
      Type.Any({
        description:
          '<p>Indicates whether Amazon Web Services or the customer owns and manages the Config rule.</p> <p>Config Managed Rules are predefined rules owned by Amazon Web Services. For more information, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_use-managed-rules.html">Config Managed Rules</a> in the <i>Config developer guide</i>.</p> <p>Config Custom Rules are rules that you can develop either with Guard (<code>CUSTOM_POLICY</code>) or Lambda (<code>CUSTOM_LAMBDA</code>). For more information, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_develop-rules.html">Config Custom Rules </a> in the <i>Config developer guide</i>.</p>',
      }),
    ]),
    SourceIdentifier: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            '<p>For Config Managed rules, a predefined identifier from a list. For example, <code>IAM_PASSWORD_POLICY</code> is a managed rule. To reference a managed rule, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html">List of Config Managed Rules</a>.</p> <p>For Config Custom Lambda rules, the identifier is the Amazon Resource Name (ARN) of the rule\'s Lambda function, such as <code>arn:aws:lambda:us-east-2:123456789012:function:custom_rule_name</code>.</p> <p>For Config Custom Policy rules, this field will be ignored.</p>',
        }),
      ]),
    ),
    SourceDetails: Type.Optional(
      Type.Intersect([
        SourceDetailsSchema,
        Type.Any({
          description:
            '<p>Provides the source and the message types that cause Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.</p> <p>If the owner is set to <code>CUSTOM_POLICY</code>, the only acceptable values for the Config rule trigger message type are <code>ConfigurationItemChangeNotification</code> and <code>OversizedConfigurationItemChangeNotification</code>.</p>',
        }),
      ]),
    ),
    CustomPolicyDetails: Type.Optional(
      Type.Intersect([
        CustomPolicyDetailsSchema,
        Type.Any({
          description:
            'Provides the runtime system, policy definition, and whether debug logging is enabled. Required when owner is set to <code>CUSTOM_POLICY</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Source',
    description:
      'Provides the CustomPolicyDetails, the rule owner (<code>Amazon Web Services</code> for managed rules, <code>CUSTOM_POLICY</code> for Custom Policy rules, and <code>CUSTOM_LAMBDA</code> for Custom Lambda rules), the rule identifier, and the events that cause the evaluation of your Amazon Web Services resources.',
  },
)

export type Source = Static<typeof SourceSchema>

export const ConfigRuleStateSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('DELETING'),
    Type.Literal('DELETING_RESULTS'),
    Type.Literal('EVALUATING'),
  ],
  { ref: 'ConfigRuleState' },
)

export type ConfigRuleState = Static<typeof ConfigRuleStateSchema>

export const EvaluationModeSchema = Type.Union(
  [Type.Literal('DETECTIVE'), Type.Literal('PROACTIVE')],
  { ref: 'EvaluationMode' },
)

export type EvaluationMode = Static<typeof EvaluationModeSchema>

export const EvaluationModeConfigurationSchema = Type.Object(
  {
    Mode: Type.Optional(
      Type.Intersect([
        EvaluationModeSchema,
        Type.Any({
          description: 'The mode of an evaluation. The valid values are Detective or Proactive.',
        }),
      ]),
    ),
  },
  {
    ref: 'EvaluationModeConfiguration',
    description:
      'The configuration object for Config rule evaluation mode. The Supported valid values are Detective or Proactive.',
  },
)

export type EvaluationModeConfiguration = Static<typeof EvaluationModeConfigurationSchema>

export const EvaluationModesSchema = Type.Array(EvaluationModeConfigurationSchema, {
  ref: 'EvaluationModes',
})

export type EvaluationModes = Static<typeof EvaluationModesSchema>

export const ConfigRuleSchema = Type.Object(
  {
    ConfigRuleName: Type.Optional(
      Type.Intersect([
        ConfigRuleNameSchema,
        Type.Any({
          description:
            'The name that you assign to the Config rule. The name is required if you are adding a new rule.',
        }),
      ]),
    ),
    ConfigRuleArn: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Config rule.' }),
      ]),
    ),
    ConfigRuleId: Type.Optional(
      Type.Intersect([
        StringWithCharLimit64Schema,
        Type.Any({ description: 'The ID of the Config rule.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        EmptiableStringWithCharLimit256Schema,
        Type.Any({ description: 'The description that you provide for the Config rule.' }),
      ]),
    ),
    Scope: Type.Optional(
      Type.Intersect([
        ScopeSchema,
        Type.Any({
          description:
            '<p>Defines which resources can trigger an evaluation for the rule. The scope can include one or more resource types, a combination of one resource type and one resource ID, or a combination of a tag key and value. Specify a scope to constrain the resources that can trigger an evaluation for the rule. If you do not specify a scope, evaluations are triggered when any resource in the recording group changes.</p> <note> <p>The scope can be empty. </p> </note>',
        }),
      ]),
    ),
    Source: Type.Intersect([
      SourceSchema,
      Type.Any({
        description:
          'Provides the rule owner (<code>Amazon Web Services</code> for managed rules, <code>CUSTOM_POLICY</code> for Custom Policy rules, and <code>CUSTOM_LAMBDA</code> for Custom Lambda rules), the rule identifier, and the notifications that cause the function to evaluate your Amazon Web Services resources.',
      }),
    ]),
    InputParameters: Type.Optional(
      Type.Intersect([
        StringWithCharLimit1024Schema,
        Type.Any({
          description:
            'A string, in JSON format, that is passed to the Config rule Lambda function.',
        }),
      ]),
    ),
    MaximumExecutionFrequency: Type.Optional(
      Type.Intersect([
        MaximumExecutionFrequencySchema,
        Type.Any({
          description:
            '<p>The maximum frequency with which Config runs evaluations for a rule. You can specify a value for <code>MaximumExecutionFrequency</code> when:</p> <ul> <li> <p>This is for an Config managed rule that is triggered at a periodic frequency.</p> </li> <li> <p>Your custom rule is triggered when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.</p> </li> </ul> <note> <p>By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the <code>MaximumExecutionFrequency</code> parameter.</p> </note>',
        }),
      ]),
    ),
    ConfigRuleState: Type.Optional(
      Type.Intersect([
        ConfigRuleStateSchema,
        Type.Any({
          description:
            '<p>Indicates whether the Config rule is active or is currently being deleted by Config. It can also indicate the evaluation status for the Config rule.</p> <p>Config sets the state of the rule to <code>EVALUATING</code> temporarily after you use the <code>StartConfigRulesEvaluation</code> request to evaluate your resources against the Config rule.</p> <p>Config sets the state of the rule to <code>DELETING_RESULTS</code> temporarily after you use the <code>DeleteEvaluationResults</code> request to delete the current evaluation results for the Config rule.</p> <p>Config temporarily sets the state of a rule to <code>DELETING</code> after you use the <code>DeleteConfigRule</code> request to delete the rule. After Config deletes the rule, the rule and all of its evaluations are erased and are no longer available.</p>',
        }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            '<p>Service principal name of the service that created the rule.</p> <note> <p>The field is populated only if the service-linked rule is created by a service. The field is empty if you create your own rule.</p> </note>',
        }),
      ]),
    ),
    EvaluationModes: Type.Optional(
      Type.Intersect([
        EvaluationModesSchema,
        Type.Any({
          description:
            'The modes the Config rule can be evaluated in. The valid values are distinct objects. By default, the value is Detective evaluation mode only.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfigRule',
    description:
      '<p>Config rules evaluate the configuration settings of your Amazon Web Services resources. A rule can run when Config detects a configuration change to an Amazon Web Services resource or at a periodic frequency that you choose (for example, every 24 hours). There are two types of rules: <i>Config Managed Rules</i> and <i>Config Custom Rules</i>.</p> <p>Config Managed Rules are predefined, customizable rules created by Config. For a list of managed rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html">List of Config Managed Rules</a>.</p> <p>Config Custom Rules are rules that you create from scratch. There are two ways to create Config custom rules: with Lambda functions (<a href="https://docs.aws.amazon.com/config/latest/developerguide/gettingstarted-concepts.html#gettingstarted-concepts-function"> Lambda Developer Guide</a>) and with Guard (<a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>), a policy-as-code language. Config custom rules created with Lambda are called <i>Config Custom Lambda Rules</i> and Config custom rules created with Guard are called <i>Config Custom Policy Rules</i>.</p> <p>For more information about developing and using Config rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config.html">Evaluating Resource with Config Rules</a> in the <i>Config Developer Guide</i>.</p> <note> <p>You can use the Amazon Web Services CLI and Amazon Web Services SDKs if you want to create a rule that triggers evaluations for your resources when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.</p> </note>',
  },
)

export type ConfigRule = Static<typeof ConfigRuleSchema>

export const ConfigRulesSchema = Type.Array(ConfigRuleSchema, { ref: 'ConfigRules' })

export type ConfigRules = Static<typeof ConfigRulesSchema>

export const DescribeConfigRulesResponseSchema = Type.Object(
  {
    ConfigRules: Type.Optional(
      Type.Intersect([
        ConfigRulesSchema,
        Type.Any({ description: 'The details about your Config rules.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string that you use in a subsequent request to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConfigRulesResponse', description: '<p/>' },
)

export type DescribeConfigRulesResponse = Static<typeof DescribeConfigRulesResponseSchema>

export const DescribeConfigRulesFiltersSchema = Type.Object(
  {
    EvaluationMode: Type.Optional(
      Type.Intersect([
        EvaluationModeSchema,
        Type.Any({
          description: 'The mode of an evaluation. The valid values are Detective or Proactive.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeConfigRulesFilters',
    description:
      'Returns a filtered list of Detective or Proactive Config rules. By default, if the filter is not defined, this API returns an unfiltered list. For more information on Detective or Proactive Config rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config-rules.html"> <b>Evaluation Mode</b> </a> in the Config Developer Guide.',
  },
)

export type DescribeConfigRulesFilters = Static<typeof DescribeConfigRulesFiltersSchema>

export const DescribeConfigRulesRequestSchema = Type.Object(
  {
    ConfigRuleNames: Type.Optional(
      Type.Intersect([
        ConfigRuleNamesSchema,
        Type.Any({
          description:
            'The names of the Config rules for which you want details. If you do not specify any names, Config returns details for all your rules.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        DescribeConfigRulesFiltersSchema,
        Type.Any({
          description:
            'Returns a list of Detective or Proactive Config rules. By default, this API returns an unfiltered list. For more information on Detective or Proactive Config rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config-rules.html"> <b>Evaluation Mode</b> </a> in the Config Developer Guide.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConfigRulesRequest', description: '<p/>' },
)

export type DescribeConfigRulesRequest = Static<typeof DescribeConfigRulesRequestSchema>

export const AggregatedSourceTypeSchema = Type.Union(
  [Type.Literal('ACCOUNT'), Type.Literal('ORGANIZATION')],
  { ref: 'AggregatedSourceType' },
)

export type AggregatedSourceType = Static<typeof AggregatedSourceTypeSchema>

export const AggregatedSourceStatusTypeSchema = Type.Union(
  [Type.Literal('FAILED'), Type.Literal('SUCCEEDED'), Type.Literal('OUTDATED')],
  { ref: 'AggregatedSourceStatusType' },
)

export type AggregatedSourceStatusType = Static<typeof AggregatedSourceStatusTypeSchema>

export const AggregatedSourceStatusSchema = Type.Object(
  {
    SourceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The source account ID or an organization.' }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        AggregatedSourceTypeSchema,
        Type.Any({ description: 'The source account or an organization.' }),
      ]),
    ),
    AwsRegion: Type.Optional(
      Type.Intersect([
        AwsRegionSchema,
        Type.Any({ description: 'The region authorized to collect aggregated data.' }),
      ]),
    ),
    LastUpdateStatus: Type.Optional(
      Type.Intersect([
        AggregatedSourceStatusTypeSchema,
        Type.Any({
          description:
            '<p>Filters the last updated status type.</p> <ul> <li> <p>Valid value FAILED indicates errors while moving data.</p> </li> <li> <p>Valid value SUCCEEDED indicates the data was successfully moved.</p> </li> <li> <p>Valid value OUTDATED indicates the data is not the most recent.</p> </li> </ul>',
        }),
      ]),
    ),
    LastUpdateTime: Type.Optional(
      Type.Intersect([DateSchema, Type.Any({ description: 'The time of the last update.' })]),
    ),
    LastErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The error code that Config returned when the source account aggregation last failed.',
        }),
      ]),
    ),
    LastErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The message indicating that the source account aggregation failed due to an error.',
        }),
      ]),
    ),
  },
  {
    ref: 'AggregatedSourceStatus',
    description: 'The current sync status between the source and the aggregator account.',
  },
)

export type AggregatedSourceStatus = Static<typeof AggregatedSourceStatusSchema>

export const AggregatedSourceStatusListSchema = Type.Array(AggregatedSourceStatusSchema, {
  ref: 'AggregatedSourceStatusList',
})

export type AggregatedSourceStatusList = Static<typeof AggregatedSourceStatusListSchema>

export const DescribeConfigurationAggregatorSourcesStatusResponseSchema = Type.Object(
  {
    AggregatedSourceStatusList: Type.Optional(
      Type.Intersect([
        AggregatedSourceStatusListSchema,
        Type.Any({ description: 'Returns an AggregatedSourceStatus object. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConfigurationAggregatorSourcesStatusResponse' },
)

export type DescribeConfigurationAggregatorSourcesStatusResponse = Static<
  typeof DescribeConfigurationAggregatorSourcesStatusResponseSchema
>

export const AggregatedSourceStatusTypeListSchema = Type.Array(AggregatedSourceStatusTypeSchema, {
  ref: 'AggregatedSourceStatusTypeList',
  minItems: 1,
})

export type AggregatedSourceStatusTypeList = Static<typeof AggregatedSourceStatusTypeListSchema>

export const DescribeConfigurationAggregatorSourcesStatusRequestSchema = Type.Object(
  {
    ConfigurationAggregatorName: Type.Intersect([
      ConfigurationAggregatorNameSchema,
      Type.Any({ description: 'The name of the configuration aggregator.' }),
    ]),
    UpdateStatus: Type.Optional(
      Type.Intersect([
        AggregatedSourceStatusTypeListSchema,
        Type.Any({
          description:
            '<p>Filters the status type.</p> <ul> <li> <p>Valid value FAILED indicates errors while moving data.</p> </li> <li> <p>Valid value SUCCEEDED indicates the data was successfully moved.</p> </li> <li> <p>Valid value OUTDATED indicates the data is not the most recent.</p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of AggregatorSourceStatus returned on each page. The default is maximum. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConfigurationAggregatorSourcesStatusRequest' },
)

export type DescribeConfigurationAggregatorSourcesStatusRequest = Static<
  typeof DescribeConfigurationAggregatorSourcesStatusRequestSchema
>

export const ConfigurationAggregatorArnSchema = Type.String({
  ref: 'ConfigurationAggregatorArn',
  pattern:
    'arn:aws[a-z\\-]*:config:[a-z\\-\\d]+:\\d+:config-aggregator/config-aggregator-[a-z\\d]+',
})

export type ConfigurationAggregatorArn = Static<typeof ConfigurationAggregatorArnSchema>

export const AccountAggregationSourceAccountListSchema = Type.Array(AccountIdSchema, {
  ref: 'AccountAggregationSourceAccountList',
  minItems: 1,
})

export type AccountAggregationSourceAccountList = Static<
  typeof AccountAggregationSourceAccountListSchema
>

export const AggregatorRegionListSchema = Type.Array(StringSchema, {
  ref: 'AggregatorRegionList',
  minItems: 1,
})

export type AggregatorRegionList = Static<typeof AggregatorRegionListSchema>

export const AccountAggregationSourceSchema = Type.Object(
  {
    AccountIds: Type.Intersect([
      AccountAggregationSourceAccountListSchema,
      Type.Any({ description: 'The 12-digit account ID of the account being aggregated. ' }),
    ]),
    AllAwsRegions: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'If true, aggregate existing Config regions and future regions.' }),
      ]),
    ),
    AwsRegions: Type.Optional(
      Type.Intersect([
        AggregatorRegionListSchema,
        Type.Any({ description: 'The source regions being aggregated.' }),
      ]),
    ),
  },
  { ref: 'AccountAggregationSource', description: 'A collection of accounts and regions.' },
)

export type AccountAggregationSource = Static<typeof AccountAggregationSourceSchema>

export const AccountAggregationSourceListSchema = Type.Array(AccountAggregationSourceSchema, {
  ref: 'AccountAggregationSourceList',
  minItems: 0,
  maxItems: 1,
})

export type AccountAggregationSourceList = Static<typeof AccountAggregationSourceListSchema>

export const OrganizationAggregationSourceSchema = Type.Object(
  {
    RoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'ARN of the IAM role used to retrieve Amazon Web Services Organization details associated with the aggregator account.',
      }),
    ]),
    AwsRegions: Type.Optional(
      Type.Intersect([
        AggregatorRegionListSchema,
        Type.Any({ description: 'The source regions being aggregated.' }),
      ]),
    ),
    AllAwsRegions: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'If true, aggregate existing Config regions and future regions.' }),
      ]),
    ),
  },
  {
    ref: 'OrganizationAggregationSource',
    description:
      'This object contains regions to set up the aggregator and an IAM role to retrieve organization details.',
  },
)

export type OrganizationAggregationSource = Static<typeof OrganizationAggregationSourceSchema>

export const ConfigurationAggregatorSchema = Type.Object(
  {
    ConfigurationAggregatorName: Type.Optional(
      Type.Intersect([
        ConfigurationAggregatorNameSchema,
        Type.Any({ description: 'The name of the aggregator.' }),
      ]),
    ),
    ConfigurationAggregatorArn: Type.Optional(
      Type.Intersect([
        ConfigurationAggregatorArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the aggregator.' }),
      ]),
    ),
    AccountAggregationSources: Type.Optional(
      Type.Intersect([
        AccountAggregationSourceListSchema,
        Type.Any({
          description: 'Provides a list of source accounts and regions to be aggregated.',
        }),
      ]),
    ),
    OrganizationAggregationSource: Type.Optional(
      Type.Intersect([
        OrganizationAggregationSourceSchema,
        Type.Any({ description: 'Provides an organization and list of regions to be aggregated.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time stamp when the configuration aggregator was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([DateSchema, Type.Any({ description: 'The time of the last update.' })]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description: 'Amazon Web Services service that created the configuration aggregator.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfigurationAggregator',
    description:
      'The details about the configuration aggregator, including information about source accounts, regions, and metadata of the aggregator. ',
  },
)

export type ConfigurationAggregator = Static<typeof ConfigurationAggregatorSchema>

export const ConfigurationAggregatorListSchema = Type.Array(ConfigurationAggregatorSchema, {
  ref: 'ConfigurationAggregatorList',
})

export type ConfigurationAggregatorList = Static<typeof ConfigurationAggregatorListSchema>

export const DescribeConfigurationAggregatorsResponseSchema = Type.Object(
  {
    ConfigurationAggregators: Type.Optional(
      Type.Intersect([
        ConfigurationAggregatorListSchema,
        Type.Any({ description: 'Returns a ConfigurationAggregators object.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConfigurationAggregatorsResponse' },
)

export type DescribeConfigurationAggregatorsResponse = Static<
  typeof DescribeConfigurationAggregatorsResponseSchema
>

export const ConfigurationAggregatorNameListSchema = Type.Array(ConfigurationAggregatorNameSchema, {
  ref: 'ConfigurationAggregatorNameList',
  minItems: 0,
  maxItems: 10,
})

export type ConfigurationAggregatorNameList = Static<typeof ConfigurationAggregatorNameListSchema>

export const DescribeConfigurationAggregatorsRequestSchema = Type.Object(
  {
    ConfigurationAggregatorNames: Type.Optional(
      Type.Intersect([
        ConfigurationAggregatorNameListSchema,
        Type.Any({ description: 'The name of the configuration aggregators.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of configuration aggregators returned on each page. The default is maximum. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConfigurationAggregatorsRequest' },
)

export type DescribeConfigurationAggregatorsRequest = Static<
  typeof DescribeConfigurationAggregatorsRequestSchema
>

export const RecorderStatusSchema = Type.Union(
  [Type.Literal('Pending'), Type.Literal('Success'), Type.Literal('Failure')],
  { ref: 'RecorderStatus' },
)

export type RecorderStatus = Static<typeof RecorderStatusSchema>

export const ConfigurationRecorderStatusSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the configuration recorder.' }),
      ]),
    ),
    lastStartTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time the recorder was last started.' }),
      ]),
    ),
    lastStopTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time the recorder was last stopped.' }),
      ]),
    ),
    recording: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether or not the recorder is currently recording.' }),
      ]),
    ),
    lastStatus: Type.Optional(
      Type.Intersect([
        RecorderStatusSchema,
        Type.Any({
          description: 'The status of the latest recording event processed by the recorder.',
        }),
      ]),
    ),
    lastErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The latest error code from when the recorder last failed.' }),
      ]),
    ),
    lastErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The latest error message from when the recorder last failed.' }),
      ]),
    ),
    lastStatusChangeTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The time of the latest change in status of an recording event processed by the recorder.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfigurationRecorderStatus',
    description:
      '<p>The current status of the configuration recorder.</p> <note> <p>For a detailed status of recording events over time, add your Config events to CloudWatch metrics and use CloudWatch metrics.</p> </note>',
  },
)

export type ConfigurationRecorderStatus = Static<typeof ConfigurationRecorderStatusSchema>

export const ConfigurationRecorderStatusListSchema = Type.Array(ConfigurationRecorderStatusSchema, {
  ref: 'ConfigurationRecorderStatusList',
})

export type ConfigurationRecorderStatusList = Static<typeof ConfigurationRecorderStatusListSchema>

export const DescribeConfigurationRecorderStatusResponseSchema = Type.Object(
  {
    ConfigurationRecordersStatus: Type.Optional(
      Type.Intersect([
        ConfigurationRecorderStatusListSchema,
        Type.Any({ description: 'A list that contains status of the specified recorders.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeConfigurationRecorderStatusResponse',
    description:
      'The output for the <a>DescribeConfigurationRecorderStatus</a> action, in JSON format.',
  },
)

export type DescribeConfigurationRecorderStatusResponse = Static<
  typeof DescribeConfigurationRecorderStatusResponseSchema
>

export const ConfigurationRecorderNameListSchema = Type.Array(RecorderNameSchema, {
  ref: 'ConfigurationRecorderNameList',
})

export type ConfigurationRecorderNameList = Static<typeof ConfigurationRecorderNameListSchema>

export const DescribeConfigurationRecorderStatusRequestSchema = Type.Object(
  {
    ConfigurationRecorderNames: Type.Optional(
      Type.Intersect([
        ConfigurationRecorderNameListSchema,
        Type.Any({
          description:
            'The name(s) of the configuration recorder. If the name is not specified, the action returns the current status of all the configuration recorders associated with the account.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeConfigurationRecorderStatusRequest',
    description: 'The input for the <a>DescribeConfigurationRecorderStatus</a> action.',
  },
)

export type DescribeConfigurationRecorderStatusRequest = Static<
  typeof DescribeConfigurationRecorderStatusRequestSchema
>

export const AllSupportedSchema = Type.Boolean({ ref: 'AllSupported' })

export type AllSupported = Static<typeof AllSupportedSchema>

export const IncludeGlobalResourceTypesSchema = Type.Boolean({ ref: 'IncludeGlobalResourceTypes' })

export type IncludeGlobalResourceTypes = Static<typeof IncludeGlobalResourceTypesSchema>

export const ResourceTypeListSchema = Type.Array(ResourceTypeSchema, { ref: 'ResourceTypeList' })

export type ResourceTypeList = Static<typeof ResourceTypeListSchema>

export const RecordingGroupSchema = Type.Object(
  {
    allSupported: Type.Optional(
      Type.Intersect([
        AllSupportedSchema,
        Type.Any({
          description:
            '<p>Specifies whether Config records configuration changes for every supported type of regional resource.</p> <p>If you set this option to <code>true</code>, when Config adds support for a new type of regional resource, it starts recording resources of that type automatically.</p> <p>If you set this option to <code>true</code>, you cannot enumerate a list of <code>resourceTypes</code>.</p>',
        }),
      ]),
    ),
    includeGlobalResourceTypes: Type.Optional(
      Type.Intersect([
        IncludeGlobalResourceTypesSchema,
        Type.Any({
          description:
            '<p>Specifies whether Config includes all supported types of global resources (for example, IAM resources) with the resources that it records.</p> <p>Before you can set this option to <code>true</code>, you must set the <code>allSupported</code> option to <code>true</code>.</p> <p>If you set this option to <code>true</code>, when Config adds support for a new type of global resource, it starts recording resources of that type automatically.</p> <p>The configuration details for any global resource are the same in all regions. To prevent duplicate configuration items, you should consider customizing Config in only one region to record global resources.</p>',
        }),
      ]),
    ),
    resourceTypes: Type.Optional(
      Type.Intersect([
        ResourceTypeListSchema,
        Type.Any({
          description:
            '<p>A comma-separated list that specifies the types of Amazon Web Services resources for which Config records configuration changes (for example, <code>AWS::EC2::Instance</code> or <code>AWS::CloudTrail::Trail</code>).</p> <p>To record all configuration changes, you must set the <code>allSupported</code> option to <code>true</code>.</p> <p>If you set the <code>AllSupported</code> option to false and populate the <code>ResourceTypes</code> option with values, when Config adds support for a new type of resource, it will not record resources of that type unless you manually add that type to your recording group.</p> <p>For a list of valid <code>resourceTypes</code> values, see the <b>resourceType Value</b> column in <a href="https://docs.aws.amazon.com/config/latest/developerguide/resource-config-reference.html#supported-resources">Supported Amazon Web Services resource Types</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'RecordingGroup',
    description:
      '<p>Specifies which Amazon Web Services resource types Config records for configuration changes. In the recording group, you specify whether you want to record all supported resource types or only specific types of resources.</p> <p>By default, Config records the configuration changes for all supported types of <i>regional resources</i> that Config discovers in the region in which it is running. Regional resources are tied to a region and can be used only in that region. Examples of regional resources are EC2 instances and EBS volumes.</p> <p>You can also have Config record supported types of <i>global resources</i>. Global resources are not tied to a specific region and can be used in all regions. The global resource types that Config supports include IAM users, groups, roles, and customer managed policies.</p> <important> <p>Global resource types onboarded to Config recording after February 2022 will only be recorded in the service\'s home region for the commercial partition and Amazon Web Services GovCloud (US) West for the GovCloud partition. You can view the Configuration Items for these new global resource types only in their home region and Amazon Web Services GovCloud (US) West.</p> <p>Supported global resource types onboarded before February 2022 such as <code>AWS::IAM::Group</code>, <code>AWS::IAM::Policy</code>, <code>AWS::IAM::Role</code>, <code>AWS::IAM::User</code> remain unchanged, and they will continue to deliver Configuration Items in all supported regions in Config. The change will only affect new global resource types onboarded after February 2022.</p> <p>To record global resource types onboarded after February 2022, enable All Supported Resource Types in the home region of the global resource type you want to record.</p> </important> <p>If you don\'t want Config to record all resources, you can specify which types of resources it will record with the <code>resourceTypes</code> parameter.</p> <p>For a list of supported resource types, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/resource-config-reference.html#supported-resources">Supported Resource Types</a>.</p> <p>For more information and a table of the Home Regions for Global Resource Types Onboarded after February 2022, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/select-resources.html">Selecting Which Resources Config Records</a>.</p>',
  },
)

export type RecordingGroup = Static<typeof RecordingGroupSchema>

export const ConfigurationRecorderSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        RecorderNameSchema,
        Type.Any({
          description:
            'The name of the recorder. By default, Config automatically assigns the name "default" when creating the configuration recorder. You cannot change the assigned name.',
        }),
      ]),
    ),
    roleARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Amazon Resource Name (ARN) of the IAM role used to describe the Amazon Web Services resources associated with the account.</p> <note> <p>While the API model does not require this field, the server will reject a request without a defined roleARN for the configuration recorder.</p> </note>',
        }),
      ]),
    ),
    recordingGroup: Type.Optional(
      Type.Intersect([
        RecordingGroupSchema,
        Type.Any({
          description:
            'Specifies the types of Amazon Web Services resources for which Config records configuration changes.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfigurationRecorder',
    description:
      'An object that represents the recording of configuration changes of an Amazon Web Services resource.',
  },
)

export type ConfigurationRecorder = Static<typeof ConfigurationRecorderSchema>

export const ConfigurationRecorderListSchema = Type.Array(ConfigurationRecorderSchema, {
  ref: 'ConfigurationRecorderList',
})

export type ConfigurationRecorderList = Static<typeof ConfigurationRecorderListSchema>

export const DescribeConfigurationRecordersResponseSchema = Type.Object(
  {
    ConfigurationRecorders: Type.Optional(
      Type.Intersect([
        ConfigurationRecorderListSchema,
        Type.Any({
          description:
            'A list that contains the descriptions of the specified configuration recorders.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeConfigurationRecordersResponse',
    description: 'The output for the <a>DescribeConfigurationRecorders</a> action.',
  },
)

export type DescribeConfigurationRecordersResponse = Static<
  typeof DescribeConfigurationRecordersResponseSchema
>

export const DescribeConfigurationRecordersRequestSchema = Type.Object(
  {
    ConfigurationRecorderNames: Type.Optional(
      Type.Intersect([
        ConfigurationRecorderNameListSchema,
        Type.Any({ description: 'A list of configuration recorder names.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeConfigurationRecordersRequest',
    description: 'The input for the <a>DescribeConfigurationRecorders</a> action.',
  },
)

export type DescribeConfigurationRecordersRequest = Static<
  typeof DescribeConfigurationRecordersRequestSchema
>

export const ControlsListSchema = Type.Array(StringWithCharLimit128Schema, {
  ref: 'ControlsList',
  minItems: 0,
  maxItems: 20,
})

export type ControlsList = Static<typeof ControlsListSchema>

export const ConformancePackRuleComplianceSchema = Type.Object(
  {
    ConfigRuleName: Type.Optional(
      Type.Intersect([ConfigRuleNameSchema, Type.Any({ description: 'Name of the Config rule.' })]),
    ),
    ComplianceType: Type.Optional(
      Type.Intersect([
        ConformancePackComplianceTypeSchema,
        Type.Any({ description: 'Compliance of the Config rule.' }),
      ]),
    ),
    Controls: Type.Optional(
      Type.Intersect([
        ControlsListSchema,
        Type.Any({
          description:
            'Controls for the conformance pack. A control is a process to prevent or detect problems while meeting objectives. A control can align with a specific compliance regime or map to internal controls defined by an organization.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConformancePackRuleCompliance',
    description:
      'Compliance information of one or more Config rules within a conformance pack. You can filter using Config rule names and compliance types.',
  },
)

export type ConformancePackRuleCompliance = Static<typeof ConformancePackRuleComplianceSchema>

export const ConformancePackRuleComplianceListSchema = Type.Array(
  ConformancePackRuleComplianceSchema,
  { ref: 'ConformancePackRuleComplianceList', minItems: 0, maxItems: 1000 },
)

export type ConformancePackRuleComplianceList = Static<
  typeof ConformancePackRuleComplianceListSchema
>

export const DescribeConformancePackComplianceResponseSchema = Type.Object(
  {
    ConformancePackName: Type.Intersect([
      ConformancePackNameSchema,
      Type.Any({ description: 'Name of the conformance pack.' }),
    ]),
    ConformancePackRuleComplianceList: Type.Intersect([
      ConformancePackRuleComplianceListSchema,
      Type.Any({
        description: 'Returns a list of <code>ConformancePackRuleCompliance</code> objects.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConformancePackComplianceResponse' },
)

export type DescribeConformancePackComplianceResponse = Static<
  typeof DescribeConformancePackComplianceResponseSchema
>

export const ConformancePackConfigRuleNamesSchema = Type.Array(StringWithCharLimit64Schema, {
  ref: 'ConformancePackConfigRuleNames',
  minItems: 0,
  maxItems: 10,
})

export type ConformancePackConfigRuleNames = Static<typeof ConformancePackConfigRuleNamesSchema>

export const ConformancePackComplianceFiltersSchema = Type.Object(
  {
    ConfigRuleNames: Type.Optional(
      Type.Intersect([
        ConformancePackConfigRuleNamesSchema,
        Type.Any({ description: 'Filters the results by Config rule names.' }),
      ]),
    ),
    ComplianceType: Type.Optional(
      Type.Intersect([
        ConformancePackComplianceTypeSchema,
        Type.Any({
          description:
            '<p>Filters the results by compliance.</p> <p>The allowed values are <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. <code>INSUFFICIENT_DATA</code> is not supported.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ConformancePackComplianceFilters',
    description: 'Filters the conformance pack by compliance types and Config rule names.',
  },
)

export type ConformancePackComplianceFilters = Static<typeof ConformancePackComplianceFiltersSchema>

export const DescribeConformancePackComplianceLimitSchema = Type.Integer({
  ref: 'DescribeConformancePackComplianceLimit',
  minimum: 0,
  maximum: 1000,
})

export type DescribeConformancePackComplianceLimit = Static<
  typeof DescribeConformancePackComplianceLimitSchema
>

export const DescribeConformancePackComplianceRequestSchema = Type.Object(
  {
    ConformancePackName: Type.Intersect([
      ConformancePackNameSchema,
      Type.Any({ description: 'Name of the conformance pack.' }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        ConformancePackComplianceFiltersSchema,
        Type.Any({ description: 'A <code>ConformancePackComplianceFilters</code> object.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        DescribeConformancePackComplianceLimitSchema,
        Type.Any({
          description:
            'The maximum number of Config rules within a conformance pack are returned on each page.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConformancePackComplianceRequest' },
)

export type DescribeConformancePackComplianceRequest = Static<
  typeof DescribeConformancePackComplianceRequestSchema
>

export const NoSuchConfigRuleInConformancePackExceptionSchema = Type.Any({
  ref: 'NoSuchConfigRuleInConformancePackException',
})

export type NoSuchConfigRuleInConformancePackException = Static<
  typeof NoSuchConfigRuleInConformancePackExceptionSchema
>

export const ConformancePackIdSchema = Type.String({
  ref: 'ConformancePackId',
  minLength: 1,
  maxLength: 1024,
})

export type ConformancePackId = Static<typeof ConformancePackIdSchema>

export const ConformancePackArnSchema = Type.String({
  ref: 'ConformancePackArn',
  minLength: 1,
  maxLength: 2048,
})

export type ConformancePackArn = Static<typeof ConformancePackArnSchema>

export const ConformancePackStateSchema = Type.Union(
  [
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('CREATE_COMPLETE'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETE_FAILED'),
  ],
  { ref: 'ConformancePackState' },
)

export type ConformancePackState = Static<typeof ConformancePackStateSchema>

export const StackArnSchema = Type.String({ ref: 'StackArn', minLength: 1, maxLength: 2048 })

export type StackArn = Static<typeof StackArnSchema>

export const ConformancePackStatusReasonSchema = Type.String({
  ref: 'ConformancePackStatusReason',
  minLength: 0,
  maxLength: 2000,
})

export type ConformancePackStatusReason = Static<typeof ConformancePackStatusReasonSchema>

export const ConformancePackStatusDetailSchema = Type.Object(
  {
    ConformancePackName: Type.Intersect([
      ConformancePackNameSchema,
      Type.Any({ description: 'Name of the conformance pack.' }),
    ]),
    ConformancePackId: Type.Intersect([
      ConformancePackIdSchema,
      Type.Any({ description: 'ID of the conformance pack.' }),
    ]),
    ConformancePackArn: Type.Intersect([
      ConformancePackArnSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of comformance pack.' }),
    ]),
    ConformancePackState: Type.Intersect([
      ConformancePackStateSchema,
      Type.Any({
        description:
          '<p>Indicates deployment status of conformance pack.</p> <p>Config sets the state of the conformance pack to:</p> <ul> <li> <p>CREATE_IN_PROGRESS when a conformance pack creation is in progress for an account.</p> </li> <li> <p>CREATE_COMPLETE when a conformance pack has been successfully created in your account.</p> </li> <li> <p>CREATE_FAILED when a conformance pack creation failed in your account.</p> </li> <li> <p>DELETE_IN_PROGRESS when a conformance pack deletion is in progress. </p> </li> <li> <p>DELETE_FAILED when a conformance pack deletion failed in your account.</p> </li> </ul>',
      }),
    ]),
    StackArn: Type.Intersect([
      StackArnSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of CloudFormation stack. ' }),
    ]),
    ConformancePackStatusReason: Type.Optional(
      Type.Intersect([
        ConformancePackStatusReasonSchema,
        Type.Any({ description: 'The reason of conformance pack creation failure.' }),
      ]),
    ),
    LastUpdateRequestedTime: Type.Intersect([
      DateSchema,
      Type.Any({
        description: 'Last time when conformation pack creation and update was requested.',
      }),
    ]),
    LastUpdateCompletedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'Last time when conformation pack creation and update was successful.',
        }),
      ]),
    ),
  },
  { ref: 'ConformancePackStatusDetail', description: 'Status details of a conformance pack.' },
)

export type ConformancePackStatusDetail = Static<typeof ConformancePackStatusDetailSchema>

export const ConformancePackStatusDetailsListSchema = Type.Array(
  ConformancePackStatusDetailSchema,
  { ref: 'ConformancePackStatusDetailsList', minItems: 0, maxItems: 25 },
)

export type ConformancePackStatusDetailsList = Static<typeof ConformancePackStatusDetailsListSchema>

export const DescribeConformancePackStatusResponseSchema = Type.Object(
  {
    ConformancePackStatusDetails: Type.Optional(
      Type.Intersect([
        ConformancePackStatusDetailsListSchema,
        Type.Any({ description: 'A list of <code>ConformancePackStatusDetail</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConformancePackStatusResponse' },
)

export type DescribeConformancePackStatusResponse = Static<
  typeof DescribeConformancePackStatusResponseSchema
>

export const ConformancePackNamesListSchema = Type.Array(ConformancePackNameSchema, {
  ref: 'ConformancePackNamesList',
  minItems: 0,
  maxItems: 25,
})

export type ConformancePackNamesList = Static<typeof ConformancePackNamesListSchema>

export const PageSizeLimitSchema = Type.Integer({ ref: 'PageSizeLimit', minimum: 0, maximum: 20 })

export type PageSizeLimit = Static<typeof PageSizeLimitSchema>

export const DescribeConformancePackStatusRequestSchema = Type.Object(
  {
    ConformancePackNames: Type.Optional(
      Type.Intersect([
        ConformancePackNamesListSchema,
        Type.Any({ description: 'Comma-separated list of conformance pack names.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PageSizeLimitSchema,
        Type.Any({
          description: 'The maximum number of conformance packs status returned on each page.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConformancePackStatusRequest' },
)

export type DescribeConformancePackStatusRequest = Static<
  typeof DescribeConformancePackStatusRequestSchema
>

export const DeliveryS3BucketSchema = Type.String({
  ref: 'DeliveryS3Bucket',
  minLength: 0,
  maxLength: 63,
})

export type DeliveryS3Bucket = Static<typeof DeliveryS3BucketSchema>

export const DeliveryS3KeyPrefixSchema = Type.String({
  ref: 'DeliveryS3KeyPrefix',
  minLength: 0,
  maxLength: 1024,
})

export type DeliveryS3KeyPrefix = Static<typeof DeliveryS3KeyPrefixSchema>

export const ParameterNameSchema = Type.String({
  ref: 'ParameterName',
  minLength: 0,
  maxLength: 255,
})

export type ParameterName = Static<typeof ParameterNameSchema>

export const ParameterValueSchema = Type.String({
  ref: 'ParameterValue',
  minLength: 0,
  maxLength: 4096,
})

export type ParameterValue = Static<typeof ParameterValueSchema>

export const ConformancePackInputParameterSchema = Type.Object(
  {
    ParameterName: Type.Intersect([
      ParameterNameSchema,
      Type.Any({ description: 'One part of a key-value pair.' }),
    ]),
    ParameterValue: Type.Intersect([
      ParameterValueSchema,
      Type.Any({ description: 'Another part of the key-value pair. ' }),
    ]),
  },
  {
    ref: 'ConformancePackInputParameter',
    description:
      'Input parameters in the form of key-value pairs for the conformance pack, both of which you define. Keys can have a maximum character length of 255 characters, and values can have a maximum length of 4096 characters.',
  },
)

export type ConformancePackInputParameter = Static<typeof ConformancePackInputParameterSchema>

export const ConformancePackInputParametersSchema = Type.Array(
  ConformancePackInputParameterSchema,
  { ref: 'ConformancePackInputParameters', minItems: 0, maxItems: 60 },
)

export type ConformancePackInputParameters = Static<typeof ConformancePackInputParametersSchema>

export const SSMDocumentNameSchema = Type.String({
  ref: 'SSMDocumentName',
  pattern: '^[a-zA-Z0-9_\\-.:/]{3,200}$',
})

export type SSMDocumentName = Static<typeof SSMDocumentNameSchema>

export const SSMDocumentVersionSchema = Type.String({
  ref: 'SSMDocumentVersion',
  pattern: '([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)',
})

export type SSMDocumentVersion = Static<typeof SSMDocumentVersionSchema>

export const TemplateSSMDocumentDetailsSchema = Type.Object(
  {
    DocumentName: Type.Intersect([
      SSMDocumentNameSchema,
      Type.Any({
        description:
          'The name or Amazon Resource Name (ARN) of the SSM document to use to create a conformance pack. If you use the document name, Config checks only your account and Amazon Web Services Region for the SSM document. If you want to use an SSM document from another Region or account, you must provide the ARN.',
      }),
    ]),
    DocumentVersion: Type.Optional(
      Type.Intersect([
        SSMDocumentVersionSchema,
        Type.Any({
          description:
            '<p>The version of the SSM document to use to create a conformance pack. By default, Config uses the latest version.</p> <note> <p>This field is optional.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'TemplateSSMDocumentDetails',
    description:
      '<p>This API allows you to create a conformance pack template with an Amazon Web Services Systems Manager document (SSM document). To deploy a conformance pack using an SSM document, first create an SSM document with conformance pack content, and then provide the <code>DocumentName</code> in the <a href="https://docs.aws.amazon.com/config/latest/APIReference/API_PutConformancePack.html">PutConformancePack API</a>. You can also provide the <code>DocumentVersion</code>.</p> <p>The <code>TemplateSSMDocumentDetails</code> object contains the name of the SSM document and the version of the SSM document.</p>',
  },
)

export type TemplateSSMDocumentDetails = Static<typeof TemplateSSMDocumentDetailsSchema>

export const ConformancePackDetailSchema = Type.Object(
  {
    ConformancePackName: Type.Intersect([
      ConformancePackNameSchema,
      Type.Any({ description: 'Name of the conformance pack.' }),
    ]),
    ConformancePackArn: Type.Intersect([
      ConformancePackArnSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the conformance pack.' }),
    ]),
    ConformancePackId: Type.Intersect([
      ConformancePackIdSchema,
      Type.Any({ description: 'ID of the conformance pack.' }),
    ]),
    DeliveryS3Bucket: Type.Optional(
      Type.Intersect([
        DeliveryS3BucketSchema,
        Type.Any({
          description:
            '<p>The name of the Amazon S3 bucket where Config stores conformance pack templates. </p> <note> <p>This field is optional.</p> </note>',
        }),
      ]),
    ),
    DeliveryS3KeyPrefix: Type.Optional(
      Type.Intersect([
        DeliveryS3KeyPrefixSchema,
        Type.Any({
          description:
            '<p>The prefix for the Amazon S3 bucket.</p> <note> <p>This field is optional.</p> </note>',
        }),
      ]),
    ),
    ConformancePackInputParameters: Type.Optional(
      Type.Intersect([
        ConformancePackInputParametersSchema,
        Type.Any({ description: 'A list of <code>ConformancePackInputParameter</code> objects.' }),
      ]),
    ),
    LastUpdateRequestedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The last time a conformation pack update was requested. ' }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description: 'The Amazon Web Services service that created the conformance pack.',
        }),
      ]),
    ),
    TemplateSSMDocumentDetails: Type.Optional(
      Type.Intersect([
        TemplateSSMDocumentDetailsSchema,
        Type.Any({
          description:
            'An object that contains the name or Amazon Resource Name (ARN) of the Amazon Web Services Systems Manager document (SSM document) and the version of the SSM document that is used to create a conformance pack.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConformancePackDetail',
    description:
      'Returns details of a conformance pack. A conformance pack is a collection of Config rules and remediation actions that can be easily deployed in an account and a region.',
  },
)

export type ConformancePackDetail = Static<typeof ConformancePackDetailSchema>

export const ConformancePackDetailListSchema = Type.Array(ConformancePackDetailSchema, {
  ref: 'ConformancePackDetailList',
  minItems: 0,
  maxItems: 25,
})

export type ConformancePackDetailList = Static<typeof ConformancePackDetailListSchema>

export const DescribeConformancePacksResponseSchema = Type.Object(
  {
    ConformancePackDetails: Type.Optional(
      Type.Intersect([
        ConformancePackDetailListSchema,
        Type.Any({ description: 'Returns a list of <code>ConformancePackDetail</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConformancePacksResponse' },
)

export type DescribeConformancePacksResponse = Static<typeof DescribeConformancePacksResponseSchema>

export const DescribeConformancePacksRequestSchema = Type.Object(
  {
    ConformancePackNames: Type.Optional(
      Type.Intersect([
        ConformancePackNamesListSchema,
        Type.Any({
          description:
            'Comma-separated list of conformance pack names for which you want details. If you do not specify any names, Config returns details for all your conformance packs. ',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PageSizeLimitSchema,
        Type.Any({ description: 'The maximum number of conformance packs returned on each page.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConformancePacksRequest' },
)

export type DescribeConformancePacksRequest = Static<typeof DescribeConformancePacksRequestSchema>

export const DeliveryStatusSchema = Type.Union(
  [Type.Literal('Success'), Type.Literal('Failure'), Type.Literal('Not_Applicable')],
  { ref: 'DeliveryStatus' },
)

export type DeliveryStatus = Static<typeof DeliveryStatusSchema>

export const ConfigExportDeliveryInfoSchema = Type.Object(
  {
    lastStatus: Type.Optional(
      Type.Intersect([
        DeliveryStatusSchema,
        Type.Any({ description: 'Status of the last attempted delivery.' }),
      ]),
    ),
    lastErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The error code from the last attempted delivery.' }),
      ]),
    ),
    lastErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The error message from the last attempted delivery.' }),
      ]),
    ),
    lastAttemptTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time of the last attempted delivery.' }),
      ]),
    ),
    lastSuccessfulTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time of the last successful delivery.' }),
      ]),
    ),
    nextDeliveryTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time that the next delivery occurs.' }),
      ]),
    ),
  },
  {
    ref: 'ConfigExportDeliveryInfo',
    description:
      'Provides status of the delivery of the snapshot or the configuration history to the specified Amazon S3 bucket. Also provides the status of notifications about the Amazon S3 delivery to the specified Amazon SNS topic.',
  },
)

export type ConfigExportDeliveryInfo = Static<typeof ConfigExportDeliveryInfoSchema>

export const ConfigStreamDeliveryInfoSchema = Type.Object(
  {
    lastStatus: Type.Optional(
      Type.Intersect([
        DeliveryStatusSchema,
        Type.Any({
          description:
            '<p>Status of the last attempted delivery.</p> <p> <b>Note</b> Providing an SNS topic on a <a href="https://docs.aws.amazon.com/config/latest/APIReference/API_DeliveryChannel.html">DeliveryChannel</a> for Config is optional. If the SNS delivery is turned off, the last status will be <b>Not_Applicable</b>.</p>',
        }),
      ]),
    ),
    lastErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The error code from the last attempted delivery.' }),
      ]),
    ),
    lastErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The error message from the last attempted delivery.' }),
      ]),
    ),
    lastStatusChangeTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time from the last status change.' }),
      ]),
    ),
  },
  {
    ref: 'ConfigStreamDeliveryInfo',
    description:
      'A list that contains the status of the delivery of the configuration stream notification to the Amazon SNS topic.',
  },
)

export type ConfigStreamDeliveryInfo = Static<typeof ConfigStreamDeliveryInfoSchema>

export const DeliveryChannelStatusSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the delivery channel.' }),
      ]),
    ),
    configSnapshotDeliveryInfo: Type.Optional(
      Type.Intersect([
        ConfigExportDeliveryInfoSchema,
        Type.Any({
          description:
            'A list containing the status of the delivery of the snapshot to the specified Amazon S3 bucket.',
        }),
      ]),
    ),
    configHistoryDeliveryInfo: Type.Optional(
      Type.Intersect([
        ConfigExportDeliveryInfoSchema,
        Type.Any({
          description:
            'A list that contains the status of the delivery of the configuration history to the specified Amazon S3 bucket.',
        }),
      ]),
    ),
    configStreamDeliveryInfo: Type.Optional(
      Type.Intersect([
        ConfigStreamDeliveryInfoSchema,
        Type.Any({
          description:
            'A list containing the status of the delivery of the configuration stream notification to the specified Amazon SNS topic.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeliveryChannelStatus',
    description:
      '<p>The status of a specified delivery channel.</p> <p>Valid values: <code>Success</code> | <code>Failure</code> </p>',
  },
)

export type DeliveryChannelStatus = Static<typeof DeliveryChannelStatusSchema>

export const DeliveryChannelStatusListSchema = Type.Array(DeliveryChannelStatusSchema, {
  ref: 'DeliveryChannelStatusList',
})

export type DeliveryChannelStatusList = Static<typeof DeliveryChannelStatusListSchema>

export const DescribeDeliveryChannelStatusResponseSchema = Type.Object(
  {
    DeliveryChannelsStatus: Type.Optional(
      Type.Intersect([
        DeliveryChannelStatusListSchema,
        Type.Any({
          description: 'A list that contains the status of a specified delivery channel.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDeliveryChannelStatusResponse',
    description: 'The output for the <a>DescribeDeliveryChannelStatus</a> action.',
  },
)

export type DescribeDeliveryChannelStatusResponse = Static<
  typeof DescribeDeliveryChannelStatusResponseSchema
>

export const DeliveryChannelNameListSchema = Type.Array(ChannelNameSchema, {
  ref: 'DeliveryChannelNameList',
})

export type DeliveryChannelNameList = Static<typeof DeliveryChannelNameListSchema>

export const DescribeDeliveryChannelStatusRequestSchema = Type.Object(
  {
    DeliveryChannelNames: Type.Optional(
      Type.Intersect([
        DeliveryChannelNameListSchema,
        Type.Any({ description: 'A list of delivery channel names.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeDeliveryChannelStatusRequest',
    description: 'The input for the <a>DeliveryChannelStatus</a> action.',
  },
)

export type DescribeDeliveryChannelStatusRequest = Static<
  typeof DescribeDeliveryChannelStatusRequestSchema
>

export const ConfigSnapshotDeliveryPropertiesSchema = Type.Object(
  {
    deliveryFrequency: Type.Optional(
      Type.Intersect([
        MaximumExecutionFrequencySchema,
        Type.Any({
          description: 'The frequency with which Config delivers configuration snapshots.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfigSnapshotDeliveryProperties',
    description:
      '<p>Provides options for how often Config delivers configuration snapshots to the Amazon S3 bucket in your delivery channel.</p> <p>The frequency for a rule that triggers evaluations for your resources when Config delivers the configuration snapshot is set by one of two values, depending on which is less frequent:</p> <ul> <li> <p>The value for the <code>deliveryFrequency</code> parameter within the delivery channel configuration, which sets how often Config delivers configuration snapshots. This value also sets how often Config invokes evaluations for Config rules.</p> </li> <li> <p>The value for the <code>MaximumExecutionFrequency</code> parameter, which sets the maximum frequency with which Config invokes evaluations for the rule. For more information, see <a>ConfigRule</a>.</p> </li> </ul> <p>If the <code>deliveryFrequency</code> value is less frequent than the <code>MaximumExecutionFrequency</code> value for a rule, Config invokes the rule only as often as the <code>deliveryFrequency</code> value.</p> <ol> <li> <p>For example, you want your rule to run evaluations when Config delivers the configuration snapshot.</p> </li> <li> <p>You specify the <code>MaximumExecutionFrequency</code> value for <code>Six_Hours</code>. </p> </li> <li> <p>You then specify the delivery channel <code>deliveryFrequency</code> value for <code>TwentyFour_Hours</code>.</p> </li> <li> <p>Because the value for <code>deliveryFrequency</code> is less frequent than <code>MaximumExecutionFrequency</code>, Config invokes evaluations for the rule every 24 hours. </p> </li> </ol> <p>You should set the <code>MaximumExecutionFrequency</code> value to be at least as frequent as the <code>deliveryFrequency</code> value. You can view the <code>deliveryFrequency</code> value by using the <code>DescribeDeliveryChannnels</code> action.</p> <p>To update the <code>deliveryFrequency</code> with which Config delivers your configuration snapshots, use the <code>PutDeliveryChannel</code> action.</p>',
  },
)

export type ConfigSnapshotDeliveryProperties = Static<typeof ConfigSnapshotDeliveryPropertiesSchema>

export const DeliveryChannelSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ChannelNameSchema,
        Type.Any({
          description:
            'The name of the delivery channel. By default, Config assigns the name "default" when creating the delivery channel. To change the delivery channel name, you must use the DeleteDeliveryChannel action to delete your current delivery channel, and then you must use the PutDeliveryChannel command to create a delivery channel that has the desired name.',
        }),
      ]),
    ),
    s3BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the Amazon S3 bucket to which Config delivers configuration snapshots and configuration history files.</p> <p>If you specify a bucket that belongs to another Amazon Web Services account, that bucket must have policies that grant access permissions to Config. For more information, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/s3-bucket-policy.html">Permissions for the Amazon S3 Bucket</a> in the <i>Config Developer Guide</i>.</p>',
        }),
      ]),
    ),
    s3KeyPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The prefix for the specified Amazon S3 bucket.' }),
      ]),
    ),
    s3KmsKeyArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Key Management Service (KMS ) KMS key (KMS key) used to encrypt objects delivered by Config. Must belong to the same Region as the destination S3 bucket.',
        }),
      ]),
    ),
    snsTopicARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the Amazon SNS topic to which Config sends notifications about configuration changes.</p> <p>If you choose a topic from another account, the topic must have policies that grant access permissions to Config. For more information, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/sns-topic-policy.html">Permissions for the Amazon SNS Topic</a> in the <i>Config Developer Guide</i>.</p>',
        }),
      ]),
    ),
    configSnapshotDeliveryProperties: Type.Optional(
      Type.Intersect([
        ConfigSnapshotDeliveryPropertiesSchema,
        Type.Any({
          description:
            'The options for how often Config delivers configuration snapshots to the Amazon S3 bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeliveryChannel',
    description:
      'The channel through which Config delivers notifications and updated configuration states.',
  },
)

export type DeliveryChannel = Static<typeof DeliveryChannelSchema>

export const DeliveryChannelListSchema = Type.Array(DeliveryChannelSchema, {
  ref: 'DeliveryChannelList',
})

export type DeliveryChannelList = Static<typeof DeliveryChannelListSchema>

export const DescribeDeliveryChannelsResponseSchema = Type.Object(
  {
    DeliveryChannels: Type.Optional(
      Type.Intersect([
        DeliveryChannelListSchema,
        Type.Any({
          description: 'A list that contains the descriptions of the specified delivery channel.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDeliveryChannelsResponse',
    description: 'The output for the <a>DescribeDeliveryChannels</a> action.',
  },
)

export type DescribeDeliveryChannelsResponse = Static<typeof DescribeDeliveryChannelsResponseSchema>

export const DescribeDeliveryChannelsRequestSchema = Type.Object(
  {
    DeliveryChannelNames: Type.Optional(
      Type.Intersect([
        DeliveryChannelNameListSchema,
        Type.Any({ description: 'A list of delivery channel names.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeDeliveryChannelsRequest',
    description: 'The input for the <a>DescribeDeliveryChannels</a> action.',
  },
)

export type DescribeDeliveryChannelsRequest = Static<typeof DescribeDeliveryChannelsRequestSchema>

export const OrganizationRuleStatusSchema = Type.Union(
  [
    Type.Literal('CREATE_SUCCESSFUL'),
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('DELETE_SUCCESSFUL'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('UPDATE_SUCCESSFUL'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('UPDATE_FAILED'),
  ],
  { ref: 'OrganizationRuleStatus' },
)

export type OrganizationRuleStatus = Static<typeof OrganizationRuleStatusSchema>

export const OrganizationConfigRuleStatusSchema = Type.Object(
  {
    OrganizationConfigRuleName: Type.Intersect([
      OrganizationConfigRuleNameSchema,
      Type.Any({ description: 'The name that you assign to organization Config rule.' }),
    ]),
    OrganizationRuleStatus: Type.Intersect([
      OrganizationRuleStatusSchema,
      Type.Any({
        description:
          '<p>Indicates deployment status of an organization Config rule. When management account calls PutOrganizationConfigRule action for the first time, Config rule status is created in all the member accounts. When management account calls PutOrganizationConfigRule action for the second time, Config rule status is updated in all the member accounts. Additionally, Config rule status is updated when one or more member accounts join or leave an organization. Config rule status is deleted when the management account deletes OrganizationConfigRule in all the member accounts and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>.</p> <p>Config sets the state of the rule to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when an organization Config rule has been successfully created in all the member accounts. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when an organization Config rule creation is in progress.</p> </li> <li> <p> <code>CREATE_FAILED</code> when an organization Config rule creation failed in one or more member accounts within that organization.</p> </li> <li> <p> <code>DELETE_FAILED</code> when an organization Config rule deletion failed in one or more member accounts within that organization.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when an organization Config rule deletion is in progress.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when an organization Config rule has been successfully deleted from all the member accounts.</p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when an organization Config rule has been successfully updated in all the member accounts.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when an organization Config rule update is in progress.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when an organization Config rule update failed in one or more member accounts within that organization.</p> </li> </ul>',
      }),
    ]),
    ErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An error code that is returned when organization Config rule creation or deletion has failed.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An error message indicating that organization Config rule creation or deletion failed due to an error.',
        }),
      ]),
    ),
    LastUpdateTime: Type.Optional(
      Type.Intersect([DateSchema, Type.Any({ description: 'The timestamp of the last update.' })]),
    ),
  },
  {
    ref: 'OrganizationConfigRuleStatus',
    description: 'Returns the status for an organization Config rule in an organization.',
  },
)

export type OrganizationConfigRuleStatus = Static<typeof OrganizationConfigRuleStatusSchema>

export const OrganizationConfigRuleStatusesSchema = Type.Array(OrganizationConfigRuleStatusSchema, {
  ref: 'OrganizationConfigRuleStatuses',
})

export type OrganizationConfigRuleStatuses = Static<typeof OrganizationConfigRuleStatusesSchema>

export const DescribeOrganizationConfigRuleStatusesResponseSchema = Type.Object(
  {
    OrganizationConfigRuleStatuses: Type.Optional(
      Type.Intersect([
        OrganizationConfigRuleStatusesSchema,
        Type.Any({ description: 'A list of <code>OrganizationConfigRuleStatus</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationConfigRuleStatusesResponse' },
)

export type DescribeOrganizationConfigRuleStatusesResponse = Static<
  typeof DescribeOrganizationConfigRuleStatusesResponseSchema
>

export const OrganizationConfigRuleNamesSchema = Type.Array(StringWithCharLimit64Schema, {
  ref: 'OrganizationConfigRuleNames',
  minItems: 0,
  maxItems: 25,
})

export type OrganizationConfigRuleNames = Static<typeof OrganizationConfigRuleNamesSchema>

export const CosmosPageLimitSchema = Type.Integer({
  ref: 'CosmosPageLimit',
  minimum: 0,
  maximum: 100,
})

export type CosmosPageLimit = Static<typeof CosmosPageLimitSchema>

export const DescribeOrganizationConfigRuleStatusesRequestSchema = Type.Object(
  {
    OrganizationConfigRuleNames: Type.Optional(
      Type.Intersect([
        OrganizationConfigRuleNamesSchema,
        Type.Any({
          description:
            'The names of organization Config rules for which you want status details. If you do not specify any names, Config returns details for all your organization Config rules.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        CosmosPageLimitSchema,
        Type.Any({
          description:
            'The maximum number of <code>OrganizationConfigRuleStatuses</code> returned on each page. If you do no specify a number, Config uses the default. The default is 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationConfigRuleStatusesRequest' },
)

export type DescribeOrganizationConfigRuleStatusesRequest = Static<
  typeof DescribeOrganizationConfigRuleStatusesRequestSchema
>

export const StringWithCharLimit256Min0Schema = Type.String({
  ref: 'StringWithCharLimit256Min0',
  minLength: 0,
  maxLength: 256,
})

export type StringWithCharLimit256Min0 = Static<typeof StringWithCharLimit256Min0Schema>

export const StringWithCharLimit2048Schema = Type.String({
  ref: 'StringWithCharLimit2048',
  minLength: 1,
  maxLength: 2048,
})

export type StringWithCharLimit2048 = Static<typeof StringWithCharLimit2048Schema>

export const ResourceTypesScopeSchema = Type.Array(StringWithCharLimit256Schema, {
  ref: 'ResourceTypesScope',
  minItems: 0,
  maxItems: 100,
})

export type ResourceTypesScope = Static<typeof ResourceTypesScopeSchema>

export const StringWithCharLimit768Schema = Type.String({
  ref: 'StringWithCharLimit768',
  minLength: 1,
  maxLength: 768,
})

export type StringWithCharLimit768 = Static<typeof StringWithCharLimit768Schema>

export const OrganizationManagedRuleMetadataSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Min0Schema,
        Type.Any({
          description: 'The description that you provide for your organization Config rule.',
        }),
      ]),
    ),
    RuleIdentifier: Type.Intersect([
      StringWithCharLimit256Schema,
      Type.Any({
        description:
          'For organization config managed rules, a predefined identifier from a list. For example, <code>IAM_PASSWORD_POLICY</code> is a managed rule. To reference a managed rule, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_use-managed-rules.html">Using Config managed rules</a>.',
      }),
    ]),
    InputParameters: Type.Optional(
      Type.Intersect([
        StringWithCharLimit2048Schema,
        Type.Any({
          description:
            'A string, in JSON format, that is passed to your organization Config rule Lambda function.',
        }),
      ]),
    ),
    MaximumExecutionFrequency: Type.Optional(
      Type.Intersect([
        MaximumExecutionFrequencySchema,
        Type.Any({
          description:
            '<p>The maximum frequency with which Config runs evaluations for a rule. This is for an Config managed rule that is triggered at a periodic frequency.</p> <note> <p>By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the <code>MaximumExecutionFrequency</code> parameter.</p> </note>',
        }),
      ]),
    ),
    ResourceTypesScope: Type.Optional(
      Type.Intersect([
        ResourceTypesScopeSchema,
        Type.Any({
          description: 'The type of the Amazon Web Services resource that was evaluated.',
        }),
      ]),
    ),
    ResourceIdScope: Type.Optional(
      Type.Intersect([
        StringWithCharLimit768Schema,
        Type.Any({ description: 'The ID of the Amazon Web Services resource that was evaluated.' }),
      ]),
    ),
    TagKeyScope: Type.Optional(
      Type.Intersect([
        StringWithCharLimit128Schema,
        Type.Any({
          description:
            'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values. ',
        }),
      ]),
    ),
    TagValueScope: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key).',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationManagedRuleMetadata',
    description:
      'An object that specifies organization managed rule metadata such as resource type and ID of Amazon Web Services resource along with the rule identifier. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
  },
)

export type OrganizationManagedRuleMetadata = Static<typeof OrganizationManagedRuleMetadataSchema>

export const OrganizationConfigRuleTriggerTypeSchema = Type.Union(
  [
    Type.Literal('ConfigurationItemChangeNotification'),
    Type.Literal('OversizedConfigurationItemChangeNotification'),
    Type.Literal('ScheduledNotification'),
  ],
  { ref: 'OrganizationConfigRuleTriggerType' },
)

export type OrganizationConfigRuleTriggerType = Static<
  typeof OrganizationConfigRuleTriggerTypeSchema
>

export const OrganizationConfigRuleTriggerTypesSchema = Type.Array(
  OrganizationConfigRuleTriggerTypeSchema,
  { ref: 'OrganizationConfigRuleTriggerTypes' },
)

export type OrganizationConfigRuleTriggerTypes = Static<
  typeof OrganizationConfigRuleTriggerTypesSchema
>

export const OrganizationCustomRuleMetadataSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Min0Schema,
        Type.Any({
          description: 'The description that you provide for your organization Config rule.',
        }),
      ]),
    ),
    LambdaFunctionArn: Type.Intersect([
      StringWithCharLimit256Schema,
      Type.Any({ description: 'The lambda function ARN.' }),
    ]),
    OrganizationConfigRuleTriggerTypes: Type.Intersect([
      OrganizationConfigRuleTriggerTypesSchema,
      Type.Any({
        description:
          '<p>The type of notification that triggers Config to run an evaluation for a rule. You can specify the following notification types:</p> <ul> <li> <p> <code>ConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers a configuration item as a result of a resource change.</p> </li> <li> <p> <code>OversizedConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers an oversized configuration item. Config may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.</p> </li> <li> <p> <code>ScheduledNotification</code> - Triggers a periodic evaluation at the frequency specified for <code>MaximumExecutionFrequency</code>.</p> </li> </ul>',
      }),
    ]),
    InputParameters: Type.Optional(
      Type.Intersect([
        StringWithCharLimit2048Schema,
        Type.Any({
          description:
            'A string, in JSON format, that is passed to your organization Config rule Lambda function.',
        }),
      ]),
    ),
    MaximumExecutionFrequency: Type.Optional(
      Type.Intersect([
        MaximumExecutionFrequencySchema,
        Type.Any({
          description:
            '<p>The maximum frequency with which Config runs evaluations for a rule. Your custom rule is triggered when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.</p> <note> <p>By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the <code>MaximumExecutionFrequency</code> parameter.</p> </note>',
        }),
      ]),
    ),
    ResourceTypesScope: Type.Optional(
      Type.Intersect([
        ResourceTypesScopeSchema,
        Type.Any({
          description: 'The type of the Amazon Web Services resource that was evaluated.',
        }),
      ]),
    ),
    ResourceIdScope: Type.Optional(
      Type.Intersect([
        StringWithCharLimit768Schema,
        Type.Any({ description: 'The ID of the Amazon Web Services resource that was evaluated.' }),
      ]),
    ),
    TagKeyScope: Type.Optional(
      Type.Intersect([
        StringWithCharLimit128Schema,
        Type.Any({
          description:
            'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values. ',
        }),
      ]),
    ),
    TagValueScope: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key). ',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationCustomRuleMetadata',
    description:
      'An object that specifies organization custom rule metadata such as resource type, resource ID of Amazon Web Services resource, Lambda function ARN, and organization trigger types that trigger Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
  },
)

export type OrganizationCustomRuleMetadata = Static<typeof OrganizationCustomRuleMetadataSchema>

export const ExcludedAccountsSchema = Type.Array(AccountIdSchema, {
  ref: 'ExcludedAccounts',
  minItems: 0,
  maxItems: 1000,
})

export type ExcludedAccounts = Static<typeof ExcludedAccountsSchema>

export const OrganizationConfigRuleTriggerTypeNoSNSchema = Type.Union(
  [
    Type.Literal('ConfigurationItemChangeNotification'),
    Type.Literal('OversizedConfigurationItemChangeNotification'),
  ],
  { ref: 'OrganizationConfigRuleTriggerTypeNoSN' },
)

export type OrganizationConfigRuleTriggerTypeNoSN = Static<
  typeof OrganizationConfigRuleTriggerTypeNoSNSchema
>

export const OrganizationConfigRuleTriggerTypeNoSNsSchema = Type.Array(
  OrganizationConfigRuleTriggerTypeNoSNSchema,
  { ref: 'OrganizationConfigRuleTriggerTypeNoSNs' },
)

export type OrganizationConfigRuleTriggerTypeNoSNs = Static<
  typeof OrganizationConfigRuleTriggerTypeNoSNsSchema
>

export const DebugLogDeliveryAccountsSchema = Type.Array(AccountIdSchema, {
  ref: 'DebugLogDeliveryAccounts',
  minItems: 0,
  maxItems: 1000,
})

export type DebugLogDeliveryAccounts = Static<typeof DebugLogDeliveryAccountsSchema>

export const OrganizationCustomPolicyRuleMetadataNoPolicySchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Min0Schema,
        Type.Any({
          description:
            'The description that you provide for your organization Config Custom Policy rule.',
        }),
      ]),
    ),
    OrganizationConfigRuleTriggerTypes: Type.Optional(
      Type.Intersect([
        OrganizationConfigRuleTriggerTypeNoSNsSchema,
        Type.Any({
          description:
            '<p>The type of notification that triggers Config to run an evaluation for a rule. For Config Custom Policy rules, Config supports change triggered notification types:</p> <ul> <li> <p> <code>ConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers a configuration item as a result of a resource change.</p> </li> <li> <p> <code>OversizedConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers an oversized configuration item. Config may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.</p> </li> </ul>',
        }),
      ]),
    ),
    InputParameters: Type.Optional(
      Type.Intersect([
        StringWithCharLimit2048Schema,
        Type.Any({
          description:
            'A string, in JSON format, that is passed to your organization Config Custom Policy rule.',
        }),
      ]),
    ),
    MaximumExecutionFrequency: Type.Optional(
      Type.Intersect([
        MaximumExecutionFrequencySchema,
        Type.Any({
          description:
            'The maximum frequency with which Config runs evaluations for a rule. Your Config Custom Policy rule is triggered when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.',
        }),
      ]),
    ),
    ResourceTypesScope: Type.Optional(
      Type.Intersect([
        ResourceTypesScopeSchema,
        Type.Any({
          description: 'The type of the Amazon Web Services resource that was evaluated.',
        }),
      ]),
    ),
    ResourceIdScope: Type.Optional(
      Type.Intersect([
        StringWithCharLimit768Schema,
        Type.Any({ description: 'The ID of the Amazon Web Services resource that was evaluated.' }),
      ]),
    ),
    TagKeyScope: Type.Optional(
      Type.Intersect([
        StringWithCharLimit128Schema,
        Type.Any({
          description:
            'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values.',
        }),
      ]),
    ),
    TagValueScope: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key).',
        }),
      ]),
    ),
    PolicyRuntime: Type.Optional(
      Type.Intersect([
        PolicyRuntimeSchema,
        Type.Any({
          description:
            'The runtime system for your organization Config Custom Policy rules. Guard is a policy-as-code language that allows you to write policies that are enforced by Config Custom Policy rules. For more information about Guard, see the <a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>.',
        }),
      ]),
    ),
    DebugLogDeliveryAccounts: Type.Optional(
      Type.Intersect([
        DebugLogDeliveryAccountsSchema,
        Type.Any({
          description:
            'A list of accounts that you can enable debug logging for your organization Config Custom Policy rule. List is null when debug logging is enabled for all accounts.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationCustomPolicyRuleMetadataNoPolicy',
    description:
      'An object that specifies metadata for your organization Config Custom Policy rule including the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that trigger Config to evaluate Amazon Web Services resources against a rule.',
  },
)

export type OrganizationCustomPolicyRuleMetadataNoPolicy = Static<
  typeof OrganizationCustomPolicyRuleMetadataNoPolicySchema
>

export const OrganizationConfigRuleSchema = Type.Object(
  {
    OrganizationConfigRuleName: Type.Intersect([
      OrganizationConfigRuleNameSchema,
      Type.Any({ description: 'The name that you assign to organization Config rule.' }),
    ]),
    OrganizationConfigRuleArn: Type.Intersect([
      StringWithCharLimit256Schema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of organization Config rule.' }),
    ]),
    OrganizationManagedRuleMetadata: Type.Optional(
      Type.Intersect([
        OrganizationManagedRuleMetadataSchema,
        Type.Any({ description: 'An <code>OrganizationManagedRuleMetadata</code> object.' }),
      ]),
    ),
    OrganizationCustomRuleMetadata: Type.Optional(
      Type.Intersect([
        OrganizationCustomRuleMetadataSchema,
        Type.Any({ description: 'An <code>OrganizationCustomRuleMetadata</code> object.' }),
      ]),
    ),
    ExcludedAccounts: Type.Optional(
      Type.Intersect([
        ExcludedAccountsSchema,
        Type.Any({
          description: 'A comma-separated list of accounts excluded from organization Config rule.',
        }),
      ]),
    ),
    LastUpdateTime: Type.Optional(
      Type.Intersect([DateSchema, Type.Any({ description: 'The timestamp of the last update.' })]),
    ),
    OrganizationCustomPolicyRuleMetadata: Type.Optional(
      Type.Intersect([
        OrganizationCustomPolicyRuleMetadataNoPolicySchema,
        Type.Any({
          description:
            "An object that specifies metadata for your organization's Config Custom Policy rule. The metadata includes the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata, such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that initiate Config to evaluate Amazon Web Services resources against a rule.",
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationConfigRule',
    description:
      'An organization Config rule that has information about Config rules that Config creates in member accounts.',
  },
)

export type OrganizationConfigRule = Static<typeof OrganizationConfigRuleSchema>

export const OrganizationConfigRulesSchema = Type.Array(OrganizationConfigRuleSchema, {
  ref: 'OrganizationConfigRules',
})

export type OrganizationConfigRules = Static<typeof OrganizationConfigRulesSchema>

export const DescribeOrganizationConfigRulesResponseSchema = Type.Object(
  {
    OrganizationConfigRules: Type.Optional(
      Type.Intersect([
        OrganizationConfigRulesSchema,
        Type.Any({ description: 'Returns a list of <code>OrganizationConfigRule</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationConfigRulesResponse' },
)

export type DescribeOrganizationConfigRulesResponse = Static<
  typeof DescribeOrganizationConfigRulesResponseSchema
>

export const DescribeOrganizationConfigRulesRequestSchema = Type.Object(
  {
    OrganizationConfigRuleNames: Type.Optional(
      Type.Intersect([
        OrganizationConfigRuleNamesSchema,
        Type.Any({
          description:
            'The names of organization Config rules for which you want details. If you do not specify any names, Config returns details for all your organization Config rules.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        CosmosPageLimitSchema,
        Type.Any({
          description:
            'The maximum number of organization Config rules returned on each page. If you do no specify a number, Config uses the default. The default is 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationConfigRulesRequest' },
)

export type DescribeOrganizationConfigRulesRequest = Static<
  typeof DescribeOrganizationConfigRulesRequestSchema
>

export const OrganizationResourceStatusSchema = Type.Union(
  [
    Type.Literal('CREATE_SUCCESSFUL'),
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('DELETE_SUCCESSFUL'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('UPDATE_SUCCESSFUL'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('UPDATE_FAILED'),
  ],
  { ref: 'OrganizationResourceStatus' },
)

export type OrganizationResourceStatus = Static<typeof OrganizationResourceStatusSchema>

export const OrganizationConformancePackStatusSchema = Type.Object(
  {
    OrganizationConformancePackName: Type.Intersect([
      OrganizationConformancePackNameSchema,
      Type.Any({ description: 'The name that you assign to organization conformance pack.' }),
    ]),
    Status: Type.Intersect([
      OrganizationResourceStatusSchema,
      Type.Any({
        description:
          '<p>Indicates deployment status of an organization conformance pack. When management account calls PutOrganizationConformancePack for the first time, conformance pack status is created in all the member accounts. When management account calls PutOrganizationConformancePack for the second time, conformance pack status is updated in all the member accounts. Additionally, conformance pack status is updated when one or more member accounts join or leave an organization. Conformance pack status is deleted when the management account deletes OrganizationConformancePack in all the member accounts and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>.</p> <p>Config sets the state of the conformance pack to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when an organization conformance pack has been successfully created in all the member accounts. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when an organization conformance pack creation is in progress.</p> </li> <li> <p> <code>CREATE_FAILED</code> when an organization conformance pack creation failed in one or more member accounts within that organization.</p> </li> <li> <p> <code>DELETE_FAILED</code> when an organization conformance pack deletion failed in one or more member accounts within that organization.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when an organization conformance pack deletion is in progress.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when an organization conformance pack has been successfully deleted from all the member accounts.</p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when an organization conformance pack has been successfully updated in all the member accounts.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when an organization conformance pack update is in progress.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when an organization conformance pack update failed in one or more member accounts within that organization.</p> </li> </ul>',
      }),
    ]),
    ErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An error code that is returned when organization conformance pack creation or deletion has failed in a member account. ',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An error message indicating that organization conformance pack creation or deletion failed due to an error. ',
        }),
      ]),
    ),
    LastUpdateTime: Type.Optional(
      Type.Intersect([DateSchema, Type.Any({ description: 'The timestamp of the last update.' })]),
    ),
  },
  {
    ref: 'OrganizationConformancePackStatus',
    description: 'Returns the status for an organization conformance pack in an organization.',
  },
)

export type OrganizationConformancePackStatus = Static<
  typeof OrganizationConformancePackStatusSchema
>

export const OrganizationConformancePackStatusesSchema = Type.Array(
  OrganizationConformancePackStatusSchema,
  { ref: 'OrganizationConformancePackStatuses' },
)

export type OrganizationConformancePackStatuses = Static<
  typeof OrganizationConformancePackStatusesSchema
>

export const DescribeOrganizationConformancePackStatusesResponseSchema = Type.Object(
  {
    OrganizationConformancePackStatuses: Type.Optional(
      Type.Intersect([
        OrganizationConformancePackStatusesSchema,
        Type.Any({
          description: 'A list of <code>OrganizationConformancePackStatus</code> objects. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationConformancePackStatusesResponse' },
)

export type DescribeOrganizationConformancePackStatusesResponse = Static<
  typeof DescribeOrganizationConformancePackStatusesResponseSchema
>

export const OrganizationConformancePackNamesSchema = Type.Array(
  OrganizationConformancePackNameSchema,
  { ref: 'OrganizationConformancePackNames', minItems: 0, maxItems: 25 },
)

export type OrganizationConformancePackNames = Static<typeof OrganizationConformancePackNamesSchema>

export const DescribeOrganizationConformancePackStatusesRequestSchema = Type.Object(
  {
    OrganizationConformancePackNames: Type.Optional(
      Type.Intersect([
        OrganizationConformancePackNamesSchema,
        Type.Any({
          description:
            'The names of organization conformance packs for which you want status details. If you do not specify any names, Config returns details for all your organization conformance packs. ',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        CosmosPageLimitSchema,
        Type.Any({
          description:
            'The maximum number of OrganizationConformancePackStatuses returned on each page. If you do no specify a number, Config uses the default. The default is 100. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationConformancePackStatusesRequest' },
)

export type DescribeOrganizationConformancePackStatusesRequest = Static<
  typeof DescribeOrganizationConformancePackStatusesRequestSchema
>

export const OrganizationConformancePackSchema = Type.Object(
  {
    OrganizationConformancePackName: Type.Intersect([
      OrganizationConformancePackNameSchema,
      Type.Any({ description: 'The name you assign to an organization conformance pack.' }),
    ]),
    OrganizationConformancePackArn: Type.Intersect([
      StringWithCharLimit256Schema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of organization conformance pack.' }),
    ]),
    DeliveryS3Bucket: Type.Optional(
      Type.Intersect([
        DeliveryS3BucketSchema,
        Type.Any({
          description:
            '<p>The name of the Amazon S3 bucket where Config stores conformance pack templates. </p> <note> <p>This field is optional.</p> </note>',
        }),
      ]),
    ),
    DeliveryS3KeyPrefix: Type.Optional(
      Type.Intersect([
        DeliveryS3KeyPrefixSchema,
        Type.Any({
          description:
            '<p>Any folder structure you want to add to an Amazon S3 bucket.</p> <note> <p>This field is optional.</p> </note>',
        }),
      ]),
    ),
    ConformancePackInputParameters: Type.Optional(
      Type.Intersect([
        ConformancePackInputParametersSchema,
        Type.Any({ description: 'A list of <code>ConformancePackInputParameter</code> objects.' }),
      ]),
    ),
    ExcludedAccounts: Type.Optional(
      Type.Intersect([
        ExcludedAccountsSchema,
        Type.Any({
          description:
            'A comma-separated list of accounts excluded from organization conformance pack.',
        }),
      ]),
    ),
    LastUpdateTime: Type.Intersect([
      DateSchema,
      Type.Any({ description: 'Last time when organization conformation pack was updated.' }),
    ]),
  },
  {
    ref: 'OrganizationConformancePack',
    description:
      'An organization conformance pack that has information about conformance packs that Config creates in member accounts. ',
  },
)

export type OrganizationConformancePack = Static<typeof OrganizationConformancePackSchema>

export const OrganizationConformancePacksSchema = Type.Array(OrganizationConformancePackSchema, {
  ref: 'OrganizationConformancePacks',
})

export type OrganizationConformancePacks = Static<typeof OrganizationConformancePacksSchema>

export const DescribeOrganizationConformancePacksResponseSchema = Type.Object(
  {
    OrganizationConformancePacks: Type.Optional(
      Type.Intersect([
        OrganizationConformancePacksSchema,
        Type.Any({ description: 'Returns a list of OrganizationConformancePacks objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationConformancePacksResponse' },
)

export type DescribeOrganizationConformancePacksResponse = Static<
  typeof DescribeOrganizationConformancePacksResponseSchema
>

export const DescribeOrganizationConformancePacksRequestSchema = Type.Object(
  {
    OrganizationConformancePackNames: Type.Optional(
      Type.Intersect([
        OrganizationConformancePackNamesSchema,
        Type.Any({ description: 'The name that you assign to an organization conformance pack.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        CosmosPageLimitSchema,
        Type.Any({
          description:
            'The maximum number of organization config packs returned on each page. If you do no specify a number, Config uses the default. The default is 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationConformancePacksRequest' },
)

export type DescribeOrganizationConformancePacksRequest = Static<
  typeof DescribeOrganizationConformancePacksRequestSchema
>

export const PendingAggregationRequestSchema = Type.Object(
  {
    RequesterAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The 12-digit account ID of the account requesting to aggregate data.',
        }),
      ]),
    ),
    RequesterAwsRegion: Type.Optional(
      Type.Intersect([
        AwsRegionSchema,
        Type.Any({ description: 'The region requesting to aggregate data. ' }),
      ]),
    ),
  },
  {
    ref: 'PendingAggregationRequest',
    description:
      'An object that represents the account ID and region of an aggregator account that is requesting authorization but is not yet authorized.',
  },
)

export type PendingAggregationRequest = Static<typeof PendingAggregationRequestSchema>

export const PendingAggregationRequestListSchema = Type.Array(PendingAggregationRequestSchema, {
  ref: 'PendingAggregationRequestList',
})

export type PendingAggregationRequestList = Static<typeof PendingAggregationRequestListSchema>

export const DescribePendingAggregationRequestsResponseSchema = Type.Object(
  {
    PendingAggregationRequests: Type.Optional(
      Type.Intersect([
        PendingAggregationRequestListSchema,
        Type.Any({ description: 'Returns a PendingAggregationRequests object.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribePendingAggregationRequestsResponse' },
)

export type DescribePendingAggregationRequestsResponse = Static<
  typeof DescribePendingAggregationRequestsResponseSchema
>

export const DescribePendingAggregationRequestsLimitSchema = Type.Integer({
  ref: 'DescribePendingAggregationRequestsLimit',
  minimum: 0,
  maximum: 20,
})

export type DescribePendingAggregationRequestsLimit = Static<
  typeof DescribePendingAggregationRequestsLimitSchema
>

export const DescribePendingAggregationRequestsRequestSchema = Type.Object(
  {
    Limit: Type.Optional(
      Type.Intersect([
        DescribePendingAggregationRequestsLimitSchema,
        Type.Any({
          description:
            'The maximum number of evaluation results returned on each page. The default is maximum. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribePendingAggregationRequestsRequest' },
)

export type DescribePendingAggregationRequestsRequest = Static<
  typeof DescribePendingAggregationRequestsRequestSchema
>

export const RemediationTargetTypeSchema = Type.Literal('SSM_DOCUMENT', {
  ref: 'RemediationTargetType',
})

export type RemediationTargetType = Static<typeof RemediationTargetTypeSchema>

export const ResourceValueTypeSchema = Type.Literal('RESOURCE_ID', { ref: 'ResourceValueType' })

export type ResourceValueType = Static<typeof ResourceValueTypeSchema>

export const ResourceValueSchema = Type.Object(
  {
    Value: Type.Intersect([
      ResourceValueTypeSchema,
      Type.Any({ description: 'The value is a resource ID.' }),
    ]),
  },
  { ref: 'ResourceValue', description: 'The dynamic value of the resource.' },
)

export type ResourceValue = Static<typeof ResourceValueSchema>

export const StaticParameterValuesSchema = Type.Array(StringWithCharLimit256Schema, {
  ref: 'StaticParameterValues',
  minItems: 0,
  maxItems: 25,
})

export type StaticParameterValues = Static<typeof StaticParameterValuesSchema>

export const StaticValueSchema = Type.Object(
  {
    Values: Type.Intersect([
      StaticParameterValuesSchema,
      Type.Any({ description: 'A list of values. For example, the ARN of the assumed role. ' }),
    ]),
  },
  { ref: 'StaticValue', description: 'The static value of the resource.' },
)

export type StaticValue = Static<typeof StaticValueSchema>

export const RemediationParameterValueSchema = Type.Object(
  {
    ResourceValue: Type.Optional(
      Type.Intersect([
        ResourceValueSchema,
        Type.Any({ description: 'The value is dynamic and changes at run-time.' }),
      ]),
    ),
    StaticValue: Type.Optional(
      Type.Intersect([
        StaticValueSchema,
        Type.Any({ description: 'The value is static and does not change at run-time.' }),
      ]),
    ),
  },
  {
    ref: 'RemediationParameterValue',
    description:
      'The value is either a dynamic (resource) value or a static value. You must select either a dynamic value or a static value.',
  },
)

export type RemediationParameterValue = Static<typeof RemediationParameterValueSchema>

export const RemediationParametersSchema = Type.Record(
  Type.String(),
  RemediationParameterValueSchema,
  { ref: 'RemediationParameters', minProperties: 0, maxProperties: 25 },
)

export type RemediationParameters = Static<typeof RemediationParametersSchema>

export const PercentageSchema = Type.Integer({ ref: 'Percentage', minimum: 1, maximum: 100 })

export type Percentage = Static<typeof PercentageSchema>

export const SsmControlsSchema = Type.Object(
  {
    ConcurrentExecutionRatePercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The maximum percentage of remediation actions allowed to run in parallel on the non-compliant resources for that specific rule. You can specify a percentage, such as 10%. The default value is 10. ',
        }),
      ]),
    ),
    ErrorPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of errors that are allowed before SSM stops running automations on non-compliant resources for that specific rule. You can specify a percentage of errors, for example 10%. If you do not specifiy a percentage, the default is 50%. For example, if you set the ErrorPercentage to 40% for 10 non-compliant resources, then SSM stops running the automations when the fifth error is received. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SsmControls',
    description: 'Amazon Web Services Systems Manager (SSM) specific remediation controls.',
  },
)

export type SsmControls = Static<typeof SsmControlsSchema>

export const ExecutionControlsSchema = Type.Object(
  {
    SsmControls: Type.Optional(
      Type.Intersect([SsmControlsSchema, Type.Any({ description: 'A SsmControls object.' })]),
    ),
  },
  {
    ref: 'ExecutionControls',
    description: 'The controls that Config uses for executing remediations.',
  },
)

export type ExecutionControls = Static<typeof ExecutionControlsSchema>

export const AutoRemediationAttemptsSchema = Type.Integer({
  ref: 'AutoRemediationAttempts',
  minimum: 1,
  maximum: 25,
})

export type AutoRemediationAttempts = Static<typeof AutoRemediationAttemptsSchema>

export const AutoRemediationAttemptSecondsSchema = Type.Integer({
  ref: 'AutoRemediationAttemptSeconds',
  minimum: 1,
  maximum: 2678000,
})

export type AutoRemediationAttemptSeconds = Static<typeof AutoRemediationAttemptSecondsSchema>

export const RemediationConfigurationSchema = Type.Object(
  {
    ConfigRuleName: Type.Intersect([
      ConfigRuleNameSchema,
      Type.Any({ description: 'The name of the Config rule.' }),
    ]),
    TargetType: Type.Intersect([
      RemediationTargetTypeSchema,
      Type.Any({
        description:
          'The type of the target. Target executes remediation. For example, SSM document.',
      }),
    ]),
    TargetId: Type.Intersect([
      StringWithCharLimit256Schema,
      Type.Any({ description: 'Target ID is the name of the SSM document.' }),
    ]),
    TargetVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Version of the target. For example, version of the SSM document.</p> <note> <p>If you make backward incompatible changes to the SSM document, you must call PutRemediationConfiguration API again to ensure the remediations can run.</p> </note>',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        RemediationParametersSchema,
        Type.Any({ description: 'An object of the RemediationParameterValue.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The type of a resource. ' })]),
    ),
    Automatic: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'The remediation is triggered automatically.' }),
      ]),
    ),
    ExecutionControls: Type.Optional(
      Type.Intersect([
        ExecutionControlsSchema,
        Type.Any({ description: 'An ExecutionControls object.' }),
      ]),
    ),
    MaximumAutomaticAttempts: Type.Optional(
      Type.Intersect([
        AutoRemediationAttemptsSchema,
        Type.Any({
          description:
            '<p>The maximum number of failed attempts for auto-remediation. If you do not select a number, the default is 5.</p> <p>For example, if you specify MaximumAutomaticAttempts as 5 with RetryAttemptSeconds as 50 seconds, Config will put a RemediationException on your behalf for the failing resource after the 5th failed attempt within 50 seconds.</p>',
        }),
      ]),
    ),
    RetryAttemptSeconds: Type.Optional(
      Type.Intersect([
        AutoRemediationAttemptSecondsSchema,
        Type.Any({
          description:
            '<p>Maximum time in seconds that Config runs auto-remediation. If you do not select a number, the default is 60 seconds. </p> <p>For example, if you specify RetryAttemptSeconds as 50 seconds and MaximumAutomaticAttempts as 5, Config will run auto-remediations 5 times within 50 seconds before throwing an exception.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        StringWithCharLimit1024Schema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of remediation configuration.' }),
      ]),
    ),
    CreatedByService: Type.Optional(
      Type.Intersect([
        StringWithCharLimit1024Schema,
        Type.Any({
          description: 'Name of the service that owns the service-linked rule, if applicable.',
        }),
      ]),
    ),
  },
  {
    ref: 'RemediationConfiguration',
    description:
      'An object that represents the details about the remediation configuration that includes the remediation action, parameters, and data to execute the action.',
  },
)

export type RemediationConfiguration = Static<typeof RemediationConfigurationSchema>

export const RemediationConfigurationsSchema = Type.Array(RemediationConfigurationSchema, {
  ref: 'RemediationConfigurations',
  minItems: 0,
  maxItems: 25,
})

export type RemediationConfigurations = Static<typeof RemediationConfigurationsSchema>

export const DescribeRemediationConfigurationsResponseSchema = Type.Object(
  {
    RemediationConfigurations: Type.Optional(
      Type.Intersect([
        RemediationConfigurationsSchema,
        Type.Any({ description: 'Returns a remediation configuration object.' }),
      ]),
    ),
  },
  { ref: 'DescribeRemediationConfigurationsResponse' },
)

export type DescribeRemediationConfigurationsResponse = Static<
  typeof DescribeRemediationConfigurationsResponseSchema
>

export const DescribeRemediationConfigurationsRequestSchema = Type.Object(
  {
    ConfigRuleNames: Type.Intersect([
      ConfigRuleNamesSchema,
      Type.Any({
        description:
          'A list of Config rule names of remediation configurations for which you want details. ',
      }),
    ]),
  },
  { ref: 'DescribeRemediationConfigurationsRequest' },
)

export type DescribeRemediationConfigurationsRequest = Static<
  typeof DescribeRemediationConfigurationsRequestSchema
>

export const RemediationExceptionSchema = Type.Object(
  {
    ConfigRuleName: Type.Intersect([
      ConfigRuleNameSchema,
      Type.Any({ description: 'The name of the Config rule.' }),
    ]),
    ResourceType: Type.Intersect([
      StringWithCharLimit256Schema,
      Type.Any({ description: 'The type of a resource.' }),
    ]),
    ResourceId: Type.Intersect([
      StringWithCharLimit1024Schema,
      Type.Any({ description: 'The ID of the resource (for example., sg-xxxxxx).' }),
    ]),
    Message: Type.Optional(
      Type.Intersect([
        StringWithCharLimit1024Schema,
        Type.Any({ description: 'An explanation of an remediation exception.' }),
      ]),
    ),
    ExpirationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time when the remediation exception will be deleted.' }),
      ]),
    ),
  },
  {
    ref: 'RemediationException',
    description:
      'An object that represents the details about the remediation exception. The details include the rule name, an explanation of an exception, the time when the exception will be deleted, the resource ID, and resource type. ',
  },
)

export type RemediationException = Static<typeof RemediationExceptionSchema>

export const RemediationExceptionsSchema = Type.Array(RemediationExceptionSchema, {
  ref: 'RemediationExceptions',
  minItems: 0,
  maxItems: 25,
})

export type RemediationExceptions = Static<typeof RemediationExceptionsSchema>

export const DescribeRemediationExceptionsResponseSchema = Type.Object(
  {
    RemediationExceptions: Type.Optional(
      Type.Intersect([
        RemediationExceptionsSchema,
        Type.Any({ description: 'Returns a list of remediation exception objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRemediationExceptionsResponse' },
)

export type DescribeRemediationExceptionsResponse = Static<
  typeof DescribeRemediationExceptionsResponseSchema
>

export const DescribeRemediationExceptionsRequestSchema = Type.Object(
  {
    ConfigRuleName: Type.Intersect([
      ConfigRuleNameSchema,
      Type.Any({ description: 'The name of the Config rule.' }),
    ]),
    ResourceKeys: Type.Optional(
      Type.Intersect([
        RemediationExceptionResourceKeysSchema,
        Type.Any({
          description:
            'An exception list of resource exception keys to be processed with the current request. Config adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource keys. ',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of RemediationExceptionResourceKey returned on each page. The default is 25. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRemediationExceptionsRequest' },
)

export type DescribeRemediationExceptionsRequest = Static<
  typeof DescribeRemediationExceptionsRequestSchema
>

export const RemediationExecutionStateSchema = Type.Union(
  [
    Type.Literal('QUEUED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'RemediationExecutionState' },
)

export type RemediationExecutionState = Static<typeof RemediationExecutionStateSchema>

export const RemediationExecutionStepStateSchema = Type.Union(
  [Type.Literal('SUCCEEDED'), Type.Literal('PENDING'), Type.Literal('FAILED')],
  { ref: 'RemediationExecutionStepState' },
)

export type RemediationExecutionStepState = Static<typeof RemediationExecutionStepStateSchema>

export const RemediationExecutionStepSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The details of the step.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        RemediationExecutionStepStateSchema,
        Type.Any({ description: 'The valid status of the step.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'An error message if the step was interrupted during execution.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([DateSchema, Type.Any({ description: 'The time when the step started.' })]),
    ),
    StopTime: Type.Optional(
      Type.Intersect([DateSchema, Type.Any({ description: 'The time when the step stopped.' })]),
    ),
  },
  { ref: 'RemediationExecutionStep', description: 'Name of the step from the SSM document.' },
)

export type RemediationExecutionStep = Static<typeof RemediationExecutionStepSchema>

export const RemediationExecutionStepsSchema = Type.Array(RemediationExecutionStepSchema, {
  ref: 'RemediationExecutionSteps',
})

export type RemediationExecutionSteps = Static<typeof RemediationExecutionStepsSchema>

export const RemediationExecutionStatusSchema = Type.Object(
  {
    ResourceKey: Type.Optional(ResourceKeySchema),
    State: Type.Optional(
      Type.Intersect([
        RemediationExecutionStateSchema,
        Type.Any({ description: 'ENUM of the values.' }),
      ]),
    ),
    StepDetails: Type.Optional(
      Type.Intersect([
        RemediationExecutionStepsSchema,
        Type.Any({ description: 'Details of every step.' }),
      ]),
    ),
    InvocationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'Start time when the remediation was executed.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time when the remediation execution was last updated.' }),
      ]),
    ),
  },
  {
    ref: 'RemediationExecutionStatus',
    description:
      'Provides details of the current status of the invoked remediation action for that resource.',
  },
)

export type RemediationExecutionStatus = Static<typeof RemediationExecutionStatusSchema>

export const RemediationExecutionStatusesSchema = Type.Array(RemediationExecutionStatusSchema, {
  ref: 'RemediationExecutionStatuses',
})

export type RemediationExecutionStatuses = Static<typeof RemediationExecutionStatusesSchema>

export const DescribeRemediationExecutionStatusResponseSchema = Type.Object(
  {
    RemediationExecutionStatuses: Type.Optional(
      Type.Intersect([
        RemediationExecutionStatusesSchema,
        Type.Any({ description: 'Returns a list of remediation execution statuses objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRemediationExecutionStatusResponse' },
)

export type DescribeRemediationExecutionStatusResponse = Static<
  typeof DescribeRemediationExecutionStatusResponseSchema
>

export const DescribeRemediationExecutionStatusRequestSchema = Type.Object(
  {
    ConfigRuleName: Type.Intersect([
      ConfigRuleNameSchema,
      Type.Any({ description: 'A list of Config rule names.' }),
    ]),
    ResourceKeys: Type.Optional(
      Type.Intersect([
        ResourceKeysSchema,
        Type.Any({
          description:
            'A list of resource keys to be processed with the current request. Each element in the list consists of the resource type and resource ID. ',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of RemediationExecutionStatuses returned on each page. The default is maximum. If you specify 0, Config uses the default. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRemediationExecutionStatusRequest' },
)

export type DescribeRemediationExecutionStatusRequest = Static<
  typeof DescribeRemediationExecutionStatusRequestSchema
>

export const RetentionPeriodInDaysSchema = Type.Integer({
  ref: 'RetentionPeriodInDays',
  minimum: 30,
  maximum: 2557,
})

export type RetentionPeriodInDays = Static<typeof RetentionPeriodInDaysSchema>

export const RetentionConfigurationSchema = Type.Object(
  {
    Name: Type.Intersect([
      RetentionConfigurationNameSchema,
      Type.Any({ description: 'The name of the retention configuration object.' }),
    ]),
    RetentionPeriodInDays: Type.Intersect([
      RetentionPeriodInDaysSchema,
      Type.Any({
        description:
          '<p>Number of days Config stores your historical information.</p> <note> <p>Currently, only applicable to the configuration item history.</p> </note>',
      }),
    ]),
  },
  {
    ref: 'RetentionConfiguration',
    description:
      'An object with the name of the retention configuration and the retention period in days. The object stores the configuration for data retention in Config.',
  },
)

export type RetentionConfiguration = Static<typeof RetentionConfigurationSchema>

export const RetentionConfigurationListSchema = Type.Array(RetentionConfigurationSchema, {
  ref: 'RetentionConfigurationList',
})

export type RetentionConfigurationList = Static<typeof RetentionConfigurationListSchema>

export const DescribeRetentionConfigurationsResponseSchema = Type.Object(
  {
    RetentionConfigurations: Type.Optional(
      Type.Intersect([
        RetentionConfigurationListSchema,
        Type.Any({ description: 'Returns a retention configuration object.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRetentionConfigurationsResponse' },
)

export type DescribeRetentionConfigurationsResponse = Static<
  typeof DescribeRetentionConfigurationsResponseSchema
>

export const RetentionConfigurationNameListSchema = Type.Array(RetentionConfigurationNameSchema, {
  ref: 'RetentionConfigurationNameList',
  minItems: 0,
  maxItems: 1,
})

export type RetentionConfigurationNameList = Static<typeof RetentionConfigurationNameListSchema>

export const DescribeRetentionConfigurationsRequestSchema = Type.Object(
  {
    RetentionConfigurationNames: Type.Optional(
      Type.Intersect([
        RetentionConfigurationNameListSchema,
        Type.Any({
          description:
            '<p>A list of names of retention configurations for which you want details. If you do not specify a name, Config returns details for all the retention configurations for that account.</p> <note> <p>Currently, Config supports only one retention configuration per region in your account.</p> </note>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRetentionConfigurationsRequest' },
)

export type DescribeRetentionConfigurationsRequest = Static<
  typeof DescribeRetentionConfigurationsRequestSchema
>

export const EvaluationResultQualifierSchema = Type.Object(
  {
    ConfigRuleName: Type.Optional(
      Type.Intersect([
        ConfigRuleNameSchema,
        Type.Any({ description: 'The name of the Config rule that was used in the evaluation.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({ description: 'The type of Amazon Web Services resource that was evaluated.' }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        BaseResourceIdSchema,
        Type.Any({ description: 'The ID of the evaluated Amazon Web Services resource.' }),
      ]),
    ),
    EvaluationMode: Type.Optional(
      Type.Intersect([
        EvaluationModeSchema,
        Type.Any({
          description: 'The mode of an evaluation. The valid values are Detective or Proactive.',
        }),
      ]),
    ),
  },
  {
    ref: 'EvaluationResultQualifier',
    description:
      'Identifies an Config rule that evaluated an Amazon Web Services resource, and provides the type and ID of the resource that the rule evaluated.',
  },
)

export type EvaluationResultQualifier = Static<typeof EvaluationResultQualifierSchema>

export const ResourceEvaluationIdSchema = Type.String({
  ref: 'ResourceEvaluationId',
  minLength: 1,
  maxLength: 128,
})

export type ResourceEvaluationId = Static<typeof ResourceEvaluationIdSchema>

export const EvaluationResultIdentifierSchema = Type.Object(
  {
    EvaluationResultQualifier: Type.Optional(
      Type.Intersect([
        EvaluationResultQualifierSchema,
        Type.Any({
          description:
            'Identifies an Config rule used to evaluate an Amazon Web Services resource, and provides the type and ID of the evaluated resource.',
        }),
      ]),
    ),
    OrderingTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The time of the event that triggered the evaluation of your Amazon Web Services resources. The time can indicate when Config delivered a configuration item change notification, or it can indicate when Config delivered the configuration snapshot, depending on which event triggered the evaluation.',
        }),
      ]),
    ),
    ResourceEvaluationId: Type.Optional(
      Type.Intersect([
        ResourceEvaluationIdSchema,
        Type.Any({ description: 'A Unique ID for an evaluation result.' }),
      ]),
    ),
  },
  { ref: 'EvaluationResultIdentifier', description: 'Uniquely identifies an evaluation result.' },
)

export type EvaluationResultIdentifier = Static<typeof EvaluationResultIdentifierSchema>

export const AggregateEvaluationResultSchema = Type.Object(
  {
    EvaluationResultIdentifier: Type.Optional(
      Type.Intersect([
        EvaluationResultIdentifierSchema,
        Type.Any({ description: 'Uniquely identifies the evaluation result.' }),
      ]),
    ),
    ComplianceType: Type.Optional(
      Type.Intersect([
        ComplianceTypeSchema,
        Type.Any({
          description:
            '<p>The resource compliance status.</p> <p>For the <code>AggregationEvaluationResult</code> data type, Config supports only the <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. Config does not support the <code>NOT_APPLICABLE</code> and <code>INSUFFICIENT_DATA</code> value.</p>',
        }),
      ]),
    ),
    ResultRecordedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time when Config recorded the aggregate evaluation result.' }),
      ]),
    ),
    ConfigRuleInvokedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The time when the Config rule evaluated the Amazon Web Services resource.',
        }),
      ]),
    ),
    Annotation: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            'Supplementary information about how the agrregate evaluation determined the compliance.',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The 12-digit account ID of the source account.' }),
      ]),
    ),
    AwsRegion: Type.Optional(
      Type.Intersect([
        AwsRegionSchema,
        Type.Any({ description: 'The source region from where the data is aggregated.' }),
      ]),
    ),
  },
  {
    ref: 'AggregateEvaluationResult',
    description:
      'The details of an Config evaluation for an account ID and region in an aggregator. Provides the Amazon Web Services resource that was evaluated, the compliance of the resource, related time stamps, and supplementary information. ',
  },
)

export type AggregateEvaluationResult = Static<typeof AggregateEvaluationResultSchema>

export const AggregateEvaluationResultListSchema = Type.Array(AggregateEvaluationResultSchema, {
  ref: 'AggregateEvaluationResultList',
})

export type AggregateEvaluationResultList = Static<typeof AggregateEvaluationResultListSchema>

export const GetAggregateComplianceDetailsByConfigRuleResponseSchema = Type.Object(
  {
    AggregateEvaluationResults: Type.Optional(
      Type.Intersect([
        AggregateEvaluationResultListSchema,
        Type.Any({ description: 'Returns an AggregateEvaluationResults object.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'GetAggregateComplianceDetailsByConfigRuleResponse' },
)

export type GetAggregateComplianceDetailsByConfigRuleResponse = Static<
  typeof GetAggregateComplianceDetailsByConfigRuleResponseSchema
>

export const GetAggregateComplianceDetailsByConfigRuleRequestSchema = Type.Object(
  {
    ConfigurationAggregatorName: Type.Intersect([
      ConfigurationAggregatorNameSchema,
      Type.Any({ description: 'The name of the configuration aggregator.' }),
    ]),
    ConfigRuleName: Type.Intersect([
      ConfigRuleNameSchema,
      Type.Any({
        description: 'The name of the Config rule for which you want compliance information.',
      }),
    ]),
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({ description: 'The 12-digit account ID of the source account.' }),
    ]),
    AwsRegion: Type.Intersect([
      AwsRegionSchema,
      Type.Any({ description: 'The source region from where the data is aggregated.' }),
    ]),
    ComplianceType: Type.Optional(
      Type.Intersect([
        ComplianceTypeSchema,
        Type.Any({
          description:
            '<p>The resource compliance status.</p> <note> <p>For the <code>GetAggregateComplianceDetailsByConfigRuleRequest</code> data type, Config supports only the <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. Config does not support the <code>NOT_APPLICABLE</code> and <code>INSUFFICIENT_DATA</code> values.</p> </note>',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of evaluation results returned on each page. The default is 50. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'GetAggregateComplianceDetailsByConfigRuleRequest' },
)

export type GetAggregateComplianceDetailsByConfigRuleRequest = Static<
  typeof GetAggregateComplianceDetailsByConfigRuleRequestSchema
>

export const ComplianceSummarySchema = Type.Object(
  {
    CompliantResourceCount: Type.Optional(
      Type.Intersect([
        ComplianceContributorCountSchema,
        Type.Any({
          description:
            'The number of Config rules or Amazon Web Services resources that are compliant, up to a maximum of 25 for rules and 100 for resources.',
        }),
      ]),
    ),
    NonCompliantResourceCount: Type.Optional(
      Type.Intersect([
        ComplianceContributorCountSchema,
        Type.Any({
          description:
            'The number of Config rules or Amazon Web Services resources that are noncompliant, up to a maximum of 25 for rules and 100 for resources.',
        }),
      ]),
    ),
    ComplianceSummaryTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time that Config created the compliance summary.' }),
      ]),
    ),
  },
  {
    ref: 'ComplianceSummary',
    description:
      'The number of Config rules or Amazon Web Services resources that are compliant and noncompliant.',
  },
)

export type ComplianceSummary = Static<typeof ComplianceSummarySchema>

export const AggregateComplianceCountSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description: 'The 12-digit account ID or region based on the GroupByKey value.',
        }),
      ]),
    ),
    ComplianceSummary: Type.Optional(
      Type.Intersect([
        ComplianceSummarySchema,
        Type.Any({ description: 'The number of compliant and noncompliant Config rules.' }),
      ]),
    ),
  },
  {
    ref: 'AggregateComplianceCount',
    description:
      'Returns the number of compliant and noncompliant rules for one or more accounts and regions in an aggregator.',
  },
)

export type AggregateComplianceCount = Static<typeof AggregateComplianceCountSchema>

export const AggregateComplianceCountListSchema = Type.Array(AggregateComplianceCountSchema, {
  ref: 'AggregateComplianceCountList',
})

export type AggregateComplianceCountList = Static<typeof AggregateComplianceCountListSchema>

export const GetAggregateConfigRuleComplianceSummaryResponseSchema = Type.Object(
  {
    GroupByKey: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({ description: 'Groups the result based on ACCOUNT_ID or AWS_REGION.' }),
      ]),
    ),
    AggregateComplianceCounts: Type.Optional(
      Type.Intersect([
        AggregateComplianceCountListSchema,
        Type.Any({ description: 'Returns a list of AggregateComplianceCounts object.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'GetAggregateConfigRuleComplianceSummaryResponse' },
)

export type GetAggregateConfigRuleComplianceSummaryResponse = Static<
  typeof GetAggregateConfigRuleComplianceSummaryResponseSchema
>

export const ConfigRuleComplianceSummaryFiltersSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The 12-digit account ID of the source account.' }),
      ]),
    ),
    AwsRegion: Type.Optional(
      Type.Intersect([
        AwsRegionSchema,
        Type.Any({ description: 'The source region where the data is aggregated.' }),
      ]),
    ),
  },
  {
    ref: 'ConfigRuleComplianceSummaryFilters',
    description: 'Filters the results based on the account IDs and regions.',
  },
)

export type ConfigRuleComplianceSummaryFilters = Static<
  typeof ConfigRuleComplianceSummaryFiltersSchema
>

export const ConfigRuleComplianceSummaryGroupKeySchema = Type.Union(
  [Type.Literal('ACCOUNT_ID'), Type.Literal('AWS_REGION')],
  { ref: 'ConfigRuleComplianceSummaryGroupKey' },
)

export type ConfigRuleComplianceSummaryGroupKey = Static<
  typeof ConfigRuleComplianceSummaryGroupKeySchema
>

export const GetAggregateConfigRuleComplianceSummaryRequestSchema = Type.Object(
  {
    ConfigurationAggregatorName: Type.Intersect([
      ConfigurationAggregatorNameSchema,
      Type.Any({ description: 'The name of the configuration aggregator.' }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        ConfigRuleComplianceSummaryFiltersSchema,
        Type.Any({
          description:
            'Filters the results based on the ConfigRuleComplianceSummaryFilters object.',
        }),
      ]),
    ),
    GroupByKey: Type.Optional(
      Type.Intersect([
        ConfigRuleComplianceSummaryGroupKeySchema,
        Type.Any({ description: 'Groups the result based on ACCOUNT_ID or AWS_REGION.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        GroupByAPILimitSchema,
        Type.Any({
          description:
            'The maximum number of evaluation results returned on each page. The default is 1000. You cannot specify a number greater than 1000. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'GetAggregateConfigRuleComplianceSummaryRequest' },
)

export type GetAggregateConfigRuleComplianceSummaryRequest = Static<
  typeof GetAggregateConfigRuleComplianceSummaryRequestSchema
>

export const AggregateConformancePackComplianceCountSchema = Type.Object(
  {
    CompliantConformancePackCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Number of compliant conformance packs.' }),
      ]),
    ),
    NonCompliantConformancePackCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Number of noncompliant conformance packs.' }),
      ]),
    ),
  },
  {
    ref: 'AggregateConformancePackComplianceCount',
    description: 'The number of conformance packs that are compliant and noncompliant.',
  },
)

export type AggregateConformancePackComplianceCount = Static<
  typeof AggregateConformancePackComplianceCountSchema
>

export const AggregateConformancePackComplianceSummarySchema = Type.Object(
  {
    ComplianceSummary: Type.Optional(
      Type.Intersect([
        AggregateConformancePackComplianceCountSchema,
        Type.Any({
          description: 'Returns an <code>AggregateConformancePackComplianceCount</code> object. ',
        }),
      ]),
    ),
    GroupName: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            'Groups the result based on Amazon Web Services account ID or Amazon Web Services Region.',
        }),
      ]),
    ),
  },
  {
    ref: 'AggregateConformancePackComplianceSummary',
    description: 'Provides a summary of compliance based on either account ID or region. ',
  },
)

export type AggregateConformancePackComplianceSummary = Static<
  typeof AggregateConformancePackComplianceSummarySchema
>

export const AggregateConformancePackComplianceSummaryListSchema = Type.Array(
  AggregateConformancePackComplianceSummarySchema,
  { ref: 'AggregateConformancePackComplianceSummaryList' },
)

export type AggregateConformancePackComplianceSummaryList = Static<
  typeof AggregateConformancePackComplianceSummaryListSchema
>

export const GetAggregateConformancePackComplianceSummaryResponseSchema = Type.Object(
  {
    AggregateConformancePackComplianceSummaries: Type.Optional(
      Type.Intersect([
        AggregateConformancePackComplianceSummaryListSchema,
        Type.Any({
          description:
            'Returns a list of <code>AggregateConformancePackComplianceSummary</code> object.',
        }),
      ]),
    ),
    GroupByKey: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            'Groups the result based on Amazon Web Services account ID or Amazon Web Services Region.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'GetAggregateConformancePackComplianceSummaryResponse' },
)

export type GetAggregateConformancePackComplianceSummaryResponse = Static<
  typeof GetAggregateConformancePackComplianceSummaryResponseSchema
>

export const AggregateConformancePackComplianceSummaryFiltersSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The 12-digit Amazon Web Services account ID of the source account.',
        }),
      ]),
    ),
    AwsRegion: Type.Optional(
      Type.Intersect([
        AwsRegionSchema,
        Type.Any({
          description: 'The source Amazon Web Services Region from where the data is aggregated.',
        }),
      ]),
    ),
  },
  {
    ref: 'AggregateConformancePackComplianceSummaryFilters',
    description: 'Filters the results based on account ID and region. ',
  },
)

export type AggregateConformancePackComplianceSummaryFilters = Static<
  typeof AggregateConformancePackComplianceSummaryFiltersSchema
>

export const AggregateConformancePackComplianceSummaryGroupKeySchema = Type.Union(
  [Type.Literal('ACCOUNT_ID'), Type.Literal('AWS_REGION')],
  { ref: 'AggregateConformancePackComplianceSummaryGroupKey' },
)

export type AggregateConformancePackComplianceSummaryGroupKey = Static<
  typeof AggregateConformancePackComplianceSummaryGroupKeySchema
>

export const GetAggregateConformancePackComplianceSummaryRequestSchema = Type.Object(
  {
    ConfigurationAggregatorName: Type.Intersect([
      ConfigurationAggregatorNameSchema,
      Type.Any({ description: 'The name of the configuration aggregator.' }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        AggregateConformancePackComplianceSummaryFiltersSchema,
        Type.Any({
          description:
            'Filters the results based on the <code>AggregateConformancePackComplianceSummaryFilters</code> object.',
        }),
      ]),
    ),
    GroupByKey: Type.Optional(
      Type.Intersect([
        AggregateConformancePackComplianceSummaryGroupKeySchema,
        Type.Any({
          description:
            'Groups the result based on Amazon Web Services account ID or Amazon Web Services Region.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of results returned on each page. The default is maximum. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'GetAggregateConformancePackComplianceSummaryRequest' },
)

export type GetAggregateConformancePackComplianceSummaryRequest = Static<
  typeof GetAggregateConformancePackComplianceSummaryRequestSchema
>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const GroupedResourceCountSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      StringWithCharLimit256Schema,
      Type.Any({
        description:
          'The name of the group that can be region, account ID, or resource type. For example, region1, region2 if the region was chosen as <code>GroupByKey</code>.',
      }),
    ]),
    ResourceCount: Type.Intersect([
      LongSchema,
      Type.Any({ description: 'The number of resources in the group.' }),
    ]),
  },
  {
    ref: 'GroupedResourceCount',
    description: 'The count of resources that are grouped by the group name.',
  },
)

export type GroupedResourceCount = Static<typeof GroupedResourceCountSchema>

export const GroupedResourceCountListSchema = Type.Array(GroupedResourceCountSchema, {
  ref: 'GroupedResourceCountList',
})

export type GroupedResourceCountList = Static<typeof GroupedResourceCountListSchema>

export const GetAggregateDiscoveredResourceCountsResponseSchema = Type.Object(
  {
    TotalDiscoveredResources: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'The total number of resources that are present in an aggregator with the filters that you provide.',
      }),
    ]),
    GroupByKey: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            'The key passed into the request object. If <code>GroupByKey</code> is not provided, the result will be empty.',
        }),
      ]),
    ),
    GroupedResourceCounts: Type.Optional(
      Type.Intersect([
        GroupedResourceCountListSchema,
        Type.Any({ description: 'Returns a list of GroupedResourceCount objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'GetAggregateDiscoveredResourceCountsResponse' },
)

export type GetAggregateDiscoveredResourceCountsResponse = Static<
  typeof GetAggregateDiscoveredResourceCountsResponseSchema
>

export const ResourceCountFiltersSchema = Type.Object(
  {
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The type of the Amazon Web Services resource.' }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The 12-digit ID of the account.' }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        AwsRegionSchema,
        Type.Any({ description: 'The region where the account is located.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceCountFilters',
    description: 'Filters the resource count based on account ID, region, and resource type.',
  },
)

export type ResourceCountFilters = Static<typeof ResourceCountFiltersSchema>

export const ResourceCountGroupKeySchema = Type.Union(
  [Type.Literal('RESOURCE_TYPE'), Type.Literal('ACCOUNT_ID'), Type.Literal('AWS_REGION')],
  { ref: 'ResourceCountGroupKey' },
)

export type ResourceCountGroupKey = Static<typeof ResourceCountGroupKeySchema>

export const GetAggregateDiscoveredResourceCountsRequestSchema = Type.Object(
  {
    ConfigurationAggregatorName: Type.Intersect([
      ConfigurationAggregatorNameSchema,
      Type.Any({ description: 'The name of the configuration aggregator.' }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        ResourceCountFiltersSchema,
        Type.Any({
          description: 'Filters the results based on the <code>ResourceCountFilters</code> object.',
        }),
      ]),
    ),
    GroupByKey: Type.Optional(
      Type.Intersect([
        ResourceCountGroupKeySchema,
        Type.Any({ description: 'The key to group the resource counts.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        GroupByAPILimitSchema,
        Type.Any({
          description:
            'The maximum number of <a>GroupedResourceCount</a> objects returned on each page. The default is 1000. You cannot specify a number greater than 1000. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'GetAggregateDiscoveredResourceCountsRequest' },
)

export type GetAggregateDiscoveredResourceCountsRequest = Static<
  typeof GetAggregateDiscoveredResourceCountsRequestSchema
>

export const ConfigurationItemMD5HashSchema = Type.String({ ref: 'ConfigurationItemMD5Hash' })

export type ConfigurationItemMD5Hash = Static<typeof ConfigurationItemMD5HashSchema>

export const ValueSchema = Type.String({ ref: 'Value' })

export type Value = Static<typeof ValueSchema>

export const TagsSchema = Type.Record(Type.String(), ValueSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const RelatedEventSchema = Type.String({ ref: 'RelatedEvent' })

export type RelatedEvent = Static<typeof RelatedEventSchema>

export const RelatedEventListSchema = Type.Array(RelatedEventSchema, { ref: 'RelatedEventList' })

export type RelatedEventList = Static<typeof RelatedEventListSchema>

export const RelationshipNameSchema = Type.String({ ref: 'RelationshipName' })

export type RelationshipName = Static<typeof RelationshipNameSchema>

export const RelationshipSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The resource type of the related resource.' }),
      ]),
    ),
    resourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The ID of the related resource (for example, <code>sg-xxxxxx</code>).',
        }),
      ]),
    ),
    resourceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The custom name of the related resource, if available.' }),
      ]),
    ),
    relationshipName: Type.Optional(
      Type.Intersect([
        RelationshipNameSchema,
        Type.Any({ description: 'The type of relationship with the related resource.' }),
      ]),
    ),
  },
  {
    ref: 'Relationship',
    description: 'The relationship of the related resource to the main resource.',
  },
)

export type Relationship = Static<typeof RelationshipSchema>

export const RelationshipListSchema = Type.Array(RelationshipSchema, { ref: 'RelationshipList' })

export type RelationshipList = Static<typeof RelationshipListSchema>

export const ConfigurationItemSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version number of the resource configuration.' }),
      ]),
    ),
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The 12-digit Amazon Web Services account ID associated with the resource.',
        }),
      ]),
    ),
    configurationItemCaptureTime: Type.Optional(
      Type.Intersect([
        ConfigurationItemCaptureTimeSchema,
        Type.Any({ description: 'The time when the configuration recording was initiated.' }),
      ]),
    ),
    configurationItemStatus: Type.Optional(
      Type.Intersect([
        ConfigurationItemStatusSchema,
        Type.Any({
          description:
            '<p>The configuration item status. The valid values are:</p> <ul> <li> <p>OK – The resource configuration has been updated</p> </li> <li> <p>ResourceDiscovered – The resource was newly discovered</p> </li> <li> <p>ResourceNotRecorded – The resource was discovered but its configuration was not recorded since the recorder excludes the recording of resources of this type</p> </li> <li> <p>ResourceDeleted – The resource was deleted</p> </li> <li> <p>ResourceDeletedNotRecorded – The resource was deleted but its configuration was not recorded since the recorder excludes the recording of resources of this type</p> </li> </ul> <note> <p>The CIs do not incur any cost.</p> </note>',
        }),
      ]),
    ),
    configurationStateId: Type.Optional(
      Type.Intersect([
        ConfigurationStateIdSchema,
        Type.Any({
          description:
            'An identifier that indicates the ordering of the configuration items of a resource.',
        }),
      ]),
    ),
    configurationItemMD5Hash: Type.Optional(
      Type.Intersect([
        ConfigurationItemMD5HashSchema,
        Type.Any({
          description:
            "<p>Unique MD5 hash that represents the configuration item's state.</p> <p>You can use MD5 hash to compare the states of two or more configuration items that are associated with the same resource.</p>",
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) associated with the resource.' }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The type of Amazon Web Services resource.' }),
      ]),
    ),
    resourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the resource (for example, <code>sg-xxxxxx</code>).' }),
      ]),
    ),
    resourceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The custom name of the resource, if available.' }),
      ]),
    ),
    awsRegion: Type.Optional(
      Type.Intersect([
        AwsRegionSchema,
        Type.Any({ description: 'The region where the resource resides.' }),
      ]),
    ),
    availabilityZone: Type.Optional(
      Type.Intersect([
        AvailabilityZoneSchema,
        Type.Any({ description: 'The Availability Zone associated with the resource.' }),
      ]),
    ),
    resourceCreationTime: Type.Optional(
      Type.Intersect([
        ResourceCreationTimeSchema,
        Type.Any({ description: 'The time stamp when the resource was created.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'A mapping of key value tags associated with the resource.' }),
      ]),
    ),
    relatedEvents: Type.Optional(
      Type.Intersect([
        RelatedEventListSchema,
        Type.Any({
          description:
            '<p>A list of CloudTrail event IDs.</p> <p>A populated field indicates that the current configuration was initiated by the events recorded in the CloudTrail log. For more information about CloudTrail, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/what_is_cloud_trail_top_level.html">What Is CloudTrail</a>.</p> <p>An empty field indicates that the current configuration was not initiated by any event. As of Version 1.3, the relatedEvents field is empty. You can access the <a href="https://docs.aws.amazon.com/awscloudtrail/latest/APIReference/API_LookupEvents.html">LookupEvents API</a> in the <i>CloudTrail API Reference</i> to retrieve the events for the resource.</p>',
        }),
      ]),
    ),
    relationships: Type.Optional(
      Type.Intersect([
        RelationshipListSchema,
        Type.Any({ description: 'A list of related Amazon Web Services resources.' }),
      ]),
    ),
    configuration: Type.Optional(
      Type.Intersect([
        ConfigurationSchema,
        Type.Any({ description: 'The description of the resource configuration.' }),
      ]),
    ),
    supplementaryConfiguration: Type.Optional(
      Type.Intersect([
        SupplementaryConfigurationSchema,
        Type.Any({
          description:
            'Configuration attributes that Config returns for certain resource types to supplement the information returned for the <code>configuration</code> parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfigurationItem',
    description: 'A list that contains detailed configurations of a specified resource.',
  },
)

export type ConfigurationItem = Static<typeof ConfigurationItemSchema>

export const GetAggregateResourceConfigResponseSchema = Type.Object(
  {
    ConfigurationItem: Type.Optional(
      Type.Intersect([
        ConfigurationItemSchema,
        Type.Any({ description: 'Returns a <code>ConfigurationItem</code> object.' }),
      ]),
    ),
  },
  { ref: 'GetAggregateResourceConfigResponse' },
)

export type GetAggregateResourceConfigResponse = Static<
  typeof GetAggregateResourceConfigResponseSchema
>

export const GetAggregateResourceConfigRequestSchema = Type.Object(
  {
    ConfigurationAggregatorName: Type.Intersect([
      ConfigurationAggregatorNameSchema,
      Type.Any({ description: 'The name of the configuration aggregator.' }),
    ]),
    ResourceIdentifier: Type.Intersect([
      AggregateResourceIdentifierSchema,
      Type.Any({ description: 'An object that identifies aggregate resource.' }),
    ]),
  },
  { ref: 'GetAggregateResourceConfigRequest' },
)

export type GetAggregateResourceConfigRequest = Static<
  typeof GetAggregateResourceConfigRequestSchema
>

export const OversizedConfigurationItemExceptionSchema = Type.Any({
  ref: 'OversizedConfigurationItemException',
})

export type OversizedConfigurationItemException = Static<
  typeof OversizedConfigurationItemExceptionSchema
>

export const ResourceNotDiscoveredExceptionSchema = Type.Any({
  ref: 'ResourceNotDiscoveredException',
})

export type ResourceNotDiscoveredException = Static<typeof ResourceNotDiscoveredExceptionSchema>

export const EvaluationResultSchema = Type.Object(
  {
    EvaluationResultIdentifier: Type.Optional(
      Type.Intersect([
        EvaluationResultIdentifierSchema,
        Type.Any({ description: 'Uniquely identifies the evaluation result.' }),
      ]),
    ),
    ComplianceType: Type.Optional(
      Type.Intersect([
        ComplianceTypeSchema,
        Type.Any({
          description:
            '<p>Indicates whether the Amazon Web Services resource complies with the Config rule that evaluated it.</p> <p>For the <code>EvaluationResult</code> data type, Config supports only the <code>COMPLIANT</code>, <code>NON_COMPLIANT</code>, and <code>NOT_APPLICABLE</code> values. Config does not support the <code>INSUFFICIENT_DATA</code> value for the <code>EvaluationResult</code> data type.</p>',
        }),
      ]),
    ),
    ResultRecordedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time when Config recorded the evaluation result.' }),
      ]),
    ),
    ConfigRuleInvokedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The time when the Config rule evaluated the Amazon Web Services resource.',
        }),
      ]),
    ),
    Annotation: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            'Supplementary information about how the evaluation determined the compliance.',
        }),
      ]),
    ),
    ResultToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An encrypted token that associates an evaluation with an Config rule. The token identifies the rule, the Amazon Web Services resource being evaluated, and the event that triggered the evaluation.',
        }),
      ]),
    ),
  },
  {
    ref: 'EvaluationResult',
    description:
      'The details of an Config evaluation. Provides the Amazon Web Services resource that was evaluated, the compliance of the resource, related time stamps, and supplementary information.',
  },
)

export type EvaluationResult = Static<typeof EvaluationResultSchema>

export const EvaluationResultsSchema = Type.Array(EvaluationResultSchema, {
  ref: 'EvaluationResults',
})

export type EvaluationResults = Static<typeof EvaluationResultsSchema>

export const GetComplianceDetailsByConfigRuleResponseSchema = Type.Object(
  {
    EvaluationResults: Type.Optional(
      Type.Intersect([
        EvaluationResultsSchema,
        Type.Any({
          description:
            'Indicates whether the Amazon Web Services resource complies with the specified Config rule.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The string that you use in a subsequent request to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'GetComplianceDetailsByConfigRuleResponse', description: '<p/>' },
)

export type GetComplianceDetailsByConfigRuleResponse = Static<
  typeof GetComplianceDetailsByConfigRuleResponseSchema
>

export const GetComplianceDetailsByConfigRuleRequestSchema = Type.Object(
  {
    ConfigRuleName: Type.Intersect([
      StringWithCharLimit64Schema,
      Type.Any({
        description: 'The name of the Config rule for which you want compliance information.',
      }),
    ]),
    ComplianceTypes: Type.Optional(
      Type.Intersect([
        ComplianceTypesSchema,
        Type.Any({
          description:
            '<p>Filters the results by compliance.</p> <p> <code>INSUFFICIENT_DATA</code> is a valid <code>ComplianceType</code> that is returned when an Config rule cannot be evaluated. However, <code>INSUFFICIENT_DATA</code> cannot be used as a <code>ComplianceType</code> for filtering results.</p>',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of evaluation results returned on each page. The default is 10. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'GetComplianceDetailsByConfigRuleRequest', description: '<p/>' },
)

export type GetComplianceDetailsByConfigRuleRequest = Static<
  typeof GetComplianceDetailsByConfigRuleRequestSchema
>

export const GetComplianceDetailsByResourceResponseSchema = Type.Object(
  {
    EvaluationResults: Type.Optional(
      Type.Intersect([
        EvaluationResultsSchema,
        Type.Any({
          description:
            'Indicates whether the specified Amazon Web Services resource complies each Config rule.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string that you use in a subsequent request to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'GetComplianceDetailsByResourceResponse', description: '<p/>' },
)

export type GetComplianceDetailsByResourceResponse = Static<
  typeof GetComplianceDetailsByResourceResponseSchema
>

export const GetComplianceDetailsByResourceRequestSchema = Type.Object(
  {
    ResourceType: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            'The type of the Amazon Web Services resource for which you want compliance information.',
        }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        BaseResourceIdSchema,
        Type.Any({
          description:
            'The ID of the Amazon Web Services resource for which you want compliance information.',
        }),
      ]),
    ),
    ComplianceTypes: Type.Optional(
      Type.Intersect([
        ComplianceTypesSchema,
        Type.Any({
          description:
            '<p>Filters the results by compliance.</p> <p> <code>INSUFFICIENT_DATA</code> is a valid <code>ComplianceType</code> that is returned when an Config rule cannot be evaluated. However, <code>INSUFFICIENT_DATA</code> cannot be used as a <code>ComplianceType</code> for filtering results.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
    ResourceEvaluationId: Type.Optional(
      Type.Intersect([
        ResourceEvaluationIdSchema,
        Type.Any({
          description:
            '<p>The unique ID of Amazon Web Services resource execution for which you want to retrieve evaluation results. </p> <note> <p>You need to only provide either a <code>ResourceEvaluationID</code> or a <code>ResourceID </code>and <code>ResourceType</code>.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'GetComplianceDetailsByResourceRequest', description: '<p/>' },
)

export type GetComplianceDetailsByResourceRequest = Static<
  typeof GetComplianceDetailsByResourceRequestSchema
>

export const GetComplianceSummaryByConfigRuleResponseSchema = Type.Object(
  {
    ComplianceSummary: Type.Optional(
      Type.Intersect([
        ComplianceSummarySchema,
        Type.Any({
          description:
            'The number of Config rules that are compliant and the number that are noncompliant, up to a maximum of 25 for each.',
        }),
      ]),
    ),
  },
  { ref: 'GetComplianceSummaryByConfigRuleResponse', description: '<p/>' },
)

export type GetComplianceSummaryByConfigRuleResponse = Static<
  typeof GetComplianceSummaryByConfigRuleResponseSchema
>

export const ComplianceSummaryByResourceTypeSchema = Type.Object(
  {
    ResourceType: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({ description: 'The type of Amazon Web Services resource.' }),
      ]),
    ),
    ComplianceSummary: Type.Optional(
      Type.Intersect([
        ComplianceSummarySchema,
        Type.Any({
          description:
            'The number of Amazon Web Services resources that are compliant or noncompliant, up to a maximum of 100 for each.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComplianceSummaryByResourceType',
    description:
      'The number of Amazon Web Services resources of a specific type that are compliant or noncompliant, up to a maximum of 100 for each.',
  },
)

export type ComplianceSummaryByResourceType = Static<typeof ComplianceSummaryByResourceTypeSchema>

export const ComplianceSummariesByResourceTypeSchema = Type.Array(
  ComplianceSummaryByResourceTypeSchema,
  { ref: 'ComplianceSummariesByResourceType' },
)

export type ComplianceSummariesByResourceType = Static<
  typeof ComplianceSummariesByResourceTypeSchema
>

export const GetComplianceSummaryByResourceTypeResponseSchema = Type.Object(
  {
    ComplianceSummariesByResourceType: Type.Optional(
      Type.Intersect([
        ComplianceSummariesByResourceTypeSchema,
        Type.Any({
          description:
            'The number of resources that are compliant and the number that are noncompliant. If one or more resource types were provided with the request, the numbers are returned for each resource type. The maximum number returned is 100.',
        }),
      ]),
    ),
  },
  { ref: 'GetComplianceSummaryByResourceTypeResponse', description: '<p/>' },
)

export type GetComplianceSummaryByResourceTypeResponse = Static<
  typeof GetComplianceSummaryByResourceTypeResponseSchema
>

export const ResourceTypesSchema = Type.Array(StringWithCharLimit256Schema, {
  ref: 'ResourceTypes',
  minItems: 0,
  maxItems: 20,
})

export type ResourceTypes = Static<typeof ResourceTypesSchema>

export const GetComplianceSummaryByResourceTypeRequestSchema = Type.Object(
  {
    ResourceTypes: Type.Optional(
      Type.Intersect([
        ResourceTypesSchema,
        Type.Any({
          description:
            '<p>Specify one or more resource types to get the number of resources that are compliant and the number that are noncompliant for each resource type.</p> <p>For this request, you can specify an Amazon Web Services resource type such as <code>AWS::EC2::Instance</code>. You can specify that the resource type is an Amazon Web Services account by specifying <code>AWS::::Account</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetComplianceSummaryByResourceTypeRequest', description: '<p/>' },
)

export type GetComplianceSummaryByResourceTypeRequest = Static<
  typeof GetComplianceSummaryByResourceTypeRequestSchema
>

export const AnnotationSchema = Type.String({ ref: 'Annotation', minLength: 0, maxLength: 256 })

export type Annotation = Static<typeof AnnotationSchema>

export const ConformancePackEvaluationResultSchema = Type.Object(
  {
    ComplianceType: Type.Intersect([
      ConformancePackComplianceTypeSchema,
      Type.Any({
        description:
          'The compliance type. The allowed values are <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. <code>INSUFFICIENT_DATA</code> is not supported.',
      }),
    ]),
    EvaluationResultIdentifier: EvaluationResultIdentifierSchema,
    ConfigRuleInvokedTime: Type.Intersect([
      DateSchema,
      Type.Any({
        description: 'The time when Config rule evaluated Amazon Web Services resource.',
      }),
    ]),
    ResultRecordedTime: Type.Intersect([
      DateSchema,
      Type.Any({ description: 'The time when Config recorded the evaluation result. ' }),
    ]),
    Annotation: Type.Optional(
      Type.Intersect([
        AnnotationSchema,
        Type.Any({
          description:
            'Supplementary information about how the evaluation determined the compliance. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ConformancePackEvaluationResult',
    description:
      'The details of a conformance pack evaluation. Provides Config rule and Amazon Web Services resource type that was evaluated, the compliance of the conformance pack, related time stamps, and supplementary information. ',
  },
)

export type ConformancePackEvaluationResult = Static<typeof ConformancePackEvaluationResultSchema>

export const ConformancePackRuleEvaluationResultsListSchema = Type.Array(
  ConformancePackEvaluationResultSchema,
  { ref: 'ConformancePackRuleEvaluationResultsList', minItems: 0, maxItems: 100 },
)

export type ConformancePackRuleEvaluationResultsList = Static<
  typeof ConformancePackRuleEvaluationResultsListSchema
>

export const GetConformancePackComplianceDetailsResponseSchema = Type.Object(
  {
    ConformancePackName: Type.Intersect([
      ConformancePackNameSchema,
      Type.Any({ description: 'Name of the conformance pack.' }),
    ]),
    ConformancePackRuleEvaluationResults: Type.Optional(
      Type.Intersect([
        ConformancePackRuleEvaluationResultsListSchema,
        Type.Any({
          description: 'Returns a list of <code>ConformancePackEvaluationResult</code> objects.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'GetConformancePackComplianceDetailsResponse' },
)

export type GetConformancePackComplianceDetailsResponse = Static<
  typeof GetConformancePackComplianceDetailsResponseSchema
>

export const ConformancePackComplianceResourceIdsSchema = Type.Array(StringWithCharLimit256Schema, {
  ref: 'ConformancePackComplianceResourceIds',
  minItems: 0,
  maxItems: 5,
})

export type ConformancePackComplianceResourceIds = Static<
  typeof ConformancePackComplianceResourceIdsSchema
>

export const ConformancePackEvaluationFiltersSchema = Type.Object(
  {
    ConfigRuleNames: Type.Optional(
      Type.Intersect([
        ConformancePackConfigRuleNamesSchema,
        Type.Any({ description: 'Filters the results by Config rule names.' }),
      ]),
    ),
    ComplianceType: Type.Optional(
      Type.Intersect([
        ConformancePackComplianceTypeSchema,
        Type.Any({
          description:
            '<p>Filters the results by compliance.</p> <p>The allowed values are <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. <code>INSUFFICIENT_DATA</code> is not supported.</p>',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            'Filters the results by the resource type (for example, <code>"AWS::EC2::Instance"</code>). ',
        }),
      ]),
    ),
    ResourceIds: Type.Optional(
      Type.Intersect([
        ConformancePackComplianceResourceIdsSchema,
        Type.Any({
          description:
            '<p>Filters the results by resource IDs.</p> <note> <p>This is valid only when you provide resource type. If there is no resource type, you will see an error.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'ConformancePackEvaluationFilters',
    description:
      'Filters a conformance pack by Config rule names, compliance types, Amazon Web Services resource types, and resource IDs.',
  },
)

export type ConformancePackEvaluationFilters = Static<typeof ConformancePackEvaluationFiltersSchema>

export const GetConformancePackComplianceDetailsLimitSchema = Type.Integer({
  ref: 'GetConformancePackComplianceDetailsLimit',
  minimum: 0,
  maximum: 100,
})

export type GetConformancePackComplianceDetailsLimit = Static<
  typeof GetConformancePackComplianceDetailsLimitSchema
>

export const GetConformancePackComplianceDetailsRequestSchema = Type.Object(
  {
    ConformancePackName: Type.Intersect([
      ConformancePackNameSchema,
      Type.Any({ description: 'Name of the conformance pack.' }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        ConformancePackEvaluationFiltersSchema,
        Type.Any({ description: 'A <code>ConformancePackEvaluationFilters</code> object.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        GetConformancePackComplianceDetailsLimitSchema,
        Type.Any({
          description:
            'The maximum number of evaluation results returned on each page. If you do no specify a number, Config uses the default. The default is 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'GetConformancePackComplianceDetailsRequest' },
)

export type GetConformancePackComplianceDetailsRequest = Static<
  typeof GetConformancePackComplianceDetailsRequestSchema
>

export const ConformancePackComplianceSummarySchema = Type.Object(
  {
    ConformancePackName: Type.Intersect([
      ConformancePackNameSchema,
      Type.Any({ description: 'The name of the conformance pack name.' }),
    ]),
    ConformancePackComplianceStatus: Type.Intersect([
      ConformancePackComplianceTypeSchema,
      Type.Any({ description: 'The status of the conformance pack.' }),
    ]),
  },
  {
    ref: 'ConformancePackComplianceSummary',
    description: 'Summary includes the name and status of the conformance pack.',
  },
)

export type ConformancePackComplianceSummary = Static<typeof ConformancePackComplianceSummarySchema>

export const ConformancePackComplianceSummaryListSchema = Type.Array(
  ConformancePackComplianceSummarySchema,
  { ref: 'ConformancePackComplianceSummaryList', minItems: 1, maxItems: 5 },
)

export type ConformancePackComplianceSummaryList = Static<
  typeof ConformancePackComplianceSummaryListSchema
>

export const GetConformancePackComplianceSummaryResponseSchema = Type.Object(
  {
    ConformancePackComplianceSummaryList: Type.Optional(
      Type.Intersect([
        ConformancePackComplianceSummaryListSchema,
        Type.Any({
          description: 'A list of <code>ConformancePackComplianceSummary</code> objects. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'GetConformancePackComplianceSummaryResponse' },
)

export type GetConformancePackComplianceSummaryResponse = Static<
  typeof GetConformancePackComplianceSummaryResponseSchema
>

export const ConformancePackNamesToSummarizeListSchema = Type.Array(ConformancePackNameSchema, {
  ref: 'ConformancePackNamesToSummarizeList',
  minItems: 1,
  maxItems: 5,
})

export type ConformancePackNamesToSummarizeList = Static<
  typeof ConformancePackNamesToSummarizeListSchema
>

export const GetConformancePackComplianceSummaryRequestSchema = Type.Object(
  {
    ConformancePackNames: Type.Intersect([
      ConformancePackNamesToSummarizeListSchema,
      Type.Any({ description: 'Names of conformance packs.' }),
    ]),
    Limit: Type.Optional(
      Type.Intersect([
        PageSizeLimitSchema,
        Type.Any({ description: 'The maximum number of conformance packs returned on each page.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'GetConformancePackComplianceSummaryRequest' },
)

export type GetConformancePackComplianceSummaryRequest = Static<
  typeof GetConformancePackComplianceSummaryRequestSchema
>

export const GetCustomRulePolicyResponseSchema = Type.Object(
  {
    PolicyText: Type.Optional(
      Type.Intersect([
        PolicyTextSchema,
        Type.Any({
          description:
            'The policy definition containing the logic for your Config Custom Policy rule.',
        }),
      ]),
    ),
  },
  { ref: 'GetCustomRulePolicyResponse' },
)

export type GetCustomRulePolicyResponse = Static<typeof GetCustomRulePolicyResponseSchema>

export const GetCustomRulePolicyRequestSchema = Type.Object(
  {
    ConfigRuleName: Type.Optional(
      Type.Intersect([
        ConfigRuleNameSchema,
        Type.Any({ description: 'The name of your Config Custom Policy rule.' }),
      ]),
    ),
  },
  { ref: 'GetCustomRulePolicyRequest' },
)

export type GetCustomRulePolicyRequest = Static<typeof GetCustomRulePolicyRequestSchema>

export const ResourceCountSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description: 'The resource type (for example, <code>"AWS::EC2::Instance"</code>).',
        }),
      ]),
    ),
    count: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The number of resources.' })]),
    ),
  },
  {
    ref: 'ResourceCount',
    description: 'An object that contains the resource type and the number of resources.',
  },
)

export type ResourceCount = Static<typeof ResourceCountSchema>

export const ResourceCountsSchema = Type.Array(ResourceCountSchema, { ref: 'ResourceCounts' })

export type ResourceCounts = Static<typeof ResourceCountsSchema>

export const GetDiscoveredResourceCountsResponseSchema = Type.Object(
  {
    totalDiscoveredResources: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>The total number of resources that Config is recording in the region for your account. If you specify resource types in the request, Config returns only the total number of resources for those resource types.</p> <p class="title"> <b>Example</b> </p> <ol> <li> <p>Config is recording three resource types in the US East (Ohio) Region for your account: 25 EC2 instances, 20 IAM users, and 15 S3 buckets, for a total of 60 resources.</p> </li> <li> <p>You make a call to the <code>GetDiscoveredResourceCounts</code> action and specify the resource type, <code>"AWS::EC2::Instances"</code>, in the request.</p> </li> <li> <p>Config returns 25 for <code>totalDiscoveredResources</code>.</p> </li> </ol>',
        }),
      ]),
    ),
    resourceCounts: Type.Optional(
      Type.Intersect([
        ResourceCountsSchema,
        Type.Any({
          description:
            'The list of <code>ResourceCount</code> objects. Each object is listed in descending order by the number of resources.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The string that you use in a subsequent request to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'GetDiscoveredResourceCountsResponse' },
)

export type GetDiscoveredResourceCountsResponse = Static<
  typeof GetDiscoveredResourceCountsResponseSchema
>

export const GetDiscoveredResourceCountsRequestSchema = Type.Object(
  {
    resourceTypes: Type.Optional(
      Type.Intersect([
        ResourceTypesSchema,
        Type.Any({
          description:
            '<p>The comma-separated list that specifies the resource types that you want Config to return (for example, <code>"AWS::EC2::Instance"</code>, <code>"AWS::IAM::User"</code>).</p> <p>If a value for <code>resourceTypes</code> is not specified, Config returns all resource types that Config is recording in the region for your account.</p> <note> <p>If the configuration recorder is turned off, Config returns an empty list of <a>ResourceCount</a> objects. If the configuration recorder is not recording a specific resource type (for example, S3 buckets), that resource type is not returned in the list of <a>ResourceCount</a> objects.</p> </note>',
        }),
      ]),
    ),
    limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of <a>ResourceCount</a> objects returned on each page. The default is 100. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'GetDiscoveredResourceCountsRequest' },
)

export type GetDiscoveredResourceCountsRequest = Static<
  typeof GetDiscoveredResourceCountsRequestSchema
>

export const MemberAccountRuleStatusSchema = Type.Union(
  [
    Type.Literal('CREATE_SUCCESSFUL'),
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('DELETE_SUCCESSFUL'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('UPDATE_SUCCESSFUL'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('UPDATE_FAILED'),
  ],
  { ref: 'MemberAccountRuleStatus' },
)

export type MemberAccountRuleStatus = Static<typeof MemberAccountRuleStatusSchema>

export const MemberAccountStatusSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({ description: 'The 12-digit account ID of a member account.' }),
    ]),
    ConfigRuleName: Type.Intersect([
      StringWithCharLimit64Schema,
      Type.Any({ description: 'The name of Config rule deployed in the member account.' }),
    ]),
    MemberAccountRuleStatus: Type.Intersect([
      MemberAccountRuleStatusSchema,
      Type.Any({
        description:
          '<p>Indicates deployment status for Config rule in the member account. When management account calls <code>PutOrganizationConfigRule</code> action for the first time, Config rule status is created in the member account. When management account calls <code>PutOrganizationConfigRule</code> action for the second time, Config rule status is updated in the member account. Config rule status is deleted when the management account deletes <code>OrganizationConfigRule</code> and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>. </p> <p> Config sets the state of the rule to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when Config rule has been created in the member account. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when Config rule is being created in the member account.</p> </li> <li> <p> <code>CREATE_FAILED</code> when Config rule creation has failed in the member account.</p> </li> <li> <p> <code>DELETE_FAILED</code> when Config rule deletion has failed in the member account.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when Config rule is being deleted in the member account.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when Config rule has been deleted in the member account. </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when Config rule has been updated in the member account.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when Config rule is being updated in the member account.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when Config rule deletion has failed in the member account.</p> </li> </ul>',
      }),
    ]),
    ErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An error code that is returned when Config rule creation or deletion failed in the member account.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An error message indicating that Config rule account creation or deletion has failed due to an error in the member account.',
        }),
      ]),
    ),
    LastUpdateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The timestamp of the last status update.' }),
      ]),
    ),
  },
  {
    ref: 'MemberAccountStatus',
    description:
      'Organization Config rule creation or deletion status in each member account. This includes the name of the rule, the status, error code and error message when the rule creation or deletion failed.',
  },
)

export type MemberAccountStatus = Static<typeof MemberAccountStatusSchema>

export const OrganizationConfigRuleDetailedStatusSchema = Type.Array(MemberAccountStatusSchema, {
  ref: 'OrganizationConfigRuleDetailedStatus',
})

export type OrganizationConfigRuleDetailedStatus = Static<
  typeof OrganizationConfigRuleDetailedStatusSchema
>

export const GetOrganizationConfigRuleDetailedStatusResponseSchema = Type.Object(
  {
    OrganizationConfigRuleDetailedStatus: Type.Optional(
      Type.Intersect([
        OrganizationConfigRuleDetailedStatusSchema,
        Type.Any({ description: 'A list of <code>MemberAccountStatus</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'GetOrganizationConfigRuleDetailedStatusResponse' },
)

export type GetOrganizationConfigRuleDetailedStatusResponse = Static<
  typeof GetOrganizationConfigRuleDetailedStatusResponseSchema
>

export const StatusDetailFiltersSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The 12-digit account ID of the member account within an organization.',
        }),
      ]),
    ),
    MemberAccountRuleStatus: Type.Optional(
      Type.Intersect([
        MemberAccountRuleStatusSchema,
        Type.Any({
          description:
            '<p>Indicates deployment status for Config rule in the member account. When management account calls <code>PutOrganizationConfigRule</code> action for the first time, Config rule status is created in the member account. When management account calls <code>PutOrganizationConfigRule</code> action for the second time, Config rule status is updated in the member account. Config rule status is deleted when the management account deletes <code>OrganizationConfigRule</code> and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>. </p> <p>Config sets the state of the rule to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when Config rule has been created in the member account.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when Config rule is being created in the member account.</p> </li> <li> <p> <code>CREATE_FAILED</code> when Config rule creation has failed in the member account.</p> </li> <li> <p> <code>DELETE_FAILED</code> when Config rule deletion has failed in the member account.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when Config rule is being deleted in the member account.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when Config rule has been deleted in the member account.</p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when Config rule has been updated in the member account.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when Config rule is being updated in the member account.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when Config rule deletion has failed in the member account.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'StatusDetailFilters',
    description:
      'Status filter object to filter results based on specific member account ID or status type for an organization Config rule. ',
  },
)

export type StatusDetailFilters = Static<typeof StatusDetailFiltersSchema>

export const GetOrganizationConfigRuleDetailedStatusRequestSchema = Type.Object(
  {
    OrganizationConfigRuleName: Type.Intersect([
      OrganizationConfigRuleNameSchema,
      Type.Any({
        description:
          'The name of your organization Config rule for which you want status details for member accounts.',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        StatusDetailFiltersSchema,
        Type.Any({ description: 'A <code>StatusDetailFilters</code> object.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        CosmosPageLimitSchema,
        Type.Any({
          description:
            'The maximum number of <code>OrganizationConfigRuleDetailedStatus</code> returned on each page. If you do not specify a number, Config uses the default. The default is 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'GetOrganizationConfigRuleDetailedStatusRequest' },
)

export type GetOrganizationConfigRuleDetailedStatusRequest = Static<
  typeof GetOrganizationConfigRuleDetailedStatusRequestSchema
>

export const OrganizationResourceDetailedStatusSchema = Type.Union(
  [
    Type.Literal('CREATE_SUCCESSFUL'),
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('DELETE_SUCCESSFUL'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('UPDATE_SUCCESSFUL'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('UPDATE_FAILED'),
  ],
  { ref: 'OrganizationResourceDetailedStatus' },
)

export type OrganizationResourceDetailedStatus = Static<
  typeof OrganizationResourceDetailedStatusSchema
>

export const OrganizationConformancePackDetailedStatusSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({ description: 'The 12-digit account ID of a member account.' }),
    ]),
    ConformancePackName: Type.Intersect([
      StringWithCharLimit256Schema,
      Type.Any({ description: 'The name of conformance pack deployed in the member account.' }),
    ]),
    Status: Type.Intersect([
      OrganizationResourceDetailedStatusSchema,
      Type.Any({
        description:
          '<p>Indicates deployment status for conformance pack in a member account. When management account calls <code>PutOrganizationConformancePack</code> action for the first time, conformance pack status is created in the member account. When management account calls <code>PutOrganizationConformancePack</code> action for the second time, conformance pack status is updated in the member account. Conformance pack status is deleted when the management account deletes <code>OrganizationConformancePack</code> and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>. </p> <p> Config sets the state of the conformance pack to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when conformance pack has been created in the member account. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when conformance pack is being created in the member account.</p> </li> <li> <p> <code>CREATE_FAILED</code> when conformance pack creation has failed in the member account.</p> </li> <li> <p> <code>DELETE_FAILED</code> when conformance pack deletion has failed in the member account.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when conformance pack is being deleted in the member account.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when conformance pack has been deleted in the member account. </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when conformance pack has been updated in the member account.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when conformance pack is being updated in the member account.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when conformance pack deletion has failed in the member account.</p> </li> </ul>',
      }),
    ]),
    ErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An error code that is returned when conformance pack creation or deletion failed in the member account. ',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An error message indicating that conformance pack account creation or deletion has failed due to an error in the member account. ',
        }),
      ]),
    ),
    LastUpdateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The timestamp of the last status update.' }),
      ]),
    ),
  },
  {
    ref: 'OrganizationConformancePackDetailedStatus',
    description:
      'Organization conformance pack creation or deletion status in each member account. This includes the name of the conformance pack, the status, error code and error message when the conformance pack creation or deletion failed. ',
  },
)

export type OrganizationConformancePackDetailedStatus = Static<
  typeof OrganizationConformancePackDetailedStatusSchema
>

export const OrganizationConformancePackDetailedStatusesSchema = Type.Array(
  OrganizationConformancePackDetailedStatusSchema,
  { ref: 'OrganizationConformancePackDetailedStatuses' },
)

export type OrganizationConformancePackDetailedStatuses = Static<
  typeof OrganizationConformancePackDetailedStatusesSchema
>

export const GetOrganizationConformancePackDetailedStatusResponseSchema = Type.Object(
  {
    OrganizationConformancePackDetailedStatuses: Type.Optional(
      Type.Intersect([
        OrganizationConformancePackDetailedStatusesSchema,
        Type.Any({
          description: 'A list of <code>OrganizationConformancePackDetailedStatus</code> objects. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'GetOrganizationConformancePackDetailedStatusResponse' },
)

export type GetOrganizationConformancePackDetailedStatusResponse = Static<
  typeof GetOrganizationConformancePackDetailedStatusResponseSchema
>

export const OrganizationResourceDetailedStatusFiltersSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The 12-digit account ID of the member account within an organization.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OrganizationResourceDetailedStatusSchema,
        Type.Any({
          description:
            '<p>Indicates deployment status for conformance pack in a member account. When management account calls <code>PutOrganizationConformancePack</code> action for the first time, conformance pack status is created in the member account. When management account calls <code>PutOrganizationConformancePack</code> action for the second time, conformance pack status is updated in the member account. Conformance pack status is deleted when the management account deletes <code>OrganizationConformancePack</code> and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>. </p> <p> Config sets the state of the conformance pack to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when conformance pack has been created in the member account. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when conformance pack is being created in the member account.</p> </li> <li> <p> <code>CREATE_FAILED</code> when conformance pack creation has failed in the member account.</p> </li> <li> <p> <code>DELETE_FAILED</code> when conformance pack deletion has failed in the member account.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when conformance pack is being deleted in the member account.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when conformance pack has been deleted in the member account. </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when conformance pack has been updated in the member account.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when conformance pack is being updated in the member account.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when conformance pack deletion has failed in the member account.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationResourceDetailedStatusFilters',
    description:
      'Status filter object to filter results based on specific member account ID or status type for an organization conformance pack.',
  },
)

export type OrganizationResourceDetailedStatusFilters = Static<
  typeof OrganizationResourceDetailedStatusFiltersSchema
>

export const GetOrganizationConformancePackDetailedStatusRequestSchema = Type.Object(
  {
    OrganizationConformancePackName: Type.Intersect([
      OrganizationConformancePackNameSchema,
      Type.Any({
        description:
          'The name of organization conformance pack for which you want status details for member accounts.',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        OrganizationResourceDetailedStatusFiltersSchema,
        Type.Any({
          description: 'An <code>OrganizationResourceDetailedStatusFilters</code> object.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        CosmosPageLimitSchema,
        Type.Any({
          description:
            'The maximum number of <code>OrganizationConformancePackDetailedStatuses</code> returned on each page. If you do not specify a number, Config uses the default. The default is 100. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'GetOrganizationConformancePackDetailedStatusRequest' },
)

export type GetOrganizationConformancePackDetailedStatusRequest = Static<
  typeof GetOrganizationConformancePackDetailedStatusRequestSchema
>

export const GetOrganizationCustomRulePolicyResponseSchema = Type.Object(
  {
    PolicyText: Type.Optional(
      Type.Intersect([
        PolicyTextSchema,
        Type.Any({
          description:
            'The policy definition containing the logic for your organization Config Custom Policy rule.',
        }),
      ]),
    ),
  },
  { ref: 'GetOrganizationCustomRulePolicyResponse' },
)

export type GetOrganizationCustomRulePolicyResponse = Static<
  typeof GetOrganizationCustomRulePolicyResponseSchema
>

export const GetOrganizationCustomRulePolicyRequestSchema = Type.Object(
  {
    OrganizationConfigRuleName: Type.Intersect([
      OrganizationConfigRuleNameSchema,
      Type.Any({ description: 'The name of your organization Config Custom Policy rule. ' }),
    ]),
  },
  { ref: 'GetOrganizationCustomRulePolicyRequest' },
)

export type GetOrganizationCustomRulePolicyRequest = Static<
  typeof GetOrganizationCustomRulePolicyRequestSchema
>

export const ConfigurationItemListSchema = Type.Array(ConfigurationItemSchema, {
  ref: 'ConfigurationItemList',
})

export type ConfigurationItemList = Static<typeof ConfigurationItemListSchema>

export const GetResourceConfigHistoryResponseSchema = Type.Object(
  {
    configurationItems: Type.Optional(
      Type.Intersect([
        ConfigurationItemListSchema,
        Type.Any({
          description: 'A list that contains the configuration history of one or more resources.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The string that you use in a subsequent request to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetResourceConfigHistoryResponse',
    description: 'The output for the <a>GetResourceConfigHistory</a> action.',
  },
)

export type GetResourceConfigHistoryResponse = Static<typeof GetResourceConfigHistoryResponseSchema>

export const LaterTimeSchema = Type.String({ ref: 'LaterTime', format: 'date-time' })

export type LaterTime = Static<typeof LaterTimeSchema>

export const EarlierTimeSchema = Type.String({ ref: 'EarlierTime', format: 'date-time' })

export type EarlierTime = Static<typeof EarlierTimeSchema>

export const ChronologicalOrderSchema = Type.Union(
  [Type.Literal('Reverse'), Type.Literal('Forward')],
  { ref: 'ChronologicalOrder' },
)

export type ChronologicalOrder = Static<typeof ChronologicalOrderSchema>

export const GetResourceConfigHistoryRequestSchema = Type.Object(
  {
    resourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({ description: 'The resource type.' }),
    ]),
    resourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the resource (for example., <code>sg-xxxxxx</code>).' }),
    ]),
    laterTime: Type.Optional(
      Type.Intersect([
        LaterTimeSchema,
        Type.Any({
          description:
            'The time stamp that indicates a later time. If not specified, current time is taken.',
        }),
      ]),
    ),
    earlierTime: Type.Optional(
      Type.Intersect([
        EarlierTimeSchema,
        Type.Any({
          description:
            'The time stamp that indicates an earlier time. If not specified, the action returns paginated results that contain configuration items that start when the first configuration item was recorded.',
        }),
      ]),
    ),
    chronologicalOrder: Type.Optional(
      Type.Intersect([
        ChronologicalOrderSchema,
        Type.Any({
          description:
            'The chronological order for configuration items listed. By default, the results are listed in reverse chronological order.',
        }),
      ]),
    ),
    limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of configuration items returned on each page. The default is 10. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetResourceConfigHistoryRequest',
    description: 'The input for the <a>GetResourceConfigHistory</a> action.',
  },
)

export type GetResourceConfigHistoryRequest = Static<typeof GetResourceConfigHistoryRequestSchema>

export const InvalidTimeRangeExceptionSchema = Type.Any({ ref: 'InvalidTimeRangeException' })

export type InvalidTimeRangeException = Static<typeof InvalidTimeRangeExceptionSchema>

export const ResourceEvaluationStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('FAILED'), Type.Literal('SUCCEEDED')],
  { ref: 'ResourceEvaluationStatus' },
)

export type ResourceEvaluationStatus = Static<typeof ResourceEvaluationStatusSchema>

export const EvaluationStatusSchema = Type.Object(
  {
    Status: Type.Intersect([
      ResourceEvaluationStatusSchema,
      Type.Any({
        description:
          'The status of an execution. The valid values are In_Progress, Succeeded or Failed. ',
      }),
    ]),
    FailureReason: Type.Optional(
      Type.Intersect([
        StringWithCharLimit1024Schema,
        Type.Any({ description: 'An explanation for failed execution status.' }),
      ]),
    ),
  },
  { ref: 'EvaluationStatus', description: 'Returns status details of an evaluation.' },
)

export type EvaluationStatus = Static<typeof EvaluationStatusSchema>

export const EvaluationContextIdentifierSchema = Type.String({
  ref: 'EvaluationContextIdentifier',
  minLength: 1,
  maxLength: 128,
})

export type EvaluationContextIdentifier = Static<typeof EvaluationContextIdentifierSchema>

export const EvaluationContextSchema = Type.Object(
  {
    EvaluationContextIdentifier: Type.Optional(
      Type.Intersect([
        EvaluationContextIdentifierSchema,
        Type.Any({
          description: 'A unique EvaluationContextIdentifier ID for an EvaluationContext.',
        }),
      ]),
    ),
  },
  {
    ref: 'EvaluationContext',
    description:
      'Use EvaluationContext to group independently initiated proactive resource evaluations. For example, CFN Stack. If you want to check just a resource definition, you do not need to provide evaluation context.',
  },
)

export type EvaluationContext = Static<typeof EvaluationContextSchema>

export const ResourceConfigurationSchema = Type.String({
  ref: 'ResourceConfiguration',
  minLength: 1,
  maxLength: 51200,
})

export type ResourceConfiguration = Static<typeof ResourceConfigurationSchema>

export const ResourceConfigurationSchemaTypeSchema = Type.Literal('CFN_RESOURCE_SCHEMA', {
  ref: 'ResourceConfigurationSchemaType',
})

export type ResourceConfigurationSchemaType = Static<typeof ResourceConfigurationSchemaTypeSchema>

export const ResourceDetailsSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      BaseResourceIdSchema,
      Type.Any({ description: 'A unique resource ID for an evaluation.' }),
    ]),
    ResourceType: Type.Intersect([
      StringWithCharLimit256Schema,
      Type.Any({ description: 'The type of resource being evaluated.' }),
    ]),
    ResourceConfiguration: Type.Intersect([
      ResourceConfigurationSchema,
      Type.Any({
        description:
          'The resource definition to be evaluated as per the resource configuration schema type.',
      }),
    ]),
    ResourceConfigurationSchemaType: Type.Optional(
      Type.Intersect([
        ResourceConfigurationSchemaTypeSchema,
        Type.Any({
          description:
            '<p>The schema type of the resource configuration.</p> <note> <p>You can find the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-schema.html">Resource type schema</a>, or <code>CFN_RESOURCE_SCHEMA</code>, in "<i>Amazon Web Services public extensions</i>" within the CloudFormation registry or with the following CLI commmand: <code>aws cloudformation describe-type --type-name "AWS::S3::Bucket" --type RESOURCE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry.html#registry-view">Managing extensions through the CloudFormation registry</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the CloudFormation User Guide.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceDetails',
    description: 'Returns information about the resource being evaluated.',
  },
)

export type ResourceDetails = Static<typeof ResourceDetailsSchema>

export const GetResourceEvaluationSummaryResponseSchema = Type.Object(
  {
    ResourceEvaluationId: Type.Optional(
      Type.Intersect([
        ResourceEvaluationIdSchema,
        Type.Any({
          description:
            'The unique <code>ResourceEvaluationId</code> of Amazon Web Services resource execution for which you want to retrieve the evaluation summary.',
        }),
      ]),
    ),
    EvaluationMode: Type.Optional(
      Type.Intersect([
        EvaluationModeSchema,
        Type.Any({
          description:
            'Lists results of the mode that you requested to retrieve the resource evaluation summary. The valid values are Detective or Proactive.',
        }),
      ]),
    ),
    EvaluationStatus: Type.Optional(
      Type.Intersect([
        EvaluationStatusSchema,
        Type.Any({ description: 'Returns an <code>EvaluationStatus</code> object.' }),
      ]),
    ),
    EvaluationStartTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The start timestamp when Config rule starts evaluating compliance for the provided resource details.',
        }),
      ]),
    ),
    Compliance: Type.Optional(
      Type.Intersect([
        ComplianceTypeSchema,
        Type.Any({ description: 'The compliance status of the resource evaluation summary.' }),
      ]),
    ),
    EvaluationContext: Type.Optional(
      Type.Intersect([
        EvaluationContextSchema,
        Type.Any({ description: 'Returns an <code>EvaluationContext</code> object.' }),
      ]),
    ),
    ResourceDetails: Type.Optional(
      Type.Intersect([
        ResourceDetailsSchema,
        Type.Any({ description: 'Returns a <code>ResourceDetails</code> object.' }),
      ]),
    ),
  },
  { ref: 'GetResourceEvaluationSummaryResponse' },
)

export type GetResourceEvaluationSummaryResponse = Static<
  typeof GetResourceEvaluationSummaryResponseSchema
>

export const GetResourceEvaluationSummaryRequestSchema = Type.Object(
  {
    ResourceEvaluationId: Type.Intersect([
      ResourceEvaluationIdSchema,
      Type.Any({
        description:
          'The unique <code>ResourceEvaluationId</code> of Amazon Web Services resource execution for which you want to retrieve the evaluation summary.',
      }),
    ]),
  },
  { ref: 'GetResourceEvaluationSummaryRequest' },
)

export type GetResourceEvaluationSummaryRequest = Static<
  typeof GetResourceEvaluationSummaryRequestSchema
>

export const QueryIdSchema = Type.String({
  ref: 'QueryId',
  pattern: '^\\S+$',
  minLength: 1,
  maxLength: 36,
})

export type QueryId = Static<typeof QueryIdSchema>

export const QueryArnSchema = Type.String({
  ref: 'QueryArn',
  pattern:
    '^arn:aws[a-z\\-]*:config:[a-z\\-\\d]+:\\d+:stored-query/[a-zA-Z0-9-_]+/query-[a-zA-Z\\d-_/]+$',
  minLength: 1,
  maxLength: 500,
})

export type QueryArn = Static<typeof QueryArnSchema>

export const QueryDescriptionSchema = Type.String({
  ref: 'QueryDescription',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 256,
})

export type QueryDescription = Static<typeof QueryDescriptionSchema>

export const QueryExpressionSchema = Type.String({
  ref: 'QueryExpression',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 4096,
})

export type QueryExpression = Static<typeof QueryExpressionSchema>

export const StoredQuerySchema = Type.Object(
  {
    QueryId: Type.Optional(
      Type.Intersect([QueryIdSchema, Type.Any({ description: 'The ID of the query.' })]),
    ),
    QueryArn: Type.Optional(
      Type.Intersect([
        QueryArnSchema,
        Type.Any({
          description:
            'Amazon Resource Name (ARN) of the query. For example, arn:partition:service:region:account-id:resource-type/resource-name/resource-id.',
        }),
      ]),
    ),
    QueryName: Type.Intersect([
      QueryNameSchema,
      Type.Any({ description: 'The name of the query.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        QueryDescriptionSchema,
        Type.Any({ description: 'A unique description for the query.' }),
      ]),
    ),
    Expression: Type.Optional(
      Type.Intersect([
        QueryExpressionSchema,
        Type.Any({
          description:
            "The expression of the query. For example, <code>SELECT resourceId, resourceType, supplementaryConfiguration.BucketVersioningConfiguration.status WHERE resourceType = 'AWS::S3::Bucket' AND supplementaryConfiguration.BucketVersioningConfiguration.status = 'Off'.</code> ",
        }),
      ]),
    ),
  },
  { ref: 'StoredQuery', description: 'Provides the details of a stored query.' },
)

export type StoredQuery = Static<typeof StoredQuerySchema>

export const GetStoredQueryResponseSchema = Type.Object(
  {
    StoredQuery: Type.Optional(
      Type.Intersect([
        StoredQuerySchema,
        Type.Any({ description: 'Returns a <code>StoredQuery</code> object.' }),
      ]),
    ),
  },
  { ref: 'GetStoredQueryResponse' },
)

export type GetStoredQueryResponse = Static<typeof GetStoredQueryResponseSchema>

export const GetStoredQueryRequestSchema = Type.Object(
  {
    QueryName: Type.Intersect([
      QueryNameSchema,
      Type.Any({ description: 'The name of the query.' }),
    ]),
  },
  { ref: 'GetStoredQueryRequest' },
)

export type GetStoredQueryRequest = Static<typeof GetStoredQueryRequestSchema>

export const DiscoveredResourceIdentifierListSchema = Type.Array(
  AggregateResourceIdentifierSchema,
  { ref: 'DiscoveredResourceIdentifierList' },
)

export type DiscoveredResourceIdentifierList = Static<typeof DiscoveredResourceIdentifierListSchema>

export const ListAggregateDiscoveredResourcesResponseSchema = Type.Object(
  {
    ResourceIdentifiers: Type.Optional(
      Type.Intersect([
        DiscoveredResourceIdentifierListSchema,
        Type.Any({ description: 'Returns a list of <code>ResourceIdentifiers</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListAggregateDiscoveredResourcesResponse' },
)

export type ListAggregateDiscoveredResourcesResponse = Static<
  typeof ListAggregateDiscoveredResourcesResponseSchema
>

export const ResourceFiltersSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The 12-digit source account ID.' }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The ID of the resource.' })]),
    ),
    ResourceName: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The name of the resource.' })]),
    ),
    Region: Type.Optional(
      Type.Intersect([AwsRegionSchema, Type.Any({ description: 'The source region.' })]),
    ),
  },
  {
    ref: 'ResourceFilters',
    description:
      'Filters the results by resource account ID, region, resource ID, and resource name.',
  },
)

export type ResourceFilters = Static<typeof ResourceFiltersSchema>

export const ListAggregateDiscoveredResourcesRequestSchema = Type.Object(
  {
    ConfigurationAggregatorName: Type.Intersect([
      ConfigurationAggregatorNameSchema,
      Type.Any({ description: 'The name of the configuration aggregator. ' }),
    ]),
    ResourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description: 'The type of resources that you want Config to list in the response.',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        ResourceFiltersSchema,
        Type.Any({
          description: 'Filters the results based on the <code>ResourceFilters</code> object.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of resource identifiers returned on each page. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListAggregateDiscoveredResourcesRequest' },
)

export type ListAggregateDiscoveredResourcesRequest = Static<
  typeof ListAggregateDiscoveredResourcesRequestSchema
>

export const ComplianceScoreSchema = Type.String({ ref: 'ComplianceScore' })

export type ComplianceScore = Static<typeof ComplianceScoreSchema>

export const LastUpdatedTimeSchema = Type.String({ ref: 'LastUpdatedTime', format: 'date-time' })

export type LastUpdatedTime = Static<typeof LastUpdatedTimeSchema>

export const ConformancePackComplianceScoreSchema = Type.Object(
  {
    Score: Type.Optional(
      Type.Intersect([
        ComplianceScoreSchema,
        Type.Any({
          description:
            'Compliance score for the conformance pack. Conformance packs with no evaluation results will have a compliance score of <code>INSUFFICIENT_DATA</code>.',
        }),
      ]),
    ),
    ConformancePackName: Type.Optional(
      Type.Intersect([
        ConformancePackNameSchema,
        Type.Any({ description: 'The name of the conformance pack.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        LastUpdatedTimeSchema,
        Type.Any({
          description: 'The time that the conformance pack compliance score was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConformancePackComplianceScore',
    description:
      'A compliance score is the percentage of the number of compliant rule-resource combinations in a conformance pack compared to the number of total possible rule-resource combinations in the conformance pack. This metric provides you with a high-level view of the compliance state of your conformance packs. You can use it to identify, investigate, and understand the level of compliance in your conformance packs.',
  },
)

export type ConformancePackComplianceScore = Static<typeof ConformancePackComplianceScoreSchema>

export const ConformancePackComplianceScoresSchema = Type.Array(
  ConformancePackComplianceScoreSchema,
  { ref: 'ConformancePackComplianceScores' },
)

export type ConformancePackComplianceScores = Static<typeof ConformancePackComplianceScoresSchema>

export const ListConformancePackComplianceScoresResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string that you can use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
    ConformancePackComplianceScores: Type.Intersect([
      ConformancePackComplianceScoresSchema,
      Type.Any({ description: 'A list of <code>ConformancePackComplianceScore</code> objects.' }),
    ]),
  },
  { ref: 'ListConformancePackComplianceScoresResponse' },
)

export type ListConformancePackComplianceScoresResponse = Static<
  typeof ListConformancePackComplianceScoresResponseSchema
>

export const ConformancePackNameFilterSchema = Type.Array(ConformancePackNameSchema, {
  ref: 'ConformancePackNameFilter',
  minItems: 1,
  maxItems: 25,
})

export type ConformancePackNameFilter = Static<typeof ConformancePackNameFilterSchema>

export const ConformancePackComplianceScoresFiltersSchema = Type.Object(
  {
    ConformancePackNames: Type.Intersect([
      ConformancePackNameFilterSchema,
      Type.Any({
        description:
          'The names of the conformance packs whose compliance scores you want to include in the conformance pack compliance score result set. You can include up to 25 conformance packs in the <code>ConformancePackNames</code> array of strings, each with a character limit of 256 characters for the conformance pack name.',
      }),
    ]),
  },
  {
    ref: 'ConformancePackComplianceScoresFilters',
    description: 'A list of filters to apply to the conformance pack compliance score result set. ',
  },
)

export type ConformancePackComplianceScoresFilters = Static<
  typeof ConformancePackComplianceScoresFiltersSchema
>

export const SortOrderSchema = Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const SortBySchema = Type.Literal('SCORE', { ref: 'SortBy' })

export type SortBy = Static<typeof SortBySchema>

export const ListConformancePackComplianceScoresRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        ConformancePackComplianceScoresFiltersSchema,
        Type.Any({
          description:
            'Filters the results based on the <code>ConformancePackComplianceScoresFilters</code>.',
        }),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description:
            '<p>Determines the order in which conformance pack compliance scores are sorted. Either in ascending or descending order.</p> <p>By default, conformance pack compliance scores are sorted in alphabetical order by name of the conformance pack. Conformance pack compliance scores are sorted in reverse alphabetical order if you enter <code>DESCENDING</code>.</p> <p>You can sort conformance pack compliance scores by the numerical value of the compliance score by entering <code>SCORE</code> in the <code>SortBy</code> action. When compliance scores are sorted by <code>SCORE</code>, conformance packs with a compliance score of <code>INSUFFICIENT_DATA</code> will be last when sorting by ascending order and first when sorting by descending order.</p>',
        }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        SortBySchema,
        Type.Any({
          description:
            '<p>Sorts your conformance pack compliance scores in either ascending or descending order, depending on <code>SortOrder</code>.</p> <p>By default, conformance pack compliance scores are sorted in alphabetical order by name of the conformance pack. Enter <code>SCORE</code>, to sort conformance pack compliance scores by the numerical value of the compliance score.</p>',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PageSizeLimitSchema,
        Type.Any({
          description:
            'The maximum number of conformance pack compliance scores returned on each page.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string in a prior request that you can use to get the paginated response for the next set of conformance pack compliance scores.',
        }),
      ]),
    ),
  },
  { ref: 'ListConformancePackComplianceScoresRequest' },
)

export type ListConformancePackComplianceScoresRequest = Static<
  typeof ListConformancePackComplianceScoresRequestSchema
>

export const ResourceDeletionTimeSchema = Type.String({
  ref: 'ResourceDeletionTime',
  format: 'date-time',
})

export type ResourceDeletionTime = Static<typeof ResourceDeletionTimeSchema>

export const ResourceIdentifierSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.Intersect([ResourceTypeSchema, Type.Any({ description: 'The type of resource.' })]),
    ),
    resourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the resource (for example, <code>sg-xxxxxx</code>).' }),
      ]),
    ),
    resourceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The custom name of the resource (if available).' }),
      ]),
    ),
    resourceDeletionTime: Type.Optional(
      Type.Intersect([
        ResourceDeletionTimeSchema,
        Type.Any({ description: 'The time that the resource was deleted.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceIdentifier',
    description:
      'The details that identify a resource that is discovered by Config, including the resource type, ID, and (if available) the custom resource name.',
  },
)

export type ResourceIdentifier = Static<typeof ResourceIdentifierSchema>

export const ResourceIdentifierListSchema = Type.Array(ResourceIdentifierSchema, {
  ref: 'ResourceIdentifierList',
})

export type ResourceIdentifierList = Static<typeof ResourceIdentifierListSchema>

export const ListDiscoveredResourcesResponseSchema = Type.Object(
  {
    resourceIdentifiers: Type.Optional(
      Type.Intersect([
        ResourceIdentifierListSchema,
        Type.Any({
          description:
            'The details that identify a resource that is discovered by Config, including the resource type, ID, and (if available) the custom resource name.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The string that you use in a subsequent request to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListDiscoveredResourcesResponse', description: '<p/>' },
)

export type ListDiscoveredResourcesResponse = Static<typeof ListDiscoveredResourcesResponseSchema>

export const ResourceIdListSchema = Type.Array(ResourceIdSchema, { ref: 'ResourceIdList' })

export type ResourceIdList = Static<typeof ResourceIdListSchema>

export const ListDiscoveredResourcesRequestSchema = Type.Object(
  {
    resourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description: 'The type of resources that you want Config to list in the response.',
      }),
    ]),
    resourceIds: Type.Optional(
      Type.Intersect([
        ResourceIdListSchema,
        Type.Any({
          description:
            'The IDs of only those resources that you want Config to list in the response. If you do not specify this parameter, Config lists all resources of the specified type that it has discovered. You can list a minimum of 1 resourceID and a maximum of 20 resourceIds.',
        }),
      ]),
    ),
    resourceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The custom name of only those resources that you want Config to list in the response. If you do not specify this parameter, Config lists all resources of the specified type that it has discovered.',
        }),
      ]),
    ),
    limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of resource identifiers returned on each page. The default is 100. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
    includeDeletedResources: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether Config includes deleted resources in the results. By default, deleted resources are not included.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListDiscoveredResourcesRequest', description: '<p/>' },
)

export type ListDiscoveredResourcesRequest = Static<typeof ListDiscoveredResourcesRequestSchema>

export const ResourceEvaluationSchema = Type.Object(
  {
    ResourceEvaluationId: Type.Optional(
      Type.Intersect([
        ResourceEvaluationIdSchema,
        Type.Any({ description: 'The ResourceEvaluationId of a evaluation.' }),
      ]),
    ),
    EvaluationMode: Type.Optional(
      Type.Intersect([
        EvaluationModeSchema,
        Type.Any({
          description: 'The mode of an evaluation. The valid values are Detective or Proactive.',
        }),
      ]),
    ),
    EvaluationStartTimestamp: Type.Optional(
      Type.Intersect([DateSchema, Type.Any({ description: 'The starting time of an execution.' })]),
    ),
  },
  { ref: 'ResourceEvaluation', description: 'Returns details of a resource evaluation.' },
)

export type ResourceEvaluation = Static<typeof ResourceEvaluationSchema>

export const ResourceEvaluationsSchema = Type.Array(ResourceEvaluationSchema, {
  ref: 'ResourceEvaluations',
})

export type ResourceEvaluations = Static<typeof ResourceEvaluationsSchema>

export const ListResourceEvaluationsResponseSchema = Type.Object(
  {
    ResourceEvaluations: Type.Optional(
      Type.Intersect([
        ResourceEvaluationsSchema,
        Type.Any({ description: 'Returns a <code>ResourceEvaluations</code> object.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceEvaluationsResponse' },
)

export type ListResourceEvaluationsResponse = Static<typeof ListResourceEvaluationsResponseSchema>

export const TimeWindowSchema = Type.Object(
  {
    StartTime: Type.Optional(
      Type.Intersect([DateSchema, Type.Any({ description: 'The start time of an execution.' })]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The end time of an execution. The end time must be after the start date.',
        }),
      ]),
    ),
  },
  { ref: 'TimeWindow', description: 'Filters evaluation results based on start and end times.' },
)

export type TimeWindow = Static<typeof TimeWindowSchema>

export const ResourceEvaluationFiltersSchema = Type.Object(
  {
    EvaluationMode: Type.Optional(
      Type.Intersect([
        EvaluationModeSchema,
        Type.Any({
          description:
            'Filters all resource evaluations results based on an evaluation mode. the valid value for this API is <code>Proactive</code>.',
        }),
      ]),
    ),
    TimeWindow: Type.Optional(
      Type.Intersect([
        TimeWindowSchema,
        Type.Any({ description: 'Returns a <code>TimeWindow</code> object.' }),
      ]),
    ),
    EvaluationContextIdentifier: Type.Optional(
      Type.Intersect([
        EvaluationContextIdentifierSchema,
        Type.Any({
          description:
            'Filters evaluations for a given infrastructure deployment. For example: CFN Stack.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceEvaluationFilters',
    description: 'Returns details of a resource evaluation based on the selected filter.',
  },
)

export type ResourceEvaluationFilters = Static<typeof ResourceEvaluationFiltersSchema>

export const ListResourceEvaluationsPageItemLimitSchema = Type.Integer({
  ref: 'ListResourceEvaluationsPageItemLimit',
  minimum: 0,
  maximum: 100,
})

export type ListResourceEvaluationsPageItemLimit = Static<
  typeof ListResourceEvaluationsPageItemLimitSchema
>

export const ListResourceEvaluationsRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        ResourceEvaluationFiltersSchema,
        Type.Any({ description: 'Returns a <code>ResourceEvaluationFilters</code> object.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        ListResourceEvaluationsPageItemLimitSchema,
        Type.Any({
          description:
            'The maximum number of evaluations returned on each page. The default is 10. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceEvaluationsRequest' },
)

export type ListResourceEvaluationsRequest = Static<typeof ListResourceEvaluationsRequestSchema>

export const StoredQueryMetadataSchema = Type.Object(
  {
    QueryId: Type.Intersect([QueryIdSchema, Type.Any({ description: 'The ID of the query. ' })]),
    QueryArn: Type.Intersect([
      QueryArnSchema,
      Type.Any({
        description:
          'Amazon Resource Name (ARN) of the query. For example, arn:partition:service:region:account-id:resource-type/resource-name/resource-id.',
      }),
    ]),
    QueryName: Type.Intersect([
      QueryNameSchema,
      Type.Any({ description: 'The name of the query.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        QueryDescriptionSchema,
        Type.Any({ description: 'A unique description for the query.' }),
      ]),
    ),
  },
  { ref: 'StoredQueryMetadata', description: 'Returns details of a specific query. ' },
)

export type StoredQueryMetadata = Static<typeof StoredQueryMetadataSchema>

export const StoredQueryMetadataListSchema = Type.Array(StoredQueryMetadataSchema, {
  ref: 'StoredQueryMetadataList',
})

export type StoredQueryMetadataList = Static<typeof StoredQueryMetadataListSchema>

export const ListStoredQueriesResponseSchema = Type.Object(
  {
    StoredQueryMetadata: Type.Optional(
      Type.Intersect([
        StoredQueryMetadataListSchema,
        Type.Any({ description: 'A list of <code>StoredQueryMetadata</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>. ",
        }),
      ]),
    ),
  },
  { ref: 'ListStoredQueriesResponse' },
)

export type ListStoredQueriesResponse = Static<typeof ListStoredQueriesResponseSchema>

export const ListStoredQueriesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The nextToken string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description: 'The maximum number of results to be returned with a single call.',
        }),
      ]),
    ),
  },
  { ref: 'ListStoredQueriesRequest' },
)

export type ListStoredQueriesRequest = Static<typeof ListStoredQueriesRequestSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({
          description:
            'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values.',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key).',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'The tags for the resource. The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 1, maxItems: 50 })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the resource.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 1000,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the supported resources are <code>ConfigRule</code>, <code>ConfigurationAggregator</code> and <code>AggregatorAuthorization</code>.',
      }),
    ]),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of tags returned on each page. The limit maximum is 50. You cannot specify a number greater than 50. If you specify 0, Config uses the default. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutAggregationAuthorizationResponseSchema = Type.Object(
  {
    AggregationAuthorization: Type.Optional(
      Type.Intersect([
        AggregationAuthorizationSchema,
        Type.Any({ description: 'Returns an AggregationAuthorization object. ' }),
      ]),
    ),
  },
  { ref: 'PutAggregationAuthorizationResponse' },
)

export type PutAggregationAuthorizationResponse = Static<
  typeof PutAggregationAuthorizationResponseSchema
>

export const TagsListSchema = Type.Array(TagSchema, { ref: 'TagsList', minItems: 0, maxItems: 50 })

export type TagsList = Static<typeof TagsListSchema>

export const PutAggregationAuthorizationRequestSchema = Type.Object(
  {
    AuthorizedAccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description: 'The 12-digit account ID of the account authorized to aggregate data.',
      }),
    ]),
    AuthorizedAwsRegion: Type.Intersect([
      AwsRegionSchema,
      Type.Any({ description: 'The region authorized to collect aggregated data.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([TagsListSchema, Type.Any({ description: 'An array of tag object.' })]),
    ),
  },
  { ref: 'PutAggregationAuthorizationRequest' },
)

export type PutAggregationAuthorizationRequest = Static<
  typeof PutAggregationAuthorizationRequestSchema
>

export const PutConfigRuleRequestSchema = Type.Object(
  {
    ConfigRule: Type.Intersect([
      ConfigRuleSchema,
      Type.Any({ description: 'The rule that you want to add to your account.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([TagsListSchema, Type.Any({ description: 'An array of tag object.' })]),
    ),
  },
  { ref: 'PutConfigRuleRequest' },
)

export type PutConfigRuleRequest = Static<typeof PutConfigRuleRequestSchema>

export const MaxNumberOfConfigRulesExceededExceptionSchema = Type.Any({
  ref: 'MaxNumberOfConfigRulesExceededException',
})

export type MaxNumberOfConfigRulesExceededException = Static<
  typeof MaxNumberOfConfigRulesExceededExceptionSchema
>

export const PutConfigurationAggregatorResponseSchema = Type.Object(
  {
    ConfigurationAggregator: Type.Optional(
      Type.Intersect([
        ConfigurationAggregatorSchema,
        Type.Any({ description: 'Returns a ConfigurationAggregator object.' }),
      ]),
    ),
  },
  { ref: 'PutConfigurationAggregatorResponse' },
)

export type PutConfigurationAggregatorResponse = Static<
  typeof PutConfigurationAggregatorResponseSchema
>

export const PutConfigurationAggregatorRequestSchema = Type.Object(
  {
    ConfigurationAggregatorName: Type.Intersect([
      ConfigurationAggregatorNameSchema,
      Type.Any({ description: 'The name of the configuration aggregator.' }),
    ]),
    AccountAggregationSources: Type.Optional(
      Type.Intersect([
        AccountAggregationSourceListSchema,
        Type.Any({ description: 'A list of AccountAggregationSource object. ' }),
      ]),
    ),
    OrganizationAggregationSource: Type.Optional(
      Type.Intersect([
        OrganizationAggregationSourceSchema,
        Type.Any({ description: 'An OrganizationAggregationSource object.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsListSchema, Type.Any({ description: 'An array of tag object.' })]),
    ),
  },
  { ref: 'PutConfigurationAggregatorRequest' },
)

export type PutConfigurationAggregatorRequest = Static<
  typeof PutConfigurationAggregatorRequestSchema
>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const InvalidRoleExceptionSchema = Type.Any({ ref: 'InvalidRoleException' })

export type InvalidRoleException = Static<typeof InvalidRoleExceptionSchema>

export const NoAvailableOrganizationExceptionSchema = Type.Any({
  ref: 'NoAvailableOrganizationException',
})

export type NoAvailableOrganizationException = Static<typeof NoAvailableOrganizationExceptionSchema>

export const OrganizationAllFeaturesNotEnabledExceptionSchema = Type.Any({
  ref: 'OrganizationAllFeaturesNotEnabledException',
})

export type OrganizationAllFeaturesNotEnabledException = Static<
  typeof OrganizationAllFeaturesNotEnabledExceptionSchema
>

export const PutConfigurationRecorderRequestSchema = Type.Object(
  {
    ConfigurationRecorder: Type.Intersect([
      ConfigurationRecorderSchema,
      Type.Any({
        description:
          'The configuration recorder object that records each configuration change made to the resources.',
      }),
    ]),
  },
  {
    ref: 'PutConfigurationRecorderRequest',
    description: 'The input for the <a>PutConfigurationRecorder</a> action.',
  },
)

export type PutConfigurationRecorderRequest = Static<typeof PutConfigurationRecorderRequestSchema>

export const MaxNumberOfConfigurationRecordersExceededExceptionSchema = Type.Any({
  ref: 'MaxNumberOfConfigurationRecordersExceededException',
})

export type MaxNumberOfConfigurationRecordersExceededException = Static<
  typeof MaxNumberOfConfigurationRecordersExceededExceptionSchema
>

export const InvalidConfigurationRecorderNameExceptionSchema = Type.Any({
  ref: 'InvalidConfigurationRecorderNameException',
})

export type InvalidConfigurationRecorderNameException = Static<
  typeof InvalidConfigurationRecorderNameExceptionSchema
>

export const InvalidRecordingGroupExceptionSchema = Type.Any({
  ref: 'InvalidRecordingGroupException',
})

export type InvalidRecordingGroupException = Static<typeof InvalidRecordingGroupExceptionSchema>

export const PutConformancePackResponseSchema = Type.Object(
  {
    ConformancePackArn: Type.Optional(
      Type.Intersect([
        ConformancePackArnSchema,
        Type.Any({ description: 'ARN of the conformance pack.' }),
      ]),
    ),
  },
  { ref: 'PutConformancePackResponse' },
)

export type PutConformancePackResponse = Static<typeof PutConformancePackResponseSchema>

export const TemplateS3UriSchema = Type.String({
  ref: 'TemplateS3Uri',
  pattern: 's3://.*',
  minLength: 1,
  maxLength: 1024,
})

export type TemplateS3Uri = Static<typeof TemplateS3UriSchema>

export const TemplateBodySchema = Type.String({
  ref: 'TemplateBody',
  minLength: 1,
  maxLength: 51200,
})

export type TemplateBody = Static<typeof TemplateBodySchema>

export const PutConformancePackRequestSchema = Type.Object(
  {
    ConformancePackName: Type.Intersect([
      ConformancePackNameSchema,
      Type.Any({ description: 'The unique name of the conformance pack you want to deploy.' }),
    ]),
    TemplateS3Uri: Type.Optional(
      Type.Intersect([
        TemplateS3UriSchema,
        Type.Any({
          description:
            '<p>The location of the file containing the template body (<code>s3://bucketname/prefix</code>). The uri must point to a conformance pack template (max size: 300 KB) that is located in an Amazon S3 bucket in the same Region as the conformance pack. </p> <note> <p>You must have access to read Amazon S3 bucket.</p> </note>',
        }),
      ]),
    ),
    TemplateBody: Type.Optional(
      Type.Intersect([
        TemplateBodySchema,
        Type.Any({
          description:
            '<p>A string containing the full conformance pack template body. The structure containing the template body has a minimum length of 1 byte and a maximum length of 51,200 bytes.</p> <note> <p>You can use a YAML template with two resource types: Config rule (<code>AWS::Config::ConfigRule</code>) and remediation action (<code>AWS::Config::RemediationConfiguration</code>).</p> </note>',
        }),
      ]),
    ),
    DeliveryS3Bucket: Type.Optional(
      Type.Intersect([
        DeliveryS3BucketSchema,
        Type.Any({
          description:
            '<p>The name of the Amazon S3 bucket where Config stores conformance pack templates.</p> <note> <p>This field is optional.</p> </note>',
        }),
      ]),
    ),
    DeliveryS3KeyPrefix: Type.Optional(
      Type.Intersect([
        DeliveryS3KeyPrefixSchema,
        Type.Any({
          description:
            '<p>The prefix for the Amazon S3 bucket. </p> <note> <p>This field is optional.</p> </note>',
        }),
      ]),
    ),
    ConformancePackInputParameters: Type.Optional(
      Type.Intersect([
        ConformancePackInputParametersSchema,
        Type.Any({ description: 'A list of <code>ConformancePackInputParameter</code> objects.' }),
      ]),
    ),
    TemplateSSMDocumentDetails: Type.Optional(
      Type.Intersect([
        TemplateSSMDocumentDetailsSchema,
        Type.Any({
          description:
            'An object of type <code>TemplateSSMDocumentDetails</code>, which contains the name or the Amazon Resource Name (ARN) of the Amazon Web Services Systems Manager document (SSM document) and the version of the SSM document that is used to create a conformance pack.',
        }),
      ]),
    ),
  },
  { ref: 'PutConformancePackRequest' },
)

export type PutConformancePackRequest = Static<typeof PutConformancePackRequestSchema>

export const ConformancePackTemplateValidationExceptionSchema = Type.Any({
  ref: 'ConformancePackTemplateValidationException',
})

export type ConformancePackTemplateValidationException = Static<
  typeof ConformancePackTemplateValidationExceptionSchema
>

export const MaxNumberOfConformancePacksExceededExceptionSchema = Type.Any({
  ref: 'MaxNumberOfConformancePacksExceededException',
})

export type MaxNumberOfConformancePacksExceededException = Static<
  typeof MaxNumberOfConformancePacksExceededExceptionSchema
>

export const PutDeliveryChannelRequestSchema = Type.Object(
  {
    DeliveryChannel: Type.Intersect([
      DeliveryChannelSchema,
      Type.Any({
        description:
          'The configuration delivery channel object that delivers the configuration information to an Amazon S3 bucket and to an Amazon SNS topic.',
      }),
    ]),
  },
  {
    ref: 'PutDeliveryChannelRequest',
    description: 'The input for the <a>PutDeliveryChannel</a> action.',
  },
)

export type PutDeliveryChannelRequest = Static<typeof PutDeliveryChannelRequestSchema>

export const MaxNumberOfDeliveryChannelsExceededExceptionSchema = Type.Any({
  ref: 'MaxNumberOfDeliveryChannelsExceededException',
})

export type MaxNumberOfDeliveryChannelsExceededException = Static<
  typeof MaxNumberOfDeliveryChannelsExceededExceptionSchema
>

export const InvalidDeliveryChannelNameExceptionSchema = Type.Any({
  ref: 'InvalidDeliveryChannelNameException',
})

export type InvalidDeliveryChannelNameException = Static<
  typeof InvalidDeliveryChannelNameExceptionSchema
>

export const NoSuchBucketExceptionSchema = Type.Any({ ref: 'NoSuchBucketException' })

export type NoSuchBucketException = Static<typeof NoSuchBucketExceptionSchema>

export const InvalidS3KeyPrefixExceptionSchema = Type.Any({ ref: 'InvalidS3KeyPrefixException' })

export type InvalidS3KeyPrefixException = Static<typeof InvalidS3KeyPrefixExceptionSchema>

export const InvalidS3KmsKeyArnExceptionSchema = Type.Any({ ref: 'InvalidS3KmsKeyArnException' })

export type InvalidS3KmsKeyArnException = Static<typeof InvalidS3KmsKeyArnExceptionSchema>

export const InvalidSNSTopicARNExceptionSchema = Type.Any({ ref: 'InvalidSNSTopicARNException' })

export type InvalidSNSTopicARNException = Static<typeof InvalidSNSTopicARNExceptionSchema>

export const InsufficientDeliveryPolicyExceptionSchema = Type.Any({
  ref: 'InsufficientDeliveryPolicyException',
})

export type InsufficientDeliveryPolicyException = Static<
  typeof InsufficientDeliveryPolicyExceptionSchema
>

export const OrderingTimestampSchema = Type.String({
  ref: 'OrderingTimestamp',
  format: 'date-time',
})

export type OrderingTimestamp = Static<typeof OrderingTimestampSchema>

export const EvaluationSchema = Type.Object(
  {
    ComplianceResourceType: Type.Intersect([
      StringWithCharLimit256Schema,
      Type.Any({ description: 'The type of Amazon Web Services resource that was evaluated.' }),
    ]),
    ComplianceResourceId: Type.Intersect([
      BaseResourceIdSchema,
      Type.Any({ description: 'The ID of the Amazon Web Services resource that was evaluated.' }),
    ]),
    ComplianceType: Type.Intersect([
      ComplianceTypeSchema,
      Type.Any({
        description:
          '<p>Indicates whether the Amazon Web Services resource complies with the Config rule that it was evaluated against.</p> <p>For the <code>Evaluation</code> data type, Config supports only the <code>COMPLIANT</code>, <code>NON_COMPLIANT</code>, and <code>NOT_APPLICABLE</code> values. Config does not support the <code>INSUFFICIENT_DATA</code> value for this data type.</p> <p>Similarly, Config does not accept <code>INSUFFICIENT_DATA</code> as the value for <code>ComplianceType</code> from a <code>PutEvaluations</code> request. For example, an Lambda function for a custom Config rule cannot pass an <code>INSUFFICIENT_DATA</code> value to Config.</p>',
      }),
    ]),
    Annotation: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            'Supplementary information about how the evaluation determined the compliance.',
        }),
      ]),
    ),
    OrderingTimestamp: Type.Intersect([
      OrderingTimestampSchema,
      Type.Any({
        description:
          'The time of the event in Config that triggered the evaluation. For event-based evaluations, the time indicates when Config created the configuration item that triggered the evaluation. For periodic evaluations, the time indicates when Config triggered the evaluation at the frequency that you specified (for example, every 24 hours).',
      }),
    ]),
  },
  {
    ref: 'Evaluation',
    description:
      'Identifies an Amazon Web Services resource and indicates whether it complies with the Config rule that it was evaluated against.',
  },
)

export type Evaluation = Static<typeof EvaluationSchema>

export const EvaluationsSchema = Type.Array(EvaluationSchema, {
  ref: 'Evaluations',
  minItems: 0,
  maxItems: 100,
})

export type Evaluations = Static<typeof EvaluationsSchema>

export const PutEvaluationsResponseSchema = Type.Object(
  {
    FailedEvaluations: Type.Optional(
      Type.Intersect([
        EvaluationsSchema,
        Type.Any({ description: 'Requests that failed because of a client or server error.' }),
      ]),
    ),
  },
  { ref: 'PutEvaluationsResponse', description: '<p/>' },
)

export type PutEvaluationsResponse = Static<typeof PutEvaluationsResponseSchema>

export const PutEvaluationsRequestSchema = Type.Object(
  {
    Evaluations: Type.Optional(
      Type.Intersect([
        EvaluationsSchema,
        Type.Any({
          description:
            'The assessments that the Lambda function performs. Each evaluation identifies an Amazon Web Services resource and indicates whether it complies with the Config rule that invokes the Lambda function.',
        }),
      ]),
    ),
    ResultToken: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'An encrypted token that associates an evaluation with an Config rule. Identifies the rule and the event that triggered the evaluation.',
      }),
    ]),
    TestMode: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Use this parameter to specify a test run for <code>PutEvaluations</code>. You can verify whether your Lambda function will deliver evaluation results to Config. No updates occur to your existing evaluations, and evaluation results are not sent to Config.</p> <note> <p>When <code>TestMode</code> is <code>true</code>, <code>PutEvaluations</code> doesn't require a valid value for the <code>ResultToken</code> parameter, but the value cannot be null.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'PutEvaluationsRequest', description: '<p/>' },
)

export type PutEvaluationsRequest = Static<typeof PutEvaluationsRequestSchema>

export const InvalidResultTokenExceptionSchema = Type.Any({ ref: 'InvalidResultTokenException' })

export type InvalidResultTokenException = Static<typeof InvalidResultTokenExceptionSchema>

export const PutExternalEvaluationResponseSchema = Type.Object(
  {},
  { ref: 'PutExternalEvaluationResponse' },
)

export type PutExternalEvaluationResponse = Static<typeof PutExternalEvaluationResponseSchema>

export const ExternalEvaluationSchema = Type.Object(
  {
    ComplianceResourceType: Type.Intersect([
      StringWithCharLimit256Schema,
      Type.Any({
        description:
          'The evaluated compliance resource type. Config accepts <code>AWS::::Account</code> resource type.',
      }),
    ]),
    ComplianceResourceId: Type.Intersect([
      BaseResourceIdSchema,
      Type.Any({
        description:
          'The evaluated compliance resource ID. Config accepts only Amazon Web Services account ID.',
      }),
    ]),
    ComplianceType: Type.Intersect([
      ComplianceTypeSchema,
      Type.Any({
        description:
          'The compliance of the Amazon Web Services resource. The valid values are <code>COMPLIANT, NON_COMPLIANT, </code> and <code>NOT_APPLICABLE</code>.',
      }),
    ]),
    Annotation: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            'Supplementary information about the reason of compliance. For example, this task was completed on a specific date.',
        }),
      ]),
    ),
    OrderingTimestamp: Type.Intersect([
      OrderingTimestampSchema,
      Type.Any({ description: 'The time when the compliance was recorded. ' }),
    ]),
  },
  {
    ref: 'ExternalEvaluation',
    description:
      'Identifies an Amazon Web Services resource and indicates whether it complies with the Config rule that it was evaluated against.',
  },
)

export type ExternalEvaluation = Static<typeof ExternalEvaluationSchema>

export const PutExternalEvaluationRequestSchema = Type.Object(
  {
    ConfigRuleName: Type.Intersect([
      ConfigRuleNameSchema,
      Type.Any({ description: 'The name of the Config rule.' }),
    ]),
    ExternalEvaluation: Type.Intersect([
      ExternalEvaluationSchema,
      Type.Any({
        description:
          'An <code>ExternalEvaluation</code> object that provides details about compliance.',
      }),
    ]),
  },
  { ref: 'PutExternalEvaluationRequest' },
)

export type PutExternalEvaluationRequest = Static<typeof PutExternalEvaluationRequestSchema>

export const PutOrganizationConfigRuleResponseSchema = Type.Object(
  {
    OrganizationConfigRuleArn: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of an organization Config rule.' }),
      ]),
    ),
  },
  { ref: 'PutOrganizationConfigRuleResponse' },
)

export type PutOrganizationConfigRuleResponse = Static<
  typeof PutOrganizationConfigRuleResponseSchema
>

export const OrganizationCustomPolicyRuleMetadataSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Min0Schema,
        Type.Any({
          description:
            'The description that you provide for your organization Config Custom Policy rule.',
        }),
      ]),
    ),
    OrganizationConfigRuleTriggerTypes: Type.Optional(
      Type.Intersect([
        OrganizationConfigRuleTriggerTypeNoSNsSchema,
        Type.Any({
          description:
            '<p>The type of notification that initiates Config to run an evaluation for a rule. For Config Custom Policy rules, Config supports change-initiated notification types:</p> <ul> <li> <p> <code>ConfigurationItemChangeNotification</code> - Initiates an evaluation when Config delivers a configuration item as a result of a resource change.</p> </li> <li> <p> <code>OversizedConfigurationItemChangeNotification</code> - Initiates an evaluation when Config delivers an oversized configuration item. Config may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.</p> </li> </ul>',
        }),
      ]),
    ),
    InputParameters: Type.Optional(
      Type.Intersect([
        StringWithCharLimit2048Schema,
        Type.Any({
          description:
            'A string, in JSON format, that is passed to your organization Config Custom Policy rule.',
        }),
      ]),
    ),
    MaximumExecutionFrequency: Type.Optional(
      Type.Intersect([
        MaximumExecutionFrequencySchema,
        Type.Any({
          description:
            'The maximum frequency with which Config runs evaluations for a rule. Your Config Custom Policy rule is triggered when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.',
        }),
      ]),
    ),
    ResourceTypesScope: Type.Optional(
      Type.Intersect([
        ResourceTypesScopeSchema,
        Type.Any({
          description: 'The type of the Amazon Web Services resource that was evaluated.',
        }),
      ]),
    ),
    ResourceIdScope: Type.Optional(
      Type.Intersect([
        StringWithCharLimit768Schema,
        Type.Any({ description: 'The ID of the Amazon Web Services resource that was evaluated.' }),
      ]),
    ),
    TagKeyScope: Type.Optional(
      Type.Intersect([
        StringWithCharLimit128Schema,
        Type.Any({
          description:
            'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values.',
        }),
      ]),
    ),
    TagValueScope: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({
          description:
            'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key).',
        }),
      ]),
    ),
    PolicyRuntime: Type.Intersect([
      PolicyRuntimeSchema,
      Type.Any({
        description:
          'The runtime system for your organization Config Custom Policy rules. Guard is a policy-as-code language that allows you to write policies that are enforced by Config Custom Policy rules. For more information about Guard, see the <a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>.',
      }),
    ]),
    PolicyText: Type.Intersect([
      PolicyTextSchema,
      Type.Any({
        description:
          'The policy definition containing the logic for your organization Config Custom Policy rule.',
      }),
    ]),
    DebugLogDeliveryAccounts: Type.Optional(
      Type.Intersect([
        DebugLogDeliveryAccountsSchema,
        Type.Any({
          description:
            'A list of accounts that you can enable debug logging for your organization Config Custom Policy rule. List is null when debug logging is enabled for all accounts.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationCustomPolicyRuleMetadata',
    description:
      "An object that specifies metadata for your organization's Config Custom Policy rule. The metadata includes the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata, such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that initiate Config to evaluate Amazon Web Services resources against a rule.",
  },
)

export type OrganizationCustomPolicyRuleMetadata = Static<
  typeof OrganizationCustomPolicyRuleMetadataSchema
>

export const PutOrganizationConfigRuleRequestSchema = Type.Object(
  {
    OrganizationConfigRuleName: Type.Intersect([
      OrganizationConfigRuleNameSchema,
      Type.Any({ description: 'The name that you assign to an organization Config rule.' }),
    ]),
    OrganizationManagedRuleMetadata: Type.Optional(
      Type.Intersect([
        OrganizationManagedRuleMetadataSchema,
        Type.Any({
          description:
            'An <code>OrganizationManagedRuleMetadata</code> object. This object specifies organization managed rule metadata such as resource type and ID of Amazon Web Services resource along with the rule identifier. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
        }),
      ]),
    ),
    OrganizationCustomRuleMetadata: Type.Optional(
      Type.Intersect([
        OrganizationCustomRuleMetadataSchema,
        Type.Any({
          description:
            'An <code>OrganizationCustomRuleMetadata</code> object. This object specifies organization custom rule metadata such as resource type, resource ID of Amazon Web Services resource, Lambda function ARN, and organization trigger types that trigger Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
        }),
      ]),
    ),
    ExcludedAccounts: Type.Optional(
      Type.Intersect([
        ExcludedAccountsSchema,
        Type.Any({
          description:
            'A comma-separated list of accounts that you want to exclude from an organization Config rule.',
        }),
      ]),
    ),
    OrganizationCustomPolicyRuleMetadata: Type.Optional(
      Type.Intersect([
        OrganizationCustomPolicyRuleMetadataSchema,
        Type.Any({
          description:
            "An <code>OrganizationCustomPolicyRuleMetadata</code> object. This object specifies metadata for your organization's Config Custom Policy rule. The metadata includes the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata, such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that initiate Config to evaluate Amazon Web Services resources against a rule.",
        }),
      ]),
    ),
  },
  { ref: 'PutOrganizationConfigRuleRequest' },
)

export type PutOrganizationConfigRuleRequest = Static<typeof PutOrganizationConfigRuleRequestSchema>

export const MaxNumberOfOrganizationConfigRulesExceededExceptionSchema = Type.Any({
  ref: 'MaxNumberOfOrganizationConfigRulesExceededException',
})

export type MaxNumberOfOrganizationConfigRulesExceededException = Static<
  typeof MaxNumberOfOrganizationConfigRulesExceededExceptionSchema
>

export const PutOrganizationConformancePackResponseSchema = Type.Object(
  {
    OrganizationConformancePackArn: Type.Optional(
      Type.Intersect([
        StringWithCharLimit256Schema,
        Type.Any({ description: 'ARN of the organization conformance pack.' }),
      ]),
    ),
  },
  { ref: 'PutOrganizationConformancePackResponse' },
)

export type PutOrganizationConformancePackResponse = Static<
  typeof PutOrganizationConformancePackResponseSchema
>

export const PutOrganizationConformancePackRequestSchema = Type.Object(
  {
    OrganizationConformancePackName: Type.Intersect([
      OrganizationConformancePackNameSchema,
      Type.Any({ description: 'Name of the organization conformance pack you want to create.' }),
    ]),
    TemplateS3Uri: Type.Optional(
      Type.Intersect([
        TemplateS3UriSchema,
        Type.Any({
          description:
            '<p>Location of file containing the template body. The uri must point to the conformance pack template (max size: 300 KB).</p> <note> <p>You must have access to read Amazon S3 bucket.</p> </note>',
        }),
      ]),
    ),
    TemplateBody: Type.Optional(
      Type.Intersect([
        TemplateBodySchema,
        Type.Any({
          description:
            'A string containing full conformance pack template body. Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes.',
        }),
      ]),
    ),
    DeliveryS3Bucket: Type.Optional(
      Type.Intersect([
        DeliveryS3BucketSchema,
        Type.Any({
          description:
            '<p>The name of the Amazon S3 bucket where Config stores conformance pack templates.</p> <note> <p>This field is optional. If used, it must be prefixed with <code>awsconfigconforms</code>.</p> </note>',
        }),
      ]),
    ),
    DeliveryS3KeyPrefix: Type.Optional(
      Type.Intersect([
        DeliveryS3KeyPrefixSchema,
        Type.Any({
          description:
            '<p>The prefix for the Amazon S3 bucket.</p> <note> <p>This field is optional.</p> </note>',
        }),
      ]),
    ),
    ConformancePackInputParameters: Type.Optional(
      Type.Intersect([
        ConformancePackInputParametersSchema,
        Type.Any({ description: 'A list of <code>ConformancePackInputParameter</code> objects.' }),
      ]),
    ),
    ExcludedAccounts: Type.Optional(
      Type.Intersect([
        ExcludedAccountsSchema,
        Type.Any({
          description:
            'A list of Amazon Web Services accounts to be excluded from an organization conformance pack while deploying a conformance pack.',
        }),
      ]),
    ),
  },
  { ref: 'PutOrganizationConformancePackRequest' },
)

export type PutOrganizationConformancePackRequest = Static<
  typeof PutOrganizationConformancePackRequestSchema
>

export const MaxNumberOfOrganizationConformancePacksExceededExceptionSchema = Type.Any({
  ref: 'MaxNumberOfOrganizationConformancePacksExceededException',
})

export type MaxNumberOfOrganizationConformancePacksExceededException = Static<
  typeof MaxNumberOfOrganizationConformancePacksExceededExceptionSchema
>

export const OrganizationConformancePackTemplateValidationExceptionSchema = Type.Any({
  ref: 'OrganizationConformancePackTemplateValidationException',
})

export type OrganizationConformancePackTemplateValidationException = Static<
  typeof OrganizationConformancePackTemplateValidationExceptionSchema
>

export const FailedRemediationBatchSchema = Type.Object(
  {
    FailureMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Returns a failure message. For example, the resource is already compliant.',
        }),
      ]),
    ),
    FailedItems: Type.Optional(
      Type.Intersect([
        RemediationConfigurationsSchema,
        Type.Any({ description: 'Returns remediation configurations of the failed items.' }),
      ]),
    ),
  },
  {
    ref: 'FailedRemediationBatch',
    description: 'List of each of the failed remediations with specific reasons.',
  },
)

export type FailedRemediationBatch = Static<typeof FailedRemediationBatchSchema>

export const FailedRemediationBatchesSchema = Type.Array(FailedRemediationBatchSchema, {
  ref: 'FailedRemediationBatches',
})

export type FailedRemediationBatches = Static<typeof FailedRemediationBatchesSchema>

export const PutRemediationConfigurationsResponseSchema = Type.Object(
  {
    FailedBatches: Type.Optional(
      Type.Intersect([
        FailedRemediationBatchesSchema,
        Type.Any({ description: 'Returns a list of failed remediation batch objects.' }),
      ]),
    ),
  },
  { ref: 'PutRemediationConfigurationsResponse' },
)

export type PutRemediationConfigurationsResponse = Static<
  typeof PutRemediationConfigurationsResponseSchema
>

export const PutRemediationConfigurationsRequestSchema = Type.Object(
  {
    RemediationConfigurations: Type.Intersect([
      RemediationConfigurationsSchema,
      Type.Any({ description: 'A list of remediation configuration objects.' }),
    ]),
  },
  { ref: 'PutRemediationConfigurationsRequest' },
)

export type PutRemediationConfigurationsRequest = Static<
  typeof PutRemediationConfigurationsRequestSchema
>

export const FailedRemediationExceptionBatchSchema = Type.Object(
  {
    FailureMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Returns a failure message. For example, the auto-remediation has failed.',
        }),
      ]),
    ),
    FailedItems: Type.Optional(
      Type.Intersect([
        RemediationExceptionsSchema,
        Type.Any({
          description: 'Returns remediation exception resource key object of the failed items.',
        }),
      ]),
    ),
  },
  {
    ref: 'FailedRemediationExceptionBatch',
    description: 'List of each of the failed remediation exceptions with specific reasons.',
  },
)

export type FailedRemediationExceptionBatch = Static<typeof FailedRemediationExceptionBatchSchema>

export const FailedRemediationExceptionBatchesSchema = Type.Array(
  FailedRemediationExceptionBatchSchema,
  { ref: 'FailedRemediationExceptionBatches' },
)

export type FailedRemediationExceptionBatches = Static<
  typeof FailedRemediationExceptionBatchesSchema
>

export const PutRemediationExceptionsResponseSchema = Type.Object(
  {
    FailedBatches: Type.Optional(
      Type.Intersect([
        FailedRemediationExceptionBatchesSchema,
        Type.Any({
          description:
            'Returns a list of failed remediation exceptions batch objects. Each object in the batch consists of a list of failed items and failure messages.',
        }),
      ]),
    ),
  },
  { ref: 'PutRemediationExceptionsResponse' },
)

export type PutRemediationExceptionsResponse = Static<typeof PutRemediationExceptionsResponseSchema>

export const PutRemediationExceptionsRequestSchema = Type.Object(
  {
    ConfigRuleName: Type.Intersect([
      ConfigRuleNameSchema,
      Type.Any({
        description:
          'The name of the Config rule for which you want to create remediation exception.',
      }),
    ]),
    ResourceKeys: Type.Intersect([
      RemediationExceptionResourceKeysSchema,
      Type.Any({
        description:
          'An exception list of resource exception keys to be processed with the current request. Config adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource keys. ',
      }),
    ]),
    Message: Type.Optional(
      Type.Intersect([
        StringWithCharLimit1024Schema,
        Type.Any({ description: 'The message contains an explanation of the exception.' }),
      ]),
    ),
    ExpirationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The exception is automatically deleted after the expiration date.',
        }),
      ]),
    ),
  },
  { ref: 'PutRemediationExceptionsRequest' },
)

export type PutRemediationExceptionsRequest = Static<typeof PutRemediationExceptionsRequestSchema>

export const SchemaVersionIdSchema = Type.String({
  ref: 'SchemaVersionId',
  pattern: '[A-Za-z0-9-]+',
  minLength: 1,
  maxLength: 128,
})

export type SchemaVersionId = Static<typeof SchemaVersionIdSchema>

export const PutResourceConfigRequestSchema = Type.Object(
  {
    ResourceType: Type.Intersect([
      ResourceTypeStringSchema,
      Type.Any({
        description:
          '<p>The type of the resource. The custom resource type must be registered with CloudFormation. </p> <note> <p>You cannot use the organization names “amzn”, “amazon”, “alexa”, “custom” with custom resource types. It is the first part of the ResourceType up to the first ::.</p> </note>',
      }),
    ]),
    SchemaVersionId: Type.Intersect([
      SchemaVersionIdSchema,
      Type.Any({
        description: 'Version of the schema registered for the ResourceType in CloudFormation.',
      }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'Unique identifier of the resource.' }),
    ]),
    ResourceName: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'Name of the resource.' })]),
    ),
    Configuration: Type.Intersect([
      ConfigurationSchema,
      Type.Any({
        description:
          '<p>The configuration object of the resource in valid JSON format. It must match the schema registered with CloudFormation.</p> <note> <p>The configuration JSON must not exceed 64 KB.</p> </note>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>Tags associated with the resource.</p> <note> <p>This field is not to be confused with the Amazon Web Services-wide tag feature for Amazon Web Services resources. Tags for <code>PutResourceConfig</code> are tags that you supply for the configuration items of your custom resources.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'PutResourceConfigRequest' },
)

export type PutResourceConfigRequest = Static<typeof PutResourceConfigRequestSchema>

export const MaxActiveResourcesExceededExceptionSchema = Type.Any({
  ref: 'MaxActiveResourcesExceededException',
})

export type MaxActiveResourcesExceededException = Static<
  typeof MaxActiveResourcesExceededExceptionSchema
>

export const PutRetentionConfigurationResponseSchema = Type.Object(
  {
    RetentionConfiguration: Type.Optional(
      Type.Intersect([
        RetentionConfigurationSchema,
        Type.Any({ description: 'Returns a retention configuration object.' }),
      ]),
    ),
  },
  { ref: 'PutRetentionConfigurationResponse' },
)

export type PutRetentionConfigurationResponse = Static<
  typeof PutRetentionConfigurationResponseSchema
>

export const PutRetentionConfigurationRequestSchema = Type.Object(
  {
    RetentionPeriodInDays: Type.Intersect([
      RetentionPeriodInDaysSchema,
      Type.Any({
        description:
          '<p>Number of days Config stores your historical information.</p> <note> <p>Currently, only applicable to the configuration item history.</p> </note>',
      }),
    ]),
  },
  { ref: 'PutRetentionConfigurationRequest' },
)

export type PutRetentionConfigurationRequest = Static<typeof PutRetentionConfigurationRequestSchema>

export const MaxNumberOfRetentionConfigurationsExceededExceptionSchema = Type.Any({
  ref: 'MaxNumberOfRetentionConfigurationsExceededException',
})

export type MaxNumberOfRetentionConfigurationsExceededException = Static<
  typeof MaxNumberOfRetentionConfigurationsExceededExceptionSchema
>

export const PutStoredQueryResponseSchema = Type.Object(
  {
    QueryArn: Type.Optional(
      Type.Intersect([
        QueryArnSchema,
        Type.Any({
          description:
            'Amazon Resource Name (ARN) of the query. For example, arn:partition:service:region:account-id:resource-type/resource-name/resource-id.',
        }),
      ]),
    ),
  },
  { ref: 'PutStoredQueryResponse' },
)

export type PutStoredQueryResponse = Static<typeof PutStoredQueryResponseSchema>

export const PutStoredQueryRequestSchema = Type.Object(
  {
    StoredQuery: Type.Intersect([
      StoredQuerySchema,
      Type.Any({
        description:
          '<p>A list of <code>StoredQuery</code> objects. The mandatory fields are <code>QueryName</code> and <code>Expression</code>.</p> <note> <p>When you are creating a query, you must provide a query name and an expression. When you are updating a query, you must provide a query name but updating the description is optional.</p> </note>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsListSchema,
        Type.Any({ description: 'A list of <code>Tags</code> object.' }),
      ]),
    ),
  },
  { ref: 'PutStoredQueryRequest' },
)

export type PutStoredQueryRequest = Static<typeof PutStoredQueryRequestSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const ResourceConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ResourceConcurrentModificationException',
})

export type ResourceConcurrentModificationException = Static<
  typeof ResourceConcurrentModificationExceptionSchema
>

export const ResultsSchema = Type.Array(StringSchema, { ref: 'Results' })

export type Results = Static<typeof ResultsSchema>

export const FieldNameSchema = Type.String({ ref: 'FieldName' })

export type FieldName = Static<typeof FieldNameSchema>

export const FieldInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([FieldNameSchema, Type.Any({ description: 'Name of the field.' })]),
    ),
  },
  { ref: 'FieldInfo', description: 'Details about the fields such as name of the field.' },
)

export type FieldInfo = Static<typeof FieldInfoSchema>

export const FieldInfoListSchema = Type.Array(FieldInfoSchema, { ref: 'FieldInfoList' })

export type FieldInfoList = Static<typeof FieldInfoListSchema>

export const QueryInfoSchema = Type.Object(
  {
    SelectFields: Type.Optional(
      Type.Intersect([
        FieldInfoListSchema,
        Type.Any({ description: 'Returns a <code>FieldInfo</code> object.' }),
      ]),
    ),
  },
  { ref: 'QueryInfo', description: 'Details about the query.' },
)

export type QueryInfo = Static<typeof QueryInfoSchema>

export const SelectAggregateResourceConfigResponseSchema = Type.Object(
  {
    Results: Type.Optional(
      Type.Intersect([
        ResultsSchema,
        Type.Any({ description: 'Returns the results for the SQL query.' }),
      ]),
    ),
    QueryInfo: Type.Optional(QueryInfoSchema),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The nextToken string returned in a previous request that you use to request the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'SelectAggregateResourceConfigResponse' },
)

export type SelectAggregateResourceConfigResponse = Static<
  typeof SelectAggregateResourceConfigResponseSchema
>

export const ExpressionSchema = Type.String({ ref: 'Expression', minLength: 1, maxLength: 4096 })

export type Expression = Static<typeof ExpressionSchema>

export const SelectAggregateResourceConfigRequestSchema = Type.Object(
  {
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({ description: 'The SQL query SELECT command. ' }),
    ]),
    ConfigurationAggregatorName: Type.Intersect([
      ConfigurationAggregatorNameSchema,
      Type.Any({ description: 'The name of the configuration aggregator.' }),
    ]),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of query results returned on each page. ' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of query results returned on each page. Config also allows the Limit request parameter.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The nextToken string returned in a previous request that you use to request the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'SelectAggregateResourceConfigRequest' },
)

export type SelectAggregateResourceConfigRequest = Static<
  typeof SelectAggregateResourceConfigRequestSchema
>

export const InvalidExpressionExceptionSchema = Type.Any({ ref: 'InvalidExpressionException' })

export type InvalidExpressionException = Static<typeof InvalidExpressionExceptionSchema>

export const SelectResourceConfigResponseSchema = Type.Object(
  {
    Results: Type.Optional(
      Type.Intersect([
        ResultsSchema,
        Type.Any({ description: 'Returns the results for the SQL query.' }),
      ]),
    ),
    QueryInfo: Type.Optional(
      Type.Intersect([
        QueryInfoSchema,
        Type.Any({ description: 'Returns the <code>QueryInfo</code> object.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'SelectResourceConfigResponse' },
)

export type SelectResourceConfigResponse = Static<typeof SelectResourceConfigResponseSchema>

export const SelectResourceConfigRequestSchema = Type.Object(
  {
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({ description: 'The SQL query <code>SELECT</code> command.' }),
    ]),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of query results returned on each page. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response. ',
        }),
      ]),
    ),
  },
  { ref: 'SelectResourceConfigRequest' },
)

export type SelectResourceConfigRequest = Static<typeof SelectResourceConfigRequestSchema>

export const StartConfigRulesEvaluationResponseSchema = Type.Object(
  {},
  {
    ref: 'StartConfigRulesEvaluationResponse',
    description: 'The output when you start the evaluation for the specified Config rule.',
  },
)

export type StartConfigRulesEvaluationResponse = Static<
  typeof StartConfigRulesEvaluationResponseSchema
>

export const ReevaluateConfigRuleNamesSchema = Type.Array(ConfigRuleNameSchema, {
  ref: 'ReevaluateConfigRuleNames',
  minItems: 1,
  maxItems: 25,
})

export type ReevaluateConfigRuleNames = Static<typeof ReevaluateConfigRuleNamesSchema>

export const StartConfigRulesEvaluationRequestSchema = Type.Object(
  {
    ConfigRuleNames: Type.Optional(
      Type.Intersect([
        ReevaluateConfigRuleNamesSchema,
        Type.Any({
          description: 'The list of names of Config rules that you want to run evaluations for.',
        }),
      ]),
    ),
  },
  { ref: 'StartConfigRulesEvaluationRequest', description: '<p/>' },
)

export type StartConfigRulesEvaluationRequest = Static<
  typeof StartConfigRulesEvaluationRequestSchema
>

export const StartConfigurationRecorderRequestSchema = Type.Object(
  {
    ConfigurationRecorderName: Type.Intersect([
      RecorderNameSchema,
      Type.Any({
        description:
          'The name of the recorder object that records each configuration change made to the resources.',
      }),
    ]),
  },
  {
    ref: 'StartConfigurationRecorderRequest',
    description: 'The input for the <a>StartConfigurationRecorder</a> action.',
  },
)

export type StartConfigurationRecorderRequest = Static<
  typeof StartConfigurationRecorderRequestSchema
>

export const NoAvailableDeliveryChannelExceptionSchema = Type.Any({
  ref: 'NoAvailableDeliveryChannelException',
})

export type NoAvailableDeliveryChannelException = Static<
  typeof NoAvailableDeliveryChannelExceptionSchema
>

export const StartRemediationExecutionResponseSchema = Type.Object(
  {
    FailureMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Returns a failure message. For example, the resource is already compliant.',
        }),
      ]),
    ),
    FailedItems: Type.Optional(
      Type.Intersect([
        ResourceKeysSchema,
        Type.Any({
          description:
            'For resources that have failed to start execution, the API returns a resource key object.',
        }),
      ]),
    ),
  },
  { ref: 'StartRemediationExecutionResponse' },
)

export type StartRemediationExecutionResponse = Static<
  typeof StartRemediationExecutionResponseSchema
>

export const StartRemediationExecutionRequestSchema = Type.Object(
  {
    ConfigRuleName: Type.Intersect([
      ConfigRuleNameSchema,
      Type.Any({
        description:
          'The list of names of Config rules that you want to run remediation execution for.',
      }),
    ]),
    ResourceKeys: Type.Intersect([
      ResourceKeysSchema,
      Type.Any({
        description:
          'A list of resource keys to be processed with the current request. Each element in the list consists of the resource type and resource ID. ',
      }),
    ]),
  },
  { ref: 'StartRemediationExecutionRequest' },
)

export type StartRemediationExecutionRequest = Static<typeof StartRemediationExecutionRequestSchema>

export const StartResourceEvaluationResponseSchema = Type.Object(
  {
    ResourceEvaluationId: Type.Optional(
      Type.Intersect([
        ResourceEvaluationIdSchema,
        Type.Any({
          description: 'A unique ResourceEvaluationId that is associated with a single execution.',
        }),
      ]),
    ),
  },
  { ref: 'StartResourceEvaluationResponse' },
)

export type StartResourceEvaluationResponse = Static<typeof StartResourceEvaluationResponseSchema>

export const EvaluationTimeoutSchema = Type.Integer({
  ref: 'EvaluationTimeout',
  minimum: 0,
  maximum: 3600,
})

export type EvaluationTimeout = Static<typeof EvaluationTimeoutSchema>

export const ClientTokenSchema = Type.String({ ref: 'ClientToken', minLength: 64, maxLength: 256 })

export type ClientToken = Static<typeof ClientTokenSchema>

export const StartResourceEvaluationRequestSchema = Type.Object(
  {
    ResourceDetails: Type.Intersect([
      ResourceDetailsSchema,
      Type.Any({ description: 'Returns a <code>ResourceDetails</code> object.' }),
    ]),
    EvaluationContext: Type.Optional(
      Type.Intersect([
        EvaluationContextSchema,
        Type.Any({ description: 'Returns an <code>EvaluationContext</code> object.' }),
      ]),
    ),
    EvaluationMode: Type.Intersect([
      EvaluationModeSchema,
      Type.Any({
        description:
          'The mode of an evaluation. The valid values for this API are <code>DETECTIVE</code> and <code>PROACTIVE</code>.',
      }),
    ]),
    EvaluationTimeout: Type.Optional(
      Type.Intersect([
        EvaluationTimeoutSchema,
        Type.Any({
          description:
            'The timeout for an evaluation. The default is 900 seconds. You cannot specify a number greater than 3600. If you specify 0, Config uses the default.',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            '<p>A client token is a unique, case-sensitive string of up to 64 ASCII characters. To make an idempotent API request using one of these actions, specify a client token in the request.</p> <note> <p>Avoid reusing the same client token for other API requests. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, other than the Region or Availability Zone, the retry fails with an IdempotentParameterMismatch error.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'StartResourceEvaluationRequest' },
)

export type StartResourceEvaluationRequest = Static<typeof StartResourceEvaluationRequestSchema>

export const IdempotentParameterMismatchSchema = Type.Any({ ref: 'IdempotentParameterMismatch' })

export type IdempotentParameterMismatch = Static<typeof IdempotentParameterMismatchSchema>

export const StopConfigurationRecorderRequestSchema = Type.Object(
  {
    ConfigurationRecorderName: Type.Intersect([
      RecorderNameSchema,
      Type.Any({
        description:
          'The name of the recorder object that records each configuration change made to the resources.',
      }),
    ]),
  },
  {
    ref: 'StopConfigurationRecorderRequest',
    description: 'The input for the <a>StopConfigurationRecorder</a> action.',
  },
)

export type StopConfigurationRecorderRequest = Static<typeof StopConfigurationRecorderRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the supported resources are <code>ConfigRule</code>, <code>ConfigurationAggregator</code> and <code>AggregatorAuthorization</code>.',
      }),
    ]),
    Tags: Type.Intersect([TagListSchema, Type.Any({ description: 'An array of tag object.' })]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the supported resources are <code>ConfigRule</code>, <code>ConfigurationAggregator</code> and <code>AggregatorAuthorization</code>.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The keys of the tags to be removed.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const NameSchema = Type.String({ ref: 'Name' })

export type Name = Static<typeof NameSchema>

export const SupplementaryConfigurationNameSchema = Type.String({
  ref: 'SupplementaryConfigurationName',
})

export type SupplementaryConfigurationName = Static<typeof SupplementaryConfigurationNameSchema>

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
