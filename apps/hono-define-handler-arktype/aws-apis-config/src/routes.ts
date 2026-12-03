import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const VersionSchema = type('string')

export type Version = typeof VersionSchema.infer

export const AccountIdSchema = type('string').and(/\d{12}/)

export type AccountId = typeof AccountIdSchema.infer

export const ConfigurationItemCaptureTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ConfigurationItemCaptureTime = typeof ConfigurationItemCaptureTimeSchema.infer

export const ConfigurationItemStatusSchema = type(
  "'OK' | 'ResourceDiscovered' | 'ResourceNotRecorded' | 'ResourceDeleted' | 'ResourceDeletedNotRecorded'",
)

export type ConfigurationItemStatus = typeof ConfigurationItemStatusSchema.infer

export const ConfigurationStateIdSchema = type('string')

export type ConfigurationStateId = typeof ConfigurationStateIdSchema.infer

export const ARNSchema = type('string')

export type ARN = typeof ARNSchema.infer

export const ResourceTypeSchema = type.enumerated(
  'AWS::EC2::CustomerGateway',
  'AWS::EC2::EIP',
  'AWS::EC2::Host',
  'AWS::EC2::Instance',
  'AWS::EC2::InternetGateway',
  'AWS::EC2::NetworkAcl',
  'AWS::EC2::NetworkInterface',
  'AWS::EC2::RouteTable',
  'AWS::EC2::SecurityGroup',
  'AWS::EC2::Subnet',
  'AWS::CloudTrail::Trail',
  'AWS::EC2::Volume',
  'AWS::EC2::VPC',
  'AWS::EC2::VPNConnection',
  'AWS::EC2::VPNGateway',
  'AWS::EC2::RegisteredHAInstance',
  'AWS::EC2::NatGateway',
  'AWS::EC2::EgressOnlyInternetGateway',
  'AWS::EC2::VPCEndpoint',
  'AWS::EC2::VPCEndpointService',
  'AWS::EC2::FlowLog',
  'AWS::EC2::VPCPeeringConnection',
  'AWS::Elasticsearch::Domain',
  'AWS::IAM::Group',
  'AWS::IAM::Policy',
  'AWS::IAM::Role',
  'AWS::IAM::User',
  'AWS::ElasticLoadBalancingV2::LoadBalancer',
  'AWS::ACM::Certificate',
  'AWS::RDS::DBInstance',
  'AWS::RDS::DBSubnetGroup',
  'AWS::RDS::DBSecurityGroup',
  'AWS::RDS::DBSnapshot',
  'AWS::RDS::DBCluster',
  'AWS::RDS::DBClusterSnapshot',
  'AWS::RDS::EventSubscription',
  'AWS::S3::Bucket',
  'AWS::S3::AccountPublicAccessBlock',
  'AWS::Redshift::Cluster',
  'AWS::Redshift::ClusterSnapshot',
  'AWS::Redshift::ClusterParameterGroup',
  'AWS::Redshift::ClusterSecurityGroup',
  'AWS::Redshift::ClusterSubnetGroup',
  'AWS::Redshift::EventSubscription',
  'AWS::SSM::ManagedInstanceInventory',
  'AWS::CloudWatch::Alarm',
  'AWS::CloudFormation::Stack',
  'AWS::ElasticLoadBalancing::LoadBalancer',
  'AWS::AutoScaling::AutoScalingGroup',
  'AWS::AutoScaling::LaunchConfiguration',
  'AWS::AutoScaling::ScalingPolicy',
  'AWS::AutoScaling::ScheduledAction',
  'AWS::DynamoDB::Table',
  'AWS::CodeBuild::Project',
  'AWS::WAF::RateBasedRule',
  'AWS::WAF::Rule',
  'AWS::WAF::RuleGroup',
  'AWS::WAF::WebACL',
  'AWS::WAFRegional::RateBasedRule',
  'AWS::WAFRegional::Rule',
  'AWS::WAFRegional::RuleGroup',
  'AWS::WAFRegional::WebACL',
  'AWS::CloudFront::Distribution',
  'AWS::CloudFront::StreamingDistribution',
  'AWS::Lambda::Function',
  'AWS::NetworkFirewall::Firewall',
  'AWS::NetworkFirewall::FirewallPolicy',
  'AWS::NetworkFirewall::RuleGroup',
  'AWS::ElasticBeanstalk::Application',
  'AWS::ElasticBeanstalk::ApplicationVersion',
  'AWS::ElasticBeanstalk::Environment',
  'AWS::WAFv2::WebACL',
  'AWS::WAFv2::RuleGroup',
  'AWS::WAFv2::IPSet',
  'AWS::WAFv2::RegexPatternSet',
  'AWS::WAFv2::ManagedRuleSet',
  'AWS::XRay::EncryptionConfig',
  'AWS::SSM::AssociationCompliance',
  'AWS::SSM::PatchCompliance',
  'AWS::Shield::Protection',
  'AWS::ShieldRegional::Protection',
  'AWS::Config::ConformancePackCompliance',
  'AWS::Config::ResourceCompliance',
  'AWS::ApiGateway::Stage',
  'AWS::ApiGateway::RestApi',
  'AWS::ApiGatewayV2::Stage',
  'AWS::ApiGatewayV2::Api',
  'AWS::CodePipeline::Pipeline',
  'AWS::ServiceCatalog::CloudFormationProvisionedProduct',
  'AWS::ServiceCatalog::CloudFormationProduct',
  'AWS::ServiceCatalog::Portfolio',
  'AWS::SQS::Queue',
  'AWS::KMS::Key',
  'AWS::QLDB::Ledger',
  'AWS::SecretsManager::Secret',
  'AWS::SNS::Topic',
  'AWS::SSM::FileData',
  'AWS::Backup::BackupPlan',
  'AWS::Backup::BackupSelection',
  'AWS::Backup::BackupVault',
  'AWS::Backup::RecoveryPoint',
  'AWS::ECR::Repository',
  'AWS::ECS::Cluster',
  'AWS::ECS::Service',
  'AWS::ECS::TaskDefinition',
  'AWS::EFS::AccessPoint',
  'AWS::EFS::FileSystem',
  'AWS::EKS::Cluster',
  'AWS::OpenSearch::Domain',
  'AWS::EC2::TransitGateway',
  'AWS::Kinesis::Stream',
  'AWS::Kinesis::StreamConsumer',
  'AWS::CodeDeploy::Application',
  'AWS::CodeDeploy::DeploymentConfig',
  'AWS::CodeDeploy::DeploymentGroup',
  'AWS::EC2::LaunchTemplate',
  'AWS::ECR::PublicRepository',
  'AWS::GuardDuty::Detector',
  'AWS::EMR::SecurityConfiguration',
  'AWS::SageMaker::CodeRepository',
  'AWS::Route53Resolver::ResolverEndpoint',
  'AWS::Route53Resolver::ResolverRule',
  'AWS::Route53Resolver::ResolverRuleAssociation',
  'AWS::DMS::ReplicationSubnetGroup',
  'AWS::DMS::EventSubscription',
  'AWS::MSK::Cluster',
  'AWS::StepFunctions::Activity',
  'AWS::WorkSpaces::Workspace',
  'AWS::WorkSpaces::ConnectionAlias',
  'AWS::SageMaker::Model',
  'AWS::ElasticLoadBalancingV2::Listener',
  'AWS::StepFunctions::StateMachine',
  'AWS::Batch::JobQueue',
  'AWS::Batch::ComputeEnvironment',
  'AWS::AccessAnalyzer::Analyzer',
  'AWS::Athena::WorkGroup',
  'AWS::Athena::DataCatalog',
  'AWS::Detective::Graph',
  'AWS::GlobalAccelerator::Accelerator',
  'AWS::GlobalAccelerator::EndpointGroup',
  'AWS::GlobalAccelerator::Listener',
  'AWS::EC2::TransitGatewayAttachment',
  'AWS::EC2::TransitGatewayRouteTable',
  'AWS::DMS::Certificate',
  'AWS::AppConfig::Application',
  'AWS::AppSync::GraphQLApi',
  'AWS::DataSync::LocationSMB',
  'AWS::DataSync::LocationFSxLustre',
  'AWS::DataSync::LocationS3',
  'AWS::DataSync::LocationEFS',
  'AWS::DataSync::Task',
  'AWS::DataSync::LocationNFS',
  'AWS::EC2::NetworkInsightsAccessScopeAnalysis',
  'AWS::EKS::FargateProfile',
  'AWS::Glue::Job',
  'AWS::GuardDuty::ThreatIntelSet',
  'AWS::GuardDuty::IPSet',
  'AWS::SageMaker::Workteam',
  'AWS::SageMaker::NotebookInstanceLifecycleConfig',
  'AWS::ServiceDiscovery::Service',
  'AWS::ServiceDiscovery::PublicDnsNamespace',
  'AWS::SES::ContactList',
  'AWS::SES::ConfigurationSet',
  'AWS::Route53::HostedZone',
  'AWS::IoTEvents::Input',
  'AWS::IoTEvents::DetectorModel',
  'AWS::IoTEvents::AlarmModel',
  'AWS::ServiceDiscovery::HttpNamespace',
  'AWS::Events::EventBus',
  'AWS::ImageBuilder::ContainerRecipe',
  'AWS::ImageBuilder::DistributionConfiguration',
  'AWS::ImageBuilder::InfrastructureConfiguration',
  'AWS::DataSync::LocationObjectStorage',
  'AWS::DataSync::LocationHDFS',
  'AWS::Glue::Classifier',
  'AWS::Route53RecoveryReadiness::Cell',
  'AWS::Route53RecoveryReadiness::ReadinessCheck',
  'AWS::ECR::RegistryPolicy',
  'AWS::Backup::ReportPlan',
  'AWS::Lightsail::Certificate',
  'AWS::RUM::AppMonitor',
  'AWS::Events::Endpoint',
  'AWS::SES::ReceiptRuleSet',
  'AWS::Events::Archive',
  'AWS::Events::ApiDestination',
  'AWS::Lightsail::Disk',
  'AWS::FIS::ExperimentTemplate',
  'AWS::DataSync::LocationFSxWindows',
  'AWS::SES::ReceiptFilter',
  'AWS::GuardDuty::Filter',
  'AWS::SES::Template',
  'AWS::AmazonMQ::Broker',
  'AWS::AppConfig::Environment',
  'AWS::AppConfig::ConfigurationProfile',
  'AWS::Cloud9::EnvironmentEC2',
  'AWS::EventSchemas::Registry',
  'AWS::EventSchemas::RegistryPolicy',
  'AWS::EventSchemas::Discoverer',
  'AWS::FraudDetector::Label',
  'AWS::FraudDetector::EntityType',
  'AWS::FraudDetector::Variable',
  'AWS::FraudDetector::Outcome',
  'AWS::IoT::Authorizer',
  'AWS::IoT::SecurityProfile',
  'AWS::IoT::RoleAlias',
  'AWS::IoT::Dimension',
  'AWS::IoTAnalytics::Datastore',
  'AWS::Lightsail::Bucket',
  'AWS::Lightsail::StaticIp',
  'AWS::MediaPackage::PackagingGroup',
  'AWS::Route53RecoveryReadiness::RecoveryGroup',
  'AWS::ResilienceHub::ResiliencyPolicy',
  'AWS::Transfer::Workflow',
  'AWS::EKS::IdentityProviderConfig',
  'AWS::EKS::Addon',
  'AWS::Glue::MLTransform',
  'AWS::IoT::Policy',
  'AWS::IoT::MitigationAction',
  'AWS::IoTTwinMaker::Workspace',
  'AWS::IoTTwinMaker::Entity',
  'AWS::IoTAnalytics::Dataset',
  'AWS::IoTAnalytics::Pipeline',
  'AWS::IoTAnalytics::Channel',
  'AWS::IoTSiteWise::Dashboard',
  'AWS::IoTSiteWise::Project',
  'AWS::IoTSiteWise::Portal',
  'AWS::IoTSiteWise::AssetModel',
  'AWS::IVS::Channel',
  'AWS::IVS::RecordingConfiguration',
  'AWS::IVS::PlaybackKeyPair',
  'AWS::KinesisAnalyticsV2::Application',
  'AWS::RDS::GlobalCluster',
  'AWS::S3::MultiRegionAccessPoint',
  'AWS::DeviceFarm::TestGridProject',
  'AWS::Budgets::BudgetsAction',
  'AWS::Lex::Bot',
  'AWS::CodeGuruReviewer::RepositoryAssociation',
  'AWS::IoT::CustomMetric',
  'AWS::Route53Resolver::FirewallDomainList',
  'AWS::RoboMaker::RobotApplicationVersion',
  'AWS::EC2::TrafficMirrorSession',
  'AWS::IoTSiteWise::Gateway',
  'AWS::Lex::BotAlias',
  'AWS::LookoutMetrics::Alert',
  'AWS::IoT::AccountAuditConfiguration',
  'AWS::EC2::TrafficMirrorTarget',
  'AWS::S3::StorageLens',
  'AWS::IoT::ScheduledAudit',
  'AWS::Events::Connection',
  'AWS::EventSchemas::Schema',
  'AWS::MediaPackage::PackagingConfiguration',
  'AWS::KinesisVideo::SignalingChannel',
  'AWS::AppStream::DirectoryConfig',
  'AWS::LookoutVision::Project',
  'AWS::Route53RecoveryControl::Cluster',
  'AWS::Route53RecoveryControl::SafetyRule',
  'AWS::Route53RecoveryControl::ControlPanel',
  'AWS::Route53RecoveryControl::RoutingControl',
  'AWS::Route53RecoveryReadiness::ResourceSet',
  'AWS::RoboMaker::SimulationApplication',
  'AWS::RoboMaker::RobotApplication',
  'AWS::HealthLake::FHIRDatastore',
  'AWS::Pinpoint::Segment',
  'AWS::Pinpoint::ApplicationSettings',
  'AWS::Events::Rule',
  'AWS::EC2::DHCPOptions',
  'AWS::EC2::NetworkInsightsPath',
  'AWS::EC2::TrafficMirrorFilter',
  'AWS::EC2::IPAM',
  'AWS::IoTTwinMaker::Scene',
  'AWS::NetworkManager::TransitGatewayRegistration',
  'AWS::CustomerProfiles::Domain',
  'AWS::AutoScaling::WarmPool',
  'AWS::Connect::PhoneNumber',
)

export type ResourceType = typeof ResourceTypeSchema.infer

export const ResourceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 768 || ctx.mustBe('at most 768 characters'))

export type ResourceId = typeof ResourceIdSchema.infer

export const ResourceNameSchema = type('string')

export type ResourceName = typeof ResourceNameSchema.infer

export const AwsRegionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type AwsRegion = typeof AwsRegionSchema.infer

export const AvailabilityZoneSchema = type('string')

export type AvailabilityZone = typeof AvailabilityZoneSchema.infer

export const ResourceCreationTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ResourceCreationTime = typeof ResourceCreationTimeSchema.infer

export const ConfigurationSchema = type('string')

export type Configuration = typeof ConfigurationSchema.infer

export const SupplementaryConfigurationValueSchema = type('string')

export type SupplementaryConfigurationValue = typeof SupplementaryConfigurationValueSchema.infer

export const SupplementaryConfigurationSchema = type({
  '[string]': SupplementaryConfigurationValueSchema,
})

export type SupplementaryConfiguration = typeof SupplementaryConfigurationSchema.infer

export const BaseConfigurationItemSchema = type({
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version number of the resource configuration.'),
  ),
  'accountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The 12-digit Amazon Web Services account ID associated with the resource.',
    ),
  ),
  'configurationItemCaptureTime?': type(ConfigurationItemCaptureTimeSchema).and(
    type('unknown').describe('The time when the configuration recording was initiated.'),
  ),
  'configurationItemStatus?': type(ConfigurationItemStatusSchema).and(
    type('unknown').describe(
      '<p>The configuration item status. The valid values are:</p> <ul> <li> <p>OK – The resource configuration has been updated</p> </li> <li> <p>ResourceDiscovered – The resource was newly discovered</p> </li> <li> <p>ResourceNotRecorded – The resource was discovered but its configuration was not recorded since the recorder excludes the recording of resources of this type</p> </li> <li> <p>ResourceDeleted – The resource was deleted</p> </li> <li> <p>ResourceDeletedNotRecorded – The resource was deleted but its configuration was not recorded since the recorder excludes the recording of resources of this type</p> </li> </ul> <note> <p>The CIs do not incur any cost.</p> </note>',
    ),
  ),
  'configurationStateId?': type(ConfigurationStateIdSchema).and(
    type('unknown').describe(
      'An identifier that indicates the ordering of the configuration items of a resource.',
    ),
  ),
  'arn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of Amazon Web Services resource.'),
  ),
  'resourceId?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the resource (for example., sg-xxxxxx).'),
  ),
  'resourceName?': type(ResourceNameSchema).and(
    type('unknown').describe('The custom name of the resource, if available.'),
  ),
  'awsRegion?': type(AwsRegionSchema).and(
    type('unknown').describe('The region where the resource resides.'),
  ),
  'availabilityZone?': type(AvailabilityZoneSchema).and(
    type('unknown').describe('The Availability Zone associated with the resource.'),
  ),
  'resourceCreationTime?': type(ResourceCreationTimeSchema).and(
    type('unknown').describe('The time stamp when the resource was created.'),
  ),
  'configuration?': type(ConfigurationSchema).and(
    type('unknown').describe('The description of the resource configuration.'),
  ),
  'supplementaryConfiguration?': type(SupplementaryConfigurationSchema).and(
    type('unknown').describe(
      'Configuration attributes that Config returns for certain resource types to supplement the information returned for the configuration parameter.',
    ),
  ),
}).describe('The detailed configuration of a specified resource.')

export type BaseConfigurationItem = typeof BaseConfigurationItemSchema.infer

export const BaseConfigurationItemsSchema = type(BaseConfigurationItemSchema).array()

export type BaseConfigurationItems = typeof BaseConfigurationItemsSchema.infer

export const AggregateResourceIdentifierSchema = type({
  SourceAccountId: type(AccountIdSchema).and(
    type('unknown').describe('The 12-digit account ID of the source account.'),
  ),
  SourceRegion: type(AwsRegionSchema).and(
    type('unknown').describe('The source region where data is aggregated.'),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services resource.'),
  ),
  ResourceType: type(ResourceTypeSchema).and(
    type('unknown').describe('The type of the Amazon Web Services resource.'),
  ),
  'ResourceName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Amazon Web Services resource.'),
  ),
}).describe(
  'The details that identify a resource that is collected by Config aggregator, including the resource type, ID, (if available) the custom resource name, the source account, and source region.',
)

export type AggregateResourceIdentifier = typeof AggregateResourceIdentifierSchema.infer

export const UnprocessedResourceIdentifierListSchema = type(
  AggregateResourceIdentifierSchema,
).array()

export type UnprocessedResourceIdentifierList = typeof UnprocessedResourceIdentifierListSchema.infer

export const BatchGetAggregateResourceConfigResponseSchema = type({
  'BaseConfigurationItems?': type(BaseConfigurationItemsSchema).and(
    type('unknown').describe(
      'A list that contains the current configuration of one or more resources.',
    ),
  ),
  'UnprocessedResourceIdentifiers?': type(UnprocessedResourceIdentifierListSchema).and(
    type('unknown').describe(
      'A list of resource identifiers that were not processed with current scope. The list is empty if all the resources are processed.',
    ),
  ),
})

export type BatchGetAggregateResourceConfigResponse =
  typeof BatchGetAggregateResourceConfigResponseSchema.infer

export const ConfigurationAggregatorNameSchema = type('string')
  .and(/[\w\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ConfigurationAggregatorName = typeof ConfigurationAggregatorNameSchema.infer

export const ResourceIdentifiersListSchema = type(
  type(AggregateResourceIdentifierSchema).array(),
).and(type('1 <= unknown[] <= 100'))

export type ResourceIdentifiersList = typeof ResourceIdentifiersListSchema.infer

export const BatchGetAggregateResourceConfigRequestSchema = type({
  ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
    type('unknown').describe('The name of the configuration aggregator.'),
  ),
  ResourceIdentifiers: type(ResourceIdentifiersListSchema).and(
    type('unknown').describe('A list of aggregate ResourceIdentifiers objects. '),
  ),
})

export type BatchGetAggregateResourceConfigRequest =
  typeof BatchGetAggregateResourceConfigRequestSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const NoSuchConfigurationAggregatorExceptionSchema = type('unknown')

export type NoSuchConfigurationAggregatorException =
  typeof NoSuchConfigurationAggregatorExceptionSchema.infer

export const ResourceKeySchema = type({
  resourceType: type(ResourceTypeSchema).and(type('unknown').describe('The resource type.')),
  resourceId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the resource (for example., sg-xxxxxx). '),
  ),
}).describe(
  'The details that identify a resource within Config, including the resource type and resource ID.',
)

export type ResourceKey = typeof ResourceKeySchema.infer

export const ResourceKeysSchema = type(type(ResourceKeySchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type ResourceKeys = typeof ResourceKeysSchema.infer

export const BatchGetResourceConfigResponseSchema = type({
  'baseConfigurationItems?': type(BaseConfigurationItemsSchema).and(
    type('unknown').describe(
      'A list that contains the current configuration of one or more resources.',
    ),
  ),
  'unprocessedResourceKeys?': type(ResourceKeysSchema).and(
    type('unknown').describe(
      'A list of resource keys that were not processed with the current response. The unprocessesResourceKeys value is in the same form as ResourceKeys, so the value can be directly provided to a subsequent BatchGetResourceConfig operation. If there are no unprocessed resource keys, the response contains an empty unprocessedResourceKeys list. ',
    ),
  ),
})

export type BatchGetResourceConfigResponse = typeof BatchGetResourceConfigResponseSchema.infer

export const BatchGetResourceConfigRequestSchema = type({
  resourceKeys: type(ResourceKeysSchema).and(
    type('unknown').describe(
      'A list of resource keys to be processed with the current request. Each element in the list consists of the resource type and resource ID.',
    ),
  ),
})

export type BatchGetResourceConfigRequest = typeof BatchGetResourceConfigRequestSchema.infer

export const NoAvailableConfigurationRecorderExceptionSchema = type('unknown')

export type NoAvailableConfigurationRecorderException =
  typeof NoAvailableConfigurationRecorderExceptionSchema.infer

export const DeleteAggregationAuthorizationRequestSchema = type({
  AuthorizedAccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The 12-digit account ID of the account authorized to aggregate data.',
    ),
  ),
  AuthorizedAwsRegion: type(AwsRegionSchema).and(
    type('unknown').describe('The region authorized to collect aggregated data.'),
  ),
})

export type DeleteAggregationAuthorizationRequest =
  typeof DeleteAggregationAuthorizationRequestSchema.infer

export const InvalidParameterValueExceptionSchema = type('unknown')

export type InvalidParameterValueException = typeof InvalidParameterValueExceptionSchema.infer

export const ConfigRuleNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ConfigRuleName = typeof ConfigRuleNameSchema.infer

export const DeleteConfigRuleRequestSchema = type({
  ConfigRuleName: type(ConfigRuleNameSchema).and(
    type('unknown').describe('The name of the Config rule that you want to delete.'),
  ),
}).describe('<p/>')

export type DeleteConfigRuleRequest = typeof DeleteConfigRuleRequestSchema.infer

export const NoSuchConfigRuleExceptionSchema = type('unknown')

export type NoSuchConfigRuleException = typeof NoSuchConfigRuleExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const DeleteConfigurationAggregatorRequestSchema = type({
  ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
    type('unknown').describe('The name of the configuration aggregator.'),
  ),
})

export type DeleteConfigurationAggregatorRequest =
  typeof DeleteConfigurationAggregatorRequestSchema.infer

export const RecorderNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type RecorderName = typeof RecorderNameSchema.infer

export const DeleteConfigurationRecorderRequestSchema = type({
  ConfigurationRecorderName: type(RecorderNameSchema).and(
    type('unknown').describe(
      'The name of the configuration recorder to be deleted. You can retrieve the name of your configuration recorder by using the <code>DescribeConfigurationRecorders</code> action.',
    ),
  ),
}).describe('The request object for the <code>DeleteConfigurationRecorder</code> action.')

export type DeleteConfigurationRecorderRequest =
  typeof DeleteConfigurationRecorderRequestSchema.infer

export const NoSuchConfigurationRecorderExceptionSchema = type('unknown')

export type NoSuchConfigurationRecorderException =
  typeof NoSuchConfigurationRecorderExceptionSchema.infer

export const ConformancePackNameSchema = type('string')
  .and(/[a-zA-Z][-a-zA-Z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ConformancePackName = typeof ConformancePackNameSchema.infer

export const DeleteConformancePackRequestSchema = type({
  ConformancePackName: type(ConformancePackNameSchema).and(
    type('unknown').describe('Name of the conformance pack you want to delete.'),
  ),
})

export type DeleteConformancePackRequest = typeof DeleteConformancePackRequestSchema.infer

export const NoSuchConformancePackExceptionSchema = type('unknown')

export type NoSuchConformancePackException = typeof NoSuchConformancePackExceptionSchema.infer

export const ChannelNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ChannelName = typeof ChannelNameSchema.infer

export const DeleteDeliveryChannelRequestSchema = type({
  DeliveryChannelName: type(ChannelNameSchema).and(
    type('unknown').describe('The name of the delivery channel to delete.'),
  ),
}).describe(
  'The input for the <a>DeleteDeliveryChannel</a> action. The action accepts the following data, in JSON format. ',
)

export type DeleteDeliveryChannelRequest = typeof DeleteDeliveryChannelRequestSchema.infer

export const NoSuchDeliveryChannelExceptionSchema = type('unknown')

export type NoSuchDeliveryChannelException = typeof NoSuchDeliveryChannelExceptionSchema.infer

export const LastDeliveryChannelDeleteFailedExceptionSchema = type('unknown')

export type LastDeliveryChannelDeleteFailedException =
  typeof LastDeliveryChannelDeleteFailedExceptionSchema.infer

export const DeleteEvaluationResultsResponseSchema = type({}).describe(
  'The output when you delete the evaluation results for the specified Config rule.',
)

export type DeleteEvaluationResultsResponse = typeof DeleteEvaluationResultsResponseSchema.infer

export const StringWithCharLimit64Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type StringWithCharLimit64 = typeof StringWithCharLimit64Schema.infer

export const DeleteEvaluationResultsRequestSchema = type({
  ConfigRuleName: type(StringWithCharLimit64Schema).and(
    type('unknown').describe(
      'The name of the Config rule for which you want to delete the evaluation results.',
    ),
  ),
}).describe('<p/>')

export type DeleteEvaluationResultsRequest = typeof DeleteEvaluationResultsRequestSchema.infer

export const OrganizationConfigRuleNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type OrganizationConfigRuleName = typeof OrganizationConfigRuleNameSchema.infer

export const DeleteOrganizationConfigRuleRequestSchema = type({
  OrganizationConfigRuleName: type(OrganizationConfigRuleNameSchema).and(
    type('unknown').describe('The name of organization Config rule that you want to delete.'),
  ),
})

export type DeleteOrganizationConfigRuleRequest =
  typeof DeleteOrganizationConfigRuleRequestSchema.infer

export const NoSuchOrganizationConfigRuleExceptionSchema = type('unknown')

export type NoSuchOrganizationConfigRuleException =
  typeof NoSuchOrganizationConfigRuleExceptionSchema.infer

export const OrganizationAccessDeniedExceptionSchema = type('unknown')

export type OrganizationAccessDeniedException = typeof OrganizationAccessDeniedExceptionSchema.infer

export const OrganizationConformancePackNameSchema = type('string')
  .and(/[a-zA-Z][-a-zA-Z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type OrganizationConformancePackName = typeof OrganizationConformancePackNameSchema.infer

export const DeleteOrganizationConformancePackRequestSchema = type({
  OrganizationConformancePackName: type(OrganizationConformancePackNameSchema).and(
    type('unknown').describe('The name of organization conformance pack that you want to delete.'),
  ),
})

export type DeleteOrganizationConformancePackRequest =
  typeof DeleteOrganizationConformancePackRequestSchema.infer

export const NoSuchOrganizationConformancePackExceptionSchema = type('unknown')

export type NoSuchOrganizationConformancePackException =
  typeof NoSuchOrganizationConformancePackExceptionSchema.infer

export const DeletePendingAggregationRequestRequestSchema = type({
  RequesterAccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The 12-digit account ID of the account requesting to aggregate data.',
    ),
  ),
  RequesterAwsRegion: type(AwsRegionSchema).and(
    type('unknown').describe('The region requesting to aggregate data.'),
  ),
})

export type DeletePendingAggregationRequestRequest =
  typeof DeletePendingAggregationRequestRequestSchema.infer

export const DeleteRemediationConfigurationResponseSchema = type({})

export type DeleteRemediationConfigurationResponse =
  typeof DeleteRemediationConfigurationResponseSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const DeleteRemediationConfigurationRequestSchema = type({
  ConfigRuleName: type(ConfigRuleNameSchema).and(
    type('unknown').describe(
      'The name of the Config rule for which you want to delete remediation configuration.',
    ),
  ),
  'ResourceType?': type(StringSchema).and(type('unknown').describe('The type of a resource.')),
})

export type DeleteRemediationConfigurationRequest =
  typeof DeleteRemediationConfigurationRequestSchema.infer

export const NoSuchRemediationConfigurationExceptionSchema = type('unknown')

export type NoSuchRemediationConfigurationException =
  typeof NoSuchRemediationConfigurationExceptionSchema.infer

export const RemediationInProgressExceptionSchema = type('unknown')

export type RemediationInProgressException = typeof RemediationInProgressExceptionSchema.infer

export const InsufficientPermissionsExceptionSchema = type('unknown')

export type InsufficientPermissionsException = typeof InsufficientPermissionsExceptionSchema.infer

export const StringWithCharLimit256Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type StringWithCharLimit256 = typeof StringWithCharLimit256Schema.infer

export const StringWithCharLimit1024Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type StringWithCharLimit1024 = typeof StringWithCharLimit1024Schema.infer

export const RemediationExceptionResourceKeySchema = type({
  'ResourceType?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe('The type of a resource.'),
  ),
  'ResourceId?': type(StringWithCharLimit1024Schema).and(
    type('unknown').describe('The ID of the resource (for example., sg-xxxxxx).'),
  ),
}).describe(
  'The details that identify a resource within Config, including the resource type and resource ID. ',
)

export type RemediationExceptionResourceKey = typeof RemediationExceptionResourceKeySchema.infer

export const RemediationExceptionResourceKeysSchema = type(
  type(RemediationExceptionResourceKeySchema).array(),
).and(type('1 <= unknown[] <= 100'))

export type RemediationExceptionResourceKeys = typeof RemediationExceptionResourceKeysSchema.infer

export const FailedDeleteRemediationExceptionsBatchSchema = type({
  'FailureMessage?': type(StringSchema).and(
    type('unknown').describe(
      'Returns a failure message for delete remediation exception. For example, Config creates an exception due to an internal error.',
    ),
  ),
  'FailedItems?': type(RemediationExceptionResourceKeysSchema).and(
    type('unknown').describe(
      'Returns remediation exception resource key object of the failed items.',
    ),
  ),
}).describe('List of each of the failed delete remediation exceptions with specific reasons.')

export type FailedDeleteRemediationExceptionsBatch =
  typeof FailedDeleteRemediationExceptionsBatchSchema.infer

export const FailedDeleteRemediationExceptionsBatchesSchema = type(
  FailedDeleteRemediationExceptionsBatchSchema,
).array()

export type FailedDeleteRemediationExceptionsBatches =
  typeof FailedDeleteRemediationExceptionsBatchesSchema.infer

export const DeleteRemediationExceptionsResponseSchema = type({
  'FailedBatches?': type(FailedDeleteRemediationExceptionsBatchesSchema).and(
    type('unknown').describe(
      'Returns a list of failed delete remediation exceptions batch objects. Each object in the batch consists of a list of failed items and failure messages.',
    ),
  ),
})

export type DeleteRemediationExceptionsResponse =
  typeof DeleteRemediationExceptionsResponseSchema.infer

export const DeleteRemediationExceptionsRequestSchema = type({
  ConfigRuleName: type(ConfigRuleNameSchema).and(
    type('unknown').describe(
      'The name of the Config rule for which you want to delete remediation exception configuration.',
    ),
  ),
  ResourceKeys: type(RemediationExceptionResourceKeysSchema).and(
    type('unknown').describe(
      'An exception list of resource exception keys to be processed with the current request. Config adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource keys. ',
    ),
  ),
})

export type DeleteRemediationExceptionsRequest =
  typeof DeleteRemediationExceptionsRequestSchema.infer

export const NoSuchRemediationExceptionExceptionSchema = type('unknown')

export type NoSuchRemediationExceptionException =
  typeof NoSuchRemediationExceptionExceptionSchema.infer

export const ResourceTypeStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 196 || ctx.mustBe('at most 196 characters'))

export type ResourceTypeString = typeof ResourceTypeStringSchema.infer

export const DeleteResourceConfigRequestSchema = type({
  ResourceType: type(ResourceTypeStringSchema).and(
    type('unknown').describe('The type of the resource.'),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('Unique identifier of the resource.'),
  ),
})

export type DeleteResourceConfigRequest = typeof DeleteResourceConfigRequestSchema.infer

export const NoRunningConfigurationRecorderExceptionSchema = type('unknown')

export type NoRunningConfigurationRecorderException =
  typeof NoRunningConfigurationRecorderExceptionSchema.infer

export const RetentionConfigurationNameSchema = type('string')
  .and(/[\w\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type RetentionConfigurationName = typeof RetentionConfigurationNameSchema.infer

export const DeleteRetentionConfigurationRequestSchema = type({
  RetentionConfigurationName: type(RetentionConfigurationNameSchema).and(
    type('unknown').describe('The name of the retention configuration to delete.'),
  ),
})

export type DeleteRetentionConfigurationRequest =
  typeof DeleteRetentionConfigurationRequestSchema.infer

export const NoSuchRetentionConfigurationExceptionSchema = type('unknown')

export type NoSuchRetentionConfigurationException =
  typeof NoSuchRetentionConfigurationExceptionSchema.infer

export const DeleteStoredQueryResponseSchema = type({})

export type DeleteStoredQueryResponse = typeof DeleteStoredQueryResponseSchema.infer

export const QueryNameSchema = type('string')
  .and(/^[a-zA-Z0-9-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type QueryName = typeof QueryNameSchema.infer

export const DeleteStoredQueryRequestSchema = type({
  QueryName: type(QueryNameSchema).and(
    type('unknown').describe('The name of the query that you want to delete.'),
  ),
})

export type DeleteStoredQueryRequest = typeof DeleteStoredQueryRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const DeliverConfigSnapshotResponseSchema = type({
  'configSnapshotId?': type(StringSchema).and(
    type('unknown').describe('The ID of the snapshot that is being created.'),
  ),
}).describe('The output for the <a>DeliverConfigSnapshot</a> action, in JSON format.')

export type DeliverConfigSnapshotResponse = typeof DeliverConfigSnapshotResponseSchema.infer

export const DeliverConfigSnapshotRequestSchema = type({
  deliveryChannelName: type(ChannelNameSchema).and(
    type('unknown').describe(
      'The name of the delivery channel through which the snapshot is delivered.',
    ),
  ),
}).describe('The input for the <a>DeliverConfigSnapshot</a> action.')

export type DeliverConfigSnapshotRequest = typeof DeliverConfigSnapshotRequestSchema.infer

export const ComplianceTypeSchema = type(
  "'COMPLIANT' | 'NON_COMPLIANT' | 'NOT_APPLICABLE' | 'INSUFFICIENT_DATA'",
)

export type ComplianceType = typeof ComplianceTypeSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ComplianceContributorCountSchema = type({
  'CappedCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of Amazon Web Services resources or Config rules responsible for the current compliance of the item.',
    ),
  ),
  'CapExceeded?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the maximum count is reached.'),
  ),
}).describe(
  'The number of Amazon Web Services resources or Config rules responsible for the current compliance of the item, up to a maximum number.',
)

