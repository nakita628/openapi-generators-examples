import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const VersionSchema = v.pipe(v.string(), v.metadata({ ref: 'Version' }))

export type Version = v.InferOutput<typeof VersionSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\d{12}/)),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const ConfigurationItemCaptureTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ConfigurationItemCaptureTime' }),
)

export type ConfigurationItemCaptureTime = v.InferOutput<typeof ConfigurationItemCaptureTimeSchema>

export const ConfigurationItemStatusSchema = v.pipe(
  v.picklist([
    'OK',
    'ResourceDiscovered',
    'ResourceNotRecorded',
    'ResourceDeleted',
    'ResourceDeletedNotRecorded',
  ]),
  v.metadata({ ref: 'ConfigurationItemStatus' }),
)

export type ConfigurationItemStatus = v.InferOutput<typeof ConfigurationItemStatusSchema>

export const ConfigurationStateIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ConfigurationStateId' }),
)

export type ConfigurationStateId = v.InferOutput<typeof ConfigurationStateIdSchema>

export const ARNSchema = v.pipe(v.string(), v.metadata({ ref: 'ARN' }))

export type ARN = v.InferOutput<typeof ARNSchema>

export const ResourceTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ResourceIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(768)),
  v.metadata({ ref: 'ResourceId' }),
)

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const ResourceNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ResourceName' }))

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const AwsRegionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'AwsRegion' }),
)

export type AwsRegion = v.InferOutput<typeof AwsRegionSchema>

export const AvailabilityZoneSchema = v.pipe(v.string(), v.metadata({ ref: 'AvailabilityZone' }))

export type AvailabilityZone = v.InferOutput<typeof AvailabilityZoneSchema>

export const ResourceCreationTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ResourceCreationTime' }),
)

export type ResourceCreationTime = v.InferOutput<typeof ResourceCreationTimeSchema>

export const ConfigurationSchema = v.pipe(v.string(), v.metadata({ ref: 'Configuration' }))

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

export const SupplementaryConfigurationValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'SupplementaryConfigurationValue' }),
)

export type SupplementaryConfigurationValue = v.InferOutput<
  typeof SupplementaryConfigurationValueSchema
>

export const SupplementaryConfigurationSchema = v.pipe(
  v.record(v.string(), SupplementaryConfigurationValueSchema),
  v.metadata({ ref: 'SupplementaryConfiguration' }),
)

export type SupplementaryConfiguration = v.InferOutput<typeof SupplementaryConfigurationSchema>

export const BaseConfigurationItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        version: v.intersect([
          VersionSchema,
          v.pipe(v.any(), v.description('The version number of the resource configuration.')),
        ]),
        accountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The 12-digit Amazon Web Services account ID associated with the resource.',
            ),
          ),
        ]),
        configurationItemCaptureTime: v.intersect([
          ConfigurationItemCaptureTimeSchema,
          v.pipe(
            v.any(),
            v.description('The time when the configuration recording was initiated.'),
          ),
        ]),
        configurationItemStatus: v.intersect([
          ConfigurationItemStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The configuration item status. The valid values are:</p> <ul> <li> <p>OK – The resource configuration has been updated</p> </li> <li> <p>ResourceDiscovered – The resource was newly discovered</p> </li> <li> <p>ResourceNotRecorded – The resource was discovered but its configuration was not recorded since the recorder excludes the recording of resources of this type</p> </li> <li> <p>ResourceDeleted – The resource was deleted</p> </li> <li> <p>ResourceDeletedNotRecorded – The resource was deleted but its configuration was not recorded since the recorder excludes the recording of resources of this type</p> </li> </ul> <note> <p>The CIs do not incur any cost.</p> </note>',
            ),
          ),
        ]),
        configurationStateId: v.intersect([
          ConfigurationStateIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier that indicates the ordering of the configuration items of a resource.',
            ),
          ),
        ]),
        arn: v.intersect([
          ARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
        ]),
        resourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(v.any(), v.description('The type of Amazon Web Services resource.')),
        ]),
        resourceId: v.intersect([
          ResourceIdSchema,
          v.pipe(v.any(), v.description('The ID of the resource (for example., sg-xxxxxx).')),
        ]),
        resourceName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The custom name of the resource, if available.')),
        ]),
        awsRegion: v.intersect([
          AwsRegionSchema,
          v.pipe(v.any(), v.description('The region where the resource resides.')),
        ]),
        availabilityZone: v.intersect([
          AvailabilityZoneSchema,
          v.pipe(v.any(), v.description('The Availability Zone associated with the resource.')),
        ]),
        resourceCreationTime: v.intersect([
          ResourceCreationTimeSchema,
          v.pipe(v.any(), v.description('The time stamp when the resource was created.')),
        ]),
        configuration: v.intersect([
          ConfigurationSchema,
          v.pipe(v.any(), v.description('The description of the resource configuration.')),
        ]),
        supplementaryConfiguration: v.intersect([
          SupplementaryConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration attributes that Config returns for certain resource types to supplement the information returned for the configuration parameter.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The detailed configuration of a specified resource.'),
  ),
  v.metadata({ ref: 'BaseConfigurationItem' }),
)

export type BaseConfigurationItem = v.InferOutput<typeof BaseConfigurationItemSchema>

export const BaseConfigurationItemsSchema = v.pipe(
  v.array(BaseConfigurationItemSchema),
  v.metadata({ ref: 'BaseConfigurationItems' }),
)

export type BaseConfigurationItems = v.InferOutput<typeof BaseConfigurationItemsSchema>

export const AggregateResourceIdentifierSchema = v.pipe(
  v.pipe(
    v.object({
      SourceAccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The 12-digit account ID of the source account.')),
      ]),
      SourceRegion: v.intersect([
        AwsRegionSchema,
        v.pipe(v.any(), v.description('The source region where data is aggregated.')),
      ]),
      ResourceId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the Amazon Web Services resource.')),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The type of the Amazon Web Services resource.')),
      ]),
      ResourceName: v.optional(
        v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The name of the Amazon Web Services resource.')),
        ]),
      ),
    }),
    v.description(
      'The details that identify a resource that is collected by Config aggregator, including the resource type, ID, (if available) the custom resource name, the source account, and source region.',
    ),
  ),
  v.metadata({ ref: 'AggregateResourceIdentifier' }),
)

export type AggregateResourceIdentifier = v.InferOutput<typeof AggregateResourceIdentifierSchema>

export const UnprocessedResourceIdentifierListSchema = v.pipe(
  v.array(AggregateResourceIdentifierSchema),
  v.metadata({ ref: 'UnprocessedResourceIdentifierList' }),
)

export type UnprocessedResourceIdentifierList = v.InferOutput<
  typeof UnprocessedResourceIdentifierListSchema
>

export const BatchGetAggregateResourceConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      BaseConfigurationItems: v.intersect([
        BaseConfigurationItemsSchema,
        v.pipe(
          v.any(),
          v.description('A list that contains the current configuration of one or more resources.'),
        ),
      ]),
      UnprocessedResourceIdentifiers: v.intersect([
        UnprocessedResourceIdentifierListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of resource identifiers that were not processed with current scope. The list is empty if all the resources are processed.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetAggregateResourceConfigResponse' }),
)

export type BatchGetAggregateResourceConfigResponse = v.InferOutput<
  typeof BatchGetAggregateResourceConfigResponseSchema
>

export const ConfigurationAggregatorNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ConfigurationAggregatorName' }),
)

export type ConfigurationAggregatorName = v.InferOutput<typeof ConfigurationAggregatorNameSchema>

export const ResourceIdentifiersListSchema = v.pipe(
  v.pipe(v.array(AggregateResourceIdentifierSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'ResourceIdentifiersList' }),
)

export type ResourceIdentifiersList = v.InferOutput<typeof ResourceIdentifiersListSchema>

export const BatchGetAggregateResourceConfigRequestSchema = v.pipe(
  v.object({
    ConfigurationAggregatorName: v.intersect([
      ConfigurationAggregatorNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
    ]),
    ResourceIdentifiers: v.intersect([
      ResourceIdentifiersListSchema,
      v.pipe(v.any(), v.description('A list of aggregate ResourceIdentifiers objects. ')),
    ]),
  }),
  v.metadata({ ref: 'BatchGetAggregateResourceConfigRequest' }),
)

export type BatchGetAggregateResourceConfigRequest = v.InferOutput<
  typeof BatchGetAggregateResourceConfigRequestSchema
>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const NoSuchConfigurationAggregatorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchConfigurationAggregatorException' }),
)

export type NoSuchConfigurationAggregatorException = v.InferOutput<
  typeof NoSuchConfigurationAggregatorExceptionSchema
>

export const ResourceKeySchema = v.pipe(
  v.pipe(
    v.object({
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The resource type.')),
      ]),
      resourceId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the resource (for example., sg-xxxxxx). ')),
      ]),
    }),
    v.description(
      'The details that identify a resource within Config, including the resource type and resource ID.',
    ),
  ),
  v.metadata({ ref: 'ResourceKey' }),
)

export type ResourceKey = v.InferOutput<typeof ResourceKeySchema>

export const ResourceKeysSchema = v.pipe(
  v.pipe(v.array(ResourceKeySchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'ResourceKeys' }),
)

export type ResourceKeys = v.InferOutput<typeof ResourceKeysSchema>

export const BatchGetResourceConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      baseConfigurationItems: v.intersect([
        BaseConfigurationItemsSchema,
        v.pipe(
          v.any(),
          v.description('A list that contains the current configuration of one or more resources.'),
        ),
      ]),
      unprocessedResourceKeys: v.intersect([
        ResourceKeysSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of resource keys that were not processed with the current response. The unprocessesResourceKeys value is in the same form as ResourceKeys, so the value can be directly provided to a subsequent BatchGetResourceConfig operation. If there are no unprocessed resource keys, the response contains an empty unprocessedResourceKeys list. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetResourceConfigResponse' }),
)

export type BatchGetResourceConfigResponse = v.InferOutput<
  typeof BatchGetResourceConfigResponseSchema
>

export const BatchGetResourceConfigRequestSchema = v.pipe(
  v.object({
    resourceKeys: v.intersect([
      ResourceKeysSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of resource keys to be processed with the current request. Each element in the list consists of the resource type and resource ID.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchGetResourceConfigRequest' }),
)

export type BatchGetResourceConfigRequest = v.InferOutput<
  typeof BatchGetResourceConfigRequestSchema
>

export const NoAvailableConfigurationRecorderExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoAvailableConfigurationRecorderException' }),
)

export type NoAvailableConfigurationRecorderException = v.InferOutput<
  typeof NoAvailableConfigurationRecorderExceptionSchema
>

export const DeleteAggregationAuthorizationRequestSchema = v.pipe(
  v.object({
    AuthorizedAccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description('The 12-digit account ID of the account authorized to aggregate data.'),
      ),
    ]),
    AuthorizedAwsRegion: v.intersect([
      AwsRegionSchema,
      v.pipe(v.any(), v.description('The region authorized to collect aggregated data.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteAggregationAuthorizationRequest' }),
)

export type DeleteAggregationAuthorizationRequest = v.InferOutput<
  typeof DeleteAggregationAuthorizationRequestSchema
>

export const InvalidParameterValueExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterValueException' }),
)

export type InvalidParameterValueException = v.InferOutput<
  typeof InvalidParameterValueExceptionSchema
>

export const ConfigRuleNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'ConfigRuleName' }),
)

export type ConfigRuleName = v.InferOutput<typeof ConfigRuleNameSchema>

export const DeleteConfigRuleRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ConfigRuleName: v.intersect([
        ConfigRuleNameSchema,
        v.pipe(v.any(), v.description('The name of the Config rule that you want to delete.')),
      ]),
    }),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'DeleteConfigRuleRequest' }),
)

export type DeleteConfigRuleRequest = v.InferOutput<typeof DeleteConfigRuleRequestSchema>

export const NoSuchConfigRuleExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchConfigRuleException' }),
)

export type NoSuchConfigRuleException = v.InferOutput<typeof NoSuchConfigRuleExceptionSchema>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const DeleteConfigurationAggregatorRequestSchema = v.pipe(
  v.object({
    ConfigurationAggregatorName: v.intersect([
      ConfigurationAggregatorNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteConfigurationAggregatorRequest' }),
)

export type DeleteConfigurationAggregatorRequest = v.InferOutput<
  typeof DeleteConfigurationAggregatorRequestSchema
>

export const RecorderNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'RecorderName' }),
)

export type RecorderName = v.InferOutput<typeof RecorderNameSchema>

export const DeleteConfigurationRecorderRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ConfigurationRecorderName: v.intersect([
        RecorderNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the configuration recorder to be deleted. You can retrieve the name of your configuration recorder by using the <code>DescribeConfigurationRecorders</code> action.',
          ),
        ),
      ]),
    }),
    v.description('The request object for the <code>DeleteConfigurationRecorder</code> action.'),
  ),
  v.metadata({ ref: 'DeleteConfigurationRecorderRequest' }),
)

export type DeleteConfigurationRecorderRequest = v.InferOutput<
  typeof DeleteConfigurationRecorderRequestSchema
>

export const NoSuchConfigurationRecorderExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchConfigurationRecorderException' }),
)

export type NoSuchConfigurationRecorderException = v.InferOutput<
  typeof NoSuchConfigurationRecorderExceptionSchema
>

export const ConformancePackNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z][-a-zA-Z0-9]*/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ConformancePackName' }),
)

export type ConformancePackName = v.InferOutput<typeof ConformancePackNameSchema>

export const DeleteConformancePackRequestSchema = v.pipe(
  v.object({
    ConformancePackName: v.intersect([
      ConformancePackNameSchema,
      v.pipe(v.any(), v.description('Name of the conformance pack you want to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteConformancePackRequest' }),
)

export type DeleteConformancePackRequest = v.InferOutput<typeof DeleteConformancePackRequestSchema>

export const NoSuchConformancePackExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchConformancePackException' }),
)

export type NoSuchConformancePackException = v.InferOutput<
  typeof NoSuchConformancePackExceptionSchema
>

export const ChannelNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ChannelName' }),
)

export type ChannelName = v.InferOutput<typeof ChannelNameSchema>

export const DeleteDeliveryChannelRequestSchema = v.pipe(
  v.pipe(
    v.object({
      DeliveryChannelName: v.intersect([
        ChannelNameSchema,
        v.pipe(v.any(), v.description('The name of the delivery channel to delete.')),
      ]),
    }),
    v.description(
      'The input for the <a>DeleteDeliveryChannel</a> action. The action accepts the following data, in JSON format. ',
    ),
  ),
  v.metadata({ ref: 'DeleteDeliveryChannelRequest' }),
)

export type DeleteDeliveryChannelRequest = v.InferOutput<typeof DeleteDeliveryChannelRequestSchema>

export const NoSuchDeliveryChannelExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchDeliveryChannelException' }),
)

export type NoSuchDeliveryChannelException = v.InferOutput<
  typeof NoSuchDeliveryChannelExceptionSchema
>

export const LastDeliveryChannelDeleteFailedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LastDeliveryChannelDeleteFailedException' }),
)

export type LastDeliveryChannelDeleteFailedException = v.InferOutput<
  typeof LastDeliveryChannelDeleteFailedExceptionSchema
>

export const DeleteEvaluationResultsResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'The output when you delete the evaluation results for the specified Config rule.',
    ),
  ),
  v.metadata({ ref: 'DeleteEvaluationResultsResponse' }),
)

export type DeleteEvaluationResultsResponse = v.InferOutput<
  typeof DeleteEvaluationResultsResponseSchema
>

export const StringWithCharLimit64Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'StringWithCharLimit64' }),
)

export type StringWithCharLimit64 = v.InferOutput<typeof StringWithCharLimit64Schema>

export const DeleteEvaluationResultsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ConfigRuleName: v.intersect([
        StringWithCharLimit64Schema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Config rule for which you want to delete the evaluation results.',
          ),
        ),
      ]),
    }),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'DeleteEvaluationResultsRequest' }),
)

export type DeleteEvaluationResultsRequest = v.InferOutput<
  typeof DeleteEvaluationResultsRequestSchema
>

export const OrganizationConfigRuleNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'OrganizationConfigRuleName' }),
)

export type OrganizationConfigRuleName = v.InferOutput<typeof OrganizationConfigRuleNameSchema>

export const DeleteOrganizationConfigRuleRequestSchema = v.pipe(
  v.object({
    OrganizationConfigRuleName: v.intersect([
      OrganizationConfigRuleNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of organization Config rule that you want to delete.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteOrganizationConfigRuleRequest' }),
)

export type DeleteOrganizationConfigRuleRequest = v.InferOutput<
  typeof DeleteOrganizationConfigRuleRequestSchema
>

export const NoSuchOrganizationConfigRuleExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchOrganizationConfigRuleException' }),
)

export type NoSuchOrganizationConfigRuleException = v.InferOutput<
  typeof NoSuchOrganizationConfigRuleExceptionSchema
>

export const OrganizationAccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OrganizationAccessDeniedException' }),
)

export type OrganizationAccessDeniedException = v.InferOutput<
  typeof OrganizationAccessDeniedExceptionSchema
>

export const OrganizationConformancePackNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z][-a-zA-Z0-9]*/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'OrganizationConformancePackName' }),
)

export type OrganizationConformancePackName = v.InferOutput<
  typeof OrganizationConformancePackNameSchema
>

export const DeleteOrganizationConformancePackRequestSchema = v.pipe(
  v.object({
    OrganizationConformancePackName: v.intersect([
      OrganizationConformancePackNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of organization conformance pack that you want to delete.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteOrganizationConformancePackRequest' }),
)

export type DeleteOrganizationConformancePackRequest = v.InferOutput<
  typeof DeleteOrganizationConformancePackRequestSchema
>

export const NoSuchOrganizationConformancePackExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchOrganizationConformancePackException' }),
)

export type NoSuchOrganizationConformancePackException = v.InferOutput<
  typeof NoSuchOrganizationConformancePackExceptionSchema
>

export const DeletePendingAggregationRequestRequestSchema = v.pipe(
  v.object({
    RequesterAccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description('The 12-digit account ID of the account requesting to aggregate data.'),
      ),
    ]),
    RequesterAwsRegion: v.intersect([
      AwsRegionSchema,
      v.pipe(v.any(), v.description('The region requesting to aggregate data.')),
    ]),
  }),
  v.metadata({ ref: 'DeletePendingAggregationRequestRequest' }),
)

export type DeletePendingAggregationRequestRequest = v.InferOutput<
  typeof DeletePendingAggregationRequestRequestSchema
>

export const DeleteRemediationConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteRemediationConfigurationResponse' }),
)

export type DeleteRemediationConfigurationResponse = v.InferOutput<
  typeof DeleteRemediationConfigurationResponseSchema
>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const DeleteRemediationConfigurationRequestSchema = v.pipe(
  v.object({
    ConfigRuleName: v.intersect([
      ConfigRuleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Config rule for which you want to delete remediation configuration.',
        ),
      ),
    ]),
    ResourceType: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The type of a resource.'))]),
    ),
  }),
  v.metadata({ ref: 'DeleteRemediationConfigurationRequest' }),
)

export type DeleteRemediationConfigurationRequest = v.InferOutput<
  typeof DeleteRemediationConfigurationRequestSchema
>

export const NoSuchRemediationConfigurationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchRemediationConfigurationException' }),
)

export type NoSuchRemediationConfigurationException = v.InferOutput<
  typeof NoSuchRemediationConfigurationExceptionSchema
>

export const RemediationInProgressExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RemediationInProgressException' }),
)

export type RemediationInProgressException = v.InferOutput<
  typeof RemediationInProgressExceptionSchema
>

export const InsufficientPermissionsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InsufficientPermissionsException' }),
)

export type InsufficientPermissionsException = v.InferOutput<
  typeof InsufficientPermissionsExceptionSchema
>

export const StringWithCharLimit256Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'StringWithCharLimit256' }),
)

export type StringWithCharLimit256 = v.InferOutput<typeof StringWithCharLimit256Schema>

export const StringWithCharLimit1024Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'StringWithCharLimit1024' }),
)

export type StringWithCharLimit1024 = v.InferOutput<typeof StringWithCharLimit1024Schema>

export const RemediationExceptionResourceKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceType: v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(v.any(), v.description('The type of a resource.')),
        ]),
        ResourceId: v.intersect([
          StringWithCharLimit1024Schema,
          v.pipe(v.any(), v.description('The ID of the resource (for example., sg-xxxxxx).')),
        ]),
      }),
    ),
    v.description(
      'The details that identify a resource within Config, including the resource type and resource ID. ',
    ),
  ),
  v.metadata({ ref: 'RemediationExceptionResourceKey' }),
)

export type RemediationExceptionResourceKey = v.InferOutput<
  typeof RemediationExceptionResourceKeySchema
>

export const RemediationExceptionResourceKeysSchema = v.pipe(
  v.pipe(v.array(RemediationExceptionResourceKeySchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'RemediationExceptionResourceKeys' }),
)

export type RemediationExceptionResourceKeys = v.InferOutput<
  typeof RemediationExceptionResourceKeysSchema
>

export const FailedDeleteRemediationExceptionsBatchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FailureMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns a failure message for delete remediation exception. For example, Config creates an exception due to an internal error.',
            ),
          ),
        ]),
        FailedItems: v.intersect([
          RemediationExceptionResourceKeysSchema,
          v.pipe(
            v.any(),
            v.description('Returns remediation exception resource key object of the failed items.'),
          ),
        ]),
      }),
    ),
    v.description(
      'List of each of the failed delete remediation exceptions with specific reasons.',
    ),
  ),
  v.metadata({ ref: 'FailedDeleteRemediationExceptionsBatch' }),
)

export type FailedDeleteRemediationExceptionsBatch = v.InferOutput<
  typeof FailedDeleteRemediationExceptionsBatchSchema
>

export const FailedDeleteRemediationExceptionsBatchesSchema = v.pipe(
  v.array(FailedDeleteRemediationExceptionsBatchSchema),
  v.metadata({ ref: 'FailedDeleteRemediationExceptionsBatches' }),
)

export type FailedDeleteRemediationExceptionsBatches = v.InferOutput<
  typeof FailedDeleteRemediationExceptionsBatchesSchema
>

export const DeleteRemediationExceptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      FailedBatches: v.intersect([
        FailedDeleteRemediationExceptionsBatchesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a list of failed delete remediation exceptions batch objects. Each object in the batch consists of a list of failed items and failure messages.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteRemediationExceptionsResponse' }),
)

export type DeleteRemediationExceptionsResponse = v.InferOutput<
  typeof DeleteRemediationExceptionsResponseSchema
>

export const DeleteRemediationExceptionsRequestSchema = v.pipe(
  v.object({
    ConfigRuleName: v.intersect([
      ConfigRuleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Config rule for which you want to delete remediation exception configuration.',
        ),
      ),
    ]),
    ResourceKeys: v.intersect([
      RemediationExceptionResourceKeysSchema,
      v.pipe(
        v.any(),
        v.description(
          'An exception list of resource exception keys to be processed with the current request. Config adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource keys. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteRemediationExceptionsRequest' }),
)

export type DeleteRemediationExceptionsRequest = v.InferOutput<
  typeof DeleteRemediationExceptionsRequestSchema
>

export const NoSuchRemediationExceptionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchRemediationExceptionException' }),
)

export type NoSuchRemediationExceptionException = v.InferOutput<
  typeof NoSuchRemediationExceptionExceptionSchema
>

export const ResourceTypeStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(196)),
  v.metadata({ ref: 'ResourceTypeString' }),
)

export type ResourceTypeString = v.InferOutput<typeof ResourceTypeStringSchema>

export const DeleteResourceConfigRequestSchema = v.pipe(
  v.object({
    ResourceType: v.intersect([
      ResourceTypeStringSchema,
      v.pipe(v.any(), v.description('The type of the resource.')),
    ]),
    ResourceId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('Unique identifier of the resource.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteResourceConfigRequest' }),
)

export type DeleteResourceConfigRequest = v.InferOutput<typeof DeleteResourceConfigRequestSchema>

export const NoRunningConfigurationRecorderExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoRunningConfigurationRecorderException' }),
)

export type NoRunningConfigurationRecorderException = v.InferOutput<
  typeof NoRunningConfigurationRecorderExceptionSchema
>

export const RetentionConfigurationNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'RetentionConfigurationName' }),
)

export type RetentionConfigurationName = v.InferOutput<typeof RetentionConfigurationNameSchema>

export const DeleteRetentionConfigurationRequestSchema = v.pipe(
  v.object({
    RetentionConfigurationName: v.intersect([
      RetentionConfigurationNameSchema,
      v.pipe(v.any(), v.description('The name of the retention configuration to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteRetentionConfigurationRequest' }),
)

export type DeleteRetentionConfigurationRequest = v.InferOutput<
  typeof DeleteRetentionConfigurationRequestSchema
>

export const NoSuchRetentionConfigurationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchRetentionConfigurationException' }),
)

export type NoSuchRetentionConfigurationException = v.InferOutput<
  typeof NoSuchRetentionConfigurationExceptionSchema
>

export const DeleteStoredQueryResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteStoredQueryResponse' }),
)

export type DeleteStoredQueryResponse = v.InferOutput<typeof DeleteStoredQueryResponseSchema>

export const QueryNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'QueryName' }),
)

export type QueryName = v.InferOutput<typeof QueryNameSchema>

export const DeleteStoredQueryRequestSchema = v.pipe(
  v.object({
    QueryName: v.intersect([
      QueryNameSchema,
      v.pipe(v.any(), v.description('The name of the query that you want to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteStoredQueryRequest' }),
)

export type DeleteStoredQueryRequest = v.InferOutput<typeof DeleteStoredQueryRequestSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const DeliverConfigSnapshotResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        configSnapshotId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the snapshot that is being created.')),
        ]),
      }),
    ),
    v.description('The output for the <a>DeliverConfigSnapshot</a> action, in JSON format.'),
  ),
  v.metadata({ ref: 'DeliverConfigSnapshotResponse' }),
)

export type DeliverConfigSnapshotResponse = v.InferOutput<
  typeof DeliverConfigSnapshotResponseSchema
>

export const DeliverConfigSnapshotRequestSchema = v.pipe(
  v.pipe(
    v.object({
      deliveryChannelName: v.intersect([
        ChannelNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the delivery channel through which the snapshot is delivered.',
          ),
        ),
      ]),
    }),
    v.description('The input for the <a>DeliverConfigSnapshot</a> action.'),
  ),
  v.metadata({ ref: 'DeliverConfigSnapshotRequest' }),
)

export type DeliverConfigSnapshotRequest = v.InferOutput<typeof DeliverConfigSnapshotRequestSchema>

export const ComplianceTypeSchema = v.pipe(
  v.picklist(['COMPLIANT', 'NON_COMPLIANT', 'NOT_APPLICABLE', 'INSUFFICIENT_DATA']),
  v.metadata({ ref: 'ComplianceType' }),
)

export type ComplianceType = v.InferOutput<typeof ComplianceTypeSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ComplianceContributorCountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CappedCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of Amazon Web Services resources or Config rules responsible for the current compliance of the item.',
            ),
          ),
        ]),
        CapExceeded: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Indicates whether the maximum count is reached.')),
        ]),
      }),
    ),
    v.description(
      'The number of Amazon Web Services resources or Config rules responsible for the current compliance of the item, up to a maximum number.',
    ),
  ),
  v.metadata({ ref: 'ComplianceContributorCount' }),
)

export type ComplianceContributorCount = v.InferOutput<typeof ComplianceContributorCountSchema>

export const ComplianceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ComplianceType: v.intersect([
          ComplianceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether an Amazon Web Services resource or Config rule is compliant.</p> <p>A resource is compliant if it complies with all of the Config rules that evaluate it. A resource is noncompliant if it does not comply with one or more of these rules.</p> <p>A rule is compliant if all of the resources that the rule evaluates comply with it. A rule is noncompliant if any of these resources do not comply.</p> <p>Config returns the <code>INSUFFICIENT_DATA</code> value when no evaluation results are available for the Amazon Web Services resource or Config rule.</p> <p>For the <code>Compliance</code> data type, Config supports only <code>COMPLIANT</code>, <code>NON_COMPLIANT</code>, and <code>INSUFFICIENT_DATA</code> values. Config does not support the <code>NOT_APPLICABLE</code> value for the <code>Compliance</code> data type.</p>',
            ),
          ),
        ]),
        ComplianceContributorCount: v.intersect([
          ComplianceContributorCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of Amazon Web Services resources or Config rules that cause a result of <code>NON_COMPLIANT</code>, up to a maximum number.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Indicates whether an Amazon Web Services resource or Config rule is compliant and provides the number of contributors that affect the compliance.',
    ),
  ),
  v.metadata({ ref: 'Compliance' }),
)

export type Compliance = v.InferOutput<typeof ComplianceSchema>

export const AggregateComplianceByConfigRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigRuleName: v.intersect([
          ConfigRuleNameSchema,
          v.pipe(v.any(), v.description('The name of the Config rule.')),
        ]),
        Compliance: v.intersect([
          ComplianceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether an Amazon Web Services resource or Config rule is compliant and provides the number of contributors that affect the compliance.',
            ),
          ),
        ]),
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The 12-digit account ID of the source account.')),
        ]),
        AwsRegion: v.intersect([
          AwsRegionSchema,
          v.pipe(v.any(), v.description('The source region from where the data is aggregated.')),
        ]),
      }),
    ),
    v.description(
      '<p>Indicates whether an Config rule is compliant based on account ID, region, compliance, and rule name.</p> <p>A rule is compliant if all of the resources that the rule evaluated comply with it. It is noncompliant if any of these resources do not comply.</p>',
    ),
  ),
  v.metadata({ ref: 'AggregateComplianceByConfigRule' }),
)

export type AggregateComplianceByConfigRule = v.InferOutput<
  typeof AggregateComplianceByConfigRuleSchema
>

export const AggregateComplianceByConfigRuleListSchema = v.pipe(
  v.array(AggregateComplianceByConfigRuleSchema),
  v.metadata({ ref: 'AggregateComplianceByConfigRuleList' }),
)

export type AggregateComplianceByConfigRuleList = v.InferOutput<
  typeof AggregateComplianceByConfigRuleListSchema
>

export const NextTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'NextToken' }))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeAggregateComplianceByConfigRulesResponseSchema = v.pipe(
  v.partial(
    v.object({
      AggregateComplianceByConfigRules: v.intersect([
        AggregateComplianceByConfigRuleListSchema,
        v.pipe(v.any(), v.description('Returns a list of AggregateComplianceByConfigRule object.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAggregateComplianceByConfigRulesResponse' }),
)

export type DescribeAggregateComplianceByConfigRulesResponse = v.InferOutput<
  typeof DescribeAggregateComplianceByConfigRulesResponseSchema
>

export const ConfigRuleComplianceFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigRuleName: v.intersect([
          ConfigRuleNameSchema,
          v.pipe(v.any(), v.description('The name of the Config rule.')),
        ]),
        ComplianceType: v.intersect([
          ComplianceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The rule compliance status.</p> <p>For the <code>ConfigRuleComplianceFilters</code> data type, Config supports only <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. Config does not support the <code>NOT_APPLICABLE</code> and the <code>INSUFFICIENT_DATA</code> values.</p>',
            ),
          ),
        ]),
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The 12-digit account ID of the source account. ')),
        ]),
        AwsRegion: v.intersect([
          AwsRegionSchema,
          v.pipe(v.any(), v.description('The source region where the data is aggregated. ')),
        ]),
      }),
    ),
    v.description(
      'Filters the compliance results based on account ID, region, compliance type, and rule name.',
    ),
  ),
  v.metadata({ ref: 'ConfigRuleComplianceFilters' }),
)

export type ConfigRuleComplianceFilters = v.InferOutput<typeof ConfigRuleComplianceFiltersSchema>

export const GroupByAPILimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
  v.metadata({ ref: 'GroupByAPILimit' }),
)

export type GroupByAPILimit = v.InferOutput<typeof GroupByAPILimitSchema>

export const DescribeAggregateComplianceByConfigRulesRequestSchema = v.pipe(
  v.object({
    ConfigurationAggregatorName: v.intersect([
      ConfigurationAggregatorNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
    ]),
    Filters: v.optional(
      v.intersect([
        ConfigRuleComplianceFiltersSchema,
        v.pipe(
          v.any(),
          v.description('Filters the results by ConfigRuleComplianceFilters object. '),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        GroupByAPILimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of evaluation results returned on each page. The default is maximum. If you specify 0, Config uses the default.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeAggregateComplianceByConfigRulesRequest' }),
)

export type DescribeAggregateComplianceByConfigRulesRequest = v.InferOutput<
  typeof DescribeAggregateComplianceByConfigRulesRequestSchema
>

export const InvalidLimitExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidLimitException' }),
)

export type InvalidLimitException = v.InferOutput<typeof InvalidLimitExceptionSchema>

export const InvalidNextTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidNextTokenException' }),
)

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ConformancePackComplianceTypeSchema = v.pipe(
  v.picklist(['COMPLIANT', 'NON_COMPLIANT', 'INSUFFICIENT_DATA']),
  v.metadata({ ref: 'ConformancePackComplianceType' }),
)

export type ConformancePackComplianceType = v.InferOutput<
  typeof ConformancePackComplianceTypeSchema
>

export const AggregateConformancePackComplianceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ComplianceType: v.intersect([
          ConformancePackComplianceTypeSchema,
          v.pipe(v.any(), v.description('The compliance status of the conformance pack.')),
        ]),
        CompliantRuleCount: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The number of compliant Config Rules.')),
        ]),
        NonCompliantRuleCount: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The number of noncompliant Config Rules.')),
        ]),
        TotalRuleCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Total number of compliant rules, noncompliant rules, and the rules that do not have any applicable resources to evaluate upon resulting in insufficient data.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Provides the number of compliant and noncompliant rules within a conformance pack. Also provides the compliance status of the conformance pack and the total rule count which includes compliant rules, noncompliant rules, and rules that cannot be evaluated due to insufficient data.</p> <p>A conformance pack is compliant if all of the rules in a conformance packs are compliant. It is noncompliant if any of the rules are not compliant. The compliance status of a conformance pack is INSUFFICIENT_DATA only if all rules within a conformance pack cannot be evaluated due to insufficient data. If some of the rules in a conformance pack are compliant but the compliance status of other rules in that same conformance pack is INSUFFICIENT_DATA, the conformance pack shows compliant.</p>',
    ),
  ),
  v.metadata({ ref: 'AggregateConformancePackCompliance' }),
)

export type AggregateConformancePackCompliance = v.InferOutput<
  typeof AggregateConformancePackComplianceSchema
>

export const AggregateComplianceByConformancePackSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConformancePackName: v.intersect([
          ConformancePackNameSchema,
          v.pipe(v.any(), v.description('The name of the conformance pack.')),
        ]),
        Compliance: v.intersect([
          AggregateConformancePackComplianceSchema,
          v.pipe(v.any(), v.description('The compliance status of the conformance pack.')),
        ]),
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The 12-digit Amazon Web Services account ID of the source account.'),
          ),
        ]),
        AwsRegion: v.intersect([
          AwsRegionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The source Amazon Web Services Region from where the data is aggregated.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Provides aggregate compliance of the conformance pack. Indicates whether a conformance pack is compliant based on the name of the conformance pack, account ID, and region.</p> <p>A conformance pack is compliant if all of the rules in a conformance packs are compliant. It is noncompliant if any of the rules are not compliant. The compliance status of a conformance pack is INSUFFICIENT_DATA only if all rules within a conformance pack cannot be evaluated due to insufficient data. If some of the rules in a conformance pack are compliant but the compliance status of other rules in that same conformance pack is INSUFFICIENT_DATA, the conformance pack shows compliant.</p>',
    ),
  ),
  v.metadata({ ref: 'AggregateComplianceByConformancePack' }),
)

export type AggregateComplianceByConformancePack = v.InferOutput<
  typeof AggregateComplianceByConformancePackSchema
>

export const AggregateComplianceByConformancePackListSchema = v.pipe(
  v.array(AggregateComplianceByConformancePackSchema),
  v.metadata({ ref: 'AggregateComplianceByConformancePackList' }),
)

export type AggregateComplianceByConformancePackList = v.InferOutput<
  typeof AggregateComplianceByConformancePackListSchema
>

export const DescribeAggregateComplianceByConformancePacksResponseSchema = v.pipe(
  v.partial(
    v.object({
      AggregateComplianceByConformancePacks: v.intersect([
        AggregateComplianceByConformancePackListSchema,
        v.pipe(
          v.any(),
          v.description('Returns the <code>AggregateComplianceByConformancePack</code> object.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAggregateComplianceByConformancePacksResponse' }),
)

export type DescribeAggregateComplianceByConformancePacksResponse = v.InferOutput<
  typeof DescribeAggregateComplianceByConformancePacksResponseSchema
>

export const AggregateConformancePackComplianceFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConformancePackName: v.intersect([
          ConformancePackNameSchema,
          v.pipe(v.any(), v.description('The name of the conformance pack.')),
        ]),
        ComplianceType: v.intersect([
          ConformancePackComplianceTypeSchema,
          v.pipe(v.any(), v.description('The compliance status of the conformance pack.')),
        ]),
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The 12-digit Amazon Web Services account ID of the source account.'),
          ),
        ]),
        AwsRegion: v.intersect([
          AwsRegionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The source Amazon Web Services Region from where the data is aggregated.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Filters the conformance packs based on an account ID, region, compliance type, and the name of the conformance pack.',
    ),
  ),
  v.metadata({ ref: 'AggregateConformancePackComplianceFilters' }),
)

export type AggregateConformancePackComplianceFilters = v.InferOutput<
  typeof AggregateConformancePackComplianceFiltersSchema
>

export const LimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'Limit' }),
)

export type Limit = v.InferOutput<typeof LimitSchema>

export const DescribeAggregateComplianceByConformancePacksRequestSchema = v.pipe(
  v.object({
    ConfigurationAggregatorName: v.intersect([
      ConfigurationAggregatorNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
    ]),
    Filters: v.optional(
      v.intersect([
        AggregateConformancePackComplianceFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the result by <code>AggregateConformancePackComplianceFilters</code> object.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of conformance packs compliance details returned on each page. The default is maximum. If you specify 0, Config uses the default. ',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeAggregateComplianceByConformancePacksRequest' }),
)

export type DescribeAggregateComplianceByConformancePacksRequest = v.InferOutput<
  typeof DescribeAggregateComplianceByConformancePacksRequestSchema
>

export const DateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Date' }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const AggregationAuthorizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AggregationAuthorizationArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the aggregation object.'),
          ),
        ]),
        AuthorizedAccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The 12-digit account ID of the account authorized to aggregate data.'),
          ),
        ]),
        AuthorizedAwsRegion: v.intersect([
          AwsRegionSchema,
          v.pipe(v.any(), v.description('The region authorized to collect aggregated data.')),
        ]),
        CreationTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The time stamp when the aggregation authorization was created.'),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that represents the authorizations granted to aggregator accounts and regions.',
    ),
  ),
  v.metadata({ ref: 'AggregationAuthorization' }),
)

export type AggregationAuthorization = v.InferOutput<typeof AggregationAuthorizationSchema>

export const AggregationAuthorizationListSchema = v.pipe(
  v.array(AggregationAuthorizationSchema),
  v.metadata({ ref: 'AggregationAuthorizationList' }),
)

export type AggregationAuthorizationList = v.InferOutput<typeof AggregationAuthorizationListSchema>

export const DescribeAggregationAuthorizationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AggregationAuthorizations: v.intersect([
        AggregationAuthorizationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a list of authorizations granted to various aggregator accounts and regions.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAggregationAuthorizationsResponse' }),
)

export type DescribeAggregationAuthorizationsResponse = v.InferOutput<
  typeof DescribeAggregationAuthorizationsResponseSchema
>

export const DescribeAggregationAuthorizationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Limit: v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of AggregationAuthorizations returned on each page. The default is maximum. If you specify 0, Config uses the default.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAggregationAuthorizationsRequest' }),
)

export type DescribeAggregationAuthorizationsRequest = v.InferOutput<
  typeof DescribeAggregationAuthorizationsRequestSchema
>

export const ComplianceByConfigRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigRuleName: v.intersect([
          StringWithCharLimit64Schema,
          v.pipe(v.any(), v.description('The name of the Config rule.')),
        ]),
        Compliance: v.intersect([
          ComplianceSchema,
          v.pipe(v.any(), v.description('Indicates whether the Config rule is compliant.')),
        ]),
      }),
    ),
    v.description(
      'Indicates whether an Config rule is compliant. A rule is compliant if all of the resources that the rule evaluated comply with it. A rule is noncompliant if any of these resources do not comply.',
    ),
  ),
  v.metadata({ ref: 'ComplianceByConfigRule' }),
)

export type ComplianceByConfigRule = v.InferOutput<typeof ComplianceByConfigRuleSchema>

export const ComplianceByConfigRulesSchema = v.pipe(
  v.array(ComplianceByConfigRuleSchema),
  v.metadata({ ref: 'ComplianceByConfigRules' }),
)

export type ComplianceByConfigRules = v.InferOutput<typeof ComplianceByConfigRulesSchema>

export const DescribeComplianceByConfigRuleResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ComplianceByConfigRules: v.intersect([
          ComplianceByConfigRulesSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether each of the specified Config rules is compliant.'),
          ),
        ]),
        NextToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The string that you use in a subsequent request to get the next page of results in a paginated response.',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'DescribeComplianceByConfigRuleResponse' }),
)

export type DescribeComplianceByConfigRuleResponse = v.InferOutput<
  typeof DescribeComplianceByConfigRuleResponseSchema
>

export const ConfigRuleNamesSchema = v.pipe(
  v.pipe(v.array(ConfigRuleNameSchema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'ConfigRuleNames' }),
)

export type ConfigRuleNames = v.InferOutput<typeof ConfigRuleNamesSchema>

export const ComplianceTypesSchema = v.pipe(
  v.pipe(v.array(ComplianceTypeSchema), v.minLength(0), v.maxLength(3)),
  v.metadata({ ref: 'ComplianceTypes' }),
)

export type ComplianceTypes = v.InferOutput<typeof ComplianceTypesSchema>

export const DescribeComplianceByConfigRuleRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigRuleNames: v.intersect([
          ConfigRuleNamesSchema,
          v.pipe(
            v.any(),
            v.description('Specify one or more Config rule names to filter the results by rule.'),
          ),
        ]),
        ComplianceTypes: v.intersect([
          ComplianceTypesSchema,
          v.pipe(v.any(), v.description('Filters the results by compliance.')),
        ]),
        NextToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'DescribeComplianceByConfigRuleRequest' }),
)

export type DescribeComplianceByConfigRuleRequest = v.InferOutput<
  typeof DescribeComplianceByConfigRuleRequestSchema
>

export const BaseResourceIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(768)),
  v.metadata({ ref: 'BaseResourceId' }),
)

export type BaseResourceId = v.InferOutput<typeof BaseResourceIdSchema>

export const ComplianceByResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceType: v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description('The type of the Amazon Web Services resource that was evaluated.'),
          ),
        ]),
        ResourceId: v.intersect([
          BaseResourceIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the Amazon Web Services resource that was evaluated.'),
          ),
        ]),
        Compliance: v.intersect([
          ComplianceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the Amazon Web Services resource complies with all of the Config rules that evaluated it.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Indicates whether an Amazon Web Services resource that is evaluated according to one or more Config rules is compliant. A resource is compliant if it complies with all of the rules that evaluate it. A resource is noncompliant if it does not comply with one or more of these rules.',
    ),
  ),
  v.metadata({ ref: 'ComplianceByResource' }),
)

export type ComplianceByResource = v.InferOutput<typeof ComplianceByResourceSchema>

export const ComplianceByResourcesSchema = v.pipe(
  v.array(ComplianceByResourceSchema),
  v.metadata({ ref: 'ComplianceByResources' }),
)

export type ComplianceByResources = v.InferOutput<typeof ComplianceByResourcesSchema>

export const DescribeComplianceByResourceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ComplianceByResources: v.intersect([
          ComplianceByResourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the specified Amazon Web Services resource complies with all of the Config rules that evaluate it.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The string that you use in a subsequent request to get the next page of results in a paginated response.',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'DescribeComplianceByResourceResponse' }),
)

export type DescribeComplianceByResourceResponse = v.InferOutput<
  typeof DescribeComplianceByResourceResponseSchema
>

export const DescribeComplianceByResourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceType: v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description(
              'The types of Amazon Web Services resources for which you want compliance information (for example, <code>AWS::EC2::Instance</code>). For this action, you can specify that the resource type is an Amazon Web Services account by specifying <code>AWS::::Account</code>.',
            ),
          ),
        ]),
        ResourceId: v.intersect([
          BaseResourceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the Amazon Web Services resource for which you want compliance information. You can specify only one resource ID. If you specify a resource ID, you must also specify a type for <code>ResourceType</code>.',
            ),
          ),
        ]),
        ComplianceTypes: v.intersect([
          ComplianceTypesSchema,
          v.pipe(v.any(), v.description('Filters the results by compliance.')),
        ]),
        Limit: v.intersect([
          LimitSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of evaluation results returned on each page. The default is 10. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'DescribeComplianceByResourceRequest' }),
)

export type DescribeComplianceByResourceRequest = v.InferOutput<
  typeof DescribeComplianceByResourceRequestSchema
>

export const ConfigRuleEvaluationStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigRuleName: v.intersect([
          ConfigRuleNameSchema,
          v.pipe(v.any(), v.description('The name of the Config rule.')),
        ]),
        ConfigRuleArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Config rule.')),
        ]),
        ConfigRuleId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the Config rule.')),
        ]),
        LastSuccessfulInvocationTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time that Config last successfully invoked the Config rule to evaluate your Amazon Web Services resources.',
            ),
          ),
        ]),
        LastFailedInvocationTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time that Config last failed to invoke the Config rule to evaluate your Amazon Web Services resources.',
            ),
          ),
        ]),
        LastSuccessfulEvaluationTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time that Config last successfully evaluated your Amazon Web Services resources against the rule.',
            ),
          ),
        ]),
        LastFailedEvaluationTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time that Config last failed to evaluate your Amazon Web Services resources against the rule.',
            ),
          ),
        ]),
        FirstActivatedTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time that you first activated the Config rule.')),
        ]),
        LastDeactivatedTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time that you last turned off the Config rule.')),
        ]),
        LastErrorCode: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The error code that Config returned when the rule last failed.'),
          ),
        ]),
        LastErrorMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The error message that Config returned when the rule last failed.'),
          ),
        ]),
        FirstEvaluationStarted: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether Config has evaluated your resources against the rule at least once.</p> <ul> <li> <p> <code>true</code> - Config has evaluated your Amazon Web Services resources against the rule at least once.</p> </li> <li> <p> <code>false</code> - Config has not finished evaluating your Amazon Web Services resources against the rule at least once.</p> </li> </ul>',
            ),
          ),
        ]),
        LastDebugLogDeliveryStatus: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the last attempted delivery of a debug log for your Config Custom Policy rules. Either <code>Successful</code> or <code>Failed</code>.',
            ),
          ),
        ]),
        LastDebugLogDeliveryStatusReason: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The reason Config was not able to deliver a debug log. This is for the last failed attempt to retrieve a debug log for your Config Custom Policy rules.',
            ),
          ),
        ]),
        LastDebugLogDeliveryTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time Config last attempted to deliver a debug log for your Config Custom Policy rules.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Status information for your Config Managed rules and Config Custom Policy rules. The status includes information such as the last time the rule ran, the last time it failed, and the related error for the last failure.</p> <p>This action does not return status information about Config Custom Lambda rules.</p>',
    ),
  ),
  v.metadata({ ref: 'ConfigRuleEvaluationStatus' }),
)

export type ConfigRuleEvaluationStatus = v.InferOutput<typeof ConfigRuleEvaluationStatusSchema>

export const ConfigRuleEvaluationStatusListSchema = v.pipe(
  v.array(ConfigRuleEvaluationStatusSchema),
  v.metadata({ ref: 'ConfigRuleEvaluationStatusList' }),
)

export type ConfigRuleEvaluationStatusList = v.InferOutput<
  typeof ConfigRuleEvaluationStatusListSchema
>

export const DescribeConfigRuleEvaluationStatusResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigRulesEvaluationStatus: v.intersect([
          ConfigRuleEvaluationStatusListSchema,
          v.pipe(v.any(), v.description('Status information about your Config managed rules.')),
        ]),
        NextToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The string that you use in a subsequent request to get the next page of results in a paginated response.',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'DescribeConfigRuleEvaluationStatusResponse' }),
)

export type DescribeConfigRuleEvaluationStatusResponse = v.InferOutput<
  typeof DescribeConfigRuleEvaluationStatusResponseSchema
>

export const RuleLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(50)),
  v.metadata({ ref: 'RuleLimit' }),
)

export type RuleLimit = v.InferOutput<typeof RuleLimitSchema>

export const DescribeConfigRuleEvaluationStatusRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigRuleNames: v.intersect([
          ConfigRuleNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Config managed rules for which you want status information. If you do not specify any names, Config returns status information for all Config managed rules that you use.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
            ),
          ),
        ]),
        Limit: v.intersect([
          RuleLimitSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of rule evaluation results that you want returned.</p> <p>This parameter is required if the rule limit for your account is more than the default of 150 rules.</p> <p>For information about requesting a rule limit increase, see <a href="http://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html#limits_config">Config Limits</a> in the <i>Amazon Web Services General Reference Guide</i>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'DescribeConfigRuleEvaluationStatusRequest' }),
)

export type DescribeConfigRuleEvaluationStatusRequest = v.InferOutput<
  typeof DescribeConfigRuleEvaluationStatusRequestSchema
>

export const EmptiableStringWithCharLimit256Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'EmptiableStringWithCharLimit256' }),
)

export type EmptiableStringWithCharLimit256 = v.InferOutput<
  typeof EmptiableStringWithCharLimit256Schema
>

export const ComplianceResourceTypesSchema = v.pipe(
  v.pipe(v.array(StringWithCharLimit256Schema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'ComplianceResourceTypes' }),
)

export type ComplianceResourceTypes = v.InferOutput<typeof ComplianceResourceTypesSchema>

export const StringWithCharLimit128Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'StringWithCharLimit128' }),
)

export type StringWithCharLimit128 = v.InferOutput<typeof StringWithCharLimit128Schema>

export const ScopeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ComplianceResourceTypes: v.intersect([
          ComplianceResourceTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The resource types of only those Amazon Web Services resources that you want to trigger an evaluation for the rule. You can only specify one type if you also specify a resource ID for <code>ComplianceResourceId</code>.',
            ),
          ),
        ]),
        TagKey: v.intersect([
          StringWithCharLimit128Schema,
          v.pipe(
            v.any(),
            v.description(
              'The tag key that is applied to only those Amazon Web Services resources that you want to trigger an evaluation for the rule.',
            ),
          ),
        ]),
        TagValue: v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description(
              'The tag value applied to only those Amazon Web Services resources that you want to trigger an evaluation for the rule. If you specify a value for <code>TagValue</code>, you must also specify a value for <code>TagKey</code>.',
            ),
          ),
        ]),
        ComplianceResourceId: v.intersect([
          BaseResourceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the only Amazon Web Services resource that you want to trigger an evaluation for the rule. If you specify a resource ID, you must specify one resource type for <code>ComplianceResourceTypes</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Defines which resources trigger an evaluation for an Config rule. The scope can include one or more resource types, a combination of a tag key and value, or a combination of one resource type and one resource ID. Specify a scope to constrain which resources trigger an evaluation for a rule. Otherwise, evaluations for the rule are triggered when any resource in your recording group changes in configuration.',
    ),
  ),
  v.metadata({ ref: 'Scope' }),
)

export type Scope = v.InferOutput<typeof ScopeSchema>

export const OwnerSchema = v.pipe(
  v.picklist(['CUSTOM_LAMBDA', 'AWS', 'CUSTOM_POLICY']),
  v.metadata({ ref: 'Owner' }),
)

export type Owner = v.InferOutput<typeof OwnerSchema>

export const EventSourceSchema = v.pipe(v.literal('aws.config'), v.metadata({ ref: 'EventSource' }))

export type EventSource = v.InferOutput<typeof EventSourceSchema>

export const MessageTypeSchema = v.pipe(
  v.picklist([
    'ConfigurationItemChangeNotification',
    'ConfigurationSnapshotDeliveryCompleted',
    'ScheduledNotification',
    'OversizedConfigurationItemChangeNotification',
  ]),
  v.metadata({ ref: 'MessageType' }),
)

export type MessageType = v.InferOutput<typeof MessageTypeSchema>

export const MaximumExecutionFrequencySchema = v.pipe(
  v.picklist(['One_Hour', 'Three_Hours', 'Six_Hours', 'Twelve_Hours', 'TwentyFour_Hours']),
  v.metadata({ ref: 'MaximumExecutionFrequency' }),
)

export type MaximumExecutionFrequency = v.InferOutput<typeof MaximumExecutionFrequencySchema>

export const SourceDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EventSource: v.intersect([
          EventSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The source of the event, such as an Amazon Web Services service, that triggers Config to evaluate your Amazon Web Services resources.',
            ),
          ),
        ]),
        MessageType: v.intersect([
          MessageTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of notification that triggers Config to run an evaluation for a rule. You can specify the following notification types:</p> <ul> <li> <p> <code>ConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers a configuration item as a result of a resource change.</p> </li> <li> <p> <code>OversizedConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers an oversized configuration item. Config may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.</p> </li> <li> <p> <code>ScheduledNotification</code> - Triggers a periodic evaluation at the frequency specified for <code>MaximumExecutionFrequency</code>.</p> </li> <li> <p> <code>ConfigurationSnapshotDeliveryCompleted</code> - Triggers a periodic evaluation when Config delivers a configuration snapshot.</p> </li> </ul> <p>If you want your custom rule to be triggered by configuration changes, specify two SourceDetail objects, one for <code>ConfigurationItemChangeNotification</code> and one for <code>OversizedConfigurationItemChangeNotification</code>.</p>',
            ),
          ),
        ]),
        MaximumExecutionFrequency: v.intersect([
          MaximumExecutionFrequencySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The frequency at which you want Config to run evaluations for a custom rule with a periodic trigger. If you specify a value for <code>MaximumExecutionFrequency</code>, then <code>MessageType</code> must use the <code>ScheduledNotification</code> value.</p> <note> <p>By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the <code>MaximumExecutionFrequency</code> parameter.</p> <p>Based on the valid value you choose, Config runs evaluations once for each valid value. For example, if you choose <code>Three_Hours</code>, Config runs evaluations once every three hours. In this case, <code>Three_Hours</code> is the frequency of this rule. </p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides the source and the message types that trigger Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic. You can specify the parameter values for <code>SourceDetail</code> only for custom rules. ',
    ),
  ),
  v.metadata({ ref: 'SourceDetail' }),
)

export type SourceDetail = v.InferOutput<typeof SourceDetailSchema>

export const SourceDetailsSchema = v.pipe(
  v.pipe(v.array(SourceDetailSchema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'SourceDetails' }),
)

export type SourceDetails = v.InferOutput<typeof SourceDetailsSchema>

export const PolicyRuntimeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/guard\-2\.x\.x/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'PolicyRuntime' }),
)

export type PolicyRuntime = v.InferOutput<typeof PolicyRuntimeSchema>

export const PolicyTextSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(10000)),
  v.metadata({ ref: 'PolicyText' }),
)

export type PolicyText = v.InferOutput<typeof PolicyTextSchema>

export const CustomPolicyDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      PolicyRuntime: v.intersect([
        PolicyRuntimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The runtime system for your Config Custom Policy rule. Guard is a policy-as-code language that allows you to write policies that are enforced by Config Custom Policy rules. For more information about Guard, see the <a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>.',
          ),
        ),
      ]),
      PolicyText: v.intersect([
        PolicyTextSchema,
        v.pipe(
          v.any(),
          v.description(
            'The policy definition containing the logic for your Config Custom Policy rule.',
          ),
        ),
      ]),
      EnableDebugLogDelivery: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'The boolean expression for enabling debug logging for your Config Custom Policy rule. The default value is <code>false</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the runtime system, policy definition, and whether debug logging enabled. You can specify the following CustomPolicyDetails parameter values only for Config Custom Policy rules.',
    ),
  ),
  v.metadata({ ref: 'CustomPolicyDetails' }),
)

export type CustomPolicyDetails = v.InferOutput<typeof CustomPolicyDetailsSchema>

export const SourceSchema = v.pipe(
  v.pipe(
    v.object({
      Owner: v.intersect([
        OwnerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether Amazon Web Services or the customer owns and manages the Config rule.</p> <p>Config Managed Rules are predefined rules owned by Amazon Web Services. For more information, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_use-managed-rules.html">Config Managed Rules</a> in the <i>Config developer guide</i>.</p> <p>Config Custom Rules are rules that you can develop either with Guard (<code>CUSTOM_POLICY</code>) or Lambda (<code>CUSTOM_LAMBDA</code>). For more information, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_develop-rules.html">Config Custom Rules </a> in the <i>Config developer guide</i>.</p>',
          ),
        ),
      ]),
      SourceIdentifier: v.optional(
        v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For Config Managed rules, a predefined identifier from a list. For example, <code>IAM_PASSWORD_POLICY</code> is a managed rule. To reference a managed rule, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html">List of Config Managed Rules</a>.</p> <p>For Config Custom Lambda rules, the identifier is the Amazon Resource Name (ARN) of the rule\'s Lambda function, such as <code>arn:aws:lambda:us-east-2:123456789012:function:custom_rule_name</code>.</p> <p>For Config Custom Policy rules, this field will be ignored.</p>',
            ),
          ),
        ]),
      ),
      SourceDetails: v.optional(
        v.intersect([
          SourceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Provides the source and the message types that cause Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.</p> <p>If the owner is set to <code>CUSTOM_POLICY</code>, the only acceptable values for the Config rule trigger message type are <code>ConfigurationItemChangeNotification</code> and <code>OversizedConfigurationItemChangeNotification</code>.</p>',
            ),
          ),
        ]),
      ),
      CustomPolicyDetails: v.optional(
        v.intersect([
          CustomPolicyDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the runtime system, policy definition, and whether debug logging is enabled. Required when owner is set to <code>CUSTOM_POLICY</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the CustomPolicyDetails, the rule owner (<code>Amazon Web Services</code> for managed rules, <code>CUSTOM_POLICY</code> for Custom Policy rules, and <code>CUSTOM_LAMBDA</code> for Custom Lambda rules), the rule identifier, and the events that cause the evaluation of your Amazon Web Services resources.',
    ),
  ),
  v.metadata({ ref: 'Source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const ConfigRuleStateSchema = v.pipe(
  v.picklist(['ACTIVE', 'DELETING', 'DELETING_RESULTS', 'EVALUATING']),
  v.metadata({ ref: 'ConfigRuleState' }),
)

export type ConfigRuleState = v.InferOutput<typeof ConfigRuleStateSchema>

export const EvaluationModeSchema = v.pipe(
  v.picklist(['DETECTIVE', 'PROACTIVE']),
  v.metadata({ ref: 'EvaluationMode' }),
)

export type EvaluationMode = v.InferOutput<typeof EvaluationModeSchema>

export const EvaluationModeConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Mode: v.intersect([
          EvaluationModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The mode of an evaluation. The valid values are Detective or Proactive.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The configuration object for Config rule evaluation mode. The Supported valid values are Detective or Proactive.',
    ),
  ),
  v.metadata({ ref: 'EvaluationModeConfiguration' }),
)

export type EvaluationModeConfiguration = v.InferOutput<typeof EvaluationModeConfigurationSchema>

export const EvaluationModesSchema = v.pipe(
  v.array(EvaluationModeConfigurationSchema),
  v.metadata({ ref: 'EvaluationModes' }),
)

export type EvaluationModes = v.InferOutput<typeof EvaluationModesSchema>

export const ConfigRuleSchema = v.pipe(
  v.pipe(
    v.object({
      ConfigRuleName: v.optional(
        v.intersect([
          ConfigRuleNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name that you assign to the Config rule. The name is required if you are adding a new rule.',
            ),
          ),
        ]),
      ),
      ConfigRuleArn: v.optional(
        v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Config rule.')),
        ]),
      ),
      ConfigRuleId: v.optional(
        v.intersect([
          StringWithCharLimit64Schema,
          v.pipe(v.any(), v.description('The ID of the Config rule.')),
        ]),
      ),
      Description: v.optional(
        v.intersect([
          EmptiableStringWithCharLimit256Schema,
          v.pipe(v.any(), v.description('The description that you provide for the Config rule.')),
        ]),
      ),
      Scope: v.optional(
        v.intersect([
          ScopeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Defines which resources can trigger an evaluation for the rule. The scope can include one or more resource types, a combination of one resource type and one resource ID, or a combination of a tag key and value. Specify a scope to constrain the resources that can trigger an evaluation for the rule. If you do not specify a scope, evaluations are triggered when any resource in the recording group changes.</p> <note> <p>The scope can be empty. </p> </note>',
            ),
          ),
        ]),
      ),
      Source: v.intersect([
        SourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the rule owner (<code>Amazon Web Services</code> for managed rules, <code>CUSTOM_POLICY</code> for Custom Policy rules, and <code>CUSTOM_LAMBDA</code> for Custom Lambda rules), the rule identifier, and the notifications that cause the function to evaluate your Amazon Web Services resources.',
          ),
        ),
      ]),
      InputParameters: v.optional(
        v.intersect([
          StringWithCharLimit1024Schema,
          v.pipe(
            v.any(),
            v.description(
              'A string, in JSON format, that is passed to the Config rule Lambda function.',
            ),
          ),
        ]),
      ),
      MaximumExecutionFrequency: v.optional(
        v.intersect([
          MaximumExecutionFrequencySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum frequency with which Config runs evaluations for a rule. You can specify a value for <code>MaximumExecutionFrequency</code> when:</p> <ul> <li> <p>This is for an Config managed rule that is triggered at a periodic frequency.</p> </li> <li> <p>Your custom rule is triggered when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.</p> </li> </ul> <note> <p>By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the <code>MaximumExecutionFrequency</code> parameter.</p> </note>',
            ),
          ),
        ]),
      ),
      ConfigRuleState: v.optional(
        v.intersect([
          ConfigRuleStateSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether the Config rule is active or is currently being deleted by Config. It can also indicate the evaluation status for the Config rule.</p> <p>Config sets the state of the rule to <code>EVALUATING</code> temporarily after you use the <code>StartConfigRulesEvaluation</code> request to evaluate your resources against the Config rule.</p> <p>Config sets the state of the rule to <code>DELETING_RESULTS</code> temporarily after you use the <code>DeleteEvaluationResults</code> request to delete the current evaluation results for the Config rule.</p> <p>Config temporarily sets the state of a rule to <code>DELETING</code> after you use the <code>DeleteConfigRule</code> request to delete the rule. After Config deletes the rule, the rule and all of its evaluations are erased and are no longer available.</p>',
            ),
          ),
        ]),
      ),
      CreatedBy: v.optional(
        v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Service principal name of the service that created the rule.</p> <note> <p>The field is populated only if the service-linked rule is created by a service. The field is empty if you create your own rule.</p> </note>',
            ),
          ),
        ]),
      ),
      EvaluationModes: v.optional(
        v.intersect([
          EvaluationModesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The modes the Config rule can be evaluated in. The valid values are distinct objects. By default, the value is Detective evaluation mode only.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Config rules evaluate the configuration settings of your Amazon Web Services resources. A rule can run when Config detects a configuration change to an Amazon Web Services resource or at a periodic frequency that you choose (for example, every 24 hours). There are two types of rules: <i>Config Managed Rules</i> and <i>Config Custom Rules</i>.</p> <p>Config Managed Rules are predefined, customizable rules created by Config. For a list of managed rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html">List of Config Managed Rules</a>.</p> <p>Config Custom Rules are rules that you create from scratch. There are two ways to create Config custom rules: with Lambda functions (<a href="https://docs.aws.amazon.com/config/latest/developerguide/gettingstarted-concepts.html#gettingstarted-concepts-function"> Lambda Developer Guide</a>) and with Guard (<a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>), a policy-as-code language. Config custom rules created with Lambda are called <i>Config Custom Lambda Rules</i> and Config custom rules created with Guard are called <i>Config Custom Policy Rules</i>.</p> <p>For more information about developing and using Config rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config.html">Evaluating Resource with Config Rules</a> in the <i>Config Developer Guide</i>.</p> <note> <p>You can use the Amazon Web Services CLI and Amazon Web Services SDKs if you want to create a rule that triggers evaluations for your resources when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'ConfigRule' }),
)

export type ConfigRule = v.InferOutput<typeof ConfigRuleSchema>

export const ConfigRulesSchema = v.pipe(
  v.array(ConfigRuleSchema),
  v.metadata({ ref: 'ConfigRules' }),
)

export type ConfigRules = v.InferOutput<typeof ConfigRulesSchema>

export const DescribeConfigRulesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigRules: v.intersect([
          ConfigRulesSchema,
          v.pipe(v.any(), v.description('The details about your Config rules.')),
        ]),
        NextToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The string that you use in a subsequent request to get the next page of results in a paginated response.',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'DescribeConfigRulesResponse' }),
)

export type DescribeConfigRulesResponse = v.InferOutput<typeof DescribeConfigRulesResponseSchema>

export const DescribeConfigRulesFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EvaluationMode: v.intersect([
          EvaluationModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The mode of an evaluation. The valid values are Detective or Proactive.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Returns a filtered list of Detective or Proactive Config rules. By default, if the filter is not defined, this API returns an unfiltered list. For more information on Detective or Proactive Config rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config-rules.html"> <b>Evaluation Mode</b> </a> in the Config Developer Guide.',
    ),
  ),
  v.metadata({ ref: 'DescribeConfigRulesFilters' }),
)

export type DescribeConfigRulesFilters = v.InferOutput<typeof DescribeConfigRulesFiltersSchema>

export const DescribeConfigRulesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigRuleNames: v.intersect([
          ConfigRuleNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The names of the Config rules for which you want details. If you do not specify any names, Config returns details for all your rules.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
            ),
          ),
        ]),
        Filters: v.intersect([
          DescribeConfigRulesFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns a list of Detective or Proactive Config rules. By default, this API returns an unfiltered list. For more information on Detective or Proactive Config rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config-rules.html"> <b>Evaluation Mode</b> </a> in the Config Developer Guide.',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'DescribeConfigRulesRequest' }),
)

export type DescribeConfigRulesRequest = v.InferOutput<typeof DescribeConfigRulesRequestSchema>

export const AggregatedSourceTypeSchema = v.pipe(
  v.picklist(['ACCOUNT', 'ORGANIZATION']),
  v.metadata({ ref: 'AggregatedSourceType' }),
)

export type AggregatedSourceType = v.InferOutput<typeof AggregatedSourceTypeSchema>

export const AggregatedSourceStatusTypeSchema = v.pipe(
  v.picklist(['FAILED', 'SUCCEEDED', 'OUTDATED']),
  v.metadata({ ref: 'AggregatedSourceStatusType' }),
)

export type AggregatedSourceStatusType = v.InferOutput<typeof AggregatedSourceStatusTypeSchema>

export const AggregatedSourceStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SourceId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The source account ID or an organization.')),
        ]),
        SourceType: v.intersect([
          AggregatedSourceTypeSchema,
          v.pipe(v.any(), v.description('The source account or an organization.')),
        ]),
        AwsRegion: v.intersect([
          AwsRegionSchema,
          v.pipe(v.any(), v.description('The region authorized to collect aggregated data.')),
        ]),
        LastUpdateStatus: v.intersect([
          AggregatedSourceStatusTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters the last updated status type.</p> <ul> <li> <p>Valid value FAILED indicates errors while moving data.</p> </li> <li> <p>Valid value SUCCEEDED indicates the data was successfully moved.</p> </li> <li> <p>Valid value OUTDATED indicates the data is not the most recent.</p> </li> </ul>',
            ),
          ),
        ]),
        LastUpdateTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time of the last update.')),
        ]),
        LastErrorCode: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The error code that Config returned when the source account aggregation last failed.',
            ),
          ),
        ]),
        LastErrorMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The message indicating that the source account aggregation failed due to an error.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The current sync status between the source and the aggregator account.'),
  ),
  v.metadata({ ref: 'AggregatedSourceStatus' }),
)

export type AggregatedSourceStatus = v.InferOutput<typeof AggregatedSourceStatusSchema>

export const AggregatedSourceStatusListSchema = v.pipe(
  v.array(AggregatedSourceStatusSchema),
  v.metadata({ ref: 'AggregatedSourceStatusList' }),
)

export type AggregatedSourceStatusList = v.InferOutput<typeof AggregatedSourceStatusListSchema>

export const DescribeConfigurationAggregatorSourcesStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      AggregatedSourceStatusList: v.intersect([
        AggregatedSourceStatusListSchema,
        v.pipe(v.any(), v.description('Returns an AggregatedSourceStatus object. ')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeConfigurationAggregatorSourcesStatusResponse' }),
)

export type DescribeConfigurationAggregatorSourcesStatusResponse = v.InferOutput<
  typeof DescribeConfigurationAggregatorSourcesStatusResponseSchema
>

export const AggregatedSourceStatusTypeListSchema = v.pipe(
  v.pipe(v.array(AggregatedSourceStatusTypeSchema), v.minLength(1)),
  v.metadata({ ref: 'AggregatedSourceStatusTypeList' }),
)

export type AggregatedSourceStatusTypeList = v.InferOutput<
  typeof AggregatedSourceStatusTypeListSchema
>

export const DescribeConfigurationAggregatorSourcesStatusRequestSchema = v.pipe(
  v.object({
    ConfigurationAggregatorName: v.intersect([
      ConfigurationAggregatorNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
    ]),
    UpdateStatus: v.optional(
      v.intersect([
        AggregatedSourceStatusTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters the status type.</p> <ul> <li> <p>Valid value FAILED indicates errors while moving data.</p> </li> <li> <p>Valid value SUCCEEDED indicates the data was successfully moved.</p> </li> <li> <p>Valid value OUTDATED indicates the data is not the most recent.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of AggregatorSourceStatus returned on each page. The default is maximum. If you specify 0, Config uses the default.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeConfigurationAggregatorSourcesStatusRequest' }),
)

export type DescribeConfigurationAggregatorSourcesStatusRequest = v.InferOutput<
  typeof DescribeConfigurationAggregatorSourcesStatusRequestSchema
>

export const ConfigurationAggregatorArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws[a-z\-]*:config:[a-z\-\d]+:\d+:config-aggregator\/config-aggregator-[a-z\d]+/),
  ),
  v.metadata({ ref: 'ConfigurationAggregatorArn' }),
)

export type ConfigurationAggregatorArn = v.InferOutput<typeof ConfigurationAggregatorArnSchema>

export const AccountAggregationSourceAccountListSchema = v.pipe(
  v.pipe(v.array(AccountIdSchema), v.minLength(1)),
  v.metadata({ ref: 'AccountAggregationSourceAccountList' }),
)

export type AccountAggregationSourceAccountList = v.InferOutput<
  typeof AccountAggregationSourceAccountListSchema
>

export const AggregatorRegionListSchema = v.pipe(
  v.pipe(v.array(StringSchema), v.minLength(1)),
  v.metadata({ ref: 'AggregatorRegionList' }),
)

export type AggregatorRegionList = v.InferOutput<typeof AggregatorRegionListSchema>

export const AccountAggregationSourceSchema = v.pipe(
  v.pipe(
    v.object({
      AccountIds: v.intersect([
        AccountAggregationSourceAccountListSchema,
        v.pipe(v.any(), v.description('The 12-digit account ID of the account being aggregated. ')),
      ]),
      AllAwsRegions: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('If true, aggregate existing Config regions and future regions.'),
          ),
        ]),
      ),
      AwsRegions: v.optional(
        v.intersect([
          AggregatorRegionListSchema,
          v.pipe(v.any(), v.description('The source regions being aggregated.')),
        ]),
      ),
    }),
    v.description('A collection of accounts and regions.'),
  ),
  v.metadata({ ref: 'AccountAggregationSource' }),
)

export type AccountAggregationSource = v.InferOutput<typeof AccountAggregationSourceSchema>

export const AccountAggregationSourceListSchema = v.pipe(
  v.pipe(v.array(AccountAggregationSourceSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'AccountAggregationSourceList' }),
)

export type AccountAggregationSourceList = v.InferOutput<typeof AccountAggregationSourceListSchema>

export const OrganizationAggregationSourceSchema = v.pipe(
  v.pipe(
    v.object({
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of the IAM role used to retrieve Amazon Web Services Organization details associated with the aggregator account.',
          ),
        ),
      ]),
      AwsRegions: v.optional(
        v.intersect([
          AggregatorRegionListSchema,
          v.pipe(v.any(), v.description('The source regions being aggregated.')),
        ]),
      ),
      AllAwsRegions: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('If true, aggregate existing Config regions and future regions.'),
          ),
        ]),
      ),
    }),
    v.description(
      'This object contains regions to set up the aggregator and an IAM role to retrieve organization details.',
    ),
  ),
  v.metadata({ ref: 'OrganizationAggregationSource' }),
)

export type OrganizationAggregationSource = v.InferOutput<
  typeof OrganizationAggregationSourceSchema
>

export const ConfigurationAggregatorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigurationAggregatorName: v.intersect([
          ConfigurationAggregatorNameSchema,
          v.pipe(v.any(), v.description('The name of the aggregator.')),
        ]),
        ConfigurationAggregatorArn: v.intersect([
          ConfigurationAggregatorArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the aggregator.')),
        ]),
        AccountAggregationSources: v.intersect([
          AccountAggregationSourceListSchema,
          v.pipe(
            v.any(),
            v.description('Provides a list of source accounts and regions to be aggregated.'),
          ),
        ]),
        OrganizationAggregationSource: v.intersect([
          OrganizationAggregationSourceSchema,
          v.pipe(
            v.any(),
            v.description('Provides an organization and list of regions to be aggregated.'),
          ),
        ]),
        CreationTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The time stamp when the configuration aggregator was created.'),
          ),
        ]),
        LastUpdatedTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time of the last update.')),
        ]),
        CreatedBy: v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description('Amazon Web Services service that created the configuration aggregator.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The details about the configuration aggregator, including information about source accounts, regions, and metadata of the aggregator. ',
    ),
  ),
  v.metadata({ ref: 'ConfigurationAggregator' }),
)

export type ConfigurationAggregator = v.InferOutput<typeof ConfigurationAggregatorSchema>

export const ConfigurationAggregatorListSchema = v.pipe(
  v.array(ConfigurationAggregatorSchema),
  v.metadata({ ref: 'ConfigurationAggregatorList' }),
)

export type ConfigurationAggregatorList = v.InferOutput<typeof ConfigurationAggregatorListSchema>

export const DescribeConfigurationAggregatorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConfigurationAggregators: v.intersect([
        ConfigurationAggregatorListSchema,
        v.pipe(v.any(), v.description('Returns a ConfigurationAggregators object.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeConfigurationAggregatorsResponse' }),
)

export type DescribeConfigurationAggregatorsResponse = v.InferOutput<
  typeof DescribeConfigurationAggregatorsResponseSchema
>

export const ConfigurationAggregatorNameListSchema = v.pipe(
  v.pipe(v.array(ConfigurationAggregatorNameSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'ConfigurationAggregatorNameList' }),
)

export type ConfigurationAggregatorNameList = v.InferOutput<
  typeof ConfigurationAggregatorNameListSchema
>

export const DescribeConfigurationAggregatorsRequestSchema = v.pipe(
  v.partial(
    v.object({
      ConfigurationAggregatorNames: v.intersect([
        ConfigurationAggregatorNameListSchema,
        v.pipe(v.any(), v.description('The name of the configuration aggregators.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
      Limit: v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of configuration aggregators returned on each page. The default is maximum. If you specify 0, Config uses the default.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeConfigurationAggregatorsRequest' }),
)

export type DescribeConfigurationAggregatorsRequest = v.InferOutput<
  typeof DescribeConfigurationAggregatorsRequestSchema
>

export const RecorderStatusSchema = v.pipe(
  v.picklist(['Pending', 'Success', 'Failure']),
  v.metadata({ ref: 'RecorderStatus' }),
)

export type RecorderStatus = v.InferOutput<typeof RecorderStatusSchema>

export const ConfigurationRecorderStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the configuration recorder.')),
        ]),
        lastStartTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time the recorder was last started.')),
        ]),
        lastStopTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time the recorder was last stopped.')),
        ]),
        recording: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Specifies whether or not the recorder is currently recording.'),
          ),
        ]),
        lastStatus: v.intersect([
          RecorderStatusSchema,
          v.pipe(
            v.any(),
            v.description('The status of the latest recording event processed by the recorder.'),
          ),
        ]),
        lastErrorCode: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The latest error code from when the recorder last failed.'),
          ),
        ]),
        lastErrorMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The latest error message from when the recorder last failed.'),
          ),
        ]),
        lastStatusChangeTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time of the latest change in status of an recording event processed by the recorder.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The current status of the configuration recorder.</p> <note> <p>For a detailed status of recording events over time, add your Config events to CloudWatch metrics and use CloudWatch metrics.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'ConfigurationRecorderStatus' }),
)

export type ConfigurationRecorderStatus = v.InferOutput<typeof ConfigurationRecorderStatusSchema>

export const ConfigurationRecorderStatusListSchema = v.pipe(
  v.array(ConfigurationRecorderStatusSchema),
  v.metadata({ ref: 'ConfigurationRecorderStatusList' }),
)

export type ConfigurationRecorderStatusList = v.InferOutput<
  typeof ConfigurationRecorderStatusListSchema
>

export const DescribeConfigurationRecorderStatusResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigurationRecordersStatus: v.intersect([
          ConfigurationRecorderStatusListSchema,
          v.pipe(v.any(), v.description('A list that contains status of the specified recorders.')),
        ]),
      }),
    ),
    v.description(
      'The output for the <a>DescribeConfigurationRecorderStatus</a> action, in JSON format.',
    ),
  ),
  v.metadata({ ref: 'DescribeConfigurationRecorderStatusResponse' }),
)

export type DescribeConfigurationRecorderStatusResponse = v.InferOutput<
  typeof DescribeConfigurationRecorderStatusResponseSchema
>

export const ConfigurationRecorderNameListSchema = v.pipe(
  v.array(RecorderNameSchema),
  v.metadata({ ref: 'ConfigurationRecorderNameList' }),
)

export type ConfigurationRecorderNameList = v.InferOutput<
  typeof ConfigurationRecorderNameListSchema
>

export const DescribeConfigurationRecorderStatusRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigurationRecorderNames: v.intersect([
          ConfigurationRecorderNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name(s) of the configuration recorder. If the name is not specified, the action returns the current status of all the configuration recorders associated with the account.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The input for the <a>DescribeConfigurationRecorderStatus</a> action.'),
  ),
  v.metadata({ ref: 'DescribeConfigurationRecorderStatusRequest' }),
)

export type DescribeConfigurationRecorderStatusRequest = v.InferOutput<
  typeof DescribeConfigurationRecorderStatusRequestSchema
>

export const AllSupportedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'AllSupported' }))

export type AllSupported = v.InferOutput<typeof AllSupportedSchema>

export const IncludeGlobalResourceTypesSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'IncludeGlobalResourceTypes' }),
)

export type IncludeGlobalResourceTypes = v.InferOutput<typeof IncludeGlobalResourceTypesSchema>

export const ResourceTypeListSchema = v.pipe(
  v.array(ResourceTypeSchema),
  v.metadata({ ref: 'ResourceTypeList' }),
)

export type ResourceTypeList = v.InferOutput<typeof ResourceTypeListSchema>

export const RecordingGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allSupported: v.intersect([
          AllSupportedSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies whether Config records configuration changes for every supported type of regional resource.</p> <p>If you set this option to <code>true</code>, when Config adds support for a new type of regional resource, it starts recording resources of that type automatically.</p> <p>If you set this option to <code>true</code>, you cannot enumerate a list of <code>resourceTypes</code>.</p>',
            ),
          ),
        ]),
        includeGlobalResourceTypes: v.intersect([
          IncludeGlobalResourceTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies whether Config includes all supported types of global resources (for example, IAM resources) with the resources that it records.</p> <p>Before you can set this option to <code>true</code>, you must set the <code>allSupported</code> option to <code>true</code>.</p> <p>If you set this option to <code>true</code>, when Config adds support for a new type of global resource, it starts recording resources of that type automatically.</p> <p>The configuration details for any global resource are the same in all regions. To prevent duplicate configuration items, you should consider customizing Config in only one region to record global resources.</p>',
            ),
          ),
        ]),
        resourceTypes: v.intersect([
          ResourceTypeListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A comma-separated list that specifies the types of Amazon Web Services resources for which Config records configuration changes (for example, <code>AWS::EC2::Instance</code> or <code>AWS::CloudTrail::Trail</code>).</p> <p>To record all configuration changes, you must set the <code>allSupported</code> option to <code>true</code>.</p> <p>If you set the <code>AllSupported</code> option to false and populate the <code>ResourceTypes</code> option with values, when Config adds support for a new type of resource, it will not record resources of that type unless you manually add that type to your recording group.</p> <p>For a list of valid <code>resourceTypes</code> values, see the <b>resourceType Value</b> column in <a href="https://docs.aws.amazon.com/config/latest/developerguide/resource-config-reference.html#supported-resources">Supported Amazon Web Services resource Types</a>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Specifies which Amazon Web Services resource types Config records for configuration changes. In the recording group, you specify whether you want to record all supported resource types or only specific types of resources.</p> <p>By default, Config records the configuration changes for all supported types of <i>regional resources</i> that Config discovers in the region in which it is running. Regional resources are tied to a region and can be used only in that region. Examples of regional resources are EC2 instances and EBS volumes.</p> <p>You can also have Config record supported types of <i>global resources</i>. Global resources are not tied to a specific region and can be used in all regions. The global resource types that Config supports include IAM users, groups, roles, and customer managed policies.</p> <important> <p>Global resource types onboarded to Config recording after February 2022 will only be recorded in the service\'s home region for the commercial partition and Amazon Web Services GovCloud (US) West for the GovCloud partition. You can view the Configuration Items for these new global resource types only in their home region and Amazon Web Services GovCloud (US) West.</p> <p>Supported global resource types onboarded before February 2022 such as <code>AWS::IAM::Group</code>, <code>AWS::IAM::Policy</code>, <code>AWS::IAM::Role</code>, <code>AWS::IAM::User</code> remain unchanged, and they will continue to deliver Configuration Items in all supported regions in Config. The change will only affect new global resource types onboarded after February 2022.</p> <p>To record global resource types onboarded after February 2022, enable All Supported Resource Types in the home region of the global resource type you want to record.</p> </important> <p>If you don\'t want Config to record all resources, you can specify which types of resources it will record with the <code>resourceTypes</code> parameter.</p> <p>For a list of supported resource types, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/resource-config-reference.html#supported-resources">Supported Resource Types</a>.</p> <p>For more information and a table of the Home Regions for Global Resource Types Onboarded after February 2022, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/select-resources.html">Selecting Which Resources Config Records</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'RecordingGroup' }),
)

export type RecordingGroup = v.InferOutput<typeof RecordingGroupSchema>

export const ConfigurationRecorderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          RecorderNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the recorder. By default, Config automatically assigns the name "default" when creating the configuration recorder. You cannot change the assigned name.',
            ),
          ),
        ]),
        roleARN: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Amazon Resource Name (ARN) of the IAM role used to describe the Amazon Web Services resources associated with the account.</p> <note> <p>While the API model does not require this field, the server will reject a request without a defined roleARN for the configuration recorder.</p> </note>',
            ),
          ),
        ]),
        recordingGroup: v.intersect([
          RecordingGroupSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the types of Amazon Web Services resources for which Config records configuration changes.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that represents the recording of configuration changes of an Amazon Web Services resource.',
    ),
  ),
  v.metadata({ ref: 'ConfigurationRecorder' }),
)

export type ConfigurationRecorder = v.InferOutput<typeof ConfigurationRecorderSchema>

export const ConfigurationRecorderListSchema = v.pipe(
  v.array(ConfigurationRecorderSchema),
  v.metadata({ ref: 'ConfigurationRecorderList' }),
)

export type ConfigurationRecorderList = v.InferOutput<typeof ConfigurationRecorderListSchema>

export const DescribeConfigurationRecordersResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigurationRecorders: v.intersect([
          ConfigurationRecorderListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list that contains the descriptions of the specified configuration recorders.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The output for the <a>DescribeConfigurationRecorders</a> action.'),
  ),
  v.metadata({ ref: 'DescribeConfigurationRecordersResponse' }),
)

export type DescribeConfigurationRecordersResponse = v.InferOutput<
  typeof DescribeConfigurationRecordersResponseSchema
>

export const DescribeConfigurationRecordersRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigurationRecorderNames: v.intersect([
          ConfigurationRecorderNameListSchema,
          v.pipe(v.any(), v.description('A list of configuration recorder names.')),
        ]),
      }),
    ),
    v.description('The input for the <a>DescribeConfigurationRecorders</a> action.'),
  ),
  v.metadata({ ref: 'DescribeConfigurationRecordersRequest' }),
)

export type DescribeConfigurationRecordersRequest = v.InferOutput<
  typeof DescribeConfigurationRecordersRequestSchema
>

export const ControlsListSchema = v.pipe(
  v.pipe(v.array(StringWithCharLimit128Schema), v.minLength(0), v.maxLength(20)),
  v.metadata({ ref: 'ControlsList' }),
)

export type ControlsList = v.InferOutput<typeof ControlsListSchema>

export const ConformancePackRuleComplianceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigRuleName: v.intersect([
          ConfigRuleNameSchema,
          v.pipe(v.any(), v.description('Name of the Config rule.')),
        ]),
        ComplianceType: v.intersect([
          ConformancePackComplianceTypeSchema,
          v.pipe(v.any(), v.description('Compliance of the Config rule.')),
        ]),
        Controls: v.intersect([
          ControlsListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Controls for the conformance pack. A control is a process to prevent or detect problems while meeting objectives. A control can align with a specific compliance regime or map to internal controls defined by an organization.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Compliance information of one or more Config rules within a conformance pack. You can filter using Config rule names and compliance types.',
    ),
  ),
  v.metadata({ ref: 'ConformancePackRuleCompliance' }),
)

export type ConformancePackRuleCompliance = v.InferOutput<
  typeof ConformancePackRuleComplianceSchema
>

export const ConformancePackRuleComplianceListSchema = v.pipe(
  v.pipe(v.array(ConformancePackRuleComplianceSchema), v.minLength(0), v.maxLength(1000)),
  v.metadata({ ref: 'ConformancePackRuleComplianceList' }),
)

export type ConformancePackRuleComplianceList = v.InferOutput<
  typeof ConformancePackRuleComplianceListSchema
>

export const DescribeConformancePackComplianceResponseSchema = v.pipe(
  v.object({
    ConformancePackName: v.intersect([
      ConformancePackNameSchema,
      v.pipe(v.any(), v.description('Name of the conformance pack.')),
    ]),
    ConformancePackRuleComplianceList: v.intersect([
      ConformancePackRuleComplianceListSchema,
      v.pipe(
        v.any(),
        v.description('Returns a list of <code>ConformancePackRuleCompliance</code> objects.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeConformancePackComplianceResponse' }),
)

export type DescribeConformancePackComplianceResponse = v.InferOutput<
  typeof DescribeConformancePackComplianceResponseSchema
>

export const ConformancePackConfigRuleNamesSchema = v.pipe(
  v.pipe(v.array(StringWithCharLimit64Schema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'ConformancePackConfigRuleNames' }),
)

export type ConformancePackConfigRuleNames = v.InferOutput<
  typeof ConformancePackConfigRuleNamesSchema
>

export const ConformancePackComplianceFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigRuleNames: v.intersect([
          ConformancePackConfigRuleNamesSchema,
          v.pipe(v.any(), v.description('Filters the results by Config rule names.')),
        ]),
        ComplianceType: v.intersect([
          ConformancePackComplianceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters the results by compliance.</p> <p>The allowed values are <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. <code>INSUFFICIENT_DATA</code> is not supported.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Filters the conformance pack by compliance types and Config rule names.'),
  ),
  v.metadata({ ref: 'ConformancePackComplianceFilters' }),
)

export type ConformancePackComplianceFilters = v.InferOutput<
  typeof ConformancePackComplianceFiltersSchema
>

export const DescribeConformancePackComplianceLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
  v.metadata({ ref: 'DescribeConformancePackComplianceLimit' }),
)

export type DescribeConformancePackComplianceLimit = v.InferOutput<
  typeof DescribeConformancePackComplianceLimitSchema
>

export const DescribeConformancePackComplianceRequestSchema = v.pipe(
  v.object({
    ConformancePackName: v.intersect([
      ConformancePackNameSchema,
      v.pipe(v.any(), v.description('Name of the conformance pack.')),
    ]),
    Filters: v.optional(
      v.intersect([
        ConformancePackComplianceFiltersSchema,
        v.pipe(v.any(), v.description('A <code>ConformancePackComplianceFilters</code> object.')),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        DescribeConformancePackComplianceLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of Config rules within a conformance pack are returned on each page.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeConformancePackComplianceRequest' }),
)

export type DescribeConformancePackComplianceRequest = v.InferOutput<
  typeof DescribeConformancePackComplianceRequestSchema
>

export const NoSuchConfigRuleInConformancePackExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchConfigRuleInConformancePackException' }),
)

export type NoSuchConfigRuleInConformancePackException = v.InferOutput<
  typeof NoSuchConfigRuleInConformancePackExceptionSchema
>

export const ConformancePackIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ConformancePackId' }),
)

export type ConformancePackId = v.InferOutput<typeof ConformancePackIdSchema>

export const ConformancePackArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ConformancePackArn' }),
)

export type ConformancePackArn = v.InferOutput<typeof ConformancePackArnSchema>

export const ConformancePackStateSchema = v.pipe(
  v.picklist([
    'CREATE_IN_PROGRESS',
    'CREATE_COMPLETE',
    'CREATE_FAILED',
    'DELETE_IN_PROGRESS',
    'DELETE_FAILED',
  ]),
  v.metadata({ ref: 'ConformancePackState' }),
)

export type ConformancePackState = v.InferOutput<typeof ConformancePackStateSchema>

export const StackArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'StackArn' }),
)

export type StackArn = v.InferOutput<typeof StackArnSchema>

export const ConformancePackStatusReasonSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2000)),
  v.metadata({ ref: 'ConformancePackStatusReason' }),
)

export type ConformancePackStatusReason = v.InferOutput<typeof ConformancePackStatusReasonSchema>

export const ConformancePackStatusDetailSchema = v.pipe(
  v.pipe(
    v.object({
      ConformancePackName: v.intersect([
        ConformancePackNameSchema,
        v.pipe(v.any(), v.description('Name of the conformance pack.')),
      ]),
      ConformancePackId: v.intersect([
        ConformancePackIdSchema,
        v.pipe(v.any(), v.description('ID of the conformance pack.')),
      ]),
      ConformancePackArn: v.intersect([
        ConformancePackArnSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of comformance pack.')),
      ]),
      ConformancePackState: v.intersect([
        ConformancePackStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates deployment status of conformance pack.</p> <p>Config sets the state of the conformance pack to:</p> <ul> <li> <p>CREATE_IN_PROGRESS when a conformance pack creation is in progress for an account.</p> </li> <li> <p>CREATE_COMPLETE when a conformance pack has been successfully created in your account.</p> </li> <li> <p>CREATE_FAILED when a conformance pack creation failed in your account.</p> </li> <li> <p>DELETE_IN_PROGRESS when a conformance pack deletion is in progress. </p> </li> <li> <p>DELETE_FAILED when a conformance pack deletion failed in your account.</p> </li> </ul>',
          ),
        ),
      ]),
      StackArn: v.intersect([
        StackArnSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of CloudFormation stack. ')),
      ]),
      ConformancePackStatusReason: v.optional(
        v.intersect([
          ConformancePackStatusReasonSchema,
          v.pipe(v.any(), v.description('The reason of conformance pack creation failure.')),
        ]),
      ),
      LastUpdateRequestedTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('Last time when conformation pack creation and update was requested.'),
        ),
      ]),
      LastUpdateCompletedTime: v.optional(
        v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('Last time when conformation pack creation and update was successful.'),
          ),
        ]),
      ),
    }),
    v.description('Status details of a conformance pack.'),
  ),
  v.metadata({ ref: 'ConformancePackStatusDetail' }),
)

export type ConformancePackStatusDetail = v.InferOutput<typeof ConformancePackStatusDetailSchema>

export const ConformancePackStatusDetailsListSchema = v.pipe(
  v.pipe(v.array(ConformancePackStatusDetailSchema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'ConformancePackStatusDetailsList' }),
)

export type ConformancePackStatusDetailsList = v.InferOutput<
  typeof ConformancePackStatusDetailsListSchema
>

export const DescribeConformancePackStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConformancePackStatusDetails: v.intersect([
        ConformancePackStatusDetailsListSchema,
        v.pipe(
          v.any(),
          v.description('A list of <code>ConformancePackStatusDetail</code> objects.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeConformancePackStatusResponse' }),
)

export type DescribeConformancePackStatusResponse = v.InferOutput<
  typeof DescribeConformancePackStatusResponseSchema
>

export const ConformancePackNamesListSchema = v.pipe(
  v.pipe(v.array(ConformancePackNameSchema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'ConformancePackNamesList' }),
)

export type ConformancePackNamesList = v.InferOutput<typeof ConformancePackNamesListSchema>

export const PageSizeLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20)),
  v.metadata({ ref: 'PageSizeLimit' }),
)

export type PageSizeLimit = v.InferOutput<typeof PageSizeLimitSchema>

export const DescribeConformancePackStatusRequestSchema = v.pipe(
  v.partial(
    v.object({
      ConformancePackNames: v.intersect([
        ConformancePackNamesListSchema,
        v.pipe(v.any(), v.description('Comma-separated list of conformance pack names.')),
      ]),
      Limit: v.intersect([
        PageSizeLimitSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of conformance packs status returned on each page.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeConformancePackStatusRequest' }),
)

export type DescribeConformancePackStatusRequest = v.InferOutput<
  typeof DescribeConformancePackStatusRequestSchema
>

export const DeliveryS3BucketSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(63)),
  v.metadata({ ref: 'DeliveryS3Bucket' }),
)

export type DeliveryS3Bucket = v.InferOutput<typeof DeliveryS3BucketSchema>

export const DeliveryS3KeyPrefixSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'DeliveryS3KeyPrefix' }),
)

export type DeliveryS3KeyPrefix = v.InferOutput<typeof DeliveryS3KeyPrefixSchema>

export const ParameterNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
  v.metadata({ ref: 'ParameterName' }),
)

export type ParameterName = v.InferOutput<typeof ParameterNameSchema>

export const ParameterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
  v.metadata({ ref: 'ParameterValue' }),
)

export type ParameterValue = v.InferOutput<typeof ParameterValueSchema>

export const ConformancePackInputParameterSchema = v.pipe(
  v.pipe(
    v.object({
      ParameterName: v.intersect([
        ParameterNameSchema,
        v.pipe(v.any(), v.description('One part of a key-value pair.')),
      ]),
      ParameterValue: v.intersect([
        ParameterValueSchema,
        v.pipe(v.any(), v.description('Another part of the key-value pair. ')),
      ]),
    }),
    v.description(
      'Input parameters in the form of key-value pairs for the conformance pack, both of which you define. Keys can have a maximum character length of 255 characters, and values can have a maximum length of 4096 characters.',
    ),
  ),
  v.metadata({ ref: 'ConformancePackInputParameter' }),
)

export type ConformancePackInputParameter = v.InferOutput<
  typeof ConformancePackInputParameterSchema
>

export const ConformancePackInputParametersSchema = v.pipe(
  v.pipe(v.array(ConformancePackInputParameterSchema), v.minLength(0), v.maxLength(60)),
  v.metadata({ ref: 'ConformancePackInputParameters' }),
)

export type ConformancePackInputParameters = v.InferOutput<
  typeof ConformancePackInputParametersSchema
>

export const SSMDocumentNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.:\/]{3,200}$/)),
  v.metadata({ ref: 'SSMDocumentName' }),
)

export type SSMDocumentName = v.InferOutput<typeof SSMDocumentNameSchema>

export const SSMDocumentVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)/)),
  v.metadata({ ref: 'SSMDocumentVersion' }),
)

export type SSMDocumentVersion = v.InferOutput<typeof SSMDocumentVersionSchema>

export const TemplateSSMDocumentDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      DocumentName: v.intersect([
        SSMDocumentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or Amazon Resource Name (ARN) of the SSM document to use to create a conformance pack. If you use the document name, Config checks only your account and Amazon Web Services Region for the SSM document. If you want to use an SSM document from another Region or account, you must provide the ARN.',
          ),
        ),
      ]),
      DocumentVersion: v.optional(
        v.intersect([
          SSMDocumentVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The version of the SSM document to use to create a conformance pack. By default, Config uses the latest version.</p> <note> <p>This field is optional.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>This API allows you to create a conformance pack template with an Amazon Web Services Systems Manager document (SSM document). To deploy a conformance pack using an SSM document, first create an SSM document with conformance pack content, and then provide the <code>DocumentName</code> in the <a href="https://docs.aws.amazon.com/config/latest/APIReference/API_PutConformancePack.html">PutConformancePack API</a>. You can also provide the <code>DocumentVersion</code>.</p> <p>The <code>TemplateSSMDocumentDetails</code> object contains the name of the SSM document and the version of the SSM document.</p>',
    ),
  ),
  v.metadata({ ref: 'TemplateSSMDocumentDetails' }),
)

export type TemplateSSMDocumentDetails = v.InferOutput<typeof TemplateSSMDocumentDetailsSchema>

export const ConformancePackDetailSchema = v.pipe(
  v.pipe(
    v.object({
      ConformancePackName: v.intersect([
        ConformancePackNameSchema,
        v.pipe(v.any(), v.description('Name of the conformance pack.')),
      ]),
      ConformancePackArn: v.intersect([
        ConformancePackArnSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the conformance pack.')),
      ]),
      ConformancePackId: v.intersect([
        ConformancePackIdSchema,
        v.pipe(v.any(), v.description('ID of the conformance pack.')),
      ]),
      DeliveryS3Bucket: v.optional(
        v.intersect([
          DeliveryS3BucketSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the Amazon S3 bucket where Config stores conformance pack templates. </p> <note> <p>This field is optional.</p> </note>',
            ),
          ),
        ]),
      ),
      DeliveryS3KeyPrefix: v.optional(
        v.intersect([
          DeliveryS3KeyPrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The prefix for the Amazon S3 bucket.</p> <note> <p>This field is optional.</p> </note>',
            ),
          ),
        ]),
      ),
      ConformancePackInputParameters: v.optional(
        v.intersect([
          ConformancePackInputParametersSchema,
          v.pipe(
            v.any(),
            v.description('A list of <code>ConformancePackInputParameter</code> objects.'),
          ),
        ]),
      ),
      LastUpdateRequestedTime: v.optional(
        v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The last time a conformation pack update was requested. '),
          ),
        ]),
      ),
      CreatedBy: v.optional(
        v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services service that created the conformance pack.'),
          ),
        ]),
      ),
      TemplateSSMDocumentDetails: v.optional(
        v.intersect([
          TemplateSSMDocumentDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that contains the name or Amazon Resource Name (ARN) of the Amazon Web Services Systems Manager document (SSM document) and the version of the SSM document that is used to create a conformance pack.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Returns details of a conformance pack. A conformance pack is a collection of Config rules and remediation actions that can be easily deployed in an account and a region.',
    ),
  ),
  v.metadata({ ref: 'ConformancePackDetail' }),
)

export type ConformancePackDetail = v.InferOutput<typeof ConformancePackDetailSchema>

export const ConformancePackDetailListSchema = v.pipe(
  v.pipe(v.array(ConformancePackDetailSchema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'ConformancePackDetailList' }),
)

export type ConformancePackDetailList = v.InferOutput<typeof ConformancePackDetailListSchema>

export const DescribeConformancePacksResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConformancePackDetails: v.intersect([
        ConformancePackDetailListSchema,
        v.pipe(
          v.any(),
          v.description('Returns a list of <code>ConformancePackDetail</code> objects.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeConformancePacksResponse' }),
)

export type DescribeConformancePacksResponse = v.InferOutput<
  typeof DescribeConformancePacksResponseSchema
>

export const DescribeConformancePacksRequestSchema = v.pipe(
  v.partial(
    v.object({
      ConformancePackNames: v.intersect([
        ConformancePackNamesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Comma-separated list of conformance pack names for which you want details. If you do not specify any names, Config returns details for all your conformance packs. ',
          ),
        ),
      ]),
      Limit: v.intersect([
        PageSizeLimitSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of conformance packs returned on each page.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeConformancePacksRequest' }),
)

export type DescribeConformancePacksRequest = v.InferOutput<
  typeof DescribeConformancePacksRequestSchema
>

export const DeliveryStatusSchema = v.pipe(
  v.picklist(['Success', 'Failure', 'Not_Applicable']),
  v.metadata({ ref: 'DeliveryStatus' }),
)

export type DeliveryStatus = v.InferOutput<typeof DeliveryStatusSchema>

export const ConfigExportDeliveryInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lastStatus: v.intersect([
          DeliveryStatusSchema,
          v.pipe(v.any(), v.description('Status of the last attempted delivery.')),
        ]),
        lastErrorCode: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The error code from the last attempted delivery.')),
        ]),
        lastErrorMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The error message from the last attempted delivery.')),
        ]),
        lastAttemptTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time of the last attempted delivery.')),
        ]),
        lastSuccessfulTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time of the last successful delivery.')),
        ]),
        nextDeliveryTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time that the next delivery occurs.')),
        ]),
      }),
    ),
    v.description(
      'Provides status of the delivery of the snapshot or the configuration history to the specified Amazon S3 bucket. Also provides the status of notifications about the Amazon S3 delivery to the specified Amazon SNS topic.',
    ),
  ),
  v.metadata({ ref: 'ConfigExportDeliveryInfo' }),
)

export type ConfigExportDeliveryInfo = v.InferOutput<typeof ConfigExportDeliveryInfoSchema>

export const ConfigStreamDeliveryInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lastStatus: v.intersect([
          DeliveryStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Status of the last attempted delivery.</p> <p> <b>Note</b> Providing an SNS topic on a <a href="https://docs.aws.amazon.com/config/latest/APIReference/API_DeliveryChannel.html">DeliveryChannel</a> for Config is optional. If the SNS delivery is turned off, the last status will be <b>Not_Applicable</b>.</p>',
            ),
          ),
        ]),
        lastErrorCode: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The error code from the last attempted delivery.')),
        ]),
        lastErrorMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The error message from the last attempted delivery.')),
        ]),
        lastStatusChangeTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time from the last status change.')),
        ]),
      }),
    ),
    v.description(
      'A list that contains the status of the delivery of the configuration stream notification to the Amazon SNS topic.',
    ),
  ),
  v.metadata({ ref: 'ConfigStreamDeliveryInfo' }),
)

export type ConfigStreamDeliveryInfo = v.InferOutput<typeof ConfigStreamDeliveryInfoSchema>

export const DeliveryChannelStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the delivery channel.')),
        ]),
        configSnapshotDeliveryInfo: v.intersect([
          ConfigExportDeliveryInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list containing the status of the delivery of the snapshot to the specified Amazon S3 bucket.',
            ),
          ),
        ]),
        configHistoryDeliveryInfo: v.intersect([
          ConfigExportDeliveryInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list that contains the status of the delivery of the configuration history to the specified Amazon S3 bucket.',
            ),
          ),
        ]),
        configStreamDeliveryInfo: v.intersect([
          ConfigStreamDeliveryInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list containing the status of the delivery of the configuration stream notification to the specified Amazon SNS topic.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The status of a specified delivery channel.</p> <p>Valid values: <code>Success</code> | <code>Failure</code> </p>',
    ),
  ),
  v.metadata({ ref: 'DeliveryChannelStatus' }),
)

export type DeliveryChannelStatus = v.InferOutput<typeof DeliveryChannelStatusSchema>

export const DeliveryChannelStatusListSchema = v.pipe(
  v.array(DeliveryChannelStatusSchema),
  v.metadata({ ref: 'DeliveryChannelStatusList' }),
)

export type DeliveryChannelStatusList = v.InferOutput<typeof DeliveryChannelStatusListSchema>

export const DescribeDeliveryChannelStatusResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeliveryChannelsStatus: v.intersect([
          DeliveryChannelStatusListSchema,
          v.pipe(
            v.any(),
            v.description('A list that contains the status of a specified delivery channel.'),
          ),
        ]),
      }),
    ),
    v.description('The output for the <a>DescribeDeliveryChannelStatus</a> action.'),
  ),
  v.metadata({ ref: 'DescribeDeliveryChannelStatusResponse' }),
)

export type DescribeDeliveryChannelStatusResponse = v.InferOutput<
  typeof DescribeDeliveryChannelStatusResponseSchema
>

