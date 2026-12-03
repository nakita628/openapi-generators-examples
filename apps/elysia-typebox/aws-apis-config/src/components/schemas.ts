import { t } from 'elysia'

export const VersionSchema = t.String()

export const AccountIdSchema = t.String({ pattern: '\\d{12}' })

export const ConfigurationItemCaptureTimeSchema = t.Date()

export const ConfigurationItemStatusSchema = t.UnionEnum(
  [
    'OK',
    'ResourceDiscovered',
    'ResourceNotRecorded',
    'ResourceDeleted',
    'ResourceDeletedNotRecorded',
  ],
  { default: undefined },
)

export const ConfigurationStateIdSchema = t.String()

export const ARNSchema = t.String()

export const ResourceTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ResourceIdSchema = t.String({ minLength: 1, maxLength: 768 })

export const ResourceNameSchema = t.String()

export const AwsRegionSchema = t.String({ minLength: 1, maxLength: 64 })

export const AvailabilityZoneSchema = t.String()

export const ResourceCreationTimeSchema = t.Date()

export const ConfigurationSchema = t.String()

export const SupplementaryConfigurationValueSchema = t.String()

export const SupplementaryConfigurationSchema = t.Record(
  t.String(),
  SupplementaryConfigurationValueSchema,
)

export const BaseConfigurationItemSchema = t.Object(
  {
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    accountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    configurationItemCaptureTime: t.Optional(
      t.Intersect([ConfigurationItemCaptureTimeSchema, t.Unknown()]),
    ),
    configurationItemStatus: t.Optional(t.Intersect([ConfigurationItemStatusSchema, t.Unknown()])),
    configurationStateId: t.Optional(t.Intersect([ConfigurationStateIdSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    resourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    resourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    awsRegion: t.Optional(t.Intersect([AwsRegionSchema, t.Unknown()])),
    availabilityZone: t.Optional(t.Intersect([AvailabilityZoneSchema, t.Unknown()])),
    resourceCreationTime: t.Optional(t.Intersect([ResourceCreationTimeSchema, t.Unknown()])),
    configuration: t.Optional(t.Intersect([ConfigurationSchema, t.Unknown()])),
    supplementaryConfiguration: t.Optional(
      t.Intersect([SupplementaryConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The detailed configuration of a specified resource.' },
)

export const BaseConfigurationItemsSchema = t.Array(BaseConfigurationItemSchema)

export const AggregateResourceIdentifierSchema = t.Object(
  {
    SourceAccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    SourceRegion: t.Intersect([AwsRegionSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ResourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    ResourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  {
    description:
      'The details that identify a resource that is collected by Config aggregator, including the resource type, ID, (if available) the custom resource name, the source account, and source region.',
  },
)

export const UnprocessedResourceIdentifierListSchema = t.Array(AggregateResourceIdentifierSchema)

export const BatchGetAggregateResourceConfigResponseSchema = t.Object({
  BaseConfigurationItems: t.Optional(t.Intersect([BaseConfigurationItemsSchema, t.Unknown()])),
  UnprocessedResourceIdentifiers: t.Optional(
    t.Intersect([UnprocessedResourceIdentifierListSchema, t.Unknown()]),
  ),
})

export const ConfigurationAggregatorNameSchema = t.String({
  pattern: '[\\w\\-]+',
  minLength: 1,
  maxLength: 256,
})

export const ResourceIdentifiersListSchema = t.Array(AggregateResourceIdentifierSchema, {
  minItems: 1,
  maxItems: 100,
})

export const BatchGetAggregateResourceConfigRequestSchema = t.Object(
  {
    ConfigurationAggregatorName: t.Intersect([ConfigurationAggregatorNameSchema, t.Unknown()]),
    ResourceIdentifiers: t.Intersect([ResourceIdentifiersListSchema, t.Unknown()]),
  },
  { title: 'BatchGetAggregateResourceConfigRequest' },
)

export const ValidationExceptionSchema = t.Unknown()

export const NoSuchConfigurationAggregatorExceptionSchema = t.Unknown()

export const ResourceKeySchema = t.Object(
  {
    resourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    resourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  {
    description:
      'The details that identify a resource within Config, including the resource type and resource ID.',
  },
)

export const ResourceKeysSchema = t.Array(ResourceKeySchema, { minItems: 1, maxItems: 100 })

export const BatchGetResourceConfigResponseSchema = t.Object({
  baseConfigurationItems: t.Optional(t.Intersect([BaseConfigurationItemsSchema, t.Unknown()])),
  unprocessedResourceKeys: t.Optional(t.Intersect([ResourceKeysSchema, t.Unknown()])),
})

export const BatchGetResourceConfigRequestSchema = t.Object(
  { resourceKeys: t.Intersect([ResourceKeysSchema, t.Unknown()]) },
  { title: 'BatchGetResourceConfigRequest' },
)

export const NoAvailableConfigurationRecorderExceptionSchema = t.Unknown()

export const DeleteAggregationAuthorizationRequestSchema = t.Object(
  {
    AuthorizedAccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    AuthorizedAwsRegion: t.Intersect([AwsRegionSchema, t.Unknown()]),
  },
  { title: 'DeleteAggregationAuthorizationRequest' },
)

export const InvalidParameterValueExceptionSchema = t.Unknown()

export const ConfigRuleNameSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 })

export const DeleteConfigRuleRequestSchema = t.Object(
  { ConfigRuleName: t.Intersect([ConfigRuleNameSchema, t.Unknown()]) },
  { title: 'DeleteConfigRuleRequest', description: '<p/>' },
)

export const NoSuchConfigRuleExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const DeleteConfigurationAggregatorRequestSchema = t.Object(
  { ConfigurationAggregatorName: t.Intersect([ConfigurationAggregatorNameSchema, t.Unknown()]) },
  { title: 'DeleteConfigurationAggregatorRequest' },
)

export const RecorderNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const DeleteConfigurationRecorderRequestSchema = t.Object(
  { ConfigurationRecorderName: t.Intersect([RecorderNameSchema, t.Unknown()]) },
  {
    title: 'DeleteConfigurationRecorderRequest',
    description: 'The request object for the <code>DeleteConfigurationRecorder</code> action.',
  },
)

export const NoSuchConfigurationRecorderExceptionSchema = t.Unknown()

export const ConformancePackNameSchema = t.String({
  pattern: '[a-zA-Z][-a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 256,
})

export const DeleteConformancePackRequestSchema = t.Object(
  { ConformancePackName: t.Intersect([ConformancePackNameSchema, t.Unknown()]) },
  { title: 'DeleteConformancePackRequest' },
)

export const NoSuchConformancePackExceptionSchema = t.Unknown()

export const ChannelNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const DeleteDeliveryChannelRequestSchema = t.Object(
  { DeliveryChannelName: t.Intersect([ChannelNameSchema, t.Unknown()]) },
  {
    title: 'DeleteDeliveryChannelRequest',
    description:
      'The input for the <a>DeleteDeliveryChannel</a> action. The action accepts the following data, in JSON format. ',
  },
)

export const NoSuchDeliveryChannelExceptionSchema = t.Unknown()

export const LastDeliveryChannelDeleteFailedExceptionSchema = t.Unknown()

export const DeleteEvaluationResultsResponseSchema = t.Object(
  {},
  {
    description: 'The output when you delete the evaluation results for the specified Config rule.',
  },
)

export const StringWithCharLimit64Schema = t.String({ minLength: 1, maxLength: 64 })

export const DeleteEvaluationResultsRequestSchema = t.Object(
  { ConfigRuleName: t.Intersect([StringWithCharLimit64Schema, t.Unknown()]) },
  { title: 'DeleteEvaluationResultsRequest', description: '<p/>' },
)

export const OrganizationConfigRuleNameSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 64,
})

export const DeleteOrganizationConfigRuleRequestSchema = t.Object(
  { OrganizationConfigRuleName: t.Intersect([OrganizationConfigRuleNameSchema, t.Unknown()]) },
  { title: 'DeleteOrganizationConfigRuleRequest' },
)

export const NoSuchOrganizationConfigRuleExceptionSchema = t.Unknown()

export const OrganizationAccessDeniedExceptionSchema = t.Unknown()

export const OrganizationConformancePackNameSchema = t.String({
  pattern: '[a-zA-Z][-a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 128,
})

export const DeleteOrganizationConformancePackRequestSchema = t.Object(
  {
    OrganizationConformancePackName: t.Intersect([
      OrganizationConformancePackNameSchema,
      t.Unknown(),
    ]),
  },
  { title: 'DeleteOrganizationConformancePackRequest' },
)

export const NoSuchOrganizationConformancePackExceptionSchema = t.Unknown()

export const DeletePendingAggregationRequestRequestSchema = t.Object(
  {
    RequesterAccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    RequesterAwsRegion: t.Intersect([AwsRegionSchema, t.Unknown()]),
  },
  { title: 'DeletePendingAggregationRequestRequest' },
)

export const DeleteRemediationConfigurationResponseSchema = t.Object({})

export const StringSchema = t.String()

export const DeleteRemediationConfigurationRequestSchema = t.Object(
  {
    ConfigRuleName: t.Intersect([ConfigRuleNameSchema, t.Unknown()]),
    ResourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DeleteRemediationConfigurationRequest' },
)

export const NoSuchRemediationConfigurationExceptionSchema = t.Unknown()

export const RemediationInProgressExceptionSchema = t.Unknown()

export const InsufficientPermissionsExceptionSchema = t.Unknown()

export const StringWithCharLimit256Schema = t.String({ minLength: 1, maxLength: 256 })

export const StringWithCharLimit1024Schema = t.String({ minLength: 1, maxLength: 1024 })

export const RemediationExceptionResourceKeySchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringWithCharLimit1024Schema, t.Unknown()])),
  },
  {
    description:
      'The details that identify a resource within Config, including the resource type and resource ID. ',
  },
)

export const RemediationExceptionResourceKeysSchema = t.Array(
  RemediationExceptionResourceKeySchema,
  { minItems: 1, maxItems: 100 },
)

export const FailedDeleteRemediationExceptionsBatchSchema = t.Object(
  {
    FailureMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FailedItems: t.Optional(t.Intersect([RemediationExceptionResourceKeysSchema, t.Unknown()])),
  },
  {
    description: 'List of each of the failed delete remediation exceptions with specific reasons.',
  },
)

export const FailedDeleteRemediationExceptionsBatchesSchema = t.Array(
  FailedDeleteRemediationExceptionsBatchSchema,
)

export const DeleteRemediationExceptionsResponseSchema = t.Object({
  FailedBatches: t.Optional(
    t.Intersect([FailedDeleteRemediationExceptionsBatchesSchema, t.Unknown()]),
  ),
})

export const DeleteRemediationExceptionsRequestSchema = t.Object(
  {
    ConfigRuleName: t.Intersect([ConfigRuleNameSchema, t.Unknown()]),
    ResourceKeys: t.Intersect([RemediationExceptionResourceKeysSchema, t.Unknown()]),
  },
  { title: 'DeleteRemediationExceptionsRequest' },
)

export const NoSuchRemediationExceptionExceptionSchema = t.Unknown()

export const ResourceTypeStringSchema = t.String({ minLength: 1, maxLength: 196 })

export const DeleteResourceConfigRequestSchema = t.Object(
  {
    ResourceType: t.Intersect([ResourceTypeStringSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'DeleteResourceConfigRequest' },
)

export const NoRunningConfigurationRecorderExceptionSchema = t.Unknown()

export const RetentionConfigurationNameSchema = t.String({
  pattern: '[\\w\\-]+',
  minLength: 1,
  maxLength: 256,
})

export const DeleteRetentionConfigurationRequestSchema = t.Object(
  { RetentionConfigurationName: t.Intersect([RetentionConfigurationNameSchema, t.Unknown()]) },
  { title: 'DeleteRetentionConfigurationRequest' },
)

export const NoSuchRetentionConfigurationExceptionSchema = t.Unknown()

export const DeleteStoredQueryResponseSchema = t.Object({})

export const QueryNameSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 64,
})

export const DeleteStoredQueryRequestSchema = t.Object(
  { QueryName: t.Intersect([QueryNameSchema, t.Unknown()]) },
  { title: 'DeleteStoredQueryRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const DeliverConfigSnapshotResponseSchema = t.Object(
  { configSnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The output for the <a>DeliverConfigSnapshot</a> action, in JSON format.' },
)

export const DeliverConfigSnapshotRequestSchema = t.Object(
  { deliveryChannelName: t.Intersect([ChannelNameSchema, t.Unknown()]) },
  {
    title: 'DeliverConfigSnapshotRequest',
    description: 'The input for the <a>DeliverConfigSnapshot</a> action.',
  },
)

export const ComplianceTypeSchema = t.UnionEnum(
  ['COMPLIANT', 'NON_COMPLIANT', 'NOT_APPLICABLE', 'INSUFFICIENT_DATA'],
  { default: undefined },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const BooleanSchema = t.Boolean()

export const ComplianceContributorCountSchema = t.Object(
  {
    CappedCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CapExceeded: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'The number of Amazon Web Services resources or Config rules responsible for the current compliance of the item, up to a maximum number.',
  },
)

export const ComplianceSchema = t.Object(
  {
    ComplianceType: t.Optional(t.Intersect([ComplianceTypeSchema, t.Unknown()])),
    ComplianceContributorCount: t.Optional(
      t.Intersect([ComplianceContributorCountSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Indicates whether an Amazon Web Services resource or Config rule is compliant and provides the number of contributors that affect the compliance.',
  },
)

export const AggregateComplianceByConfigRuleSchema = t.Object(
  {
    ConfigRuleName: t.Optional(t.Intersect([ConfigRuleNameSchema, t.Unknown()])),
    Compliance: t.Optional(t.Intersect([ComplianceSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    AwsRegion: t.Optional(t.Intersect([AwsRegionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Indicates whether an Config rule is compliant based on account ID, region, compliance, and rule name.</p> <p>A rule is compliant if all of the resources that the rule evaluated comply with it. It is noncompliant if any of these resources do not comply.</p>',
  },
)

export const AggregateComplianceByConfigRuleListSchema = t.Array(
  AggregateComplianceByConfigRuleSchema,
)

export const NextTokenSchema = t.String()

export const DescribeAggregateComplianceByConfigRulesResponseSchema = t.Object({
  AggregateComplianceByConfigRules: t.Optional(
    t.Intersect([AggregateComplianceByConfigRuleListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ConfigRuleComplianceFiltersSchema = t.Object(
  {
    ConfigRuleName: t.Optional(t.Intersect([ConfigRuleNameSchema, t.Unknown()])),
    ComplianceType: t.Optional(t.Intersect([ComplianceTypeSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    AwsRegion: t.Optional(t.Intersect([AwsRegionSchema, t.Unknown()])),
  },
  {
    description:
      'Filters the compliance results based on account ID, region, compliance type, and rule name.',
  },
)

export const GroupByAPILimitSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const DescribeAggregateComplianceByConfigRulesRequestSchema = t.Object(
  {
    ConfigurationAggregatorName: t.Intersect([ConfigurationAggregatorNameSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([ConfigRuleComplianceFiltersSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([GroupByAPILimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeAggregateComplianceByConfigRulesRequest' },
)

export const InvalidLimitExceptionSchema = t.Unknown()

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ConformancePackComplianceTypeSchema = t.UnionEnum(
  ['COMPLIANT', 'NON_COMPLIANT', 'INSUFFICIENT_DATA'],
  { default: undefined },
)

export const AggregateConformancePackComplianceSchema = t.Object(
  {
    ComplianceType: t.Optional(t.Intersect([ConformancePackComplianceTypeSchema, t.Unknown()])),
    CompliantRuleCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NonCompliantRuleCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TotalRuleCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides the number of compliant and noncompliant rules within a conformance pack. Also provides the compliance status of the conformance pack and the total rule count which includes compliant rules, noncompliant rules, and rules that cannot be evaluated due to insufficient data.</p> <p>A conformance pack is compliant if all of the rules in a conformance packs are compliant. It is noncompliant if any of the rules are not compliant. The compliance status of a conformance pack is INSUFFICIENT_DATA only if all rules within a conformance pack cannot be evaluated due to insufficient data. If some of the rules in a conformance pack are compliant but the compliance status of other rules in that same conformance pack is INSUFFICIENT_DATA, the conformance pack shows compliant.</p>',
  },
)

export const AggregateComplianceByConformancePackSchema = t.Object(
  {
    ConformancePackName: t.Optional(t.Intersect([ConformancePackNameSchema, t.Unknown()])),
    Compliance: t.Optional(t.Intersect([AggregateConformancePackComplianceSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    AwsRegion: t.Optional(t.Intersect([AwsRegionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides aggregate compliance of the conformance pack. Indicates whether a conformance pack is compliant based on the name of the conformance pack, account ID, and region.</p> <p>A conformance pack is compliant if all of the rules in a conformance packs are compliant. It is noncompliant if any of the rules are not compliant. The compliance status of a conformance pack is INSUFFICIENT_DATA only if all rules within a conformance pack cannot be evaluated due to insufficient data. If some of the rules in a conformance pack are compliant but the compliance status of other rules in that same conformance pack is INSUFFICIENT_DATA, the conformance pack shows compliant.</p>',
  },
)

export const AggregateComplianceByConformancePackListSchema = t.Array(
  AggregateComplianceByConformancePackSchema,
)

export const DescribeAggregateComplianceByConformancePacksResponseSchema = t.Object({
  AggregateComplianceByConformancePacks: t.Optional(
    t.Intersect([AggregateComplianceByConformancePackListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AggregateConformancePackComplianceFiltersSchema = t.Object(
  {
    ConformancePackName: t.Optional(t.Intersect([ConformancePackNameSchema, t.Unknown()])),
    ComplianceType: t.Optional(t.Intersect([ConformancePackComplianceTypeSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    AwsRegion: t.Optional(t.Intersect([AwsRegionSchema, t.Unknown()])),
  },
  {
    description:
      'Filters the conformance packs based on an account ID, region, compliance type, and the name of the conformance pack.',
  },
)

export const LimitSchema = t.Integer({ minimum: 0, maximum: 100 })

export const DescribeAggregateComplianceByConformancePacksRequestSchema = t.Object(
  {
    ConfigurationAggregatorName: t.Intersect([ConfigurationAggregatorNameSchema, t.Unknown()]),
    Filters: t.Optional(
      t.Intersect([AggregateConformancePackComplianceFiltersSchema, t.Unknown()]),
    ),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeAggregateComplianceByConformancePacksRequest' },
)

export const DateSchema = t.Date()

export const AggregationAuthorizationSchema = t.Object(
  {
    AggregationAuthorizationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthorizedAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    AuthorizedAwsRegion: t.Optional(t.Intersect([AwsRegionSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the authorizations granted to aggregator accounts and regions.',
  },
)

export const AggregationAuthorizationListSchema = t.Array(AggregationAuthorizationSchema)

export const DescribeAggregationAuthorizationsResponseSchema = t.Object({
  AggregationAuthorizations: t.Optional(
    t.Intersect([AggregationAuthorizationListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeAggregationAuthorizationsRequestSchema = t.Object(
  {
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeAggregationAuthorizationsRequest' },
)

export const ComplianceByConfigRuleSchema = t.Object(
  {
    ConfigRuleName: t.Optional(t.Intersect([StringWithCharLimit64Schema, t.Unknown()])),
    Compliance: t.Optional(t.Intersect([ComplianceSchema, t.Unknown()])),
  },
  {
    description:
      'Indicates whether an Config rule is compliant. A rule is compliant if all of the resources that the rule evaluated comply with it. A rule is noncompliant if any of these resources do not comply.',
  },
)

export const ComplianceByConfigRulesSchema = t.Array(ComplianceByConfigRuleSchema)

export const DescribeComplianceByConfigRuleResponseSchema = t.Object(
  {
    ComplianceByConfigRules: t.Optional(t.Intersect([ComplianceByConfigRulesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const ConfigRuleNamesSchema = t.Array(ConfigRuleNameSchema, { minItems: 0, maxItems: 25 })

export const ComplianceTypesSchema = t.Array(ComplianceTypeSchema, { minItems: 0, maxItems: 3 })

export const DescribeComplianceByConfigRuleRequestSchema = t.Object(
  {
    ConfigRuleNames: t.Optional(t.Intersect([ConfigRuleNamesSchema, t.Unknown()])),
    ComplianceTypes: t.Optional(t.Intersect([ComplianceTypesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeComplianceByConfigRuleRequest', description: '<p/>' },
)

export const BaseResourceIdSchema = t.String({ minLength: 1, maxLength: 768 })

export const ComplianceByResourceSchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([BaseResourceIdSchema, t.Unknown()])),
    Compliance: t.Optional(t.Intersect([ComplianceSchema, t.Unknown()])),
  },
  {
    description:
      'Indicates whether an Amazon Web Services resource that is evaluated according to one or more Config rules is compliant. A resource is compliant if it complies with all of the rules that evaluate it. A resource is noncompliant if it does not comply with one or more of these rules.',
  },
)

export const ComplianceByResourcesSchema = t.Array(ComplianceByResourceSchema)

export const DescribeComplianceByResourceResponseSchema = t.Object(
  {
    ComplianceByResources: t.Optional(t.Intersect([ComplianceByResourcesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const DescribeComplianceByResourceRequestSchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([BaseResourceIdSchema, t.Unknown()])),
    ComplianceTypes: t.Optional(t.Intersect([ComplianceTypesSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeComplianceByResourceRequest', description: '<p/>' },
)

export const ConfigRuleEvaluationStatusSchema = t.Object(
  {
    ConfigRuleName: t.Optional(t.Intersect([ConfigRuleNameSchema, t.Unknown()])),
    ConfigRuleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConfigRuleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastSuccessfulInvocationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastFailedInvocationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastSuccessfulEvaluationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastFailedEvaluationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    FirstActivatedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastDeactivatedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FirstEvaluationStarted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastDebugLogDeliveryStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastDebugLogDeliveryStatusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastDebugLogDeliveryTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Status information for your Config Managed rules and Config Custom Policy rules. The status includes information such as the last time the rule ran, the last time it failed, and the related error for the last failure.</p> <p>This action does not return status information about Config Custom Lambda rules.</p>',
  },
)

export const ConfigRuleEvaluationStatusListSchema = t.Array(ConfigRuleEvaluationStatusSchema)

export const DescribeConfigRuleEvaluationStatusResponseSchema = t.Object(
  {
    ConfigRulesEvaluationStatus: t.Optional(
      t.Intersect([ConfigRuleEvaluationStatusListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const RuleLimitSchema = t.Integer({ minimum: 0, maximum: 50 })

export const DescribeConfigRuleEvaluationStatusRequestSchema = t.Object(
  {
    ConfigRuleNames: t.Optional(t.Intersect([ConfigRuleNamesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([RuleLimitSchema, t.Unknown()])),
  },
  { title: 'DescribeConfigRuleEvaluationStatusRequest', description: '<p/>' },
)

export const EmptiableStringWithCharLimit256Schema = t.String({ minLength: 0, maxLength: 256 })

export const ComplianceResourceTypesSchema = t.Array(StringWithCharLimit256Schema, {
  minItems: 0,
  maxItems: 100,
})

export const StringWithCharLimit128Schema = t.String({ minLength: 1, maxLength: 128 })

export const ScopeSchema = t.Object(
  {
    ComplianceResourceTypes: t.Optional(t.Intersect([ComplianceResourceTypesSchema, t.Unknown()])),
    TagKey: t.Optional(t.Intersect([StringWithCharLimit128Schema, t.Unknown()])),
    TagValue: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    ComplianceResourceId: t.Optional(t.Intersect([BaseResourceIdSchema, t.Unknown()])),
  },
  {
    description:
      'Defines which resources trigger an evaluation for an Config rule. The scope can include one or more resource types, a combination of a tag key and value, or a combination of one resource type and one resource ID. Specify a scope to constrain which resources trigger an evaluation for a rule. Otherwise, evaluations for the rule are triggered when any resource in your recording group changes in configuration.',
  },
)

export const OwnerSchema = t.UnionEnum(['CUSTOM_LAMBDA', 'AWS', 'CUSTOM_POLICY'], {
  default: undefined,
})

export const EventSourceSchema = t.Literal('aws.config')

export const MessageTypeSchema = t.UnionEnum(
  [
    'ConfigurationItemChangeNotification',
    'ConfigurationSnapshotDeliveryCompleted',
    'ScheduledNotification',
    'OversizedConfigurationItemChangeNotification',
  ],
  { default: undefined },
)

export const MaximumExecutionFrequencySchema = t.UnionEnum(
  ['One_Hour', 'Three_Hours', 'Six_Hours', 'Twelve_Hours', 'TwentyFour_Hours'],
  { default: undefined },
)

export const SourceDetailSchema = t.Object(
  {
    EventSource: t.Optional(t.Intersect([EventSourceSchema, t.Unknown()])),
    MessageType: t.Optional(t.Intersect([MessageTypeSchema, t.Unknown()])),
    MaximumExecutionFrequency: t.Optional(
      t.Intersect([MaximumExecutionFrequencySchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Provides the source and the message types that trigger Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic. You can specify the parameter values for <code>SourceDetail</code> only for custom rules. ',
  },
)

export const SourceDetailsSchema = t.Array(SourceDetailSchema, { minItems: 0, maxItems: 25 })

export const PolicyRuntimeSchema = t.String({
  pattern: 'guard\\-2\\.x\\.x',
  minLength: 1,
  maxLength: 64,
})

export const PolicyTextSchema = t.String({ minLength: 0, maxLength: 10000 })

export const CustomPolicyDetailsSchema = t.Object(
  {
    PolicyRuntime: t.Intersect([PolicyRuntimeSchema, t.Unknown()]),
    PolicyText: t.Intersect([PolicyTextSchema, t.Unknown()]),
    EnableDebugLogDelivery: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the runtime system, policy definition, and whether debug logging enabled. You can specify the following CustomPolicyDetails parameter values only for Config Custom Policy rules.',
  },
)

export const SourceSchema = t.Object(
  {
    Owner: t.Intersect([OwnerSchema, t.Unknown()]),
    SourceIdentifier: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    SourceDetails: t.Optional(t.Intersect([SourceDetailsSchema, t.Unknown()])),
    CustomPolicyDetails: t.Optional(t.Intersect([CustomPolicyDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the CustomPolicyDetails, the rule owner (<code>Amazon Web Services</code> for managed rules, <code>CUSTOM_POLICY</code> for Custom Policy rules, and <code>CUSTOM_LAMBDA</code> for Custom Lambda rules), the rule identifier, and the events that cause the evaluation of your Amazon Web Services resources.',
  },
)

export const ConfigRuleStateSchema = t.UnionEnum(
  ['ACTIVE', 'DELETING', 'DELETING_RESULTS', 'EVALUATING'],
  { default: undefined },
)

export const EvaluationModeSchema = t.UnionEnum(['DETECTIVE', 'PROACTIVE'], { default: undefined })

export const EvaluationModeConfigurationSchema = t.Object(
  { Mode: t.Optional(t.Intersect([EvaluationModeSchema, t.Unknown()])) },
  {
    description:
      'The configuration object for Config rule evaluation mode. The Supported valid values are Detective or Proactive.',
  },
)

export const EvaluationModesSchema = t.Array(EvaluationModeConfigurationSchema)

export const ConfigRuleSchema = t.Object(
  {
    ConfigRuleName: t.Optional(t.Intersect([ConfigRuleNameSchema, t.Unknown()])),
    ConfigRuleArn: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    ConfigRuleId: t.Optional(t.Intersect([StringWithCharLimit64Schema, t.Unknown()])),
    Description: t.Optional(t.Intersect([EmptiableStringWithCharLimit256Schema, t.Unknown()])),
    Scope: t.Optional(t.Intersect([ScopeSchema, t.Unknown()])),
    Source: t.Intersect([SourceSchema, t.Unknown()]),
    InputParameters: t.Optional(t.Intersect([StringWithCharLimit1024Schema, t.Unknown()])),
    MaximumExecutionFrequency: t.Optional(
      t.Intersect([MaximumExecutionFrequencySchema, t.Unknown()]),
    ),
    ConfigRuleState: t.Optional(t.Intersect([ConfigRuleStateSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    EvaluationModes: t.Optional(t.Intersect([EvaluationModesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Config rules evaluate the configuration settings of your Amazon Web Services resources. A rule can run when Config detects a configuration change to an Amazon Web Services resource or at a periodic frequency that you choose (for example, every 24 hours). There are two types of rules: <i>Config Managed Rules</i> and <i>Config Custom Rules</i>.</p> <p>Config Managed Rules are predefined, customizable rules created by Config. For a list of managed rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html">List of Config Managed Rules</a>.</p> <p>Config Custom Rules are rules that you create from scratch. There are two ways to create Config custom rules: with Lambda functions (<a href="https://docs.aws.amazon.com/config/latest/developerguide/gettingstarted-concepts.html#gettingstarted-concepts-function"> Lambda Developer Guide</a>) and with Guard (<a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>), a policy-as-code language. Config custom rules created with Lambda are called <i>Config Custom Lambda Rules</i> and Config custom rules created with Guard are called <i>Config Custom Policy Rules</i>.</p> <p>For more information about developing and using Config rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config.html">Evaluating Resource with Config Rules</a> in the <i>Config Developer Guide</i>.</p> <note> <p>You can use the Amazon Web Services CLI and Amazon Web Services SDKs if you want to create a rule that triggers evaluations for your resources when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.</p> </note>',
  },
)

export const ConfigRulesSchema = t.Array(ConfigRuleSchema)

export const DescribeConfigRulesResponseSchema = t.Object(
  {
    ConfigRules: t.Optional(t.Intersect([ConfigRulesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const DescribeConfigRulesFiltersSchema = t.Object(
  { EvaluationMode: t.Optional(t.Intersect([EvaluationModeSchema, t.Unknown()])) },
  {
    description:
      'Returns a filtered list of Detective or Proactive Config rules. By default, if the filter is not defined, this API returns an unfiltered list. For more information on Detective or Proactive Config rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config-rules.html"> <b>Evaluation Mode</b> </a> in the Config Developer Guide.',
  },
)

export const DescribeConfigRulesRequestSchema = t.Object(
  {
    ConfigRuleNames: t.Optional(t.Intersect([ConfigRuleNamesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([DescribeConfigRulesFiltersSchema, t.Unknown()])),
  },
  { title: 'DescribeConfigRulesRequest', description: '<p/>' },
)

export const AggregatedSourceTypeSchema = t.UnionEnum(['ACCOUNT', 'ORGANIZATION'], {
  default: undefined,
})

export const AggregatedSourceStatusTypeSchema = t.UnionEnum(['FAILED', 'SUCCEEDED', 'OUTDATED'], {
  default: undefined,
})

export const AggregatedSourceStatusSchema = t.Object(
  {
    SourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([AggregatedSourceTypeSchema, t.Unknown()])),
    AwsRegion: t.Optional(t.Intersect([AwsRegionSchema, t.Unknown()])),
    LastUpdateStatus: t.Optional(t.Intersect([AggregatedSourceStatusTypeSchema, t.Unknown()])),
    LastUpdateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The current sync status between the source and the aggregator account.' },
)

export const AggregatedSourceStatusListSchema = t.Array(AggregatedSourceStatusSchema)

export const DescribeConfigurationAggregatorSourcesStatusResponseSchema = t.Object({
  AggregatedSourceStatusList: t.Optional(
    t.Intersect([AggregatedSourceStatusListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AggregatedSourceStatusTypeListSchema = t.Array(AggregatedSourceStatusTypeSchema, {
  minItems: 1,
})

export const DescribeConfigurationAggregatorSourcesStatusRequestSchema = t.Object(
  {
    ConfigurationAggregatorName: t.Intersect([ConfigurationAggregatorNameSchema, t.Unknown()]),
    UpdateStatus: t.Optional(t.Intersect([AggregatedSourceStatusTypeListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  { title: 'DescribeConfigurationAggregatorSourcesStatusRequest' },
)

export const ConfigurationAggregatorArnSchema = t.String({
  pattern:
    'arn:aws[a-z\\-]*:config:[a-z\\-\\d]+:\\d+:config-aggregator/config-aggregator-[a-z\\d]+',
})

export const AccountAggregationSourceAccountListSchema = t.Array(AccountIdSchema, { minItems: 1 })

export const AggregatorRegionListSchema = t.Array(StringSchema, { minItems: 1 })

export const AccountAggregationSourceSchema = t.Object(
  {
    AccountIds: t.Intersect([AccountAggregationSourceAccountListSchema, t.Unknown()]),
    AllAwsRegions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AwsRegions: t.Optional(t.Intersect([AggregatorRegionListSchema, t.Unknown()])),
  },
  { description: 'A collection of accounts and regions.' },
)

export const AccountAggregationSourceListSchema = t.Array(AccountAggregationSourceSchema, {
  minItems: 0,
  maxItems: 1,
})

export const OrganizationAggregationSourceSchema = t.Object(
  {
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
    AwsRegions: t.Optional(t.Intersect([AggregatorRegionListSchema, t.Unknown()])),
    AllAwsRegions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'This object contains regions to set up the aggregator and an IAM role to retrieve organization details.',
  },
)

export const ConfigurationAggregatorSchema = t.Object(
  {
    ConfigurationAggregatorName: t.Optional(
      t.Intersect([ConfigurationAggregatorNameSchema, t.Unknown()]),
    ),
    ConfigurationAggregatorArn: t.Optional(
      t.Intersect([ConfigurationAggregatorArnSchema, t.Unknown()]),
    ),
    AccountAggregationSources: t.Optional(
      t.Intersect([AccountAggregationSourceListSchema, t.Unknown()]),
    ),
    OrganizationAggregationSource: t.Optional(
      t.Intersect([OrganizationAggregationSourceSchema, t.Unknown()]),
    ),
    CreationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
  },
  {
    description:
      'The details about the configuration aggregator, including information about source accounts, regions, and metadata of the aggregator. ',
  },
)

export const ConfigurationAggregatorListSchema = t.Array(ConfigurationAggregatorSchema)

export const DescribeConfigurationAggregatorsResponseSchema = t.Object({
  ConfigurationAggregators: t.Optional(
    t.Intersect([ConfigurationAggregatorListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ConfigurationAggregatorNameListSchema = t.Array(ConfigurationAggregatorNameSchema, {
  minItems: 0,
  maxItems: 10,
})

export const DescribeConfigurationAggregatorsRequestSchema = t.Object(
  {
    ConfigurationAggregatorNames: t.Optional(
      t.Intersect([ConfigurationAggregatorNameListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  { title: 'DescribeConfigurationAggregatorsRequest' },
)

export const RecorderStatusSchema = t.UnionEnum(['Pending', 'Success', 'Failure'], {
  default: undefined,
})

export const ConfigurationRecorderStatusSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastStartTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastStopTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    recording: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    lastStatus: t.Optional(t.Intersect([RecorderStatusSchema, t.Unknown()])),
    lastErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastStatusChangeTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The current status of the configuration recorder.</p> <note> <p>For a detailed status of recording events over time, add your Config events to CloudWatch metrics and use CloudWatch metrics.</p> </note>',
  },
)

export const ConfigurationRecorderStatusListSchema = t.Array(ConfigurationRecorderStatusSchema)

export const DescribeConfigurationRecorderStatusResponseSchema = t.Object(
  {
    ConfigurationRecordersStatus: t.Optional(
      t.Intersect([ConfigurationRecorderStatusListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The output for the <a>DescribeConfigurationRecorderStatus</a> action, in JSON format.',
  },
)

export const ConfigurationRecorderNameListSchema = t.Array(RecorderNameSchema)

export const DescribeConfigurationRecorderStatusRequestSchema = t.Object(
  {
    ConfigurationRecorderNames: t.Optional(
      t.Intersect([ConfigurationRecorderNameListSchema, t.Unknown()]),
    ),
  },
  {
    title: 'DescribeConfigurationRecorderStatusRequest',
    description: 'The input for the <a>DescribeConfigurationRecorderStatus</a> action.',
  },
)

export const AllSupportedSchema = t.Boolean()

export const IncludeGlobalResourceTypesSchema = t.Boolean()

export const ResourceTypeListSchema = t.Array(ResourceTypeSchema)

export const RecordingGroupSchema = t.Object(
  {
    allSupported: t.Optional(t.Intersect([AllSupportedSchema, t.Unknown()])),
    includeGlobalResourceTypes: t.Optional(
      t.Intersect([IncludeGlobalResourceTypesSchema, t.Unknown()]),
    ),
    resourceTypes: t.Optional(t.Intersect([ResourceTypeListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Specifies which Amazon Web Services resource types Config records for configuration changes. In the recording group, you specify whether you want to record all supported resource types or only specific types of resources.</p> <p>By default, Config records the configuration changes for all supported types of <i>regional resources</i> that Config discovers in the region in which it is running. Regional resources are tied to a region and can be used only in that region. Examples of regional resources are EC2 instances and EBS volumes.</p> <p>You can also have Config record supported types of <i>global resources</i>. Global resources are not tied to a specific region and can be used in all regions. The global resource types that Config supports include IAM users, groups, roles, and customer managed policies.</p> <important> <p>Global resource types onboarded to Config recording after February 2022 will only be recorded in the service\'s home region for the commercial partition and Amazon Web Services GovCloud (US) West for the GovCloud partition. You can view the Configuration Items for these new global resource types only in their home region and Amazon Web Services GovCloud (US) West.</p> <p>Supported global resource types onboarded before February 2022 such as <code>AWS::IAM::Group</code>, <code>AWS::IAM::Policy</code>, <code>AWS::IAM::Role</code>, <code>AWS::IAM::User</code> remain unchanged, and they will continue to deliver Configuration Items in all supported regions in Config. The change will only affect new global resource types onboarded after February 2022.</p> <p>To record global resource types onboarded after February 2022, enable All Supported Resource Types in the home region of the global resource type you want to record.</p> </important> <p>If you don\'t want Config to record all resources, you can specify which types of resources it will record with the <code>resourceTypes</code> parameter.</p> <p>For a list of supported resource types, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/resource-config-reference.html#supported-resources">Supported Resource Types</a>.</p> <p>For more information and a table of the Home Regions for Global Resource Types Onboarded after February 2022, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/select-resources.html">Selecting Which Resources Config Records</a>.</p>',
  },
)

export const ConfigurationRecorderSchema = t.Object(
  {
    name: t.Optional(t.Intersect([RecorderNameSchema, t.Unknown()])),
    roleARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    recordingGroup: t.Optional(t.Intersect([RecordingGroupSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the recording of configuration changes of an Amazon Web Services resource.',
  },
)

export const ConfigurationRecorderListSchema = t.Array(ConfigurationRecorderSchema)

export const DescribeConfigurationRecordersResponseSchema = t.Object(
  {
    ConfigurationRecorders: t.Optional(t.Intersect([ConfigurationRecorderListSchema, t.Unknown()])),
  },
  { description: 'The output for the <a>DescribeConfigurationRecorders</a> action.' },
)

export const DescribeConfigurationRecordersRequestSchema = t.Object(
  {
    ConfigurationRecorderNames: t.Optional(
      t.Intersect([ConfigurationRecorderNameListSchema, t.Unknown()]),
    ),
  },
  {
    title: 'DescribeConfigurationRecordersRequest',
    description: 'The input for the <a>DescribeConfigurationRecorders</a> action.',
  },
)

export const ControlsListSchema = t.Array(StringWithCharLimit128Schema, {
  minItems: 0,
  maxItems: 20,
})

export const ConformancePackRuleComplianceSchema = t.Object(
  {
    ConfigRuleName: t.Optional(t.Intersect([ConfigRuleNameSchema, t.Unknown()])),
    ComplianceType: t.Optional(t.Intersect([ConformancePackComplianceTypeSchema, t.Unknown()])),
    Controls: t.Optional(t.Intersect([ControlsListSchema, t.Unknown()])),
  },
  {
    description:
      'Compliance information of one or more Config rules within a conformance pack. You can filter using Config rule names and compliance types.',
  },
)

export const ConformancePackRuleComplianceListSchema = t.Array(
  ConformancePackRuleComplianceSchema,
  { minItems: 0, maxItems: 1000 },
)

export const DescribeConformancePackComplianceResponseSchema = t.Object({
  ConformancePackName: t.Intersect([ConformancePackNameSchema, t.Unknown()]),
  ConformancePackRuleComplianceList: t.Intersect([
    ConformancePackRuleComplianceListSchema,
    t.Unknown(),
  ]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ConformancePackConfigRuleNamesSchema = t.Array(StringWithCharLimit64Schema, {
  minItems: 0,
  maxItems: 10,
})

export const ConformancePackComplianceFiltersSchema = t.Object(
  {
    ConfigRuleNames: t.Optional(t.Intersect([ConformancePackConfigRuleNamesSchema, t.Unknown()])),
    ComplianceType: t.Optional(t.Intersect([ConformancePackComplianceTypeSchema, t.Unknown()])),
  },
  { description: 'Filters the conformance pack by compliance types and Config rule names.' },
)

export const DescribeConformancePackComplianceLimitSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const DescribeConformancePackComplianceRequestSchema = t.Object(
  {
    ConformancePackName: t.Intersect([ConformancePackNameSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([ConformancePackComplianceFiltersSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([DescribeConformancePackComplianceLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeConformancePackComplianceRequest' },
)

export const NoSuchConfigRuleInConformancePackExceptionSchema = t.Unknown()

export const ConformancePackIdSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ConformancePackArnSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ConformancePackStateSchema = t.UnionEnum(
  ['CREATE_IN_PROGRESS', 'CREATE_COMPLETE', 'CREATE_FAILED', 'DELETE_IN_PROGRESS', 'DELETE_FAILED'],
  { default: undefined },
)

export const StackArnSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ConformancePackStatusReasonSchema = t.String({ minLength: 0, maxLength: 2000 })

export const ConformancePackStatusDetailSchema = t.Object(
  {
    ConformancePackName: t.Intersect([ConformancePackNameSchema, t.Unknown()]),
    ConformancePackId: t.Intersect([ConformancePackIdSchema, t.Unknown()]),
    ConformancePackArn: t.Intersect([ConformancePackArnSchema, t.Unknown()]),
    ConformancePackState: t.Intersect([ConformancePackStateSchema, t.Unknown()]),
    StackArn: t.Intersect([StackArnSchema, t.Unknown()]),
    ConformancePackStatusReason: t.Optional(
      t.Intersect([ConformancePackStatusReasonSchema, t.Unknown()]),
    ),
    LastUpdateRequestedTime: t.Intersect([DateSchema, t.Unknown()]),
    LastUpdateCompletedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Status details of a conformance pack.' },
)

export const ConformancePackStatusDetailsListSchema = t.Array(ConformancePackStatusDetailSchema, {
  minItems: 0,
  maxItems: 25,
})

export const DescribeConformancePackStatusResponseSchema = t.Object({
  ConformancePackStatusDetails: t.Optional(
    t.Intersect([ConformancePackStatusDetailsListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ConformancePackNamesListSchema = t.Array(ConformancePackNameSchema, {
  minItems: 0,
  maxItems: 25,
})

export const PageSizeLimitSchema = t.Integer({ minimum: 0, maximum: 20 })

export const DescribeConformancePackStatusRequestSchema = t.Object(
  {
    ConformancePackNames: t.Optional(t.Intersect([ConformancePackNamesListSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PageSizeLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeConformancePackStatusRequest' },
)

export const DeliveryS3BucketSchema = t.String({ minLength: 0, maxLength: 63 })

export const DeliveryS3KeyPrefixSchema = t.String({ minLength: 0, maxLength: 1024 })

export const ParameterNameSchema = t.String({ minLength: 0, maxLength: 255 })

export const ParameterValueSchema = t.String({ minLength: 0, maxLength: 4096 })

export const ConformancePackInputParameterSchema = t.Object(
  {
    ParameterName: t.Intersect([ParameterNameSchema, t.Unknown()]),
    ParameterValue: t.Intersect([ParameterValueSchema, t.Unknown()]),
  },
  {
    description:
      'Input parameters in the form of key-value pairs for the conformance pack, both of which you define. Keys can have a maximum character length of 255 characters, and values can have a maximum length of 4096 characters.',
  },
)

export const ConformancePackInputParametersSchema = t.Array(ConformancePackInputParameterSchema, {
  minItems: 0,
  maxItems: 60,
})

export const SSMDocumentNameSchema = t.String({ pattern: '^[a-zA-Z0-9_\\-.:/]{3,200}$' })

export const SSMDocumentVersionSchema = t.String({
  pattern: '([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)',
})

export const TemplateSSMDocumentDetailsSchema = t.Object(
  {
    DocumentName: t.Intersect([SSMDocumentNameSchema, t.Unknown()]),
    DocumentVersion: t.Optional(t.Intersect([SSMDocumentVersionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>This API allows you to create a conformance pack template with an Amazon Web Services Systems Manager document (SSM document). To deploy a conformance pack using an SSM document, first create an SSM document with conformance pack content, and then provide the <code>DocumentName</code> in the <a href="https://docs.aws.amazon.com/config/latest/APIReference/API_PutConformancePack.html">PutConformancePack API</a>. You can also provide the <code>DocumentVersion</code>.</p> <p>The <code>TemplateSSMDocumentDetails</code> object contains the name of the SSM document and the version of the SSM document.</p>',
  },
)

export const ConformancePackDetailSchema = t.Object(
  {
    ConformancePackName: t.Intersect([ConformancePackNameSchema, t.Unknown()]),
    ConformancePackArn: t.Intersect([ConformancePackArnSchema, t.Unknown()]),
    ConformancePackId: t.Intersect([ConformancePackIdSchema, t.Unknown()]),
    DeliveryS3Bucket: t.Optional(t.Intersect([DeliveryS3BucketSchema, t.Unknown()])),
    DeliveryS3KeyPrefix: t.Optional(t.Intersect([DeliveryS3KeyPrefixSchema, t.Unknown()])),
    ConformancePackInputParameters: t.Optional(
      t.Intersect([ConformancePackInputParametersSchema, t.Unknown()]),
    ),
    LastUpdateRequestedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    TemplateSSMDocumentDetails: t.Optional(
      t.Intersect([TemplateSSMDocumentDetailsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Returns details of a conformance pack. A conformance pack is a collection of Config rules and remediation actions that can be easily deployed in an account and a region.',
  },
)

export const ConformancePackDetailListSchema = t.Array(ConformancePackDetailSchema, {
  minItems: 0,
  maxItems: 25,
})

export const DescribeConformancePacksResponseSchema = t.Object({
  ConformancePackDetails: t.Optional(t.Intersect([ConformancePackDetailListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeConformancePacksRequestSchema = t.Object(
  {
    ConformancePackNames: t.Optional(t.Intersect([ConformancePackNamesListSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PageSizeLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeConformancePacksRequest' },
)

export const DeliveryStatusSchema = t.UnionEnum(['Success', 'Failure', 'Not_Applicable'], {
  default: undefined,
})

export const ConfigExportDeliveryInfoSchema = t.Object(
  {
    lastStatus: t.Optional(t.Intersect([DeliveryStatusSchema, t.Unknown()])),
    lastErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastAttemptTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastSuccessfulTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    nextDeliveryTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'Provides status of the delivery of the snapshot or the configuration history to the specified Amazon S3 bucket. Also provides the status of notifications about the Amazon S3 delivery to the specified Amazon SNS topic.',
  },
)

export const ConfigStreamDeliveryInfoSchema = t.Object(
  {
    lastStatus: t.Optional(t.Intersect([DeliveryStatusSchema, t.Unknown()])),
    lastErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastStatusChangeTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'A list that contains the status of the delivery of the configuration stream notification to the Amazon SNS topic.',
  },
)

export const DeliveryChannelStatusSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    configSnapshotDeliveryInfo: t.Optional(
      t.Intersect([ConfigExportDeliveryInfoSchema, t.Unknown()]),
    ),
    configHistoryDeliveryInfo: t.Optional(
      t.Intersect([ConfigExportDeliveryInfoSchema, t.Unknown()]),
    ),
    configStreamDeliveryInfo: t.Optional(
      t.Intersect([ConfigStreamDeliveryInfoSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The status of a specified delivery channel.</p> <p>Valid values: <code>Success</code> | <code>Failure</code> </p>',
  },
)

export const DeliveryChannelStatusListSchema = t.Array(DeliveryChannelStatusSchema)

export const DescribeDeliveryChannelStatusResponseSchema = t.Object(
  {
    DeliveryChannelsStatus: t.Optional(t.Intersect([DeliveryChannelStatusListSchema, t.Unknown()])),
  },
  { description: 'The output for the <a>DescribeDeliveryChannelStatus</a> action.' },
)

export const DeliveryChannelNameListSchema = t.Array(ChannelNameSchema)

export const DescribeDeliveryChannelStatusRequestSchema = t.Object(
  { DeliveryChannelNames: t.Optional(t.Intersect([DeliveryChannelNameListSchema, t.Unknown()])) },
  {
    title: 'DescribeDeliveryChannelStatusRequest',
    description: 'The input for the <a>DeliveryChannelStatus</a> action.',
  },
)

export const ConfigSnapshotDeliveryPropertiesSchema = t.Object(
  { deliveryFrequency: t.Optional(t.Intersect([MaximumExecutionFrequencySchema, t.Unknown()])) },
  {
    description:
      '<p>Provides options for how often Config delivers configuration snapshots to the Amazon S3 bucket in your delivery channel.</p> <p>The frequency for a rule that triggers evaluations for your resources when Config delivers the configuration snapshot is set by one of two values, depending on which is less frequent:</p> <ul> <li> <p>The value for the <code>deliveryFrequency</code> parameter within the delivery channel configuration, which sets how often Config delivers configuration snapshots. This value also sets how often Config invokes evaluations for Config rules.</p> </li> <li> <p>The value for the <code>MaximumExecutionFrequency</code> parameter, which sets the maximum frequency with which Config invokes evaluations for the rule. For more information, see <a>ConfigRule</a>.</p> </li> </ul> <p>If the <code>deliveryFrequency</code> value is less frequent than the <code>MaximumExecutionFrequency</code> value for a rule, Config invokes the rule only as often as the <code>deliveryFrequency</code> value.</p> <ol> <li> <p>For example, you want your rule to run evaluations when Config delivers the configuration snapshot.</p> </li> <li> <p>You specify the <code>MaximumExecutionFrequency</code> value for <code>Six_Hours</code>. </p> </li> <li> <p>You then specify the delivery channel <code>deliveryFrequency</code> value for <code>TwentyFour_Hours</code>.</p> </li> <li> <p>Because the value for <code>deliveryFrequency</code> is less frequent than <code>MaximumExecutionFrequency</code>, Config invokes evaluations for the rule every 24 hours. </p> </li> </ol> <p>You should set the <code>MaximumExecutionFrequency</code> value to be at least as frequent as the <code>deliveryFrequency</code> value. You can view the <code>deliveryFrequency</code> value by using the <code>DescribeDeliveryChannnels</code> action.</p> <p>To update the <code>deliveryFrequency</code> with which Config delivers your configuration snapshots, use the <code>PutDeliveryChannel</code> action.</p>',
  },
)

export const DeliveryChannelSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
    s3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    s3KeyPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    s3KmsKeyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    snsTopicARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    configSnapshotDeliveryProperties: t.Optional(
      t.Intersect([ConfigSnapshotDeliveryPropertiesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The channel through which Config delivers notifications and updated configuration states.',
  },
)

export const DeliveryChannelListSchema = t.Array(DeliveryChannelSchema)

export const DescribeDeliveryChannelsResponseSchema = t.Object(
  { DeliveryChannels: t.Optional(t.Intersect([DeliveryChannelListSchema, t.Unknown()])) },
  { description: 'The output for the <a>DescribeDeliveryChannels</a> action.' },
)

export const DescribeDeliveryChannelsRequestSchema = t.Object(
  { DeliveryChannelNames: t.Optional(t.Intersect([DeliveryChannelNameListSchema, t.Unknown()])) },
  {
    title: 'DescribeDeliveryChannelsRequest',
    description: 'The input for the <a>DescribeDeliveryChannels</a> action.',
  },
)

export const OrganizationRuleStatusSchema = t.UnionEnum(
  [
    'CREATE_SUCCESSFUL',
    'CREATE_IN_PROGRESS',
    'CREATE_FAILED',
    'DELETE_SUCCESSFUL',
    'DELETE_FAILED',
    'DELETE_IN_PROGRESS',
    'UPDATE_SUCCESSFUL',
    'UPDATE_IN_PROGRESS',
    'UPDATE_FAILED',
  ],
  { default: undefined },
)

export const OrganizationConfigRuleStatusSchema = t.Object(
  {
    OrganizationConfigRuleName: t.Intersect([OrganizationConfigRuleNameSchema, t.Unknown()]),
    OrganizationRuleStatus: t.Intersect([OrganizationRuleStatusSchema, t.Unknown()]),
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastUpdateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Returns the status for an organization Config rule in an organization.' },
)

export const OrganizationConfigRuleStatusesSchema = t.Array(OrganizationConfigRuleStatusSchema)

export const DescribeOrganizationConfigRuleStatusesResponseSchema = t.Object({
  OrganizationConfigRuleStatuses: t.Optional(
    t.Intersect([OrganizationConfigRuleStatusesSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const OrganizationConfigRuleNamesSchema = t.Array(StringWithCharLimit64Schema, {
  minItems: 0,
  maxItems: 25,
})

export const CosmosPageLimitSchema = t.Integer({ minimum: 0, maximum: 100 })

export const DescribeOrganizationConfigRuleStatusesRequestSchema = t.Object(
  {
    OrganizationConfigRuleNames: t.Optional(
      t.Intersect([OrganizationConfigRuleNamesSchema, t.Unknown()]),
    ),
    Limit: t.Optional(t.Intersect([CosmosPageLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeOrganizationConfigRuleStatusesRequest' },
)

export const StringWithCharLimit256Min0Schema = t.String({ minLength: 0, maxLength: 256 })

export const StringWithCharLimit2048Schema = t.String({ minLength: 1, maxLength: 2048 })

export const ResourceTypesScopeSchema = t.Array(StringWithCharLimit256Schema, {
  minItems: 0,
  maxItems: 100,
})

export const StringWithCharLimit768Schema = t.String({ minLength: 1, maxLength: 768 })

export const OrganizationManagedRuleMetadataSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringWithCharLimit256Min0Schema, t.Unknown()])),
    RuleIdentifier: t.Intersect([StringWithCharLimit256Schema, t.Unknown()]),
    InputParameters: t.Optional(t.Intersect([StringWithCharLimit2048Schema, t.Unknown()])),
    MaximumExecutionFrequency: t.Optional(
      t.Intersect([MaximumExecutionFrequencySchema, t.Unknown()]),
    ),
    ResourceTypesScope: t.Optional(t.Intersect([ResourceTypesScopeSchema, t.Unknown()])),
    ResourceIdScope: t.Optional(t.Intersect([StringWithCharLimit768Schema, t.Unknown()])),
    TagKeyScope: t.Optional(t.Intersect([StringWithCharLimit128Schema, t.Unknown()])),
    TagValueScope: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
  },
  {
    description:
      'An object that specifies organization managed rule metadata such as resource type and ID of Amazon Web Services resource along with the rule identifier. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
  },
)

export const OrganizationConfigRuleTriggerTypeSchema = t.UnionEnum(
  [
    'ConfigurationItemChangeNotification',
    'OversizedConfigurationItemChangeNotification',
    'ScheduledNotification',
  ],
  { default: undefined },
)

export const OrganizationConfigRuleTriggerTypesSchema = t.Array(
  OrganizationConfigRuleTriggerTypeSchema,
)

export const OrganizationCustomRuleMetadataSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringWithCharLimit256Min0Schema, t.Unknown()])),
    LambdaFunctionArn: t.Intersect([StringWithCharLimit256Schema, t.Unknown()]),
    OrganizationConfigRuleTriggerTypes: t.Intersect([
      OrganizationConfigRuleTriggerTypesSchema,
      t.Unknown(),
    ]),
    InputParameters: t.Optional(t.Intersect([StringWithCharLimit2048Schema, t.Unknown()])),
    MaximumExecutionFrequency: t.Optional(
      t.Intersect([MaximumExecutionFrequencySchema, t.Unknown()]),
    ),
    ResourceTypesScope: t.Optional(t.Intersect([ResourceTypesScopeSchema, t.Unknown()])),
    ResourceIdScope: t.Optional(t.Intersect([StringWithCharLimit768Schema, t.Unknown()])),
    TagKeyScope: t.Optional(t.Intersect([StringWithCharLimit128Schema, t.Unknown()])),
    TagValueScope: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
  },
  {
    description:
      'An object that specifies organization custom rule metadata such as resource type, resource ID of Amazon Web Services resource, Lambda function ARN, and organization trigger types that trigger Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
  },
)

export const ExcludedAccountsSchema = t.Array(AccountIdSchema, { minItems: 0, maxItems: 1000 })

export const OrganizationConfigRuleTriggerTypeNoSNSchema = t.UnionEnum(
  ['ConfigurationItemChangeNotification', 'OversizedConfigurationItemChangeNotification'],
  { default: undefined },
)

export const OrganizationConfigRuleTriggerTypeNoSNsSchema = t.Array(
  OrganizationConfigRuleTriggerTypeNoSNSchema,
)

export const DebugLogDeliveryAccountsSchema = t.Array(AccountIdSchema, {
  minItems: 0,
  maxItems: 1000,
})

export const OrganizationCustomPolicyRuleMetadataNoPolicySchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringWithCharLimit256Min0Schema, t.Unknown()])),
    OrganizationConfigRuleTriggerTypes: t.Optional(
      t.Intersect([OrganizationConfigRuleTriggerTypeNoSNsSchema, t.Unknown()]),
    ),
    InputParameters: t.Optional(t.Intersect([StringWithCharLimit2048Schema, t.Unknown()])),
    MaximumExecutionFrequency: t.Optional(
      t.Intersect([MaximumExecutionFrequencySchema, t.Unknown()]),
    ),
    ResourceTypesScope: t.Optional(t.Intersect([ResourceTypesScopeSchema, t.Unknown()])),
    ResourceIdScope: t.Optional(t.Intersect([StringWithCharLimit768Schema, t.Unknown()])),
    TagKeyScope: t.Optional(t.Intersect([StringWithCharLimit128Schema, t.Unknown()])),
    TagValueScope: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    PolicyRuntime: t.Optional(t.Intersect([PolicyRuntimeSchema, t.Unknown()])),
    DebugLogDeliveryAccounts: t.Optional(
      t.Intersect([DebugLogDeliveryAccountsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'An object that specifies metadata for your organization Config Custom Policy rule including the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that trigger Config to evaluate Amazon Web Services resources against a rule.',
  },
)

export const OrganizationConfigRuleSchema = t.Object(
  {
    OrganizationConfigRuleName: t.Intersect([OrganizationConfigRuleNameSchema, t.Unknown()]),
    OrganizationConfigRuleArn: t.Intersect([StringWithCharLimit256Schema, t.Unknown()]),
    OrganizationManagedRuleMetadata: t.Optional(
      t.Intersect([OrganizationManagedRuleMetadataSchema, t.Unknown()]),
    ),
    OrganizationCustomRuleMetadata: t.Optional(
      t.Intersect([OrganizationCustomRuleMetadataSchema, t.Unknown()]),
    ),
    ExcludedAccounts: t.Optional(t.Intersect([ExcludedAccountsSchema, t.Unknown()])),
    LastUpdateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    OrganizationCustomPolicyRuleMetadata: t.Optional(
      t.Intersect([OrganizationCustomPolicyRuleMetadataNoPolicySchema, t.Unknown()]),
    ),
  },
  {
    description:
      'An organization Config rule that has information about Config rules that Config creates in member accounts.',
  },
)

export const OrganizationConfigRulesSchema = t.Array(OrganizationConfigRuleSchema)

export const DescribeOrganizationConfigRulesResponseSchema = t.Object({
  OrganizationConfigRules: t.Optional(t.Intersect([OrganizationConfigRulesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeOrganizationConfigRulesRequestSchema = t.Object(
  {
    OrganizationConfigRuleNames: t.Optional(
      t.Intersect([OrganizationConfigRuleNamesSchema, t.Unknown()]),
    ),
    Limit: t.Optional(t.Intersect([CosmosPageLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeOrganizationConfigRulesRequest' },
)

export const OrganizationResourceStatusSchema = t.UnionEnum(
  [
    'CREATE_SUCCESSFUL',
    'CREATE_IN_PROGRESS',
    'CREATE_FAILED',
    'DELETE_SUCCESSFUL',
    'DELETE_FAILED',
    'DELETE_IN_PROGRESS',
    'UPDATE_SUCCESSFUL',
    'UPDATE_IN_PROGRESS',
    'UPDATE_FAILED',
  ],
  { default: undefined },
)

export const OrganizationConformancePackStatusSchema = t.Object(
  {
    OrganizationConformancePackName: t.Intersect([
      OrganizationConformancePackNameSchema,
      t.Unknown(),
    ]),
    Status: t.Intersect([OrganizationResourceStatusSchema, t.Unknown()]),
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastUpdateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Returns the status for an organization conformance pack in an organization.' },
)

export const OrganizationConformancePackStatusesSchema = t.Array(
  OrganizationConformancePackStatusSchema,
)

export const DescribeOrganizationConformancePackStatusesResponseSchema = t.Object({
  OrganizationConformancePackStatuses: t.Optional(
    t.Intersect([OrganizationConformancePackStatusesSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const OrganizationConformancePackNamesSchema = t.Array(
  OrganizationConformancePackNameSchema,
  { minItems: 0, maxItems: 25 },
)

export const DescribeOrganizationConformancePackStatusesRequestSchema = t.Object(
  {
    OrganizationConformancePackNames: t.Optional(
      t.Intersect([OrganizationConformancePackNamesSchema, t.Unknown()]),
    ),
    Limit: t.Optional(t.Intersect([CosmosPageLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeOrganizationConformancePackStatusesRequest' },
)

export const OrganizationConformancePackSchema = t.Object(
  {
    OrganizationConformancePackName: t.Intersect([
      OrganizationConformancePackNameSchema,
      t.Unknown(),
    ]),
    OrganizationConformancePackArn: t.Intersect([StringWithCharLimit256Schema, t.Unknown()]),
    DeliveryS3Bucket: t.Optional(t.Intersect([DeliveryS3BucketSchema, t.Unknown()])),
    DeliveryS3KeyPrefix: t.Optional(t.Intersect([DeliveryS3KeyPrefixSchema, t.Unknown()])),
    ConformancePackInputParameters: t.Optional(
      t.Intersect([ConformancePackInputParametersSchema, t.Unknown()]),
    ),
    ExcludedAccounts: t.Optional(t.Intersect([ExcludedAccountsSchema, t.Unknown()])),
    LastUpdateTime: t.Intersect([DateSchema, t.Unknown()]),
  },
  {
    description:
      'An organization conformance pack that has information about conformance packs that Config creates in member accounts. ',
  },
)

export const OrganizationConformancePacksSchema = t.Array(OrganizationConformancePackSchema)

export const DescribeOrganizationConformancePacksResponseSchema = t.Object({
  OrganizationConformancePacks: t.Optional(
    t.Intersect([OrganizationConformancePacksSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeOrganizationConformancePacksRequestSchema = t.Object(
  {
    OrganizationConformancePackNames: t.Optional(
      t.Intersect([OrganizationConformancePackNamesSchema, t.Unknown()]),
    ),
    Limit: t.Optional(t.Intersect([CosmosPageLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeOrganizationConformancePacksRequest' },
)

export const PendingAggregationRequestSchema = t.Object(
  {
    RequesterAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    RequesterAwsRegion: t.Optional(t.Intersect([AwsRegionSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the account ID and region of an aggregator account that is requesting authorization but is not yet authorized.',
  },
)

export const PendingAggregationRequestListSchema = t.Array(PendingAggregationRequestSchema)

export const DescribePendingAggregationRequestsResponseSchema = t.Object({
  PendingAggregationRequests: t.Optional(
    t.Intersect([PendingAggregationRequestListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribePendingAggregationRequestsLimitSchema = t.Integer({ minimum: 0, maximum: 20 })

export const DescribePendingAggregationRequestsRequestSchema = t.Object(
  {
    Limit: t.Optional(t.Intersect([DescribePendingAggregationRequestsLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribePendingAggregationRequestsRequest' },
)

export const RemediationTargetTypeSchema = t.Literal('SSM_DOCUMENT')

export const ResourceValueTypeSchema = t.Literal('RESOURCE_ID')

export const ResourceValueSchema = t.Object(
  { Value: t.Intersect([ResourceValueTypeSchema, t.Unknown()]) },
  { description: 'The dynamic value of the resource.' },
)

export const StaticParameterValuesSchema = t.Array(StringWithCharLimit256Schema, {
  minItems: 0,
  maxItems: 25,
})

export const StaticValueSchema = t.Object(
  { Values: t.Intersect([StaticParameterValuesSchema, t.Unknown()]) },
  { description: 'The static value of the resource.' },
)

export const RemediationParameterValueSchema = t.Object(
  {
    ResourceValue: t.Optional(t.Intersect([ResourceValueSchema, t.Unknown()])),
    StaticValue: t.Optional(t.Intersect([StaticValueSchema, t.Unknown()])),
  },
  {
    description:
      'The value is either a dynamic (resource) value or a static value. You must select either a dynamic value or a static value.',
  },
)

export const RemediationParametersSchema = t.Record(t.String(), RemediationParameterValueSchema, {
  minProperties: 0,
  maxProperties: 25,
})

export const PercentageSchema = t.Integer({ minimum: 1, maximum: 100 })

export const SsmControlsSchema = t.Object(
  {
    ConcurrentExecutionRatePercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    ErrorPercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
  },
  { description: 'Amazon Web Services Systems Manager (SSM) specific remediation controls.' },
)

export const ExecutionControlsSchema = t.Object(
  { SsmControls: t.Optional(t.Intersect([SsmControlsSchema, t.Unknown()])) },
  { description: 'The controls that Config uses for executing remediations.' },
)

export const AutoRemediationAttemptsSchema = t.Integer({ minimum: 1, maximum: 25 })

export const AutoRemediationAttemptSecondsSchema = t.Integer({ minimum: 1, maximum: 2678000 })

export const RemediationConfigurationSchema = t.Object(
  {
    ConfigRuleName: t.Intersect([ConfigRuleNameSchema, t.Unknown()]),
    TargetType: t.Intersect([RemediationTargetTypeSchema, t.Unknown()]),
    TargetId: t.Intersect([StringWithCharLimit256Schema, t.Unknown()]),
    TargetVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([RemediationParametersSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Automatic: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ExecutionControls: t.Optional(t.Intersect([ExecutionControlsSchema, t.Unknown()])),
    MaximumAutomaticAttempts: t.Optional(t.Intersect([AutoRemediationAttemptsSchema, t.Unknown()])),
    RetryAttemptSeconds: t.Optional(
      t.Intersect([AutoRemediationAttemptSecondsSchema, t.Unknown()]),
    ),
    Arn: t.Optional(t.Intersect([StringWithCharLimit1024Schema, t.Unknown()])),
    CreatedByService: t.Optional(t.Intersect([StringWithCharLimit1024Schema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the details about the remediation configuration that includes the remediation action, parameters, and data to execute the action.',
  },
)

export const RemediationConfigurationsSchema = t.Array(RemediationConfigurationSchema, {
  minItems: 0,
  maxItems: 25,
})

export const DescribeRemediationConfigurationsResponseSchema = t.Object({
  RemediationConfigurations: t.Optional(
    t.Intersect([RemediationConfigurationsSchema, t.Unknown()]),
  ),
})

export const DescribeRemediationConfigurationsRequestSchema = t.Object(
  { ConfigRuleNames: t.Intersect([ConfigRuleNamesSchema, t.Unknown()]) },
  { title: 'DescribeRemediationConfigurationsRequest' },
)

export const RemediationExceptionSchema = t.Object(
  {
    ConfigRuleName: t.Intersect([ConfigRuleNameSchema, t.Unknown()]),
    ResourceType: t.Intersect([StringWithCharLimit256Schema, t.Unknown()]),
    ResourceId: t.Intersect([StringWithCharLimit1024Schema, t.Unknown()]),
    Message: t.Optional(t.Intersect([StringWithCharLimit1024Schema, t.Unknown()])),
    ExpirationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the details about the remediation exception. The details include the rule name, an explanation of an exception, the time when the exception will be deleted, the resource ID, and resource type. ',
  },
)

export const RemediationExceptionsSchema = t.Array(RemediationExceptionSchema, {
  minItems: 0,
  maxItems: 25,
})

export const DescribeRemediationExceptionsResponseSchema = t.Object({
  RemediationExceptions: t.Optional(t.Intersect([RemediationExceptionsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeRemediationExceptionsRequestSchema = t.Object(
  {
    ConfigRuleName: t.Intersect([ConfigRuleNameSchema, t.Unknown()]),
    ResourceKeys: t.Optional(t.Intersect([RemediationExceptionResourceKeysSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeRemediationExceptionsRequest' },
)

export const RemediationExecutionStateSchema = t.UnionEnum(
  ['QUEUED', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED'],
  { default: undefined },
)

export const RemediationExecutionStepStateSchema = t.UnionEnum(['SUCCEEDED', 'PENDING', 'FAILED'], {
  default: undefined,
})

export const RemediationExecutionStepSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([RemediationExecutionStepStateSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    StopTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Name of the step from the SSM document.' },
)

export const RemediationExecutionStepsSchema = t.Array(RemediationExecutionStepSchema)

export const RemediationExecutionStatusSchema = t.Object(
  {
    ResourceKey: t.Optional(ResourceKeySchema),
    State: t.Optional(t.Intersect([RemediationExecutionStateSchema, t.Unknown()])),
    StepDetails: t.Optional(t.Intersect([RemediationExecutionStepsSchema, t.Unknown()])),
    InvocationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'Provides details of the current status of the invoked remediation action for that resource.',
  },
)

export const RemediationExecutionStatusesSchema = t.Array(RemediationExecutionStatusSchema)

export const DescribeRemediationExecutionStatusResponseSchema = t.Object({
  RemediationExecutionStatuses: t.Optional(
    t.Intersect([RemediationExecutionStatusesSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeRemediationExecutionStatusRequestSchema = t.Object(
  {
    ConfigRuleName: t.Intersect([ConfigRuleNameSchema, t.Unknown()]),
    ResourceKeys: t.Optional(t.Intersect([ResourceKeysSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeRemediationExecutionStatusRequest' },
)

export const RetentionPeriodInDaysSchema = t.Integer({ minimum: 30, maximum: 2557 })

export const RetentionConfigurationSchema = t.Object(
  {
    Name: t.Intersect([RetentionConfigurationNameSchema, t.Unknown()]),
    RetentionPeriodInDays: t.Intersect([RetentionPeriodInDaysSchema, t.Unknown()]),
  },
  {
    description:
      'An object with the name of the retention configuration and the retention period in days. The object stores the configuration for data retention in Config.',
  },
)

export const RetentionConfigurationListSchema = t.Array(RetentionConfigurationSchema)

export const DescribeRetentionConfigurationsResponseSchema = t.Object({
  RetentionConfigurations: t.Optional(t.Intersect([RetentionConfigurationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const RetentionConfigurationNameListSchema = t.Array(RetentionConfigurationNameSchema, {
  minItems: 0,
  maxItems: 1,
})

export const DescribeRetentionConfigurationsRequestSchema = t.Object(
  {
    RetentionConfigurationNames: t.Optional(
      t.Intersect([RetentionConfigurationNameListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeRetentionConfigurationsRequest' },
)

export const EvaluationResultQualifierSchema = t.Object(
  {
    ConfigRuleName: t.Optional(t.Intersect([ConfigRuleNameSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([BaseResourceIdSchema, t.Unknown()])),
    EvaluationMode: t.Optional(t.Intersect([EvaluationModeSchema, t.Unknown()])),
  },
  {
    description:
      'Identifies an Config rule that evaluated an Amazon Web Services resource, and provides the type and ID of the resource that the rule evaluated.',
  },
)

export const ResourceEvaluationIdSchema = t.String({ minLength: 1, maxLength: 128 })

export const EvaluationResultIdentifierSchema = t.Object(
  {
    EvaluationResultQualifier: t.Optional(
      t.Intersect([EvaluationResultQualifierSchema, t.Unknown()]),
    ),
    OrderingTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ResourceEvaluationId: t.Optional(t.Intersect([ResourceEvaluationIdSchema, t.Unknown()])),
  },
  { description: 'Uniquely identifies an evaluation result.' },
)

export const AggregateEvaluationResultSchema = t.Object(
  {
    EvaluationResultIdentifier: t.Optional(
      t.Intersect([EvaluationResultIdentifierSchema, t.Unknown()]),
    ),
    ComplianceType: t.Optional(t.Intersect([ComplianceTypeSchema, t.Unknown()])),
    ResultRecordedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ConfigRuleInvokedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    Annotation: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    AwsRegion: t.Optional(t.Intersect([AwsRegionSchema, t.Unknown()])),
  },
  {
    description:
      'The details of an Config evaluation for an account ID and region in an aggregator. Provides the Amazon Web Services resource that was evaluated, the compliance of the resource, related time stamps, and supplementary information. ',
  },
)

export const AggregateEvaluationResultListSchema = t.Array(AggregateEvaluationResultSchema)

export const GetAggregateComplianceDetailsByConfigRuleResponseSchema = t.Object({
  AggregateEvaluationResults: t.Optional(
    t.Intersect([AggregateEvaluationResultListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetAggregateComplianceDetailsByConfigRuleRequestSchema = t.Object(
  {
    ConfigurationAggregatorName: t.Intersect([ConfigurationAggregatorNameSchema, t.Unknown()]),
    ConfigRuleName: t.Intersect([ConfigRuleNameSchema, t.Unknown()]),
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    AwsRegion: t.Intersect([AwsRegionSchema, t.Unknown()]),
    ComplianceType: t.Optional(t.Intersect([ComplianceTypeSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetAggregateComplianceDetailsByConfigRuleRequest' },
)

export const ComplianceSummarySchema = t.Object(
  {
    CompliantResourceCount: t.Optional(
      t.Intersect([ComplianceContributorCountSchema, t.Unknown()]),
    ),
    NonCompliantResourceCount: t.Optional(
      t.Intersect([ComplianceContributorCountSchema, t.Unknown()]),
    ),
    ComplianceSummaryTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'The number of Config rules or Amazon Web Services resources that are compliant and noncompliant.',
  },
)

export const AggregateComplianceCountSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    ComplianceSummary: t.Optional(t.Intersect([ComplianceSummarySchema, t.Unknown()])),
  },
  {
    description:
      'Returns the number of compliant and noncompliant rules for one or more accounts and regions in an aggregator.',
  },
)

export const AggregateComplianceCountListSchema = t.Array(AggregateComplianceCountSchema)

export const GetAggregateConfigRuleComplianceSummaryResponseSchema = t.Object({
  GroupByKey: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
  AggregateComplianceCounts: t.Optional(
    t.Intersect([AggregateComplianceCountListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ConfigRuleComplianceSummaryFiltersSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    AwsRegion: t.Optional(t.Intersect([AwsRegionSchema, t.Unknown()])),
  },
  { description: 'Filters the results based on the account IDs and regions.' },
)

export const ConfigRuleComplianceSummaryGroupKeySchema = t.UnionEnum(['ACCOUNT_ID', 'AWS_REGION'], {
  default: undefined,
})

export const GetAggregateConfigRuleComplianceSummaryRequestSchema = t.Object(
  {
    ConfigurationAggregatorName: t.Intersect([ConfigurationAggregatorNameSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([ConfigRuleComplianceSummaryFiltersSchema, t.Unknown()])),
    GroupByKey: t.Optional(t.Intersect([ConfigRuleComplianceSummaryGroupKeySchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([GroupByAPILimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetAggregateConfigRuleComplianceSummaryRequest' },
)

export const AggregateConformancePackComplianceCountSchema = t.Object(
  {
    CompliantConformancePackCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NonCompliantConformancePackCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The number of conformance packs that are compliant and noncompliant.' },
)

export const AggregateConformancePackComplianceSummarySchema = t.Object(
  {
    ComplianceSummary: t.Optional(
      t.Intersect([AggregateConformancePackComplianceCountSchema, t.Unknown()]),
    ),
    GroupName: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
  },
  { description: 'Provides a summary of compliance based on either account ID or region. ' },
)

export const AggregateConformancePackComplianceSummaryListSchema = t.Array(
  AggregateConformancePackComplianceSummarySchema,
)

export const GetAggregateConformancePackComplianceSummaryResponseSchema = t.Object({
  AggregateConformancePackComplianceSummaries: t.Optional(
    t.Intersect([AggregateConformancePackComplianceSummaryListSchema, t.Unknown()]),
  ),
  GroupByKey: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AggregateConformancePackComplianceSummaryFiltersSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    AwsRegion: t.Optional(t.Intersect([AwsRegionSchema, t.Unknown()])),
  },
  { description: 'Filters the results based on account ID and region. ' },
)

export const AggregateConformancePackComplianceSummaryGroupKeySchema = t.UnionEnum(
  ['ACCOUNT_ID', 'AWS_REGION'],
  { default: undefined },
)

export const GetAggregateConformancePackComplianceSummaryRequestSchema = t.Object(
  {
    ConfigurationAggregatorName: t.Intersect([ConfigurationAggregatorNameSchema, t.Unknown()]),
    Filters: t.Optional(
      t.Intersect([AggregateConformancePackComplianceSummaryFiltersSchema, t.Unknown()]),
    ),
    GroupByKey: t.Optional(
      t.Intersect([AggregateConformancePackComplianceSummaryGroupKeySchema, t.Unknown()]),
    ),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetAggregateConformancePackComplianceSummaryRequest' },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const GroupedResourceCountSchema = t.Object(
  {
    GroupName: t.Intersect([StringWithCharLimit256Schema, t.Unknown()]),
    ResourceCount: t.Intersect([LongSchema, t.Unknown()]),
  },
  { description: 'The count of resources that are grouped by the group name.' },
)

export const GroupedResourceCountListSchema = t.Array(GroupedResourceCountSchema)

export const GetAggregateDiscoveredResourceCountsResponseSchema = t.Object({
  TotalDiscoveredResources: t.Intersect([LongSchema, t.Unknown()]),
  GroupByKey: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
  GroupedResourceCounts: t.Optional(t.Intersect([GroupedResourceCountListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ResourceCountFiltersSchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([AwsRegionSchema, t.Unknown()])),
  },
  { description: 'Filters the resource count based on account ID, region, and resource type.' },
)

export const ResourceCountGroupKeySchema = t.UnionEnum(
  ['RESOURCE_TYPE', 'ACCOUNT_ID', 'AWS_REGION'],
  { default: undefined },
)

export const GetAggregateDiscoveredResourceCountsRequestSchema = t.Object(
  {
    ConfigurationAggregatorName: t.Intersect([ConfigurationAggregatorNameSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([ResourceCountFiltersSchema, t.Unknown()])),
    GroupByKey: t.Optional(t.Intersect([ResourceCountGroupKeySchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([GroupByAPILimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetAggregateDiscoveredResourceCountsRequest' },
)

export const ConfigurationItemMD5HashSchema = t.String()

export const ValueSchema = t.String()

export const TagsSchema = t.Record(t.String(), ValueSchema)

export const RelatedEventSchema = t.String()

export const RelatedEventListSchema = t.Array(RelatedEventSchema)

export const RelationshipNameSchema = t.String()

export const RelationshipSchema = t.Object(
  {
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    resourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    resourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    relationshipName: t.Optional(t.Intersect([RelationshipNameSchema, t.Unknown()])),
  },
  { description: 'The relationship of the related resource to the main resource.' },
)

export const RelationshipListSchema = t.Array(RelationshipSchema)

export const ConfigurationItemSchema = t.Object(
  {
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    accountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    configurationItemCaptureTime: t.Optional(
      t.Intersect([ConfigurationItemCaptureTimeSchema, t.Unknown()]),
    ),
    configurationItemStatus: t.Optional(t.Intersect([ConfigurationItemStatusSchema, t.Unknown()])),
    configurationStateId: t.Optional(t.Intersect([ConfigurationStateIdSchema, t.Unknown()])),
    configurationItemMD5Hash: t.Optional(
      t.Intersect([ConfigurationItemMD5HashSchema, t.Unknown()]),
    ),
    arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    resourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    resourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    awsRegion: t.Optional(t.Intersect([AwsRegionSchema, t.Unknown()])),
    availabilityZone: t.Optional(t.Intersect([AvailabilityZoneSchema, t.Unknown()])),
    resourceCreationTime: t.Optional(t.Intersect([ResourceCreationTimeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    relatedEvents: t.Optional(t.Intersect([RelatedEventListSchema, t.Unknown()])),
    relationships: t.Optional(t.Intersect([RelationshipListSchema, t.Unknown()])),
    configuration: t.Optional(t.Intersect([ConfigurationSchema, t.Unknown()])),
    supplementaryConfiguration: t.Optional(
      t.Intersect([SupplementaryConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'A list that contains detailed configurations of a specified resource.' },
)

export const GetAggregateResourceConfigResponseSchema = t.Object({
  ConfigurationItem: t.Optional(t.Intersect([ConfigurationItemSchema, t.Unknown()])),
})

export const GetAggregateResourceConfigRequestSchema = t.Object(
  {
    ConfigurationAggregatorName: t.Intersect([ConfigurationAggregatorNameSchema, t.Unknown()]),
    ResourceIdentifier: t.Intersect([AggregateResourceIdentifierSchema, t.Unknown()]),
  },
  { title: 'GetAggregateResourceConfigRequest' },
)

export const OversizedConfigurationItemExceptionSchema = t.Unknown()

export const ResourceNotDiscoveredExceptionSchema = t.Unknown()

export const EvaluationResultSchema = t.Object(
  {
    EvaluationResultIdentifier: t.Optional(
      t.Intersect([EvaluationResultIdentifierSchema, t.Unknown()]),
    ),
    ComplianceType: t.Optional(t.Intersect([ComplianceTypeSchema, t.Unknown()])),
    ResultRecordedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ConfigRuleInvokedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    Annotation: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    ResultToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The details of an Config evaluation. Provides the Amazon Web Services resource that was evaluated, the compliance of the resource, related time stamps, and supplementary information.',
  },
)

export const EvaluationResultsSchema = t.Array(EvaluationResultSchema)

export const GetComplianceDetailsByConfigRuleResponseSchema = t.Object(
  {
    EvaluationResults: t.Optional(t.Intersect([EvaluationResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const GetComplianceDetailsByConfigRuleRequestSchema = t.Object(
  {
    ConfigRuleName: t.Intersect([StringWithCharLimit64Schema, t.Unknown()]),
    ComplianceTypes: t.Optional(t.Intersect([ComplianceTypesSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetComplianceDetailsByConfigRuleRequest', description: '<p/>' },
)

export const GetComplianceDetailsByResourceResponseSchema = t.Object(
  {
    EvaluationResults: t.Optional(t.Intersect([EvaluationResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const GetComplianceDetailsByResourceRequestSchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([BaseResourceIdSchema, t.Unknown()])),
    ComplianceTypes: t.Optional(t.Intersect([ComplianceTypesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceEvaluationId: t.Optional(t.Intersect([ResourceEvaluationIdSchema, t.Unknown()])),
  },
  { title: 'GetComplianceDetailsByResourceRequest', description: '<p/>' },
)

export const GetComplianceSummaryByConfigRuleResponseSchema = t.Object(
  { ComplianceSummary: t.Optional(t.Intersect([ComplianceSummarySchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const ComplianceSummaryByResourceTypeSchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    ComplianceSummary: t.Optional(t.Intersect([ComplianceSummarySchema, t.Unknown()])),
  },
  {
    description:
      'The number of Amazon Web Services resources of a specific type that are compliant or noncompliant, up to a maximum of 100 for each.',
  },
)

export const ComplianceSummariesByResourceTypeSchema = t.Array(
  ComplianceSummaryByResourceTypeSchema,
)

export const GetComplianceSummaryByResourceTypeResponseSchema = t.Object(
  {
    ComplianceSummariesByResourceType: t.Optional(
      t.Intersect([ComplianceSummariesByResourceTypeSchema, t.Unknown()]),
    ),
  },
  { description: '<p/>' },
)

export const ResourceTypesSchema = t.Array(StringWithCharLimit256Schema, {
  minItems: 0,
  maxItems: 20,
})

export const GetComplianceSummaryByResourceTypeRequestSchema = t.Object(
  { ResourceTypes: t.Optional(t.Intersect([ResourceTypesSchema, t.Unknown()])) },
  { title: 'GetComplianceSummaryByResourceTypeRequest', description: '<p/>' },
)

export const AnnotationSchema = t.String({ minLength: 0, maxLength: 256 })

export const ConformancePackEvaluationResultSchema = t.Object(
  {
    ComplianceType: t.Intersect([ConformancePackComplianceTypeSchema, t.Unknown()]),
    EvaluationResultIdentifier: EvaluationResultIdentifierSchema,
    ConfigRuleInvokedTime: t.Intersect([DateSchema, t.Unknown()]),
    ResultRecordedTime: t.Intersect([DateSchema, t.Unknown()]),
    Annotation: t.Optional(t.Intersect([AnnotationSchema, t.Unknown()])),
  },
  {
    description:
      'The details of a conformance pack evaluation. Provides Config rule and Amazon Web Services resource type that was evaluated, the compliance of the conformance pack, related time stamps, and supplementary information. ',
  },
)

export const ConformancePackRuleEvaluationResultsListSchema = t.Array(
  ConformancePackEvaluationResultSchema,
  { minItems: 0, maxItems: 100 },
)

export const GetConformancePackComplianceDetailsResponseSchema = t.Object({
  ConformancePackName: t.Intersect([ConformancePackNameSchema, t.Unknown()]),
  ConformancePackRuleEvaluationResults: t.Optional(
    t.Intersect([ConformancePackRuleEvaluationResultsListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ConformancePackComplianceResourceIdsSchema = t.Array(StringWithCharLimit256Schema, {
  minItems: 0,
  maxItems: 5,
})

export const ConformancePackEvaluationFiltersSchema = t.Object(
  {
    ConfigRuleNames: t.Optional(t.Intersect([ConformancePackConfigRuleNamesSchema, t.Unknown()])),
    ComplianceType: t.Optional(t.Intersect([ConformancePackComplianceTypeSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    ResourceIds: t.Optional(t.Intersect([ConformancePackComplianceResourceIdsSchema, t.Unknown()])),
  },
  {
    description:
      'Filters a conformance pack by Config rule names, compliance types, Amazon Web Services resource types, and resource IDs.',
  },
)

export const GetConformancePackComplianceDetailsLimitSchema = t.Integer({
  minimum: 0,
  maximum: 100,
})

export const GetConformancePackComplianceDetailsRequestSchema = t.Object(
  {
    ConformancePackName: t.Intersect([ConformancePackNameSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([ConformancePackEvaluationFiltersSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([GetConformancePackComplianceDetailsLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetConformancePackComplianceDetailsRequest' },
)

export const ConformancePackComplianceSummarySchema = t.Object(
  {
    ConformancePackName: t.Intersect([ConformancePackNameSchema, t.Unknown()]),
    ConformancePackComplianceStatus: t.Intersect([
      ConformancePackComplianceTypeSchema,
      t.Unknown(),
    ]),
  },
  { description: 'Summary includes the name and status of the conformance pack.' },
)

export const ConformancePackComplianceSummaryListSchema = t.Array(
  ConformancePackComplianceSummarySchema,
  { minItems: 1, maxItems: 5 },
)

export const GetConformancePackComplianceSummaryResponseSchema = t.Object({
  ConformancePackComplianceSummaryList: t.Optional(
    t.Intersect([ConformancePackComplianceSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ConformancePackNamesToSummarizeListSchema = t.Array(ConformancePackNameSchema, {
  minItems: 1,
  maxItems: 5,
})

export const GetConformancePackComplianceSummaryRequestSchema = t.Object(
  {
    ConformancePackNames: t.Intersect([ConformancePackNamesToSummarizeListSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([PageSizeLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetConformancePackComplianceSummaryRequest' },
)

export const GetCustomRulePolicyResponseSchema = t.Object({
  PolicyText: t.Optional(t.Intersect([PolicyTextSchema, t.Unknown()])),
})

export const GetCustomRulePolicyRequestSchema = t.Object(
  { ConfigRuleName: t.Optional(t.Intersect([ConfigRuleNameSchema, t.Unknown()])) },
  { title: 'GetCustomRulePolicyRequest' },
)

export const ResourceCountSchema = t.Object(
  {
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    count: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'An object that contains the resource type and the number of resources.' },
)

export const ResourceCountsSchema = t.Array(ResourceCountSchema)

export const GetDiscoveredResourceCountsResponseSchema = t.Object({
  totalDiscoveredResources: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  resourceCounts: t.Optional(t.Intersect([ResourceCountsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetDiscoveredResourceCountsRequestSchema = t.Object(
  {
    resourceTypes: t.Optional(t.Intersect([ResourceTypesSchema, t.Unknown()])),
    limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetDiscoveredResourceCountsRequest' },
)

export const MemberAccountRuleStatusSchema = t.UnionEnum(
  [
    'CREATE_SUCCESSFUL',
    'CREATE_IN_PROGRESS',
    'CREATE_FAILED',
    'DELETE_SUCCESSFUL',
    'DELETE_FAILED',
    'DELETE_IN_PROGRESS',
    'UPDATE_SUCCESSFUL',
    'UPDATE_IN_PROGRESS',
    'UPDATE_FAILED',
  ],
  { default: undefined },
)

export const MemberAccountStatusSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    ConfigRuleName: t.Intersect([StringWithCharLimit64Schema, t.Unknown()]),
    MemberAccountRuleStatus: t.Intersect([MemberAccountRuleStatusSchema, t.Unknown()]),
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastUpdateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'Organization Config rule creation or deletion status in each member account. This includes the name of the rule, the status, error code and error message when the rule creation or deletion failed.',
  },
)

export const OrganizationConfigRuleDetailedStatusSchema = t.Array(MemberAccountStatusSchema)

export const GetOrganizationConfigRuleDetailedStatusResponseSchema = t.Object({
  OrganizationConfigRuleDetailedStatus: t.Optional(
    t.Intersect([OrganizationConfigRuleDetailedStatusSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const StatusDetailFiltersSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    MemberAccountRuleStatus: t.Optional(t.Intersect([MemberAccountRuleStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Status filter object to filter results based on specific member account ID or status type for an organization Config rule. ',
  },
)

export const GetOrganizationConfigRuleDetailedStatusRequestSchema = t.Object(
  {
    OrganizationConfigRuleName: t.Intersect([OrganizationConfigRuleNameSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([StatusDetailFiltersSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([CosmosPageLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetOrganizationConfigRuleDetailedStatusRequest' },
)

export const OrganizationResourceDetailedStatusSchema = t.UnionEnum(
  [
    'CREATE_SUCCESSFUL',
    'CREATE_IN_PROGRESS',
    'CREATE_FAILED',
    'DELETE_SUCCESSFUL',
    'DELETE_FAILED',
    'DELETE_IN_PROGRESS',
    'UPDATE_SUCCESSFUL',
    'UPDATE_IN_PROGRESS',
    'UPDATE_FAILED',
  ],
  { default: undefined },
)

export const OrganizationConformancePackDetailedStatusSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    ConformancePackName: t.Intersect([StringWithCharLimit256Schema, t.Unknown()]),
    Status: t.Intersect([OrganizationResourceDetailedStatusSchema, t.Unknown()]),
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastUpdateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'Organization conformance pack creation or deletion status in each member account. This includes the name of the conformance pack, the status, error code and error message when the conformance pack creation or deletion failed. ',
  },
)

export const OrganizationConformancePackDetailedStatusesSchema = t.Array(
  OrganizationConformancePackDetailedStatusSchema,
)

export const GetOrganizationConformancePackDetailedStatusResponseSchema = t.Object({
  OrganizationConformancePackDetailedStatuses: t.Optional(
    t.Intersect([OrganizationConformancePackDetailedStatusesSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const OrganizationResourceDetailedStatusFiltersSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([OrganizationResourceDetailedStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Status filter object to filter results based on specific member account ID or status type for an organization conformance pack.',
  },
)

export const GetOrganizationConformancePackDetailedStatusRequestSchema = t.Object(
  {
    OrganizationConformancePackName: t.Intersect([
      OrganizationConformancePackNameSchema,
      t.Unknown(),
    ]),
    Filters: t.Optional(
      t.Intersect([OrganizationResourceDetailedStatusFiltersSchema, t.Unknown()]),
    ),
    Limit: t.Optional(t.Intersect([CosmosPageLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetOrganizationConformancePackDetailedStatusRequest' },
)

export const GetOrganizationCustomRulePolicyResponseSchema = t.Object({
  PolicyText: t.Optional(t.Intersect([PolicyTextSchema, t.Unknown()])),
})

export const GetOrganizationCustomRulePolicyRequestSchema = t.Object(
  { OrganizationConfigRuleName: t.Intersect([OrganizationConfigRuleNameSchema, t.Unknown()]) },
  { title: 'GetOrganizationCustomRulePolicyRequest' },
)

export const ConfigurationItemListSchema = t.Array(ConfigurationItemSchema)

export const GetResourceConfigHistoryResponseSchema = t.Object(
  {
    configurationItems: t.Optional(t.Intersect([ConfigurationItemListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The output for the <a>GetResourceConfigHistory</a> action.' },
)

export const LaterTimeSchema = t.Date()

export const EarlierTimeSchema = t.Date()

export const ChronologicalOrderSchema = t.UnionEnum(['Reverse', 'Forward'], { default: undefined })

export const GetResourceConfigHistoryRequestSchema = t.Object(
  {
    resourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    resourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    laterTime: t.Optional(t.Intersect([LaterTimeSchema, t.Unknown()])),
    earlierTime: t.Optional(t.Intersect([EarlierTimeSchema, t.Unknown()])),
    chronologicalOrder: t.Optional(t.Intersect([ChronologicalOrderSchema, t.Unknown()])),
    limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'GetResourceConfigHistoryRequest',
    description: 'The input for the <a>GetResourceConfigHistory</a> action.',
  },
)

export const InvalidTimeRangeExceptionSchema = t.Unknown()

export const ResourceEvaluationStatusSchema = t.UnionEnum(['IN_PROGRESS', 'FAILED', 'SUCCEEDED'], {
  default: undefined,
})

export const EvaluationStatusSchema = t.Object(
  {
    Status: t.Intersect([ResourceEvaluationStatusSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([StringWithCharLimit1024Schema, t.Unknown()])),
  },
  { description: 'Returns status details of an evaluation.' },
)

export const EvaluationContextIdentifierSchema = t.String({ minLength: 1, maxLength: 128 })

export const EvaluationContextSchema = t.Object(
  {
    EvaluationContextIdentifier: t.Optional(
      t.Intersect([EvaluationContextIdentifierSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Use EvaluationContext to group independently initiated proactive resource evaluations. For example, CFN Stack. If you want to check just a resource definition, you do not need to provide evaluation context.',
  },
)

export const ResourceConfigurationSchema = t.String({ minLength: 1, maxLength: 51200 })

export const ResourceConfigurationSchemaTypeSchema = t.Literal('CFN_RESOURCE_SCHEMA')

export const ResourceDetailsSchema = t.Object(
  {
    ResourceId: t.Intersect([BaseResourceIdSchema, t.Unknown()]),
    ResourceType: t.Intersect([StringWithCharLimit256Schema, t.Unknown()]),
    ResourceConfiguration: t.Intersect([ResourceConfigurationSchema, t.Unknown()]),
    ResourceConfigurationSchemaType: t.Optional(
      t.Intersect([ResourceConfigurationSchemaTypeSchema, t.Unknown()]),
    ),
  },
  { description: 'Returns information about the resource being evaluated.' },
)

export const GetResourceEvaluationSummaryResponseSchema = t.Object({
  ResourceEvaluationId: t.Optional(t.Intersect([ResourceEvaluationIdSchema, t.Unknown()])),
  EvaluationMode: t.Optional(t.Intersect([EvaluationModeSchema, t.Unknown()])),
  EvaluationStatus: t.Optional(t.Intersect([EvaluationStatusSchema, t.Unknown()])),
  EvaluationStartTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  Compliance: t.Optional(t.Intersect([ComplianceTypeSchema, t.Unknown()])),
  EvaluationContext: t.Optional(t.Intersect([EvaluationContextSchema, t.Unknown()])),
  ResourceDetails: t.Optional(t.Intersect([ResourceDetailsSchema, t.Unknown()])),
})

export const GetResourceEvaluationSummaryRequestSchema = t.Object(
  { ResourceEvaluationId: t.Intersect([ResourceEvaluationIdSchema, t.Unknown()]) },
  { title: 'GetResourceEvaluationSummaryRequest' },
)

export const QueryIdSchema = t.String({ pattern: '^\\S+$', minLength: 1, maxLength: 36 })

export const QueryArnSchema = t.String({
  pattern:
    '^arn:aws[a-z\\-]*:config:[a-z\\-\\d]+:\\d+:stored-query/[a-zA-Z0-9-_]+/query-[a-zA-Z\\d-_/]+$',
  minLength: 1,
  maxLength: 500,
})

export const QueryDescriptionSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 256,
})

export const QueryExpressionSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 4096,
})

export const StoredQuerySchema = t.Object(
  {
    QueryId: t.Optional(t.Intersect([QueryIdSchema, t.Unknown()])),
    QueryArn: t.Optional(t.Intersect([QueryArnSchema, t.Unknown()])),
    QueryName: t.Intersect([QueryNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([QueryDescriptionSchema, t.Unknown()])),
    Expression: t.Optional(t.Intersect([QueryExpressionSchema, t.Unknown()])),
  },
  { description: 'Provides the details of a stored query.' },
)

export const GetStoredQueryResponseSchema = t.Object({
  StoredQuery: t.Optional(t.Intersect([StoredQuerySchema, t.Unknown()])),
})

export const GetStoredQueryRequestSchema = t.Object(
  { QueryName: t.Intersect([QueryNameSchema, t.Unknown()]) },
  { title: 'GetStoredQueryRequest' },
)

export const DiscoveredResourceIdentifierListSchema = t.Array(AggregateResourceIdentifierSchema)

export const ListAggregateDiscoveredResourcesResponseSchema = t.Object({
  ResourceIdentifiers: t.Optional(
    t.Intersect([DiscoveredResourceIdentifierListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ResourceFiltersSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ResourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([AwsRegionSchema, t.Unknown()])),
  },
  {
    description:
      'Filters the results by resource account ID, region, resource ID, and resource name.',
  },
)

export const ListAggregateDiscoveredResourcesRequestSchema = t.Object(
  {
    ConfigurationAggregatorName: t.Intersect([ConfigurationAggregatorNameSchema, t.Unknown()]),
    ResourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([ResourceFiltersSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListAggregateDiscoveredResourcesRequest' },
)

export const ComplianceScoreSchema = t.String()

export const LastUpdatedTimeSchema = t.Date()

export const ConformancePackComplianceScoreSchema = t.Object(
  {
    Score: t.Optional(t.Intersect([ComplianceScoreSchema, t.Unknown()])),
    ConformancePackName: t.Optional(t.Intersect([ConformancePackNameSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([LastUpdatedTimeSchema, t.Unknown()])),
  },
  {
    description:
      'A compliance score is the percentage of the number of compliant rule-resource combinations in a conformance pack compared to the number of total possible rule-resource combinations in the conformance pack. This metric provides you with a high-level view of the compliance state of your conformance packs. You can use it to identify, investigate, and understand the level of compliance in your conformance packs.',
  },
)

export const ConformancePackComplianceScoresSchema = t.Array(ConformancePackComplianceScoreSchema)

export const ListConformancePackComplianceScoresResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  ConformancePackComplianceScores: t.Intersect([
    ConformancePackComplianceScoresSchema,
    t.Unknown(),
  ]),
})

export const ConformancePackNameFilterSchema = t.Array(ConformancePackNameSchema, {
  minItems: 1,
  maxItems: 25,
})

export const ConformancePackComplianceScoresFiltersSchema = t.Object(
  { ConformancePackNames: t.Intersect([ConformancePackNameFilterSchema, t.Unknown()]) },
  {
    description: 'A list of filters to apply to the conformance pack compliance score result set. ',
  },
)

export const SortOrderSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const SortBySchema = t.Literal('SCORE')

export const ListConformancePackComplianceScoresRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([ConformancePackComplianceScoresFiltersSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortBySchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PageSizeLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListConformancePackComplianceScoresRequest' },
)

export const ResourceDeletionTimeSchema = t.Date()

export const ResourceIdentifierSchema = t.Object(
  {
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    resourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    resourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    resourceDeletionTime: t.Optional(t.Intersect([ResourceDeletionTimeSchema, t.Unknown()])),
  },
  {
    description:
      'The details that identify a resource that is discovered by Config, including the resource type, ID, and (if available) the custom resource name.',
  },
)

export const ResourceIdentifierListSchema = t.Array(ResourceIdentifierSchema)

export const ListDiscoveredResourcesResponseSchema = t.Object(
  {
    resourceIdentifiers: t.Optional(t.Intersect([ResourceIdentifierListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const ResourceIdListSchema = t.Array(ResourceIdSchema)

export const ListDiscoveredResourcesRequestSchema = t.Object(
  {
    resourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    resourceIds: t.Optional(t.Intersect([ResourceIdListSchema, t.Unknown()])),
    resourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    includeDeletedResources: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListDiscoveredResourcesRequest', description: '<p/>' },
)

export const ResourceEvaluationSchema = t.Object(
  {
    ResourceEvaluationId: t.Optional(t.Intersect([ResourceEvaluationIdSchema, t.Unknown()])),
    EvaluationMode: t.Optional(t.Intersect([EvaluationModeSchema, t.Unknown()])),
    EvaluationStartTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Returns details of a resource evaluation.' },
)

export const ResourceEvaluationsSchema = t.Array(ResourceEvaluationSchema)

export const ListResourceEvaluationsResponseSchema = t.Object({
  ResourceEvaluations: t.Optional(t.Intersect([ResourceEvaluationsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TimeWindowSchema = t.Object(
  {
    StartTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Filters evaluation results based on start and end times.' },
)

export const ResourceEvaluationFiltersSchema = t.Object(
  {
    EvaluationMode: t.Optional(t.Intersect([EvaluationModeSchema, t.Unknown()])),
    TimeWindow: t.Optional(t.Intersect([TimeWindowSchema, t.Unknown()])),
    EvaluationContextIdentifier: t.Optional(
      t.Intersect([EvaluationContextIdentifierSchema, t.Unknown()]),
    ),
  },
  { description: 'Returns details of a resource evaluation based on the selected filter.' },
)

export const ListResourceEvaluationsPageItemLimitSchema = t.Integer({ minimum: 0, maximum: 100 })

export const ListResourceEvaluationsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([ResourceEvaluationFiltersSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([ListResourceEvaluationsPageItemLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListResourceEvaluationsRequest' },
)

export const StoredQueryMetadataSchema = t.Object(
  {
    QueryId: t.Intersect([QueryIdSchema, t.Unknown()]),
    QueryArn: t.Intersect([QueryArnSchema, t.Unknown()]),
    QueryName: t.Intersect([QueryNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([QueryDescriptionSchema, t.Unknown()])),
  },
  { description: 'Returns details of a specific query. ' },
)

export const StoredQueryMetadataListSchema = t.Array(StoredQueryMetadataSchema)

export const ListStoredQueriesResponseSchema = t.Object({
  StoredQueryMetadata: t.Optional(t.Intersect([StoredQueryMetadataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListStoredQueriesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  { title: 'ListStoredQueriesRequest' },
)

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'The tags for the resource. The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 50 })

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 1000 })

export const ListTagsForResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceRequest' },
)

export const PutAggregationAuthorizationResponseSchema = t.Object({
  AggregationAuthorization: t.Optional(t.Intersect([AggregationAuthorizationSchema, t.Unknown()])),
})

export const TagsListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 50 })

export const PutAggregationAuthorizationRequestSchema = t.Object(
  {
    AuthorizedAccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    AuthorizedAwsRegion: t.Intersect([AwsRegionSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsListSchema, t.Unknown()])),
  },
  { title: 'PutAggregationAuthorizationRequest' },
)

export const PutConfigRuleRequestSchema = t.Object(
  {
    ConfigRule: t.Intersect([ConfigRuleSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsListSchema, t.Unknown()])),
  },
  { title: 'PutConfigRuleRequest' },
)

export const MaxNumberOfConfigRulesExceededExceptionSchema = t.Unknown()

export const PutConfigurationAggregatorResponseSchema = t.Object({
  ConfigurationAggregator: t.Optional(t.Intersect([ConfigurationAggregatorSchema, t.Unknown()])),
})

export const PutConfigurationAggregatorRequestSchema = t.Object(
  {
    ConfigurationAggregatorName: t.Intersect([ConfigurationAggregatorNameSchema, t.Unknown()]),
    AccountAggregationSources: t.Optional(
      t.Intersect([AccountAggregationSourceListSchema, t.Unknown()]),
    ),
    OrganizationAggregationSource: t.Optional(
      t.Intersect([OrganizationAggregationSourceSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagsListSchema, t.Unknown()])),
  },
  { title: 'PutConfigurationAggregatorRequest' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const InvalidRoleExceptionSchema = t.Unknown()

export const NoAvailableOrganizationExceptionSchema = t.Unknown()

export const OrganizationAllFeaturesNotEnabledExceptionSchema = t.Unknown()

export const PutConfigurationRecorderRequestSchema = t.Object(
  { ConfigurationRecorder: t.Intersect([ConfigurationRecorderSchema, t.Unknown()]) },
  {
    title: 'PutConfigurationRecorderRequest',
    description: 'The input for the <a>PutConfigurationRecorder</a> action.',
  },
)

export const MaxNumberOfConfigurationRecordersExceededExceptionSchema = t.Unknown()

export const InvalidConfigurationRecorderNameExceptionSchema = t.Unknown()

export const InvalidRecordingGroupExceptionSchema = t.Unknown()

export const PutConformancePackResponseSchema = t.Object({
  ConformancePackArn: t.Optional(t.Intersect([ConformancePackArnSchema, t.Unknown()])),
})

export const TemplateS3UriSchema = t.String({ pattern: 's3://.*', minLength: 1, maxLength: 1024 })

export const TemplateBodySchema = t.String({ minLength: 1, maxLength: 51200 })

export const PutConformancePackRequestSchema = t.Object(
  {
    ConformancePackName: t.Intersect([ConformancePackNameSchema, t.Unknown()]),
    TemplateS3Uri: t.Optional(t.Intersect([TemplateS3UriSchema, t.Unknown()])),
    TemplateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
    DeliveryS3Bucket: t.Optional(t.Intersect([DeliveryS3BucketSchema, t.Unknown()])),
    DeliveryS3KeyPrefix: t.Optional(t.Intersect([DeliveryS3KeyPrefixSchema, t.Unknown()])),
    ConformancePackInputParameters: t.Optional(
      t.Intersect([ConformancePackInputParametersSchema, t.Unknown()]),
    ),
    TemplateSSMDocumentDetails: t.Optional(
      t.Intersect([TemplateSSMDocumentDetailsSchema, t.Unknown()]),
    ),
  },
  { title: 'PutConformancePackRequest' },
)

export const ConformancePackTemplateValidationExceptionSchema = t.Unknown()

export const MaxNumberOfConformancePacksExceededExceptionSchema = t.Unknown()

export const PutDeliveryChannelRequestSchema = t.Object(
  { DeliveryChannel: t.Intersect([DeliveryChannelSchema, t.Unknown()]) },
  {
    title: 'PutDeliveryChannelRequest',
    description: 'The input for the <a>PutDeliveryChannel</a> action.',
  },
)

export const MaxNumberOfDeliveryChannelsExceededExceptionSchema = t.Unknown()

export const InvalidDeliveryChannelNameExceptionSchema = t.Unknown()

export const NoSuchBucketExceptionSchema = t.Unknown()

export const InvalidS3KeyPrefixExceptionSchema = t.Unknown()

export const InvalidS3KmsKeyArnExceptionSchema = t.Unknown()

export const InvalidSNSTopicARNExceptionSchema = t.Unknown()

export const InsufficientDeliveryPolicyExceptionSchema = t.Unknown()

export const OrderingTimestampSchema = t.Date()

export const EvaluationSchema = t.Object(
  {
    ComplianceResourceType: t.Intersect([StringWithCharLimit256Schema, t.Unknown()]),
    ComplianceResourceId: t.Intersect([BaseResourceIdSchema, t.Unknown()]),
    ComplianceType: t.Intersect([ComplianceTypeSchema, t.Unknown()]),
    Annotation: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    OrderingTimestamp: t.Intersect([OrderingTimestampSchema, t.Unknown()]),
  },
  {
    description:
      'Identifies an Amazon Web Services resource and indicates whether it complies with the Config rule that it was evaluated against.',
  },
)

export const EvaluationsSchema = t.Array(EvaluationSchema, { minItems: 0, maxItems: 100 })

export const PutEvaluationsResponseSchema = t.Object(
  { FailedEvaluations: t.Optional(t.Intersect([EvaluationsSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const PutEvaluationsRequestSchema = t.Object(
  {
    Evaluations: t.Optional(t.Intersect([EvaluationsSchema, t.Unknown()])),
    ResultToken: t.Intersect([StringSchema, t.Unknown()]),
    TestMode: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'PutEvaluationsRequest', description: '<p/>' },
)

export const InvalidResultTokenExceptionSchema = t.Unknown()

export const PutExternalEvaluationResponseSchema = t.Object({})

export const ExternalEvaluationSchema = t.Object(
  {
    ComplianceResourceType: t.Intersect([StringWithCharLimit256Schema, t.Unknown()]),
    ComplianceResourceId: t.Intersect([BaseResourceIdSchema, t.Unknown()]),
    ComplianceType: t.Intersect([ComplianceTypeSchema, t.Unknown()]),
    Annotation: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    OrderingTimestamp: t.Intersect([OrderingTimestampSchema, t.Unknown()]),
  },
  {
    description:
      'Identifies an Amazon Web Services resource and indicates whether it complies with the Config rule that it was evaluated against.',
  },
)

export const PutExternalEvaluationRequestSchema = t.Object(
  {
    ConfigRuleName: t.Intersect([ConfigRuleNameSchema, t.Unknown()]),
    ExternalEvaluation: t.Intersect([ExternalEvaluationSchema, t.Unknown()]),
  },
  { title: 'PutExternalEvaluationRequest' },
)

export const PutOrganizationConfigRuleResponseSchema = t.Object({
  OrganizationConfigRuleArn: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
})

export const OrganizationCustomPolicyRuleMetadataSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringWithCharLimit256Min0Schema, t.Unknown()])),
    OrganizationConfigRuleTriggerTypes: t.Optional(
      t.Intersect([OrganizationConfigRuleTriggerTypeNoSNsSchema, t.Unknown()]),
    ),
    InputParameters: t.Optional(t.Intersect([StringWithCharLimit2048Schema, t.Unknown()])),
    MaximumExecutionFrequency: t.Optional(
      t.Intersect([MaximumExecutionFrequencySchema, t.Unknown()]),
    ),
    ResourceTypesScope: t.Optional(t.Intersect([ResourceTypesScopeSchema, t.Unknown()])),
    ResourceIdScope: t.Optional(t.Intersect([StringWithCharLimit768Schema, t.Unknown()])),
    TagKeyScope: t.Optional(t.Intersect([StringWithCharLimit128Schema, t.Unknown()])),
    TagValueScope: t.Optional(t.Intersect([StringWithCharLimit256Schema, t.Unknown()])),
    PolicyRuntime: t.Intersect([PolicyRuntimeSchema, t.Unknown()]),
    PolicyText: t.Intersect([PolicyTextSchema, t.Unknown()]),
    DebugLogDeliveryAccounts: t.Optional(
      t.Intersect([DebugLogDeliveryAccountsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "An object that specifies metadata for your organization's Config Custom Policy rule. The metadata includes the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata, such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that initiate Config to evaluate Amazon Web Services resources against a rule.",
  },
)

export const PutOrganizationConfigRuleRequestSchema = t.Object(
  {
    OrganizationConfigRuleName: t.Intersect([OrganizationConfigRuleNameSchema, t.Unknown()]),
    OrganizationManagedRuleMetadata: t.Optional(
      t.Intersect([OrganizationManagedRuleMetadataSchema, t.Unknown()]),
    ),
    OrganizationCustomRuleMetadata: t.Optional(
      t.Intersect([OrganizationCustomRuleMetadataSchema, t.Unknown()]),
    ),
    ExcludedAccounts: t.Optional(t.Intersect([ExcludedAccountsSchema, t.Unknown()])),
    OrganizationCustomPolicyRuleMetadata: t.Optional(
      t.Intersect([OrganizationCustomPolicyRuleMetadataSchema, t.Unknown()]),
    ),
  },
  { title: 'PutOrganizationConfigRuleRequest' },
)

export const MaxNumberOfOrganizationConfigRulesExceededExceptionSchema = t.Unknown()

export const PutOrganizationConformancePackResponseSchema = t.Object({
  OrganizationConformancePackArn: t.Optional(
    t.Intersect([StringWithCharLimit256Schema, t.Unknown()]),
  ),
})

export const PutOrganizationConformancePackRequestSchema = t.Object(
  {
    OrganizationConformancePackName: t.Intersect([
      OrganizationConformancePackNameSchema,
      t.Unknown(),
    ]),
    TemplateS3Uri: t.Optional(t.Intersect([TemplateS3UriSchema, t.Unknown()])),
    TemplateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
    DeliveryS3Bucket: t.Optional(t.Intersect([DeliveryS3BucketSchema, t.Unknown()])),
    DeliveryS3KeyPrefix: t.Optional(t.Intersect([DeliveryS3KeyPrefixSchema, t.Unknown()])),
    ConformancePackInputParameters: t.Optional(
      t.Intersect([ConformancePackInputParametersSchema, t.Unknown()]),
    ),
    ExcludedAccounts: t.Optional(t.Intersect([ExcludedAccountsSchema, t.Unknown()])),
  },
  { title: 'PutOrganizationConformancePackRequest' },
)

export const MaxNumberOfOrganizationConformancePacksExceededExceptionSchema = t.Unknown()

export const OrganizationConformancePackTemplateValidationExceptionSchema = t.Unknown()

export const FailedRemediationBatchSchema = t.Object(
  {
    FailureMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FailedItems: t.Optional(t.Intersect([RemediationConfigurationsSchema, t.Unknown()])),
  },
  { description: 'List of each of the failed remediations with specific reasons.' },
)

export const FailedRemediationBatchesSchema = t.Array(FailedRemediationBatchSchema)

export const PutRemediationConfigurationsResponseSchema = t.Object({
  FailedBatches: t.Optional(t.Intersect([FailedRemediationBatchesSchema, t.Unknown()])),
})

export const PutRemediationConfigurationsRequestSchema = t.Object(
  { RemediationConfigurations: t.Intersect([RemediationConfigurationsSchema, t.Unknown()]) },
  { title: 'PutRemediationConfigurationsRequest' },
)

export const FailedRemediationExceptionBatchSchema = t.Object(
  {
    FailureMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FailedItems: t.Optional(t.Intersect([RemediationExceptionsSchema, t.Unknown()])),
  },
  { description: 'List of each of the failed remediation exceptions with specific reasons.' },
)

export const FailedRemediationExceptionBatchesSchema = t.Array(
  FailedRemediationExceptionBatchSchema,
)

export const PutRemediationExceptionsResponseSchema = t.Object({
  FailedBatches: t.Optional(t.Intersect([FailedRemediationExceptionBatchesSchema, t.Unknown()])),
})

export const PutRemediationExceptionsRequestSchema = t.Object(
  {
    ConfigRuleName: t.Intersect([ConfigRuleNameSchema, t.Unknown()]),
    ResourceKeys: t.Intersect([RemediationExceptionResourceKeysSchema, t.Unknown()]),
    Message: t.Optional(t.Intersect([StringWithCharLimit1024Schema, t.Unknown()])),
    ExpirationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { title: 'PutRemediationExceptionsRequest' },
)

export const SchemaVersionIdSchema = t.String({
  pattern: '[A-Za-z0-9-]+',
  minLength: 1,
  maxLength: 128,
})

export const PutResourceConfigRequestSchema = t.Object(
  {
    ResourceType: t.Intersect([ResourceTypeStringSchema, t.Unknown()]),
    SchemaVersionId: t.Intersect([SchemaVersionIdSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ResourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Configuration: t.Intersect([ConfigurationSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'PutResourceConfigRequest' },
)

export const MaxActiveResourcesExceededExceptionSchema = t.Unknown()

export const PutRetentionConfigurationResponseSchema = t.Object({
  RetentionConfiguration: t.Optional(t.Intersect([RetentionConfigurationSchema, t.Unknown()])),
})

export const PutRetentionConfigurationRequestSchema = t.Object(
  { RetentionPeriodInDays: t.Intersect([RetentionPeriodInDaysSchema, t.Unknown()]) },
  { title: 'PutRetentionConfigurationRequest' },
)

export const MaxNumberOfRetentionConfigurationsExceededExceptionSchema = t.Unknown()

export const PutStoredQueryResponseSchema = t.Object({
  QueryArn: t.Optional(t.Intersect([QueryArnSchema, t.Unknown()])),
})

export const PutStoredQueryRequestSchema = t.Object(
  {
    StoredQuery: t.Intersect([StoredQuerySchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsListSchema, t.Unknown()])),
  },
  { title: 'PutStoredQueryRequest' },
)

export const TooManyTagsExceptionSchema = t.Unknown()

export const ResourceConcurrentModificationExceptionSchema = t.Unknown()

export const ResultsSchema = t.Array(StringSchema)

export const FieldNameSchema = t.String()

export const FieldInfoSchema = t.Object(
  { Name: t.Optional(t.Intersect([FieldNameSchema, t.Unknown()])) },
  { description: 'Details about the fields such as name of the field.' },
)

export const FieldInfoListSchema = t.Array(FieldInfoSchema)

export const QueryInfoSchema = t.Object(
  { SelectFields: t.Optional(t.Intersect([FieldInfoListSchema, t.Unknown()])) },
  { description: 'Details about the query.' },
)

export const SelectAggregateResourceConfigResponseSchema = t.Object({
  Results: t.Optional(t.Intersect([ResultsSchema, t.Unknown()])),
  QueryInfo: t.Optional(QueryInfoSchema),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ExpressionSchema = t.String({ minLength: 1, maxLength: 4096 })

export const SelectAggregateResourceConfigRequestSchema = t.Object(
  {
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
    ConfigurationAggregatorName: t.Intersect([ConfigurationAggregatorNameSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'SelectAggregateResourceConfigRequest' },
)

export const InvalidExpressionExceptionSchema = t.Unknown()

export const SelectResourceConfigResponseSchema = t.Object({
  Results: t.Optional(t.Intersect([ResultsSchema, t.Unknown()])),
  QueryInfo: t.Optional(t.Intersect([QueryInfoSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SelectResourceConfigRequestSchema = t.Object(
  {
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'SelectResourceConfigRequest' },
)

export const StartConfigRulesEvaluationResponseSchema = t.Object(
  {},
  { description: 'The output when you start the evaluation for the specified Config rule.' },
)

export const ReevaluateConfigRuleNamesSchema = t.Array(ConfigRuleNameSchema, {
  minItems: 1,
  maxItems: 25,
})

export const StartConfigRulesEvaluationRequestSchema = t.Object(
  { ConfigRuleNames: t.Optional(t.Intersect([ReevaluateConfigRuleNamesSchema, t.Unknown()])) },
  { title: 'StartConfigRulesEvaluationRequest', description: '<p/>' },
)

export const StartConfigurationRecorderRequestSchema = t.Object(
  { ConfigurationRecorderName: t.Intersect([RecorderNameSchema, t.Unknown()]) },
  {
    title: 'StartConfigurationRecorderRequest',
    description: 'The input for the <a>StartConfigurationRecorder</a> action.',
  },
)

export const NoAvailableDeliveryChannelExceptionSchema = t.Unknown()

export const StartRemediationExecutionResponseSchema = t.Object({
  FailureMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  FailedItems: t.Optional(t.Intersect([ResourceKeysSchema, t.Unknown()])),
})

export const StartRemediationExecutionRequestSchema = t.Object(
  {
    ConfigRuleName: t.Intersect([ConfigRuleNameSchema, t.Unknown()]),
    ResourceKeys: t.Intersect([ResourceKeysSchema, t.Unknown()]),
  },
  { title: 'StartRemediationExecutionRequest' },
)

export const StartResourceEvaluationResponseSchema = t.Object({
  ResourceEvaluationId: t.Optional(t.Intersect([ResourceEvaluationIdSchema, t.Unknown()])),
})

export const EvaluationTimeoutSchema = t.Integer({ minimum: 0, maximum: 3600 })

export const ClientTokenSchema = t.String({ minLength: 64, maxLength: 256 })

export const StartResourceEvaluationRequestSchema = t.Object(
  {
    ResourceDetails: t.Intersect([ResourceDetailsSchema, t.Unknown()]),
    EvaluationContext: t.Optional(t.Intersect([EvaluationContextSchema, t.Unknown()])),
    EvaluationMode: t.Intersect([EvaluationModeSchema, t.Unknown()]),
    EvaluationTimeout: t.Optional(t.Intersect([EvaluationTimeoutSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'StartResourceEvaluationRequest' },
)

export const IdempotentParameterMismatchSchema = t.Unknown()

export const StopConfigurationRecorderRequestSchema = t.Object(
  { ConfigurationRecorderName: t.Intersect([RecorderNameSchema, t.Unknown()]) },
  {
    title: 'StopConfigurationRecorderRequest',
    description: 'The input for the <a>StopConfigurationRecorder</a> action.',
  },
)

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const NameSchema = t.String()

export const SupplementaryConfigurationNameSchema = t.String()