export type ComplianceContributorCount = typeof ComplianceContributorCountSchema.infer

export const ComplianceSchema = type({
  'ComplianceType?': type(ComplianceTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates whether an Amazon Web Services resource or Config rule is compliant.</p> <p>A resource is compliant if it complies with all of the Config rules that evaluate it. A resource is noncompliant if it does not comply with one or more of these rules.</p> <p>A rule is compliant if all of the resources that the rule evaluates comply with it. A rule is noncompliant if any of these resources do not comply.</p> <p>Config returns the <code>INSUFFICIENT_DATA</code> value when no evaluation results are available for the Amazon Web Services resource or Config rule.</p> <p>For the <code>Compliance</code> data type, Config supports only <code>COMPLIANT</code>, <code>NON_COMPLIANT</code>, and <code>INSUFFICIENT_DATA</code> values. Config does not support the <code>NOT_APPLICABLE</code> value for the <code>Compliance</code> data type.</p>',
    ),
  ),
  'ComplianceContributorCount?': type(ComplianceContributorCountSchema).and(
    type('unknown').describe(
      'The number of Amazon Web Services resources or Config rules that cause a result of <code>NON_COMPLIANT</code>, up to a maximum number.',
    ),
  ),
}).describe(
  'Indicates whether an Amazon Web Services resource or Config rule is compliant and provides the number of contributors that affect the compliance.',
)

export type Compliance = typeof ComplianceSchema.infer

export const AggregateComplianceByConfigRuleSchema = type({
  'ConfigRuleName?': type(ConfigRuleNameSchema).and(
    type('unknown').describe('The name of the Config rule.'),
  ),
  'Compliance?': type(ComplianceSchema).and(
    type('unknown').describe(
      'Indicates whether an Amazon Web Services resource or Config rule is compliant and provides the number of contributors that affect the compliance.',
    ),
  ),
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The 12-digit account ID of the source account.'),
  ),
  'AwsRegion?': type(AwsRegionSchema).and(
    type('unknown').describe('The source region from where the data is aggregated.'),
  ),
}).describe(
  '<p>Indicates whether an Config rule is compliant based on account ID, region, compliance, and rule name.</p> <p>A rule is compliant if all of the resources that the rule evaluated comply with it. It is noncompliant if any of these resources do not comply.</p>',
)

export type AggregateComplianceByConfigRule = typeof AggregateComplianceByConfigRuleSchema.infer

export const AggregateComplianceByConfigRuleListSchema = type(
  AggregateComplianceByConfigRuleSchema,
).array()

export type AggregateComplianceByConfigRuleList =
  typeof AggregateComplianceByConfigRuleListSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const DescribeAggregateComplianceByConfigRulesResponseSchema = type({
  'AggregateComplianceByConfigRules?': type(AggregateComplianceByConfigRuleListSchema).and(
    type('unknown').describe('Returns a list of AggregateComplianceByConfigRule object.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeAggregateComplianceByConfigRulesResponse =
  typeof DescribeAggregateComplianceByConfigRulesResponseSchema.infer

export const ConfigRuleComplianceFiltersSchema = type({
  'ConfigRuleName?': type(ConfigRuleNameSchema).and(
    type('unknown').describe('The name of the Config rule.'),
  ),
  'ComplianceType?': type(ComplianceTypeSchema).and(
    type('unknown').describe(
      '<p>The rule compliance status.</p> <p>For the <code>ConfigRuleComplianceFilters</code> data type, Config supports only <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. Config does not support the <code>NOT_APPLICABLE</code> and the <code>INSUFFICIENT_DATA</code> values.</p>',
    ),
  ),
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The 12-digit account ID of the source account. '),
  ),
  'AwsRegion?': type(AwsRegionSchema).and(
    type('unknown').describe('The source region where the data is aggregated. '),
  ),
}).describe(
  'Filters the compliance results based on account ID, region, compliance type, and rule name.',
)

export type ConfigRuleComplianceFilters = typeof ConfigRuleComplianceFiltersSchema.infer

export const GroupByAPILimitSchema = type('number.integer >= 0 & number.integer <= 1000')

export type GroupByAPILimit = typeof GroupByAPILimitSchema.infer

export const DescribeAggregateComplianceByConfigRulesRequestSchema = type({
  ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
    type('unknown').describe('The name of the configuration aggregator.'),
  ),
  'Filters?': type(ConfigRuleComplianceFiltersSchema).and(
    type('unknown').describe('Filters the results by ConfigRuleComplianceFilters object. '),
  ),
  'Limit?': type(GroupByAPILimitSchema).and(
    type('unknown').describe(
      'The maximum number of evaluation results returned on each page. The default is maximum. If you specify 0, Config uses the default.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeAggregateComplianceByConfigRulesRequest =
  typeof DescribeAggregateComplianceByConfigRulesRequestSchema.infer

export const InvalidLimitExceptionSchema = type('unknown')

export type InvalidLimitException = typeof InvalidLimitExceptionSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const ConformancePackComplianceTypeSchema = type(
  "'COMPLIANT' | 'NON_COMPLIANT' | 'INSUFFICIENT_DATA'",
)

export type ConformancePackComplianceType = typeof ConformancePackComplianceTypeSchema.infer

export const AggregateConformancePackComplianceSchema = type({
  'ComplianceType?': type(ConformancePackComplianceTypeSchema).and(
    type('unknown').describe('The compliance status of the conformance pack.'),
  ),
  'CompliantRuleCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of compliant Config Rules.'),
  ),
  'NonCompliantRuleCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of noncompliant Config Rules.'),
  ),
  'TotalRuleCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'Total number of compliant rules, noncompliant rules, and the rules that do not have any applicable resources to evaluate upon resulting in insufficient data.',
    ),
  ),
}).describe(
  '<p>Provides the number of compliant and noncompliant rules within a conformance pack. Also provides the compliance status of the conformance pack and the total rule count which includes compliant rules, noncompliant rules, and rules that cannot be evaluated due to insufficient data.</p> <p>A conformance pack is compliant if all of the rules in a conformance packs are compliant. It is noncompliant if any of the rules are not compliant. The compliance status of a conformance pack is INSUFFICIENT_DATA only if all rules within a conformance pack cannot be evaluated due to insufficient data. If some of the rules in a conformance pack are compliant but the compliance status of other rules in that same conformance pack is INSUFFICIENT_DATA, the conformance pack shows compliant.</p>',
)

export type AggregateConformancePackCompliance =
  typeof AggregateConformancePackComplianceSchema.infer

export const AggregateComplianceByConformancePackSchema = type({
  'ConformancePackName?': type(ConformancePackNameSchema).and(
    type('unknown').describe('The name of the conformance pack.'),
  ),
  'Compliance?': type(AggregateConformancePackComplianceSchema).and(
    type('unknown').describe('The compliance status of the conformance pack.'),
  ),
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The 12-digit Amazon Web Services account ID of the source account.'),
  ),
  'AwsRegion?': type(AwsRegionSchema).and(
    type('unknown').describe(
      'The source Amazon Web Services Region from where the data is aggregated.',
    ),
  ),
}).describe(
  '<p>Provides aggregate compliance of the conformance pack. Indicates whether a conformance pack is compliant based on the name of the conformance pack, account ID, and region.</p> <p>A conformance pack is compliant if all of the rules in a conformance packs are compliant. It is noncompliant if any of the rules are not compliant. The compliance status of a conformance pack is INSUFFICIENT_DATA only if all rules within a conformance pack cannot be evaluated due to insufficient data. If some of the rules in a conformance pack are compliant but the compliance status of other rules in that same conformance pack is INSUFFICIENT_DATA, the conformance pack shows compliant.</p>',
)

export type AggregateComplianceByConformancePack =
  typeof AggregateComplianceByConformancePackSchema.infer

export const AggregateComplianceByConformancePackListSchema = type(
  AggregateComplianceByConformancePackSchema,
).array()

export type AggregateComplianceByConformancePackList =
  typeof AggregateComplianceByConformancePackListSchema.infer

export const DescribeAggregateComplianceByConformancePacksResponseSchema = type({
  'AggregateComplianceByConformancePacks?': type(
    AggregateComplianceByConformancePackListSchema,
  ).and(
    type('unknown').describe(
      'Returns the <code>AggregateComplianceByConformancePack</code> object.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeAggregateComplianceByConformancePacksResponse =
  typeof DescribeAggregateComplianceByConformancePacksResponseSchema.infer

export const AggregateConformancePackComplianceFiltersSchema = type({
  'ConformancePackName?': type(ConformancePackNameSchema).and(
    type('unknown').describe('The name of the conformance pack.'),
  ),
  'ComplianceType?': type(ConformancePackComplianceTypeSchema).and(
    type('unknown').describe('The compliance status of the conformance pack.'),
  ),
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The 12-digit Amazon Web Services account ID of the source account.'),
  ),
  'AwsRegion?': type(AwsRegionSchema).and(
    type('unknown').describe(
      'The source Amazon Web Services Region from where the data is aggregated.',
    ),
  ),
}).describe(
  'Filters the conformance packs based on an account ID, region, compliance type, and the name of the conformance pack.',
)

export type AggregateConformancePackComplianceFilters =
  typeof AggregateConformancePackComplianceFiltersSchema.infer

export const LimitSchema = type('number.integer >= 0 & number.integer <= 100')

export type Limit = typeof LimitSchema.infer

export const DescribeAggregateComplianceByConformancePacksRequestSchema = type({
  ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
    type('unknown').describe('The name of the configuration aggregator.'),
  ),
  'Filters?': type(AggregateConformancePackComplianceFiltersSchema).and(
    type('unknown').describe(
      'Filters the result by <code>AggregateConformancePackComplianceFilters</code> object.',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of conformance packs compliance details returned on each page. The default is maximum. If you specify 0, Config uses the default. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeAggregateComplianceByConformancePacksRequest =
  typeof DescribeAggregateComplianceByConformancePacksRequestSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Date = typeof DateSchema.infer

export const AggregationAuthorizationSchema = type({
  'AggregationAuthorizationArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the aggregation object.'),
  ),
  'AuthorizedAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The 12-digit account ID of the account authorized to aggregate data.',
    ),
  ),
  'AuthorizedAwsRegion?': type(AwsRegionSchema).and(
    type('unknown').describe('The region authorized to collect aggregated data.'),
  ),
  'CreationTime?': type(DateSchema).and(
    type('unknown').describe('The time stamp when the aggregation authorization was created.'),
  ),
}).describe(
  'An object that represents the authorizations granted to aggregator accounts and regions.',
)

export type AggregationAuthorization = typeof AggregationAuthorizationSchema.infer

export const AggregationAuthorizationListSchema = type(AggregationAuthorizationSchema).array()

export type AggregationAuthorizationList = typeof AggregationAuthorizationListSchema.infer

export const DescribeAggregationAuthorizationsResponseSchema = type({
  'AggregationAuthorizations?': type(AggregationAuthorizationListSchema).and(
    type('unknown').describe(
      'Returns a list of authorizations granted to various aggregator accounts and regions.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeAggregationAuthorizationsResponse =
  typeof DescribeAggregationAuthorizationsResponseSchema.infer

export const DescribeAggregationAuthorizationsRequestSchema = type({
  'Limit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of AggregationAuthorizations returned on each page. The default is maximum. If you specify 0, Config uses the default.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeAggregationAuthorizationsRequest =
  typeof DescribeAggregationAuthorizationsRequestSchema.infer

export const ComplianceByConfigRuleSchema = type({
  'ConfigRuleName?': type(StringWithCharLimit64Schema).and(
    type('unknown').describe('The name of the Config rule.'),
  ),
  'Compliance?': type(ComplianceSchema).and(
    type('unknown').describe('Indicates whether the Config rule is compliant.'),
  ),
}).describe(
  'Indicates whether an Config rule is compliant. A rule is compliant if all of the resources that the rule evaluated comply with it. A rule is noncompliant if any of these resources do not comply.',
)

export type ComplianceByConfigRule = typeof ComplianceByConfigRuleSchema.infer

export const ComplianceByConfigRulesSchema = type(ComplianceByConfigRuleSchema).array()

export type ComplianceByConfigRules = typeof ComplianceByConfigRulesSchema.infer

export const DescribeComplianceByConfigRuleResponseSchema = type({
  'ComplianceByConfigRules?': type(ComplianceByConfigRulesSchema).and(
    type('unknown').describe('Indicates whether each of the specified Config rules is compliant.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string that you use in a subsequent request to get the next page of results in a paginated response.',
    ),
  ),
}).describe('<p/>')

export type DescribeComplianceByConfigRuleResponse =
  typeof DescribeComplianceByConfigRuleResponseSchema.infer

export const ConfigRuleNamesSchema = type(type(ConfigRuleNameSchema).array()).and(
  type('0 <= unknown[] <= 25'),
)

export type ConfigRuleNames = typeof ConfigRuleNamesSchema.infer

export const ComplianceTypesSchema = type(type(ComplianceTypeSchema).array()).and(
  type('0 <= unknown[] <= 3'),
)

export type ComplianceTypes = typeof ComplianceTypesSchema.infer

export const DescribeComplianceByConfigRuleRequestSchema = type({
  'ConfigRuleNames?': type(ConfigRuleNamesSchema).and(
    type('unknown').describe(
      'Specify one or more Config rule names to filter the results by rule.',
    ),
  ),
  'ComplianceTypes?': type(ComplianceTypesSchema).and(
    type('unknown').describe('Filters the results by compliance.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
}).describe('<p/>')

export type DescribeComplianceByConfigRuleRequest =
  typeof DescribeComplianceByConfigRuleRequestSchema.infer

export const BaseResourceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 768 || ctx.mustBe('at most 768 characters'))

export type BaseResourceId = typeof BaseResourceIdSchema.infer

export const ComplianceByResourceSchema = type({
  'ResourceType?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe('The type of the Amazon Web Services resource that was evaluated.'),
  ),
  'ResourceId?': type(BaseResourceIdSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services resource that was evaluated.'),
  ),
  'Compliance?': type(ComplianceSchema).and(
    type('unknown').describe(
      'Indicates whether the Amazon Web Services resource complies with all of the Config rules that evaluated it.',
    ),
  ),
}).describe(
  'Indicates whether an Amazon Web Services resource that is evaluated according to one or more Config rules is compliant. A resource is compliant if it complies with all of the rules that evaluate it. A resource is noncompliant if it does not comply with one or more of these rules.',
)

export type ComplianceByResource = typeof ComplianceByResourceSchema.infer

export const ComplianceByResourcesSchema = type(ComplianceByResourceSchema).array()

export type ComplianceByResources = typeof ComplianceByResourcesSchema.infer

export const DescribeComplianceByResourceResponseSchema = type({
  'ComplianceByResources?': type(ComplianceByResourcesSchema).and(
    type('unknown').describe(
      'Indicates whether the specified Amazon Web Services resource complies with all of the Config rules that evaluate it.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The string that you use in a subsequent request to get the next page of results in a paginated response.',
    ),
  ),
}).describe('<p/>')

export type DescribeComplianceByResourceResponse =
  typeof DescribeComplianceByResourceResponseSchema.infer

export const DescribeComplianceByResourceRequestSchema = type({
  'ResourceType?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'The types of Amazon Web Services resources for which you want compliance information (for example, <code>AWS::EC2::Instance</code>). For this action, you can specify that the resource type is an Amazon Web Services account by specifying <code>AWS::::Account</code>.',
    ),
  ),
  'ResourceId?': type(BaseResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services resource for which you want compliance information. You can specify only one resource ID. If you specify a resource ID, you must also specify a type for <code>ResourceType</code>.',
    ),
  ),
  'ComplianceTypes?': type(ComplianceTypesSchema).and(
    type('unknown').describe('Filters the results by compliance.'),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of evaluation results returned on each page. The default is 10. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
}).describe('<p/>')

export type DescribeComplianceByResourceRequest =
  typeof DescribeComplianceByResourceRequestSchema.infer

export const ConfigRuleEvaluationStatusSchema = type({
  'ConfigRuleName?': type(ConfigRuleNameSchema).and(
    type('unknown').describe('The name of the Config rule.'),
  ),
  'ConfigRuleArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Config rule.'),
  ),
  'ConfigRuleId?': type(StringSchema).and(type('unknown').describe('The ID of the Config rule.')),
  'LastSuccessfulInvocationTime?': type(DateSchema).and(
    type('unknown').describe(
      'The time that Config last successfully invoked the Config rule to evaluate your Amazon Web Services resources.',
    ),
  ),
  'LastFailedInvocationTime?': type(DateSchema).and(
    type('unknown').describe(
      'The time that Config last failed to invoke the Config rule to evaluate your Amazon Web Services resources.',
    ),
  ),
  'LastSuccessfulEvaluationTime?': type(DateSchema).and(
    type('unknown').describe(
      'The time that Config last successfully evaluated your Amazon Web Services resources against the rule.',
    ),
  ),
  'LastFailedEvaluationTime?': type(DateSchema).and(
    type('unknown').describe(
      'The time that Config last failed to evaluate your Amazon Web Services resources against the rule.',
    ),
  ),
  'FirstActivatedTime?': type(DateSchema).and(
    type('unknown').describe('The time that you first activated the Config rule.'),
  ),
  'LastDeactivatedTime?': type(DateSchema).and(
    type('unknown').describe('The time that you last turned off the Config rule.'),
  ),
  'LastErrorCode?': type(StringSchema).and(
    type('unknown').describe('The error code that Config returned when the rule last failed.'),
  ),
  'LastErrorMessage?': type(StringSchema).and(
    type('unknown').describe('The error message that Config returned when the rule last failed.'),
  ),
  'FirstEvaluationStarted?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether Config has evaluated your resources against the rule at least once.</p> <ul> <li> <p> <code>true</code> - Config has evaluated your Amazon Web Services resources against the rule at least once.</p> </li> <li> <p> <code>false</code> - Config has not finished evaluating your Amazon Web Services resources against the rule at least once.</p> </li> </ul>',
    ),
  ),
  'LastDebugLogDeliveryStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The status of the last attempted delivery of a debug log for your Config Custom Policy rules. Either <code>Successful</code> or <code>Failed</code>.',
    ),
  ),
  'LastDebugLogDeliveryStatusReason?': type(StringSchema).and(
    type('unknown').describe(
      'The reason Config was not able to deliver a debug log. This is for the last failed attempt to retrieve a debug log for your Config Custom Policy rules.',
    ),
  ),
  'LastDebugLogDeliveryTime?': type(DateSchema).and(
    type('unknown').describe(
      'The time Config last attempted to deliver a debug log for your Config Custom Policy rules.',
    ),
  ),
}).describe(
  '<p>Status information for your Config Managed rules and Config Custom Policy rules. The status includes information such as the last time the rule ran, the last time it failed, and the related error for the last failure.</p> <p>This action does not return status information about Config Custom Lambda rules.</p>',
)

export type ConfigRuleEvaluationStatus = typeof ConfigRuleEvaluationStatusSchema.infer

export const ConfigRuleEvaluationStatusListSchema = type(ConfigRuleEvaluationStatusSchema).array()

export type ConfigRuleEvaluationStatusList = typeof ConfigRuleEvaluationStatusListSchema.infer

export const DescribeConfigRuleEvaluationStatusResponseSchema = type({
  'ConfigRulesEvaluationStatus?': type(ConfigRuleEvaluationStatusListSchema).and(
    type('unknown').describe('Status information about your Config managed rules.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string that you use in a subsequent request to get the next page of results in a paginated response.',
    ),
  ),
}).describe('<p/>')

export type DescribeConfigRuleEvaluationStatusResponse =
  typeof DescribeConfigRuleEvaluationStatusResponseSchema.infer

export const RuleLimitSchema = type('number.integer >= 0 & number.integer <= 50')

export type RuleLimit = typeof RuleLimitSchema.infer

export const DescribeConfigRuleEvaluationStatusRequestSchema = type({
  'ConfigRuleNames?': type(ConfigRuleNamesSchema).and(
    type('unknown').describe(
      'The name of the Config managed rules for which you want status information. If you do not specify any names, Config returns status information for all Config managed rules that you use.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
  'Limit?': type(RuleLimitSchema).and(
    type('unknown').describe(
      '<p>The number of rule evaluation results that you want returned.</p> <p>This parameter is required if the rule limit for your account is more than the default of 150 rules.</p> <p>For information about requesting a rule limit increase, see <a href="http://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html#limits_config">Config Limits</a> in the <i>Amazon Web Services General Reference Guide</i>.</p>',
    ),
  ),
}).describe('<p/>')

export type DescribeConfigRuleEvaluationStatusRequest =
  typeof DescribeConfigRuleEvaluationStatusRequestSchema.infer

export const EmptiableStringWithCharLimit256Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type EmptiableStringWithCharLimit256 = typeof EmptiableStringWithCharLimit256Schema.infer

export const ComplianceResourceTypesSchema = type(type(StringWithCharLimit256Schema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type ComplianceResourceTypes = typeof ComplianceResourceTypesSchema.infer

export const StringWithCharLimit128Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type StringWithCharLimit128 = typeof StringWithCharLimit128Schema.infer

export const ScopeSchema = type({
  'ComplianceResourceTypes?': type(ComplianceResourceTypesSchema).and(
    type('unknown').describe(
      'The resource types of only those Amazon Web Services resources that you want to trigger an evaluation for the rule. You can only specify one type if you also specify a resource ID for <code>ComplianceResourceId</code>.',
    ),
  ),
  'TagKey?': type(StringWithCharLimit128Schema).and(
    type('unknown').describe(
      'The tag key that is applied to only those Amazon Web Services resources that you want to trigger an evaluation for the rule.',
    ),
  ),
  'TagValue?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'The tag value applied to only those Amazon Web Services resources that you want to trigger an evaluation for the rule. If you specify a value for <code>TagValue</code>, you must also specify a value for <code>TagKey</code>.',
    ),
  ),
  'ComplianceResourceId?': type(BaseResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the only Amazon Web Services resource that you want to trigger an evaluation for the rule. If you specify a resource ID, you must specify one resource type for <code>ComplianceResourceTypes</code>.',
    ),
  ),
}).describe(
  'Defines which resources trigger an evaluation for an Config rule. The scope can include one or more resource types, a combination of a tag key and value, or a combination of one resource type and one resource ID. Specify a scope to constrain which resources trigger an evaluation for a rule. Otherwise, evaluations for the rule are triggered when any resource in your recording group changes in configuration.',
)

export type Scope = typeof ScopeSchema.infer

export const OwnerSchema = type("'CUSTOM_LAMBDA' | 'AWS' | 'CUSTOM_POLICY'")

export type Owner = typeof OwnerSchema.infer

export const EventSourceSchema = type("'aws.config'")

export type EventSource = typeof EventSourceSchema.infer

export const MessageTypeSchema = type(
  "'ConfigurationItemChangeNotification' | 'ConfigurationSnapshotDeliveryCompleted' | 'ScheduledNotification' | 'OversizedConfigurationItemChangeNotification'",
)

export type MessageType = typeof MessageTypeSchema.infer

export const MaximumExecutionFrequencySchema = type(
  "'One_Hour' | 'Three_Hours' | 'Six_Hours' | 'Twelve_Hours' | 'TwentyFour_Hours'",
)

export type MaximumExecutionFrequency = typeof MaximumExecutionFrequencySchema.infer

export const SourceDetailSchema = type({
  'EventSource?': type(EventSourceSchema).and(
    type('unknown').describe(
      'The source of the event, such as an Amazon Web Services service, that triggers Config to evaluate your Amazon Web Services resources.',
    ),
  ),
  'MessageType?': type(MessageTypeSchema).and(
    type('unknown').describe(
      '<p>The type of notification that triggers Config to run an evaluation for a rule. You can specify the following notification types:</p> <ul> <li> <p> <code>ConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers a configuration item as a result of a resource change.</p> </li> <li> <p> <code>OversizedConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers an oversized configuration item. Config may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.</p> </li> <li> <p> <code>ScheduledNotification</code> - Triggers a periodic evaluation at the frequency specified for <code>MaximumExecutionFrequency</code>.</p> </li> <li> <p> <code>ConfigurationSnapshotDeliveryCompleted</code> - Triggers a periodic evaluation when Config delivers a configuration snapshot.</p> </li> </ul> <p>If you want your custom rule to be triggered by configuration changes, specify two SourceDetail objects, one for <code>ConfigurationItemChangeNotification</code> and one for <code>OversizedConfigurationItemChangeNotification</code>.</p>',
    ),
  ),
  'MaximumExecutionFrequency?': type(MaximumExecutionFrequencySchema).and(
    type('unknown').describe(
      '<p>The frequency at which you want Config to run evaluations for a custom rule with a periodic trigger. If you specify a value for <code>MaximumExecutionFrequency</code>, then <code>MessageType</code> must use the <code>ScheduledNotification</code> value.</p> <note> <p>By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the <code>MaximumExecutionFrequency</code> parameter.</p> <p>Based on the valid value you choose, Config runs evaluations once for each valid value. For example, if you choose <code>Three_Hours</code>, Config runs evaluations once every three hours. In this case, <code>Three_Hours</code> is the frequency of this rule. </p> </note>',
    ),
  ),
}).describe(
  'Provides the source and the message types that trigger Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic. You can specify the parameter values for <code>SourceDetail</code> only for custom rules. ',
)

export type SourceDetail = typeof SourceDetailSchema.infer

export const SourceDetailsSchema = type(type(SourceDetailSchema).array()).and(
  type('0 <= unknown[] <= 25'),
)

export type SourceDetails = typeof SourceDetailsSchema.infer

export const PolicyRuntimeSchema = type('string')
  .and(/guard\-2\.x\.x/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type PolicyRuntime = typeof PolicyRuntimeSchema.infer

export const PolicyTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type PolicyText = typeof PolicyTextSchema.infer

export const CustomPolicyDetailsSchema = type({
  PolicyRuntime: type(PolicyRuntimeSchema).and(
    type('unknown').describe(
      'The runtime system for your Config Custom Policy rule. Guard is a policy-as-code language that allows you to write policies that are enforced by Config Custom Policy rules. For more information about Guard, see the <a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>.',
    ),
  ),
  PolicyText: type(PolicyTextSchema).and(
    type('unknown').describe(
      'The policy definition containing the logic for your Config Custom Policy rule.',
    ),
  ),
  'EnableDebugLogDelivery?': type(BooleanSchema).and(
    type('unknown').describe(
      'The boolean expression for enabling debug logging for your Config Custom Policy rule. The default value is <code>false</code>.',
    ),
  ),
}).describe(
  'Provides the runtime system, policy definition, and whether debug logging enabled. You can specify the following CustomPolicyDetails parameter values only for Config Custom Policy rules.',
)

export type CustomPolicyDetails = typeof CustomPolicyDetailsSchema.infer

export const SourceSchema = type({
  Owner: type(OwnerSchema).and(
    type('unknown').describe(
      '<p>Indicates whether Amazon Web Services or the customer owns and manages the Config rule.</p> <p>Config Managed Rules are predefined rules owned by Amazon Web Services. For more information, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_use-managed-rules.html">Config Managed Rules</a> in the <i>Config developer guide</i>.</p> <p>Config Custom Rules are rules that you can develop either with Guard (<code>CUSTOM_POLICY</code>) or Lambda (<code>CUSTOM_LAMBDA</code>). For more information, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_develop-rules.html">Config Custom Rules </a> in the <i>Config developer guide</i>.</p>',
    ),
  ),
  'SourceIdentifier?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      '<p>For Config Managed rules, a predefined identifier from a list. For example, <code>IAM_PASSWORD_POLICY</code> is a managed rule. To reference a managed rule, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html">List of Config Managed Rules</a>.</p> <p>For Config Custom Lambda rules, the identifier is the Amazon Resource Name (ARN) of the rule\'s Lambda function, such as <code>arn:aws:lambda:us-east-2:123456789012:function:custom_rule_name</code>.</p> <p>For Config Custom Policy rules, this field will be ignored.</p>',
    ),
  ),
  'SourceDetails?': type(SourceDetailsSchema).and(
    type('unknown').describe(
      '<p>Provides the source and the message types that cause Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.</p> <p>If the owner is set to <code>CUSTOM_POLICY</code>, the only acceptable values for the Config rule trigger message type are <code>ConfigurationItemChangeNotification</code> and <code>OversizedConfigurationItemChangeNotification</code>.</p>',
    ),
  ),
  'CustomPolicyDetails?': type(CustomPolicyDetailsSchema).and(
    type('unknown').describe(
      'Provides the runtime system, policy definition, and whether debug logging is enabled. Required when owner is set to <code>CUSTOM_POLICY</code>.',
    ),
  ),
}).describe(
  'Provides the CustomPolicyDetails, the rule owner (<code>Amazon Web Services</code> for managed rules, <code>CUSTOM_POLICY</code> for Custom Policy rules, and <code>CUSTOM_LAMBDA</code> for Custom Lambda rules), the rule identifier, and the events that cause the evaluation of your Amazon Web Services resources.',
)

export type Source = typeof SourceSchema.infer

export const ConfigRuleStateSchema = type(
  "'ACTIVE' | 'DELETING' | 'DELETING_RESULTS' | 'EVALUATING'",
)

export type ConfigRuleState = typeof ConfigRuleStateSchema.infer

export const EvaluationModeSchema = type("'DETECTIVE' | 'PROACTIVE'")

export type EvaluationMode = typeof EvaluationModeSchema.infer

export const EvaluationModeConfigurationSchema = type({
  'Mode?': type(EvaluationModeSchema).and(
    type('unknown').describe(
      'The mode of an evaluation. The valid values are Detective or Proactive.',
    ),
  ),
}).describe(
  'The configuration object for Config rule evaluation mode. The Supported valid values are Detective or Proactive.',
)

export type EvaluationModeConfiguration = typeof EvaluationModeConfigurationSchema.infer

export const EvaluationModesSchema = type(EvaluationModeConfigurationSchema).array()

export type EvaluationModes = typeof EvaluationModesSchema.infer

export const ConfigRuleSchema = type({
  'ConfigRuleName?': type(ConfigRuleNameSchema).and(
    type('unknown').describe(
      'The name that you assign to the Config rule. The name is required if you are adding a new rule.',
    ),
  ),
  'ConfigRuleArn?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Config rule.'),
  ),
  'ConfigRuleId?': type(StringWithCharLimit64Schema).and(
    type('unknown').describe('The ID of the Config rule.'),
  ),
  'Description?': type(EmptiableStringWithCharLimit256Schema).and(
    type('unknown').describe('The description that you provide for the Config rule.'),
  ),
  'Scope?': type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Defines which resources can trigger an evaluation for the rule. The scope can include one or more resource types, a combination of one resource type and one resource ID, or a combination of a tag key and value. Specify a scope to constrain the resources that can trigger an evaluation for the rule. If you do not specify a scope, evaluations are triggered when any resource in the recording group changes.</p> <note> <p>The scope can be empty. </p> </note>',
    ),
  ),
  Source: type(SourceSchema).and(
    type('unknown').describe(
      'Provides the rule owner (<code>Amazon Web Services</code> for managed rules, <code>CUSTOM_POLICY</code> for Custom Policy rules, and <code>CUSTOM_LAMBDA</code> for Custom Lambda rules), the rule identifier, and the notifications that cause the function to evaluate your Amazon Web Services resources.',
    ),
  ),
  'InputParameters?': type(StringWithCharLimit1024Schema).and(
    type('unknown').describe(
      'A string, in JSON format, that is passed to the Config rule Lambda function.',
    ),
  ),
  'MaximumExecutionFrequency?': type(MaximumExecutionFrequencySchema).and(
    type('unknown').describe(
      '<p>The maximum frequency with which Config runs evaluations for a rule. You can specify a value for <code>MaximumExecutionFrequency</code> when:</p> <ul> <li> <p>This is for an Config managed rule that is triggered at a periodic frequency.</p> </li> <li> <p>Your custom rule is triggered when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.</p> </li> </ul> <note> <p>By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the <code>MaximumExecutionFrequency</code> parameter.</p> </note>',
    ),
  ),
  'ConfigRuleState?': type(ConfigRuleStateSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the Config rule is active or is currently being deleted by Config. It can also indicate the evaluation status for the Config rule.</p> <p>Config sets the state of the rule to <code>EVALUATING</code> temporarily after you use the <code>StartConfigRulesEvaluation</code> request to evaluate your resources against the Config rule.</p> <p>Config sets the state of the rule to <code>DELETING_RESULTS</code> temporarily after you use the <code>DeleteEvaluationResults</code> request to delete the current evaluation results for the Config rule.</p> <p>Config temporarily sets the state of a rule to <code>DELETING</code> after you use the <code>DeleteConfigRule</code> request to delete the rule. After Config deletes the rule, the rule and all of its evaluations are erased and are no longer available.</p>',
    ),
  ),
  'CreatedBy?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      '<p>Service principal name of the service that created the rule.</p> <note> <p>The field is populated only if the service-linked rule is created by a service. The field is empty if you create your own rule.</p> </note>',
    ),
  ),
  'EvaluationModes?': type(EvaluationModesSchema).and(
    type('unknown').describe(
      'The modes the Config rule can be evaluated in. The valid values are distinct objects. By default, the value is Detective evaluation mode only.',
    ),
  ),
}).describe(
  '<p>Config rules evaluate the configuration settings of your Amazon Web Services resources. A rule can run when Config detects a configuration change to an Amazon Web Services resource or at a periodic frequency that you choose (for example, every 24 hours). There are two types of rules: <i>Config Managed Rules</i> and <i>Config Custom Rules</i>.</p> <p>Config Managed Rules are predefined, customizable rules created by Config. For a list of managed rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html">List of Config Managed Rules</a>.</p> <p>Config Custom Rules are rules that you create from scratch. There are two ways to create Config custom rules: with Lambda functions (<a href="https://docs.aws.amazon.com/config/latest/developerguide/gettingstarted-concepts.html#gettingstarted-concepts-function"> Lambda Developer Guide</a>) and with Guard (<a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>), a policy-as-code language. Config custom rules created with Lambda are called <i>Config Custom Lambda Rules</i> and Config custom rules created with Guard are called <i>Config Custom Policy Rules</i>.</p> <p>For more information about developing and using Config rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config.html">Evaluating Resource with Config Rules</a> in the <i>Config Developer Guide</i>.</p> <note> <p>You can use the Amazon Web Services CLI and Amazon Web Services SDKs if you want to create a rule that triggers evaluations for your resources when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.</p> </note>',
)