export const DeliveryChannelNameListSchema = v.pipe(
  v.array(ChannelNameSchema),
  v.metadata({ ref: 'DeliveryChannelNameList' }),
)

export type DeliveryChannelNameList = v.InferOutput<typeof DeliveryChannelNameListSchema>

export const DescribeDeliveryChannelStatusRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeliveryChannelNames: v.intersect([
          DeliveryChannelNameListSchema,
          v.pipe(v.any(), v.description('A list of delivery channel names.')),
        ]),
      }),
    ),
    v.description('The input for the <a>DeliveryChannelStatus</a> action.'),
  ),
  v.metadata({ ref: 'DescribeDeliveryChannelStatusRequest' }),
)

export type DescribeDeliveryChannelStatusRequest = v.InferOutput<
  typeof DescribeDeliveryChannelStatusRequestSchema
>

export const ConfigSnapshotDeliveryPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deliveryFrequency: v.intersect([
          MaximumExecutionFrequencySchema,
          v.pipe(
            v.any(),
            v.description('The frequency with which Config delivers configuration snapshots.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Provides options for how often Config delivers configuration snapshots to the Amazon S3 bucket in your delivery channel.</p> <p>The frequency for a rule that triggers evaluations for your resources when Config delivers the configuration snapshot is set by one of two values, depending on which is less frequent:</p> <ul> <li> <p>The value for the <code>deliveryFrequency</code> parameter within the delivery channel configuration, which sets how often Config delivers configuration snapshots. This value also sets how often Config invokes evaluations for Config rules.</p> </li> <li> <p>The value for the <code>MaximumExecutionFrequency</code> parameter, which sets the maximum frequency with which Config invokes evaluations for the rule. For more information, see <a>ConfigRule</a>.</p> </li> </ul> <p>If the <code>deliveryFrequency</code> value is less frequent than the <code>MaximumExecutionFrequency</code> value for a rule, Config invokes the rule only as often as the <code>deliveryFrequency</code> value.</p> <ol> <li> <p>For example, you want your rule to run evaluations when Config delivers the configuration snapshot.</p> </li> <li> <p>You specify the <code>MaximumExecutionFrequency</code> value for <code>Six_Hours</code>. </p> </li> <li> <p>You then specify the delivery channel <code>deliveryFrequency</code> value for <code>TwentyFour_Hours</code>.</p> </li> <li> <p>Because the value for <code>deliveryFrequency</code> is less frequent than <code>MaximumExecutionFrequency</code>, Config invokes evaluations for the rule every 24 hours. </p> </li> </ol> <p>You should set the <code>MaximumExecutionFrequency</code> value to be at least as frequent as the <code>deliveryFrequency</code> value. You can view the <code>deliveryFrequency</code> value by using the <code>DescribeDeliveryChannnels</code> action.</p> <p>To update the <code>deliveryFrequency</code> with which Config delivers your configuration snapshots, use the <code>PutDeliveryChannel</code> action.</p>',
    ),
  ),
  v.metadata({ ref: 'ConfigSnapshotDeliveryProperties' }),
)

export type ConfigSnapshotDeliveryProperties = v.InferOutput<
  typeof ConfigSnapshotDeliveryPropertiesSchema
>

export const DeliveryChannelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ChannelNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the delivery channel. By default, Config assigns the name "default" when creating the delivery channel. To change the delivery channel name, you must use the DeleteDeliveryChannel action to delete your current delivery channel, and then you must use the PutDeliveryChannel command to create a delivery channel that has the desired name.',
            ),
          ),
        ]),
        s3BucketName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the Amazon S3 bucket to which Config delivers configuration snapshots and configuration history files.</p> <p>If you specify a bucket that belongs to another Amazon Web Services account, that bucket must have policies that grant access permissions to Config. For more information, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/s3-bucket-policy.html">Permissions for the Amazon S3 Bucket</a> in the <i>Config Developer Guide</i>.</p>',
            ),
          ),
        ]),
        s3KeyPrefix: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The prefix for the specified Amazon S3 bucket.')),
        ]),
        s3KmsKeyArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Key Management Service (KMS ) KMS key (KMS key) used to encrypt objects delivered by Config. Must belong to the same Region as the destination S3 bucket.',
            ),
          ),
        ]),
        snsTopicARN: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the Amazon SNS topic to which Config sends notifications about configuration changes.</p> <p>If you choose a topic from another account, the topic must have policies that grant access permissions to Config. For more information, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/sns-topic-policy.html">Permissions for the Amazon SNS Topic</a> in the <i>Config Developer Guide</i>.</p>',
            ),
          ),
        ]),
        configSnapshotDeliveryProperties: v.intersect([
          ConfigSnapshotDeliveryPropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The options for how often Config delivers configuration snapshots to the Amazon S3 bucket.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The channel through which Config delivers notifications and updated configuration states.',
    ),
  ),
  v.metadata({ ref: 'DeliveryChannel' }),
)

export type DeliveryChannel = v.InferOutput<typeof DeliveryChannelSchema>

export const DeliveryChannelListSchema = v.pipe(
  v.array(DeliveryChannelSchema),
  v.metadata({ ref: 'DeliveryChannelList' }),
)

export type DeliveryChannelList = v.InferOutput<typeof DeliveryChannelListSchema>

export const DescribeDeliveryChannelsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeliveryChannels: v.intersect([
          DeliveryChannelListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list that contains the descriptions of the specified delivery channel.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The output for the <a>DescribeDeliveryChannels</a> action.'),
  ),
  v.metadata({ ref: 'DescribeDeliveryChannelsResponse' }),
)

export type DescribeDeliveryChannelsResponse = v.InferOutput<
  typeof DescribeDeliveryChannelsResponseSchema
>

export const DescribeDeliveryChannelsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeliveryChannelNames: v.intersect([
          DeliveryChannelNameListSchema,
          v.pipe(v.any(), v.description('A list of delivery channel names.')),
        ]),
      }),
    ),
    v.description('The input for the <a>DescribeDeliveryChannels</a> action.'),
  ),
  v.metadata({ ref: 'DescribeDeliveryChannelsRequest' }),
)

export type DescribeDeliveryChannelsRequest = v.InferOutput<
  typeof DescribeDeliveryChannelsRequestSchema
>

export const OrganizationRuleStatusSchema = v.pipe(
  v.picklist([
    'CREATE_SUCCESSFUL',
    'CREATE_IN_PROGRESS',
    'CREATE_FAILED',
    'DELETE_SUCCESSFUL',
    'DELETE_FAILED',
    'DELETE_IN_PROGRESS',
    'UPDATE_SUCCESSFUL',
    'UPDATE_IN_PROGRESS',
    'UPDATE_FAILED',
  ]),
  v.metadata({ ref: 'OrganizationRuleStatus' }),
)

export type OrganizationRuleStatus = v.InferOutput<typeof OrganizationRuleStatusSchema>

export const OrganizationConfigRuleStatusSchema = v.pipe(
  v.pipe(
    v.object({
      OrganizationConfigRuleName: v.intersect([
        OrganizationConfigRuleNameSchema,
        v.pipe(v.any(), v.description('The name that you assign to organization Config rule.')),
      ]),
      OrganizationRuleStatus: v.intersect([
        OrganizationRuleStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates deployment status of an organization Config rule. When management account calls PutOrganizationConfigRule action for the first time, Config rule status is created in all the member accounts. When management account calls PutOrganizationConfigRule action for the second time, Config rule status is updated in all the member accounts. Additionally, Config rule status is updated when one or more member accounts join or leave an organization. Config rule status is deleted when the management account deletes OrganizationConfigRule in all the member accounts and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>.</p> <p>Config sets the state of the rule to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when an organization Config rule has been successfully created in all the member accounts. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when an organization Config rule creation is in progress.</p> </li> <li> <p> <code>CREATE_FAILED</code> when an organization Config rule creation failed in one or more member accounts within that organization.</p> </li> <li> <p> <code>DELETE_FAILED</code> when an organization Config rule deletion failed in one or more member accounts within that organization.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when an organization Config rule deletion is in progress.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when an organization Config rule has been successfully deleted from all the member accounts.</p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when an organization Config rule has been successfully updated in all the member accounts.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when an organization Config rule update is in progress.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when an organization Config rule update failed in one or more member accounts within that organization.</p> </li> </ul>',
          ),
        ),
      ]),
      ErrorCode: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An error code that is returned when organization Config rule creation or deletion has failed.',
            ),
          ),
        ]),
      ),
      ErrorMessage: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An error message indicating that organization Config rule creation or deletion failed due to an error.',
            ),
          ),
        ]),
      ),
      LastUpdateTime: v.optional(
        v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The timestamp of the last update.')),
        ]),
      ),
    }),
    v.description('Returns the status for an organization Config rule in an organization.'),
  ),
  v.metadata({ ref: 'OrganizationConfigRuleStatus' }),
)

export type OrganizationConfigRuleStatus = v.InferOutput<typeof OrganizationConfigRuleStatusSchema>

export const OrganizationConfigRuleStatusesSchema = v.pipe(
  v.array(OrganizationConfigRuleStatusSchema),
  v.metadata({ ref: 'OrganizationConfigRuleStatuses' }),
)

export type OrganizationConfigRuleStatuses = v.InferOutput<
  typeof OrganizationConfigRuleStatusesSchema
>

export const DescribeOrganizationConfigRuleStatusesResponseSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationConfigRuleStatuses: v.intersect([
        OrganizationConfigRuleStatusesSchema,
        v.pipe(
          v.any(),
          v.description('A list of <code>OrganizationConfigRuleStatus</code> objects.'),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeOrganizationConfigRuleStatusesResponse' }),
)

export type DescribeOrganizationConfigRuleStatusesResponse = v.InferOutput<
  typeof DescribeOrganizationConfigRuleStatusesResponseSchema
>

export const OrganizationConfigRuleNamesSchema = v.pipe(
  v.pipe(v.array(StringWithCharLimit64Schema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'OrganizationConfigRuleNames' }),
)

export type OrganizationConfigRuleNames = v.InferOutput<typeof OrganizationConfigRuleNamesSchema>

export const CosmosPageLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'CosmosPageLimit' }),
)

export type CosmosPageLimit = v.InferOutput<typeof CosmosPageLimitSchema>

export const DescribeOrganizationConfigRuleStatusesRequestSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationConfigRuleNames: v.intersect([
        OrganizationConfigRuleNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of organization Config rules for which you want status details. If you do not specify any names, Config returns details for all your organization Config rules.',
          ),
        ),
      ]),
      Limit: v.intersect([
        CosmosPageLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of <code>OrganizationConfigRuleStatuses</code> returned on each page. If you do no specify a number, Config uses the default. The default is 100.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeOrganizationConfigRuleStatusesRequest' }),
)

export type DescribeOrganizationConfigRuleStatusesRequest = v.InferOutput<
  typeof DescribeOrganizationConfigRuleStatusesRequestSchema
>

export const StringWithCharLimit256Min0Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'StringWithCharLimit256Min0' }),
)

export type StringWithCharLimit256Min0 = v.InferOutput<typeof StringWithCharLimit256Min0Schema>

export const StringWithCharLimit2048Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'StringWithCharLimit2048' }),
)

export type StringWithCharLimit2048 = v.InferOutput<typeof StringWithCharLimit2048Schema>

export const ResourceTypesScopeSchema = v.pipe(
  v.pipe(v.array(StringWithCharLimit256Schema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'ResourceTypesScope' }),
)

export type ResourceTypesScope = v.InferOutput<typeof ResourceTypesScopeSchema>

export const StringWithCharLimit768Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(768)),
  v.metadata({ ref: 'StringWithCharLimit768' }),
)

export type StringWithCharLimit768 = v.InferOutput<typeof StringWithCharLimit768Schema>

export const OrganizationManagedRuleMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      Description: v.optional(
        v.intersect([
          StringWithCharLimit256Min0Schema,
          v.pipe(
            v.any(),
            v.description('The description that you provide for your organization Config rule.'),
          ),
        ]),
      ),
      RuleIdentifier: v.intersect([
        StringWithCharLimit256Schema,
        v.pipe(
          v.any(),
          v.description(
            'For organization config managed rules, a predefined identifier from a list. For example, <code>IAM_PASSWORD_POLICY</code> is a managed rule. To reference a managed rule, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_use-managed-rules.html">Using Config managed rules</a>.',
          ),
        ),
      ]),
      InputParameters: v.optional(
        v.intersect([
          StringWithCharLimit2048Schema,
          v.pipe(
            v.any(),
            v.description(
              'A string, in JSON format, that is passed to your organization Config rule Lambda function.',
            ),
          ),
        ]),
      ),
      MaximumExecutionFrequency: v.optional(
        v.intersect([
          MaximumExecutionFrequencySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum frequency with which Config runs evaluations for a rule. This is for an Config managed rule that is triggered at a periodic frequency.</p> <note> <p>By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the <code>MaximumExecutionFrequency</code> parameter.</p> </note>',
            ),
          ),
        ]),
      ),
      ResourceTypesScope: v.optional(
        v.intersect([
          ResourceTypesScopeSchema,
          v.pipe(
            v.any(),
            v.description('The type of the Amazon Web Services resource that was evaluated.'),
          ),
        ]),
      ),
      ResourceIdScope: v.optional(
        v.intersect([
          StringWithCharLimit768Schema,
          v.pipe(
            v.any(),
            v.description('The ID of the Amazon Web Services resource that was evaluated.'),
          ),
        ]),
      ),
      TagKeyScope: v.optional(
        v.intersect([
          StringWithCharLimit128Schema,
          v.pipe(
            v.any(),
            v.description(
              'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values. ',
            ),
          ),
        ]),
      ),
      TagValueScope: v.optional(
        v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description(
              'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key).',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'An object that specifies organization managed rule metadata such as resource type and ID of Amazon Web Services resource along with the rule identifier. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
    ),
  ),
  v.metadata({ ref: 'OrganizationManagedRuleMetadata' }),
)

export type OrganizationManagedRuleMetadata = v.InferOutput<
  typeof OrganizationManagedRuleMetadataSchema
>

export const OrganizationConfigRuleTriggerTypeSchema = v.pipe(
  v.picklist([
    'ConfigurationItemChangeNotification',
    'OversizedConfigurationItemChangeNotification',
    'ScheduledNotification',
  ]),
  v.metadata({ ref: 'OrganizationConfigRuleTriggerType' }),
)

export type OrganizationConfigRuleTriggerType = v.InferOutput<
  typeof OrganizationConfigRuleTriggerTypeSchema
>

export const OrganizationConfigRuleTriggerTypesSchema = v.pipe(
  v.array(OrganizationConfigRuleTriggerTypeSchema),
  v.metadata({ ref: 'OrganizationConfigRuleTriggerTypes' }),
)

export type OrganizationConfigRuleTriggerTypes = v.InferOutput<
  typeof OrganizationConfigRuleTriggerTypesSchema
>

export const OrganizationCustomRuleMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      Description: v.optional(
        v.intersect([
          StringWithCharLimit256Min0Schema,
          v.pipe(
            v.any(),
            v.description('The description that you provide for your organization Config rule.'),
          ),
        ]),
      ),
      LambdaFunctionArn: v.intersect([
        StringWithCharLimit256Schema,
        v.pipe(v.any(), v.description('The lambda function ARN.')),
      ]),
      OrganizationConfigRuleTriggerTypes: v.intersect([
        OrganizationConfigRuleTriggerTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of notification that triggers Config to run an evaluation for a rule. You can specify the following notification types:</p> <ul> <li> <p> <code>ConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers a configuration item as a result of a resource change.</p> </li> <li> <p> <code>OversizedConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers an oversized configuration item. Config may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.</p> </li> <li> <p> <code>ScheduledNotification</code> - Triggers a periodic evaluation at the frequency specified for <code>MaximumExecutionFrequency</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      InputParameters: v.optional(
        v.intersect([
          StringWithCharLimit2048Schema,
          v.pipe(
            v.any(),
            v.description(
              'A string, in JSON format, that is passed to your organization Config rule Lambda function.',
            ),
          ),
        ]),
      ),
      MaximumExecutionFrequency: v.optional(
        v.intersect([
          MaximumExecutionFrequencySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum frequency with which Config runs evaluations for a rule. Your custom rule is triggered when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.</p> <note> <p>By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the <code>MaximumExecutionFrequency</code> parameter.</p> </note>',
            ),
          ),
        ]),
      ),
      ResourceTypesScope: v.optional(
        v.intersect([
          ResourceTypesScopeSchema,
          v.pipe(
            v.any(),
            v.description('The type of the Amazon Web Services resource that was evaluated.'),
          ),
        ]),
      ),
      ResourceIdScope: v.optional(
        v.intersect([
          StringWithCharLimit768Schema,
          v.pipe(
            v.any(),
            v.description('The ID of the Amazon Web Services resource that was evaluated.'),
          ),
        ]),
      ),
      TagKeyScope: v.optional(
        v.intersect([
          StringWithCharLimit128Schema,
          v.pipe(
            v.any(),
            v.description(
              'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values. ',
            ),
          ),
        ]),
      ),
      TagValueScope: v.optional(
        v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description(
              'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key). ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'An object that specifies organization custom rule metadata such as resource type, resource ID of Amazon Web Services resource, Lambda function ARN, and organization trigger types that trigger Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
    ),
  ),
  v.metadata({ ref: 'OrganizationCustomRuleMetadata' }),
)

export type OrganizationCustomRuleMetadata = v.InferOutput<
  typeof OrganizationCustomRuleMetadataSchema
>

export const ExcludedAccountsSchema = v.pipe(
  v.pipe(v.array(AccountIdSchema), v.minLength(0), v.maxLength(1000)),
  v.metadata({ ref: 'ExcludedAccounts' }),
)

export type ExcludedAccounts = v.InferOutput<typeof ExcludedAccountsSchema>

export const OrganizationConfigRuleTriggerTypeNoSNSchema = v.pipe(
  v.picklist([
    'ConfigurationItemChangeNotification',
    'OversizedConfigurationItemChangeNotification',
  ]),
  v.metadata({ ref: 'OrganizationConfigRuleTriggerTypeNoSN' }),
)

export type OrganizationConfigRuleTriggerTypeNoSN = v.InferOutput<
  typeof OrganizationConfigRuleTriggerTypeNoSNSchema
>

export const OrganizationConfigRuleTriggerTypeNoSNsSchema = v.pipe(
  v.array(OrganizationConfigRuleTriggerTypeNoSNSchema),
  v.metadata({ ref: 'OrganizationConfigRuleTriggerTypeNoSNs' }),
)

export type OrganizationConfigRuleTriggerTypeNoSNs = v.InferOutput<
  typeof OrganizationConfigRuleTriggerTypeNoSNsSchema
>

export const DebugLogDeliveryAccountsSchema = v.pipe(
  v.pipe(v.array(AccountIdSchema), v.minLength(0), v.maxLength(1000)),
  v.metadata({ ref: 'DebugLogDeliveryAccounts' }),
)

export type DebugLogDeliveryAccounts = v.InferOutput<typeof DebugLogDeliveryAccountsSchema>

export const OrganizationCustomPolicyRuleMetadataNoPolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Description: v.intersect([
          StringWithCharLimit256Min0Schema,
          v.pipe(
            v.any(),
            v.description(
              'The description that you provide for your organization Config Custom Policy rule.',
            ),
          ),
        ]),
        OrganizationConfigRuleTriggerTypes: v.intersect([
          OrganizationConfigRuleTriggerTypeNoSNsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of notification that triggers Config to run an evaluation for a rule. For Config Custom Policy rules, Config supports change triggered notification types:</p> <ul> <li> <p> <code>ConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers a configuration item as a result of a resource change.</p> </li> <li> <p> <code>OversizedConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers an oversized configuration item. Config may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.</p> </li> </ul>',
            ),
          ),
        ]),
        InputParameters: v.intersect([
          StringWithCharLimit2048Schema,
          v.pipe(
            v.any(),
            v.description(
              'A string, in JSON format, that is passed to your organization Config Custom Policy rule.',
            ),
          ),
        ]),
        MaximumExecutionFrequency: v.intersect([
          MaximumExecutionFrequencySchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum frequency with which Config runs evaluations for a rule. Your Config Custom Policy rule is triggered when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.',
            ),
          ),
        ]),
        ResourceTypesScope: v.intersect([
          ResourceTypesScopeSchema,
          v.pipe(
            v.any(),
            v.description('The type of the Amazon Web Services resource that was evaluated.'),
          ),
        ]),
        ResourceIdScope: v.intersect([
          StringWithCharLimit768Schema,
          v.pipe(
            v.any(),
            v.description('The ID of the Amazon Web Services resource that was evaluated.'),
          ),
        ]),
        TagKeyScope: v.intersect([
          StringWithCharLimit128Schema,
          v.pipe(
            v.any(),
            v.description(
              'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values.',
            ),
          ),
        ]),
        TagValueScope: v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description(
              'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key).',
            ),
          ),
        ]),
        PolicyRuntime: v.intersect([
          PolicyRuntimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The runtime system for your organization Config Custom Policy rules. Guard is a policy-as-code language that allows you to write policies that are enforced by Config Custom Policy rules. For more information about Guard, see the <a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>.',
            ),
          ),
        ]),
        DebugLogDeliveryAccounts: v.intersect([
          DebugLogDeliveryAccountsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of accounts that you can enable debug logging for your organization Config Custom Policy rule. List is null when debug logging is enabled for all accounts.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that specifies metadata for your organization Config Custom Policy rule including the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that trigger Config to evaluate Amazon Web Services resources against a rule.',
    ),
  ),
  v.metadata({ ref: 'OrganizationCustomPolicyRuleMetadataNoPolicy' }),
)

export type OrganizationCustomPolicyRuleMetadataNoPolicy = v.InferOutput<
  typeof OrganizationCustomPolicyRuleMetadataNoPolicySchema
>

export const OrganizationConfigRuleSchema = v.pipe(
  v.pipe(
    v.object({
      OrganizationConfigRuleName: v.intersect([
        OrganizationConfigRuleNameSchema,
        v.pipe(v.any(), v.description('The name that you assign to organization Config rule.')),
      ]),
      OrganizationConfigRuleArn: v.intersect([
        StringWithCharLimit256Schema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of organization Config rule.')),
      ]),
      OrganizationManagedRuleMetadata: v.optional(
        v.intersect([
          OrganizationManagedRuleMetadataSchema,
          v.pipe(v.any(), v.description('An <code>OrganizationManagedRuleMetadata</code> object.')),
        ]),
      ),
      OrganizationCustomRuleMetadata: v.optional(
        v.intersect([
          OrganizationCustomRuleMetadataSchema,
          v.pipe(v.any(), v.description('An <code>OrganizationCustomRuleMetadata</code> object.')),
        ]),
      ),
      ExcludedAccounts: v.optional(
        v.intersect([
          ExcludedAccountsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A comma-separated list of accounts excluded from organization Config rule.',
            ),
          ),
        ]),
      ),
      LastUpdateTime: v.optional(
        v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The timestamp of the last update.')),
        ]),
      ),
      OrganizationCustomPolicyRuleMetadata: v.optional(
        v.intersect([
          OrganizationCustomPolicyRuleMetadataNoPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              "An object that specifies metadata for your organization's Config Custom Policy rule. The metadata includes the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata, such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that initiate Config to evaluate Amazon Web Services resources against a rule.",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'An organization Config rule that has information about Config rules that Config creates in member accounts.',
    ),
  ),
  v.metadata({ ref: 'OrganizationConfigRule' }),
)

export type OrganizationConfigRule = v.InferOutput<typeof OrganizationConfigRuleSchema>

export const OrganizationConfigRulesSchema = v.pipe(
  v.array(OrganizationConfigRuleSchema),
  v.metadata({ ref: 'OrganizationConfigRules' }),
)

export type OrganizationConfigRules = v.InferOutput<typeof OrganizationConfigRulesSchema>

export const DescribeOrganizationConfigRulesResponseSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationConfigRules: v.intersect([
        OrganizationConfigRulesSchema,
        v.pipe(
          v.any(),
          v.description('Returns a list of <code>OrganizationConfigRule</code> objects.'),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeOrganizationConfigRulesResponse' }),
)

export type DescribeOrganizationConfigRulesResponse = v.InferOutput<
  typeof DescribeOrganizationConfigRulesResponseSchema
>

export const DescribeOrganizationConfigRulesRequestSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationConfigRuleNames: v.intersect([
        OrganizationConfigRuleNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of organization Config rules for which you want details. If you do not specify any names, Config returns details for all your organization Config rules.',
          ),
        ),
      ]),
      Limit: v.intersect([
        CosmosPageLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of organization Config rules returned on each page. If you do no specify a number, Config uses the default. The default is 100.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeOrganizationConfigRulesRequest' }),
)

export type DescribeOrganizationConfigRulesRequest = v.InferOutput<
  typeof DescribeOrganizationConfigRulesRequestSchema
>

export const OrganizationResourceStatusSchema = v.pipe(
  v.picklist([
    'CREATE_SUCCESSFUL',
    'CREATE_IN_PROGRESS',
    'CREATE_FAILED',
    'DELETE_SUCCESSFUL',
    'DELETE_FAILED',
    'DELETE_IN_PROGRESS',
    'UPDATE_SUCCESSFUL',
    'UPDATE_IN_PROGRESS',
    'UPDATE_FAILED',
  ]),
  v.metadata({ ref: 'OrganizationResourceStatus' }),
)

export type OrganizationResourceStatus = v.InferOutput<typeof OrganizationResourceStatusSchema>

export const OrganizationConformancePackStatusSchema = v.pipe(
  v.pipe(
    v.object({
      OrganizationConformancePackName: v.intersect([
        OrganizationConformancePackNameSchema,
        v.pipe(
          v.any(),
          v.description('The name that you assign to organization conformance pack.'),
        ),
      ]),
      Status: v.intersect([
        OrganizationResourceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates deployment status of an organization conformance pack. When management account calls PutOrganizationConformancePack for the first time, conformance pack status is created in all the member accounts. When management account calls PutOrganizationConformancePack for the second time, conformance pack status is updated in all the member accounts. Additionally, conformance pack status is updated when one or more member accounts join or leave an organization. Conformance pack status is deleted when the management account deletes OrganizationConformancePack in all the member accounts and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>.</p> <p>Config sets the state of the conformance pack to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when an organization conformance pack has been successfully created in all the member accounts. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when an organization conformance pack creation is in progress.</p> </li> <li> <p> <code>CREATE_FAILED</code> when an organization conformance pack creation failed in one or more member accounts within that organization.</p> </li> <li> <p> <code>DELETE_FAILED</code> when an organization conformance pack deletion failed in one or more member accounts within that organization.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when an organization conformance pack deletion is in progress.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when an organization conformance pack has been successfully deleted from all the member accounts.</p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when an organization conformance pack has been successfully updated in all the member accounts.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when an organization conformance pack update is in progress.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when an organization conformance pack update failed in one or more member accounts within that organization.</p> </li> </ul>',
          ),
        ),
      ]),
      ErrorCode: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An error code that is returned when organization conformance pack creation or deletion has failed in a member account. ',
            ),
          ),
        ]),
      ),
      ErrorMessage: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An error message indicating that organization conformance pack creation or deletion failed due to an error. ',
            ),
          ),
        ]),
      ),
      LastUpdateTime: v.optional(
        v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The timestamp of the last update.')),
        ]),
      ),
    }),
    v.description('Returns the status for an organization conformance pack in an organization.'),
  ),
  v.metadata({ ref: 'OrganizationConformancePackStatus' }),
)

export type OrganizationConformancePackStatus = v.InferOutput<
  typeof OrganizationConformancePackStatusSchema
>

export const OrganizationConformancePackStatusesSchema = v.pipe(
  v.array(OrganizationConformancePackStatusSchema),
  v.metadata({ ref: 'OrganizationConformancePackStatuses' }),
)

export type OrganizationConformancePackStatuses = v.InferOutput<
  typeof OrganizationConformancePackStatusesSchema
>

export const DescribeOrganizationConformancePackStatusesResponseSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationConformancePackStatuses: v.intersect([
        OrganizationConformancePackStatusesSchema,
        v.pipe(
          v.any(),
          v.description('A list of <code>OrganizationConformancePackStatus</code> objects. '),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeOrganizationConformancePackStatusesResponse' }),
)

export type DescribeOrganizationConformancePackStatusesResponse = v.InferOutput<
  typeof DescribeOrganizationConformancePackStatusesResponseSchema
>

export const OrganizationConformancePackNamesSchema = v.pipe(
  v.pipe(v.array(OrganizationConformancePackNameSchema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'OrganizationConformancePackNames' }),
)

export type OrganizationConformancePackNames = v.InferOutput<
  typeof OrganizationConformancePackNamesSchema
>

export const DescribeOrganizationConformancePackStatusesRequestSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationConformancePackNames: v.intersect([
        OrganizationConformancePackNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of organization conformance packs for which you want status details. If you do not specify any names, Config returns details for all your organization conformance packs. ',
          ),
        ),
      ]),
      Limit: v.intersect([
        CosmosPageLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of OrganizationConformancePackStatuses returned on each page. If you do no specify a number, Config uses the default. The default is 100. ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeOrganizationConformancePackStatusesRequest' }),
)

export type DescribeOrganizationConformancePackStatusesRequest = v.InferOutput<
  typeof DescribeOrganizationConformancePackStatusesRequestSchema
>

export const OrganizationConformancePackSchema = v.pipe(
  v.pipe(
    v.object({
      OrganizationConformancePackName: v.intersect([
        OrganizationConformancePackNameSchema,
        v.pipe(v.any(), v.description('The name you assign to an organization conformance pack.')),
      ]),
      OrganizationConformancePackArn: v.intersect([
        StringWithCharLimit256Schema,
        v.pipe(
          v.any(),
          v.description('Amazon Resource Name (ARN) of organization conformance pack.'),
        ),
      ]),
      DeliveryS3Bucket: v.optional(
        v.intersect([
          DeliveryS3BucketSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the Amazon S3 bucket where Config stores conformance pack templates. </p> <note> <p>This field is optional.</p> </note>',
            ),
          ),
        ]),
      ),
      DeliveryS3KeyPrefix: v.optional(
        v.intersect([
          DeliveryS3KeyPrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Any folder structure you want to add to an Amazon S3 bucket.</p> <note> <p>This field is optional.</p> </note>',
            ),
          ),
        ]),
      ),
      ConformancePackInputParameters: v.optional(
        v.intersect([
          ConformancePackInputParametersSchema,
          v.pipe(
            v.any(),
            v.description('A list of <code>ConformancePackInputParameter</code> objects.'),
          ),
        ]),
      ),
      ExcludedAccounts: v.optional(
        v.intersect([
          ExcludedAccountsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A comma-separated list of accounts excluded from organization conformance pack.',
            ),
          ),
        ]),
      ),
      LastUpdateTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('Last time when organization conformation pack was updated.'),
        ),
      ]),
    }),
    v.description(
      'An organization conformance pack that has information about conformance packs that Config creates in member accounts. ',
    ),
  ),
  v.metadata({ ref: 'OrganizationConformancePack' }),
)

export type OrganizationConformancePack = v.InferOutput<typeof OrganizationConformancePackSchema>

export const OrganizationConformancePacksSchema = v.pipe(
  v.array(OrganizationConformancePackSchema),
  v.metadata({ ref: 'OrganizationConformancePacks' }),
)

export type OrganizationConformancePacks = v.InferOutput<typeof OrganizationConformancePacksSchema>

export const DescribeOrganizationConformancePacksResponseSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationConformancePacks: v.intersect([
        OrganizationConformancePacksSchema,
        v.pipe(v.any(), v.description('Returns a list of OrganizationConformancePacks objects.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeOrganizationConformancePacksResponse' }),
)

export type DescribeOrganizationConformancePacksResponse = v.InferOutput<
  typeof DescribeOrganizationConformancePacksResponseSchema
>

export const DescribeOrganizationConformancePacksRequestSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationConformancePackNames: v.intersect([
        OrganizationConformancePackNamesSchema,
        v.pipe(
          v.any(),
          v.description('The name that you assign to an organization conformance pack.'),
        ),
      ]),
      Limit: v.intersect([
        CosmosPageLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of organization config packs returned on each page. If you do no specify a number, Config uses the default. The default is 100.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeOrganizationConformancePacksRequest' }),
)

export type DescribeOrganizationConformancePacksRequest = v.InferOutput<
  typeof DescribeOrganizationConformancePacksRequestSchema
>

export const PendingAggregationRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RequesterAccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The 12-digit account ID of the account requesting to aggregate data.'),
          ),
        ]),
        RequesterAwsRegion: v.intersect([
          AwsRegionSchema,
          v.pipe(v.any(), v.description('The region requesting to aggregate data. ')),
        ]),
      }),
    ),
    v.description(
      'An object that represents the account ID and region of an aggregator account that is requesting authorization but is not yet authorized.',
    ),
  ),
  v.metadata({ ref: 'PendingAggregationRequest' }),
)

export type PendingAggregationRequest = v.InferOutput<typeof PendingAggregationRequestSchema>

export const PendingAggregationRequestListSchema = v.pipe(
  v.array(PendingAggregationRequestSchema),
  v.metadata({ ref: 'PendingAggregationRequestList' }),
)

export type PendingAggregationRequestList = v.InferOutput<
  typeof PendingAggregationRequestListSchema
>

export const DescribePendingAggregationRequestsResponseSchema = v.pipe(
  v.partial(
    v.object({
      PendingAggregationRequests: v.intersect([
        PendingAggregationRequestListSchema,
        v.pipe(v.any(), v.description('Returns a PendingAggregationRequests object.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribePendingAggregationRequestsResponse' }),
)

export type DescribePendingAggregationRequestsResponse = v.InferOutput<
  typeof DescribePendingAggregationRequestsResponseSchema
>

export const DescribePendingAggregationRequestsLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20)),
  v.metadata({ ref: 'DescribePendingAggregationRequestsLimit' }),
)

export type DescribePendingAggregationRequestsLimit = v.InferOutput<
  typeof DescribePendingAggregationRequestsLimitSchema
>

export const DescribePendingAggregationRequestsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Limit: v.intersect([
        DescribePendingAggregationRequestsLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of evaluation results returned on each page. The default is maximum. If you specify 0, Config uses the default.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribePendingAggregationRequestsRequest' }),
)

export type DescribePendingAggregationRequestsRequest = v.InferOutput<
  typeof DescribePendingAggregationRequestsRequestSchema
>

export const RemediationTargetTypeSchema = v.pipe(
  v.literal('SSM_DOCUMENT'),
  v.metadata({ ref: 'RemediationTargetType' }),
)

export type RemediationTargetType = v.InferOutput<typeof RemediationTargetTypeSchema>

export const ResourceValueTypeSchema = v.pipe(
  v.literal('RESOURCE_ID'),
  v.metadata({ ref: 'ResourceValueType' }),
)

export type ResourceValueType = v.InferOutput<typeof ResourceValueTypeSchema>

export const ResourceValueSchema = v.pipe(
  v.pipe(
    v.object({
      Value: v.intersect([
        ResourceValueTypeSchema,
        v.pipe(v.any(), v.description('The value is a resource ID.')),
      ]),
    }),
    v.description('The dynamic value of the resource.'),
  ),
  v.metadata({ ref: 'ResourceValue' }),
)

export type ResourceValue = v.InferOutput<typeof ResourceValueSchema>

export const StaticParameterValuesSchema = v.pipe(
  v.pipe(v.array(StringWithCharLimit256Schema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'StaticParameterValues' }),
)

export type StaticParameterValues = v.InferOutput<typeof StaticParameterValuesSchema>

export const StaticValueSchema = v.pipe(
  v.pipe(
    v.object({
      Values: v.intersect([
        StaticParameterValuesSchema,
        v.pipe(
          v.any(),
          v.description('A list of values. For example, the ARN of the assumed role. '),
        ),
      ]),
    }),
    v.description('The static value of the resource.'),
  ),
  v.metadata({ ref: 'StaticValue' }),
)

export type StaticValue = v.InferOutput<typeof StaticValueSchema>

export const RemediationParameterValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceValue: v.intersect([
          ResourceValueSchema,
          v.pipe(v.any(), v.description('The value is dynamic and changes at run-time.')),
        ]),
        StaticValue: v.intersect([
          StaticValueSchema,
          v.pipe(v.any(), v.description('The value is static and does not change at run-time.')),
        ]),
      }),
    ),
    v.description(
      'The value is either a dynamic (resource) value or a static value. You must select either a dynamic value or a static value.',
    ),
  ),
  v.metadata({ ref: 'RemediationParameterValue' }),
)

export type RemediationParameterValue = v.InferOutput<typeof RemediationParameterValueSchema>

export const RemediationParametersSchema = v.pipe(
  v.record(v.string(), RemediationParameterValueSchema),
  v.metadata({ ref: 'RemediationParameters' }),
)

export type RemediationParameters = v.InferOutput<typeof RemediationParametersSchema>

export const PercentageSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'Percentage' }),
)

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const SsmControlsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConcurrentExecutionRatePercentage: v.intersect([
          PercentageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum percentage of remediation actions allowed to run in parallel on the non-compliant resources for that specific rule. You can specify a percentage, such as 10%. The default value is 10. ',
            ),
          ),
        ]),
        ErrorPercentage: v.intersect([
          PercentageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The percentage of errors that are allowed before SSM stops running automations on non-compliant resources for that specific rule. You can specify a percentage of errors, for example 10%. If you do not specifiy a percentage, the default is 50%. For example, if you set the ErrorPercentage to 40% for 10 non-compliant resources, then SSM stops running the automations when the fifth error is received. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Amazon Web Services Systems Manager (SSM) specific remediation controls.'),
  ),
  v.metadata({ ref: 'SsmControls' }),
)

export type SsmControls = v.InferOutput<typeof SsmControlsSchema>

export const ExecutionControlsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SsmControls: v.intersect([
          SsmControlsSchema,
          v.pipe(v.any(), v.description('A SsmControls object.')),
        ]),
      }),
    ),
    v.description('The controls that Config uses for executing remediations.'),
  ),
  v.metadata({ ref: 'ExecutionControls' }),
)

export type ExecutionControls = v.InferOutput<typeof ExecutionControlsSchema>

export const AutoRemediationAttemptsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
  v.metadata({ ref: 'AutoRemediationAttempts' }),
)

export type AutoRemediationAttempts = v.InferOutput<typeof AutoRemediationAttemptsSchema>

export const AutoRemediationAttemptSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2678000)),
  v.metadata({ ref: 'AutoRemediationAttemptSeconds' }),
)

export type AutoRemediationAttemptSeconds = v.InferOutput<
  typeof AutoRemediationAttemptSecondsSchema
>

export const RemediationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      ConfigRuleName: v.intersect([
        ConfigRuleNameSchema,
        v.pipe(v.any(), v.description('The name of the Config rule.')),
      ]),
      TargetType: v.intersect([
        RemediationTargetTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the target. Target executes remediation. For example, SSM document.',
          ),
        ),
      ]),
      TargetId: v.intersect([
        StringWithCharLimit256Schema,
        v.pipe(v.any(), v.description('Target ID is the name of the SSM document.')),
      ]),
      TargetVersion: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Version of the target. For example, version of the SSM document.</p> <note> <p>If you make backward incompatible changes to the SSM document, you must call PutRemediationConfiguration API again to ensure the remediations can run.</p> </note>',
            ),
          ),
        ]),
      ),
      Parameters: v.optional(
        v.intersect([
          RemediationParametersSchema,
          v.pipe(v.any(), v.description('An object of the RemediationParameterValue.')),
        ]),
      ),
      ResourceType: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The type of a resource. '))]),
      ),
      Automatic: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('The remediation is triggered automatically.')),
        ]),
      ),
      ExecutionControls: v.optional(
        v.intersect([
          ExecutionControlsSchema,
          v.pipe(v.any(), v.description('An ExecutionControls object.')),
        ]),
      ),
      MaximumAutomaticAttempts: v.optional(
        v.intersect([
          AutoRemediationAttemptsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of failed attempts for auto-remediation. If you do not select a number, the default is 5.</p> <p>For example, if you specify MaximumAutomaticAttempts as 5 with RetryAttemptSeconds as 50 seconds, Config will put a RemediationException on your behalf for the failing resource after the 5th failed attempt within 50 seconds.</p>',
            ),
          ),
        ]),
      ),
      RetryAttemptSeconds: v.optional(
        v.intersect([
          AutoRemediationAttemptSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Maximum time in seconds that Config runs auto-remediation. If you do not select a number, the default is 60 seconds. </p> <p>For example, if you specify RetryAttemptSeconds as 50 seconds and MaximumAutomaticAttempts as 5, Config will run auto-remediations 5 times within 50 seconds before throwing an exception.</p>',
            ),
          ),
        ]),
      ),
      Arn: v.optional(
        v.intersect([
          StringWithCharLimit1024Schema,
          v.pipe(
            v.any(),
            v.description('Amazon Resource Name (ARN) of remediation configuration.'),
          ),
        ]),
      ),
      CreatedByService: v.optional(
        v.intersect([
          StringWithCharLimit1024Schema,
          v.pipe(
            v.any(),
            v.description('Name of the service that owns the service-linked rule, if applicable.'),
          ),
        ]),
      ),
    }),
    v.description(
      'An object that represents the details about the remediation configuration that includes the remediation action, parameters, and data to execute the action.',
    ),
  ),
  v.metadata({ ref: 'RemediationConfiguration' }),
)

export type RemediationConfiguration = v.InferOutput<typeof RemediationConfigurationSchema>

export const RemediationConfigurationsSchema = v.pipe(
  v.pipe(v.array(RemediationConfigurationSchema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'RemediationConfigurations' }),
)

export type RemediationConfigurations = v.InferOutput<typeof RemediationConfigurationsSchema>

export const DescribeRemediationConfigurationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      RemediationConfigurations: v.intersect([
        RemediationConfigurationsSchema,
        v.pipe(v.any(), v.description('Returns a remediation configuration object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRemediationConfigurationsResponse' }),
)

export type DescribeRemediationConfigurationsResponse = v.InferOutput<
  typeof DescribeRemediationConfigurationsResponseSchema
>

export const DescribeRemediationConfigurationsRequestSchema = v.pipe(
  v.object({
    ConfigRuleNames: v.intersect([
      ConfigRuleNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of Config rule names of remediation configurations for which you want details. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeRemediationConfigurationsRequest' }),
)

export type DescribeRemediationConfigurationsRequest = v.InferOutput<
  typeof DescribeRemediationConfigurationsRequestSchema
>

export const RemediationExceptionSchema = v.pipe(
  v.pipe(
    v.object({
      ConfigRuleName: v.intersect([
        ConfigRuleNameSchema,
        v.pipe(v.any(), v.description('The name of the Config rule.')),
      ]),
      ResourceType: v.intersect([
        StringWithCharLimit256Schema,
        v.pipe(v.any(), v.description('The type of a resource.')),
      ]),
      ResourceId: v.intersect([
        StringWithCharLimit1024Schema,
        v.pipe(v.any(), v.description('The ID of the resource (for example., sg-xxxxxx).')),
      ]),
      Message: v.optional(
        v.intersect([
          StringWithCharLimit1024Schema,
          v.pipe(v.any(), v.description('An explanation of an remediation exception.')),
        ]),
      ),
      ExpirationTime: v.optional(
        v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The time when the remediation exception will be deleted.'),
          ),
        ]),
      ),
    }),
    v.description(
      'An object that represents the details about the remediation exception. The details include the rule name, an explanation of an exception, the time when the exception will be deleted, the resource ID, and resource type. ',
    ),
  ),
  v.metadata({ ref: 'RemediationException' }),
)

export type RemediationException = v.InferOutput<typeof RemediationExceptionSchema>

export const RemediationExceptionsSchema = v.pipe(
  v.pipe(v.array(RemediationExceptionSchema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'RemediationExceptions' }),
)

export type RemediationExceptions = v.InferOutput<typeof RemediationExceptionsSchema>

export const DescribeRemediationExceptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      RemediationExceptions: v.intersect([
        RemediationExceptionsSchema,
        v.pipe(v.any(), v.description('Returns a list of remediation exception objects.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRemediationExceptionsResponse' }),
)

export type DescribeRemediationExceptionsResponse = v.InferOutput<
  typeof DescribeRemediationExceptionsResponseSchema
>

export const DescribeRemediationExceptionsRequestSchema = v.pipe(
  v.object({
    ConfigRuleName: v.intersect([
      ConfigRuleNameSchema,
      v.pipe(v.any(), v.description('The name of the Config rule.')),
    ]),
    ResourceKeys: v.optional(
      v.intersect([
        RemediationExceptionResourceKeysSchema,
        v.pipe(
          v.any(),
          v.description(
            'An exception list of resource exception keys to be processed with the current request. Config adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource keys. ',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of RemediationExceptionResourceKey returned on each page. The default is 25. If you specify 0, Config uses the default.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeRemediationExceptionsRequest' }),
)

export type DescribeRemediationExceptionsRequest = v.InferOutput<
  typeof DescribeRemediationExceptionsRequestSchema
>

export const RemediationExecutionStateSchema = v.pipe(
  v.picklist(['QUEUED', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED']),
  v.metadata({ ref: 'RemediationExecutionState' }),
)

export type RemediationExecutionState = v.InferOutput<typeof RemediationExecutionStateSchema>

export const RemediationExecutionStepStateSchema = v.pipe(
  v.picklist(['SUCCEEDED', 'PENDING', 'FAILED']),
  v.metadata({ ref: 'RemediationExecutionStepState' }),
)

export type RemediationExecutionStepState = v.InferOutput<
  typeof RemediationExecutionStepStateSchema
>

export const RemediationExecutionStepSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The details of the step.')),
        ]),
        State: v.intersect([
          RemediationExecutionStepStateSchema,
          v.pipe(v.any(), v.description('The valid status of the step.')),
        ]),
        ErrorMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('An error message if the step was interrupted during execution.'),
          ),
        ]),
        StartTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time when the step started.')),
        ]),
        StopTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time when the step stopped.')),
        ]),
      }),
    ),
    v.description('Name of the step from the SSM document.'),
  ),
  v.metadata({ ref: 'RemediationExecutionStep' }),
)

export type RemediationExecutionStep = v.InferOutput<typeof RemediationExecutionStepSchema>

export const RemediationExecutionStepsSchema = v.pipe(
  v.array(RemediationExecutionStepSchema),
  v.metadata({ ref: 'RemediationExecutionSteps' }),
)

export type RemediationExecutionSteps = v.InferOutput<typeof RemediationExecutionStepsSchema>

export const RemediationExecutionStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceKey: ResourceKeySchema,
        State: v.intersect([
          RemediationExecutionStateSchema,
          v.pipe(v.any(), v.description('ENUM of the values.')),
        ]),
        StepDetails: v.intersect([
          RemediationExecutionStepsSchema,
          v.pipe(v.any(), v.description('Details of every step.')),
        ]),
        InvocationTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('Start time when the remediation was executed.')),
        ]),
        LastUpdatedTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The time when the remediation execution was last updated.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides details of the current status of the invoked remediation action for that resource.',
    ),
  ),
  v.metadata({ ref: 'RemediationExecutionStatus' }),
)

export type RemediationExecutionStatus = v.InferOutput<typeof RemediationExecutionStatusSchema>

export const RemediationExecutionStatusesSchema = v.pipe(
  v.array(RemediationExecutionStatusSchema),
  v.metadata({ ref: 'RemediationExecutionStatuses' }),
)

export type RemediationExecutionStatuses = v.InferOutput<typeof RemediationExecutionStatusesSchema>

export const DescribeRemediationExecutionStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      RemediationExecutionStatuses: v.intersect([
        RemediationExecutionStatusesSchema,
        v.pipe(v.any(), v.description('Returns a list of remediation execution statuses objects.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRemediationExecutionStatusResponse' }),
)

export type DescribeRemediationExecutionStatusResponse = v.InferOutput<
  typeof DescribeRemediationExecutionStatusResponseSchema
>

export const DescribeRemediationExecutionStatusRequestSchema = v.pipe(
  v.object({
    ConfigRuleName: v.intersect([
      ConfigRuleNameSchema,
      v.pipe(v.any(), v.description('A list of Config rule names.')),
    ]),
    ResourceKeys: v.optional(
      v.intersect([
        ResourceKeysSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of resource keys to be processed with the current request. Each element in the list consists of the resource type and resource ID. ',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of RemediationExecutionStatuses returned on each page. The default is maximum. If you specify 0, Config uses the default. ',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeRemediationExecutionStatusRequest' }),
)

export type DescribeRemediationExecutionStatusRequest = v.InferOutput<
  typeof DescribeRemediationExecutionStatusRequestSchema
>

export const RetentionPeriodInDaysSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(2557)),
  v.metadata({ ref: 'RetentionPeriodInDays' }),
)

export type RetentionPeriodInDays = v.InferOutput<typeof RetentionPeriodInDaysSchema>

export const RetentionConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        RetentionConfigurationNameSchema,
        v.pipe(v.any(), v.description('The name of the retention configuration object.')),
      ]),
      RetentionPeriodInDays: v.intersect([
        RetentionPeriodInDaysSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Number of days Config stores your historical information.</p> <note> <p>Currently, only applicable to the configuration item history.</p> </note>',
          ),
        ),
      ]),
    }),
    v.description(
      'An object with the name of the retention configuration and the retention period in days. The object stores the configuration for data retention in Config.',
    ),
  ),
  v.metadata({ ref: 'RetentionConfiguration' }),
)

export type RetentionConfiguration = v.InferOutput<typeof RetentionConfigurationSchema>

export const RetentionConfigurationListSchema = v.pipe(
  v.array(RetentionConfigurationSchema),
  v.metadata({ ref: 'RetentionConfigurationList' }),
)

export type RetentionConfigurationList = v.InferOutput<typeof RetentionConfigurationListSchema>

export const DescribeRetentionConfigurationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      RetentionConfigurations: v.intersect([
        RetentionConfigurationListSchema,
        v.pipe(v.any(), v.description('Returns a retention configuration object.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRetentionConfigurationsResponse' }),
)

export type DescribeRetentionConfigurationsResponse = v.InferOutput<
  typeof DescribeRetentionConfigurationsResponseSchema
>

export const RetentionConfigurationNameListSchema = v.pipe(
  v.pipe(v.array(RetentionConfigurationNameSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'RetentionConfigurationNameList' }),
)

export type RetentionConfigurationNameList = v.InferOutput<
  typeof RetentionConfigurationNameListSchema
>

export const DescribeRetentionConfigurationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      RetentionConfigurationNames: v.intersect([
        RetentionConfigurationNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of names of retention configurations for which you want details. If you do not specify a name, Config returns details for all the retention configurations for that account.</p> <note> <p>Currently, Config supports only one retention configuration per region in your account.</p> </note>',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRetentionConfigurationsRequest' }),
)

export type DescribeRetentionConfigurationsRequest = v.InferOutput<
  typeof DescribeRetentionConfigurationsRequestSchema
>

export const EvaluationResultQualifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigRuleName: v.intersect([
          ConfigRuleNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the Config rule that was used in the evaluation.'),
          ),
        ]),
        ResourceType: v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description('The type of Amazon Web Services resource that was evaluated.'),
          ),
        ]),
        ResourceId: v.intersect([
          BaseResourceIdSchema,
          v.pipe(v.any(), v.description('The ID of the evaluated Amazon Web Services resource.')),
        ]),
        EvaluationMode: v.intersect([
          EvaluationModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The mode of an evaluation. The valid values are Detective or Proactive.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Identifies an Config rule that evaluated an Amazon Web Services resource, and provides the type and ID of the resource that the rule evaluated.',
    ),
  ),
  v.metadata({ ref: 'EvaluationResultQualifier' }),
)

export type EvaluationResultQualifier = v.InferOutput<typeof EvaluationResultQualifierSchema>

export const ResourceEvaluationIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'ResourceEvaluationId' }),
)

export type ResourceEvaluationId = v.InferOutput<typeof ResourceEvaluationIdSchema>

export const EvaluationResultIdentifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EvaluationResultQualifier: v.intersect([
          EvaluationResultQualifierSchema,
          v.pipe(
            v.any(),
            v.description(
              'Identifies an Config rule used to evaluate an Amazon Web Services resource, and provides the type and ID of the evaluated resource.',
            ),
          ),
        ]),
        OrderingTimestamp: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time of the event that triggered the evaluation of your Amazon Web Services resources. The time can indicate when Config delivered a configuration item change notification, or it can indicate when Config delivered the configuration snapshot, depending on which event triggered the evaluation.',
            ),
          ),
        ]),
        ResourceEvaluationId: v.intersect([
          ResourceEvaluationIdSchema,
          v.pipe(v.any(), v.description('A Unique ID for an evaluation result.')),
        ]),
      }),
    ),
    v.description('Uniquely identifies an evaluation result.'),
  ),
  v.metadata({ ref: 'EvaluationResultIdentifier' }),
)

export type EvaluationResultIdentifier = v.InferOutput<typeof EvaluationResultIdentifierSchema>

export const AggregateEvaluationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EvaluationResultIdentifier: v.intersect([
          EvaluationResultIdentifierSchema,
          v.pipe(v.any(), v.description('Uniquely identifies the evaluation result.')),
        ]),
        ComplianceType: v.intersect([
          ComplianceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The resource compliance status.</p> <p>For the <code>AggregationEvaluationResult</code> data type, Config supports only the <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. Config does not support the <code>NOT_APPLICABLE</code> and <code>INSUFFICIENT_DATA</code> value.</p>',
            ),
          ),
        ]),
        ResultRecordedTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The time when Config recorded the aggregate evaluation result.'),
          ),
        ]),
        ConfigRuleInvokedTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time when the Config rule evaluated the Amazon Web Services resource.',
            ),
          ),
        ]),
        Annotation: v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description(
              'Supplementary information about how the agrregate evaluation determined the compliance.',
            ),
          ),
        ]),
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The 12-digit account ID of the source account.')),
        ]),
        AwsRegion: v.intersect([
          AwsRegionSchema,
          v.pipe(v.any(), v.description('The source region from where the data is aggregated.')),
        ]),
      }),
    ),
    v.description(
      'The details of an Config evaluation for an account ID and region in an aggregator. Provides the Amazon Web Services resource that was evaluated, the compliance of the resource, related time stamps, and supplementary information. ',
    ),
  ),
  v.metadata({ ref: 'AggregateEvaluationResult' }),
)

export type AggregateEvaluationResult = v.InferOutput<typeof AggregateEvaluationResultSchema>

export const AggregateEvaluationResultListSchema = v.pipe(
  v.array(AggregateEvaluationResultSchema),
  v.metadata({ ref: 'AggregateEvaluationResultList' }),
)

export type AggregateEvaluationResultList = v.InferOutput<
  typeof AggregateEvaluationResultListSchema
>

export const GetAggregateComplianceDetailsByConfigRuleResponseSchema = v.pipe(
  v.partial(
    v.object({
      AggregateEvaluationResults: v.intersect([
        AggregateEvaluationResultListSchema,
        v.pipe(v.any(), v.description('Returns an AggregateEvaluationResults object.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAggregateComplianceDetailsByConfigRuleResponse' }),
)

export type GetAggregateComplianceDetailsByConfigRuleResponse = v.InferOutput<
  typeof GetAggregateComplianceDetailsByConfigRuleResponseSchema
>

export const GetAggregateComplianceDetailsByConfigRuleRequestSchema = v.pipe(
  v.object({
    ConfigurationAggregatorName: v.intersect([
      ConfigurationAggregatorNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
    ]),
    ConfigRuleName: v.intersect([
      ConfigRuleNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the Config rule for which you want compliance information.'),
      ),
    ]),
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(v.any(), v.description('The 12-digit account ID of the source account.')),
    ]),
    AwsRegion: v.intersect([
      AwsRegionSchema,
      v.pipe(v.any(), v.description('The source region from where the data is aggregated.')),
    ]),
    ComplianceType: v.optional(
      v.intersect([
        ComplianceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The resource compliance status.</p> <note> <p>For the <code>GetAggregateComplianceDetailsByConfigRuleRequest</code> data type, Config supports only the <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. Config does not support the <code>NOT_APPLICABLE</code> and <code>INSUFFICIENT_DATA</code> values.</p> </note>',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of evaluation results returned on each page. The default is 50. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetAggregateComplianceDetailsByConfigRuleRequest' }),
)

export type GetAggregateComplianceDetailsByConfigRuleRequest = v.InferOutput<
  typeof GetAggregateComplianceDetailsByConfigRuleRequestSchema
>

export const ComplianceSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CompliantResourceCount: v.intersect([
          ComplianceContributorCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of Config rules or Amazon Web Services resources that are compliant, up to a maximum of 25 for rules and 100 for resources.',
            ),
          ),
        ]),
        NonCompliantResourceCount: v.intersect([
          ComplianceContributorCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of Config rules or Amazon Web Services resources that are noncompliant, up to a maximum of 25 for rules and 100 for resources.',
            ),
          ),
        ]),
        ComplianceSummaryTimestamp: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time that Config created the compliance summary.')),
        ]),
      }),
    ),
    v.description(
      'The number of Config rules or Amazon Web Services resources that are compliant and noncompliant.',
    ),
  ),
  v.metadata({ ref: 'ComplianceSummary' }),
)

export type ComplianceSummary = v.InferOutput<typeof ComplianceSummarySchema>

export const AggregateComplianceCountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GroupName: v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description('The 12-digit account ID or region based on the GroupByKey value.'),
          ),
        ]),
        ComplianceSummary: v.intersect([
          ComplianceSummarySchema,
          v.pipe(v.any(), v.description('The number of compliant and noncompliant Config rules.')),
        ]),
      }),
    ),
    v.description(
      'Returns the number of compliant and noncompliant rules for one or more accounts and regions in an aggregator.',
    ),
  ),
  v.metadata({ ref: 'AggregateComplianceCount' }),
)

export type AggregateComplianceCount = v.InferOutput<typeof AggregateComplianceCountSchema>

export const AggregateComplianceCountListSchema = v.pipe(
  v.array(AggregateComplianceCountSchema),
  v.metadata({ ref: 'AggregateComplianceCountList' }),
)

export type AggregateComplianceCountList = v.InferOutput<typeof AggregateComplianceCountListSchema>

export const GetAggregateConfigRuleComplianceSummaryResponseSchema = v.pipe(
  v.partial(
    v.object({
      GroupByKey: v.intersect([
        StringWithCharLimit256Schema,
        v.pipe(v.any(), v.description('Groups the result based on ACCOUNT_ID or AWS_REGION.')),
      ]),
      AggregateComplianceCounts: v.intersect([
        AggregateComplianceCountListSchema,
        v.pipe(v.any(), v.description('Returns a list of AggregateComplianceCounts object.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAggregateConfigRuleComplianceSummaryResponse' }),
)

export type GetAggregateConfigRuleComplianceSummaryResponse = v.InferOutput<
  typeof GetAggregateConfigRuleComplianceSummaryResponseSchema
>

export const ConfigRuleComplianceSummaryFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The 12-digit account ID of the source account.')),
        ]),
        AwsRegion: v.intersect([
          AwsRegionSchema,
          v.pipe(v.any(), v.description('The source region where the data is aggregated.')),
        ]),
      }),
    ),
    v.description('Filters the results based on the account IDs and regions.'),
  ),
  v.metadata({ ref: 'ConfigRuleComplianceSummaryFilters' }),
)

export type ConfigRuleComplianceSummaryFilters = v.InferOutput<
  typeof ConfigRuleComplianceSummaryFiltersSchema
>

export const ConfigRuleComplianceSummaryGroupKeySchema = v.pipe(
  v.picklist(['ACCOUNT_ID', 'AWS_REGION']),
  v.metadata({ ref: 'ConfigRuleComplianceSummaryGroupKey' }),
)

export type ConfigRuleComplianceSummaryGroupKey = v.InferOutput<
  typeof ConfigRuleComplianceSummaryGroupKeySchema
>

export const GetAggregateConfigRuleComplianceSummaryRequestSchema = v.pipe(
  v.object({
    ConfigurationAggregatorName: v.intersect([
      ConfigurationAggregatorNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
    ]),
    Filters: v.optional(
      v.intersect([
        ConfigRuleComplianceSummaryFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the results based on the ConfigRuleComplianceSummaryFilters object.',
          ),
        ),
      ]),
    ),
    GroupByKey: v.optional(
      v.intersect([
        ConfigRuleComplianceSummaryGroupKeySchema,
        v.pipe(v.any(), v.description('Groups the result based on ACCOUNT_ID or AWS_REGION.')),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        GroupByAPILimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of evaluation results returned on each page. The default is 1000. You cannot specify a number greater than 1000. If you specify 0, Config uses the default.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetAggregateConfigRuleComplianceSummaryRequest' }),
)

export type GetAggregateConfigRuleComplianceSummaryRequest = v.InferOutput<
  typeof GetAggregateConfigRuleComplianceSummaryRequestSchema
>

export const AggregateConformancePackComplianceCountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CompliantConformancePackCount: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('Number of compliant conformance packs.')),
        ]),
        NonCompliantConformancePackCount: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('Number of noncompliant conformance packs.')),
        ]),
      }),
    ),
    v.description('The number of conformance packs that are compliant and noncompliant.'),
  ),
  v.metadata({ ref: 'AggregateConformancePackComplianceCount' }),
)

export type AggregateConformancePackComplianceCount = v.InferOutput<
  typeof AggregateConformancePackComplianceCountSchema
>

export const AggregateConformancePackComplianceSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ComplianceSummary: v.intersect([
          AggregateConformancePackComplianceCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns an <code>AggregateConformancePackComplianceCount</code> object. ',
            ),
          ),
        ]),
        GroupName: v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description(
              'Groups the result based on Amazon Web Services account ID or Amazon Web Services Region.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides a summary of compliance based on either account ID or region. '),
  ),
  v.metadata({ ref: 'AggregateConformancePackComplianceSummary' }),
)

export type AggregateConformancePackComplianceSummary = v.InferOutput<
  typeof AggregateConformancePackComplianceSummarySchema
>

export const AggregateConformancePackComplianceSummaryListSchema = v.pipe(
  v.array(AggregateConformancePackComplianceSummarySchema),
  v.metadata({ ref: 'AggregateConformancePackComplianceSummaryList' }),
)

export type AggregateConformancePackComplianceSummaryList = v.InferOutput<
  typeof AggregateConformancePackComplianceSummaryListSchema
>

export const GetAggregateConformancePackComplianceSummaryResponseSchema = v.pipe(
  v.partial(
    v.object({
      AggregateConformancePackComplianceSummaries: v.intersect([
        AggregateConformancePackComplianceSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a list of <code>AggregateConformancePackComplianceSummary</code> object.',
          ),
        ),
      ]),
      GroupByKey: v.intersect([
        StringWithCharLimit256Schema,
        v.pipe(
          v.any(),
          v.description(
            'Groups the result based on Amazon Web Services account ID or Amazon Web Services Region.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAggregateConformancePackComplianceSummaryResponse' }),
)

export type GetAggregateConformancePackComplianceSummaryResponse = v.InferOutput<
  typeof GetAggregateConformancePackComplianceSummaryResponseSchema
>

export const AggregateConformancePackComplianceSummaryFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The 12-digit Amazon Web Services account ID of the source account.'),
          ),
        ]),
        AwsRegion: v.intersect([
          AwsRegionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The source Amazon Web Services Region from where the data is aggregated.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Filters the results based on account ID and region. '),
  ),
  v.metadata({ ref: 'AggregateConformancePackComplianceSummaryFilters' }),
)

export type AggregateConformancePackComplianceSummaryFilters = v.InferOutput<
  typeof AggregateConformancePackComplianceSummaryFiltersSchema
>

export const AggregateConformancePackComplianceSummaryGroupKeySchema = v.pipe(
  v.picklist(['ACCOUNT_ID', 'AWS_REGION']),
  v.metadata({ ref: 'AggregateConformancePackComplianceSummaryGroupKey' }),
)

export type AggregateConformancePackComplianceSummaryGroupKey = v.InferOutput<
  typeof AggregateConformancePackComplianceSummaryGroupKeySchema
>

export const GetAggregateConformancePackComplianceSummaryRequestSchema = v.pipe(
  v.object({
    ConfigurationAggregatorName: v.intersect([
      ConfigurationAggregatorNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
    ]),
    Filters: v.optional(
      v.intersect([
        AggregateConformancePackComplianceSummaryFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the results based on the <code>AggregateConformancePackComplianceSummaryFilters</code> object.',
          ),
        ),
      ]),
    ),
    GroupByKey: v.optional(
      v.intersect([
        AggregateConformancePackComplianceSummaryGroupKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'Groups the result based on Amazon Web Services account ID or Amazon Web Services Region.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results returned on each page. The default is maximum. If you specify 0, Config uses the default.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetAggregateConformancePackComplianceSummaryRequest' }),
)

export type GetAggregateConformancePackComplianceSummaryRequest = v.InferOutput<
  typeof GetAggregateConformancePackComplianceSummaryRequestSchema
>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const GroupedResourceCountSchema = v.pipe(
  v.pipe(
    v.object({
      GroupName: v.intersect([
        StringWithCharLimit256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the group that can be region, account ID, or resource type. For example, region1, region2 if the region was chosen as <code>GroupByKey</code>.',
          ),
        ),
      ]),
      ResourceCount: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of resources in the group.')),
      ]),
    }),
    v.description('The count of resources that are grouped by the group name.'),
  ),
  v.metadata({ ref: 'GroupedResourceCount' }),
)

export type GroupedResourceCount = v.InferOutput<typeof GroupedResourceCountSchema>

export const GroupedResourceCountListSchema = v.pipe(
  v.array(GroupedResourceCountSchema),
  v.metadata({ ref: 'GroupedResourceCountList' }),
)

export type GroupedResourceCountList = v.InferOutput<typeof GroupedResourceCountListSchema>

export const GetAggregateDiscoveredResourceCountsResponseSchema = v.pipe(
  v.object({
    TotalDiscoveredResources: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of resources that are present in an aggregator with the filters that you provide.',
        ),
      ),
    ]),
    GroupByKey: v.optional(
      v.intersect([
        StringWithCharLimit256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The key passed into the request object. If <code>GroupByKey</code> is not provided, the result will be empty.',
          ),
        ),
      ]),
    ),
    GroupedResourceCounts: v.optional(
      v.intersect([
        GroupedResourceCountListSchema,
        v.pipe(v.any(), v.description('Returns a list of GroupedResourceCount objects.')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetAggregateDiscoveredResourceCountsResponse' }),
)

export type GetAggregateDiscoveredResourceCountsResponse = v.InferOutput<
  typeof GetAggregateDiscoveredResourceCountsResponseSchema
>

export const ResourceCountFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(v.any(), v.description('The type of the Amazon Web Services resource.')),
        ]),
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The 12-digit ID of the account.')),
        ]),
        Region: v.intersect([
          AwsRegionSchema,
          v.pipe(v.any(), v.description('The region where the account is located.')),
        ]),
      }),
    ),
    v.description('Filters the resource count based on account ID, region, and resource type.'),
  ),
  v.metadata({ ref: 'ResourceCountFilters' }),
)

export type ResourceCountFilters = v.InferOutput<typeof ResourceCountFiltersSchema>

export const ResourceCountGroupKeySchema = v.pipe(
  v.picklist(['RESOURCE_TYPE', 'ACCOUNT_ID', 'AWS_REGION']),
  v.metadata({ ref: 'ResourceCountGroupKey' }),
)

export type ResourceCountGroupKey = v.InferOutput<typeof ResourceCountGroupKeySchema>

export const GetAggregateDiscoveredResourceCountsRequestSchema = v.pipe(
  v.object({
    ConfigurationAggregatorName: v.intersect([
      ConfigurationAggregatorNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
    ]),
    Filters: v.optional(
      v.intersect([
        ResourceCountFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the results based on the <code>ResourceCountFilters</code> object.',
          ),
        ),
      ]),
    ),
    GroupByKey: v.optional(
      v.intersect([
        ResourceCountGroupKeySchema,
        v.pipe(v.any(), v.description('The key to group the resource counts.')),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        GroupByAPILimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of <a>GroupedResourceCount</a> objects returned on each page. The default is 1000. You cannot specify a number greater than 1000. If you specify 0, Config uses the default.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetAggregateDiscoveredResourceCountsRequest' }),
)

export type GetAggregateDiscoveredResourceCountsRequest = v.InferOutput<
  typeof GetAggregateDiscoveredResourceCountsRequestSchema
>

export const ConfigurationItemMD5HashSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ConfigurationItemMD5Hash' }),
)

export type ConfigurationItemMD5Hash = v.InferOutput<typeof ConfigurationItemMD5HashSchema>

export const ValueSchema = v.pipe(v.string(), v.metadata({ ref: 'Value' }))

export type Value = v.InferOutput<typeof ValueSchema>

export const TagsSchema = v.pipe(v.record(v.string(), ValueSchema), v.metadata({ ref: 'Tags' }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const RelatedEventSchema = v.pipe(v.string(), v.metadata({ ref: 'RelatedEvent' }))

export type RelatedEvent = v.InferOutput<typeof RelatedEventSchema>

export const RelatedEventListSchema = v.pipe(
  v.array(RelatedEventSchema),
  v.metadata({ ref: 'RelatedEventList' }),
)

export type RelatedEventList = v.InferOutput<typeof RelatedEventListSchema>

export const RelationshipNameSchema = v.pipe(v.string(), v.metadata({ ref: 'RelationshipName' }))

export type RelationshipName = v.InferOutput<typeof RelationshipNameSchema>

export const RelationshipSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(v.any(), v.description('The resource type of the related resource.')),
        ]),
        resourceId: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the related resource (for example, <code>sg-xxxxxx</code>).'),
          ),
        ]),
        resourceName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The custom name of the related resource, if available.')),
        ]),
        relationshipName: v.intersect([
          RelationshipNameSchema,
          v.pipe(v.any(), v.description('The type of relationship with the related resource.')),
        ]),
      }),
    ),
    v.description('The relationship of the related resource to the main resource.'),
  ),
  v.metadata({ ref: 'Relationship' }),
)

export type Relationship = v.InferOutput<typeof RelationshipSchema>