export type ConfigRule = typeof ConfigRuleSchema.infer

export const ConfigRulesSchema = type(ConfigRuleSchema).array()

export type ConfigRules = typeof ConfigRulesSchema.infer

export const DescribeConfigRulesResponseSchema = type({
  'ConfigRules?': type(ConfigRulesSchema).and(
    type('unknown').describe('The details about your Config rules.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string that you use in a subsequent request to get the next page of results in a paginated response.',
    ),
  ),
}).describe('<p/>')

export type DescribeConfigRulesResponse = typeof DescribeConfigRulesResponseSchema.infer

export const DescribeConfigRulesFiltersSchema = type({
  'EvaluationMode?': type(EvaluationModeSchema).and(
    type('unknown').describe(
      'The mode of an evaluation. The valid values are Detective or Proactive.',
    ),
  ),
}).describe(
  'Returns a filtered list of Detective or Proactive Config rules. By default, if the filter is not defined, this API returns an unfiltered list. For more information on Detective or Proactive Config rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config-rules.html"> <b>Evaluation Mode</b> </a> in the Config Developer Guide.',
)

export type DescribeConfigRulesFilters = typeof DescribeConfigRulesFiltersSchema.infer

export const DescribeConfigRulesRequestSchema = type({
  'ConfigRuleNames?': type(ConfigRuleNamesSchema).and(
    type('unknown').describe(
      'The names of the Config rules for which you want details. If you do not specify any names, Config returns details for all your rules.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
  'Filters?': type(DescribeConfigRulesFiltersSchema).and(
    type('unknown').describe(
      'Returns a list of Detective or Proactive Config rules. By default, this API returns an unfiltered list. For more information on Detective or Proactive Config rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config-rules.html"> <b>Evaluation Mode</b> </a> in the Config Developer Guide.',
    ),
  ),
}).describe('<p/>')

export type DescribeConfigRulesRequest = typeof DescribeConfigRulesRequestSchema.infer

export const AggregatedSourceTypeSchema = type("'ACCOUNT' | 'ORGANIZATION'")

export type AggregatedSourceType = typeof AggregatedSourceTypeSchema.infer

export const AggregatedSourceStatusTypeSchema = type("'FAILED' | 'SUCCEEDED' | 'OUTDATED'")

export type AggregatedSourceStatusType = typeof AggregatedSourceStatusTypeSchema.infer

export const AggregatedSourceStatusSchema = type({
  'SourceId?': type(StringSchema).and(
    type('unknown').describe('The source account ID or an organization.'),
  ),
  'SourceType?': type(AggregatedSourceTypeSchema).and(
    type('unknown').describe('The source account or an organization.'),
  ),
  'AwsRegion?': type(AwsRegionSchema).and(
    type('unknown').describe('The region authorized to collect aggregated data.'),
  ),
  'LastUpdateStatus?': type(AggregatedSourceStatusTypeSchema).and(
    type('unknown').describe(
      '<p>Filters the last updated status type.</p> <ul> <li> <p>Valid value FAILED indicates errors while moving data.</p> </li> <li> <p>Valid value SUCCEEDED indicates the data was successfully moved.</p> </li> <li> <p>Valid value OUTDATED indicates the data is not the most recent.</p> </li> </ul>',
    ),
  ),
  'LastUpdateTime?': type(DateSchema).and(type('unknown').describe('The time of the last update.')),
  'LastErrorCode?': type(StringSchema).and(
    type('unknown').describe(
      'The error code that Config returned when the source account aggregation last failed.',
    ),
  ),
  'LastErrorMessage?': type(StringSchema).and(
    type('unknown').describe(
      'The message indicating that the source account aggregation failed due to an error.',
    ),
  ),
}).describe('The current sync status between the source and the aggregator account.')

export type AggregatedSourceStatus = typeof AggregatedSourceStatusSchema.infer

export const AggregatedSourceStatusListSchema = type(AggregatedSourceStatusSchema).array()

export type AggregatedSourceStatusList = typeof AggregatedSourceStatusListSchema.infer

export const DescribeConfigurationAggregatorSourcesStatusResponseSchema = type({
  'AggregatedSourceStatusList?': type(AggregatedSourceStatusListSchema).and(
    type('unknown').describe('Returns an AggregatedSourceStatus object. '),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeConfigurationAggregatorSourcesStatusResponse =
  typeof DescribeConfigurationAggregatorSourcesStatusResponseSchema.infer

export const AggregatedSourceStatusTypeListSchema = type(
  type(AggregatedSourceStatusTypeSchema).array(),
).and(type('unknown[] >= 1'))

export type AggregatedSourceStatusTypeList = typeof AggregatedSourceStatusTypeListSchema.infer

export const DescribeConfigurationAggregatorSourcesStatusRequestSchema = type({
  ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
    type('unknown').describe('The name of the configuration aggregator.'),
  ),
  'UpdateStatus?': type(AggregatedSourceStatusTypeListSchema).and(
    type('unknown').describe(
      '<p>Filters the status type.</p> <ul> <li> <p>Valid value FAILED indicates errors while moving data.</p> </li> <li> <p>Valid value SUCCEEDED indicates the data was successfully moved.</p> </li> <li> <p>Valid value OUTDATED indicates the data is not the most recent.</p> </li> </ul>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of AggregatorSourceStatus returned on each page. The default is maximum. If you specify 0, Config uses the default.',
    ),
  ),
})

export type DescribeConfigurationAggregatorSourcesStatusRequest =
  typeof DescribeConfigurationAggregatorSourcesStatusRequestSchema.infer

export const ConfigurationAggregatorArnSchema = type('string').and(
  /arn:aws[a-z\-]*:config:[a-z\-\d]+:\d+:config-aggregator\/config-aggregator-[a-z\d]+/,
)

export type ConfigurationAggregatorArn = typeof ConfigurationAggregatorArnSchema.infer

export const AccountAggregationSourceAccountListSchema = type(type(AccountIdSchema).array()).and(
  type('unknown[] >= 1'),
)

export type AccountAggregationSourceAccountList =
  typeof AccountAggregationSourceAccountListSchema.infer

export const AggregatorRegionListSchema = type(type(StringSchema).array()).and(
  type('unknown[] >= 1'),
)

export type AggregatorRegionList = typeof AggregatorRegionListSchema.infer

export const AccountAggregationSourceSchema = type({
  AccountIds: type(AccountAggregationSourceAccountListSchema).and(
    type('unknown').describe('The 12-digit account ID of the account being aggregated. '),
  ),
  'AllAwsRegions?': type(BooleanSchema).and(
    type('unknown').describe('If true, aggregate existing Config regions and future regions.'),
  ),
  'AwsRegions?': type(AggregatorRegionListSchema).and(
    type('unknown').describe('The source regions being aggregated.'),
  ),
}).describe('A collection of accounts and regions.')

export type AccountAggregationSource = typeof AccountAggregationSourceSchema.infer

export const AccountAggregationSourceListSchema = type(
  type(AccountAggregationSourceSchema).array(),
).and(type('0 <= unknown[] <= 1'))

export type AccountAggregationSourceList = typeof AccountAggregationSourceListSchema.infer

export const OrganizationAggregationSourceSchema = type({
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'ARN of the IAM role used to retrieve Amazon Web Services Organization details associated with the aggregator account.',
    ),
  ),
  'AwsRegions?': type(AggregatorRegionListSchema).and(
    type('unknown').describe('The source regions being aggregated.'),
  ),
  'AllAwsRegions?': type(BooleanSchema).and(
    type('unknown').describe('If true, aggregate existing Config regions and future regions.'),
  ),
}).describe(
  'This object contains regions to set up the aggregator and an IAM role to retrieve organization details.',
)

export type OrganizationAggregationSource = typeof OrganizationAggregationSourceSchema.infer

export const ConfigurationAggregatorSchema = type({
  'ConfigurationAggregatorName?': type(ConfigurationAggregatorNameSchema).and(
    type('unknown').describe('The name of the aggregator.'),
  ),
  'ConfigurationAggregatorArn?': type(ConfigurationAggregatorArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the aggregator.'),
  ),
  'AccountAggregationSources?': type(AccountAggregationSourceListSchema).and(
    type('unknown').describe('Provides a list of source accounts and regions to be aggregated.'),
  ),
  'OrganizationAggregationSource?': type(OrganizationAggregationSourceSchema).and(
    type('unknown').describe('Provides an organization and list of regions to be aggregated.'),
  ),
  'CreationTime?': type(DateSchema).and(
    type('unknown').describe('The time stamp when the configuration aggregator was created.'),
  ),
  'LastUpdatedTime?': type(DateSchema).and(
    type('unknown').describe('The time of the last update.'),
  ),
  'CreatedBy?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'Amazon Web Services service that created the configuration aggregator.',
    ),
  ),
}).describe(
  'The details about the configuration aggregator, including information about source accounts, regions, and metadata of the aggregator. ',
)

export type ConfigurationAggregator = typeof ConfigurationAggregatorSchema.infer

export const ConfigurationAggregatorListSchema = type(ConfigurationAggregatorSchema).array()

export type ConfigurationAggregatorList = typeof ConfigurationAggregatorListSchema.infer

export const DescribeConfigurationAggregatorsResponseSchema = type({
  'ConfigurationAggregators?': type(ConfigurationAggregatorListSchema).and(
    type('unknown').describe('Returns a ConfigurationAggregators object.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeConfigurationAggregatorsResponse =
  typeof DescribeConfigurationAggregatorsResponseSchema.infer

export const ConfigurationAggregatorNameListSchema = type(
  type(ConfigurationAggregatorNameSchema).array(),
).and(type('0 <= unknown[] <= 10'))

export type ConfigurationAggregatorNameList = typeof ConfigurationAggregatorNameListSchema.infer

export const DescribeConfigurationAggregatorsRequestSchema = type({
  'ConfigurationAggregatorNames?': type(ConfigurationAggregatorNameListSchema).and(
    type('unknown').describe('The name of the configuration aggregators.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of configuration aggregators returned on each page. The default is maximum. If you specify 0, Config uses the default.',
    ),
  ),
})

export type DescribeConfigurationAggregatorsRequest =
  typeof DescribeConfigurationAggregatorsRequestSchema.infer

export const RecorderStatusSchema = type("'Pending' | 'Success' | 'Failure'")

export type RecorderStatus = typeof RecorderStatusSchema.infer

export const ConfigurationRecorderStatusSchema = type({
  'name?': type(StringSchema).and(
    type('unknown').describe('The name of the configuration recorder.'),
  ),
  'lastStartTime?': type(DateSchema).and(
    type('unknown').describe('The time the recorder was last started.'),
  ),
  'lastStopTime?': type(DateSchema).and(
    type('unknown').describe('The time the recorder was last stopped.'),
  ),
  'recording?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether or not the recorder is currently recording.'),
  ),
  'lastStatus?': type(RecorderStatusSchema).and(
    type('unknown').describe('The status of the latest recording event processed by the recorder.'),
  ),
  'lastErrorCode?': type(StringSchema).and(
    type('unknown').describe('The latest error code from when the recorder last failed.'),
  ),
  'lastErrorMessage?': type(StringSchema).and(
    type('unknown').describe('The latest error message from when the recorder last failed.'),
  ),
  'lastStatusChangeTime?': type(DateSchema).and(
    type('unknown').describe(
      'The time of the latest change in status of an recording event processed by the recorder.',
    ),
  ),
}).describe(
  '<p>The current status of the configuration recorder.</p> <note> <p>For a detailed status of recording events over time, add your Config events to CloudWatch metrics and use CloudWatch metrics.</p> </note>',
)

export type ConfigurationRecorderStatus = typeof ConfigurationRecorderStatusSchema.infer

export const ConfigurationRecorderStatusListSchema = type(ConfigurationRecorderStatusSchema).array()

export type ConfigurationRecorderStatusList = typeof ConfigurationRecorderStatusListSchema.infer

export const DescribeConfigurationRecorderStatusResponseSchema = type({
  'ConfigurationRecordersStatus?': type(ConfigurationRecorderStatusListSchema).and(
    type('unknown').describe('A list that contains status of the specified recorders.'),
  ),
}).describe('The output for the <a>DescribeConfigurationRecorderStatus</a> action, in JSON format.')

export type DescribeConfigurationRecorderStatusResponse =
  typeof DescribeConfigurationRecorderStatusResponseSchema.infer

export const ConfigurationRecorderNameListSchema = type(RecorderNameSchema).array()

export type ConfigurationRecorderNameList = typeof ConfigurationRecorderNameListSchema.infer

export const DescribeConfigurationRecorderStatusRequestSchema = type({
  'ConfigurationRecorderNames?': type(ConfigurationRecorderNameListSchema).and(
    type('unknown').describe(
      'The name(s) of the configuration recorder. If the name is not specified, the action returns the current status of all the configuration recorders associated with the account.',
    ),
  ),
}).describe('The input for the <a>DescribeConfigurationRecorderStatus</a> action.')

export type DescribeConfigurationRecorderStatusRequest =
  typeof DescribeConfigurationRecorderStatusRequestSchema.infer

export const AllSupportedSchema = type('boolean')

export type AllSupported = typeof AllSupportedSchema.infer

export const IncludeGlobalResourceTypesSchema = type('boolean')

export type IncludeGlobalResourceTypes = typeof IncludeGlobalResourceTypesSchema.infer

export const ResourceTypeListSchema = type(ResourceTypeSchema).array()

export type ResourceTypeList = typeof ResourceTypeListSchema.infer

export const RecordingGroupSchema = type({
  'allSupported?': type(AllSupportedSchema).and(
    type('unknown').describe(
      '<p>Specifies whether Config records configuration changes for every supported type of regional resource.</p> <p>If you set this option to <code>true</code>, when Config adds support for a new type of regional resource, it starts recording resources of that type automatically.</p> <p>If you set this option to <code>true</code>, you cannot enumerate a list of <code>resourceTypes</code>.</p>',
    ),
  ),
  'includeGlobalResourceTypes?': type(IncludeGlobalResourceTypesSchema).and(
    type('unknown').describe(
      '<p>Specifies whether Config includes all supported types of global resources (for example, IAM resources) with the resources that it records.</p> <p>Before you can set this option to <code>true</code>, you must set the <code>allSupported</code> option to <code>true</code>.</p> <p>If you set this option to <code>true</code>, when Config adds support for a new type of global resource, it starts recording resources of that type automatically.</p> <p>The configuration details for any global resource are the same in all regions. To prevent duplicate configuration items, you should consider customizing Config in only one region to record global resources.</p>',
    ),
  ),
  'resourceTypes?': type(ResourceTypeListSchema).and(
    type('unknown').describe(
      '<p>A comma-separated list that specifies the types of Amazon Web Services resources for which Config records configuration changes (for example, <code>AWS::EC2::Instance</code> or <code>AWS::CloudTrail::Trail</code>).</p> <p>To record all configuration changes, you must set the <code>allSupported</code> option to <code>true</code>.</p> <p>If you set the <code>AllSupported</code> option to false and populate the <code>ResourceTypes</code> option with values, when Config adds support for a new type of resource, it will not record resources of that type unless you manually add that type to your recording group.</p> <p>For a list of valid <code>resourceTypes</code> values, see the <b>resourceType Value</b> column in <a href="https://docs.aws.amazon.com/config/latest/developerguide/resource-config-reference.html#supported-resources">Supported Amazon Web Services resource Types</a>.</p>',
    ),
  ),
}).describe(
  '<p>Specifies which Amazon Web Services resource types Config records for configuration changes. In the recording group, you specify whether you want to record all supported resource types or only specific types of resources.</p> <p>By default, Config records the configuration changes for all supported types of <i>regional resources</i> that Config discovers in the region in which it is running. Regional resources are tied to a region and can be used only in that region. Examples of regional resources are EC2 instances and EBS volumes.</p> <p>You can also have Config record supported types of <i>global resources</i>. Global resources are not tied to a specific region and can be used in all regions. The global resource types that Config supports include IAM users, groups, roles, and customer managed policies.</p> <important> <p>Global resource types onboarded to Config recording after February 2022 will only be recorded in the service\'s home region for the commercial partition and Amazon Web Services GovCloud (US) West for the GovCloud partition. You can view the Configuration Items for these new global resource types only in their home region and Amazon Web Services GovCloud (US) West.</p> <p>Supported global resource types onboarded before February 2022 such as <code>AWS::IAM::Group</code>, <code>AWS::IAM::Policy</code>, <code>AWS::IAM::Role</code>, <code>AWS::IAM::User</code> remain unchanged, and they will continue to deliver Configuration Items in all supported regions in Config. The change will only affect new global resource types onboarded after February 2022.</p> <p>To record global resource types onboarded after February 2022, enable All Supported Resource Types in the home region of the global resource type you want to record.</p> </important> <p>If you don\'t want Config to record all resources, you can specify which types of resources it will record with the <code>resourceTypes</code> parameter.</p> <p>For a list of supported resource types, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/resource-config-reference.html#supported-resources">Supported Resource Types</a>.</p> <p>For more information and a table of the Home Regions for Global Resource Types Onboarded after February 2022, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/select-resources.html">Selecting Which Resources Config Records</a>.</p>',
)

export type RecordingGroup = typeof RecordingGroupSchema.infer

export const ConfigurationRecorderSchema = type({
  'name?': type(RecorderNameSchema).and(
    type('unknown').describe(
      'The name of the recorder. By default, Config automatically assigns the name "default" when creating the configuration recorder. You cannot change the assigned name.',
    ),
  ),
  'roleARN?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Amazon Resource Name (ARN) of the IAM role used to describe the Amazon Web Services resources associated with the account.</p> <note> <p>While the API model does not require this field, the server will reject a request without a defined roleARN for the configuration recorder.</p> </note>',
    ),
  ),
  'recordingGroup?': type(RecordingGroupSchema).and(
    type('unknown').describe(
      'Specifies the types of Amazon Web Services resources for which Config records configuration changes.',
    ),
  ),
}).describe(
  'An object that represents the recording of configuration changes of an Amazon Web Services resource.',
)

export type ConfigurationRecorder = typeof ConfigurationRecorderSchema.infer

export const ConfigurationRecorderListSchema = type(ConfigurationRecorderSchema).array()

export type ConfigurationRecorderList = typeof ConfigurationRecorderListSchema.infer

export const DescribeConfigurationRecordersResponseSchema = type({
  'ConfigurationRecorders?': type(ConfigurationRecorderListSchema).and(
    type('unknown').describe(
      'A list that contains the descriptions of the specified configuration recorders.',
    ),
  ),
}).describe('The output for the <a>DescribeConfigurationRecorders</a> action.')

export type DescribeConfigurationRecordersResponse =
  typeof DescribeConfigurationRecordersResponseSchema.infer

export const DescribeConfigurationRecordersRequestSchema = type({
  'ConfigurationRecorderNames?': type(ConfigurationRecorderNameListSchema).and(
    type('unknown').describe('A list of configuration recorder names.'),
  ),
}).describe('The input for the <a>DescribeConfigurationRecorders</a> action.')

export type DescribeConfigurationRecordersRequest =
  typeof DescribeConfigurationRecordersRequestSchema.infer

export const ControlsListSchema = type(type(StringWithCharLimit128Schema).array()).and(
  type('0 <= unknown[] <= 20'),
)

export type ControlsList = typeof ControlsListSchema.infer

export const ConformancePackRuleComplianceSchema = type({
  'ConfigRuleName?': type(ConfigRuleNameSchema).and(
    type('unknown').describe('Name of the Config rule.'),
  ),
  'ComplianceType?': type(ConformancePackComplianceTypeSchema).and(
    type('unknown').describe('Compliance of the Config rule.'),
  ),
  'Controls?': type(ControlsListSchema).and(
    type('unknown').describe(
      'Controls for the conformance pack. A control is a process to prevent or detect problems while meeting objectives. A control can align with a specific compliance regime or map to internal controls defined by an organization.',
    ),
  ),
}).describe(
  'Compliance information of one or more Config rules within a conformance pack. You can filter using Config rule names and compliance types.',
)

export type ConformancePackRuleCompliance = typeof ConformancePackRuleComplianceSchema.infer

export const ConformancePackRuleComplianceListSchema = type(
  type(ConformancePackRuleComplianceSchema).array(),
).and(type('0 <= unknown[] <= 1000'))

export type ConformancePackRuleComplianceList = typeof ConformancePackRuleComplianceListSchema.infer