export const RelationshipListSchema = v.pipe(
  v.array(RelationshipSchema),
  v.metadata({ ref: 'RelationshipList' }),
)

export type RelationshipList = v.InferOutput<typeof RelationshipListSchema>

export const ConfigurationItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        version: v.intersect([
          VersionSchema,
          v.pipe(v.any(), v.description('The version number of the resource configuration.')),
        ]),
        accountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The 12-digit Amazon Web Services account ID associated with the resource.',
            ),
          ),
        ]),
        configurationItemCaptureTime: v.intersect([
          ConfigurationItemCaptureTimeSchema,
          v.pipe(
            v.any(),
            v.description('The time when the configuration recording was initiated.'),
          ),
        ]),
        configurationItemStatus: v.intersect([
          ConfigurationItemStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The configuration item status. The valid values are:</p> <ul> <li> <p>OK – The resource configuration has been updated</p> </li> <li> <p>ResourceDiscovered – The resource was newly discovered</p> </li> <li> <p>ResourceNotRecorded – The resource was discovered but its configuration was not recorded since the recorder excludes the recording of resources of this type</p> </li> <li> <p>ResourceDeleted – The resource was deleted</p> </li> <li> <p>ResourceDeletedNotRecorded – The resource was deleted but its configuration was not recorded since the recorder excludes the recording of resources of this type</p> </li> </ul> <note> <p>The CIs do not incur any cost.</p> </note>',
            ),
          ),
        ]),
        configurationStateId: v.intersect([
          ConfigurationStateIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier that indicates the ordering of the configuration items of a resource.',
            ),
          ),
        ]),
        configurationItemMD5Hash: v.intersect([
          ConfigurationItemMD5HashSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Unique MD5 hash that represents the configuration item's state.</p> <p>You can use MD5 hash to compare the states of two or more configuration items that are associated with the same resource.</p>",
            ),
          ),
        ]),
        arn: v.intersect([
          ARNSchema,
          v.pipe(
            v.any(),
            v.description('Amazon Resource Name (ARN) associated with the resource.'),
          ),
        ]),
        resourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(v.any(), v.description('The type of Amazon Web Services resource.')),
        ]),
        resourceId: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the resource (for example, <code>sg-xxxxxx</code>).'),
          ),
        ]),
        resourceName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The custom name of the resource, if available.')),
        ]),
        awsRegion: v.intersect([
          AwsRegionSchema,
          v.pipe(v.any(), v.description('The region where the resource resides.')),
        ]),
        availabilityZone: v.intersect([
          AvailabilityZoneSchema,
          v.pipe(v.any(), v.description('The Availability Zone associated with the resource.')),
        ]),
        resourceCreationTime: v.intersect([
          ResourceCreationTimeSchema,
          v.pipe(v.any(), v.description('The time stamp when the resource was created.')),
        ]),
        tags: v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description('A mapping of key value tags associated with the resource.'),
          ),
        ]),
        relatedEvents: v.intersect([
          RelatedEventListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of CloudTrail event IDs.</p> <p>A populated field indicates that the current configuration was initiated by the events recorded in the CloudTrail log. For more information about CloudTrail, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/what_is_cloud_trail_top_level.html">What Is CloudTrail</a>.</p> <p>An empty field indicates that the current configuration was not initiated by any event. As of Version 1.3, the relatedEvents field is empty. You can access the <a href="https://docs.aws.amazon.com/awscloudtrail/latest/APIReference/API_LookupEvents.html">LookupEvents API</a> in the <i>CloudTrail API Reference</i> to retrieve the events for the resource.</p>',
            ),
          ),
        ]),
        relationships: v.intersect([
          RelationshipListSchema,
          v.pipe(v.any(), v.description('A list of related Amazon Web Services resources.')),
        ]),
        configuration: v.intersect([
          ConfigurationSchema,
          v.pipe(v.any(), v.description('The description of the resource configuration.')),
        ]),
        supplementaryConfiguration: v.intersect([
          SupplementaryConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration attributes that Config returns for certain resource types to supplement the information returned for the <code>configuration</code> parameter.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A list that contains detailed configurations of a specified resource.'),
  ),
  v.metadata({ ref: 'ConfigurationItem' }),
)

export type ConfigurationItem = v.InferOutput<typeof ConfigurationItemSchema>

export const GetAggregateResourceConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConfigurationItem: v.intersect([
        ConfigurationItemSchema,
        v.pipe(v.any(), v.description('Returns a <code>ConfigurationItem</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAggregateResourceConfigResponse' }),
)

export type GetAggregateResourceConfigResponse = v.InferOutput<
  typeof GetAggregateResourceConfigResponseSchema
>

export const GetAggregateResourceConfigRequestSchema = v.pipe(
  v.object({
    ConfigurationAggregatorName: v.intersect([
      ConfigurationAggregatorNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
    ]),
    ResourceIdentifier: v.intersect([
      AggregateResourceIdentifierSchema,
      v.pipe(v.any(), v.description('An object that identifies aggregate resource.')),
    ]),
  }),
  v.metadata({ ref: 'GetAggregateResourceConfigRequest' }),
)

export type GetAggregateResourceConfigRequest = v.InferOutput<
  typeof GetAggregateResourceConfigRequestSchema
>

export const OversizedConfigurationItemExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OversizedConfigurationItemException' }),
)

export type OversizedConfigurationItemException = v.InferOutput<
  typeof OversizedConfigurationItemExceptionSchema
>

export const ResourceNotDiscoveredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotDiscoveredException' }),
)

export type ResourceNotDiscoveredException = v.InferOutput<
  typeof ResourceNotDiscoveredExceptionSchema
>

export const EvaluationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EvaluationResultIdentifier: v.intersect([
          EvaluationResultIdentifierSchema,
          v.pipe(v.any(), v.description('Uniquely identifies the evaluation result.')),
        ]),
        ComplianceType: v.intersect([
          ComplianceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether the Amazon Web Services resource complies with the Config rule that evaluated it.</p> <p>For the <code>EvaluationResult</code> data type, Config supports only the <code>COMPLIANT</code>, <code>NON_COMPLIANT</code>, and <code>NOT_APPLICABLE</code> values. Config does not support the <code>INSUFFICIENT_DATA</code> value for the <code>EvaluationResult</code> data type.</p>',
            ),
          ),
        ]),
        ResultRecordedTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time when Config recorded the evaluation result.')),
        ]),
        ConfigRuleInvokedTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time when the Config rule evaluated the Amazon Web Services resource.',
            ),
          ),
        ]),
        Annotation: v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description(
              'Supplementary information about how the evaluation determined the compliance.',
            ),
          ),
        ]),
        ResultToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An encrypted token that associates an evaluation with an Config rule. The token identifies the rule, the Amazon Web Services resource being evaluated, and the event that triggered the evaluation.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The details of an Config evaluation. Provides the Amazon Web Services resource that was evaluated, the compliance of the resource, related time stamps, and supplementary information.',
    ),
  ),
  v.metadata({ ref: 'EvaluationResult' }),
)

export type EvaluationResult = v.InferOutput<typeof EvaluationResultSchema>

export const EvaluationResultsSchema = v.pipe(
  v.array(EvaluationResultSchema),
  v.metadata({ ref: 'EvaluationResults' }),
)

export type EvaluationResults = v.InferOutput<typeof EvaluationResultsSchema>

export const GetComplianceDetailsByConfigRuleResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EvaluationResults: v.intersect([
          EvaluationResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the Amazon Web Services resource complies with the specified Config rule.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The string that you use in a subsequent request to get the next page of results in a paginated response.',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'GetComplianceDetailsByConfigRuleResponse' }),
)

export type GetComplianceDetailsByConfigRuleResponse = v.InferOutput<
  typeof GetComplianceDetailsByConfigRuleResponseSchema
>

export const GetComplianceDetailsByConfigRuleRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ConfigRuleName: v.intersect([
        StringWithCharLimit64Schema,
        v.pipe(
          v.any(),
          v.description('The name of the Config rule for which you want compliance information.'),
        ),
      ]),
      ComplianceTypes: v.optional(
        v.intersect([
          ComplianceTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters the results by compliance.</p> <p> <code>INSUFFICIENT_DATA</code> is a valid <code>ComplianceType</code> that is returned when an Config rule cannot be evaluated. However, <code>INSUFFICIENT_DATA</code> cannot be used as a <code>ComplianceType</code> for filtering results.</p>',
            ),
          ),
        ]),
      ),
      Limit: v.optional(
        v.intersect([
          LimitSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of evaluation results returned on each page. The default is 10. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
            ),
          ),
        ]),
      ),
      NextToken: v.optional(
        v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
            ),
          ),
        ]),
      ),
    }),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'GetComplianceDetailsByConfigRuleRequest' }),
)

export type GetComplianceDetailsByConfigRuleRequest = v.InferOutput<
  typeof GetComplianceDetailsByConfigRuleRequestSchema
>

export const GetComplianceDetailsByResourceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EvaluationResults: v.intersect([
          EvaluationResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the specified Amazon Web Services resource complies each Config rule.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The string that you use in a subsequent request to get the next page of results in a paginated response.',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'GetComplianceDetailsByResourceResponse' }),
)

export type GetComplianceDetailsByResourceResponse = v.InferOutput<
  typeof GetComplianceDetailsByResourceResponseSchema
>

export const GetComplianceDetailsByResourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceType: v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description(
              'The type of the Amazon Web Services resource for which you want compliance information.',
            ),
          ),
        ]),
        ResourceId: v.intersect([
          BaseResourceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the Amazon Web Services resource for which you want compliance information.',
            ),
          ),
        ]),
        ComplianceTypes: v.intersect([
          ComplianceTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters the results by compliance.</p> <p> <code>INSUFFICIENT_DATA</code> is a valid <code>ComplianceType</code> that is returned when an Config rule cannot be evaluated. However, <code>INSUFFICIENT_DATA</code> cannot be used as a <code>ComplianceType</code> for filtering results.</p>',
            ),
          ),
        ]),
        NextToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
            ),
          ),
        ]),
        ResourceEvaluationId: v.intersect([
          ResourceEvaluationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The unique ID of Amazon Web Services resource execution for which you want to retrieve evaluation results. </p> <note> <p>You need to only provide either a <code>ResourceEvaluationID</code> or a <code>ResourceID </code>and <code>ResourceType</code>.</p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'GetComplianceDetailsByResourceRequest' }),
)

export type GetComplianceDetailsByResourceRequest = v.InferOutput<
  typeof GetComplianceDetailsByResourceRequestSchema
>

export const GetComplianceSummaryByConfigRuleResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ComplianceSummary: v.intersect([
          ComplianceSummarySchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of Config rules that are compliant and the number that are noncompliant, up to a maximum of 25 for each.',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'GetComplianceSummaryByConfigRuleResponse' }),
)

export type GetComplianceSummaryByConfigRuleResponse = v.InferOutput<
  typeof GetComplianceSummaryByConfigRuleResponseSchema
>

export const ComplianceSummaryByResourceTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceType: v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(v.any(), v.description('The type of Amazon Web Services resource.')),
        ]),
        ComplianceSummary: v.intersect([
          ComplianceSummarySchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of Amazon Web Services resources that are compliant or noncompliant, up to a maximum of 100 for each.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The number of Amazon Web Services resources of a specific type that are compliant or noncompliant, up to a maximum of 100 for each.',
    ),
  ),
  v.metadata({ ref: 'ComplianceSummaryByResourceType' }),
)

export type ComplianceSummaryByResourceType = v.InferOutput<
  typeof ComplianceSummaryByResourceTypeSchema
>

export const ComplianceSummariesByResourceTypeSchema = v.pipe(
  v.array(ComplianceSummaryByResourceTypeSchema),
  v.metadata({ ref: 'ComplianceSummariesByResourceType' }),
)

export type ComplianceSummariesByResourceType = v.InferOutput<
  typeof ComplianceSummariesByResourceTypeSchema
>

export const GetComplianceSummaryByResourceTypeResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ComplianceSummariesByResourceType: v.intersect([
          ComplianceSummariesByResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of resources that are compliant and the number that are noncompliant. If one or more resource types were provided with the request, the numbers are returned for each resource type. The maximum number returned is 100.',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'GetComplianceSummaryByResourceTypeResponse' }),
)

export type GetComplianceSummaryByResourceTypeResponse = v.InferOutput<
  typeof GetComplianceSummaryByResourceTypeResponseSchema
>

export const ResourceTypesSchema = v.pipe(
  v.pipe(v.array(StringWithCharLimit256Schema), v.minLength(0), v.maxLength(20)),
  v.metadata({ ref: 'ResourceTypes' }),
)

export type ResourceTypes = v.InferOutput<typeof ResourceTypesSchema>

export const GetComplianceSummaryByResourceTypeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceTypes: v.intersect([
          ResourceTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specify one or more resource types to get the number of resources that are compliant and the number that are noncompliant for each resource type.</p> <p>For this request, you can specify an Amazon Web Services resource type such as <code>AWS::EC2::Instance</code>. You can specify that the resource type is an Amazon Web Services account by specifying <code>AWS::::Account</code>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'GetComplianceSummaryByResourceTypeRequest' }),
)

export type GetComplianceSummaryByResourceTypeRequest = v.InferOutput<
  typeof GetComplianceSummaryByResourceTypeRequestSchema
>

export const AnnotationSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'Annotation' }),
)

export type Annotation = v.InferOutput<typeof AnnotationSchema>

export const ConformancePackEvaluationResultSchema = v.pipe(
  v.pipe(
    v.object({
      ComplianceType: v.intersect([
        ConformancePackComplianceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The compliance type. The allowed values are <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. <code>INSUFFICIENT_DATA</code> is not supported.',
          ),
        ),
      ]),
      EvaluationResultIdentifier: EvaluationResultIdentifierSchema,
      ConfigRuleInvokedTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The time when Config rule evaluated Amazon Web Services resource.'),
        ),
      ]),
      ResultRecordedTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The time when Config recorded the evaluation result. ')),
      ]),
      Annotation: v.optional(
        v.intersect([
          AnnotationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Supplementary information about how the evaluation determined the compliance. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The details of a conformance pack evaluation. Provides Config rule and Amazon Web Services resource type that was evaluated, the compliance of the conformance pack, related time stamps, and supplementary information. ',
    ),
  ),
  v.metadata({ ref: 'ConformancePackEvaluationResult' }),
)

export type ConformancePackEvaluationResult = v.InferOutput<
  typeof ConformancePackEvaluationResultSchema
>

export const ConformancePackRuleEvaluationResultsListSchema = v.pipe(
  v.pipe(v.array(ConformancePackEvaluationResultSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'ConformancePackRuleEvaluationResultsList' }),
)

export type ConformancePackRuleEvaluationResultsList = v.InferOutput<
  typeof ConformancePackRuleEvaluationResultsListSchema
>

export const GetConformancePackComplianceDetailsResponseSchema = v.pipe(
  v.object({
    ConformancePackName: v.intersect([
      ConformancePackNameSchema,
      v.pipe(v.any(), v.description('Name of the conformance pack.')),
    ]),
    ConformancePackRuleEvaluationResults: v.optional(
      v.intersect([
        ConformancePackRuleEvaluationResultsListSchema,
        v.pipe(
          v.any(),
          v.description('Returns a list of <code>ConformancePackEvaluationResult</code> objects.'),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetConformancePackComplianceDetailsResponse' }),
)

export type GetConformancePackComplianceDetailsResponse = v.InferOutput<
  typeof GetConformancePackComplianceDetailsResponseSchema
>

export const ConformancePackComplianceResourceIdsSchema = v.pipe(
  v.pipe(v.array(StringWithCharLimit256Schema), v.minLength(0), v.maxLength(5)),
  v.metadata({ ref: 'ConformancePackComplianceResourceIds' }),
)

export type ConformancePackComplianceResourceIds = v.InferOutput<
  typeof ConformancePackComplianceResourceIdsSchema
>

export const ConformancePackEvaluationFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigRuleNames: v.intersect([
          ConformancePackConfigRuleNamesSchema,
          v.pipe(v.any(), v.description('Filters the results by Config rule names.')),
        ]),
        ComplianceType: v.intersect([
          ConformancePackComplianceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters the results by compliance.</p> <p>The allowed values are <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. <code>INSUFFICIENT_DATA</code> is not supported.</p>',
            ),
          ),
        ]),
        ResourceType: v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the results by the resource type (for example, <code>"AWS::EC2::Instance"</code>). ',
            ),
          ),
        ]),
        ResourceIds: v.intersect([
          ConformancePackComplianceResourceIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters the results by resource IDs.</p> <note> <p>This is valid only when you provide resource type. If there is no resource type, you will see an error.</p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Filters a conformance pack by Config rule names, compliance types, Amazon Web Services resource types, and resource IDs.',
    ),
  ),
  v.metadata({ ref: 'ConformancePackEvaluationFilters' }),
)

export type ConformancePackEvaluationFilters = v.InferOutput<
  typeof ConformancePackEvaluationFiltersSchema
>

export const GetConformancePackComplianceDetailsLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'GetConformancePackComplianceDetailsLimit' }),
)

export type GetConformancePackComplianceDetailsLimit = v.InferOutput<
  typeof GetConformancePackComplianceDetailsLimitSchema
>

export const GetConformancePackComplianceDetailsRequestSchema = v.pipe(
  v.object({
    ConformancePackName: v.intersect([
      ConformancePackNameSchema,
      v.pipe(v.any(), v.description('Name of the conformance pack.')),
    ]),
    Filters: v.optional(
      v.intersect([
        ConformancePackEvaluationFiltersSchema,
        v.pipe(v.any(), v.description('A <code>ConformancePackEvaluationFilters</code> object.')),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        GetConformancePackComplianceDetailsLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of evaluation results returned on each page. If you do no specify a number, Config uses the default. The default is 100.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetConformancePackComplianceDetailsRequest' }),
)

export type GetConformancePackComplianceDetailsRequest = v.InferOutput<
  typeof GetConformancePackComplianceDetailsRequestSchema
>

export const ConformancePackComplianceSummarySchema = v.pipe(
  v.pipe(
    v.object({
      ConformancePackName: v.intersect([
        ConformancePackNameSchema,
        v.pipe(v.any(), v.description('The name of the conformance pack name.')),
      ]),
      ConformancePackComplianceStatus: v.intersect([
        ConformancePackComplianceTypeSchema,
        v.pipe(v.any(), v.description('The status of the conformance pack.')),
      ]),
    }),
    v.description('Summary includes the name and status of the conformance pack.'),
  ),
  v.metadata({ ref: 'ConformancePackComplianceSummary' }),
)

export type ConformancePackComplianceSummary = v.InferOutput<
  typeof ConformancePackComplianceSummarySchema
>

export const ConformancePackComplianceSummaryListSchema = v.pipe(
  v.pipe(v.array(ConformancePackComplianceSummarySchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'ConformancePackComplianceSummaryList' }),
)

export type ConformancePackComplianceSummaryList = v.InferOutput<
  typeof ConformancePackComplianceSummaryListSchema
>

export const GetConformancePackComplianceSummaryResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConformancePackComplianceSummaryList: v.intersect([
        ConformancePackComplianceSummaryListSchema,
        v.pipe(
          v.any(),
          v.description('A list of <code>ConformancePackComplianceSummary</code> objects. '),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConformancePackComplianceSummaryResponse' }),
)

export type GetConformancePackComplianceSummaryResponse = v.InferOutput<
  typeof GetConformancePackComplianceSummaryResponseSchema
>

export const ConformancePackNamesToSummarizeListSchema = v.pipe(
  v.pipe(v.array(ConformancePackNameSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'ConformancePackNamesToSummarizeList' }),
)

export type ConformancePackNamesToSummarizeList = v.InferOutput<
  typeof ConformancePackNamesToSummarizeListSchema
>

export const GetConformancePackComplianceSummaryRequestSchema = v.pipe(
  v.object({
    ConformancePackNames: v.intersect([
      ConformancePackNamesToSummarizeListSchema,
      v.pipe(v.any(), v.description('Names of conformance packs.')),
    ]),
    Limit: v.optional(
      v.intersect([
        PageSizeLimitSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of conformance packs returned on each page.'),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetConformancePackComplianceSummaryRequest' }),
)

export type GetConformancePackComplianceSummaryRequest = v.InferOutput<
  typeof GetConformancePackComplianceSummaryRequestSchema
>

export const GetCustomRulePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      PolicyText: v.intersect([
        PolicyTextSchema,
        v.pipe(
          v.any(),
          v.description(
            'The policy definition containing the logic for your Config Custom Policy rule.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCustomRulePolicyResponse' }),
)

export type GetCustomRulePolicyResponse = v.InferOutput<typeof GetCustomRulePolicyResponseSchema>

export const GetCustomRulePolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      ConfigRuleName: v.intersect([
        ConfigRuleNameSchema,
        v.pipe(v.any(), v.description('The name of your Config Custom Policy rule.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCustomRulePolicyRequest' }),
)

export type GetCustomRulePolicyRequest = v.InferOutput<typeof GetCustomRulePolicyRequestSchema>

export const ResourceCountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description('The resource type (for example, <code>"AWS::EC2::Instance"</code>).'),
          ),
        ]),
        count: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The number of resources.')),
        ]),
      }),
    ),
    v.description('An object that contains the resource type and the number of resources.'),
  ),
  v.metadata({ ref: 'ResourceCount' }),
)

export type ResourceCount = v.InferOutput<typeof ResourceCountSchema>

export const ResourceCountsSchema = v.pipe(
  v.array(ResourceCountSchema),
  v.metadata({ ref: 'ResourceCounts' }),
)

export type ResourceCounts = v.InferOutput<typeof ResourceCountsSchema>

export const GetDiscoveredResourceCountsResponseSchema = v.pipe(
  v.partial(
    v.object({
      totalDiscoveredResources: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The total number of resources that Config is recording in the region for your account. If you specify resource types in the request, Config returns only the total number of resources for those resource types.</p> <p class="title"> <b>Example</b> </p> <ol> <li> <p>Config is recording three resource types in the US East (Ohio) Region for your account: 25 EC2 instances, 20 IAM users, and 15 S3 buckets, for a total of 60 resources.</p> </li> <li> <p>You make a call to the <code>GetDiscoveredResourceCounts</code> action and specify the resource type, <code>"AWS::EC2::Instances"</code>, in the request.</p> </li> <li> <p>Config returns 25 for <code>totalDiscoveredResources</code>.</p> </li> </ol>',
          ),
        ),
      ]),
      resourceCounts: v.intersect([
        ResourceCountsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of <code>ResourceCount</code> objects. Each object is listed in descending order by the number of resources.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string that you use in a subsequent request to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDiscoveredResourceCountsResponse' }),
)

export type GetDiscoveredResourceCountsResponse = v.InferOutput<
  typeof GetDiscoveredResourceCountsResponseSchema
>

export const GetDiscoveredResourceCountsRequestSchema = v.pipe(
  v.partial(
    v.object({
      resourceTypes: v.intersect([
        ResourceTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The comma-separated list that specifies the resource types that you want Config to return (for example, <code>"AWS::EC2::Instance"</code>, <code>"AWS::IAM::User"</code>).</p> <p>If a value for <code>resourceTypes</code> is not specified, Config returns all resource types that Config is recording in the region for your account.</p> <note> <p>If the configuration recorder is turned off, Config returns an empty list of <a>ResourceCount</a> objects. If the configuration recorder is not recording a specific resource type (for example, S3 buckets), that resource type is not returned in the list of <a>ResourceCount</a> objects.</p> </note>',
          ),
        ),
      ]),
      limit: v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of <a>ResourceCount</a> objects returned on each page. The default is 100. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDiscoveredResourceCountsRequest' }),
)

export type GetDiscoveredResourceCountsRequest = v.InferOutput<
  typeof GetDiscoveredResourceCountsRequestSchema
>

export const MemberAccountRuleStatusSchema = v.pipe(
  v.picklist([
    'CREATE_SUCCESSFUL',
    'CREATE_IN_PROGRESS',
    'CREATE_FAILED',
    'DELETE_SUCCESSFUL',
    'DELETE_FAILED',
    'DELETE_IN_PROGRESS',
    'UPDATE_SUCCESSFUL',
    'UPDATE_IN_PROGRESS',
    'UPDATE_FAILED',
  ]),
  v.metadata({ ref: 'MemberAccountRuleStatus' }),
)

export type MemberAccountRuleStatus = v.InferOutput<typeof MemberAccountRuleStatusSchema>

export const MemberAccountStatusSchema = v.pipe(
  v.pipe(
    v.object({
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The 12-digit account ID of a member account.')),
      ]),
      ConfigRuleName: v.intersect([
        StringWithCharLimit64Schema,
        v.pipe(v.any(), v.description('The name of Config rule deployed in the member account.')),
      ]),
      MemberAccountRuleStatus: v.intersect([
        MemberAccountRuleStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates deployment status for Config rule in the member account. When management account calls <code>PutOrganizationConfigRule</code> action for the first time, Config rule status is created in the member account. When management account calls <code>PutOrganizationConfigRule</code> action for the second time, Config rule status is updated in the member account. Config rule status is deleted when the management account deletes <code>OrganizationConfigRule</code> and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>. </p> <p> Config sets the state of the rule to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when Config rule has been created in the member account. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when Config rule is being created in the member account.</p> </li> <li> <p> <code>CREATE_FAILED</code> when Config rule creation has failed in the member account.</p> </li> <li> <p> <code>DELETE_FAILED</code> when Config rule deletion has failed in the member account.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when Config rule is being deleted in the member account.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when Config rule has been deleted in the member account. </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when Config rule has been updated in the member account.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when Config rule is being updated in the member account.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when Config rule deletion has failed in the member account.</p> </li> </ul>',
          ),
        ),
      ]),
      ErrorCode: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An error code that is returned when Config rule creation or deletion failed in the member account.',
            ),
          ),
        ]),
      ),
      ErrorMessage: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An error message indicating that Config rule account creation or deletion has failed due to an error in the member account.',
            ),
          ),
        ]),
      ),
      LastUpdateTime: v.optional(
        v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The timestamp of the last status update.')),
        ]),
      ),
    }),
    v.description(
      'Organization Config rule creation or deletion status in each member account. This includes the name of the rule, the status, error code and error message when the rule creation or deletion failed.',
    ),
  ),
  v.metadata({ ref: 'MemberAccountStatus' }),
)

export type MemberAccountStatus = v.InferOutput<typeof MemberAccountStatusSchema>

export const OrganizationConfigRuleDetailedStatusSchema = v.pipe(
  v.array(MemberAccountStatusSchema),
  v.metadata({ ref: 'OrganizationConfigRuleDetailedStatus' }),
)

export type OrganizationConfigRuleDetailedStatus = v.InferOutput<
  typeof OrganizationConfigRuleDetailedStatusSchema
>

export const GetOrganizationConfigRuleDetailedStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationConfigRuleDetailedStatus: v.intersect([
        OrganizationConfigRuleDetailedStatusSchema,
        v.pipe(v.any(), v.description('A list of <code>MemberAccountStatus</code> objects.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetOrganizationConfigRuleDetailedStatusResponse' }),
)

export type GetOrganizationConfigRuleDetailedStatusResponse = v.InferOutput<
  typeof GetOrganizationConfigRuleDetailedStatusResponseSchema
>

export const StatusDetailFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The 12-digit account ID of the member account within an organization.'),
          ),
        ]),
        MemberAccountRuleStatus: v.intersect([
          MemberAccountRuleStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates deployment status for Config rule in the member account. When management account calls <code>PutOrganizationConfigRule</code> action for the first time, Config rule status is created in the member account. When management account calls <code>PutOrganizationConfigRule</code> action for the second time, Config rule status is updated in the member account. Config rule status is deleted when the management account deletes <code>OrganizationConfigRule</code> and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>. </p> <p>Config sets the state of the rule to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when Config rule has been created in the member account.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when Config rule is being created in the member account.</p> </li> <li> <p> <code>CREATE_FAILED</code> when Config rule creation has failed in the member account.</p> </li> <li> <p> <code>DELETE_FAILED</code> when Config rule deletion has failed in the member account.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when Config rule is being deleted in the member account.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when Config rule has been deleted in the member account.</p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when Config rule has been updated in the member account.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when Config rule is being updated in the member account.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when Config rule deletion has failed in the member account.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Status filter object to filter results based on specific member account ID or status type for an organization Config rule. ',
    ),
  ),
  v.metadata({ ref: 'StatusDetailFilters' }),
)

export type StatusDetailFilters = v.InferOutput<typeof StatusDetailFiltersSchema>

export const GetOrganizationConfigRuleDetailedStatusRequestSchema = v.pipe(
  v.object({
    OrganizationConfigRuleName: v.intersect([
      OrganizationConfigRuleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of your organization Config rule for which you want status details for member accounts.',
        ),
      ),
    ]),
    Filters: v.optional(
      v.intersect([
        StatusDetailFiltersSchema,
        v.pipe(v.any(), v.description('A <code>StatusDetailFilters</code> object.')),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        CosmosPageLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of <code>OrganizationConfigRuleDetailedStatus</code> returned on each page. If you do not specify a number, Config uses the default. The default is 100.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetOrganizationConfigRuleDetailedStatusRequest' }),
)

export type GetOrganizationConfigRuleDetailedStatusRequest = v.InferOutput<
  typeof GetOrganizationConfigRuleDetailedStatusRequestSchema
>

export const OrganizationResourceDetailedStatusSchema = v.pipe(
  v.picklist([
    'CREATE_SUCCESSFUL',
    'CREATE_IN_PROGRESS',
    'CREATE_FAILED',
    'DELETE_SUCCESSFUL',
    'DELETE_FAILED',
    'DELETE_IN_PROGRESS',
    'UPDATE_SUCCESSFUL',
    'UPDATE_IN_PROGRESS',
    'UPDATE_FAILED',
  ]),
  v.metadata({ ref: 'OrganizationResourceDetailedStatus' }),
)

export type OrganizationResourceDetailedStatus = v.InferOutput<
  typeof OrganizationResourceDetailedStatusSchema
>

export const OrganizationConformancePackDetailedStatusSchema = v.pipe(
  v.pipe(
    v.object({
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The 12-digit account ID of a member account.')),
      ]),
      ConformancePackName: v.intersect([
        StringWithCharLimit256Schema,
        v.pipe(
          v.any(),
          v.description('The name of conformance pack deployed in the member account.'),
        ),
      ]),
      Status: v.intersect([
        OrganizationResourceDetailedStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates deployment status for conformance pack in a member account. When management account calls <code>PutOrganizationConformancePack</code> action for the first time, conformance pack status is created in the member account. When management account calls <code>PutOrganizationConformancePack</code> action for the second time, conformance pack status is updated in the member account. Conformance pack status is deleted when the management account deletes <code>OrganizationConformancePack</code> and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>. </p> <p> Config sets the state of the conformance pack to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when conformance pack has been created in the member account. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when conformance pack is being created in the member account.</p> </li> <li> <p> <code>CREATE_FAILED</code> when conformance pack creation has failed in the member account.</p> </li> <li> <p> <code>DELETE_FAILED</code> when conformance pack deletion has failed in the member account.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when conformance pack is being deleted in the member account.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when conformance pack has been deleted in the member account. </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when conformance pack has been updated in the member account.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when conformance pack is being updated in the member account.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when conformance pack deletion has failed in the member account.</p> </li> </ul>',
          ),
        ),
      ]),
      ErrorCode: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An error code that is returned when conformance pack creation or deletion failed in the member account. ',
            ),
          ),
        ]),
      ),
      ErrorMessage: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An error message indicating that conformance pack account creation or deletion has failed due to an error in the member account. ',
            ),
          ),
        ]),
      ),
      LastUpdateTime: v.optional(
        v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The timestamp of the last status update.')),
        ]),
      ),
    }),
    v.description(
      'Organization conformance pack creation or deletion status in each member account. This includes the name of the conformance pack, the status, error code and error message when the conformance pack creation or deletion failed. ',
    ),
  ),
  v.metadata({ ref: 'OrganizationConformancePackDetailedStatus' }),
)

export type OrganizationConformancePackDetailedStatus = v.InferOutput<
  typeof OrganizationConformancePackDetailedStatusSchema
>

export const OrganizationConformancePackDetailedStatusesSchema = v.pipe(
  v.array(OrganizationConformancePackDetailedStatusSchema),
  v.metadata({ ref: 'OrganizationConformancePackDetailedStatuses' }),
)

export type OrganizationConformancePackDetailedStatuses = v.InferOutput<
  typeof OrganizationConformancePackDetailedStatusesSchema
>

export const GetOrganizationConformancePackDetailedStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationConformancePackDetailedStatuses: v.intersect([
        OrganizationConformancePackDetailedStatusesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>OrganizationConformancePackDetailedStatus</code> objects. ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetOrganizationConformancePackDetailedStatusResponse' }),
)

export type GetOrganizationConformancePackDetailedStatusResponse = v.InferOutput<
  typeof GetOrganizationConformancePackDetailedStatusResponseSchema
>

export const OrganizationResourceDetailedStatusFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The 12-digit account ID of the member account within an organization.'),
          ),
        ]),
        Status: v.intersect([
          OrganizationResourceDetailedStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates deployment status for conformance pack in a member account. When management account calls <code>PutOrganizationConformancePack</code> action for the first time, conformance pack status is created in the member account. When management account calls <code>PutOrganizationConformancePack</code> action for the second time, conformance pack status is updated in the member account. Conformance pack status is deleted when the management account deletes <code>OrganizationConformancePack</code> and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>. </p> <p> Config sets the state of the conformance pack to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when conformance pack has been created in the member account. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when conformance pack is being created in the member account.</p> </li> <li> <p> <code>CREATE_FAILED</code> when conformance pack creation has failed in the member account.</p> </li> <li> <p> <code>DELETE_FAILED</code> when conformance pack deletion has failed in the member account.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when conformance pack is being deleted in the member account.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when conformance pack has been deleted in the member account. </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when conformance pack has been updated in the member account.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when conformance pack is being updated in the member account.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when conformance pack deletion has failed in the member account.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Status filter object to filter results based on specific member account ID or status type for an organization conformance pack.',
    ),
  ),
  v.metadata({ ref: 'OrganizationResourceDetailedStatusFilters' }),
)

export type OrganizationResourceDetailedStatusFilters = v.InferOutput<
  typeof OrganizationResourceDetailedStatusFiltersSchema
>