export const DescribeConformancePackComplianceResponseSchema = type({
  ConformancePackName: type(ConformancePackNameSchema).and(
    type('unknown').describe('Name of the conformance pack.'),
  ),
  ConformancePackRuleComplianceList: type(ConformancePackRuleComplianceListSchema).and(
    type('unknown').describe(
      'Returns a list of <code>ConformancePackRuleCompliance</code> objects.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeConformancePackComplianceResponse =
  typeof DescribeConformancePackComplianceResponseSchema.infer

export const ConformancePackConfigRuleNamesSchema = type(
  type(StringWithCharLimit64Schema).array(),
).and(type('0 <= unknown[] <= 10'))

export type ConformancePackConfigRuleNames = typeof ConformancePackConfigRuleNamesSchema.infer

export const ConformancePackComplianceFiltersSchema = type({
  'ConfigRuleNames?': type(ConformancePackConfigRuleNamesSchema).and(
    type('unknown').describe('Filters the results by Config rule names.'),
  ),
  'ComplianceType?': type(ConformancePackComplianceTypeSchema).and(
    type('unknown').describe(
      '<p>Filters the results by compliance.</p> <p>The allowed values are <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. <code>INSUFFICIENT_DATA</code> is not supported.</p>',
    ),
  ),
}).describe('Filters the conformance pack by compliance types and Config rule names.')

export type ConformancePackComplianceFilters = typeof ConformancePackComplianceFiltersSchema.infer

export const DescribeConformancePackComplianceLimitSchema = type(
  'number.integer >= 0 & number.integer <= 1000',
)

export type DescribeConformancePackComplianceLimit =
  typeof DescribeConformancePackComplianceLimitSchema.infer

export const DescribeConformancePackComplianceRequestSchema = type({
  ConformancePackName: type(ConformancePackNameSchema).and(
    type('unknown').describe('Name of the conformance pack.'),
  ),
  'Filters?': type(ConformancePackComplianceFiltersSchema).and(
    type('unknown').describe('A <code>ConformancePackComplianceFilters</code> object.'),
  ),
  'Limit?': type(DescribeConformancePackComplianceLimitSchema).and(
    type('unknown').describe(
      'The maximum number of Config rules within a conformance pack are returned on each page.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeConformancePackComplianceRequest =
  typeof DescribeConformancePackComplianceRequestSchema.infer

export const NoSuchConfigRuleInConformancePackExceptionSchema = type('unknown')

export type NoSuchConfigRuleInConformancePackException =
  typeof NoSuchConfigRuleInConformancePackExceptionSchema.infer

export const ConformancePackIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ConformancePackId = typeof ConformancePackIdSchema.infer

export const ConformancePackArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ConformancePackArn = typeof ConformancePackArnSchema.infer

export const ConformancePackStateSchema = type(
  "'CREATE_IN_PROGRESS' | 'CREATE_COMPLETE' | 'CREATE_FAILED' | 'DELETE_IN_PROGRESS' | 'DELETE_FAILED'",
)

export type ConformancePackState = typeof ConformancePackStateSchema.infer

export const StackArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type StackArn = typeof StackArnSchema.infer

export const ConformancePackStatusReasonSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type ConformancePackStatusReason = typeof ConformancePackStatusReasonSchema.infer

export const ConformancePackStatusDetailSchema = type({
  ConformancePackName: type(ConformancePackNameSchema).and(
    type('unknown').describe('Name of the conformance pack.'),
  ),
  ConformancePackId: type(ConformancePackIdSchema).and(
    type('unknown').describe('ID of the conformance pack.'),
  ),
  ConformancePackArn: type(ConformancePackArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of comformance pack.'),
  ),
  ConformancePackState: type(ConformancePackStateSchema).and(
    type('unknown').describe(
      '<p>Indicates deployment status of conformance pack.</p> <p>Config sets the state of the conformance pack to:</p> <ul> <li> <p>CREATE_IN_PROGRESS when a conformance pack creation is in progress for an account.</p> </li> <li> <p>CREATE_COMPLETE when a conformance pack has been successfully created in your account.</p> </li> <li> <p>CREATE_FAILED when a conformance pack creation failed in your account.</p> </li> <li> <p>DELETE_IN_PROGRESS when a conformance pack deletion is in progress. </p> </li> <li> <p>DELETE_FAILED when a conformance pack deletion failed in your account.</p> </li> </ul>',
    ),
  ),
  StackArn: type(StackArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of CloudFormation stack. '),
  ),
  'ConformancePackStatusReason?': type(ConformancePackStatusReasonSchema).and(
    type('unknown').describe('The reason of conformance pack creation failure.'),
  ),
  LastUpdateRequestedTime: type(DateSchema).and(
    type('unknown').describe('Last time when conformation pack creation and update was requested.'),
  ),
  'LastUpdateCompletedTime?': type(DateSchema).and(
    type('unknown').describe(
      'Last time when conformation pack creation and update was successful.',
    ),
  ),
}).describe('Status details of a conformance pack.')

export type ConformancePackStatusDetail = typeof ConformancePackStatusDetailSchema.infer

export const ConformancePackStatusDetailsListSchema = type(
  type(ConformancePackStatusDetailSchema).array(),
).and(type('0 <= unknown[] <= 25'))

export type ConformancePackStatusDetailsList = typeof ConformancePackStatusDetailsListSchema.infer

export const DescribeConformancePackStatusResponseSchema = type({
  'ConformancePackStatusDetails?': type(ConformancePackStatusDetailsListSchema).and(
    type('unknown').describe('A list of <code>ConformancePackStatusDetail</code> objects.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeConformancePackStatusResponse =
  typeof DescribeConformancePackStatusResponseSchema.infer

export const ConformancePackNamesListSchema = type(type(ConformancePackNameSchema).array()).and(
  type('0 <= unknown[] <= 25'),
)

export type ConformancePackNamesList = typeof ConformancePackNamesListSchema.infer

export const PageSizeLimitSchema = type('number.integer >= 0 & number.integer <= 20')

export type PageSizeLimit = typeof PageSizeLimitSchema.infer

export const DescribeConformancePackStatusRequestSchema = type({
  'ConformancePackNames?': type(ConformancePackNamesListSchema).and(
    type('unknown').describe('Comma-separated list of conformance pack names.'),
  ),
  'Limit?': type(PageSizeLimitSchema).and(
    type('unknown').describe(
      'The maximum number of conformance packs status returned on each page.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeConformancePackStatusRequest =
  typeof DescribeConformancePackStatusRequestSchema.infer

export const DeliveryS3BucketSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type DeliveryS3Bucket = typeof DeliveryS3BucketSchema.infer

export const DeliveryS3KeyPrefixSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type DeliveryS3KeyPrefix = typeof DeliveryS3KeyPrefixSchema.infer

export const ParameterNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ParameterName = typeof ParameterNameSchema.infer

export const ParameterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type ParameterValue = typeof ParameterValueSchema.infer

export const ConformancePackInputParameterSchema = type({
  ParameterName: type(ParameterNameSchema).and(
    type('unknown').describe('One part of a key-value pair.'),
  ),
  ParameterValue: type(ParameterValueSchema).and(
    type('unknown').describe('Another part of the key-value pair. '),
  ),
}).describe(
  'Input parameters in the form of key-value pairs for the conformance pack, both of which you define. Keys can have a maximum character length of 255 characters, and values can have a maximum length of 4096 characters.',
)

export type ConformancePackInputParameter = typeof ConformancePackInputParameterSchema.infer

export const ConformancePackInputParametersSchema = type(
  type(ConformancePackInputParameterSchema).array(),
).and(type('0 <= unknown[] <= 60'))

export type ConformancePackInputParameters = typeof ConformancePackInputParametersSchema.infer

export const SSMDocumentNameSchema = type('string').and(/^[a-zA-Z0-9_\-.:\/]{3,200}$/)

export type SSMDocumentName = typeof SSMDocumentNameSchema.infer

export const SSMDocumentVersionSchema = type('string').and(/([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)/)

export type SSMDocumentVersion = typeof SSMDocumentVersionSchema.infer

export const TemplateSSMDocumentDetailsSchema = type({
  DocumentName: type(SSMDocumentNameSchema).and(
    type('unknown').describe(
      'The name or Amazon Resource Name (ARN) of the SSM document to use to create a conformance pack. If you use the document name, Config checks only your account and Amazon Web Services Region for the SSM document. If you want to use an SSM document from another Region or account, you must provide the ARN.',
    ),
  ),
  'DocumentVersion?': type(SSMDocumentVersionSchema).and(
    type('unknown').describe(
      '<p>The version of the SSM document to use to create a conformance pack. By default, Config uses the latest version.</p> <note> <p>This field is optional.</p> </note>',
    ),
  ),
}).describe(
  '<p>This API allows you to create a conformance pack template with an Amazon Web Services Systems Manager document (SSM document). To deploy a conformance pack using an SSM document, first create an SSM document with conformance pack content, and then provide the <code>DocumentName</code> in the <a href="https://docs.aws.amazon.com/config/latest/APIReference/API_PutConformancePack.html">PutConformancePack API</a>. You can also provide the <code>DocumentVersion</code>.</p> <p>The <code>TemplateSSMDocumentDetails</code> object contains the name of the SSM document and the version of the SSM document.</p>',
)

export type TemplateSSMDocumentDetails = typeof TemplateSSMDocumentDetailsSchema.infer

export const ConformancePackDetailSchema = type({
  ConformancePackName: type(ConformancePackNameSchema).and(
    type('unknown').describe('Name of the conformance pack.'),
  ),
  ConformancePackArn: type(ConformancePackArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the conformance pack.'),
  ),
  ConformancePackId: type(ConformancePackIdSchema).and(
    type('unknown').describe('ID of the conformance pack.'),
  ),
  'DeliveryS3Bucket?': type(DeliveryS3BucketSchema).and(
    type('unknown').describe(
      '<p>The name of the Amazon S3 bucket where Config stores conformance pack templates. </p> <note> <p>This field is optional.</p> </note>',
    ),
  ),
  'DeliveryS3KeyPrefix?': type(DeliveryS3KeyPrefixSchema).and(
    type('unknown').describe(
      '<p>The prefix for the Amazon S3 bucket.</p> <note> <p>This field is optional.</p> </note>',
    ),
  ),
  'ConformancePackInputParameters?': type(ConformancePackInputParametersSchema).and(
    type('unknown').describe('A list of <code>ConformancePackInputParameter</code> objects.'),
  ),
  'LastUpdateRequestedTime?': type(DateSchema).and(
    type('unknown').describe('The last time a conformation pack update was requested. '),
  ),
  'CreatedBy?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe('The Amazon Web Services service that created the conformance pack.'),
  ),
  'TemplateSSMDocumentDetails?': type(TemplateSSMDocumentDetailsSchema).and(
    type('unknown').describe(
      'An object that contains the name or Amazon Resource Name (ARN) of the Amazon Web Services Systems Manager document (SSM document) and the version of the SSM document that is used to create a conformance pack.',
    ),
  ),
}).describe(
  'Returns details of a conformance pack. A conformance pack is a collection of Config rules and remediation actions that can be easily deployed in an account and a region.',
)

export type ConformancePackDetail = typeof ConformancePackDetailSchema.infer

export const ConformancePackDetailListSchema = type(type(ConformancePackDetailSchema).array()).and(
  type('0 <= unknown[] <= 25'),
)

export type ConformancePackDetailList = typeof ConformancePackDetailListSchema.infer

export const DescribeConformancePacksResponseSchema = type({
  'ConformancePackDetails?': type(ConformancePackDetailListSchema).and(
    type('unknown').describe('Returns a list of <code>ConformancePackDetail</code> objects.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeConformancePacksResponse = typeof DescribeConformancePacksResponseSchema.infer

export const DescribeConformancePacksRequestSchema = type({
  'ConformancePackNames?': type(ConformancePackNamesListSchema).and(
    type('unknown').describe(
      'Comma-separated list of conformance pack names for which you want details. If you do not specify any names, Config returns details for all your conformance packs. ',
    ),
  ),
  'Limit?': type(PageSizeLimitSchema).and(
    type('unknown').describe('The maximum number of conformance packs returned on each page.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeConformancePacksRequest = typeof DescribeConformancePacksRequestSchema.infer

export const DeliveryStatusSchema = type("'Success' | 'Failure' | 'Not_Applicable'")

export type DeliveryStatus = typeof DeliveryStatusSchema.infer

export const ConfigExportDeliveryInfoSchema = type({
  'lastStatus?': type(DeliveryStatusSchema).and(
    type('unknown').describe('Status of the last attempted delivery.'),
  ),
  'lastErrorCode?': type(StringSchema).and(
    type('unknown').describe('The error code from the last attempted delivery.'),
  ),
  'lastErrorMessage?': type(StringSchema).and(
    type('unknown').describe('The error message from the last attempted delivery.'),
  ),
  'lastAttemptTime?': type(DateSchema).and(
    type('unknown').describe('The time of the last attempted delivery.'),
  ),
  'lastSuccessfulTime?': type(DateSchema).and(
    type('unknown').describe('The time of the last successful delivery.'),
  ),
  'nextDeliveryTime?': type(DateSchema).and(
    type('unknown').describe('The time that the next delivery occurs.'),
  ),
}).describe(
  'Provides status of the delivery of the snapshot or the configuration history to the specified Amazon S3 bucket. Also provides the status of notifications about the Amazon S3 delivery to the specified Amazon SNS topic.',
)

export type ConfigExportDeliveryInfo = typeof ConfigExportDeliveryInfoSchema.infer

export const ConfigStreamDeliveryInfoSchema = type({
  'lastStatus?': type(DeliveryStatusSchema).and(
    type('unknown').describe(
      '<p>Status of the last attempted delivery.</p> <p> <b>Note</b> Providing an SNS topic on a <a href="https://docs.aws.amazon.com/config/latest/APIReference/API_DeliveryChannel.html">DeliveryChannel</a> for Config is optional. If the SNS delivery is turned off, the last status will be <b>Not_Applicable</b>.</p>',
    ),
  ),
  'lastErrorCode?': type(StringSchema).and(
    type('unknown').describe('The error code from the last attempted delivery.'),
  ),
  'lastErrorMessage?': type(StringSchema).and(
    type('unknown').describe('The error message from the last attempted delivery.'),
  ),
  'lastStatusChangeTime?': type(DateSchema).and(
    type('unknown').describe('The time from the last status change.'),
  ),
}).describe(
  'A list that contains the status of the delivery of the configuration stream notification to the Amazon SNS topic.',
)

export type ConfigStreamDeliveryInfo = typeof ConfigStreamDeliveryInfoSchema.infer

export const DeliveryChannelStatusSchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The name of the delivery channel.')),
  'configSnapshotDeliveryInfo?': type(ConfigExportDeliveryInfoSchema).and(
    type('unknown').describe(
      'A list containing the status of the delivery of the snapshot to the specified Amazon S3 bucket.',
    ),
  ),
  'configHistoryDeliveryInfo?': type(ConfigExportDeliveryInfoSchema).and(
    type('unknown').describe(
      'A list that contains the status of the delivery of the configuration history to the specified Amazon S3 bucket.',
    ),
  ),
  'configStreamDeliveryInfo?': type(ConfigStreamDeliveryInfoSchema).and(
    type('unknown').describe(
      'A list containing the status of the delivery of the configuration stream notification to the specified Amazon SNS topic.',
    ),
  ),
}).describe(
  '<p>The status of a specified delivery channel.</p> <p>Valid values: <code>Success</code> | <code>Failure</code> </p>',
)

export type DeliveryChannelStatus = typeof DeliveryChannelStatusSchema.infer

export const DeliveryChannelStatusListSchema = type(DeliveryChannelStatusSchema).array()

export type DeliveryChannelStatusList = typeof DeliveryChannelStatusListSchema.infer

export const DescribeDeliveryChannelStatusResponseSchema = type({
  'DeliveryChannelsStatus?': type(DeliveryChannelStatusListSchema).and(
    type('unknown').describe('A list that contains the status of a specified delivery channel.'),
  ),
}).describe('The output for the <a>DescribeDeliveryChannelStatus</a> action.')

export type DescribeDeliveryChannelStatusResponse =
  typeof DescribeDeliveryChannelStatusResponseSchema.infer

export const DeliveryChannelNameListSchema = type(ChannelNameSchema).array()

export type DeliveryChannelNameList = typeof DeliveryChannelNameListSchema.infer

export const DescribeDeliveryChannelStatusRequestSchema = type({
  'DeliveryChannelNames?': type(DeliveryChannelNameListSchema).and(
    type('unknown').describe('A list of delivery channel names.'),
  ),
}).describe('The input for the <a>DeliveryChannelStatus</a> action.')

export type DescribeDeliveryChannelStatusRequest =
  typeof DescribeDeliveryChannelStatusRequestSchema.infer

export const ConfigSnapshotDeliveryPropertiesSchema = type({
  'deliveryFrequency?': type(MaximumExecutionFrequencySchema).and(
    type('unknown').describe('The frequency with which Config delivers configuration snapshots.'),
  ),
}).describe(
  '<p>Provides options for how often Config delivers configuration snapshots to the Amazon S3 bucket in your delivery channel.</p> <p>The frequency for a rule that triggers evaluations for your resources when Config delivers the configuration snapshot is set by one of two values, depending on which is less frequent:</p> <ul> <li> <p>The value for the <code>deliveryFrequency</code> parameter within the delivery channel configuration, which sets how often Config delivers configuration snapshots. This value also sets how often Config invokes evaluations for Config rules.</p> </li> <li> <p>The value for the <code>MaximumExecutionFrequency</code> parameter, which sets the maximum frequency with which Config invokes evaluations for the rule. For more information, see <a>ConfigRule</a>.</p> </li> </ul> <p>If the <code>deliveryFrequency</code> value is less frequent than the <code>MaximumExecutionFrequency</code> value for a rule, Config invokes the rule only as often as the <code>deliveryFrequency</code> value.</p> <ol> <li> <p>For example, you want your rule to run evaluations when Config delivers the configuration snapshot.</p> </li> <li> <p>You specify the <code>MaximumExecutionFrequency</code> value for <code>Six_Hours</code>. </p> </li> <li> <p>You then specify the delivery channel <code>deliveryFrequency</code> value for <code>TwentyFour_Hours</code>.</p> </li> <li> <p>Because the value for <code>deliveryFrequency</code> is less frequent than <code>MaximumExecutionFrequency</code>, Config invokes evaluations for the rule every 24 hours. </p> </li> </ol> <p>You should set the <code>MaximumExecutionFrequency</code> value to be at least as frequent as the <code>deliveryFrequency</code> value. You can view the <code>deliveryFrequency</code> value by using the <code>DescribeDeliveryChannnels</code> action.</p> <p>To update the <code>deliveryFrequency</code> with which Config delivers your configuration snapshots, use the <code>PutDeliveryChannel</code> action.</p>',
)

export type ConfigSnapshotDeliveryProperties = typeof ConfigSnapshotDeliveryPropertiesSchema.infer

export const DeliveryChannelSchema = type({
  'name?': type(ChannelNameSchema).and(
    type('unknown').describe(
      'The name of the delivery channel. By default, Config assigns the name "default" when creating the delivery channel. To change the delivery channel name, you must use the DeleteDeliveryChannel action to delete your current delivery channel, and then you must use the PutDeliveryChannel command to create a delivery channel that has the desired name.',
    ),
  ),
  's3BucketName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the Amazon S3 bucket to which Config delivers configuration snapshots and configuration history files.</p> <p>If you specify a bucket that belongs to another Amazon Web Services account, that bucket must have policies that grant access permissions to Config. For more information, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/s3-bucket-policy.html">Permissions for the Amazon S3 Bucket</a> in the <i>Config Developer Guide</i>.</p>',
    ),
  ),
  's3KeyPrefix?': type(StringSchema).and(
    type('unknown').describe('The prefix for the specified Amazon S3 bucket.'),
  ),
  's3KmsKeyArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Key Management Service (KMS ) KMS key (KMS key) used to encrypt objects delivered by Config. Must belong to the same Region as the destination S3 bucket.',
    ),
  ),
  'snsTopicARN?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the Amazon SNS topic to which Config sends notifications about configuration changes.</p> <p>If you choose a topic from another account, the topic must have policies that grant access permissions to Config. For more information, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/sns-topic-policy.html">Permissions for the Amazon SNS Topic</a> in the <i>Config Developer Guide</i>.</p>',
    ),
  ),
  'configSnapshotDeliveryProperties?': type(ConfigSnapshotDeliveryPropertiesSchema).and(
    type('unknown').describe(
      'The options for how often Config delivers configuration snapshots to the Amazon S3 bucket.',
    ),
  ),
}).describe(
  'The channel through which Config delivers notifications and updated configuration states.',
)

export type DeliveryChannel = typeof DeliveryChannelSchema.infer

export const DeliveryChannelListSchema = type(DeliveryChannelSchema).array()

export type DeliveryChannelList = typeof DeliveryChannelListSchema.infer

export const DescribeDeliveryChannelsResponseSchema = type({
  'DeliveryChannels?': type(DeliveryChannelListSchema).and(
    type('unknown').describe(
      'A list that contains the descriptions of the specified delivery channel.',
    ),
  ),
}).describe('The output for the <a>DescribeDeliveryChannels</a> action.')

export type DescribeDeliveryChannelsResponse = typeof DescribeDeliveryChannelsResponseSchema.infer

export const DescribeDeliveryChannelsRequestSchema = type({
  'DeliveryChannelNames?': type(DeliveryChannelNameListSchema).and(
    type('unknown').describe('A list of delivery channel names.'),
  ),
}).describe('The input for the <a>DescribeDeliveryChannels</a> action.')

export type DescribeDeliveryChannelsRequest = typeof DescribeDeliveryChannelsRequestSchema.infer

export const OrganizationRuleStatusSchema = type(
  "'CREATE_SUCCESSFUL' | 'CREATE_IN_PROGRESS' | 'CREATE_FAILED' | 'DELETE_SUCCESSFUL' | 'DELETE_FAILED' | 'DELETE_IN_PROGRESS' | 'UPDATE_SUCCESSFUL' | 'UPDATE_IN_PROGRESS' | 'UPDATE_FAILED'",
)

export type OrganizationRuleStatus = typeof OrganizationRuleStatusSchema.infer

export const OrganizationConfigRuleStatusSchema = type({
  OrganizationConfigRuleName: type(OrganizationConfigRuleNameSchema).and(
    type('unknown').describe('The name that you assign to organization Config rule.'),
  ),
  OrganizationRuleStatus: type(OrganizationRuleStatusSchema).and(
    type('unknown').describe(
      '<p>Indicates deployment status of an organization Config rule. When management account calls PutOrganizationConfigRule action for the first time, Config rule status is created in all the member accounts. When management account calls PutOrganizationConfigRule action for the second time, Config rule status is updated in all the member accounts. Additionally, Config rule status is updated when one or more member accounts join or leave an organization. Config rule status is deleted when the management account deletes OrganizationConfigRule in all the member accounts and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>.</p> <p>Config sets the state of the rule to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when an organization Config rule has been successfully created in all the member accounts. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when an organization Config rule creation is in progress.</p> </li> <li> <p> <code>CREATE_FAILED</code> when an organization Config rule creation failed in one or more member accounts within that organization.</p> </li> <li> <p> <code>DELETE_FAILED</code> when an organization Config rule deletion failed in one or more member accounts within that organization.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when an organization Config rule deletion is in progress.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when an organization Config rule has been successfully deleted from all the member accounts.</p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when an organization Config rule has been successfully updated in all the member accounts.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when an organization Config rule update is in progress.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when an organization Config rule update failed in one or more member accounts within that organization.</p> </li> </ul>',
    ),
  ),
  'ErrorCode?': type(StringSchema).and(
    type('unknown').describe(
      'An error code that is returned when organization Config rule creation or deletion has failed.',
    ),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe(
      'An error message indicating that organization Config rule creation or deletion failed due to an error.',
    ),
  ),
  'LastUpdateTime?': type(DateSchema).and(
    type('unknown').describe('The timestamp of the last update.'),
  ),
}).describe('Returns the status for an organization Config rule in an organization.')

export type OrganizationConfigRuleStatus = typeof OrganizationConfigRuleStatusSchema.infer

export const OrganizationConfigRuleStatusesSchema = type(OrganizationConfigRuleStatusSchema).array()

export type OrganizationConfigRuleStatuses = typeof OrganizationConfigRuleStatusesSchema.infer

export const DescribeOrganizationConfigRuleStatusesResponseSchema = type({
  'OrganizationConfigRuleStatuses?': type(OrganizationConfigRuleStatusesSchema).and(
    type('unknown').describe('A list of <code>OrganizationConfigRuleStatus</code> objects.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
    ),
  ),
})

export type DescribeOrganizationConfigRuleStatusesResponse =
  typeof DescribeOrganizationConfigRuleStatusesResponseSchema.infer

export const OrganizationConfigRuleNamesSchema = type(
  type(StringWithCharLimit64Schema).array(),
).and(type('0 <= unknown[] <= 25'))

export type OrganizationConfigRuleNames = typeof OrganizationConfigRuleNamesSchema.infer

export const CosmosPageLimitSchema = type('number.integer >= 0 & number.integer <= 100')

export type CosmosPageLimit = typeof CosmosPageLimitSchema.infer

export const DescribeOrganizationConfigRuleStatusesRequestSchema = type({
  'OrganizationConfigRuleNames?': type(OrganizationConfigRuleNamesSchema).and(
    type('unknown').describe(
      'The names of organization Config rules for which you want status details. If you do not specify any names, Config returns details for all your organization Config rules.',
    ),
  ),
  'Limit?': type(CosmosPageLimitSchema).and(
    type('unknown').describe(
      'The maximum number of <code>OrganizationConfigRuleStatuses</code> returned on each page. If you do no specify a number, Config uses the default. The default is 100.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
    ),
  ),
})

export type DescribeOrganizationConfigRuleStatusesRequest =
  typeof DescribeOrganizationConfigRuleStatusesRequestSchema.infer

export const StringWithCharLimit256Min0Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type StringWithCharLimit256Min0 = typeof StringWithCharLimit256Min0Schema.infer

export const StringWithCharLimit2048Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type StringWithCharLimit2048 = typeof StringWithCharLimit2048Schema.infer

export const ResourceTypesScopeSchema = type(type(StringWithCharLimit256Schema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type ResourceTypesScope = typeof ResourceTypesScopeSchema.infer

export const StringWithCharLimit768Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 768 || ctx.mustBe('at most 768 characters'))

export type StringWithCharLimit768 = typeof StringWithCharLimit768Schema.infer

export const OrganizationManagedRuleMetadataSchema = type({
  'Description?': type(StringWithCharLimit256Min0Schema).and(
    type('unknown').describe('The description that you provide for your organization Config rule.'),
  ),
  RuleIdentifier: type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'For organization config managed rules, a predefined identifier from a list. For example, <code>IAM_PASSWORD_POLICY</code> is a managed rule. To reference a managed rule, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_use-managed-rules.html">Using Config managed rules</a>.',
    ),
  ),
  'InputParameters?': type(StringWithCharLimit2048Schema).and(
    type('unknown').describe(
      'A string, in JSON format, that is passed to your organization Config rule Lambda function.',
    ),
  ),
  'MaximumExecutionFrequency?': type(MaximumExecutionFrequencySchema).and(
    type('unknown').describe(
      '<p>The maximum frequency with which Config runs evaluations for a rule. This is for an Config managed rule that is triggered at a periodic frequency.</p> <note> <p>By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the <code>MaximumExecutionFrequency</code> parameter.</p> </note>',
    ),
  ),
  'ResourceTypesScope?': type(ResourceTypesScopeSchema).and(
    type('unknown').describe('The type of the Amazon Web Services resource that was evaluated.'),
  ),
  'ResourceIdScope?': type(StringWithCharLimit768Schema).and(
    type('unknown').describe('The ID of the Amazon Web Services resource that was evaluated.'),
  ),
  'TagKeyScope?': type(StringWithCharLimit128Schema).and(
    type('unknown').describe(
      'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values. ',
    ),
  ),
  'TagValueScope?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key).',
    ),
  ),
}).describe(
  'An object that specifies organization managed rule metadata such as resource type and ID of Amazon Web Services resource along with the rule identifier. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
)

export type OrganizationManagedRuleMetadata = typeof OrganizationManagedRuleMetadataSchema.infer

export const OrganizationConfigRuleTriggerTypeSchema = type(
  "'ConfigurationItemChangeNotification' | 'OversizedConfigurationItemChangeNotification' | 'ScheduledNotification'",
)

export type OrganizationConfigRuleTriggerType = typeof OrganizationConfigRuleTriggerTypeSchema.infer

export const OrganizationConfigRuleTriggerTypesSchema = type(
  OrganizationConfigRuleTriggerTypeSchema,
).array()

export type OrganizationConfigRuleTriggerTypes =
  typeof OrganizationConfigRuleTriggerTypesSchema.infer

export const OrganizationCustomRuleMetadataSchema = type({
  'Description?': type(StringWithCharLimit256Min0Schema).and(
    type('unknown').describe('The description that you provide for your organization Config rule.'),
  ),
  LambdaFunctionArn: type(StringWithCharLimit256Schema).and(
    type('unknown').describe('The lambda function ARN.'),
  ),
  OrganizationConfigRuleTriggerTypes: type(OrganizationConfigRuleTriggerTypesSchema).and(
    type('unknown').describe(
      '<p>The type of notification that triggers Config to run an evaluation for a rule. You can specify the following notification types:</p> <ul> <li> <p> <code>ConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers a configuration item as a result of a resource change.</p> </li> <li> <p> <code>OversizedConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers an oversized configuration item. Config may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.</p> </li> <li> <p> <code>ScheduledNotification</code> - Triggers a periodic evaluation at the frequency specified for <code>MaximumExecutionFrequency</code>.</p> </li> </ul>',
    ),
  ),
  'InputParameters?': type(StringWithCharLimit2048Schema).and(
    type('unknown').describe(
      'A string, in JSON format, that is passed to your organization Config rule Lambda function.',
    ),
  ),
  'MaximumExecutionFrequency?': type(MaximumExecutionFrequencySchema).and(
    type('unknown').describe(
      '<p>The maximum frequency with which Config runs evaluations for a rule. Your custom rule is triggered when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.</p> <note> <p>By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the <code>MaximumExecutionFrequency</code> parameter.</p> </note>',
    ),
  ),
  'ResourceTypesScope?': type(ResourceTypesScopeSchema).and(
    type('unknown').describe('The type of the Amazon Web Services resource that was evaluated.'),
  ),
  'ResourceIdScope?': type(StringWithCharLimit768Schema).and(
    type('unknown').describe('The ID of the Amazon Web Services resource that was evaluated.'),
  ),
  'TagKeyScope?': type(StringWithCharLimit128Schema).and(
    type('unknown').describe(
      'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values. ',
    ),
  ),
  'TagValueScope?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key). ',
    ),
  ),
}).describe(
  'An object that specifies organization custom rule metadata such as resource type, resource ID of Amazon Web Services resource, Lambda function ARN, and organization trigger types that trigger Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
)

export type OrganizationCustomRuleMetadata = typeof OrganizationCustomRuleMetadataSchema.infer

export const ExcludedAccountsSchema = type(type(AccountIdSchema).array()).and(
  type('0 <= unknown[] <= 1000'),
)

export type ExcludedAccounts = typeof ExcludedAccountsSchema.infer

export const OrganizationConfigRuleTriggerTypeNoSNSchema = type(
  "'ConfigurationItemChangeNotification' | 'OversizedConfigurationItemChangeNotification'",
)

export type OrganizationConfigRuleTriggerTypeNoSN =
  typeof OrganizationConfigRuleTriggerTypeNoSNSchema.infer

export const OrganizationConfigRuleTriggerTypeNoSNsSchema = type(
  OrganizationConfigRuleTriggerTypeNoSNSchema,
).array()

export type OrganizationConfigRuleTriggerTypeNoSNs =
  typeof OrganizationConfigRuleTriggerTypeNoSNsSchema.infer

export const DebugLogDeliveryAccountsSchema = type(type(AccountIdSchema).array()).and(
  type('0 <= unknown[] <= 1000'),
)

export type DebugLogDeliveryAccounts = typeof DebugLogDeliveryAccountsSchema.infer

export const OrganizationCustomPolicyRuleMetadataNoPolicySchema = type({
  'Description?': type(StringWithCharLimit256Min0Schema).and(
    type('unknown').describe(
      'The description that you provide for your organization Config Custom Policy rule.',
    ),
  ),
  'OrganizationConfigRuleTriggerTypes?': type(OrganizationConfigRuleTriggerTypeNoSNsSchema).and(
    type('unknown').describe(
      '<p>The type of notification that triggers Config to run an evaluation for a rule. For Config Custom Policy rules, Config supports change triggered notification types:</p> <ul> <li> <p> <code>ConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers a configuration item as a result of a resource change.</p> </li> <li> <p> <code>OversizedConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers an oversized configuration item. Config may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.</p> </li> </ul>',
    ),
  ),
  'InputParameters?': type(StringWithCharLimit2048Schema).and(
    type('unknown').describe(
      'A string, in JSON format, that is passed to your organization Config Custom Policy rule.',
    ),
  ),
  'MaximumExecutionFrequency?': type(MaximumExecutionFrequencySchema).and(
    type('unknown').describe(
      'The maximum frequency with which Config runs evaluations for a rule. Your Config Custom Policy rule is triggered when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.',
    ),
  ),
  'ResourceTypesScope?': type(ResourceTypesScopeSchema).and(
    type('unknown').describe('The type of the Amazon Web Services resource that was evaluated.'),
  ),
  'ResourceIdScope?': type(StringWithCharLimit768Schema).and(
    type('unknown').describe('The ID of the Amazon Web Services resource that was evaluated.'),
  ),
  'TagKeyScope?': type(StringWithCharLimit128Schema).and(
    type('unknown').describe(
      'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values.',
    ),
  ),
  'TagValueScope?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key).',
    ),
  ),
  'PolicyRuntime?': type(PolicyRuntimeSchema).and(
    type('unknown').describe(
      'The runtime system for your organization Config Custom Policy rules. Guard is a policy-as-code language that allows you to write policies that are enforced by Config Custom Policy rules. For more information about Guard, see the <a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>.',
    ),
  ),
  'DebugLogDeliveryAccounts?': type(DebugLogDeliveryAccountsSchema).and(
    type('unknown').describe(
      'A list of accounts that you can enable debug logging for your organization Config Custom Policy rule. List is null when debug logging is enabled for all accounts.',
    ),
  ),
}).describe(
  'An object that specifies metadata for your organization Config Custom Policy rule including the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that trigger Config to evaluate Amazon Web Services resources against a rule.',
)

export type OrganizationCustomPolicyRuleMetadataNoPolicy =
  typeof OrganizationCustomPolicyRuleMetadataNoPolicySchema.infer

export const OrganizationConfigRuleSchema = type({
  OrganizationConfigRuleName: type(OrganizationConfigRuleNameSchema).and(
    type('unknown').describe('The name that you assign to organization Config rule.'),
  ),
  OrganizationConfigRuleArn: type(StringWithCharLimit256Schema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of organization Config rule.'),
  ),
  'OrganizationManagedRuleMetadata?': type(OrganizationManagedRuleMetadataSchema).and(
    type('unknown').describe('An <code>OrganizationManagedRuleMetadata</code> object.'),
  ),
  'OrganizationCustomRuleMetadata?': type(OrganizationCustomRuleMetadataSchema).and(
    type('unknown').describe('An <code>OrganizationCustomRuleMetadata</code> object.'),
  ),
  'ExcludedAccounts?': type(ExcludedAccountsSchema).and(
    type('unknown').describe(
      'A comma-separated list of accounts excluded from organization Config rule.',
    ),
  ),
  'LastUpdateTime?': type(DateSchema).and(
    type('unknown').describe('The timestamp of the last update.'),
  ),
  'OrganizationCustomPolicyRuleMetadata?': type(
    OrganizationCustomPolicyRuleMetadataNoPolicySchema,
  ).and(
    type('unknown').describe(
      "An object that specifies metadata for your organization's Config Custom Policy rule. The metadata includes the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata, such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that initiate Config to evaluate Amazon Web Services resources against a rule.",
    ),
  ),
}).describe(
  'An organization Config rule that has information about Config rules that Config creates in member accounts.',
)

export type OrganizationConfigRule = typeof OrganizationConfigRuleSchema.infer

export const OrganizationConfigRulesSchema = type(OrganizationConfigRuleSchema).array()

export type OrganizationConfigRules = typeof OrganizationConfigRulesSchema.infer

export const DescribeOrganizationConfigRulesResponseSchema = type({
  'OrganizationConfigRules?': type(OrganizationConfigRulesSchema).and(
    type('unknown').describe('Returns a list of <code>OrganizationConfigRule</code> objects.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
    ),
  ),
})

export type DescribeOrganizationConfigRulesResponse =
  typeof DescribeOrganizationConfigRulesResponseSchema.infer

export const DescribeOrganizationConfigRulesRequestSchema = type({
  'OrganizationConfigRuleNames?': type(OrganizationConfigRuleNamesSchema).and(
    type('unknown').describe(
      'The names of organization Config rules for which you want details. If you do not specify any names, Config returns details for all your organization Config rules.',
    ),
  ),
  'Limit?': type(CosmosPageLimitSchema).and(
    type('unknown').describe(
      'The maximum number of organization Config rules returned on each page. If you do no specify a number, Config uses the default. The default is 100.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
    ),
  ),
})

export type DescribeOrganizationConfigRulesRequest =
  typeof DescribeOrganizationConfigRulesRequestSchema.infer

export const OrganizationResourceStatusSchema = type(
  "'CREATE_SUCCESSFUL' | 'CREATE_IN_PROGRESS' | 'CREATE_FAILED' | 'DELETE_SUCCESSFUL' | 'DELETE_FAILED' | 'DELETE_IN_PROGRESS' | 'UPDATE_SUCCESSFUL' | 'UPDATE_IN_PROGRESS' | 'UPDATE_FAILED'",
)

export type OrganizationResourceStatus = typeof OrganizationResourceStatusSchema.infer

export const OrganizationConformancePackStatusSchema = type({
  OrganizationConformancePackName: type(OrganizationConformancePackNameSchema).and(
    type('unknown').describe('The name that you assign to organization conformance pack.'),
  ),
  Status: type(OrganizationResourceStatusSchema).and(
    type('unknown').describe(
      '<p>Indicates deployment status of an organization conformance pack. When management account calls PutOrganizationConformancePack for the first time, conformance pack status is created in all the member accounts. When management account calls PutOrganizationConformancePack for the second time, conformance pack status is updated in all the member accounts. Additionally, conformance pack status is updated when one or more member accounts join or leave an organization. Conformance pack status is deleted when the management account deletes OrganizationConformancePack in all the member accounts and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>.</p> <p>Config sets the state of the conformance pack to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when an organization conformance pack has been successfully created in all the member accounts. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when an organization conformance pack creation is in progress.</p> </li> <li> <p> <code>CREATE_FAILED</code> when an organization conformance pack creation failed in one or more member accounts within that organization.</p> </li> <li> <p> <code>DELETE_FAILED</code> when an organization conformance pack deletion failed in one or more member accounts within that organization.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when an organization conformance pack deletion is in progress.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when an organization conformance pack has been successfully deleted from all the member accounts.</p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when an organization conformance pack has been successfully updated in all the member accounts.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when an organization conformance pack update is in progress.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when an organization conformance pack update failed in one or more member accounts within that organization.</p> </li> </ul>',
    ),
  ),
  'ErrorCode?': type(StringSchema).and(
    type('unknown').describe(
      'An error code that is returned when organization conformance pack creation or deletion has failed in a member account. ',
    ),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe(
      'An error message indicating that organization conformance pack creation or deletion failed due to an error. ',
    ),
  ),
  'LastUpdateTime?': type(DateSchema).and(
    type('unknown').describe('The timestamp of the last update.'),
  ),
}).describe('Returns the status for an organization conformance pack in an organization.')

export type OrganizationConformancePackStatus = typeof OrganizationConformancePackStatusSchema.infer

export const OrganizationConformancePackStatusesSchema = type(
  OrganizationConformancePackStatusSchema,
).array()

export type OrganizationConformancePackStatuses =
  typeof OrganizationConformancePackStatusesSchema.infer

export const DescribeOrganizationConformancePackStatusesResponseSchema = type({
  'OrganizationConformancePackStatuses?': type(OrganizationConformancePackStatusesSchema).and(
    type('unknown').describe('A list of <code>OrganizationConformancePackStatus</code> objects. '),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response. ',
    ),
  ),
})

export type DescribeOrganizationConformancePackStatusesResponse =
  typeof DescribeOrganizationConformancePackStatusesResponseSchema.infer

export const OrganizationConformancePackNamesSchema = type(
  type(OrganizationConformancePackNameSchema).array(),
).and(type('0 <= unknown[] <= 25'))

export type OrganizationConformancePackNames = typeof OrganizationConformancePackNamesSchema.infer

export const DescribeOrganizationConformancePackStatusesRequestSchema = type({
  'OrganizationConformancePackNames?': type(OrganizationConformancePackNamesSchema).and(
    type('unknown').describe(
      'The names of organization conformance packs for which you want status details. If you do not specify any names, Config returns details for all your organization conformance packs. ',
    ),
  ),
  'Limit?': type(CosmosPageLimitSchema).and(
    type('unknown').describe(
      'The maximum number of OrganizationConformancePackStatuses returned on each page. If you do no specify a number, Config uses the default. The default is 100. ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response. ',
    ),
  ),
})

export type DescribeOrganizationConformancePackStatusesRequest =
  typeof DescribeOrganizationConformancePackStatusesRequestSchema.infer

export const OrganizationConformancePackSchema = type({
  OrganizationConformancePackName: type(OrganizationConformancePackNameSchema).and(
    type('unknown').describe('The name you assign to an organization conformance pack.'),
  ),
  OrganizationConformancePackArn: type(StringWithCharLimit256Schema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of organization conformance pack.'),
  ),
  'DeliveryS3Bucket?': type(DeliveryS3BucketSchema).and(
    type('unknown').describe(
      '<p>The name of the Amazon S3 bucket where Config stores conformance pack templates. </p> <note> <p>This field is optional.</p> </note>',
    ),
  ),
  'DeliveryS3KeyPrefix?': type(DeliveryS3KeyPrefixSchema).and(
    type('unknown').describe(
      '<p>Any folder structure you want to add to an Amazon S3 bucket.</p> <note> <p>This field is optional.</p> </note>',
    ),
  ),
  'ConformancePackInputParameters?': type(ConformancePackInputParametersSchema).and(
    type('unknown').describe('A list of <code>ConformancePackInputParameter</code> objects.'),
  ),
  'ExcludedAccounts?': type(ExcludedAccountsSchema).and(
    type('unknown').describe(
      'A comma-separated list of accounts excluded from organization conformance pack.',
    ),
  ),
  LastUpdateTime: type(DateSchema).and(
    type('unknown').describe('Last time when organization conformation pack was updated.'),
  ),
}).describe(
  'An organization conformance pack that has information about conformance packs that Config creates in member accounts. ',
)

export type OrganizationConformancePack = typeof OrganizationConformancePackSchema.infer

export const OrganizationConformancePacksSchema = type(OrganizationConformancePackSchema).array()

export type OrganizationConformancePacks = typeof OrganizationConformancePacksSchema.infer

export const DescribeOrganizationConformancePacksResponseSchema = type({
  'OrganizationConformancePacks?': type(OrganizationConformancePacksSchema).and(
    type('unknown').describe('Returns a list of OrganizationConformancePacks objects.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeOrganizationConformancePacksResponse =
  typeof DescribeOrganizationConformancePacksResponseSchema.infer

export const DescribeOrganizationConformancePacksRequestSchema = type({
  'OrganizationConformancePackNames?': type(OrganizationConformancePackNamesSchema).and(
    type('unknown').describe('The name that you assign to an organization conformance pack.'),
  ),
  'Limit?': type(CosmosPageLimitSchema).and(
    type('unknown').describe(
      'The maximum number of organization config packs returned on each page. If you do no specify a number, Config uses the default. The default is 100.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeOrganizationConformancePacksRequest =
  typeof DescribeOrganizationConformancePacksRequestSchema.infer

export const PendingAggregationRequestSchema = type({
  'RequesterAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The 12-digit account ID of the account requesting to aggregate data.',
    ),
  ),
  'RequesterAwsRegion?': type(AwsRegionSchema).and(
    type('unknown').describe('The region requesting to aggregate data. '),
  ),
}).describe(
  'An object that represents the account ID and region of an aggregator account that is requesting authorization but is not yet authorized.',
)

export type PendingAggregationRequest = typeof PendingAggregationRequestSchema.infer

export const PendingAggregationRequestListSchema = type(PendingAggregationRequestSchema).array()

export type PendingAggregationRequestList = typeof PendingAggregationRequestListSchema.infer

export const DescribePendingAggregationRequestsResponseSchema = type({
  'PendingAggregationRequests?': type(PendingAggregationRequestListSchema).and(
    type('unknown').describe('Returns a PendingAggregationRequests object.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type DescribePendingAggregationRequestsResponse =
  typeof DescribePendingAggregationRequestsResponseSchema.infer

export const DescribePendingAggregationRequestsLimitSchema = type(
  'number.integer >= 0 & number.integer <= 20',
)

export type DescribePendingAggregationRequestsLimit =
  typeof DescribePendingAggregationRequestsLimitSchema.infer

export const DescribePendingAggregationRequestsRequestSchema = type({
  'Limit?': type(DescribePendingAggregationRequestsLimitSchema).and(
    type('unknown').describe(
      'The maximum number of evaluation results returned on each page. The default is maximum. If you specify 0, Config uses the default.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type DescribePendingAggregationRequestsRequest =
  typeof DescribePendingAggregationRequestsRequestSchema.infer

export const RemediationTargetTypeSchema = type("'SSM_DOCUMENT'")

export type RemediationTargetType = typeof RemediationTargetTypeSchema.infer

export const ResourceValueTypeSchema = type("'RESOURCE_ID'")

export type ResourceValueType = typeof ResourceValueTypeSchema.infer

export const ResourceValueSchema = type({
  Value: type(ResourceValueTypeSchema).and(type('unknown').describe('The value is a resource ID.')),
}).describe('The dynamic value of the resource.')

export type ResourceValue = typeof ResourceValueSchema.infer

export const StaticParameterValuesSchema = type(type(StringWithCharLimit256Schema).array()).and(
  type('0 <= unknown[] <= 25'),
)

export type StaticParameterValues = typeof StaticParameterValuesSchema.infer

export const StaticValueSchema = type({
  Values: type(StaticParameterValuesSchema).and(
    type('unknown').describe('A list of values. For example, the ARN of the assumed role. '),
  ),
}).describe('The static value of the resource.')

export type StaticValue = typeof StaticValueSchema.infer

export const RemediationParameterValueSchema = type({
  'ResourceValue?': type(ResourceValueSchema).and(
    type('unknown').describe('The value is dynamic and changes at run-time.'),
  ),
  'StaticValue?': type(StaticValueSchema).and(
    type('unknown').describe('The value is static and does not change at run-time.'),
  ),
}).describe(
  'The value is either a dynamic (resource) value or a static value. You must select either a dynamic value or a static value.',
)

export type RemediationParameterValue = typeof RemediationParameterValueSchema.infer

export const RemediationParametersSchema = type({ '[string]': RemediationParameterValueSchema })

export type RemediationParameters = typeof RemediationParametersSchema.infer

export const PercentageSchema = type('number.integer >= 1 & number.integer <= 100')

export type Percentage = typeof PercentageSchema.infer

export const SsmControlsSchema = type({
  'ConcurrentExecutionRatePercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      'The maximum percentage of remediation actions allowed to run in parallel on the non-compliant resources for that specific rule. You can specify a percentage, such as 10%. The default value is 10. ',
    ),
  ),
  'ErrorPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of errors that are allowed before SSM stops running automations on non-compliant resources for that specific rule. You can specify a percentage of errors, for example 10%. If you do not specifiy a percentage, the default is 50%. For example, if you set the ErrorPercentage to 40% for 10 non-compliant resources, then SSM stops running the automations when the fifth error is received. ',
    ),
  ),
}).describe('Amazon Web Services Systems Manager (SSM) specific remediation controls.')

export type SsmControls = typeof SsmControlsSchema.infer

export const ExecutionControlsSchema = type({
  'SsmControls?': type(SsmControlsSchema).and(type('unknown').describe('A SsmControls object.')),
}).describe('The controls that Config uses for executing remediations.')

export type ExecutionControls = typeof ExecutionControlsSchema.infer

export const AutoRemediationAttemptsSchema = type('number.integer >= 1 & number.integer <= 25')

export type AutoRemediationAttempts = typeof AutoRemediationAttemptsSchema.infer

export const AutoRemediationAttemptSecondsSchema = type(
  'number.integer >= 1 & number.integer <= 2678000',
)

export type AutoRemediationAttemptSeconds = typeof AutoRemediationAttemptSecondsSchema.infer

export const RemediationConfigurationSchema = type({
  ConfigRuleName: type(ConfigRuleNameSchema).and(
    type('unknown').describe('The name of the Config rule.'),
  ),
  TargetType: type(RemediationTargetTypeSchema).and(
    type('unknown').describe(
      'The type of the target. Target executes remediation. For example, SSM document.',
    ),
  ),
  TargetId: type(StringWithCharLimit256Schema).and(
    type('unknown').describe('Target ID is the name of the SSM document.'),
  ),
  'TargetVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Version of the target. For example, version of the SSM document.</p> <note> <p>If you make backward incompatible changes to the SSM document, you must call PutRemediationConfiguration API again to ensure the remediations can run.</p> </note>',
    ),
  ),
  'Parameters?': type(RemediationParametersSchema).and(
    type('unknown').describe('An object of the RemediationParameterValue.'),
  ),
  'ResourceType?': type(StringSchema).and(type('unknown').describe('The type of a resource. ')),
  'Automatic?': type(BooleanSchema).and(
    type('unknown').describe('The remediation is triggered automatically.'),
  ),
  'ExecutionControls?': type(ExecutionControlsSchema).and(
    type('unknown').describe('An ExecutionControls object.'),
  ),
  'MaximumAutomaticAttempts?': type(AutoRemediationAttemptsSchema).and(
    type('unknown').describe(
      '<p>The maximum number of failed attempts for auto-remediation. If you do not select a number, the default is 5.</p> <p>For example, if you specify MaximumAutomaticAttempts as 5 with RetryAttemptSeconds as 50 seconds, Config will put a RemediationException on your behalf for the failing resource after the 5th failed attempt within 50 seconds.</p>',
    ),
  ),
  'RetryAttemptSeconds?': type(AutoRemediationAttemptSecondsSchema).and(
    type('unknown').describe(
      '<p>Maximum time in seconds that Config runs auto-remediation. If you do not select a number, the default is 60 seconds. </p> <p>For example, if you specify RetryAttemptSeconds as 50 seconds and MaximumAutomaticAttempts as 5, Config will run auto-remediations 5 times within 50 seconds before throwing an exception.</p>',
    ),
  ),
  'Arn?': type(StringWithCharLimit1024Schema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of remediation configuration.'),
  ),
  'CreatedByService?': type(StringWithCharLimit1024Schema).and(
    type('unknown').describe(
      'Name of the service that owns the service-linked rule, if applicable.',
    ),
  ),
}).describe(
  'An object that represents the details about the remediation configuration that includes the remediation action, parameters, and data to execute the action.',
)

export type RemediationConfiguration = typeof RemediationConfigurationSchema.infer

export const RemediationConfigurationsSchema = type(
  type(RemediationConfigurationSchema).array(),
).and(type('0 <= unknown[] <= 25'))

export type RemediationConfigurations = typeof RemediationConfigurationsSchema.infer

export const DescribeRemediationConfigurationsResponseSchema = type({
  'RemediationConfigurations?': type(RemediationConfigurationsSchema).and(
    type('unknown').describe('Returns a remediation configuration object.'),
  ),
})

export type DescribeRemediationConfigurationsResponse =
  typeof DescribeRemediationConfigurationsResponseSchema.infer

export const DescribeRemediationConfigurationsRequestSchema = type({
  ConfigRuleNames: type(ConfigRuleNamesSchema).and(
    type('unknown').describe(
      'A list of Config rule names of remediation configurations for which you want details. ',
    ),
  ),
})

export type DescribeRemediationConfigurationsRequest =
  typeof DescribeRemediationConfigurationsRequestSchema.infer

export const RemediationExceptionSchema = type({
  ConfigRuleName: type(ConfigRuleNameSchema).and(
    type('unknown').describe('The name of the Config rule.'),
  ),
  ResourceType: type(StringWithCharLimit256Schema).and(
    type('unknown').describe('The type of a resource.'),
  ),
  ResourceId: type(StringWithCharLimit1024Schema).and(
    type('unknown').describe('The ID of the resource (for example., sg-xxxxxx).'),
  ),
  'Message?': type(StringWithCharLimit1024Schema).and(
    type('unknown').describe('An explanation of an remediation exception.'),
  ),
  'ExpirationTime?': type(DateSchema).and(
    type('unknown').describe('The time when the remediation exception will be deleted.'),
  ),
}).describe(
  'An object that represents the details about the remediation exception. The details include the rule name, an explanation of an exception, the time when the exception will be deleted, the resource ID, and resource type. ',
)

export type RemediationException = typeof RemediationExceptionSchema.infer

export const RemediationExceptionsSchema = type(type(RemediationExceptionSchema).array()).and(
  type('0 <= unknown[] <= 25'),
)

export type RemediationExceptions = typeof RemediationExceptionsSchema.infer

export const DescribeRemediationExceptionsResponseSchema = type({
  'RemediationExceptions?': type(RemediationExceptionsSchema).and(
    type('unknown').describe('Returns a list of remediation exception objects.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeRemediationExceptionsResponse =
  typeof DescribeRemediationExceptionsResponseSchema.infer

export const DescribeRemediationExceptionsRequestSchema = type({
  ConfigRuleName: type(ConfigRuleNameSchema).and(
    type('unknown').describe('The name of the Config rule.'),
  ),
  'ResourceKeys?': type(RemediationExceptionResourceKeysSchema).and(
    type('unknown').describe(
      'An exception list of resource exception keys to be processed with the current request. Config adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource keys. ',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of RemediationExceptionResourceKey returned on each page. The default is 25. If you specify 0, Config uses the default.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeRemediationExceptionsRequest =
  typeof DescribeRemediationExceptionsRequestSchema.infer

export const RemediationExecutionStateSchema = type(
  "'QUEUED' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED'",
)

export type RemediationExecutionState = typeof RemediationExecutionStateSchema.infer

export const RemediationExecutionStepStateSchema = type("'SUCCEEDED' | 'PENDING' | 'FAILED'")

export type RemediationExecutionStepState = typeof RemediationExecutionStepStateSchema.infer

export const RemediationExecutionStepSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The details of the step.')),
  'State?': type(RemediationExecutionStepStateSchema).and(
    type('unknown').describe('The valid status of the step.'),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe('An error message if the step was interrupted during execution.'),
  ),
  'StartTime?': type(DateSchema).and(type('unknown').describe('The time when the step started.')),
  'StopTime?': type(DateSchema).and(type('unknown').describe('The time when the step stopped.')),
}).describe('Name of the step from the SSM document.')

export type RemediationExecutionStep = typeof RemediationExecutionStepSchema.infer

export const RemediationExecutionStepsSchema = type(RemediationExecutionStepSchema).array()

export type RemediationExecutionSteps = typeof RemediationExecutionStepsSchema.infer

export const RemediationExecutionStatusSchema = type({
  'ResourceKey?': ResourceKeySchema,
  'State?': type(RemediationExecutionStateSchema).and(
    type('unknown').describe('ENUM of the values.'),
  ),
  'StepDetails?': type(RemediationExecutionStepsSchema).and(
    type('unknown').describe('Details of every step.'),
  ),
  'InvocationTime?': type(DateSchema).and(
    type('unknown').describe('Start time when the remediation was executed.'),
  ),
  'LastUpdatedTime?': type(DateSchema).and(
    type('unknown').describe('The time when the remediation execution was last updated.'),
  ),
}).describe(
  'Provides details of the current status of the invoked remediation action for that resource.',
)

export type RemediationExecutionStatus = typeof RemediationExecutionStatusSchema.infer

export const RemediationExecutionStatusesSchema = type(RemediationExecutionStatusSchema).array()

export type RemediationExecutionStatuses = typeof RemediationExecutionStatusesSchema.infer

export const DescribeRemediationExecutionStatusResponseSchema = type({
  'RemediationExecutionStatuses?': type(RemediationExecutionStatusesSchema).and(
    type('unknown').describe('Returns a list of remediation execution statuses objects.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeRemediationExecutionStatusResponse =
  typeof DescribeRemediationExecutionStatusResponseSchema.infer

export const DescribeRemediationExecutionStatusRequestSchema = type({
  ConfigRuleName: type(ConfigRuleNameSchema).and(
    type('unknown').describe('A list of Config rule names.'),
  ),
  'ResourceKeys?': type(ResourceKeysSchema).and(
    type('unknown').describe(
      'A list of resource keys to be processed with the current request. Each element in the list consists of the resource type and resource ID. ',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of RemediationExecutionStatuses returned on each page. The default is maximum. If you specify 0, Config uses the default. ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type DescribeRemediationExecutionStatusRequest =
  typeof DescribeRemediationExecutionStatusRequestSchema.infer

export const RetentionPeriodInDaysSchema = type('number.integer >= 30 & number.integer <= 2557')

export type RetentionPeriodInDays = typeof RetentionPeriodInDaysSchema.infer

export const RetentionConfigurationSchema = type({
  Name: type(RetentionConfigurationNameSchema).and(
    type('unknown').describe('The name of the retention configuration object.'),
  ),
  RetentionPeriodInDays: type(RetentionPeriodInDaysSchema).and(
    type('unknown').describe(
      '<p>Number of days Config stores your historical information.</p> <note> <p>Currently, only applicable to the configuration item history.</p> </note>',
    ),
  ),
}).describe(
  'An object with the name of the retention configuration and the retention period in days. The object stores the configuration for data retention in Config.',
)

export type RetentionConfiguration = typeof RetentionConfigurationSchema.infer

export const RetentionConfigurationListSchema = type(RetentionConfigurationSchema).array()

export type RetentionConfigurationList = typeof RetentionConfigurationListSchema.infer

export const DescribeRetentionConfigurationsResponseSchema = type({
  'RetentionConfigurations?': type(RetentionConfigurationListSchema).and(
    type('unknown').describe('Returns a retention configuration object.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
    ),
  ),
})

export type DescribeRetentionConfigurationsResponse =
  typeof DescribeRetentionConfigurationsResponseSchema.infer

export const RetentionConfigurationNameListSchema = type(
  type(RetentionConfigurationNameSchema).array(),
).and(type('0 <= unknown[] <= 1'))

export type RetentionConfigurationNameList = typeof RetentionConfigurationNameListSchema.infer

export const DescribeRetentionConfigurationsRequestSchema = type({
  'RetentionConfigurationNames?': type(RetentionConfigurationNameListSchema).and(
    type('unknown').describe(
      '<p>A list of names of retention configurations for which you want details. If you do not specify a name, Config returns details for all the retention configurations for that account.</p> <note> <p>Currently, Config supports only one retention configuration per region in your account.</p> </note>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
    ),
  ),
})

export type DescribeRetentionConfigurationsRequest =
  typeof DescribeRetentionConfigurationsRequestSchema.infer

export const EvaluationResultQualifierSchema = type({
  'ConfigRuleName?': type(ConfigRuleNameSchema).and(
    type('unknown').describe('The name of the Config rule that was used in the evaluation.'),
  ),
  'ResourceType?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe('The type of Amazon Web Services resource that was evaluated.'),
  ),
  'ResourceId?': type(BaseResourceIdSchema).and(
    type('unknown').describe('The ID of the evaluated Amazon Web Services resource.'),
  ),
  'EvaluationMode?': type(EvaluationModeSchema).and(
    type('unknown').describe(
      'The mode of an evaluation. The valid values are Detective or Proactive.',
    ),
  ),
}).describe(
  'Identifies an Config rule that evaluated an Amazon Web Services resource, and provides the type and ID of the resource that the rule evaluated.',
)

export type EvaluationResultQualifier = typeof EvaluationResultQualifierSchema.infer

export const ResourceEvaluationIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ResourceEvaluationId = typeof ResourceEvaluationIdSchema.infer

export const EvaluationResultIdentifierSchema = type({
  'EvaluationResultQualifier?': type(EvaluationResultQualifierSchema).and(
    type('unknown').describe(
      'Identifies an Config rule used to evaluate an Amazon Web Services resource, and provides the type and ID of the evaluated resource.',
    ),
  ),
  'OrderingTimestamp?': type(DateSchema).and(
    type('unknown').describe(
      'The time of the event that triggered the evaluation of your Amazon Web Services resources. The time can indicate when Config delivered a configuration item change notification, or it can indicate when Config delivered the configuration snapshot, depending on which event triggered the evaluation.',
    ),
  ),
  'ResourceEvaluationId?': type(ResourceEvaluationIdSchema).and(
    type('unknown').describe('A Unique ID for an evaluation result.'),
  ),
}).describe('Uniquely identifies an evaluation result.')

export type EvaluationResultIdentifier = typeof EvaluationResultIdentifierSchema.infer

export const AggregateEvaluationResultSchema = type({
  'EvaluationResultIdentifier?': type(EvaluationResultIdentifierSchema).and(
    type('unknown').describe('Uniquely identifies the evaluation result.'),
  ),
  'ComplianceType?': type(ComplianceTypeSchema).and(
    type('unknown').describe(
      '<p>The resource compliance status.</p> <p>For the <code>AggregationEvaluationResult</code> data type, Config supports only the <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. Config does not support the <code>NOT_APPLICABLE</code> and <code>INSUFFICIENT_DATA</code> value.</p>',
    ),
  ),
  'ResultRecordedTime?': type(DateSchema).and(
    type('unknown').describe('The time when Config recorded the aggregate evaluation result.'),
  ),
  'ConfigRuleInvokedTime?': type(DateSchema).and(
    type('unknown').describe(
      'The time when the Config rule evaluated the Amazon Web Services resource.',
    ),
  ),
  'Annotation?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'Supplementary information about how the agrregate evaluation determined the compliance.',
    ),
  ),
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The 12-digit account ID of the source account.'),
  ),
  'AwsRegion?': type(AwsRegionSchema).and(
    type('unknown').describe('The source region from where the data is aggregated.'),
  ),
}).describe(
  'The details of an Config evaluation for an account ID and region in an aggregator. Provides the Amazon Web Services resource that was evaluated, the compliance of the resource, related time stamps, and supplementary information. ',
)

export type AggregateEvaluationResult = typeof AggregateEvaluationResultSchema.infer

export const AggregateEvaluationResultListSchema = type(AggregateEvaluationResultSchema).array()

export type AggregateEvaluationResultList = typeof AggregateEvaluationResultListSchema.infer

export const GetAggregateComplianceDetailsByConfigRuleResponseSchema = type({
  'AggregateEvaluationResults?': type(AggregateEvaluationResultListSchema).and(
    type('unknown').describe('Returns an AggregateEvaluationResults object.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type GetAggregateComplianceDetailsByConfigRuleResponse =
  typeof GetAggregateComplianceDetailsByConfigRuleResponseSchema.infer

export const GetAggregateComplianceDetailsByConfigRuleRequestSchema = type({
  ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
    type('unknown').describe('The name of the configuration aggregator.'),
  ),
  ConfigRuleName: type(ConfigRuleNameSchema).and(
    type('unknown').describe(
      'The name of the Config rule for which you want compliance information.',
    ),
  ),
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe('The 12-digit account ID of the source account.'),
  ),
  AwsRegion: type(AwsRegionSchema).and(
    type('unknown').describe('The source region from where the data is aggregated.'),
  ),
  'ComplianceType?': type(ComplianceTypeSchema).and(
    type('unknown').describe(
      '<p>The resource compliance status.</p> <note> <p>For the <code>GetAggregateComplianceDetailsByConfigRuleRequest</code> data type, Config supports only the <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. Config does not support the <code>NOT_APPLICABLE</code> and <code>INSUFFICIENT_DATA</code> values.</p> </note>',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of evaluation results returned on each page. The default is 50. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type GetAggregateComplianceDetailsByConfigRuleRequest =
  typeof GetAggregateComplianceDetailsByConfigRuleRequestSchema.infer

export const ComplianceSummarySchema = type({
  'CompliantResourceCount?': type(ComplianceContributorCountSchema).and(
    type('unknown').describe(
      'The number of Config rules or Amazon Web Services resources that are compliant, up to a maximum of 25 for rules and 100 for resources.',
    ),
  ),
  'NonCompliantResourceCount?': type(ComplianceContributorCountSchema).and(
    type('unknown').describe(
      'The number of Config rules or Amazon Web Services resources that are noncompliant, up to a maximum of 25 for rules and 100 for resources.',
    ),
  ),
  'ComplianceSummaryTimestamp?': type(DateSchema).and(
    type('unknown').describe('The time that Config created the compliance summary.'),
  ),
}).describe(
  'The number of Config rules or Amazon Web Services resources that are compliant and noncompliant.',
)

export type ComplianceSummary = typeof ComplianceSummarySchema.infer

export const AggregateComplianceCountSchema = type({
  'GroupName?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe('The 12-digit account ID or region based on the GroupByKey value.'),
  ),
  'ComplianceSummary?': type(ComplianceSummarySchema).and(
    type('unknown').describe('The number of compliant and noncompliant Config rules.'),
  ),
}).describe(
  'Returns the number of compliant and noncompliant rules for one or more accounts and regions in an aggregator.',
)

export type AggregateComplianceCount = typeof AggregateComplianceCountSchema.infer

export const AggregateComplianceCountListSchema = type(AggregateComplianceCountSchema).array()

export type AggregateComplianceCountList = typeof AggregateComplianceCountListSchema.infer

export const GetAggregateConfigRuleComplianceSummaryResponseSchema = type({
  'GroupByKey?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe('Groups the result based on ACCOUNT_ID or AWS_REGION.'),
  ),
  'AggregateComplianceCounts?': type(AggregateComplianceCountListSchema).and(
    type('unknown').describe('Returns a list of AggregateComplianceCounts object.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type GetAggregateConfigRuleComplianceSummaryResponse =
  typeof GetAggregateConfigRuleComplianceSummaryResponseSchema.infer

export const ConfigRuleComplianceSummaryFiltersSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The 12-digit account ID of the source account.'),
  ),
  'AwsRegion?': type(AwsRegionSchema).and(
    type('unknown').describe('The source region where the data is aggregated.'),
  ),
}).describe('Filters the results based on the account IDs and regions.')

export type ConfigRuleComplianceSummaryFilters =
  typeof ConfigRuleComplianceSummaryFiltersSchema.infer

export const ConfigRuleComplianceSummaryGroupKeySchema = type("'ACCOUNT_ID' | 'AWS_REGION'")

export type ConfigRuleComplianceSummaryGroupKey =
  typeof ConfigRuleComplianceSummaryGroupKeySchema.infer

export const GetAggregateConfigRuleComplianceSummaryRequestSchema = type({
  ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
    type('unknown').describe('The name of the configuration aggregator.'),
  ),
  'Filters?': type(ConfigRuleComplianceSummaryFiltersSchema).and(
    type('unknown').describe(
      'Filters the results based on the ConfigRuleComplianceSummaryFilters object.',
    ),
  ),
  'GroupByKey?': type(ConfigRuleComplianceSummaryGroupKeySchema).and(
    type('unknown').describe('Groups the result based on ACCOUNT_ID or AWS_REGION.'),
  ),
  'Limit?': type(GroupByAPILimitSchema).and(
    type('unknown').describe(
      'The maximum number of evaluation results returned on each page. The default is 1000. You cannot specify a number greater than 1000. If you specify 0, Config uses the default.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type GetAggregateConfigRuleComplianceSummaryRequest =
  typeof GetAggregateConfigRuleComplianceSummaryRequestSchema.infer

export const AggregateConformancePackComplianceCountSchema = type({
  'CompliantConformancePackCount?': type(IntegerSchema).and(
    type('unknown').describe('Number of compliant conformance packs.'),
  ),
  'NonCompliantConformancePackCount?': type(IntegerSchema).and(
    type('unknown').describe('Number of noncompliant conformance packs.'),
  ),
}).describe('The number of conformance packs that are compliant and noncompliant.')

export type AggregateConformancePackComplianceCount =
  typeof AggregateConformancePackComplianceCountSchema.infer

export const AggregateConformancePackComplianceSummarySchema = type({
  'ComplianceSummary?': type(AggregateConformancePackComplianceCountSchema).and(
    type('unknown').describe(
      'Returns an <code>AggregateConformancePackComplianceCount</code> object. ',
    ),
  ),
  'GroupName?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'Groups the result based on Amazon Web Services account ID or Amazon Web Services Region.',
    ),
  ),
}).describe('Provides a summary of compliance based on either account ID or region. ')

export type AggregateConformancePackComplianceSummary =
  typeof AggregateConformancePackComplianceSummarySchema.infer

export const AggregateConformancePackComplianceSummaryListSchema = type(
  AggregateConformancePackComplianceSummarySchema,
).array()

export type AggregateConformancePackComplianceSummaryList =
  typeof AggregateConformancePackComplianceSummaryListSchema.infer

export const GetAggregateConformancePackComplianceSummaryResponseSchema = type({
  'AggregateConformancePackComplianceSummaries?': type(
    AggregateConformancePackComplianceSummaryListSchema,
  ).and(
    type('unknown').describe(
      'Returns a list of <code>AggregateConformancePackComplianceSummary</code> object.',
    ),
  ),
  'GroupByKey?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'Groups the result based on Amazon Web Services account ID or Amazon Web Services Region.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type GetAggregateConformancePackComplianceSummaryResponse =
  typeof GetAggregateConformancePackComplianceSummaryResponseSchema.infer

export const AggregateConformancePackComplianceSummaryFiltersSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The 12-digit Amazon Web Services account ID of the source account.'),
  ),
  'AwsRegion?': type(AwsRegionSchema).and(
    type('unknown').describe(
      'The source Amazon Web Services Region from where the data is aggregated.',
    ),
  ),
}).describe('Filters the results based on account ID and region. ')

export type AggregateConformancePackComplianceSummaryFilters =
  typeof AggregateConformancePackComplianceSummaryFiltersSchema.infer

export const AggregateConformancePackComplianceSummaryGroupKeySchema = type(
  "'ACCOUNT_ID' | 'AWS_REGION'",
)

export type AggregateConformancePackComplianceSummaryGroupKey =
  typeof AggregateConformancePackComplianceSummaryGroupKeySchema.infer

export const GetAggregateConformancePackComplianceSummaryRequestSchema = type({
  ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
    type('unknown').describe('The name of the configuration aggregator.'),
  ),
  'Filters?': type(AggregateConformancePackComplianceSummaryFiltersSchema).and(
    type('unknown').describe(
      'Filters the results based on the <code>AggregateConformancePackComplianceSummaryFilters</code> object.',
    ),
  ),
  'GroupByKey?': type(AggregateConformancePackComplianceSummaryGroupKeySchema).and(
    type('unknown').describe(
      'Groups the result based on Amazon Web Services account ID or Amazon Web Services Region.',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of results returned on each page. The default is maximum. If you specify 0, Config uses the default.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type GetAggregateConformancePackComplianceSummaryRequest =
  typeof GetAggregateConformancePackComplianceSummaryRequestSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const GroupedResourceCountSchema = type({
  GroupName: type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'The name of the group that can be region, account ID, or resource type. For example, region1, region2 if the region was chosen as <code>GroupByKey</code>.',
    ),
  ),
  ResourceCount: type(LongSchema).and(
    type('unknown').describe('The number of resources in the group.'),
  ),
}).describe('The count of resources that are grouped by the group name.')

export type GroupedResourceCount = typeof GroupedResourceCountSchema.infer

export const GroupedResourceCountListSchema = type(GroupedResourceCountSchema).array()

export type GroupedResourceCountList = typeof GroupedResourceCountListSchema.infer

export const GetAggregateDiscoveredResourceCountsResponseSchema = type({
  TotalDiscoveredResources: type(LongSchema).and(
    type('unknown').describe(
      'The total number of resources that are present in an aggregator with the filters that you provide.',
    ),
  ),
  'GroupByKey?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'The key passed into the request object. If <code>GroupByKey</code> is not provided, the result will be empty.',
    ),
  ),
  'GroupedResourceCounts?': type(GroupedResourceCountListSchema).and(
    type('unknown').describe('Returns a list of GroupedResourceCount objects.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type GetAggregateDiscoveredResourceCountsResponse =
  typeof GetAggregateDiscoveredResourceCountsResponseSchema.infer

export const ResourceCountFiltersSchema = type({
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of the Amazon Web Services resource.'),
  ),
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The 12-digit ID of the account.'),
  ),
  'Region?': type(AwsRegionSchema).and(
    type('unknown').describe('The region where the account is located.'),
  ),
}).describe('Filters the resource count based on account ID, region, and resource type.')

export type ResourceCountFilters = typeof ResourceCountFiltersSchema.infer

export const ResourceCountGroupKeySchema = type("'RESOURCE_TYPE' | 'ACCOUNT_ID' | 'AWS_REGION'")

export type ResourceCountGroupKey = typeof ResourceCountGroupKeySchema.infer

export const GetAggregateDiscoveredResourceCountsRequestSchema = type({
  ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
    type('unknown').describe('The name of the configuration aggregator.'),
  ),
  'Filters?': type(ResourceCountFiltersSchema).and(
    type('unknown').describe(
      'Filters the results based on the <code>ResourceCountFilters</code> object.',
    ),
  ),
  'GroupByKey?': type(ResourceCountGroupKeySchema).and(
    type('unknown').describe('The key to group the resource counts.'),
  ),
  'Limit?': type(GroupByAPILimitSchema).and(
    type('unknown').describe(
      'The maximum number of <a>GroupedResourceCount</a> objects returned on each page. The default is 1000. You cannot specify a number greater than 1000. If you specify 0, Config uses the default.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
    ),
  ),
})

export type GetAggregateDiscoveredResourceCountsRequest =
  typeof GetAggregateDiscoveredResourceCountsRequestSchema.infer

export const ConfigurationItemMD5HashSchema = type('string')

export type ConfigurationItemMD5Hash = typeof ConfigurationItemMD5HashSchema.infer

export const ValueSchema = type('string')

export type Value = typeof ValueSchema.infer

export const TagsSchema = type({ '[string]': ValueSchema })

export type Tags = typeof TagsSchema.infer

export const RelatedEventSchema = type('string')

export type RelatedEvent = typeof RelatedEventSchema.infer

export const RelatedEventListSchema = type(RelatedEventSchema).array()

export type RelatedEventList = typeof RelatedEventListSchema.infer

export const RelationshipNameSchema = type('string')

export type RelationshipName = typeof RelationshipNameSchema.infer

export const RelationshipSchema = type({
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The resource type of the related resource.'),
  ),
  'resourceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the related resource (for example, <code>sg-xxxxxx</code>).',
    ),
  ),
  'resourceName?': type(ResourceNameSchema).and(
    type('unknown').describe('The custom name of the related resource, if available.'),
  ),
  'relationshipName?': type(RelationshipNameSchema).and(
    type('unknown').describe('The type of relationship with the related resource.'),
  ),
}).describe('The relationship of the related resource to the main resource.')

export type Relationship = typeof RelationshipSchema.infer

export const RelationshipListSchema = type(RelationshipSchema).array()

export type RelationshipList = typeof RelationshipListSchema.infer

export const ConfigurationItemSchema = type({
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version number of the resource configuration.'),
  ),
  'accountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The 12-digit Amazon Web Services account ID associated with the resource.',
    ),
  ),
  'configurationItemCaptureTime?': type(ConfigurationItemCaptureTimeSchema).and(
    type('unknown').describe('The time when the configuration recording was initiated.'),
  ),
  'configurationItemStatus?': type(ConfigurationItemStatusSchema).and(
    type('unknown').describe(
      '<p>The configuration item status. The valid values are:</p> <ul> <li> <p>OK – The resource configuration has been updated</p> </li> <li> <p>ResourceDiscovered – The resource was newly discovered</p> </li> <li> <p>ResourceNotRecorded – The resource was discovered but its configuration was not recorded since the recorder excludes the recording of resources of this type</p> </li> <li> <p>ResourceDeleted – The resource was deleted</p> </li> <li> <p>ResourceDeletedNotRecorded – The resource was deleted but its configuration was not recorded since the recorder excludes the recording of resources of this type</p> </li> </ul> <note> <p>The CIs do not incur any cost.</p> </note>',
    ),
  ),
  'configurationStateId?': type(ConfigurationStateIdSchema).and(
    type('unknown').describe(
      'An identifier that indicates the ordering of the configuration items of a resource.',
    ),
  ),
  'configurationItemMD5Hash?': type(ConfigurationItemMD5HashSchema).and(
    type('unknown').describe(
      "<p>Unique MD5 hash that represents the configuration item's state.</p> <p>You can use MD5 hash to compare the states of two or more configuration items that are associated with the same resource.</p>",
    ),
  ),
  'arn?': type(ARNSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) associated with the resource.'),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of Amazon Web Services resource.'),
  ),
  'resourceId?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the resource (for example, <code>sg-xxxxxx</code>).'),
  ),
  'resourceName?': type(ResourceNameSchema).and(
    type('unknown').describe('The custom name of the resource, if available.'),
  ),
  'awsRegion?': type(AwsRegionSchema).and(
    type('unknown').describe('The region where the resource resides.'),
  ),
  'availabilityZone?': type(AvailabilityZoneSchema).and(
    type('unknown').describe('The Availability Zone associated with the resource.'),
  ),
  'resourceCreationTime?': type(ResourceCreationTimeSchema).and(
    type('unknown').describe('The time stamp when the resource was created.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe('A mapping of key value tags associated with the resource.'),
  ),
  'relatedEvents?': type(RelatedEventListSchema).and(
    type('unknown').describe(
      '<p>A list of CloudTrail event IDs.</p> <p>A populated field indicates that the current configuration was initiated by the events recorded in the CloudTrail log. For more information about CloudTrail, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/what_is_cloud_trail_top_level.html">What Is CloudTrail</a>.</p> <p>An empty field indicates that the current configuration was not initiated by any event. As of Version 1.3, the relatedEvents field is empty. You can access the <a href="https://docs.aws.amazon.com/awscloudtrail/latest/APIReference/API_LookupEvents.html">LookupEvents API</a> in the <i>CloudTrail API Reference</i> to retrieve the events for the resource.</p>',
    ),
  ),
  'relationships?': type(RelationshipListSchema).and(
    type('unknown').describe('A list of related Amazon Web Services resources.'),
  ),
  'configuration?': type(ConfigurationSchema).and(
    type('unknown').describe('The description of the resource configuration.'),
  ),
  'supplementaryConfiguration?': type(SupplementaryConfigurationSchema).and(
    type('unknown').describe(
      'Configuration attributes that Config returns for certain resource types to supplement the information returned for the <code>configuration</code> parameter.',
    ),
  ),
}).describe('A list that contains detailed configurations of a specified resource.')

export type ConfigurationItem = typeof ConfigurationItemSchema.infer

export const GetAggregateResourceConfigResponseSchema = type({
  'ConfigurationItem?': type(ConfigurationItemSchema).and(
    type('unknown').describe('Returns a <code>ConfigurationItem</code> object.'),
  ),
})

export type GetAggregateResourceConfigResponse =
  typeof GetAggregateResourceConfigResponseSchema.infer

export const GetAggregateResourceConfigRequestSchema = type({
  ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
    type('unknown').describe('The name of the configuration aggregator.'),
  ),
  ResourceIdentifier: type(AggregateResourceIdentifierSchema).and(
    type('unknown').describe('An object that identifies aggregate resource.'),
  ),
})

export type GetAggregateResourceConfigRequest = typeof GetAggregateResourceConfigRequestSchema.infer

export const OversizedConfigurationItemExceptionSchema = type('unknown')

export type OversizedConfigurationItemException =
  typeof OversizedConfigurationItemExceptionSchema.infer

export const ResourceNotDiscoveredExceptionSchema = type('unknown')

export type ResourceNotDiscoveredException = typeof ResourceNotDiscoveredExceptionSchema.infer

export const EvaluationResultSchema = type({
  'EvaluationResultIdentifier?': type(EvaluationResultIdentifierSchema).and(
    type('unknown').describe('Uniquely identifies the evaluation result.'),
  ),
  'ComplianceType?': type(ComplianceTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the Amazon Web Services resource complies with the Config rule that evaluated it.</p> <p>For the <code>EvaluationResult</code> data type, Config supports only the <code>COMPLIANT</code>, <code>NON_COMPLIANT</code>, and <code>NOT_APPLICABLE</code> values. Config does not support the <code>INSUFFICIENT_DATA</code> value for the <code>EvaluationResult</code> data type.</p>',
    ),
  ),
  'ResultRecordedTime?': type(DateSchema).and(
    type('unknown').describe('The time when Config recorded the evaluation result.'),
  ),
  'ConfigRuleInvokedTime?': type(DateSchema).and(
    type('unknown').describe(
      'The time when the Config rule evaluated the Amazon Web Services resource.',
    ),
  ),
  'Annotation?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'Supplementary information about how the evaluation determined the compliance.',
    ),
  ),
  'ResultToken?': type(StringSchema).and(
    type('unknown').describe(
      'An encrypted token that associates an evaluation with an Config rule. The token identifies the rule, the Amazon Web Services resource being evaluated, and the event that triggered the evaluation.',
    ),
  ),
}).describe(
  'The details of an Config evaluation. Provides the Amazon Web Services resource that was evaluated, the compliance of the resource, related time stamps, and supplementary information.',
)

export type EvaluationResult = typeof EvaluationResultSchema.infer

export const EvaluationResultsSchema = type(EvaluationResultSchema).array()

export type EvaluationResults = typeof EvaluationResultsSchema.infer

export const GetComplianceDetailsByConfigRuleResponseSchema = type({
  'EvaluationResults?': type(EvaluationResultsSchema).and(
    type('unknown').describe(
      'Indicates whether the Amazon Web Services resource complies with the specified Config rule.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The string that you use in a subsequent request to get the next page of results in a paginated response.',
    ),
  ),
}).describe('<p/>')

export type GetComplianceDetailsByConfigRuleResponse =
  typeof GetComplianceDetailsByConfigRuleResponseSchema.infer

export const GetComplianceDetailsByConfigRuleRequestSchema = type({
  ConfigRuleName: type(StringWithCharLimit64Schema).and(
    type('unknown').describe(
      'The name of the Config rule for which you want compliance information.',
    ),
  ),
  'ComplianceTypes?': type(ComplianceTypesSchema).and(
    type('unknown').describe(
      '<p>Filters the results by compliance.</p> <p> <code>INSUFFICIENT_DATA</code> is a valid <code>ComplianceType</code> that is returned when an Config rule cannot be evaluated. However, <code>INSUFFICIENT_DATA</code> cannot be used as a <code>ComplianceType</code> for filtering results.</p>',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of evaluation results returned on each page. The default is 10. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
}).describe('<p/>')

export type GetComplianceDetailsByConfigRuleRequest =
  typeof GetComplianceDetailsByConfigRuleRequestSchema.infer

export const GetComplianceDetailsByResourceResponseSchema = type({
  'EvaluationResults?': type(EvaluationResultsSchema).and(
    type('unknown').describe(
      'Indicates whether the specified Amazon Web Services resource complies each Config rule.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string that you use in a subsequent request to get the next page of results in a paginated response.',
    ),
  ),
}).describe('<p/>')

export type GetComplianceDetailsByResourceResponse =
  typeof GetComplianceDetailsByResourceResponseSchema.infer

export const GetComplianceDetailsByResourceRequestSchema = type({
  'ResourceType?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'The type of the Amazon Web Services resource for which you want compliance information.',
    ),
  ),
  'ResourceId?': type(BaseResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services resource for which you want compliance information.',
    ),
  ),
  'ComplianceTypes?': type(ComplianceTypesSchema).and(
    type('unknown').describe(
      '<p>Filters the results by compliance.</p> <p> <code>INSUFFICIENT_DATA</code> is a valid <code>ComplianceType</code> that is returned when an Config rule cannot be evaluated. However, <code>INSUFFICIENT_DATA</code> cannot be used as a <code>ComplianceType</code> for filtering results.</p>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
  'ResourceEvaluationId?': type(ResourceEvaluationIdSchema).and(
    type('unknown').describe(
      '<p>The unique ID of Amazon Web Services resource execution for which you want to retrieve evaluation results. </p> <note> <p>You need to only provide either a <code>ResourceEvaluationID</code> or a <code>ResourceID </code>and <code>ResourceType</code>.</p> </note>',
    ),
  ),
}).describe('<p/>')

export type GetComplianceDetailsByResourceRequest =
  typeof GetComplianceDetailsByResourceRequestSchema.infer

export const GetComplianceSummaryByConfigRuleResponseSchema = type({
  'ComplianceSummary?': type(ComplianceSummarySchema).and(
    type('unknown').describe(
      'The number of Config rules that are compliant and the number that are noncompliant, up to a maximum of 25 for each.',
    ),
  ),
}).describe('<p/>')

export type GetComplianceSummaryByConfigRuleResponse =
  typeof GetComplianceSummaryByConfigRuleResponseSchema.infer

export const ComplianceSummaryByResourceTypeSchema = type({
  'ResourceType?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe('The type of Amazon Web Services resource.'),
  ),
  'ComplianceSummary?': type(ComplianceSummarySchema).and(
    type('unknown').describe(
      'The number of Amazon Web Services resources that are compliant or noncompliant, up to a maximum of 100 for each.',
    ),
  ),
}).describe(
  'The number of Amazon Web Services resources of a specific type that are compliant or noncompliant, up to a maximum of 100 for each.',
)

export type ComplianceSummaryByResourceType = typeof ComplianceSummaryByResourceTypeSchema.infer

export const ComplianceSummariesByResourceTypeSchema = type(
  ComplianceSummaryByResourceTypeSchema,
).array()

export type ComplianceSummariesByResourceType = typeof ComplianceSummariesByResourceTypeSchema.infer

export const GetComplianceSummaryByResourceTypeResponseSchema = type({
  'ComplianceSummariesByResourceType?': type(ComplianceSummariesByResourceTypeSchema).and(
    type('unknown').describe(
      'The number of resources that are compliant and the number that are noncompliant. If one or more resource types were provided with the request, the numbers are returned for each resource type. The maximum number returned is 100.',
    ),
  ),
}).describe('<p/>')

export type GetComplianceSummaryByResourceTypeResponse =
  typeof GetComplianceSummaryByResourceTypeResponseSchema.infer

export const ResourceTypesSchema = type(type(StringWithCharLimit256Schema).array()).and(
  type('0 <= unknown[] <= 20'),
)

export type ResourceTypes = typeof ResourceTypesSchema.infer

export const GetComplianceSummaryByResourceTypeRequestSchema = type({
  'ResourceTypes?': type(ResourceTypesSchema).and(
    type('unknown').describe(
      '<p>Specify one or more resource types to get the number of resources that are compliant and the number that are noncompliant for each resource type.</p> <p>For this request, you can specify an Amazon Web Services resource type such as <code>AWS::EC2::Instance</code>. You can specify that the resource type is an Amazon Web Services account by specifying <code>AWS::::Account</code>.</p>',
    ),
  ),
}).describe('<p/>')

export type GetComplianceSummaryByResourceTypeRequest =
  typeof GetComplianceSummaryByResourceTypeRequestSchema.infer

export const AnnotationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Annotation = typeof AnnotationSchema.infer

export const ConformancePackEvaluationResultSchema = type({
  ComplianceType: type(ConformancePackComplianceTypeSchema).and(
    type('unknown').describe(
      'The compliance type. The allowed values are <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. <code>INSUFFICIENT_DATA</code> is not supported.',
    ),
  ),
  EvaluationResultIdentifier: EvaluationResultIdentifierSchema,
  ConfigRuleInvokedTime: type(DateSchema).and(
    type('unknown').describe('The time when Config rule evaluated Amazon Web Services resource.'),
  ),
  ResultRecordedTime: type(DateSchema).and(
    type('unknown').describe('The time when Config recorded the evaluation result. '),
  ),
  'Annotation?': type(AnnotationSchema).and(
    type('unknown').describe(
      'Supplementary information about how the evaluation determined the compliance. ',
    ),
  ),
}).describe(
  'The details of a conformance pack evaluation. Provides Config rule and Amazon Web Services resource type that was evaluated, the compliance of the conformance pack, related time stamps, and supplementary information. ',
)

export type ConformancePackEvaluationResult = typeof ConformancePackEvaluationResultSchema.infer

export const ConformancePackRuleEvaluationResultsListSchema = type(
  type(ConformancePackEvaluationResultSchema).array(),
).and(type('0 <= unknown[] <= 100'))

export type ConformancePackRuleEvaluationResultsList =
  typeof ConformancePackRuleEvaluationResultsListSchema.infer

export const GetConformancePackComplianceDetailsResponseSchema = type({
  ConformancePackName: type(ConformancePackNameSchema).and(
    type('unknown').describe('Name of the conformance pack.'),
  ),
  'ConformancePackRuleEvaluationResults?': type(ConformancePackRuleEvaluationResultsListSchema).and(
    type('unknown').describe(
      'Returns a list of <code>ConformancePackEvaluationResult</code> objects.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
    ),
  ),
})

export type GetConformancePackComplianceDetailsResponse =
  typeof GetConformancePackComplianceDetailsResponseSchema.infer

export const ConformancePackComplianceResourceIdsSchema = type(
  type(StringWithCharLimit256Schema).array(),
).and(type('0 <= unknown[] <= 5'))

export type ConformancePackComplianceResourceIds =
  typeof ConformancePackComplianceResourceIdsSchema.infer

export const ConformancePackEvaluationFiltersSchema = type({
  'ConfigRuleNames?': type(ConformancePackConfigRuleNamesSchema).and(
    type('unknown').describe('Filters the results by Config rule names.'),
  ),
  'ComplianceType?': type(ConformancePackComplianceTypeSchema).and(
    type('unknown').describe(
      '<p>Filters the results by compliance.</p> <p>The allowed values are <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. <code>INSUFFICIENT_DATA</code> is not supported.</p>',
    ),
  ),
  'ResourceType?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'Filters the results by the resource type (for example, <code>"AWS::EC2::Instance"</code>). ',
    ),
  ),
  'ResourceIds?': type(ConformancePackComplianceResourceIdsSchema).and(
    type('unknown').describe(
      '<p>Filters the results by resource IDs.</p> <note> <p>This is valid only when you provide resource type. If there is no resource type, you will see an error.</p> </note>',
    ),
  ),
}).describe(
  'Filters a conformance pack by Config rule names, compliance types, Amazon Web Services resource types, and resource IDs.',
)

export type ConformancePackEvaluationFilters = typeof ConformancePackEvaluationFiltersSchema.infer

export const GetConformancePackComplianceDetailsLimitSchema = type(
  'number.integer >= 0 & number.integer <= 100',
)

export type GetConformancePackComplianceDetailsLimit =
  typeof GetConformancePackComplianceDetailsLimitSchema.infer

export const GetConformancePackComplianceDetailsRequestSchema = type({
  ConformancePackName: type(ConformancePackNameSchema).and(
    type('unknown').describe('Name of the conformance pack.'),
  ),
  'Filters?': type(ConformancePackEvaluationFiltersSchema).and(
    type('unknown').describe('A <code>ConformancePackEvaluationFilters</code> object.'),
  ),
  'Limit?': type(GetConformancePackComplianceDetailsLimitSchema).and(
    type('unknown').describe(
      'The maximum number of evaluation results returned on each page. If you do no specify a number, Config uses the default. The default is 100.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
    ),
  ),
})

export type GetConformancePackComplianceDetailsRequest =
  typeof GetConformancePackComplianceDetailsRequestSchema.infer

export const ConformancePackComplianceSummarySchema = type({
  ConformancePackName: type(ConformancePackNameSchema).and(
    type('unknown').describe('The name of the conformance pack name.'),
  ),
  ConformancePackComplianceStatus: type(ConformancePackComplianceTypeSchema).and(
    type('unknown').describe('The status of the conformance pack.'),
  ),
}).describe('Summary includes the name and status of the conformance pack.')

export type ConformancePackComplianceSummary = typeof ConformancePackComplianceSummarySchema.infer

export const ConformancePackComplianceSummaryListSchema = type(
  type(ConformancePackComplianceSummarySchema).array(),
).and(type('1 <= unknown[] <= 5'))

export type ConformancePackComplianceSummaryList =
  typeof ConformancePackComplianceSummaryListSchema.infer

export const GetConformancePackComplianceSummaryResponseSchema = type({
  'ConformancePackComplianceSummaryList?': type(ConformancePackComplianceSummaryListSchema).and(
    type('unknown').describe('A list of <code>ConformancePackComplianceSummary</code> objects. '),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type GetConformancePackComplianceSummaryResponse =
  typeof GetConformancePackComplianceSummaryResponseSchema.infer

export const ConformancePackNamesToSummarizeListSchema = type(
  type(ConformancePackNameSchema).array(),
).and(type('1 <= unknown[] <= 5'))

export type ConformancePackNamesToSummarizeList =
  typeof ConformancePackNamesToSummarizeListSchema.infer

export const GetConformancePackComplianceSummaryRequestSchema = type({
  ConformancePackNames: type(ConformancePackNamesToSummarizeListSchema).and(
    type('unknown').describe('Names of conformance packs.'),
  ),
  'Limit?': type(PageSizeLimitSchema).and(
    type('unknown').describe('The maximum number of conformance packs returned on each page.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type GetConformancePackComplianceSummaryRequest =
  typeof GetConformancePackComplianceSummaryRequestSchema.infer

export const GetCustomRulePolicyResponseSchema = type({
  'PolicyText?': type(PolicyTextSchema).and(
    type('unknown').describe(
      'The policy definition containing the logic for your Config Custom Policy rule.',
    ),
  ),
})

export type GetCustomRulePolicyResponse = typeof GetCustomRulePolicyResponseSchema.infer

export const GetCustomRulePolicyRequestSchema = type({
  'ConfigRuleName?': type(ConfigRuleNameSchema).and(
    type('unknown').describe('The name of your Config Custom Policy rule.'),
  ),
})

export type GetCustomRulePolicyRequest = typeof GetCustomRulePolicyRequestSchema.infer

export const ResourceCountSchema = type({
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The resource type (for example, <code>"AWS::EC2::Instance"</code>).'),
  ),
  'count?': type(LongSchema).and(type('unknown').describe('The number of resources.')),
}).describe('An object that contains the resource type and the number of resources.')

export type ResourceCount = typeof ResourceCountSchema.infer

export const ResourceCountsSchema = type(ResourceCountSchema).array()

export type ResourceCounts = typeof ResourceCountsSchema.infer

export const GetDiscoveredResourceCountsResponseSchema = type({
  'totalDiscoveredResources?': type(LongSchema).and(
    type('unknown').describe(
      '<p>The total number of resources that Config is recording in the region for your account. If you specify resource types in the request, Config returns only the total number of resources for those resource types.</p> <p class="title"> <b>Example</b> </p> <ol> <li> <p>Config is recording three resource types in the US East (Ohio) Region for your account: 25 EC2 instances, 20 IAM users, and 15 S3 buckets, for a total of 60 resources.</p> </li> <li> <p>You make a call to the <code>GetDiscoveredResourceCounts</code> action and specify the resource type, <code>"AWS::EC2::Instances"</code>, in the request.</p> </li> <li> <p>Config returns 25 for <code>totalDiscoveredResources</code>.</p> </li> </ol>',
    ),
  ),
  'resourceCounts?': type(ResourceCountsSchema).and(
    type('unknown').describe(
      'The list of <code>ResourceCount</code> objects. Each object is listed in descending order by the number of resources.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The string that you use in a subsequent request to get the next page of results in a paginated response.',
    ),
  ),
})

export type GetDiscoveredResourceCountsResponse =
  typeof GetDiscoveredResourceCountsResponseSchema.infer

export const GetDiscoveredResourceCountsRequestSchema = type({
  'resourceTypes?': type(ResourceTypesSchema).and(
    type('unknown').describe(
      '<p>The comma-separated list that specifies the resource types that you want Config to return (for example, <code>"AWS::EC2::Instance"</code>, <code>"AWS::IAM::User"</code>).</p> <p>If a value for <code>resourceTypes</code> is not specified, Config returns all resource types that Config is recording in the region for your account.</p> <note> <p>If the configuration recorder is turned off, Config returns an empty list of <a>ResourceCount</a> objects. If the configuration recorder is not recording a specific resource type (for example, S3 buckets), that resource type is not returned in the list of <a>ResourceCount</a> objects.</p> </note>',
    ),
  ),
  'limit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of <a>ResourceCount</a> objects returned on each page. The default is 100. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type GetDiscoveredResourceCountsRequest =
  typeof GetDiscoveredResourceCountsRequestSchema.infer

export const MemberAccountRuleStatusSchema = type(
  "'CREATE_SUCCESSFUL' | 'CREATE_IN_PROGRESS' | 'CREATE_FAILED' | 'DELETE_SUCCESSFUL' | 'DELETE_FAILED' | 'DELETE_IN_PROGRESS' | 'UPDATE_SUCCESSFUL' | 'UPDATE_IN_PROGRESS' | 'UPDATE_FAILED'",
)

export type MemberAccountRuleStatus = typeof MemberAccountRuleStatusSchema.infer

export const MemberAccountStatusSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe('The 12-digit account ID of a member account.'),
  ),
  ConfigRuleName: type(StringWithCharLimit64Schema).and(
    type('unknown').describe('The name of Config rule deployed in the member account.'),
  ),
  MemberAccountRuleStatus: type(MemberAccountRuleStatusSchema).and(
    type('unknown').describe(
      '<p>Indicates deployment status for Config rule in the member account. When management account calls <code>PutOrganizationConfigRule</code> action for the first time, Config rule status is created in the member account. When management account calls <code>PutOrganizationConfigRule</code> action for the second time, Config rule status is updated in the member account. Config rule status is deleted when the management account deletes <code>OrganizationConfigRule</code> and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>. </p> <p> Config sets the state of the rule to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when Config rule has been created in the member account. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when Config rule is being created in the member account.</p> </li> <li> <p> <code>CREATE_FAILED</code> when Config rule creation has failed in the member account.</p> </li> <li> <p> <code>DELETE_FAILED</code> when Config rule deletion has failed in the member account.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when Config rule is being deleted in the member account.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when Config rule has been deleted in the member account. </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when Config rule has been updated in the member account.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when Config rule is being updated in the member account.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when Config rule deletion has failed in the member account.</p> </li> </ul>',
    ),
  ),
  'ErrorCode?': type(StringSchema).and(
    type('unknown').describe(
      'An error code that is returned when Config rule creation or deletion failed in the member account.',
    ),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe(
      'An error message indicating that Config rule account creation or deletion has failed due to an error in the member account.',
    ),
  ),
  'LastUpdateTime?': type(DateSchema).and(
    type('unknown').describe('The timestamp of the last status update.'),
  ),
}).describe(
  'Organization Config rule creation or deletion status in each member account. This includes the name of the rule, the status, error code and error message when the rule creation or deletion failed.',
)

export type MemberAccountStatus = typeof MemberAccountStatusSchema.infer

export const OrganizationConfigRuleDetailedStatusSchema = type(MemberAccountStatusSchema).array()

export type OrganizationConfigRuleDetailedStatus =
  typeof OrganizationConfigRuleDetailedStatusSchema.infer

export const GetOrganizationConfigRuleDetailedStatusResponseSchema = type({
  'OrganizationConfigRuleDetailedStatus?': type(OrganizationConfigRuleDetailedStatusSchema).and(
    type('unknown').describe('A list of <code>MemberAccountStatus</code> objects.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
    ),
  ),
})

export type GetOrganizationConfigRuleDetailedStatusResponse =
  typeof GetOrganizationConfigRuleDetailedStatusResponseSchema.infer

export const StatusDetailFiltersSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The 12-digit account ID of the member account within an organization.',
    ),
  ),
  'MemberAccountRuleStatus?': type(MemberAccountRuleStatusSchema).and(
    type('unknown').describe(
      '<p>Indicates deployment status for Config rule in the member account. When management account calls <code>PutOrganizationConfigRule</code> action for the first time, Config rule status is created in the member account. When management account calls <code>PutOrganizationConfigRule</code> action for the second time, Config rule status is updated in the member account. Config rule status is deleted when the management account deletes <code>OrganizationConfigRule</code> and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>. </p> <p>Config sets the state of the rule to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when Config rule has been created in the member account.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when Config rule is being created in the member account.</p> </li> <li> <p> <code>CREATE_FAILED</code> when Config rule creation has failed in the member account.</p> </li> <li> <p> <code>DELETE_FAILED</code> when Config rule deletion has failed in the member account.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when Config rule is being deleted in the member account.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when Config rule has been deleted in the member account.</p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when Config rule has been updated in the member account.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when Config rule is being updated in the member account.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when Config rule deletion has failed in the member account.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Status filter object to filter results based on specific member account ID or status type for an organization Config rule. ',
)

export type StatusDetailFilters = typeof StatusDetailFiltersSchema.infer

export const GetOrganizationConfigRuleDetailedStatusRequestSchema = type({
  OrganizationConfigRuleName: type(OrganizationConfigRuleNameSchema).and(
    type('unknown').describe(
      'The name of your organization Config rule for which you want status details for member accounts.',
    ),
  ),
  'Filters?': type(StatusDetailFiltersSchema).and(
    type('unknown').describe('A <code>StatusDetailFilters</code> object.'),
  ),
  'Limit?': type(CosmosPageLimitSchema).and(
    type('unknown').describe(
      'The maximum number of <code>OrganizationConfigRuleDetailedStatus</code> returned on each page. If you do not specify a number, Config uses the default. The default is 100.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
    ),
  ),
})

export type GetOrganizationConfigRuleDetailedStatusRequest =
  typeof GetOrganizationConfigRuleDetailedStatusRequestSchema.infer

export const OrganizationResourceDetailedStatusSchema = type(
  "'CREATE_SUCCESSFUL' | 'CREATE_IN_PROGRESS' | 'CREATE_FAILED' | 'DELETE_SUCCESSFUL' | 'DELETE_FAILED' | 'DELETE_IN_PROGRESS' | 'UPDATE_SUCCESSFUL' | 'UPDATE_IN_PROGRESS' | 'UPDATE_FAILED'",
)

export type OrganizationResourceDetailedStatus =
  typeof OrganizationResourceDetailedStatusSchema.infer

export const OrganizationConformancePackDetailedStatusSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe('The 12-digit account ID of a member account.'),
  ),
  ConformancePackName: type(StringWithCharLimit256Schema).and(
    type('unknown').describe('The name of conformance pack deployed in the member account.'),
  ),
  Status: type(OrganizationResourceDetailedStatusSchema).and(
    type('unknown').describe(
      '<p>Indicates deployment status for conformance pack in a member account. When management account calls <code>PutOrganizationConformancePack</code> action for the first time, conformance pack status is created in the member account. When management account calls <code>PutOrganizationConformancePack</code> action for the second time, conformance pack status is updated in the member account. Conformance pack status is deleted when the management account deletes <code>OrganizationConformancePack</code> and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>. </p> <p> Config sets the state of the conformance pack to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when conformance pack has been created in the member account. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when conformance pack is being created in the member account.</p> </li> <li> <p> <code>CREATE_FAILED</code> when conformance pack creation has failed in the member account.</p> </li> <li> <p> <code>DELETE_FAILED</code> when conformance pack deletion has failed in the member account.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when conformance pack is being deleted in the member account.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when conformance pack has been deleted in the member account. </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when conformance pack has been updated in the member account.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when conformance pack is being updated in the member account.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when conformance pack deletion has failed in the member account.</p> </li> </ul>',
    ),
  ),
  'ErrorCode?': type(StringSchema).and(
    type('unknown').describe(
      'An error code that is returned when conformance pack creation or deletion failed in the member account. ',
    ),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe(
      'An error message indicating that conformance pack account creation or deletion has failed due to an error in the member account. ',
    ),
  ),
  'LastUpdateTime?': type(DateSchema).and(
    type('unknown').describe('The timestamp of the last status update.'),
  ),
}).describe(
  'Organization conformance pack creation or deletion status in each member account. This includes the name of the conformance pack, the status, error code and error message when the conformance pack creation or deletion failed. ',
)

export type OrganizationConformancePackDetailedStatus =
  typeof OrganizationConformancePackDetailedStatusSchema.infer

export const OrganizationConformancePackDetailedStatusesSchema = type(
  OrganizationConformancePackDetailedStatusSchema,
).array()

export type OrganizationConformancePackDetailedStatuses =
  typeof OrganizationConformancePackDetailedStatusesSchema.infer

export const GetOrganizationConformancePackDetailedStatusResponseSchema = type({
  'OrganizationConformancePackDetailedStatuses?': type(
    OrganizationConformancePackDetailedStatusesSchema,
  ).and(
    type('unknown').describe(
      'A list of <code>OrganizationConformancePackDetailedStatus</code> objects. ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response. ',
    ),
  ),
})

export type GetOrganizationConformancePackDetailedStatusResponse =
  typeof GetOrganizationConformancePackDetailedStatusResponseSchema.infer

export const OrganizationResourceDetailedStatusFiltersSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The 12-digit account ID of the member account within an organization.',
    ),
  ),
  'Status?': type(OrganizationResourceDetailedStatusSchema).and(
    type('unknown').describe(
      '<p>Indicates deployment status for conformance pack in a member account. When management account calls <code>PutOrganizationConformancePack</code> action for the first time, conformance pack status is created in the member account. When management account calls <code>PutOrganizationConformancePack</code> action for the second time, conformance pack status is updated in the member account. Conformance pack status is deleted when the management account deletes <code>OrganizationConformancePack</code> and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>. </p> <p> Config sets the state of the conformance pack to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when conformance pack has been created in the member account. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when conformance pack is being created in the member account.</p> </li> <li> <p> <code>CREATE_FAILED</code> when conformance pack creation has failed in the member account.</p> </li> <li> <p> <code>DELETE_FAILED</code> when conformance pack deletion has failed in the member account.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when conformance pack is being deleted in the member account.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when conformance pack has been deleted in the member account. </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when conformance pack has been updated in the member account.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when conformance pack is being updated in the member account.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when conformance pack deletion has failed in the member account.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Status filter object to filter results based on specific member account ID or status type for an organization conformance pack.',
)

export type OrganizationResourceDetailedStatusFilters =
  typeof OrganizationResourceDetailedStatusFiltersSchema.infer

export const GetOrganizationConformancePackDetailedStatusRequestSchema = type({
  OrganizationConformancePackName: type(OrganizationConformancePackNameSchema).and(
    type('unknown').describe(
      'The name of organization conformance pack for which you want status details for member accounts.',
    ),
  ),
  'Filters?': type(OrganizationResourceDetailedStatusFiltersSchema).and(
    type('unknown').describe('An <code>OrganizationResourceDetailedStatusFilters</code> object.'),
  ),
  'Limit?': type(CosmosPageLimitSchema).and(
    type('unknown').describe(
      'The maximum number of <code>OrganizationConformancePackDetailedStatuses</code> returned on each page. If you do not specify a number, Config uses the default. The default is 100. ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response. ',
    ),
  ),
})

export type GetOrganizationConformancePackDetailedStatusRequest =
  typeof GetOrganizationConformancePackDetailedStatusRequestSchema.infer

export const GetOrganizationCustomRulePolicyResponseSchema = type({
  'PolicyText?': type(PolicyTextSchema).and(
    type('unknown').describe(
      'The policy definition containing the logic for your organization Config Custom Policy rule.',
    ),
  ),
})

export type GetOrganizationCustomRulePolicyResponse =
  typeof GetOrganizationCustomRulePolicyResponseSchema.infer

export const GetOrganizationCustomRulePolicyRequestSchema = type({
  OrganizationConfigRuleName: type(OrganizationConfigRuleNameSchema).and(
    type('unknown').describe('The name of your organization Config Custom Policy rule. '),
  ),
})

export type GetOrganizationCustomRulePolicyRequest =
  typeof GetOrganizationCustomRulePolicyRequestSchema.infer

export const ConfigurationItemListSchema = type(ConfigurationItemSchema).array()

export type ConfigurationItemList = typeof ConfigurationItemListSchema.infer

export const GetResourceConfigHistoryResponseSchema = type({
  'configurationItems?': type(ConfigurationItemListSchema).and(
    type('unknown').describe(
      'A list that contains the configuration history of one or more resources.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The string that you use in a subsequent request to get the next page of results in a paginated response.',
    ),
  ),
}).describe('The output for the <a>GetResourceConfigHistory</a> action.')

export type GetResourceConfigHistoryResponse = typeof GetResourceConfigHistoryResponseSchema.infer

export const LaterTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LaterTime = typeof LaterTimeSchema.infer

export const EarlierTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type EarlierTime = typeof EarlierTimeSchema.infer

export const ChronologicalOrderSchema = type("'Reverse' | 'Forward'")

export type ChronologicalOrder = typeof ChronologicalOrderSchema.infer

export const GetResourceConfigHistoryRequestSchema = type({
  resourceType: type(ResourceTypeSchema).and(type('unknown').describe('The resource type.')),
  resourceId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the resource (for example., <code>sg-xxxxxx</code>).'),
  ),
  'laterTime?': type(LaterTimeSchema).and(
    type('unknown').describe(
      'The time stamp that indicates a later time. If not specified, current time is taken.',
    ),
  ),
  'earlierTime?': type(EarlierTimeSchema).and(
    type('unknown').describe(
      'The time stamp that indicates an earlier time. If not specified, the action returns paginated results that contain configuration items that start when the first configuration item was recorded.',
    ),
  ),
  'chronologicalOrder?': type(ChronologicalOrderSchema).and(
    type('unknown').describe(
      'The chronological order for configuration items listed. By default, the results are listed in reverse chronological order.',
    ),
  ),
  'limit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of configuration items returned on each page. The default is 10. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
}).describe('The input for the <a>GetResourceConfigHistory</a> action.')

export type GetResourceConfigHistoryRequest = typeof GetResourceConfigHistoryRequestSchema.infer

export const InvalidTimeRangeExceptionSchema = type('unknown')

export type InvalidTimeRangeException = typeof InvalidTimeRangeExceptionSchema.infer

export const ResourceEvaluationStatusSchema = type("'IN_PROGRESS' | 'FAILED' | 'SUCCEEDED'")

export type ResourceEvaluationStatus = typeof ResourceEvaluationStatusSchema.infer

export const EvaluationStatusSchema = type({
  Status: type(ResourceEvaluationStatusSchema).and(
    type('unknown').describe(
      'The status of an execution. The valid values are In_Progress, Succeeded or Failed. ',
    ),
  ),
  'FailureReason?': type(StringWithCharLimit1024Schema).and(
    type('unknown').describe('An explanation for failed execution status.'),
  ),
}).describe('Returns status details of an evaluation.')

export type EvaluationStatus = typeof EvaluationStatusSchema.infer

export const EvaluationContextIdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type EvaluationContextIdentifier = typeof EvaluationContextIdentifierSchema.infer

export const EvaluationContextSchema = type({
  'EvaluationContextIdentifier?': type(EvaluationContextIdentifierSchema).and(
    type('unknown').describe('A unique EvaluationContextIdentifier ID for an EvaluationContext.'),
  ),
}).describe(
  'Use EvaluationContext to group independently initiated proactive resource evaluations. For example, CFN Stack. If you want to check just a resource definition, you do not need to provide evaluation context.',
)

export type EvaluationContext = typeof EvaluationContextSchema.infer

export const ResourceConfigurationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 51200 || ctx.mustBe('at most 51200 characters'))

export type ResourceConfiguration = typeof ResourceConfigurationSchema.infer

export const ResourceConfigurationSchemaTypeSchema = type("'CFN_RESOURCE_SCHEMA'")

export type ResourceConfigurationSchemaType = typeof ResourceConfigurationSchemaTypeSchema.infer

export const ResourceDetailsSchema = type({
  ResourceId: type(BaseResourceIdSchema).and(
    type('unknown').describe('A unique resource ID for an evaluation.'),
  ),
  ResourceType: type(StringWithCharLimit256Schema).and(
    type('unknown').describe('The type of resource being evaluated.'),
  ),
  ResourceConfiguration: type(ResourceConfigurationSchema).and(
    type('unknown').describe(
      'The resource definition to be evaluated as per the resource configuration schema type.',
    ),
  ),
  'ResourceConfigurationSchemaType?': type(ResourceConfigurationSchemaTypeSchema).and(
    type('unknown').describe(
      '<p>The schema type of the resource configuration.</p> <note> <p>You can find the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-schema.html">Resource type schema</a>, or <code>CFN_RESOURCE_SCHEMA</code>, in "<i>Amazon Web Services public extensions</i>" within the CloudFormation registry or with the following CLI commmand: <code>aws cloudformation describe-type --type-name "AWS::S3::Bucket" --type RESOURCE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry.html#registry-view">Managing extensions through the CloudFormation registry</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the CloudFormation User Guide.</p> </note>',
    ),
  ),
}).describe('Returns information about the resource being evaluated.')

export type ResourceDetails = typeof ResourceDetailsSchema.infer

export const GetResourceEvaluationSummaryResponseSchema = type({
  'ResourceEvaluationId?': type(ResourceEvaluationIdSchema).and(
    type('unknown').describe(
      'The unique <code>ResourceEvaluationId</code> of Amazon Web Services resource execution for which you want to retrieve the evaluation summary.',
    ),
  ),
  'EvaluationMode?': type(EvaluationModeSchema).and(
    type('unknown').describe(
      'Lists results of the mode that you requested to retrieve the resource evaluation summary. The valid values are Detective or Proactive.',
    ),
  ),
  'EvaluationStatus?': type(EvaluationStatusSchema).and(
    type('unknown').describe('Returns an <code>EvaluationStatus</code> object.'),
  ),
  'EvaluationStartTimestamp?': type(DateSchema).and(
    type('unknown').describe(
      'The start timestamp when Config rule starts evaluating compliance for the provided resource details.',
    ),
  ),
  'Compliance?': type(ComplianceTypeSchema).and(
    type('unknown').describe('The compliance status of the resource evaluation summary.'),
  ),
  'EvaluationContext?': type(EvaluationContextSchema).and(
    type('unknown').describe('Returns an <code>EvaluationContext</code> object.'),
  ),
  'ResourceDetails?': type(ResourceDetailsSchema).and(
    type('unknown').describe('Returns a <code>ResourceDetails</code> object.'),
  ),
})

export type GetResourceEvaluationSummaryResponse =
  typeof GetResourceEvaluationSummaryResponseSchema.infer

export const GetResourceEvaluationSummaryRequestSchema = type({
  ResourceEvaluationId: type(ResourceEvaluationIdSchema).and(
    type('unknown').describe(
      'The unique <code>ResourceEvaluationId</code> of Amazon Web Services resource execution for which you want to retrieve the evaluation summary.',
    ),
  ),
})

export type GetResourceEvaluationSummaryRequest =
  typeof GetResourceEvaluationSummaryRequestSchema.infer

export const QueryIdSchema = type('string')
  .and(/^\S+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type QueryId = typeof QueryIdSchema.infer

export const QueryArnSchema = type('string')
  .and(
    /^arn:aws[a-z\-]*:config:[a-z\-\d]+:\d+:stored-query\/[a-zA-Z0-9-_]+\/query-[a-zA-Z\d-_\/]+$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type QueryArn = typeof QueryArnSchema.infer

export const QueryDescriptionSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type QueryDescription = typeof QueryDescriptionSchema.infer

export const QueryExpressionSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type QueryExpression = typeof QueryExpressionSchema.infer

export const StoredQuerySchema = type({
  'QueryId?': type(QueryIdSchema).and(type('unknown').describe('The ID of the query.')),
  'QueryArn?': type(QueryArnSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the query. For example, arn:partition:service:region:account-id:resource-type/resource-name/resource-id.',
    ),
  ),
  QueryName: type(QueryNameSchema).and(type('unknown').describe('The name of the query.')),
  'Description?': type(QueryDescriptionSchema).and(
    type('unknown').describe('A unique description for the query.'),
  ),
  'Expression?': type(QueryExpressionSchema).and(
    type('unknown').describe(
      "The expression of the query. For example, <code>SELECT resourceId, resourceType, supplementaryConfiguration.BucketVersioningConfiguration.status WHERE resourceType = 'AWS::S3::Bucket' AND supplementaryConfiguration.BucketVersioningConfiguration.status = 'Off'.</code> ",
    ),
  ),
}).describe('Provides the details of a stored query.')

export type StoredQuery = typeof StoredQuerySchema.infer

export const GetStoredQueryResponseSchema = type({
  'StoredQuery?': type(StoredQuerySchema).and(
    type('unknown').describe('Returns a <code>StoredQuery</code> object.'),
  ),
})

export type GetStoredQueryResponse = typeof GetStoredQueryResponseSchema.infer

export const GetStoredQueryRequestSchema = type({
  QueryName: type(QueryNameSchema).and(type('unknown').describe('The name of the query.')),
})

export type GetStoredQueryRequest = typeof GetStoredQueryRequestSchema.infer

export const DiscoveredResourceIdentifierListSchema = type(
  AggregateResourceIdentifierSchema,
).array()

export type DiscoveredResourceIdentifierList = typeof DiscoveredResourceIdentifierListSchema.infer

export const ListAggregateDiscoveredResourcesResponseSchema = type({
  'ResourceIdentifiers?': type(DiscoveredResourceIdentifierListSchema).and(
    type('unknown').describe('Returns a list of <code>ResourceIdentifiers</code> objects.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type ListAggregateDiscoveredResourcesResponse =
  typeof ListAggregateDiscoveredResourcesResponseSchema.infer

export const ResourceFiltersSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The 12-digit source account ID.'),
  ),
  'ResourceId?': type(ResourceIdSchema).and(type('unknown').describe('The ID of the resource.')),
  'ResourceName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the resource.'),
  ),
  'Region?': type(AwsRegionSchema).and(type('unknown').describe('The source region.')),
}).describe('Filters the results by resource account ID, region, resource ID, and resource name.')

export type ResourceFilters = typeof ResourceFiltersSchema.infer

export const ListAggregateDiscoveredResourcesRequestSchema = type({
  ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
    type('unknown').describe('The name of the configuration aggregator. '),
  ),
  ResourceType: type(ResourceTypeSchema).and(
    type('unknown').describe('The type of resources that you want Config to list in the response.'),
  ),
  'Filters?': type(ResourceFiltersSchema).and(
    type('unknown').describe(
      'Filters the results based on the <code>ResourceFilters</code> object.',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of resource identifiers returned on each page. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type ListAggregateDiscoveredResourcesRequest =
  typeof ListAggregateDiscoveredResourcesRequestSchema.infer

export const ComplianceScoreSchema = type('string')

export type ComplianceScore = typeof ComplianceScoreSchema.infer

export const LastUpdatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastUpdatedTime = typeof LastUpdatedTimeSchema.infer

export const ConformancePackComplianceScoreSchema = type({
  'Score?': type(ComplianceScoreSchema).and(
    type('unknown').describe(
      'Compliance score for the conformance pack. Conformance packs with no evaluation results will have a compliance score of <code>INSUFFICIENT_DATA</code>.',
    ),
  ),
  'ConformancePackName?': type(ConformancePackNameSchema).and(
    type('unknown').describe('The name of the conformance pack.'),
  ),
  'LastUpdatedTime?': type(LastUpdatedTimeSchema).and(
    type('unknown').describe(
      'The time that the conformance pack compliance score was last updated.',
    ),
  ),
}).describe(
  'A compliance score is the percentage of the number of compliant rule-resource combinations in a conformance pack compared to the number of total possible rule-resource combinations in the conformance pack. This metric provides you with a high-level view of the compliance state of your conformance packs. You can use it to identify, investigate, and understand the level of compliance in your conformance packs.',
)

export type ConformancePackComplianceScore = typeof ConformancePackComplianceScoreSchema.infer

export const ConformancePackComplianceScoresSchema = type(
  ConformancePackComplianceScoreSchema,
).array()

export type ConformancePackComplianceScores = typeof ConformancePackComplianceScoresSchema.infer

export const ListConformancePackComplianceScoresResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string that you can use to get the next page of results in a paginated response.',
    ),
  ),
  ConformancePackComplianceScores: type(ConformancePackComplianceScoresSchema).and(
    type('unknown').describe('A list of <code>ConformancePackComplianceScore</code> objects.'),
  ),
})

export type ListConformancePackComplianceScoresResponse =
  typeof ListConformancePackComplianceScoresResponseSchema.infer

export const ConformancePackNameFilterSchema = type(type(ConformancePackNameSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type ConformancePackNameFilter = typeof ConformancePackNameFilterSchema.infer

export const ConformancePackComplianceScoresFiltersSchema = type({
  ConformancePackNames: type(ConformancePackNameFilterSchema).and(
    type('unknown').describe(
      'The names of the conformance packs whose compliance scores you want to include in the conformance pack compliance score result set. You can include up to 25 conformance packs in the <code>ConformancePackNames</code> array of strings, each with a character limit of 256 characters for the conformance pack name.',
    ),
  ),
}).describe('A list of filters to apply to the conformance pack compliance score result set. ')

export type ConformancePackComplianceScoresFilters =
  typeof ConformancePackComplianceScoresFiltersSchema.infer

export const SortOrderSchema = type("'ASCENDING' | 'DESCENDING'")

export type SortOrder = typeof SortOrderSchema.infer

export const SortBySchema = type("'SCORE'")

export type SortBy = typeof SortBySchema.infer

export const ListConformancePackComplianceScoresRequestSchema = type({
  'Filters?': type(ConformancePackComplianceScoresFiltersSchema).and(
    type('unknown').describe(
      'Filters the results based on the <code>ConformancePackComplianceScoresFilters</code>.',
    ),
  ),
  'SortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      '<p>Determines the order in which conformance pack compliance scores are sorted. Either in ascending or descending order.</p> <p>By default, conformance pack compliance scores are sorted in alphabetical order by name of the conformance pack. Conformance pack compliance scores are sorted in reverse alphabetical order if you enter <code>DESCENDING</code>.</p> <p>You can sort conformance pack compliance scores by the numerical value of the compliance score by entering <code>SCORE</code> in the <code>SortBy</code> action. When compliance scores are sorted by <code>SCORE</code>, conformance packs with a compliance score of <code>INSUFFICIENT_DATA</code> will be last when sorting by ascending order and first when sorting by descending order.</p>',
    ),
  ),
  'SortBy?': type(SortBySchema).and(
    type('unknown').describe(
      '<p>Sorts your conformance pack compliance scores in either ascending or descending order, depending on <code>SortOrder</code>.</p> <p>By default, conformance pack compliance scores are sorted in alphabetical order by name of the conformance pack. Enter <code>SCORE</code>, to sort conformance pack compliance scores by the numerical value of the compliance score.</p>',
    ),
  ),
  'Limit?': type(PageSizeLimitSchema).and(
    type('unknown').describe(
      'The maximum number of conformance pack compliance scores returned on each page.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string in a prior request that you can use to get the paginated response for the next set of conformance pack compliance scores.',
    ),
  ),
})

export type ListConformancePackComplianceScoresRequest =
  typeof ListConformancePackComplianceScoresRequestSchema.infer

export const ResourceDeletionTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ResourceDeletionTime = typeof ResourceDeletionTimeSchema.infer

export const ResourceIdentifierSchema = type({
  'resourceType?': type(ResourceTypeSchema).and(type('unknown').describe('The type of resource.')),
  'resourceId?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the resource (for example, <code>sg-xxxxxx</code>).'),
  ),
  'resourceName?': type(ResourceNameSchema).and(
    type('unknown').describe('The custom name of the resource (if available).'),
  ),
  'resourceDeletionTime?': type(ResourceDeletionTimeSchema).and(
    type('unknown').describe('The time that the resource was deleted.'),
  ),
}).describe(
  'The details that identify a resource that is discovered by Config, including the resource type, ID, and (if available) the custom resource name.',
)

export type ResourceIdentifier = typeof ResourceIdentifierSchema.infer

export const ResourceIdentifierListSchema = type(ResourceIdentifierSchema).array()

export type ResourceIdentifierList = typeof ResourceIdentifierListSchema.infer

export const ListDiscoveredResourcesResponseSchema = type({
  'resourceIdentifiers?': type(ResourceIdentifierListSchema).and(
    type('unknown').describe(
      'The details that identify a resource that is discovered by Config, including the resource type, ID, and (if available) the custom resource name.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The string that you use in a subsequent request to get the next page of results in a paginated response.',
    ),
  ),
}).describe('<p/>')

export type ListDiscoveredResourcesResponse = typeof ListDiscoveredResourcesResponseSchema.infer

export const ResourceIdListSchema = type(ResourceIdSchema).array()

export type ResourceIdList = typeof ResourceIdListSchema.infer

export const ListDiscoveredResourcesRequestSchema = type({
  resourceType: type(ResourceTypeSchema).and(
    type('unknown').describe('The type of resources that you want Config to list in the response.'),
  ),
  'resourceIds?': type(ResourceIdListSchema).and(
    type('unknown').describe(
      'The IDs of only those resources that you want Config to list in the response. If you do not specify this parameter, Config lists all resources of the specified type that it has discovered. You can list a minimum of 1 resourceID and a maximum of 20 resourceIds.',
    ),
  ),
  'resourceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The custom name of only those resources that you want Config to list in the response. If you do not specify this parameter, Config lists all resources of the specified type that it has discovered.',
    ),
  ),
  'limit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of resource identifiers returned on each page. The default is 100. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
    ),
  ),
  'includeDeletedResources?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether Config includes deleted resources in the results. By default, deleted resources are not included.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
}).describe('<p/>')

export type ListDiscoveredResourcesRequest = typeof ListDiscoveredResourcesRequestSchema.infer

export const ResourceEvaluationSchema = type({
  'ResourceEvaluationId?': type(ResourceEvaluationIdSchema).and(
    type('unknown').describe('The ResourceEvaluationId of a evaluation.'),
  ),
  'EvaluationMode?': type(EvaluationModeSchema).and(
    type('unknown').describe(
      'The mode of an evaluation. The valid values are Detective or Proactive.',
    ),
  ),
  'EvaluationStartTimestamp?': type(DateSchema).and(
    type('unknown').describe('The starting time of an execution.'),
  ),
}).describe('Returns details of a resource evaluation.')

export type ResourceEvaluation = typeof ResourceEvaluationSchema.infer

export const ResourceEvaluationsSchema = type(ResourceEvaluationSchema).array()

export type ResourceEvaluations = typeof ResourceEvaluationsSchema.infer

export const ListResourceEvaluationsResponseSchema = type({
  'ResourceEvaluations?': type(ResourceEvaluationsSchema).and(
    type('unknown').describe('Returns a <code>ResourceEvaluations</code> object.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type ListResourceEvaluationsResponse = typeof ListResourceEvaluationsResponseSchema.infer

export const TimeWindowSchema = type({
  'StartTime?': type(DateSchema).and(type('unknown').describe('The start time of an execution.')),
  'EndTime?': type(DateSchema).and(
    type('unknown').describe(
      'The end time of an execution. The end time must be after the start date.',
    ),
  ),
}).describe('Filters evaluation results based on start and end times.')

export type TimeWindow = typeof TimeWindowSchema.infer

export const ResourceEvaluationFiltersSchema = type({
  'EvaluationMode?': type(EvaluationModeSchema).and(
    type('unknown').describe(
      'Filters all resource evaluations results based on an evaluation mode. the valid value for this API is <code>Proactive</code>.',
    ),
  ),
  'TimeWindow?': type(TimeWindowSchema).and(
    type('unknown').describe('Returns a <code>TimeWindow</code> object.'),
  ),
  'EvaluationContextIdentifier?': type(EvaluationContextIdentifierSchema).and(
    type('unknown').describe(
      'Filters evaluations for a given infrastructure deployment. For example: CFN Stack.',
    ),
  ),
}).describe('Returns details of a resource evaluation based on the selected filter.')

export type ResourceEvaluationFilters = typeof ResourceEvaluationFiltersSchema.infer

export const ListResourceEvaluationsPageItemLimitSchema = type(
  'number.integer >= 0 & number.integer <= 100',
)

export type ListResourceEvaluationsPageItemLimit =
  typeof ListResourceEvaluationsPageItemLimitSchema.infer

export const ListResourceEvaluationsRequestSchema = type({
  'Filters?': type(ResourceEvaluationFiltersSchema).and(
    type('unknown').describe('Returns a <code>ResourceEvaluationFilters</code> object.'),
  ),
  'Limit?': type(ListResourceEvaluationsPageItemLimitSchema).and(
    type('unknown').describe(
      'The maximum number of evaluations returned on each page. The default is 10. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
    ),
  ),
})

export type ListResourceEvaluationsRequest = typeof ListResourceEvaluationsRequestSchema.infer

export const StoredQueryMetadataSchema = type({
  QueryId: type(QueryIdSchema).and(type('unknown').describe('The ID of the query. ')),
  QueryArn: type(QueryArnSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the query. For example, arn:partition:service:region:account-id:resource-type/resource-name/resource-id.',
    ),
  ),
  QueryName: type(QueryNameSchema).and(type('unknown').describe('The name of the query.')),
  'Description?': type(QueryDescriptionSchema).and(
    type('unknown').describe('A unique description for the query.'),
  ),
}).describe('Returns details of a specific query. ')

export type StoredQueryMetadata = typeof StoredQueryMetadataSchema.infer

export const StoredQueryMetadataListSchema = type(StoredQueryMetadataSchema).array()

export type StoredQueryMetadataList = typeof StoredQueryMetadataListSchema.infer

export const ListStoredQueriesResponseSchema = type({
  'StoredQueryMetadata?': type(StoredQueryMetadataListSchema).and(
    type('unknown').describe('A list of <code>StoredQueryMetadata</code> objects.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>. ",
    ),
  ),
})

export type ListStoredQueriesResponse = typeof ListStoredQueriesResponseSchema.infer

export const ListStoredQueriesRequestSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The nextToken string returned in a previous request that you use to request the next page of results in a paginated response.',
    ),
  ),
  'MaxResults?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of results to be returned with a single call.'),
  ),
})

export type ListStoredQueriesRequest = typeof ListStoredQueriesRequestSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'Key?': type(TagKeySchema).and(
    type('unknown').describe(
      'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values.',
    ),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key).',
    ),
  ),
}).describe(
  'The tags for the resource. The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagList = typeof TagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags for the resource.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the supported resources are <code>ConfigRule</code>, <code>ConfigurationAggregator</code> and <code>AggregatorAuthorization</code>.',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of tags returned on each page. The limit maximum is 50. You cannot specify a number greater than 50. If you specify 0, Config uses the default. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutAggregationAuthorizationResponseSchema = type({
  'AggregationAuthorization?': type(AggregationAuthorizationSchema).and(
    type('unknown').describe('Returns an AggregationAuthorization object. '),
  ),
})

export type PutAggregationAuthorizationResponse =
  typeof PutAggregationAuthorizationResponseSchema.infer

export const TagsListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagsList = typeof TagsListSchema.infer

export const PutAggregationAuthorizationRequestSchema = type({
  AuthorizedAccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The 12-digit account ID of the account authorized to aggregate data.',
    ),
  ),
  AuthorizedAwsRegion: type(AwsRegionSchema).and(
    type('unknown').describe('The region authorized to collect aggregated data.'),
  ),
  'Tags?': type(TagsListSchema).and(type('unknown').describe('An array of tag object.')),
})

export type PutAggregationAuthorizationRequest =
  typeof PutAggregationAuthorizationRequestSchema.infer

export const PutConfigRuleRequestSchema = type({
  ConfigRule: type(ConfigRuleSchema).and(
    type('unknown').describe('The rule that you want to add to your account.'),
  ),
  'Tags?': type(TagsListSchema).and(type('unknown').describe('An array of tag object.')),
})

export type PutConfigRuleRequest = typeof PutConfigRuleRequestSchema.infer

export const MaxNumberOfConfigRulesExceededExceptionSchema = type('unknown')

export type MaxNumberOfConfigRulesExceededException =
  typeof MaxNumberOfConfigRulesExceededExceptionSchema.infer

export const PutConfigurationAggregatorResponseSchema = type({
  'ConfigurationAggregator?': type(ConfigurationAggregatorSchema).and(
    type('unknown').describe('Returns a ConfigurationAggregator object.'),
  ),
})

export type PutConfigurationAggregatorResponse =
  typeof PutConfigurationAggregatorResponseSchema.infer

export const PutConfigurationAggregatorRequestSchema = type({
  ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
    type('unknown').describe('The name of the configuration aggregator.'),
  ),
  'AccountAggregationSources?': type(AccountAggregationSourceListSchema).and(
    type('unknown').describe('A list of AccountAggregationSource object. '),
  ),
  'OrganizationAggregationSource?': type(OrganizationAggregationSourceSchema).and(
    type('unknown').describe('An OrganizationAggregationSource object.'),
  ),
  'Tags?': type(TagsListSchema).and(type('unknown').describe('An array of tag object.')),
})