export const GetOrganizationConformancePackDetailedStatusRequestSchema = v.pipe(
  v.object({
    OrganizationConformancePackName: v.intersect([
      OrganizationConformancePackNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of organization conformance pack for which you want status details for member accounts.',
        ),
      ),
    ]),
    Filters: v.optional(
      v.intersect([
        OrganizationResourceDetailedStatusFiltersSchema,
        v.pipe(
          v.any(),
          v.description('An <code>OrganizationResourceDetailedStatusFilters</code> object.'),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        CosmosPageLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of <code>OrganizationConformancePackDetailedStatuses</code> returned on each page. If you do not specify a number, Config uses the default. The default is 100. ',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetOrganizationConformancePackDetailedStatusRequest' }),
)

export type GetOrganizationConformancePackDetailedStatusRequest = v.InferOutput<
  typeof GetOrganizationConformancePackDetailedStatusRequestSchema
>

export const GetOrganizationCustomRulePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      PolicyText: v.intersect([
        PolicyTextSchema,
        v.pipe(
          v.any(),
          v.description(
            'The policy definition containing the logic for your organization Config Custom Policy rule.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetOrganizationCustomRulePolicyResponse' }),
)

export type GetOrganizationCustomRulePolicyResponse = v.InferOutput<
  typeof GetOrganizationCustomRulePolicyResponseSchema
>

export const GetOrganizationCustomRulePolicyRequestSchema = v.pipe(
  v.object({
    OrganizationConfigRuleName: v.intersect([
      OrganizationConfigRuleNameSchema,
      v.pipe(v.any(), v.description('The name of your organization Config Custom Policy rule. ')),
    ]),
  }),
  v.metadata({ ref: 'GetOrganizationCustomRulePolicyRequest' }),
)

export type GetOrganizationCustomRulePolicyRequest = v.InferOutput<
  typeof GetOrganizationCustomRulePolicyRequestSchema
>

export const ConfigurationItemListSchema = v.pipe(
  v.array(ConfigurationItemSchema),
  v.metadata({ ref: 'ConfigurationItemList' }),
)

export type ConfigurationItemList = v.InferOutput<typeof ConfigurationItemListSchema>

export const GetResourceConfigHistoryResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        configurationItems: v.intersect([
          ConfigurationItemListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list that contains the configuration history of one or more resources.',
            ),
          ),
        ]),
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The string that you use in a subsequent request to get the next page of results in a paginated response.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The output for the <a>GetResourceConfigHistory</a> action.'),
  ),
  v.metadata({ ref: 'GetResourceConfigHistoryResponse' }),
)

export type GetResourceConfigHistoryResponse = v.InferOutput<
  typeof GetResourceConfigHistoryResponseSchema
>

export const LaterTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LaterTime' }),
)

export type LaterTime = v.InferOutput<typeof LaterTimeSchema>

export const EarlierTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'EarlierTime' }),
)

export type EarlierTime = v.InferOutput<typeof EarlierTimeSchema>

export const ChronologicalOrderSchema = v.pipe(
  v.picklist(['Reverse', 'Forward']),
  v.metadata({ ref: 'ChronologicalOrder' }),
)

export type ChronologicalOrder = v.InferOutput<typeof ChronologicalOrderSchema>

export const GetResourceConfigHistoryRequestSchema = v.pipe(
  v.pipe(
    v.object({
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The resource type.')),
      ]),
      resourceId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the resource (for example., <code>sg-xxxxxx</code>).'),
        ),
      ]),
      laterTime: v.optional(
        v.intersect([
          LaterTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time stamp that indicates a later time. If not specified, current time is taken.',
            ),
          ),
        ]),
      ),
      earlierTime: v.optional(
        v.intersect([
          EarlierTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time stamp that indicates an earlier time. If not specified, the action returns paginated results that contain configuration items that start when the first configuration item was recorded.',
            ),
          ),
        ]),
      ),
      chronologicalOrder: v.optional(
        v.intersect([
          ChronologicalOrderSchema,
          v.pipe(
            v.any(),
            v.description(
              'The chronological order for configuration items listed. By default, the results are listed in reverse chronological order.',
            ),
          ),
        ]),
      ),
      limit: v.optional(
        v.intersect([
          LimitSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of configuration items returned on each page. The default is 10. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
            ),
          ),
        ]),
      ),
      nextToken: v.optional(
        v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The input for the <a>GetResourceConfigHistory</a> action.'),
  ),
  v.metadata({ ref: 'GetResourceConfigHistoryRequest' }),
)

export type GetResourceConfigHistoryRequest = v.InferOutput<
  typeof GetResourceConfigHistoryRequestSchema
>

export const InvalidTimeRangeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTimeRangeException' }),
)

export type InvalidTimeRangeException = v.InferOutput<typeof InvalidTimeRangeExceptionSchema>

export const ResourceEvaluationStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'FAILED', 'SUCCEEDED']),
  v.metadata({ ref: 'ResourceEvaluationStatus' }),
)

export type ResourceEvaluationStatus = v.InferOutput<typeof ResourceEvaluationStatusSchema>

export const EvaluationStatusSchema = v.pipe(
  v.pipe(
    v.object({
      Status: v.intersect([
        ResourceEvaluationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of an execution. The valid values are In_Progress, Succeeded or Failed. ',
          ),
        ),
      ]),
      FailureReason: v.optional(
        v.intersect([
          StringWithCharLimit1024Schema,
          v.pipe(v.any(), v.description('An explanation for failed execution status.')),
        ]),
      ),
    }),
    v.description('Returns status details of an evaluation.'),
  ),
  v.metadata({ ref: 'EvaluationStatus' }),
)

export type EvaluationStatus = v.InferOutput<typeof EvaluationStatusSchema>

export const EvaluationContextIdentifierSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'EvaluationContextIdentifier' }),
)

export type EvaluationContextIdentifier = v.InferOutput<typeof EvaluationContextIdentifierSchema>

export const EvaluationContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EvaluationContextIdentifier: v.intersect([
          EvaluationContextIdentifierSchema,
          v.pipe(
            v.any(),
            v.description('A unique EvaluationContextIdentifier ID for an EvaluationContext.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Use EvaluationContext to group independently initiated proactive resource evaluations. For example, CFN Stack. If you want to check just a resource definition, you do not need to provide evaluation context.',
    ),
  ),
  v.metadata({ ref: 'EvaluationContext' }),
)

export type EvaluationContext = v.InferOutput<typeof EvaluationContextSchema>

export const ResourceConfigurationSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(51200)),
  v.metadata({ ref: 'ResourceConfiguration' }),
)

export type ResourceConfiguration = v.InferOutput<typeof ResourceConfigurationSchema>

export const ResourceConfigurationSchemaTypeSchema = v.pipe(
  v.literal('CFN_RESOURCE_SCHEMA'),
  v.metadata({ ref: 'ResourceConfigurationSchemaType' }),
)

export type ResourceConfigurationSchemaType = v.InferOutput<
  typeof ResourceConfigurationSchemaTypeSchema
>

export const ResourceDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceId: v.intersect([
        BaseResourceIdSchema,
        v.pipe(v.any(), v.description('A unique resource ID for an evaluation.')),
      ]),
      ResourceType: v.intersect([
        StringWithCharLimit256Schema,
        v.pipe(v.any(), v.description('The type of resource being evaluated.')),
      ]),
      ResourceConfiguration: v.intersect([
        ResourceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource definition to be evaluated as per the resource configuration schema type.',
          ),
        ),
      ]),
      ResourceConfigurationSchemaType: v.optional(
        v.intersect([
          ResourceConfigurationSchemaTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The schema type of the resource configuration.</p> <note> <p>You can find the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-schema.html">Resource type schema</a>, or <code>CFN_RESOURCE_SCHEMA</code>, in "<i>Amazon Web Services public extensions</i>" within the CloudFormation registry or with the following CLI commmand: <code>aws cloudformation describe-type --type-name "AWS::S3::Bucket" --type RESOURCE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry.html#registry-view">Managing extensions through the CloudFormation registry</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the CloudFormation User Guide.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Returns information about the resource being evaluated.'),
  ),
  v.metadata({ ref: 'ResourceDetails' }),
)

export type ResourceDetails = v.InferOutput<typeof ResourceDetailsSchema>

export const GetResourceEvaluationSummaryResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourceEvaluationId: v.intersect([
        ResourceEvaluationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique <code>ResourceEvaluationId</code> of Amazon Web Services resource execution for which you want to retrieve the evaluation summary.',
          ),
        ),
      ]),
      EvaluationMode: v.intersect([
        EvaluationModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists results of the mode that you requested to retrieve the resource evaluation summary. The valid values are Detective or Proactive.',
          ),
        ),
      ]),
      EvaluationStatus: v.intersect([
        EvaluationStatusSchema,
        v.pipe(v.any(), v.description('Returns an <code>EvaluationStatus</code> object.')),
      ]),
      EvaluationStartTimestamp: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The start timestamp when Config rule starts evaluating compliance for the provided resource details.',
          ),
        ),
      ]),
      Compliance: v.intersect([
        ComplianceTypeSchema,
        v.pipe(v.any(), v.description('The compliance status of the resource evaluation summary.')),
      ]),
      EvaluationContext: v.intersect([
        EvaluationContextSchema,
        v.pipe(v.any(), v.description('Returns an <code>EvaluationContext</code> object.')),
      ]),
      ResourceDetails: v.intersect([
        ResourceDetailsSchema,
        v.pipe(v.any(), v.description('Returns a <code>ResourceDetails</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourceEvaluationSummaryResponse' }),
)

export type GetResourceEvaluationSummaryResponse = v.InferOutput<
  typeof GetResourceEvaluationSummaryResponseSchema
>

export const GetResourceEvaluationSummaryRequestSchema = v.pipe(
  v.object({
    ResourceEvaluationId: v.intersect([
      ResourceEvaluationIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique <code>ResourceEvaluationId</code> of Amazon Web Services resource execution for which you want to retrieve the evaluation summary.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetResourceEvaluationSummaryRequest' }),
)

export type GetResourceEvaluationSummaryRequest = v.InferOutput<
  typeof GetResourceEvaluationSummaryRequestSchema
>

export const QueryIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S+$/), v.minCodePoints(1), v.maxCodePoints(36)),
  v.metadata({ ref: 'QueryId' }),
)

export type QueryId = v.InferOutput<typeof QueryIdSchema>

export const QueryArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:aws[a-z\-]*:config:[a-z\-\d]+:\d+:stored-query\/[a-zA-Z0-9-_]+\/query-[a-zA-Z\d-_\/]+$/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(500),
  ),
  v.metadata({ ref: 'QueryArn' }),
)

export type QueryArn = v.InferOutput<typeof QueryArnSchema>

export const QueryDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'QueryDescription' }),
)

export type QueryDescription = v.InferOutput<typeof QueryDescriptionSchema>

export const QueryExpressionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'QueryExpression' }),
)

export type QueryExpression = v.InferOutput<typeof QueryExpressionSchema>

export const StoredQuerySchema = v.pipe(
  v.pipe(
    v.object({
      QueryId: v.optional(
        v.intersect([QueryIdSchema, v.pipe(v.any(), v.description('The ID of the query.'))]),
      ),
      QueryArn: v.optional(
        v.intersect([
          QueryArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'Amazon Resource Name (ARN) of the query. For example, arn:partition:service:region:account-id:resource-type/resource-name/resource-id.',
            ),
          ),
        ]),
      ),
      QueryName: v.intersect([
        QueryNameSchema,
        v.pipe(v.any(), v.description('The name of the query.')),
      ]),
      Description: v.optional(
        v.intersect([
          QueryDescriptionSchema,
          v.pipe(v.any(), v.description('A unique description for the query.')),
        ]),
      ),
      Expression: v.optional(
        v.intersect([
          QueryExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              "The expression of the query. For example, <code>SELECT resourceId, resourceType, supplementaryConfiguration.BucketVersioningConfiguration.status WHERE resourceType = 'AWS::S3::Bucket' AND supplementaryConfiguration.BucketVersioningConfiguration.status = 'Off'.</code> ",
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides the details of a stored query.'),
  ),
  v.metadata({ ref: 'StoredQuery' }),
)

export type StoredQuery = v.InferOutput<typeof StoredQuerySchema>

export const GetStoredQueryResponseSchema = v.pipe(
  v.partial(
    v.object({
      StoredQuery: v.intersect([
        StoredQuerySchema,
        v.pipe(v.any(), v.description('Returns a <code>StoredQuery</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetStoredQueryResponse' }),
)

export type GetStoredQueryResponse = v.InferOutput<typeof GetStoredQueryResponseSchema>

export const GetStoredQueryRequestSchema = v.pipe(
  v.object({
    QueryName: v.intersect([
      QueryNameSchema,
      v.pipe(v.any(), v.description('The name of the query.')),
    ]),
  }),
  v.metadata({ ref: 'GetStoredQueryRequest' }),
)

export type GetStoredQueryRequest = v.InferOutput<typeof GetStoredQueryRequestSchema>

export const DiscoveredResourceIdentifierListSchema = v.pipe(
  v.array(AggregateResourceIdentifierSchema),
  v.metadata({ ref: 'DiscoveredResourceIdentifierList' }),
)

export type DiscoveredResourceIdentifierList = v.InferOutput<
  typeof DiscoveredResourceIdentifierListSchema
>

export const ListAggregateDiscoveredResourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourceIdentifiers: v.intersect([
        DiscoveredResourceIdentifierListSchema,
        v.pipe(
          v.any(),
          v.description('Returns a list of <code>ResourceIdentifiers</code> objects.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAggregateDiscoveredResourcesResponse' }),
)

export type ListAggregateDiscoveredResourcesResponse = v.InferOutput<
  typeof ListAggregateDiscoveredResourcesResponseSchema
>

export const ResourceFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The 12-digit source account ID.')),
        ]),
        ResourceId: v.intersect([
          ResourceIdSchema,
          v.pipe(v.any(), v.description('The ID of the resource.')),
        ]),
        ResourceName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The name of the resource.')),
        ]),
        Region: v.intersect([
          AwsRegionSchema,
          v.pipe(v.any(), v.description('The source region.')),
        ]),
      }),
    ),
    v.description(
      'Filters the results by resource account ID, region, resource ID, and resource name.',
    ),
  ),
  v.metadata({ ref: 'ResourceFilters' }),
)

export type ResourceFilters = v.InferOutput<typeof ResourceFiltersSchema>

export const ListAggregateDiscoveredResourcesRequestSchema = v.pipe(
  v.object({
    ConfigurationAggregatorName: v.intersect([
      ConfigurationAggregatorNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration aggregator. ')),
    ]),
    ResourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of resources that you want Config to list in the response.'),
      ),
    ]),
    Filters: v.optional(
      v.intersect([
        ResourceFiltersSchema,
        v.pipe(
          v.any(),
          v.description('Filters the results based on the <code>ResourceFilters</code> object.'),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of resource identifiers returned on each page. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAggregateDiscoveredResourcesRequest' }),
)

export type ListAggregateDiscoveredResourcesRequest = v.InferOutput<
  typeof ListAggregateDiscoveredResourcesRequestSchema
>

export const ComplianceScoreSchema = v.pipe(v.string(), v.metadata({ ref: 'ComplianceScore' }))

export type ComplianceScore = v.InferOutput<typeof ComplianceScoreSchema>

export const LastUpdatedTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastUpdatedTime' }),
)

export type LastUpdatedTime = v.InferOutput<typeof LastUpdatedTimeSchema>

export const ConformancePackComplianceScoreSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Score: v.intersect([
          ComplianceScoreSchema,
          v.pipe(
            v.any(),
            v.description(
              'Compliance score for the conformance pack. Conformance packs with no evaluation results will have a compliance score of <code>INSUFFICIENT_DATA</code>.',
            ),
          ),
        ]),
        ConformancePackName: v.intersect([
          ConformancePackNameSchema,
          v.pipe(v.any(), v.description('The name of the conformance pack.')),
        ]),
        LastUpdatedTime: v.intersect([
          LastUpdatedTimeSchema,
          v.pipe(
            v.any(),
            v.description('The time that the conformance pack compliance score was last updated.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A compliance score is the percentage of the number of compliant rule-resource combinations in a conformance pack compared to the number of total possible rule-resource combinations in the conformance pack. This metric provides you with a high-level view of the compliance state of your conformance packs. You can use it to identify, investigate, and understand the level of compliance in your conformance packs.',
    ),
  ),
  v.metadata({ ref: 'ConformancePackComplianceScore' }),
)

export type ConformancePackComplianceScore = v.InferOutput<
  typeof ConformancePackComplianceScoreSchema
>

export const ConformancePackComplianceScoresSchema = v.pipe(
  v.array(ConformancePackComplianceScoreSchema),
  v.metadata({ ref: 'ConformancePackComplianceScores' }),
)

export type ConformancePackComplianceScores = v.InferOutput<
  typeof ConformancePackComplianceScoresSchema
>

export const ListConformancePackComplianceScoresResponseSchema = v.pipe(
  v.object({
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string that you can use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    ),
    ConformancePackComplianceScores: v.intersect([
      ConformancePackComplianceScoresSchema,
      v.pipe(
        v.any(),
        v.description('A list of <code>ConformancePackComplianceScore</code> objects.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListConformancePackComplianceScoresResponse' }),
)

export type ListConformancePackComplianceScoresResponse = v.InferOutput<
  typeof ListConformancePackComplianceScoresResponseSchema
>

export const ConformancePackNameFilterSchema = v.pipe(
  v.pipe(v.array(ConformancePackNameSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'ConformancePackNameFilter' }),
)

export type ConformancePackNameFilter = v.InferOutput<typeof ConformancePackNameFilterSchema>

export const ConformancePackComplianceScoresFiltersSchema = v.pipe(
  v.pipe(
    v.object({
      ConformancePackNames: v.intersect([
        ConformancePackNameFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of the conformance packs whose compliance scores you want to include in the conformance pack compliance score result set. You can include up to 25 conformance packs in the <code>ConformancePackNames</code> array of strings, each with a character limit of 256 characters for the conformance pack name.',
          ),
        ),
      ]),
    }),
    v.description(
      'A list of filters to apply to the conformance pack compliance score result set. ',
    ),
  ),
  v.metadata({ ref: 'ConformancePackComplianceScoresFilters' }),
)

export type ConformancePackComplianceScoresFilters = v.InferOutput<
  typeof ConformancePackComplianceScoresFiltersSchema
>

export const SortOrderSchema = v.pipe(
  v.picklist(['ASCENDING', 'DESCENDING']),
  v.metadata({ ref: 'SortOrder' }),
)

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const SortBySchema = v.pipe(v.literal('SCORE'), v.metadata({ ref: 'SortBy' }))

export type SortBy = v.InferOutput<typeof SortBySchema>

export const ListConformancePackComplianceScoresRequestSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        ConformancePackComplianceScoresFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the results based on the <code>ConformancePackComplianceScoresFilters</code>.',
          ),
        ),
      ]),
      SortOrder: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines the order in which conformance pack compliance scores are sorted. Either in ascending or descending order.</p> <p>By default, conformance pack compliance scores are sorted in alphabetical order by name of the conformance pack. Conformance pack compliance scores are sorted in reverse alphabetical order if you enter <code>DESCENDING</code>.</p> <p>You can sort conformance pack compliance scores by the numerical value of the compliance score by entering <code>SCORE</code> in the <code>SortBy</code> action. When compliance scores are sorted by <code>SCORE</code>, conformance packs with a compliance score of <code>INSUFFICIENT_DATA</code> will be last when sorting by ascending order and first when sorting by descending order.</p>',
          ),
        ),
      ]),
      SortBy: v.intersect([
        SortBySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Sorts your conformance pack compliance scores in either ascending or descending order, depending on <code>SortOrder</code>.</p> <p>By default, conformance pack compliance scores are sorted in alphabetical order by name of the conformance pack. Enter <code>SCORE</code>, to sort conformance pack compliance scores by the numerical value of the compliance score.</p>',
          ),
        ),
      ]),
      Limit: v.intersect([
        PageSizeLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of conformance pack compliance scores returned on each page.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string in a prior request that you can use to get the paginated response for the next set of conformance pack compliance scores.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListConformancePackComplianceScoresRequest' }),
)

export type ListConformancePackComplianceScoresRequest = v.InferOutput<
  typeof ListConformancePackComplianceScoresRequestSchema
>

export const ResourceDeletionTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ResourceDeletionTime' }),
)

export type ResourceDeletionTime = v.InferOutput<typeof ResourceDeletionTimeSchema>

export const ResourceIdentifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(v.any(), v.description('The type of resource.')),
        ]),
        resourceId: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the resource (for example, <code>sg-xxxxxx</code>).'),
          ),
        ]),
        resourceName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The custom name of the resource (if available).')),
        ]),
        resourceDeletionTime: v.intersect([
          ResourceDeletionTimeSchema,
          v.pipe(v.any(), v.description('The time that the resource was deleted.')),
        ]),
      }),
    ),
    v.description(
      'The details that identify a resource that is discovered by Config, including the resource type, ID, and (if available) the custom resource name.',
    ),
  ),
  v.metadata({ ref: 'ResourceIdentifier' }),
)

export type ResourceIdentifier = v.InferOutput<typeof ResourceIdentifierSchema>

export const ResourceIdentifierListSchema = v.pipe(
  v.array(ResourceIdentifierSchema),
  v.metadata({ ref: 'ResourceIdentifierList' }),
)

export type ResourceIdentifierList = v.InferOutput<typeof ResourceIdentifierListSchema>

export const ListDiscoveredResourcesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceIdentifiers: v.intersect([
          ResourceIdentifierListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The details that identify a resource that is discovered by Config, including the resource type, ID, and (if available) the custom resource name.',
            ),
          ),
        ]),
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The string that you use in a subsequent request to get the next page of results in a paginated response.',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'ListDiscoveredResourcesResponse' }),
)

export type ListDiscoveredResourcesResponse = v.InferOutput<
  typeof ListDiscoveredResourcesResponseSchema
>

export const ResourceIdListSchema = v.pipe(
  v.array(ResourceIdSchema),
  v.metadata({ ref: 'ResourceIdList' }),
)

export type ResourceIdList = v.InferOutput<typeof ResourceIdListSchema>

export const ListDiscoveredResourcesRequestSchema = v.pipe(
  v.pipe(
    v.object({
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of resources that you want Config to list in the response.'),
        ),
      ]),
      resourceIds: v.optional(
        v.intersect([
          ResourceIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IDs of only those resources that you want Config to list in the response. If you do not specify this parameter, Config lists all resources of the specified type that it has discovered. You can list a minimum of 1 resourceID and a maximum of 20 resourceIds.',
            ),
          ),
        ]),
      ),
      resourceName: v.optional(
        v.intersect([
          ResourceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The custom name of only those resources that you want Config to list in the response. If you do not specify this parameter, Config lists all resources of the specified type that it has discovered.',
            ),
          ),
        ]),
      ),
      limit: v.optional(
        v.intersect([
          LimitSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of resource identifiers returned on each page. The default is 100. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
            ),
          ),
        ]),
      ),
      includeDeletedResources: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether Config includes deleted resources in the results. By default, deleted resources are not included.',
            ),
          ),
        ]),
      ),
      nextToken: v.optional(
        v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
            ),
          ),
        ]),
      ),
    }),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'ListDiscoveredResourcesRequest' }),
)

export type ListDiscoveredResourcesRequest = v.InferOutput<
  typeof ListDiscoveredResourcesRequestSchema
>

export const ResourceEvaluationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceEvaluationId: v.intersect([
          ResourceEvaluationIdSchema,
          v.pipe(v.any(), v.description('The ResourceEvaluationId of a evaluation.')),
        ]),
        EvaluationMode: v.intersect([
          EvaluationModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The mode of an evaluation. The valid values are Detective or Proactive.',
            ),
          ),
        ]),
        EvaluationStartTimestamp: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The starting time of an execution.')),
        ]),
      }),
    ),
    v.description('Returns details of a resource evaluation.'),
  ),
  v.metadata({ ref: 'ResourceEvaluation' }),
)

export type ResourceEvaluation = v.InferOutput<typeof ResourceEvaluationSchema>

export const ResourceEvaluationsSchema = v.pipe(
  v.array(ResourceEvaluationSchema),
  v.metadata({ ref: 'ResourceEvaluations' }),
)

export type ResourceEvaluations = v.InferOutput<typeof ResourceEvaluationsSchema>

export const ListResourceEvaluationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourceEvaluations: v.intersect([
        ResourceEvaluationsSchema,
        v.pipe(v.any(), v.description('Returns a <code>ResourceEvaluations</code> object.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListResourceEvaluationsResponse' }),
)

export type ListResourceEvaluationsResponse = v.InferOutput<
  typeof ListResourceEvaluationsResponseSchema
>

export const TimeWindowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StartTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The start time of an execution.')),
        ]),
        EndTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The end time of an execution. The end time must be after the start date.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Filters evaluation results based on start and end times.'),
  ),
  v.metadata({ ref: 'TimeWindow' }),
)

export type TimeWindow = v.InferOutput<typeof TimeWindowSchema>

export const ResourceEvaluationFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EvaluationMode: v.intersect([
          EvaluationModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters all resource evaluations results based on an evaluation mode. the valid value for this API is <code>Proactive</code>.',
            ),
          ),
        ]),
        TimeWindow: v.intersect([
          TimeWindowSchema,
          v.pipe(v.any(), v.description('Returns a <code>TimeWindow</code> object.')),
        ]),
        EvaluationContextIdentifier: v.intersect([
          EvaluationContextIdentifierSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters evaluations for a given infrastructure deployment. For example: CFN Stack.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Returns details of a resource evaluation based on the selected filter.'),
  ),
  v.metadata({ ref: 'ResourceEvaluationFilters' }),
)

export type ResourceEvaluationFilters = v.InferOutput<typeof ResourceEvaluationFiltersSchema>

export const ListResourceEvaluationsPageItemLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'ListResourceEvaluationsPageItemLimit' }),
)

export type ListResourceEvaluationsPageItemLimit = v.InferOutput<
  typeof ListResourceEvaluationsPageItemLimitSchema
>

export const ListResourceEvaluationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        ResourceEvaluationFiltersSchema,
        v.pipe(v.any(), v.description('Returns a <code>ResourceEvaluationFilters</code> object.')),
      ]),
      Limit: v.intersect([
        ListResourceEvaluationsPageItemLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of evaluations returned on each page. The default is 10. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListResourceEvaluationsRequest' }),
)

export type ListResourceEvaluationsRequest = v.InferOutput<
  typeof ListResourceEvaluationsRequestSchema
>

export const StoredQueryMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      QueryId: v.intersect([
        QueryIdSchema,
        v.pipe(v.any(), v.description('The ID of the query. ')),
      ]),
      QueryArn: v.intersect([
        QueryArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Resource Name (ARN) of the query. For example, arn:partition:service:region:account-id:resource-type/resource-name/resource-id.',
          ),
        ),
      ]),
      QueryName: v.intersect([
        QueryNameSchema,
        v.pipe(v.any(), v.description('The name of the query.')),
      ]),
      Description: v.optional(
        v.intersect([
          QueryDescriptionSchema,
          v.pipe(v.any(), v.description('A unique description for the query.')),
        ]),
      ),
    }),
    v.description('Returns details of a specific query. '),
  ),
  v.metadata({ ref: 'StoredQueryMetadata' }),
)

export type StoredQueryMetadata = v.InferOutput<typeof StoredQueryMetadataSchema>

export const StoredQueryMetadataListSchema = v.pipe(
  v.array(StoredQueryMetadataSchema),
  v.metadata({ ref: 'StoredQueryMetadataList' }),
)

export type StoredQueryMetadataList = v.InferOutput<typeof StoredQueryMetadataListSchema>

export const ListStoredQueriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      StoredQueryMetadata: v.intersect([
        StoredQueryMetadataListSchema,
        v.pipe(v.any(), v.description('A list of <code>StoredQueryMetadata</code> objects.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>. ",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListStoredQueriesResponse' }),
)

export type ListStoredQueriesResponse = v.InferOutput<typeof ListStoredQueriesResponseSchema>

export const ListStoredQueriesRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The nextToken string returned in a previous request that you use to request the next page of results in a paginated response.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of results to be returned with a single call.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListStoredQueriesRequest' }),
)

export type ListStoredQueriesRequest = v.InferOutput<typeof ListStoredQueriesRequestSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          TagKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values.',
            ),
          ),
        ]),
        Value: v.intersect([
          TagValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key).',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The tags for the resource. The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags for the resource.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'AmazonResourceName' }),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the supported resources are <code>ConfigRule</code>, <code>ConfigurationAggregator</code> and <code>AggregatorAuthorization</code>.',
        ),
      ),
    ]),
    Limit: v.optional(
      v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of tags returned on each page. The limit maximum is 50. You cannot specify a number greater than 50. If you specify 0, Config uses the default. ',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutAggregationAuthorizationResponseSchema = v.pipe(
  v.partial(
    v.object({
      AggregationAuthorization: v.intersect([
        AggregationAuthorizationSchema,
        v.pipe(v.any(), v.description('Returns an AggregationAuthorization object. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutAggregationAuthorizationResponse' }),
)

export type PutAggregationAuthorizationResponse = v.InferOutput<
  typeof PutAggregationAuthorizationResponseSchema
>

export const TagsListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'TagsList' }),
)

export type TagsList = v.InferOutput<typeof TagsListSchema>

export const PutAggregationAuthorizationRequestSchema = v.pipe(
  v.object({
    AuthorizedAccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description('The 12-digit account ID of the account authorized to aggregate data.'),
      ),
    ]),
    AuthorizedAwsRegion: v.intersect([
      AwsRegionSchema,
      v.pipe(v.any(), v.description('The region authorized to collect aggregated data.')),
    ]),
    Tags: v.optional(
      v.intersect([TagsListSchema, v.pipe(v.any(), v.description('An array of tag object.'))]),
    ),
  }),
  v.metadata({ ref: 'PutAggregationAuthorizationRequest' }),
)

export type PutAggregationAuthorizationRequest = v.InferOutput<
  typeof PutAggregationAuthorizationRequestSchema
>

export const PutConfigRuleRequestSchema = v.pipe(
  v.object({
    ConfigRule: v.intersect([
      ConfigRuleSchema,
      v.pipe(v.any(), v.description('The rule that you want to add to your account.')),
    ]),
    Tags: v.optional(
      v.intersect([TagsListSchema, v.pipe(v.any(), v.description('An array of tag object.'))]),
    ),
  }),
  v.metadata({ ref: 'PutConfigRuleRequest' }),
)

export type PutConfigRuleRequest = v.InferOutput<typeof PutConfigRuleRequestSchema>

export const MaxNumberOfConfigRulesExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaxNumberOfConfigRulesExceededException' }),
)

export type MaxNumberOfConfigRulesExceededException = v.InferOutput<
  typeof MaxNumberOfConfigRulesExceededExceptionSchema
>

export const PutConfigurationAggregatorResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConfigurationAggregator: v.intersect([
        ConfigurationAggregatorSchema,
        v.pipe(v.any(), v.description('Returns a ConfigurationAggregator object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutConfigurationAggregatorResponse' }),
)

export type PutConfigurationAggregatorResponse = v.InferOutput<
  typeof PutConfigurationAggregatorResponseSchema
>

export const PutConfigurationAggregatorRequestSchema = v.pipe(
  v.object({
    ConfigurationAggregatorName: v.intersect([
      ConfigurationAggregatorNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
    ]),
    AccountAggregationSources: v.optional(
      v.intersect([
        AccountAggregationSourceListSchema,
        v.pipe(v.any(), v.description('A list of AccountAggregationSource object. ')),
      ]),
    ),
    OrganizationAggregationSource: v.optional(
      v.intersect([
        OrganizationAggregationSourceSchema,
        v.pipe(v.any(), v.description('An OrganizationAggregationSource object.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([TagsListSchema, v.pipe(v.any(), v.description('An array of tag object.'))]),
    ),
  }),
  v.metadata({ ref: 'PutConfigurationAggregatorRequest' }),
)

export type PutConfigurationAggregatorRequest = v.InferOutput<
  typeof PutConfigurationAggregatorRequestSchema
>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const InvalidRoleExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRoleException' }),
)

export type InvalidRoleException = v.InferOutput<typeof InvalidRoleExceptionSchema>

export const NoAvailableOrganizationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoAvailableOrganizationException' }),
)

export type NoAvailableOrganizationException = v.InferOutput<
  typeof NoAvailableOrganizationExceptionSchema
>

export const OrganizationAllFeaturesNotEnabledExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OrganizationAllFeaturesNotEnabledException' }),
)

export type OrganizationAllFeaturesNotEnabledException = v.InferOutput<
  typeof OrganizationAllFeaturesNotEnabledExceptionSchema
>

export const PutConfigurationRecorderRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ConfigurationRecorder: v.intersect([
        ConfigurationRecorderSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration recorder object that records each configuration change made to the resources.',
          ),
        ),
      ]),
    }),
    v.description('The input for the <a>PutConfigurationRecorder</a> action.'),
  ),
  v.metadata({ ref: 'PutConfigurationRecorderRequest' }),
)

export type PutConfigurationRecorderRequest = v.InferOutput<
  typeof PutConfigurationRecorderRequestSchema
>

export const MaxNumberOfConfigurationRecordersExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaxNumberOfConfigurationRecordersExceededException' }),
)

export type MaxNumberOfConfigurationRecordersExceededException = v.InferOutput<
  typeof MaxNumberOfConfigurationRecordersExceededExceptionSchema
>

export const InvalidConfigurationRecorderNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidConfigurationRecorderNameException' }),
)

export type InvalidConfigurationRecorderNameException = v.InferOutput<
  typeof InvalidConfigurationRecorderNameExceptionSchema
>

export const InvalidRecordingGroupExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRecordingGroupException' }),
)

export type InvalidRecordingGroupException = v.InferOutput<
  typeof InvalidRecordingGroupExceptionSchema
>

export const PutConformancePackResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConformancePackArn: v.intersect([
        ConformancePackArnSchema,
        v.pipe(v.any(), v.description('ARN of the conformance pack.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutConformancePackResponse' }),
)

export type PutConformancePackResponse = v.InferOutput<typeof PutConformancePackResponseSchema>

export const TemplateS3UriSchema = v.pipe(
  v.pipe(v.string(), v.regex(/s3:\/\/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'TemplateS3Uri' }),
)

export type TemplateS3Uri = v.InferOutput<typeof TemplateS3UriSchema>

export const TemplateBodySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(51200)),
  v.metadata({ ref: 'TemplateBody' }),
)

export type TemplateBody = v.InferOutput<typeof TemplateBodySchema>

export const PutConformancePackRequestSchema = v.pipe(
  v.object({
    ConformancePackName: v.intersect([
      ConformancePackNameSchema,
      v.pipe(v.any(), v.description('The unique name of the conformance pack you want to deploy.')),
    ]),
    TemplateS3Uri: v.optional(
      v.intersect([
        TemplateS3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The location of the file containing the template body (<code>s3://bucketname/prefix</code>). The uri must point to a conformance pack template (max size: 300 KB) that is located in an Amazon S3 bucket in the same Region as the conformance pack. </p> <note> <p>You must have access to read Amazon S3 bucket.</p> </note>',
          ),
        ),
      ]),
    ),
    TemplateBody: v.optional(
      v.intersect([
        TemplateBodySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A string containing the full conformance pack template body. The structure containing the template body has a minimum length of 1 byte and a maximum length of 51,200 bytes.</p> <note> <p>You can use a YAML template with two resource types: Config rule (<code>AWS::Config::ConfigRule</code>) and remediation action (<code>AWS::Config::RemediationConfiguration</code>).</p> </note>',
          ),
        ),
      ]),
    ),
    DeliveryS3Bucket: v.optional(
      v.intersect([
        DeliveryS3BucketSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the Amazon S3 bucket where Config stores conformance pack templates.</p> <note> <p>This field is optional.</p> </note>',
          ),
        ),
      ]),
    ),
    DeliveryS3KeyPrefix: v.optional(
      v.intersect([
        DeliveryS3KeyPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The prefix for the Amazon S3 bucket. </p> <note> <p>This field is optional.</p> </note>',
          ),
        ),
      ]),
    ),
    ConformancePackInputParameters: v.optional(
      v.intersect([
        ConformancePackInputParametersSchema,
        v.pipe(
          v.any(),
          v.description('A list of <code>ConformancePackInputParameter</code> objects.'),
        ),
      ]),
    ),
    TemplateSSMDocumentDetails: v.optional(
      v.intersect([
        TemplateSSMDocumentDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object of type <code>TemplateSSMDocumentDetails</code>, which contains the name or the Amazon Resource Name (ARN) of the Amazon Web Services Systems Manager document (SSM document) and the version of the SSM document that is used to create a conformance pack.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutConformancePackRequest' }),
)

export type PutConformancePackRequest = v.InferOutput<typeof PutConformancePackRequestSchema>

export const ConformancePackTemplateValidationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConformancePackTemplateValidationException' }),
)

export type ConformancePackTemplateValidationException = v.InferOutput<
  typeof ConformancePackTemplateValidationExceptionSchema
>

export const MaxNumberOfConformancePacksExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaxNumberOfConformancePacksExceededException' }),
)

export type MaxNumberOfConformancePacksExceededException = v.InferOutput<
  typeof MaxNumberOfConformancePacksExceededExceptionSchema
>

export const PutDeliveryChannelRequestSchema = v.pipe(
  v.pipe(
    v.object({
      DeliveryChannel: v.intersect([
        DeliveryChannelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration delivery channel object that delivers the configuration information to an Amazon S3 bucket and to an Amazon SNS topic.',
          ),
        ),
      ]),
    }),
    v.description('The input for the <a>PutDeliveryChannel</a> action.'),
  ),
  v.metadata({ ref: 'PutDeliveryChannelRequest' }),
)

export type PutDeliveryChannelRequest = v.InferOutput<typeof PutDeliveryChannelRequestSchema>

export const MaxNumberOfDeliveryChannelsExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaxNumberOfDeliveryChannelsExceededException' }),
)

export type MaxNumberOfDeliveryChannelsExceededException = v.InferOutput<
  typeof MaxNumberOfDeliveryChannelsExceededExceptionSchema
>

export const InvalidDeliveryChannelNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDeliveryChannelNameException' }),
)

export type InvalidDeliveryChannelNameException = v.InferOutput<
  typeof InvalidDeliveryChannelNameExceptionSchema
>

export const NoSuchBucketExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchBucketException' }),
)

export type NoSuchBucketException = v.InferOutput<typeof NoSuchBucketExceptionSchema>

export const InvalidS3KeyPrefixExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidS3KeyPrefixException' }),
)

export type InvalidS3KeyPrefixException = v.InferOutput<typeof InvalidS3KeyPrefixExceptionSchema>

export const InvalidS3KmsKeyArnExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidS3KmsKeyArnException' }),
)

export type InvalidS3KmsKeyArnException = v.InferOutput<typeof InvalidS3KmsKeyArnExceptionSchema>

export const InvalidSNSTopicARNExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSNSTopicARNException' }),
)

export type InvalidSNSTopicARNException = v.InferOutput<typeof InvalidSNSTopicARNExceptionSchema>

export const InsufficientDeliveryPolicyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InsufficientDeliveryPolicyException' }),
)

export type InsufficientDeliveryPolicyException = v.InferOutput<
  typeof InsufficientDeliveryPolicyExceptionSchema
>

export const OrderingTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'OrderingTimestamp' }),
)

export type OrderingTimestamp = v.InferOutput<typeof OrderingTimestampSchema>

export const EvaluationSchema = v.pipe(
  v.pipe(
    v.object({
      ComplianceResourceType: v.intersect([
        StringWithCharLimit256Schema,
        v.pipe(
          v.any(),
          v.description('The type of Amazon Web Services resource that was evaluated.'),
        ),
      ]),
      ComplianceResourceId: v.intersect([
        BaseResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon Web Services resource that was evaluated.'),
        ),
      ]),
      ComplianceType: v.intersect([
        ComplianceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the Amazon Web Services resource complies with the Config rule that it was evaluated against.</p> <p>For the <code>Evaluation</code> data type, Config supports only the <code>COMPLIANT</code>, <code>NON_COMPLIANT</code>, and <code>NOT_APPLICABLE</code> values. Config does not support the <code>INSUFFICIENT_DATA</code> value for this data type.</p> <p>Similarly, Config does not accept <code>INSUFFICIENT_DATA</code> as the value for <code>ComplianceType</code> from a <code>PutEvaluations</code> request. For example, an Lambda function for a custom Config rule cannot pass an <code>INSUFFICIENT_DATA</code> value to Config.</p>',
          ),
        ),
      ]),
      Annotation: v.optional(
        v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description(
              'Supplementary information about how the evaluation determined the compliance.',
            ),
          ),
        ]),
      ),
      OrderingTimestamp: v.intersect([
        OrderingTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time of the event in Config that triggered the evaluation. For event-based evaluations, the time indicates when Config created the configuration item that triggered the evaluation. For periodic evaluations, the time indicates when Config triggered the evaluation at the frequency that you specified (for example, every 24 hours).',
          ),
        ),
      ]),
    }),
    v.description(
      'Identifies an Amazon Web Services resource and indicates whether it complies with the Config rule that it was evaluated against.',
    ),
  ),
  v.metadata({ ref: 'Evaluation' }),
)

export type Evaluation = v.InferOutput<typeof EvaluationSchema>

export const EvaluationsSchema = v.pipe(
  v.pipe(v.array(EvaluationSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'Evaluations' }),
)

export type Evaluations = v.InferOutput<typeof EvaluationsSchema>

export const PutEvaluationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FailedEvaluations: v.intersect([
          EvaluationsSchema,
          v.pipe(
            v.any(),
            v.description('Requests that failed because of a client or server error.'),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'PutEvaluationsResponse' }),
)

export type PutEvaluationsResponse = v.InferOutput<typeof PutEvaluationsResponseSchema>

export const PutEvaluationsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Evaluations: v.optional(
        v.intersect([
          EvaluationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The assessments that the Lambda function performs. Each evaluation identifies an Amazon Web Services resource and indicates whether it complies with the Config rule that invokes the Lambda function.',
            ),
          ),
        ]),
      ),
      ResultToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An encrypted token that associates an evaluation with an Config rule. Identifies the rule and the event that triggered the evaluation.',
          ),
        ),
      ]),
      TestMode: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Use this parameter to specify a test run for <code>PutEvaluations</code>. You can verify whether your Lambda function will deliver evaluation results to Config. No updates occur to your existing evaluations, and evaluation results are not sent to Config.</p> <note> <p>When <code>TestMode</code> is <code>true</code>, <code>PutEvaluations</code> doesn't require a valid value for the <code>ResultToken</code> parameter, but the value cannot be null.</p> </note>",
            ),
          ),
        ]),
      ),
    }),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'PutEvaluationsRequest' }),
)

export type PutEvaluationsRequest = v.InferOutput<typeof PutEvaluationsRequestSchema>

export const InvalidResultTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidResultTokenException' }),
)

export type InvalidResultTokenException = v.InferOutput<typeof InvalidResultTokenExceptionSchema>

export const PutExternalEvaluationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutExternalEvaluationResponse' }),
)

export type PutExternalEvaluationResponse = v.InferOutput<
  typeof PutExternalEvaluationResponseSchema
>

export const ExternalEvaluationSchema = v.pipe(
  v.pipe(
    v.object({
      ComplianceResourceType: v.intersect([
        StringWithCharLimit256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The evaluated compliance resource type. Config accepts <code>AWS::::Account</code> resource type.',
          ),
        ),
      ]),
      ComplianceResourceId: v.intersect([
        BaseResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The evaluated compliance resource ID. Config accepts only Amazon Web Services account ID.',
          ),
        ),
      ]),
      ComplianceType: v.intersect([
        ComplianceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The compliance of the Amazon Web Services resource. The valid values are <code>COMPLIANT, NON_COMPLIANT, </code> and <code>NOT_APPLICABLE</code>.',
          ),
        ),
      ]),
      Annotation: v.optional(
        v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description(
              'Supplementary information about the reason of compliance. For example, this task was completed on a specific date.',
            ),
          ),
        ]),
      ),
      OrderingTimestamp: v.intersect([
        OrderingTimestampSchema,
        v.pipe(v.any(), v.description('The time when the compliance was recorded. ')),
      ]),
    }),
    v.description(
      'Identifies an Amazon Web Services resource and indicates whether it complies with the Config rule that it was evaluated against.',
    ),
  ),
  v.metadata({ ref: 'ExternalEvaluation' }),
)

export type ExternalEvaluation = v.InferOutput<typeof ExternalEvaluationSchema>

export const PutExternalEvaluationRequestSchema = v.pipe(
  v.object({
    ConfigRuleName: v.intersect([
      ConfigRuleNameSchema,
      v.pipe(v.any(), v.description('The name of the Config rule.')),
    ]),
    ExternalEvaluation: v.intersect([
      ExternalEvaluationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An <code>ExternalEvaluation</code> object that provides details about compliance.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutExternalEvaluationRequest' }),
)

export type PutExternalEvaluationRequest = v.InferOutput<typeof PutExternalEvaluationRequestSchema>

export const PutOrganizationConfigRuleResponseSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationConfigRuleArn: v.intersect([
        StringWithCharLimit256Schema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of an organization Config rule.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutOrganizationConfigRuleResponse' }),
)

export type PutOrganizationConfigRuleResponse = v.InferOutput<
  typeof PutOrganizationConfigRuleResponseSchema
>

export const OrganizationCustomPolicyRuleMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      Description: v.optional(
        v.intersect([
          StringWithCharLimit256Min0Schema,
          v.pipe(
            v.any(),
            v.description(
              'The description that you provide for your organization Config Custom Policy rule.',
            ),
          ),
        ]),
      ),
      OrganizationConfigRuleTriggerTypes: v.optional(
        v.intersect([
          OrganizationConfigRuleTriggerTypeNoSNsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of notification that initiates Config to run an evaluation for a rule. For Config Custom Policy rules, Config supports change-initiated notification types:</p> <ul> <li> <p> <code>ConfigurationItemChangeNotification</code> - Initiates an evaluation when Config delivers a configuration item as a result of a resource change.</p> </li> <li> <p> <code>OversizedConfigurationItemChangeNotification</code> - Initiates an evaluation when Config delivers an oversized configuration item. Config may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      InputParameters: v.optional(
        v.intersect([
          StringWithCharLimit2048Schema,
          v.pipe(
            v.any(),
            v.description(
              'A string, in JSON format, that is passed to your organization Config Custom Policy rule.',
            ),
          ),
        ]),
      ),
      MaximumExecutionFrequency: v.optional(
        v.intersect([
          MaximumExecutionFrequencySchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum frequency with which Config runs evaluations for a rule. Your Config Custom Policy rule is triggered when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.',
            ),
          ),
        ]),
      ),
      ResourceTypesScope: v.optional(
        v.intersect([
          ResourceTypesScopeSchema,
          v.pipe(
            v.any(),
            v.description('The type of the Amazon Web Services resource that was evaluated.'),
          ),
        ]),
      ),
      ResourceIdScope: v.optional(
        v.intersect([
          StringWithCharLimit768Schema,
          v.pipe(
            v.any(),
            v.description('The ID of the Amazon Web Services resource that was evaluated.'),
          ),
        ]),
      ),
      TagKeyScope: v.optional(
        v.intersect([
          StringWithCharLimit128Schema,
          v.pipe(
            v.any(),
            v.description(
              'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values.',
            ),
          ),
        ]),
      ),
      TagValueScope: v.optional(
        v.intersect([
          StringWithCharLimit256Schema,
          v.pipe(
            v.any(),
            v.description(
              'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key).',
            ),
          ),
        ]),
      ),
      PolicyRuntime: v.intersect([
        PolicyRuntimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The runtime system for your organization Config Custom Policy rules. Guard is a policy-as-code language that allows you to write policies that are enforced by Config Custom Policy rules. For more information about Guard, see the <a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>.',
          ),
        ),
      ]),
      PolicyText: v.intersect([
        PolicyTextSchema,
        v.pipe(
          v.any(),
          v.description(
            'The policy definition containing the logic for your organization Config Custom Policy rule.',
          ),
        ),
      ]),
      DebugLogDeliveryAccounts: v.optional(
        v.intersect([
          DebugLogDeliveryAccountsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of accounts that you can enable debug logging for your organization Config Custom Policy rule. List is null when debug logging is enabled for all accounts.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "An object that specifies metadata for your organization's Config Custom Policy rule. The metadata includes the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata, such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that initiate Config to evaluate Amazon Web Services resources against a rule.",
    ),
  ),
  v.metadata({ ref: 'OrganizationCustomPolicyRuleMetadata' }),
)

export type OrganizationCustomPolicyRuleMetadata = v.InferOutput<
  typeof OrganizationCustomPolicyRuleMetadataSchema
>

export const PutOrganizationConfigRuleRequestSchema = v.pipe(
  v.object({
    OrganizationConfigRuleName: v.intersect([
      OrganizationConfigRuleNameSchema,
      v.pipe(v.any(), v.description('The name that you assign to an organization Config rule.')),
    ]),
    OrganizationManagedRuleMetadata: v.optional(
      v.intersect([
        OrganizationManagedRuleMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'An <code>OrganizationManagedRuleMetadata</code> object. This object specifies organization managed rule metadata such as resource type and ID of Amazon Web Services resource along with the rule identifier. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
          ),
        ),
      ]),
    ),
    OrganizationCustomRuleMetadata: v.optional(
      v.intersect([
        OrganizationCustomRuleMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'An <code>OrganizationCustomRuleMetadata</code> object. This object specifies organization custom rule metadata such as resource type, resource ID of Amazon Web Services resource, Lambda function ARN, and organization trigger types that trigger Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
          ),
        ),
      ]),
    ),
    ExcludedAccounts: v.optional(
      v.intersect([
        ExcludedAccountsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A comma-separated list of accounts that you want to exclude from an organization Config rule.',
          ),
        ),
      ]),
    ),
    OrganizationCustomPolicyRuleMetadata: v.optional(
      v.intersect([
        OrganizationCustomPolicyRuleMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            "An <code>OrganizationCustomPolicyRuleMetadata</code> object. This object specifies metadata for your organization's Config Custom Policy rule. The metadata includes the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata, such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that initiate Config to evaluate Amazon Web Services resources against a rule.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutOrganizationConfigRuleRequest' }),
)

export type PutOrganizationConfigRuleRequest = v.InferOutput<
  typeof PutOrganizationConfigRuleRequestSchema
>

export const MaxNumberOfOrganizationConfigRulesExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaxNumberOfOrganizationConfigRulesExceededException' }),
)

export type MaxNumberOfOrganizationConfigRulesExceededException = v.InferOutput<
  typeof MaxNumberOfOrganizationConfigRulesExceededExceptionSchema
>

export const PutOrganizationConformancePackResponseSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationConformancePackArn: v.intersect([
        StringWithCharLimit256Schema,
        v.pipe(v.any(), v.description('ARN of the organization conformance pack.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutOrganizationConformancePackResponse' }),
)

export type PutOrganizationConformancePackResponse = v.InferOutput<
  typeof PutOrganizationConformancePackResponseSchema
>

export const PutOrganizationConformancePackRequestSchema = v.pipe(
  v.object({
    OrganizationConformancePackName: v.intersect([
      OrganizationConformancePackNameSchema,
      v.pipe(
        v.any(),
        v.description('Name of the organization conformance pack you want to create.'),
      ),
    ]),
    TemplateS3Uri: v.optional(
      v.intersect([
        TemplateS3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Location of file containing the template body. The uri must point to the conformance pack template (max size: 300 KB).</p> <note> <p>You must have access to read Amazon S3 bucket.</p> </note>',
          ),
        ),
      ]),
    ),
    TemplateBody: v.optional(
      v.intersect([
        TemplateBodySchema,
        v.pipe(
          v.any(),
          v.description(
            'A string containing full conformance pack template body. Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes.',
          ),
        ),
      ]),
    ),
    DeliveryS3Bucket: v.optional(
      v.intersect([
        DeliveryS3BucketSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the Amazon S3 bucket where Config stores conformance pack templates.</p> <note> <p>This field is optional. If used, it must be prefixed with <code>awsconfigconforms</code>.</p> </note>',
          ),
        ),
      ]),
    ),
    DeliveryS3KeyPrefix: v.optional(
      v.intersect([
        DeliveryS3KeyPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The prefix for the Amazon S3 bucket.</p> <note> <p>This field is optional.</p> </note>',
          ),
        ),
      ]),
    ),
    ConformancePackInputParameters: v.optional(
      v.intersect([
        ConformancePackInputParametersSchema,
        v.pipe(
          v.any(),
          v.description('A list of <code>ConformancePackInputParameter</code> objects.'),
        ),
      ]),
    ),
    ExcludedAccounts: v.optional(
      v.intersect([
        ExcludedAccountsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of Amazon Web Services accounts to be excluded from an organization conformance pack while deploying a conformance pack.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutOrganizationConformancePackRequest' }),
)

export type PutOrganizationConformancePackRequest = v.InferOutput<
  typeof PutOrganizationConformancePackRequestSchema
>

export const MaxNumberOfOrganizationConformancePacksExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaxNumberOfOrganizationConformancePacksExceededException' }),
)

export type MaxNumberOfOrganizationConformancePacksExceededException = v.InferOutput<
  typeof MaxNumberOfOrganizationConformancePacksExceededExceptionSchema
>

export const OrganizationConformancePackTemplateValidationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OrganizationConformancePackTemplateValidationException' }),
)

export type OrganizationConformancePackTemplateValidationException = v.InferOutput<
  typeof OrganizationConformancePackTemplateValidationExceptionSchema
>

export const FailedRemediationBatchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FailureMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns a failure message. For example, the resource is already compliant.',
            ),
          ),
        ]),
        FailedItems: v.intersect([
          RemediationConfigurationsSchema,
          v.pipe(v.any(), v.description('Returns remediation configurations of the failed items.')),
        ]),
      }),
    ),
    v.description('List of each of the failed remediations with specific reasons.'),
  ),
  v.metadata({ ref: 'FailedRemediationBatch' }),
)

export type FailedRemediationBatch = v.InferOutput<typeof FailedRemediationBatchSchema>

export const FailedRemediationBatchesSchema = v.pipe(
  v.array(FailedRemediationBatchSchema),
  v.metadata({ ref: 'FailedRemediationBatches' }),
)

export type FailedRemediationBatches = v.InferOutput<typeof FailedRemediationBatchesSchema>

export const PutRemediationConfigurationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      FailedBatches: v.intersect([
        FailedRemediationBatchesSchema,
        v.pipe(v.any(), v.description('Returns a list of failed remediation batch objects.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutRemediationConfigurationsResponse' }),
)

export type PutRemediationConfigurationsResponse = v.InferOutput<
  typeof PutRemediationConfigurationsResponseSchema
>

export const PutRemediationConfigurationsRequestSchema = v.pipe(
  v.object({
    RemediationConfigurations: v.intersect([
      RemediationConfigurationsSchema,
      v.pipe(v.any(), v.description('A list of remediation configuration objects.')),
    ]),
  }),
  v.metadata({ ref: 'PutRemediationConfigurationsRequest' }),
)

export type PutRemediationConfigurationsRequest = v.InferOutput<
  typeof PutRemediationConfigurationsRequestSchema
>

export const FailedRemediationExceptionBatchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FailureMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns a failure message. For example, the auto-remediation has failed.',
            ),
          ),
        ]),
        FailedItems: v.intersect([
          RemediationExceptionsSchema,
          v.pipe(
            v.any(),
            v.description('Returns remediation exception resource key object of the failed items.'),
          ),
        ]),
      }),
    ),
    v.description('List of each of the failed remediation exceptions with specific reasons.'),
  ),
  v.metadata({ ref: 'FailedRemediationExceptionBatch' }),
)

export type FailedRemediationExceptionBatch = v.InferOutput<
  typeof FailedRemediationExceptionBatchSchema
>

export const FailedRemediationExceptionBatchesSchema = v.pipe(
  v.array(FailedRemediationExceptionBatchSchema),
  v.metadata({ ref: 'FailedRemediationExceptionBatches' }),
)

export type FailedRemediationExceptionBatches = v.InferOutput<
  typeof FailedRemediationExceptionBatchesSchema
>

export const PutRemediationExceptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      FailedBatches: v.intersect([
        FailedRemediationExceptionBatchesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a list of failed remediation exceptions batch objects. Each object in the batch consists of a list of failed items and failure messages.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutRemediationExceptionsResponse' }),
)

export type PutRemediationExceptionsResponse = v.InferOutput<
  typeof PutRemediationExceptionsResponseSchema
>

export const PutRemediationExceptionsRequestSchema = v.pipe(
  v.object({
    ConfigRuleName: v.intersect([
      ConfigRuleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Config rule for which you want to create remediation exception.',
        ),
      ),
    ]),
    ResourceKeys: v.intersect([
      RemediationExceptionResourceKeysSchema,
      v.pipe(
        v.any(),
        v.description(
          'An exception list of resource exception keys to be processed with the current request. Config adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource keys. ',
        ),
      ),
    ]),
    Message: v.optional(
      v.intersect([
        StringWithCharLimit1024Schema,
        v.pipe(v.any(), v.description('The message contains an explanation of the exception.')),
      ]),
    ),
    ExpirationTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The exception is automatically deleted after the expiration date.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutRemediationExceptionsRequest' }),
)

export type PutRemediationExceptionsRequest = v.InferOutput<
  typeof PutRemediationExceptionsRequestSchema
>

export const SchemaVersionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Za-z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'SchemaVersionId' }),
)

export type SchemaVersionId = v.InferOutput<typeof SchemaVersionIdSchema>

export const PutResourceConfigRequestSchema = v.pipe(
  v.object({
    ResourceType: v.intersect([
      ResourceTypeStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of the resource. The custom resource type must be registered with CloudFormation. </p> <note> <p>You cannot use the organization names “amzn”, “amazon”, “alexa”, “custom” with custom resource types. It is the first part of the ResourceType up to the first ::.</p> </note>',
        ),
      ),
    ]),
    SchemaVersionId: v.intersect([
      SchemaVersionIdSchema,
      v.pipe(
        v.any(),
        v.description('Version of the schema registered for the ResourceType in CloudFormation.'),
      ),
    ]),
    ResourceId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('Unique identifier of the resource.')),
    ]),
    ResourceName: v.optional(
      v.intersect([ResourceNameSchema, v.pipe(v.any(), v.description('Name of the resource.'))]),
    ),
    Configuration: v.intersect([
      ConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The configuration object of the resource in valid JSON format. It must match the schema registered with CloudFormation.</p> <note> <p>The configuration JSON must not exceed 64 KB.</p> </note>',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Tags associated with the resource.</p> <note> <p>This field is not to be confused with the Amazon Web Services-wide tag feature for Amazon Web Services resources. Tags for <code>PutResourceConfig</code> are tags that you supply for the configuration items of your custom resources.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutResourceConfigRequest' }),
)

export type PutResourceConfigRequest = v.InferOutput<typeof PutResourceConfigRequestSchema>

export const MaxActiveResourcesExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaxActiveResourcesExceededException' }),
)

export type MaxActiveResourcesExceededException = v.InferOutput<
  typeof MaxActiveResourcesExceededExceptionSchema
>

export const PutRetentionConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      RetentionConfiguration: v.intersect([
        RetentionConfigurationSchema,
        v.pipe(v.any(), v.description('Returns a retention configuration object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutRetentionConfigurationResponse' }),
)

export type PutRetentionConfigurationResponse = v.InferOutput<
  typeof PutRetentionConfigurationResponseSchema
>

export const PutRetentionConfigurationRequestSchema = v.pipe(
  v.object({
    RetentionPeriodInDays: v.intersect([
      RetentionPeriodInDaysSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Number of days Config stores your historical information.</p> <note> <p>Currently, only applicable to the configuration item history.</p> </note>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutRetentionConfigurationRequest' }),
)

export type PutRetentionConfigurationRequest = v.InferOutput<
  typeof PutRetentionConfigurationRequestSchema
>

export const MaxNumberOfRetentionConfigurationsExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaxNumberOfRetentionConfigurationsExceededException' }),
)

export type MaxNumberOfRetentionConfigurationsExceededException = v.InferOutput<
  typeof MaxNumberOfRetentionConfigurationsExceededExceptionSchema
>

export const PutStoredQueryResponseSchema = v.pipe(
  v.partial(
    v.object({
      QueryArn: v.intersect([
        QueryArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Resource Name (ARN) of the query. For example, arn:partition:service:region:account-id:resource-type/resource-name/resource-id.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutStoredQueryResponse' }),
)

export type PutStoredQueryResponse = v.InferOutput<typeof PutStoredQueryResponseSchema>

export const PutStoredQueryRequestSchema = v.pipe(
  v.object({
    StoredQuery: v.intersect([
      StoredQuerySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of <code>StoredQuery</code> objects. The mandatory fields are <code>QueryName</code> and <code>Expression</code>.</p> <note> <p>When you are creating a query, you must provide a query name and an expression. When you are updating a query, you must provide a query name but updating the description is optional.</p> </note>',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsListSchema,
        v.pipe(v.any(), v.description('A list of <code>Tags</code> object.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutStoredQueryRequest' }),
)

export type PutStoredQueryRequest = v.InferOutput<typeof PutStoredQueryRequestSchema>

export const TooManyTagsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyTagsException' }),
)

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const ResourceConcurrentModificationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceConcurrentModificationException' }),
)

export type ResourceConcurrentModificationException = v.InferOutput<
  typeof ResourceConcurrentModificationExceptionSchema
>

export const ResultsSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'Results' }))

export type Results = v.InferOutput<typeof ResultsSchema>

export const FieldNameSchema = v.pipe(v.string(), v.metadata({ ref: 'FieldName' }))

export type FieldName = v.InferOutput<typeof FieldNameSchema>

export const FieldInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([FieldNameSchema, v.pipe(v.any(), v.description('Name of the field.'))]),
      }),
    ),
    v.description('Details about the fields such as name of the field.'),
  ),
  v.metadata({ ref: 'FieldInfo' }),
)

export type FieldInfo = v.InferOutput<typeof FieldInfoSchema>

export const FieldInfoListSchema = v.pipe(
  v.array(FieldInfoSchema),
  v.metadata({ ref: 'FieldInfoList' }),
)

export type FieldInfoList = v.InferOutput<typeof FieldInfoListSchema>

export const QueryInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SelectFields: v.intersect([
          FieldInfoListSchema,
          v.pipe(v.any(), v.description('Returns a <code>FieldInfo</code> object.')),
        ]),
      }),
    ),
    v.description('Details about the query.'),
  ),
  v.metadata({ ref: 'QueryInfo' }),
)

export type QueryInfo = v.InferOutput<typeof QueryInfoSchema>

export const SelectAggregateResourceConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      Results: v.intersect([
        ResultsSchema,
        v.pipe(v.any(), v.description('Returns the results for the SQL query.')),
      ]),
      QueryInfo: QueryInfoSchema,
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The nextToken string returned in a previous request that you use to request the next page of results in a paginated response. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SelectAggregateResourceConfigResponse' }),
)

export type SelectAggregateResourceConfigResponse = v.InferOutput<
  typeof SelectAggregateResourceConfigResponseSchema
>

export const ExpressionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'Expression' }),
)

export type Expression = v.InferOutput<typeof ExpressionSchema>

export const SelectAggregateResourceConfigRequestSchema = v.pipe(
  v.object({
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(v.any(), v.description('The SQL query SELECT command. ')),
    ]),
    ConfigurationAggregatorName: v.intersect([
      ConfigurationAggregatorNameSchema,
      v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
    ]),
    Limit: v.optional(
      v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of query results returned on each page. '),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of query results returned on each page. Config also allows the Limit request parameter.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The nextToken string returned in a previous request that you use to request the next page of results in a paginated response. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SelectAggregateResourceConfigRequest' }),
)

export type SelectAggregateResourceConfigRequest = v.InferOutput<
  typeof SelectAggregateResourceConfigRequestSchema
>

export const InvalidExpressionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidExpressionException' }),
)

export type InvalidExpressionException = v.InferOutput<typeof InvalidExpressionExceptionSchema>

export const SelectResourceConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      Results: v.intersect([
        ResultsSchema,
        v.pipe(v.any(), v.description('Returns the results for the SQL query.')),
      ]),
      QueryInfo: v.intersect([
        QueryInfoSchema,
        v.pipe(v.any(), v.description('Returns the <code>QueryInfo</code> object.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SelectResourceConfigResponse' }),
)

export type SelectResourceConfigResponse = v.InferOutput<typeof SelectResourceConfigResponseSchema>

export const SelectResourceConfigRequestSchema = v.pipe(
  v.object({
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(v.any(), v.description('The SQL query <code>SELECT</code> command.')),
    ]),
    Limit: v.optional(
      v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of query results returned on each page. '),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SelectResourceConfigRequest' }),
)

export type SelectResourceConfigRequest = v.InferOutput<typeof SelectResourceConfigRequestSchema>

export const StartConfigRulesEvaluationResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The output when you start the evaluation for the specified Config rule.'),
  ),
  v.metadata({ ref: 'StartConfigRulesEvaluationResponse' }),
)

export type StartConfigRulesEvaluationResponse = v.InferOutput<
  typeof StartConfigRulesEvaluationResponseSchema
>

export const ReevaluateConfigRuleNamesSchema = v.pipe(
  v.pipe(v.array(ConfigRuleNameSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'ReevaluateConfigRuleNames' }),
)

export type ReevaluateConfigRuleNames = v.InferOutput<typeof ReevaluateConfigRuleNamesSchema>

export const StartConfigRulesEvaluationRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigRuleNames: v.intersect([
          ReevaluateConfigRuleNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of names of Config rules that you want to run evaluations for.',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'StartConfigRulesEvaluationRequest' }),
)

export type StartConfigRulesEvaluationRequest = v.InferOutput<
  typeof StartConfigRulesEvaluationRequestSchema
>

export const StartConfigurationRecorderRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ConfigurationRecorderName: v.intersect([
        RecorderNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the recorder object that records each configuration change made to the resources.',
          ),
        ),
      ]),
    }),
    v.description('The input for the <a>StartConfigurationRecorder</a> action.'),
  ),
  v.metadata({ ref: 'StartConfigurationRecorderRequest' }),
)

export type StartConfigurationRecorderRequest = v.InferOutput<
  typeof StartConfigurationRecorderRequestSchema
>

export const NoAvailableDeliveryChannelExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoAvailableDeliveryChannelException' }),
)

export type NoAvailableDeliveryChannelException = v.InferOutput<
  typeof NoAvailableDeliveryChannelExceptionSchema
>

export const StartRemediationExecutionResponseSchema = v.pipe(
  v.partial(
    v.object({
      FailureMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a failure message. For example, the resource is already compliant.',
          ),
        ),
      ]),
      FailedItems: v.intersect([
        ResourceKeysSchema,
        v.pipe(
          v.any(),
          v.description(
            'For resources that have failed to start execution, the API returns a resource key object.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartRemediationExecutionResponse' }),
)

export type StartRemediationExecutionResponse = v.InferOutput<
  typeof StartRemediationExecutionResponseSchema
>

export const StartRemediationExecutionRequestSchema = v.pipe(
  v.object({
    ConfigRuleName: v.intersect([
      ConfigRuleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of names of Config rules that you want to run remediation execution for.',
        ),
      ),
    ]),
    ResourceKeys: v.intersect([
      ResourceKeysSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of resource keys to be processed with the current request. Each element in the list consists of the resource type and resource ID. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartRemediationExecutionRequest' }),
)

export type StartRemediationExecutionRequest = v.InferOutput<
  typeof StartRemediationExecutionRequestSchema
>

export const StartResourceEvaluationResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourceEvaluationId: v.intersect([
        ResourceEvaluationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique ResourceEvaluationId that is associated with a single execution.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartResourceEvaluationResponse' }),
)

export type StartResourceEvaluationResponse = v.InferOutput<
  typeof StartResourceEvaluationResponseSchema
>

export const EvaluationTimeoutSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600)),
  v.metadata({ ref: 'EvaluationTimeout' }),
)

export type EvaluationTimeout = v.InferOutput<typeof EvaluationTimeoutSchema>

export const ClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(64), v.maxCodePoints(256)),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const StartResourceEvaluationRequestSchema = v.pipe(
  v.object({
    ResourceDetails: v.intersect([
      ResourceDetailsSchema,
      v.pipe(v.any(), v.description('Returns a <code>ResourceDetails</code> object.')),
    ]),
    EvaluationContext: v.optional(
      v.intersect([
        EvaluationContextSchema,
        v.pipe(v.any(), v.description('Returns an <code>EvaluationContext</code> object.')),
      ]),
    ),
    EvaluationMode: v.intersect([
      EvaluationModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The mode of an evaluation. The valid values for this API are <code>DETECTIVE</code> and <code>PROACTIVE</code>.',
        ),
      ),
    ]),
    EvaluationTimeout: v.optional(
      v.intersect([
        EvaluationTimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timeout for an evaluation. The default is 900 seconds. You cannot specify a number greater than 3600. If you specify 0, Config uses the default.',
          ),
        ),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A client token is a unique, case-sensitive string of up to 64 ASCII characters. To make an idempotent API request using one of these actions, specify a client token in the request.</p> <note> <p>Avoid reusing the same client token for other API requests. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, other than the Region or Availability Zone, the retry fails with an IdempotentParameterMismatch error.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartResourceEvaluationRequest' }),
)

export type StartResourceEvaluationRequest = v.InferOutput<
  typeof StartResourceEvaluationRequestSchema
>

export const IdempotentParameterMismatchSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IdempotentParameterMismatch' }),
)

export type IdempotentParameterMismatch = v.InferOutput<typeof IdempotentParameterMismatchSchema>

export const StopConfigurationRecorderRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ConfigurationRecorderName: v.intersect([
        RecorderNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the recorder object that records each configuration change made to the resources.',
          ),
        ),
      ]),
    }),
    v.description('The input for the <a>StopConfigurationRecorder</a> action.'),
  ),
  v.metadata({ ref: 'StopConfigurationRecorderRequest' }),
)

export type StopConfigurationRecorderRequest = v.InferOutput<
  typeof StopConfigurationRecorderRequestSchema
>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the supported resources are <code>ConfigRule</code>, <code>ConfigurationAggregator</code> and <code>AggregatorAuthorization</code>.',
        ),
      ),
    ]),
    Tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('An array of tag object.'))]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the supported resources are <code>ConfigRule</code>, <code>ConfigurationAggregator</code> and <code>AggregatorAuthorization</code>.',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description('The keys of the tags to be removed.')),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const NameSchema = v.pipe(v.string(), v.metadata({ ref: 'Name' }))

export type Name = v.InferOutput<typeof NameSchema>

export const SupplementaryConfigurationNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'SupplementaryConfigurationName' }),
)

export type SupplementaryConfigurationName = v.InferOutput<
  typeof SupplementaryConfigurationNameSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