export type PutConfigurationAggregatorRequest = typeof PutConfigurationAggregatorRequestSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const InvalidRoleExceptionSchema = type('unknown')

export type InvalidRoleException = typeof InvalidRoleExceptionSchema.infer

export const NoAvailableOrganizationExceptionSchema = type('unknown')

export type NoAvailableOrganizationException = typeof NoAvailableOrganizationExceptionSchema.infer

export const OrganizationAllFeaturesNotEnabledExceptionSchema = type('unknown')

export type OrganizationAllFeaturesNotEnabledException =
  typeof OrganizationAllFeaturesNotEnabledExceptionSchema.infer

export const PutConfigurationRecorderRequestSchema = type({
  ConfigurationRecorder: type(ConfigurationRecorderSchema).and(
    type('unknown').describe(
      'The configuration recorder object that records each configuration change made to the resources.',
    ),
  ),
}).describe('The input for the <a>PutConfigurationRecorder</a> action.')

export type PutConfigurationRecorderRequest = typeof PutConfigurationRecorderRequestSchema.infer

export const MaxNumberOfConfigurationRecordersExceededExceptionSchema = type('unknown')

export type MaxNumberOfConfigurationRecordersExceededException =
  typeof MaxNumberOfConfigurationRecordersExceededExceptionSchema.infer

export const InvalidConfigurationRecorderNameExceptionSchema = type('unknown')

export type InvalidConfigurationRecorderNameException =
  typeof InvalidConfigurationRecorderNameExceptionSchema.infer

export const InvalidRecordingGroupExceptionSchema = type('unknown')

export type InvalidRecordingGroupException = typeof InvalidRecordingGroupExceptionSchema.infer

export const PutConformancePackResponseSchema = type({
  'ConformancePackArn?': type(ConformancePackArnSchema).and(
    type('unknown').describe('ARN of the conformance pack.'),
  ),
})

export type PutConformancePackResponse = typeof PutConformancePackResponseSchema.infer

export const TemplateS3UriSchema = type('string')
  .and(/s3:\/\/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type TemplateS3Uri = typeof TemplateS3UriSchema.infer

export const TemplateBodySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 51200 || ctx.mustBe('at most 51200 characters'))

export type TemplateBody = typeof TemplateBodySchema.infer

export const PutConformancePackRequestSchema = type({
  ConformancePackName: type(ConformancePackNameSchema).and(
    type('unknown').describe('The unique name of the conformance pack you want to deploy.'),
  ),
  'TemplateS3Uri?': type(TemplateS3UriSchema).and(
    type('unknown').describe(
      '<p>The location of the file containing the template body (<code>s3://bucketname/prefix</code>). The uri must point to a conformance pack template (max size: 300 KB) that is located in an Amazon S3 bucket in the same Region as the conformance pack. </p> <note> <p>You must have access to read Amazon S3 bucket.</p> </note>',
    ),
  ),
  'TemplateBody?': type(TemplateBodySchema).and(
    type('unknown').describe(
      '<p>A string containing the full conformance pack template body. The structure containing the template body has a minimum length of 1 byte and a maximum length of 51,200 bytes.</p> <note> <p>You can use a YAML template with two resource types: Config rule (<code>AWS::Config::ConfigRule</code>) and remediation action (<code>AWS::Config::RemediationConfiguration</code>).</p> </note>',
    ),
  ),
  'DeliveryS3Bucket?': type(DeliveryS3BucketSchema).and(
    type('unknown').describe(
      '<p>The name of the Amazon S3 bucket where Config stores conformance pack templates.</p> <note> <p>This field is optional.</p> </note>',
    ),
  ),
  'DeliveryS3KeyPrefix?': type(DeliveryS3KeyPrefixSchema).and(
    type('unknown').describe(
      '<p>The prefix for the Amazon S3 bucket. </p> <note> <p>This field is optional.</p> </note>',
    ),
  ),
  'ConformancePackInputParameters?': type(ConformancePackInputParametersSchema).and(
    type('unknown').describe('A list of <code>ConformancePackInputParameter</code> objects.'),
  ),
  'TemplateSSMDocumentDetails?': type(TemplateSSMDocumentDetailsSchema).and(
    type('unknown').describe(
      'An object of type <code>TemplateSSMDocumentDetails</code>, which contains the name or the Amazon Resource Name (ARN) of the Amazon Web Services Systems Manager document (SSM document) and the version of the SSM document that is used to create a conformance pack.',
    ),
  ),
})

export type PutConformancePackRequest = typeof PutConformancePackRequestSchema.infer

export const ConformancePackTemplateValidationExceptionSchema = type('unknown')

export type ConformancePackTemplateValidationException =
  typeof ConformancePackTemplateValidationExceptionSchema.infer

export const MaxNumberOfConformancePacksExceededExceptionSchema = type('unknown')

export type MaxNumberOfConformancePacksExceededException =
  typeof MaxNumberOfConformancePacksExceededExceptionSchema.infer

export const PutDeliveryChannelRequestSchema = type({
  DeliveryChannel: type(DeliveryChannelSchema).and(
    type('unknown').describe(
      'The configuration delivery channel object that delivers the configuration information to an Amazon S3 bucket and to an Amazon SNS topic.',
    ),
  ),
}).describe('The input for the <a>PutDeliveryChannel</a> action.')

export type PutDeliveryChannelRequest = typeof PutDeliveryChannelRequestSchema.infer

export const MaxNumberOfDeliveryChannelsExceededExceptionSchema = type('unknown')

export type MaxNumberOfDeliveryChannelsExceededException =
  typeof MaxNumberOfDeliveryChannelsExceededExceptionSchema.infer

export const InvalidDeliveryChannelNameExceptionSchema = type('unknown')

export type InvalidDeliveryChannelNameException =
  typeof InvalidDeliveryChannelNameExceptionSchema.infer

export const NoSuchBucketExceptionSchema = type('unknown')

export type NoSuchBucketException = typeof NoSuchBucketExceptionSchema.infer

export const InvalidS3KeyPrefixExceptionSchema = type('unknown')

export type InvalidS3KeyPrefixException = typeof InvalidS3KeyPrefixExceptionSchema.infer

export const InvalidS3KmsKeyArnExceptionSchema = type('unknown')

export type InvalidS3KmsKeyArnException = typeof InvalidS3KmsKeyArnExceptionSchema.infer

export const InvalidSNSTopicARNExceptionSchema = type('unknown')

export type InvalidSNSTopicARNException = typeof InvalidSNSTopicARNExceptionSchema.infer

export const InsufficientDeliveryPolicyExceptionSchema = type('unknown')

export type InsufficientDeliveryPolicyException =
  typeof InsufficientDeliveryPolicyExceptionSchema.infer

export const OrderingTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type OrderingTimestamp = typeof OrderingTimestampSchema.infer

export const EvaluationSchema = type({
  ComplianceResourceType: type(StringWithCharLimit256Schema).and(
    type('unknown').describe('The type of Amazon Web Services resource that was evaluated.'),
  ),
  ComplianceResourceId: type(BaseResourceIdSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services resource that was evaluated.'),
  ),
  ComplianceType: type(ComplianceTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the Amazon Web Services resource complies with the Config rule that it was evaluated against.</p> <p>For the <code>Evaluation</code> data type, Config supports only the <code>COMPLIANT</code>, <code>NON_COMPLIANT</code>, and <code>NOT_APPLICABLE</code> values. Config does not support the <code>INSUFFICIENT_DATA</code> value for this data type.</p> <p>Similarly, Config does not accept <code>INSUFFICIENT_DATA</code> as the value for <code>ComplianceType</code> from a <code>PutEvaluations</code> request. For example, an Lambda function for a custom Config rule cannot pass an <code>INSUFFICIENT_DATA</code> value to Config.</p>',
    ),
  ),
  'Annotation?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'Supplementary information about how the evaluation determined the compliance.',
    ),
  ),
  OrderingTimestamp: type(OrderingTimestampSchema).and(
    type('unknown').describe(
      'The time of the event in Config that triggered the evaluation. For event-based evaluations, the time indicates when Config created the configuration item that triggered the evaluation. For periodic evaluations, the time indicates when Config triggered the evaluation at the frequency that you specified (for example, every 24 hours).',
    ),
  ),
}).describe(
  'Identifies an Amazon Web Services resource and indicates whether it complies with the Config rule that it was evaluated against.',
)

export type Evaluation = typeof EvaluationSchema.infer

export const EvaluationsSchema = type(type(EvaluationSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type Evaluations = typeof EvaluationsSchema.infer

export const PutEvaluationsResponseSchema = type({
  'FailedEvaluations?': type(EvaluationsSchema).and(
    type('unknown').describe('Requests that failed because of a client or server error.'),
  ),
}).describe('<p/>')

export type PutEvaluationsResponse = typeof PutEvaluationsResponseSchema.infer

export const PutEvaluationsRequestSchema = type({
  'Evaluations?': type(EvaluationsSchema).and(
    type('unknown').describe(
      'The assessments that the Lambda function performs. Each evaluation identifies an Amazon Web Services resource and indicates whether it complies with the Config rule that invokes the Lambda function.',
    ),
  ),
  ResultToken: type(StringSchema).and(
    type('unknown').describe(
      'An encrypted token that associates an evaluation with an Config rule. Identifies the rule and the event that triggered the evaluation.',
    ),
  ),
  'TestMode?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Use this parameter to specify a test run for <code>PutEvaluations</code>. You can verify whether your Lambda function will deliver evaluation results to Config. No updates occur to your existing evaluations, and evaluation results are not sent to Config.</p> <note> <p>When <code>TestMode</code> is <code>true</code>, <code>PutEvaluations</code> doesn't require a valid value for the <code>ResultToken</code> parameter, but the value cannot be null.</p> </note>",
    ),
  ),
}).describe('<p/>')

export type PutEvaluationsRequest = typeof PutEvaluationsRequestSchema.infer

export const InvalidResultTokenExceptionSchema = type('unknown')

export type InvalidResultTokenException = typeof InvalidResultTokenExceptionSchema.infer

export const PutExternalEvaluationResponseSchema = type({})

export type PutExternalEvaluationResponse = typeof PutExternalEvaluationResponseSchema.infer

export const ExternalEvaluationSchema = type({
  ComplianceResourceType: type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'The evaluated compliance resource type. Config accepts <code>AWS::::Account</code> resource type.',
    ),
  ),
  ComplianceResourceId: type(BaseResourceIdSchema).and(
    type('unknown').describe(
      'The evaluated compliance resource ID. Config accepts only Amazon Web Services account ID.',
    ),
  ),
  ComplianceType: type(ComplianceTypeSchema).and(
    type('unknown').describe(
      'The compliance of the Amazon Web Services resource. The valid values are <code>COMPLIANT, NON_COMPLIANT, </code> and <code>NOT_APPLICABLE</code>.',
    ),
  ),
  'Annotation?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'Supplementary information about the reason of compliance. For example, this task was completed on a specific date.',
    ),
  ),
  OrderingTimestamp: type(OrderingTimestampSchema).and(
    type('unknown').describe('The time when the compliance was recorded. '),
  ),
}).describe(
  'Identifies an Amazon Web Services resource and indicates whether it complies with the Config rule that it was evaluated against.',
)

export type ExternalEvaluation = typeof ExternalEvaluationSchema.infer

export const PutExternalEvaluationRequestSchema = type({
  ConfigRuleName: type(ConfigRuleNameSchema).and(
    type('unknown').describe('The name of the Config rule.'),
  ),
  ExternalEvaluation: type(ExternalEvaluationSchema).and(
    type('unknown').describe(
      'An <code>ExternalEvaluation</code> object that provides details about compliance.',
    ),
  ),
})

export type PutExternalEvaluationRequest = typeof PutExternalEvaluationRequestSchema.infer

export const PutOrganizationConfigRuleResponseSchema = type({
  'OrganizationConfigRuleArn?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of an organization Config rule.'),
  ),
})

export type PutOrganizationConfigRuleResponse = typeof PutOrganizationConfigRuleResponseSchema.infer

export const OrganizationCustomPolicyRuleMetadataSchema = type({
  'Description?': type(StringWithCharLimit256Min0Schema).and(
    type('unknown').describe(
      'The description that you provide for your organization Config Custom Policy rule.',
    ),
  ),
  'OrganizationConfigRuleTriggerTypes?': type(OrganizationConfigRuleTriggerTypeNoSNsSchema).and(
    type('unknown').describe(
      '<p>The type of notification that initiates Config to run an evaluation for a rule. For Config Custom Policy rules, Config supports change-initiated notification types:</p> <ul> <li> <p> <code>ConfigurationItemChangeNotification</code> - Initiates an evaluation when Config delivers a configuration item as a result of a resource change.</p> </li> <li> <p> <code>OversizedConfigurationItemChangeNotification</code> - Initiates an evaluation when Config delivers an oversized configuration item. Config may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.</p> </li> </ul>',
    ),
  ),
  'InputParameters?': type(StringWithCharLimit2048Schema).and(
    type('unknown').describe(
      'A string, in JSON format, that is passed to your organization Config Custom Policy rule.',
    ),
  ),
  'MaximumExecutionFrequency?': type(MaximumExecutionFrequencySchema).and(
    type('unknown').describe(
      'The maximum frequency with which Config runs evaluations for a rule. Your Config Custom Policy rule is triggered when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.',
    ),
  ),
  'ResourceTypesScope?': type(ResourceTypesScopeSchema).and(
    type('unknown').describe('The type of the Amazon Web Services resource that was evaluated.'),
  ),
  'ResourceIdScope?': type(StringWithCharLimit768Schema).and(
    type('unknown').describe('The ID of the Amazon Web Services resource that was evaluated.'),
  ),
  'TagKeyScope?': type(StringWithCharLimit128Schema).and(
    type('unknown').describe(
      'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values.',
    ),
  ),
  'TagValueScope?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe(
      'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key).',
    ),
  ),
  PolicyRuntime: type(PolicyRuntimeSchema).and(
    type('unknown').describe(
      'The runtime system for your organization Config Custom Policy rules. Guard is a policy-as-code language that allows you to write policies that are enforced by Config Custom Policy rules. For more information about Guard, see the <a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>.',
    ),
  ),
  PolicyText: type(PolicyTextSchema).and(
    type('unknown').describe(
      'The policy definition containing the logic for your organization Config Custom Policy rule.',
    ),
  ),
  'DebugLogDeliveryAccounts?': type(DebugLogDeliveryAccountsSchema).and(
    type('unknown').describe(
      'A list of accounts that you can enable debug logging for your organization Config Custom Policy rule. List is null when debug logging is enabled for all accounts.',
    ),
  ),
}).describe(
  "An object that specifies metadata for your organization's Config Custom Policy rule. The metadata includes the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata, such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that initiate Config to evaluate Amazon Web Services resources against a rule.",
)

export type OrganizationCustomPolicyRuleMetadata =
  typeof OrganizationCustomPolicyRuleMetadataSchema.infer

export const PutOrganizationConfigRuleRequestSchema = type({
  OrganizationConfigRuleName: type(OrganizationConfigRuleNameSchema).and(
    type('unknown').describe('The name that you assign to an organization Config rule.'),
  ),
  'OrganizationManagedRuleMetadata?': type(OrganizationManagedRuleMetadataSchema).and(
    type('unknown').describe(
      'An <code>OrganizationManagedRuleMetadata</code> object. This object specifies organization managed rule metadata such as resource type and ID of Amazon Web Services resource along with the rule identifier. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
    ),
  ),
  'OrganizationCustomRuleMetadata?': type(OrganizationCustomRuleMetadataSchema).and(
    type('unknown').describe(
      'An <code>OrganizationCustomRuleMetadata</code> object. This object specifies organization custom rule metadata such as resource type, resource ID of Amazon Web Services resource, Lambda function ARN, and organization trigger types that trigger Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
    ),
  ),
  'ExcludedAccounts?': type(ExcludedAccountsSchema).and(
    type('unknown').describe(
      'A comma-separated list of accounts that you want to exclude from an organization Config rule.',
    ),
  ),
  'OrganizationCustomPolicyRuleMetadata?': type(OrganizationCustomPolicyRuleMetadataSchema).and(
    type('unknown').describe(
      "An <code>OrganizationCustomPolicyRuleMetadata</code> object. This object specifies metadata for your organization's Config Custom Policy rule. The metadata includes the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata, such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that initiate Config to evaluate Amazon Web Services resources against a rule.",
    ),
  ),
})

export type PutOrganizationConfigRuleRequest = typeof PutOrganizationConfigRuleRequestSchema.infer

export const MaxNumberOfOrganizationConfigRulesExceededExceptionSchema = type('unknown')

export type MaxNumberOfOrganizationConfigRulesExceededException =
  typeof MaxNumberOfOrganizationConfigRulesExceededExceptionSchema.infer

export const PutOrganizationConformancePackResponseSchema = type({
  'OrganizationConformancePackArn?': type(StringWithCharLimit256Schema).and(
    type('unknown').describe('ARN of the organization conformance pack.'),
  ),
})

export type PutOrganizationConformancePackResponse =
  typeof PutOrganizationConformancePackResponseSchema.infer

export const PutOrganizationConformancePackRequestSchema = type({
  OrganizationConformancePackName: type(OrganizationConformancePackNameSchema).and(
    type('unknown').describe('Name of the organization conformance pack you want to create.'),
  ),
  'TemplateS3Uri?': type(TemplateS3UriSchema).and(
    type('unknown').describe(
      '<p>Location of file containing the template body. The uri must point to the conformance pack template (max size: 300 KB).</p> <note> <p>You must have access to read Amazon S3 bucket.</p> </note>',
    ),
  ),
  'TemplateBody?': type(TemplateBodySchema).and(
    type('unknown').describe(
      'A string containing full conformance pack template body. Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes.',
    ),
  ),
  'DeliveryS3Bucket?': type(DeliveryS3BucketSchema).and(
    type('unknown').describe(
      '<p>The name of the Amazon S3 bucket where Config stores conformance pack templates.</p> <note> <p>This field is optional. If used, it must be prefixed with <code>awsconfigconforms</code>.</p> </note>',
    ),
  ),
  'DeliveryS3KeyPrefix?': type(DeliveryS3KeyPrefixSchema).and(
    type('unknown').describe(
      '<p>The prefix for the Amazon S3 bucket.</p> <note> <p>This field is optional.</p> </note>',
    ),
  ),
  'ConformancePackInputParameters?': type(ConformancePackInputParametersSchema).and(
    type('unknown').describe('A list of <code>ConformancePackInputParameter</code> objects.'),
  ),
  'ExcludedAccounts?': type(ExcludedAccountsSchema).and(
    type('unknown').describe(
      'A list of Amazon Web Services accounts to be excluded from an organization conformance pack while deploying a conformance pack.',
    ),
  ),
})

export type PutOrganizationConformancePackRequest =
  typeof PutOrganizationConformancePackRequestSchema.infer

export const MaxNumberOfOrganizationConformancePacksExceededExceptionSchema = type('unknown')

export type MaxNumberOfOrganizationConformancePacksExceededException =
  typeof MaxNumberOfOrganizationConformancePacksExceededExceptionSchema.infer

export const OrganizationConformancePackTemplateValidationExceptionSchema = type('unknown')

export type OrganizationConformancePackTemplateValidationException =
  typeof OrganizationConformancePackTemplateValidationExceptionSchema.infer

export const FailedRemediationBatchSchema = type({
  'FailureMessage?': type(StringSchema).and(
    type('unknown').describe(
      'Returns a failure message. For example, the resource is already compliant.',
    ),
  ),
  'FailedItems?': type(RemediationConfigurationsSchema).and(
    type('unknown').describe('Returns remediation configurations of the failed items.'),
  ),
}).describe('List of each of the failed remediations with specific reasons.')

export type FailedRemediationBatch = typeof FailedRemediationBatchSchema.infer

export const FailedRemediationBatchesSchema = type(FailedRemediationBatchSchema).array()

export type FailedRemediationBatches = typeof FailedRemediationBatchesSchema.infer

export const PutRemediationConfigurationsResponseSchema = type({
  'FailedBatches?': type(FailedRemediationBatchesSchema).and(
    type('unknown').describe('Returns a list of failed remediation batch objects.'),
  ),
})

export type PutRemediationConfigurationsResponse =
  typeof PutRemediationConfigurationsResponseSchema.infer

export const PutRemediationConfigurationsRequestSchema = type({
  RemediationConfigurations: type(RemediationConfigurationsSchema).and(
    type('unknown').describe('A list of remediation configuration objects.'),
  ),
})

export type PutRemediationConfigurationsRequest =
  typeof PutRemediationConfigurationsRequestSchema.infer

export const FailedRemediationExceptionBatchSchema = type({
  'FailureMessage?': type(StringSchema).and(
    type('unknown').describe(
      'Returns a failure message. For example, the auto-remediation has failed.',
    ),
  ),
  'FailedItems?': type(RemediationExceptionsSchema).and(
    type('unknown').describe(
      'Returns remediation exception resource key object of the failed items.',
    ),
  ),
}).describe('List of each of the failed remediation exceptions with specific reasons.')

export type FailedRemediationExceptionBatch = typeof FailedRemediationExceptionBatchSchema.infer

export const FailedRemediationExceptionBatchesSchema = type(
  FailedRemediationExceptionBatchSchema,
).array()

export type FailedRemediationExceptionBatches = typeof FailedRemediationExceptionBatchesSchema.infer

export const PutRemediationExceptionsResponseSchema = type({
  'FailedBatches?': type(FailedRemediationExceptionBatchesSchema).and(
    type('unknown').describe(
      'Returns a list of failed remediation exceptions batch objects. Each object in the batch consists of a list of failed items and failure messages.',
    ),
  ),
})

export type PutRemediationExceptionsResponse = typeof PutRemediationExceptionsResponseSchema.infer

export const PutRemediationExceptionsRequestSchema = type({
  ConfigRuleName: type(ConfigRuleNameSchema).and(
    type('unknown').describe(
      'The name of the Config rule for which you want to create remediation exception.',
    ),
  ),
  ResourceKeys: type(RemediationExceptionResourceKeysSchema).and(
    type('unknown').describe(
      'An exception list of resource exception keys to be processed with the current request. Config adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource keys. ',
    ),
  ),
  'Message?': type(StringWithCharLimit1024Schema).and(
    type('unknown').describe('The message contains an explanation of the exception.'),
  ),
  'ExpirationTime?': type(DateSchema).and(
    type('unknown').describe('The exception is automatically deleted after the expiration date.'),
  ),
})

export type PutRemediationExceptionsRequest = typeof PutRemediationExceptionsRequestSchema.infer

export const SchemaVersionIdSchema = type('string')
  .and(/[A-Za-z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SchemaVersionId = typeof SchemaVersionIdSchema.infer

export const PutResourceConfigRequestSchema = type({
  ResourceType: type(ResourceTypeStringSchema).and(
    type('unknown').describe(
      '<p>The type of the resource. The custom resource type must be registered with CloudFormation. </p> <note> <p>You cannot use the organization names “amzn”, “amazon”, “alexa”, “custom” with custom resource types. It is the first part of the ResourceType up to the first ::.</p> </note>',
    ),
  ),
  SchemaVersionId: type(SchemaVersionIdSchema).and(
    type('unknown').describe(
      'Version of the schema registered for the ResourceType in CloudFormation.',
    ),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('Unique identifier of the resource.'),
  ),
  'ResourceName?': type(ResourceNameSchema).and(type('unknown').describe('Name of the resource.')),
  Configuration: type(ConfigurationSchema).and(
    type('unknown').describe(
      '<p>The configuration object of the resource in valid JSON format. It must match the schema registered with CloudFormation.</p> <note> <p>The configuration JSON must not exceed 64 KB.</p> </note>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>Tags associated with the resource.</p> <note> <p>This field is not to be confused with the Amazon Web Services-wide tag feature for Amazon Web Services resources. Tags for <code>PutResourceConfig</code> are tags that you supply for the configuration items of your custom resources.</p> </note>',
    ),
  ),
})

export type PutResourceConfigRequest = typeof PutResourceConfigRequestSchema.infer

export const MaxActiveResourcesExceededExceptionSchema = type('unknown')

export type MaxActiveResourcesExceededException =
  typeof MaxActiveResourcesExceededExceptionSchema.infer

export const PutRetentionConfigurationResponseSchema = type({
  'RetentionConfiguration?': type(RetentionConfigurationSchema).and(
    type('unknown').describe('Returns a retention configuration object.'),
  ),
})

export type PutRetentionConfigurationResponse = typeof PutRetentionConfigurationResponseSchema.infer

export const PutRetentionConfigurationRequestSchema = type({
  RetentionPeriodInDays: type(RetentionPeriodInDaysSchema).and(
    type('unknown').describe(
      '<p>Number of days Config stores your historical information.</p> <note> <p>Currently, only applicable to the configuration item history.</p> </note>',
    ),
  ),
})

export type PutRetentionConfigurationRequest = typeof PutRetentionConfigurationRequestSchema.infer

export const MaxNumberOfRetentionConfigurationsExceededExceptionSchema = type('unknown')

export type MaxNumberOfRetentionConfigurationsExceededException =
  typeof MaxNumberOfRetentionConfigurationsExceededExceptionSchema.infer

export const PutStoredQueryResponseSchema = type({
  'QueryArn?': type(QueryArnSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the query. For example, arn:partition:service:region:account-id:resource-type/resource-name/resource-id.',
    ),
  ),
})

export type PutStoredQueryResponse = typeof PutStoredQueryResponseSchema.infer

export const PutStoredQueryRequestSchema = type({
  StoredQuery: type(StoredQuerySchema).and(
    type('unknown').describe(
      '<p>A list of <code>StoredQuery</code> objects. The mandatory fields are <code>QueryName</code> and <code>Expression</code>.</p> <note> <p>When you are creating a query, you must provide a query name and an expression. When you are updating a query, you must provide a query name but updating the description is optional.</p> </note>',
    ),
  ),
  'Tags?': type(TagsListSchema).and(
    type('unknown').describe('A list of <code>Tags</code> object.'),
  ),
})

export type PutStoredQueryRequest = typeof PutStoredQueryRequestSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const ResourceConcurrentModificationExceptionSchema = type('unknown')

export type ResourceConcurrentModificationException =
  typeof ResourceConcurrentModificationExceptionSchema.infer

export const ResultsSchema = type(StringSchema).array()

export type Results = typeof ResultsSchema.infer

export const FieldNameSchema = type('string')

export type FieldName = typeof FieldNameSchema.infer

export const FieldInfoSchema = type({
  'Name?': type(FieldNameSchema).and(type('unknown').describe('Name of the field.')),
}).describe('Details about the fields such as name of the field.')

export type FieldInfo = typeof FieldInfoSchema.infer

export const FieldInfoListSchema = type(FieldInfoSchema).array()

export type FieldInfoList = typeof FieldInfoListSchema.infer

export const QueryInfoSchema = type({
  'SelectFields?': type(FieldInfoListSchema).and(
    type('unknown').describe('Returns a <code>FieldInfo</code> object.'),
  ),
}).describe('Details about the query.')

export type QueryInfo = typeof QueryInfoSchema.infer

export const SelectAggregateResourceConfigResponseSchema = type({
  'Results?': type(ResultsSchema).and(
    type('unknown').describe('Returns the results for the SQL query.'),
  ),
  'QueryInfo?': QueryInfoSchema,
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The nextToken string returned in a previous request that you use to request the next page of results in a paginated response. ',
    ),
  ),
})

export type SelectAggregateResourceConfigResponse =
  typeof SelectAggregateResourceConfigResponseSchema.infer

export const ExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type Expression = typeof ExpressionSchema.infer

export const SelectAggregateResourceConfigRequestSchema = type({
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('The SQL query SELECT command. '),
  ),
  ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
    type('unknown').describe('The name of the configuration aggregator.'),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of query results returned on each page. '),
  ),
  'MaxResults?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of query results returned on each page. Config also allows the Limit request parameter.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The nextToken string returned in a previous request that you use to request the next page of results in a paginated response. ',
    ),
  ),
})

export type SelectAggregateResourceConfigRequest =
  typeof SelectAggregateResourceConfigRequestSchema.infer

export const InvalidExpressionExceptionSchema = type('unknown')

export type InvalidExpressionException = typeof InvalidExpressionExceptionSchema.infer

export const SelectResourceConfigResponseSchema = type({
  'Results?': type(ResultsSchema).and(
    type('unknown').describe('Returns the results for the SQL query.'),
  ),
  'QueryInfo?': type(QueryInfoSchema).and(
    type('unknown').describe('Returns the <code>QueryInfo</code> object.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response. ',
    ),
  ),
})

export type SelectResourceConfigResponse = typeof SelectResourceConfigResponseSchema.infer

export const SelectResourceConfigRequestSchema = type({
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('The SQL query <code>SELECT</code> command.'),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of query results returned on each page. '),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response. ',
    ),
  ),
})

export type SelectResourceConfigRequest = typeof SelectResourceConfigRequestSchema.infer

export const StartConfigRulesEvaluationResponseSchema = type({}).describe(
  'The output when you start the evaluation for the specified Config rule.',
)

export type StartConfigRulesEvaluationResponse =
  typeof StartConfigRulesEvaluationResponseSchema.infer

export const ReevaluateConfigRuleNamesSchema = type(type(ConfigRuleNameSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type ReevaluateConfigRuleNames = typeof ReevaluateConfigRuleNamesSchema.infer

export const StartConfigRulesEvaluationRequestSchema = type({
  'ConfigRuleNames?': type(ReevaluateConfigRuleNamesSchema).and(
    type('unknown').describe(
      'The list of names of Config rules that you want to run evaluations for.',
    ),
  ),
}).describe('<p/>')

export type StartConfigRulesEvaluationRequest = typeof StartConfigRulesEvaluationRequestSchema.infer

export const StartConfigurationRecorderRequestSchema = type({
  ConfigurationRecorderName: type(RecorderNameSchema).and(
    type('unknown').describe(
      'The name of the recorder object that records each configuration change made to the resources.',
    ),
  ),
}).describe('The input for the <a>StartConfigurationRecorder</a> action.')

export type StartConfigurationRecorderRequest = typeof StartConfigurationRecorderRequestSchema.infer

export const NoAvailableDeliveryChannelExceptionSchema = type('unknown')

export type NoAvailableDeliveryChannelException =
  typeof NoAvailableDeliveryChannelExceptionSchema.infer

export const StartRemediationExecutionResponseSchema = type({
  'FailureMessage?': type(StringSchema).and(
    type('unknown').describe(
      'Returns a failure message. For example, the resource is already compliant.',
    ),
  ),
  'FailedItems?': type(ResourceKeysSchema).and(
    type('unknown').describe(
      'For resources that have failed to start execution, the API returns a resource key object.',
    ),
  ),
})

export type StartRemediationExecutionResponse = typeof StartRemediationExecutionResponseSchema.infer

export const StartRemediationExecutionRequestSchema = type({
  ConfigRuleName: type(ConfigRuleNameSchema).and(
    type('unknown').describe(
      'The list of names of Config rules that you want to run remediation execution for.',
    ),
  ),
  ResourceKeys: type(ResourceKeysSchema).and(
    type('unknown').describe(
      'A list of resource keys to be processed with the current request. Each element in the list consists of the resource type and resource ID. ',
    ),
  ),
})

export type StartRemediationExecutionRequest = typeof StartRemediationExecutionRequestSchema.infer

export const StartResourceEvaluationResponseSchema = type({
  'ResourceEvaluationId?': type(ResourceEvaluationIdSchema).and(
    type('unknown').describe(
      'A unique ResourceEvaluationId that is associated with a single execution.',
    ),
  ),
})

export type StartResourceEvaluationResponse = typeof StartResourceEvaluationResponseSchema.infer

export const EvaluationTimeoutSchema = type('number.integer >= 0 & number.integer <= 3600')

export type EvaluationTimeout = typeof EvaluationTimeoutSchema.infer

export const ClientTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 64 || ctx.mustBe('at least 64 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ClientToken = typeof ClientTokenSchema.infer

export const StartResourceEvaluationRequestSchema = type({
  ResourceDetails: type(ResourceDetailsSchema).and(
    type('unknown').describe('Returns a <code>ResourceDetails</code> object.'),
  ),
  'EvaluationContext?': type(EvaluationContextSchema).and(
    type('unknown').describe('Returns an <code>EvaluationContext</code> object.'),
  ),
  EvaluationMode: type(EvaluationModeSchema).and(
    type('unknown').describe(
      'The mode of an evaluation. The valid values for this API are <code>DETECTIVE</code> and <code>PROACTIVE</code>.',
    ),
  ),
  'EvaluationTimeout?': type(EvaluationTimeoutSchema).and(
    type('unknown').describe(
      'The timeout for an evaluation. The default is 900 seconds. You cannot specify a number greater than 3600. If you specify 0, Config uses the default.',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      '<p>A client token is a unique, case-sensitive string of up to 64 ASCII characters. To make an idempotent API request using one of these actions, specify a client token in the request.</p> <note> <p>Avoid reusing the same client token for other API requests. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, other than the Region or Availability Zone, the retry fails with an IdempotentParameterMismatch error.</p> </note>',
    ),
  ),
})

export type StartResourceEvaluationRequest = typeof StartResourceEvaluationRequestSchema.infer

export const IdempotentParameterMismatchSchema = type('unknown')

export type IdempotentParameterMismatch = typeof IdempotentParameterMismatchSchema.infer

export const StopConfigurationRecorderRequestSchema = type({
  ConfigurationRecorderName: type(RecorderNameSchema).and(
    type('unknown').describe(
      'The name of the recorder object that records each configuration change made to the resources.',
    ),
  ),
}).describe('The input for the <a>StopConfigurationRecorder</a> action.')

export type StopConfigurationRecorderRequest = typeof StopConfigurationRecorderRequestSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the supported resources are <code>ConfigRule</code>, <code>ConfigurationAggregator</code> and <code>AggregatorAuthorization</code>.',
    ),
  ),
  Tags: type(TagListSchema).and(type('unknown').describe('An array of tag object.')),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the supported resources are <code>ConfigRule</code>, <code>ConfigurationAggregator</code> and <code>AggregatorAuthorization</code>.',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The keys of the tags to be removed.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const NameSchema = type('string')

export type Name = typeof NameSchema.infer

export const SupplementaryConfigurationNameSchema = type('string')

export type SupplementaryConfigurationName = typeof SupplementaryConfigurationNameSchema.infer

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

export const postXAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfigHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.BatchGetAggregateResourceConfig'",
      })['~standard'],
    },
    json: { '~standard': BatchGetAggregateResourceConfigRequestSchema['~standard'] },
    response: { '~standard': BatchGetAggregateResourceConfigResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceBatchGetResourceConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.BatchGetResourceConfig'",
    })['~standard'],
  },
  json: { '~standard': BatchGetResourceConfigRequestSchema['~standard'] },
  response: { '~standard': BatchGetResourceConfigResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDeleteAggregationAuthorizationHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DeleteAggregationAuthorization'",
      })['~standard'],
    },
    json: { '~standard': DeleteAggregationAuthorizationRequestSchema['~standard'] },
  },
)

export const postXAmzTargetStarlingDoveServiceDeleteConfigRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteConfigRule'",
    })['~standard'],
  },
  json: { '~standard': DeleteConfigRuleRequestSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDeleteConfigurationAggregatorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteConfigurationAggregator'",
    })['~standard'],
  },
  json: { '~standard': DeleteConfigurationAggregatorRequestSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDeleteConfigurationRecorderHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteConfigurationRecorder'",
    })['~standard'],
  },
  json: { '~standard': DeleteConfigurationRecorderRequestSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDeleteConformancePackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteConformancePack'",
    })['~standard'],
  },
  json: { '~standard': DeleteConformancePackRequestSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDeleteDeliveryChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteDeliveryChannel'",
    })['~standard'],
  },
  json: { '~standard': DeleteDeliveryChannelRequestSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDeleteEvaluationResultsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteEvaluationResults'",
    })['~standard'],
  },
  json: { '~standard': DeleteEvaluationResultsRequestSchema['~standard'] },
  response: { '~standard': DeleteEvaluationResultsResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteOrganizationConfigRule'",
    })['~standard'],
  },
  json: { '~standard': DeleteOrganizationConfigRuleRequestSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDeleteOrganizationConformancePackHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DeleteOrganizationConformancePack'",
      })['~standard'],
    },
    json: { '~standard': DeleteOrganizationConformancePackRequestSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceDeletePendingAggregationRequestHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DeletePendingAggregationRequest'",
      })['~standard'],
    },
    json: { '~standard': DeletePendingAggregationRequestRequestSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceDeleteRemediationConfigurationHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DeleteRemediationConfiguration'",
      })['~standard'],
    },
    json: { '~standard': DeleteRemediationConfigurationRequestSchema['~standard'] },
    response: { '~standard': DeleteRemediationConfigurationResponseSchema['~standard'] },
  },
)

export const postXAmzTargetStarlingDoveServiceDeleteRemediationExceptionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteRemediationExceptions'",
    })['~standard'],
  },
  json: { '~standard': DeleteRemediationExceptionsRequestSchema['~standard'] },
  response: { '~standard': DeleteRemediationExceptionsResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDeleteResourceConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteResourceConfig'",
    })['~standard'],
  },
  json: { '~standard': DeleteResourceConfigRequestSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDeleteRetentionConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteRetentionConfiguration'",
    })['~standard'],
  },
  json: { '~standard': DeleteRetentionConfigurationRequestSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDeleteStoredQueryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteStoredQuery'",
    })['~standard'],
  },
  json: { '~standard': DeleteStoredQueryRequestSchema['~standard'] },
  response: { '~standard': DeleteStoredQueryResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDeliverConfigSnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeliverConfigSnapshot'",
    })['~standard'],
  },
  json: { '~standard': DeliverConfigSnapshotRequestSchema['~standard'] },
  response: { '~standard': DeliverConfigSnapshotResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRulesHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeAggregateComplianceByConfigRules'",
      })['~standard'],
    },
    json: { '~standard': DescribeAggregateComplianceByConfigRulesRequestSchema['~standard'] },
    response: { '~standard': DescribeAggregateComplianceByConfigRulesResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacksHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeAggregateComplianceByConformancePacks'",
      })['~standard'],
    },
    json: { '~standard': DescribeAggregateComplianceByConformancePacksRequestSchema['~standard'] },
    response: {
      '~standard': DescribeAggregateComplianceByConformancePacksResponseSchema['~standard'],
    },
  })

export const postXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeAggregationAuthorizations'",
      })['~standard'],
    },
    json: { '~standard': DescribeAggregationAuthorizationsRequestSchema['~standard'] },
    response: { '~standard': DescribeAggregationAuthorizationsResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceDescribeComplianceByConfigRuleHandler = defineHandler(
  {
    query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeComplianceByConfigRule'",
      })['~standard'],
    },
    json: { '~standard': DescribeComplianceByConfigRuleRequestSchema['~standard'] },
    response: { '~standard': DescribeComplianceByConfigRuleResponseSchema['~standard'] },
  },
)

export const postXAmzTargetStarlingDoveServiceDescribeComplianceByResourceHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DescribeComplianceByResource'",
    })['~standard'],
  },
  json: { '~standard': DescribeComplianceByResourceRequestSchema['~standard'] },
  response: { '~standard': DescribeComplianceByResourceResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeConfigRuleEvaluationStatus'",
      })['~standard'],
    },
    json: { '~standard': DescribeConfigRuleEvaluationStatusRequestSchema['~standard'] },
    response: { '~standard': DescribeConfigRuleEvaluationStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceDescribeConfigRulesHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DescribeConfigRules'",
    })['~standard'],
  },
  json: { '~standard': DescribeConfigRulesRequestSchema['~standard'] },
  response: { '~standard': DescribeConfigRulesResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatusHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus'",
      })['~standard'],
    },
    json: { '~standard': DescribeConfigurationAggregatorSourcesStatusRequestSchema['~standard'] },
    response: {
      '~standard': DescribeConfigurationAggregatorSourcesStatusResponseSchema['~standard'],
    },
  })

export const postXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorsHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeConfigurationAggregators'",
      })['~standard'],
    },
    json: { '~standard': DescribeConfigurationAggregatorsRequestSchema['~standard'] },
    response: { '~standard': DescribeConfigurationAggregatorsResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeConfigurationRecorderStatus'",
      })['~standard'],
    },
    json: { '~standard': DescribeConfigurationRecorderStatusRequestSchema['~standard'] },
    response: { '~standard': DescribeConfigurationRecorderStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceDescribeConfigurationRecordersHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeConfigurationRecorders'",
      })['~standard'],
    },
    json: { '~standard': DescribeConfigurationRecordersRequestSchema['~standard'] },
    response: { '~standard': DescribeConfigurationRecordersResponseSchema['~standard'] },
  },
)

export const postXAmzTargetStarlingDoveServiceDescribeConformancePackComplianceHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeConformancePackCompliance'",
      })['~standard'],
    },
    json: { '~standard': DescribeConformancePackComplianceRequestSchema['~standard'] },
    response: { '~standard': DescribeConformancePackComplianceResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceDescribeConformancePackStatusHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DescribeConformancePackStatus'",
    })['~standard'],
  },
  json: { '~standard': DescribeConformancePackStatusRequestSchema['~standard'] },
  response: { '~standard': DescribeConformancePackStatusResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDescribeConformancePacksHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DescribeConformancePacks'",
    })['~standard'],
  },
  json: { '~standard': DescribeConformancePacksRequestSchema['~standard'] },
  response: { '~standard': DescribeConformancePacksResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DescribeDeliveryChannelStatus'",
    })['~standard'],
  },
  json: { '~standard': DescribeDeliveryChannelStatusRequestSchema['~standard'] },
  response: { '~standard': DescribeDeliveryChannelStatusResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDescribeDeliveryChannelsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DescribeDeliveryChannels'",
    })['~standard'],
  },
  json: { '~standard': DescribeDeliveryChannelsRequestSchema['~standard'] },
  response: { '~standard': DescribeDeliveryChannelsResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatusesHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeOrganizationConfigRuleStatuses'",
      })['~standard'],
    },
    json: { '~standard': DescribeOrganizationConfigRuleStatusesRequestSchema['~standard'] },
    response: { '~standard': DescribeOrganizationConfigRuleStatusesResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRulesHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeOrganizationConfigRules'",
      })['~standard'],
    },
    json: { '~standard': DescribeOrganizationConfigRulesRequestSchema['~standard'] },
    response: { '~standard': DescribeOrganizationConfigRulesResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeOrganizationConformancePackStatuses'",
      })['~standard'],
    },
    json: { '~standard': DescribeOrganizationConformancePackStatusesRequestSchema['~standard'] },
    response: {
      '~standard': DescribeOrganizationConformancePackStatusesResponseSchema['~standard'],
    },
  })

export const postXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeOrganizationConformancePacks'",
      })['~standard'],
    },
    json: { '~standard': DescribeOrganizationConformancePacksRequestSchema['~standard'] },
    response: { '~standard': DescribeOrganizationConformancePacksResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribePendingAggregationRequests'",
      })['~standard'],
    },
    json: { '~standard': DescribePendingAggregationRequestsRequestSchema['~standard'] },
    response: { '~standard': DescribePendingAggregationRequestsResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceDescribeRemediationConfigurationsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeRemediationConfigurations'",
      })['~standard'],
    },
    json: { '~standard': DescribeRemediationConfigurationsRequestSchema['~standard'] },
    response: { '~standard': DescribeRemediationConfigurationsResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceDescribeRemediationExceptionsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DescribeRemediationExceptions'",
    })['~standard'],
  },
  json: { '~standard': DescribeRemediationExceptionsRequestSchema['~standard'] },
  response: { '~standard': DescribeRemediationExceptionsResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeRemediationExecutionStatus'",
      })['~standard'],
    },
    json: { '~standard': DescribeRemediationExecutionStatusRequestSchema['~standard'] },
    response: { '~standard': DescribeRemediationExecutionStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceDescribeRetentionConfigurationsHandler =
  defineHandler({
    query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeRetentionConfigurations'",
      })['~standard'],
    },
    json: { '~standard': DescribeRetentionConfigurationsRequestSchema['~standard'] },
    response: { '~standard': DescribeRetentionConfigurationsResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRuleHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.GetAggregateComplianceDetailsByConfigRule'",
      })['~standard'],
    },
    json: { '~standard': GetAggregateComplianceDetailsByConfigRuleRequestSchema['~standard'] },
    response: { '~standard': GetAggregateComplianceDetailsByConfigRuleResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummaryHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.GetAggregateConfigRuleComplianceSummary'",
      })['~standard'],
    },
    json: { '~standard': GetAggregateConfigRuleComplianceSummaryRequestSchema['~standard'] },
    response: { '~standard': GetAggregateConfigRuleComplianceSummaryResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummaryHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.GetAggregateConformancePackComplianceSummary'",
      })['~standard'],
    },
    json: { '~standard': GetAggregateConformancePackComplianceSummaryRequestSchema['~standard'] },
    response: {
      '~standard': GetAggregateConformancePackComplianceSummaryResponseSchema['~standard'],
    },
  })

export const postXAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCountsHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.GetAggregateDiscoveredResourceCounts'",
      })['~standard'],
    },
    json: { '~standard': GetAggregateDiscoveredResourceCountsRequestSchema['~standard'] },
    response: { '~standard': GetAggregateDiscoveredResourceCountsResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceGetAggregateResourceConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.GetAggregateResourceConfig'",
    })['~standard'],
  },
  json: { '~standard': GetAggregateResourceConfigRequestSchema['~standard'] },
  response: { '~standard': GetAggregateResourceConfigResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRuleHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.GetComplianceDetailsByConfigRule'",
      })['~standard'],
    },
    json: { '~standard': GetComplianceDetailsByConfigRuleRequestSchema['~standard'] },
    response: { '~standard': GetComplianceDetailsByConfigRuleResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceGetComplianceDetailsByResourceHandler = defineHandler(
  {
    query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.GetComplianceDetailsByResource'",
      })['~standard'],
    },
    json: { '~standard': GetComplianceDetailsByResourceRequestSchema['~standard'] },
    response: { '~standard': GetComplianceDetailsByResourceResponseSchema['~standard'] },
  },
)

export const postXAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRuleHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.GetComplianceSummaryByConfigRule'",
      })['~standard'],
    },
    response: { '~standard': GetComplianceSummaryByConfigRuleResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceTypeHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.GetComplianceSummaryByResourceType'",
      })['~standard'],
    },
    json: { '~standard': GetComplianceSummaryByResourceTypeRequestSchema['~standard'] },
    response: { '~standard': GetComplianceSummaryByResourceTypeResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceGetConformancePackComplianceDetailsHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.GetConformancePackComplianceDetails'",
      })['~standard'],
    },
    json: { '~standard': GetConformancePackComplianceDetailsRequestSchema['~standard'] },
    response: { '~standard': GetConformancePackComplianceDetailsResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.GetConformancePackComplianceSummary'",
      })['~standard'],
    },
    json: { '~standard': GetConformancePackComplianceSummaryRequestSchema['~standard'] },
    response: { '~standard': GetConformancePackComplianceSummaryResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceGetCustomRulePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.GetCustomRulePolicy'",
    })['~standard'],
  },
  json: { '~standard': GetCustomRulePolicyRequestSchema['~standard'] },
  response: { '~standard': GetCustomRulePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceGetDiscoveredResourceCountsHandler = defineHandler({
  query: { '~standard': type({ 'limit?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.GetDiscoveredResourceCounts'",
    })['~standard'],
  },
  json: { '~standard': GetDiscoveredResourceCountsRequestSchema['~standard'] },
  response: { '~standard': GetDiscoveredResourceCountsResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.GetOrganizationConfigRuleDetailedStatus'",
      })['~standard'],
    },
    json: { '~standard': GetOrganizationConfigRuleDetailedStatusRequestSchema['~standard'] },
    response: { '~standard': GetOrganizationConfigRuleDetailedStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatusHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.GetOrganizationConformancePackDetailedStatus'",
      })['~standard'],
    },
    json: { '~standard': GetOrganizationConformancePackDetailedStatusRequestSchema['~standard'] },
    response: {
      '~standard': GetOrganizationConformancePackDetailedStatusResponseSchema['~standard'],
    },
  })

export const postXAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicyHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.GetOrganizationCustomRulePolicy'",
      })['~standard'],
    },
    json: { '~standard': GetOrganizationCustomRulePolicyRequestSchema['~standard'] },
    response: { '~standard': GetOrganizationCustomRulePolicyResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceGetResourceConfigHistoryHandler = defineHandler({
  query: { '~standard': type({ 'limit?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.GetResourceConfigHistory'",
    })['~standard'],
  },
  json: { '~standard': GetResourceConfigHistoryRequestSchema['~standard'] },
  response: { '~standard': GetResourceConfigHistoryResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceGetResourceEvaluationSummaryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.GetResourceEvaluationSummary'",
    })['~standard'],
  },
  json: { '~standard': GetResourceEvaluationSummaryRequestSchema['~standard'] },
  response: { '~standard': GetResourceEvaluationSummaryResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceGetStoredQueryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.GetStoredQuery'",
    })['~standard'],
  },
  json: { '~standard': GetStoredQueryRequestSchema['~standard'] },
  response: { '~standard': GetStoredQueryResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceListAggregateDiscoveredResourcesHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.ListAggregateDiscoveredResources'",
      })['~standard'],
    },
    json: { '~standard': ListAggregateDiscoveredResourcesRequestSchema['~standard'] },
    response: { '~standard': ListAggregateDiscoveredResourcesResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceListConformancePackComplianceScoresHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.ListConformancePackComplianceScores'",
      })['~standard'],
    },
    json: { '~standard': ListConformancePackComplianceScoresRequestSchema['~standard'] },
    response: { '~standard': ListConformancePackComplianceScoresResponseSchema['~standard'] },
  })

export const postXAmzTargetStarlingDoveServiceListDiscoveredResourcesHandler = defineHandler({
  query: { '~standard': type({ 'limit?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.ListDiscoveredResources'",
    })['~standard'],
  },
  json: { '~standard': ListDiscoveredResourcesRequestSchema['~standard'] },
  response: { '~standard': ListDiscoveredResourcesResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceListResourceEvaluationsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.ListResourceEvaluations'",
    })['~standard'],
  },
  json: { '~standard': ListResourceEvaluationsRequestSchema['~standard'] },
  response: { '~standard': ListResourceEvaluationsResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceListStoredQueriesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.ListStoredQueries'",
    })['~standard'],
  },
  json: { '~standard': ListStoredQueriesRequestSchema['~standard'] },
  response: { '~standard': ListStoredQueriesResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceListTagsForResourceHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServicePutAggregationAuthorizationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.PutAggregationAuthorization'",
    })['~standard'],
  },
  json: { '~standard': PutAggregationAuthorizationRequestSchema['~standard'] },
  response: { '~standard': PutAggregationAuthorizationResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServicePutConfigRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.PutConfigRule'",
    })['~standard'],
  },
  json: { '~standard': PutConfigRuleRequestSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServicePutConfigurationAggregatorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.PutConfigurationAggregator'",
    })['~standard'],
  },
  json: { '~standard': PutConfigurationAggregatorRequestSchema['~standard'] },
  response: { '~standard': PutConfigurationAggregatorResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServicePutConfigurationRecorderHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.PutConfigurationRecorder'",
    })['~standard'],
  },
  json: { '~standard': PutConfigurationRecorderRequestSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServicePutConformancePackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.PutConformancePack'",
    })['~standard'],
  },
  json: { '~standard': PutConformancePackRequestSchema['~standard'] },
  response: { '~standard': PutConformancePackResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServicePutDeliveryChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.PutDeliveryChannel'",
    })['~standard'],
  },
  json: { '~standard': PutDeliveryChannelRequestSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServicePutEvaluationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.PutEvaluations'",
    })['~standard'],
  },
  json: { '~standard': PutEvaluationsRequestSchema['~standard'] },
  response: { '~standard': PutEvaluationsResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServicePutExternalEvaluationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.PutExternalEvaluation'",
    })['~standard'],
  },
  json: { '~standard': PutExternalEvaluationRequestSchema['~standard'] },
  response: { '~standard': PutExternalEvaluationResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServicePutOrganizationConfigRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.PutOrganizationConfigRule'",
    })['~standard'],
  },
  json: { '~standard': PutOrganizationConfigRuleRequestSchema['~standard'] },
  response: { '~standard': PutOrganizationConfigRuleResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServicePutOrganizationConformancePackHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.PutOrganizationConformancePack'",
      })['~standard'],
    },
    json: { '~standard': PutOrganizationConformancePackRequestSchema['~standard'] },
    response: { '~standard': PutOrganizationConformancePackResponseSchema['~standard'] },
  },
)

export const postXAmzTargetStarlingDoveServicePutRemediationConfigurationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.PutRemediationConfigurations'",
    })['~standard'],
  },
  json: { '~standard': PutRemediationConfigurationsRequestSchema['~standard'] },
  response: { '~standard': PutRemediationConfigurationsResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServicePutRemediationExceptionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.PutRemediationExceptions'",
    })['~standard'],
  },
  json: { '~standard': PutRemediationExceptionsRequestSchema['~standard'] },
  response: { '~standard': PutRemediationExceptionsResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServicePutResourceConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.PutResourceConfig'",
    })['~standard'],
  },
  json: { '~standard': PutResourceConfigRequestSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServicePutRetentionConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.PutRetentionConfiguration'",
    })['~standard'],
  },
  json: { '~standard': PutRetentionConfigurationRequestSchema['~standard'] },
  response: { '~standard': PutRetentionConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServicePutStoredQueryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.PutStoredQuery'",
    })['~standard'],
  },
  json: { '~standard': PutStoredQueryRequestSchema['~standard'] },
  response: { '~standard': PutStoredQueryResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceSelectAggregateResourceConfigHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.SelectAggregateResourceConfig'",
    })['~standard'],
  },
  json: { '~standard': SelectAggregateResourceConfigRequestSchema['~standard'] },
  response: { '~standard': SelectAggregateResourceConfigResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceSelectResourceConfigHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.SelectResourceConfig'",
    })['~standard'],
  },
  json: { '~standard': SelectResourceConfigRequestSchema['~standard'] },
  response: { '~standard': SelectResourceConfigResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceStartConfigRulesEvaluationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.StartConfigRulesEvaluation'",
    })['~standard'],
  },
  json: { '~standard': StartConfigRulesEvaluationRequestSchema['~standard'] },
  response: { '~standard': StartConfigRulesEvaluationResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceStartConfigurationRecorderHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.StartConfigurationRecorder'",
    })['~standard'],
  },
  json: { '~standard': StartConfigurationRecorderRequestSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceStartRemediationExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.StartRemediationExecution'",
    })['~standard'],
  },
  json: { '~standard': StartRemediationExecutionRequestSchema['~standard'] },
  response: { '~standard': StartRemediationExecutionResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceStartResourceEvaluationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.StartResourceEvaluation'",
    })['~standard'],
  },
  json: { '~standard': StartResourceEvaluationRequestSchema['~standard'] },
  response: { '~standard': StartResourceEvaluationResponseSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceStopConfigurationRecorderHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.StopConfigurationRecorder'",
    })['~standard'],
  },
  json: { '~standard': StopConfigurationRecorderRequestSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
})

export const postXAmzTargetStarlingDoveServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
})
