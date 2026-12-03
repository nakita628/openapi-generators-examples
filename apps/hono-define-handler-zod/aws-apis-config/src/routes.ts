import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const VersionSchema = z.string()

export type Version = z.infer<typeof VersionSchema>

export const AccountIdSchema = z.string().regex(/\d{12}/)

export type AccountId = z.infer<typeof AccountIdSchema>

export const ConfigurationItemCaptureTimeSchema = z.iso.datetime({ offset: true })

export type ConfigurationItemCaptureTime = z.infer<typeof ConfigurationItemCaptureTimeSchema>

export const ConfigurationItemStatusSchema = z.enum([
  'OK',
  'ResourceDiscovered',
  'ResourceNotRecorded',
  'ResourceDeleted',
  'ResourceDeletedNotRecorded',
])

export type ConfigurationItemStatus = z.infer<typeof ConfigurationItemStatusSchema>

export const ConfigurationStateIdSchema = z.string()

export type ConfigurationStateId = z.infer<typeof ConfigurationStateIdSchema>

export const ARNSchema = z.string()

export type ARN = z.infer<typeof ARNSchema>

export const ResourceTypeSchema = z.enum([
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
])

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ResourceIdSchema = z.string().min(1).max(768)

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const ResourceNameSchema = z.string()

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const AwsRegionSchema = z.string().min(1).max(64)

export type AwsRegion = z.infer<typeof AwsRegionSchema>

export const AvailabilityZoneSchema = z.string()

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const ResourceCreationTimeSchema = z.iso.datetime({ offset: true })

export type ResourceCreationTime = z.infer<typeof ResourceCreationTimeSchema>

export const ConfigurationSchema = z.string()

export type Configuration = z.infer<typeof ConfigurationSchema>

export const SupplementaryConfigurationValueSchema = z.string()

export type SupplementaryConfigurationValue = z.infer<typeof SupplementaryConfigurationValueSchema>

export const SupplementaryConfigurationSchema = z.record(
  z.string(),
  SupplementaryConfigurationValueSchema,
)

export type SupplementaryConfiguration = z.infer<typeof SupplementaryConfigurationSchema>

export const BaseConfigurationItemSchema = z
  .object({
    version: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version number of the resource configuration.' }),
      )
      .exactOptional(),
    accountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The 12-digit Amazon Web Services account ID associated with the resource.',
          }),
      )
      .exactOptional(),
    configurationItemCaptureTime: z
      .intersection(
        ConfigurationItemCaptureTimeSchema,
        z.any().meta({ description: 'The time when the configuration recording was initiated.' }),
      )
      .exactOptional(),
    configurationItemStatus: z
      .intersection(
        ConfigurationItemStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The configuration item status. The valid values are:</p> <ul> <li> <p>OK – The resource configuration has been updated</p> </li> <li> <p>ResourceDiscovered – The resource was newly discovered</p> </li> <li> <p>ResourceNotRecorded – The resource was discovered but its configuration was not recorded since the recorder excludes the recording of resources of this type</p> </li> <li> <p>ResourceDeleted – The resource was deleted</p> </li> <li> <p>ResourceDeletedNotRecorded – The resource was deleted but its configuration was not recorded since the recorder excludes the recording of resources of this type</p> </li> </ul> <note> <p>The CIs do not incur any cost.</p> </note>',
          }),
      )
      .exactOptional(),
    configurationStateId: z
      .intersection(
        ConfigurationStateIdSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that indicates the ordering of the configuration items of a resource.',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The type of Amazon Web Services resource.' }),
      )
      .exactOptional(),
    resourceId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The ID of the resource (for example., sg-xxxxxx).' }),
      )
      .exactOptional(),
    resourceName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The custom name of the resource, if available.' }),
      )
      .exactOptional(),
    awsRegion: z
      .intersection(
        AwsRegionSchema,
        z.any().meta({ description: 'The region where the resource resides.' }),
      )
      .exactOptional(),
    availabilityZone: z
      .intersection(
        AvailabilityZoneSchema,
        z.any().meta({ description: 'The Availability Zone associated with the resource.' }),
      )
      .exactOptional(),
    resourceCreationTime: z
      .intersection(
        ResourceCreationTimeSchema,
        z.any().meta({ description: 'The time stamp when the resource was created.' }),
      )
      .exactOptional(),
    configuration: z
      .intersection(
        ConfigurationSchema,
        z.any().meta({ description: 'The description of the resource configuration.' }),
      )
      .exactOptional(),
    supplementaryConfiguration: z
      .intersection(
        SupplementaryConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration attributes that Config returns for certain resource types to supplement the information returned for the configuration parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The detailed configuration of a specified resource.' })

export type BaseConfigurationItem = z.infer<typeof BaseConfigurationItemSchema>

export const BaseConfigurationItemsSchema = z.array(BaseConfigurationItemSchema)

export type BaseConfigurationItems = z.infer<typeof BaseConfigurationItemsSchema>

export const AggregateResourceIdentifierSchema = z
  .object({
    SourceAccountId: z.intersection(
      AccountIdSchema,
      z.any().meta({ description: 'The 12-digit account ID of the source account.' }),
    ),
    SourceRegion: z.intersection(
      AwsRegionSchema,
      z.any().meta({ description: 'The source region where data is aggregated.' }),
    ),
    ResourceId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The ID of the Amazon Web Services resource.' }),
    ),
    ResourceType: z.intersection(
      ResourceTypeSchema,
      z.any().meta({ description: 'The type of the Amazon Web Services resource.' }),
    ),
    ResourceName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the Amazon Web Services resource.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details that identify a resource that is collected by Config aggregator, including the resource type, ID, (if available) the custom resource name, the source account, and source region.',
  })

export type AggregateResourceIdentifier = z.infer<typeof AggregateResourceIdentifierSchema>

export const UnprocessedResourceIdentifierListSchema = z.array(AggregateResourceIdentifierSchema)

export type UnprocessedResourceIdentifierList = z.infer<
  typeof UnprocessedResourceIdentifierListSchema
>

export const BatchGetAggregateResourceConfigResponseSchema = z.object({
  BaseConfigurationItems: z
    .intersection(
      BaseConfigurationItemsSchema,
      z
        .any()
        .meta({
          description: 'A list that contains the current configuration of one or more resources.',
        }),
    )
    .exactOptional(),
  UnprocessedResourceIdentifiers: z
    .intersection(
      UnprocessedResourceIdentifierListSchema,
      z
        .any()
        .meta({
          description:
            'A list of resource identifiers that were not processed with current scope. The list is empty if all the resources are processed.',
        }),
    )
    .exactOptional(),
})

export type BatchGetAggregateResourceConfigResponse = z.infer<
  typeof BatchGetAggregateResourceConfigResponseSchema
>

export const ConfigurationAggregatorNameSchema = z
  .string()
  .regex(/[\w\-]+/)
  .min(1)
  .max(256)

export type ConfigurationAggregatorName = z.infer<typeof ConfigurationAggregatorNameSchema>

export const ResourceIdentifiersListSchema = z
  .array(AggregateResourceIdentifierSchema)
  .min(1)
  .max(100)

export type ResourceIdentifiersList = z.infer<typeof ResourceIdentifiersListSchema>

export const BatchGetAggregateResourceConfigRequestSchema = z.object({
  ConfigurationAggregatorName: z.intersection(
    ConfigurationAggregatorNameSchema,
    z.any().meta({ description: 'The name of the configuration aggregator.' }),
  ),
  ResourceIdentifiers: z.intersection(
    ResourceIdentifiersListSchema,
    z.any().meta({ description: 'A list of aggregate ResourceIdentifiers objects. ' }),
  ),
})

export type BatchGetAggregateResourceConfigRequest = z.infer<
  typeof BatchGetAggregateResourceConfigRequestSchema
>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const NoSuchConfigurationAggregatorExceptionSchema = z.any()

export type NoSuchConfigurationAggregatorException = z.infer<
  typeof NoSuchConfigurationAggregatorExceptionSchema
>

export const ResourceKeySchema = z
  .object({
    resourceType: z.intersection(
      ResourceTypeSchema,
      z.any().meta({ description: 'The resource type.' }),
    ),
    resourceId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The ID of the resource (for example., sg-xxxxxx). ' }),
    ),
  })
  .meta({
    description:
      'The details that identify a resource within Config, including the resource type and resource ID.',
  })

export type ResourceKey = z.infer<typeof ResourceKeySchema>

export const ResourceKeysSchema = z.array(ResourceKeySchema).min(1).max(100)

export type ResourceKeys = z.infer<typeof ResourceKeysSchema>

export const BatchGetResourceConfigResponseSchema = z.object({
  baseConfigurationItems: z
    .intersection(
      BaseConfigurationItemsSchema,
      z
        .any()
        .meta({
          description: 'A list that contains the current configuration of one or more resources.',
        }),
    )
    .exactOptional(),
  unprocessedResourceKeys: z
    .intersection(
      ResourceKeysSchema,
      z
        .any()
        .meta({
          description:
            'A list of resource keys that were not processed with the current response. The unprocessesResourceKeys value is in the same form as ResourceKeys, so the value can be directly provided to a subsequent BatchGetResourceConfig operation. If there are no unprocessed resource keys, the response contains an empty unprocessedResourceKeys list. ',
        }),
    )
    .exactOptional(),
})

export type BatchGetResourceConfigResponse = z.infer<typeof BatchGetResourceConfigResponseSchema>

export const BatchGetResourceConfigRequestSchema = z.object({
  resourceKeys: z.intersection(
    ResourceKeysSchema,
    z
      .any()
      .meta({
        description:
          'A list of resource keys to be processed with the current request. Each element in the list consists of the resource type and resource ID.',
      }),
  ),
})

export type BatchGetResourceConfigRequest = z.infer<typeof BatchGetResourceConfigRequestSchema>

export const NoAvailableConfigurationRecorderExceptionSchema = z.any()

export type NoAvailableConfigurationRecorderException = z.infer<
  typeof NoAvailableConfigurationRecorderExceptionSchema
>

export const DeleteAggregationAuthorizationRequestSchema = z.object({
  AuthorizedAccountId: z.intersection(
    AccountIdSchema,
    z
      .any()
      .meta({
        description: 'The 12-digit account ID of the account authorized to aggregate data.',
      }),
  ),
  AuthorizedAwsRegion: z.intersection(
    AwsRegionSchema,
    z.any().meta({ description: 'The region authorized to collect aggregated data.' }),
  ),
})

export type DeleteAggregationAuthorizationRequest = z.infer<
  typeof DeleteAggregationAuthorizationRequestSchema
>

export const InvalidParameterValueExceptionSchema = z.any()

export type InvalidParameterValueException = z.infer<typeof InvalidParameterValueExceptionSchema>

export const ConfigRuleNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(128)

export type ConfigRuleName = z.infer<typeof ConfigRuleNameSchema>

export const DeleteConfigRuleRequestSchema = z
  .object({
    ConfigRuleName: z.intersection(
      ConfigRuleNameSchema,
      z.any().meta({ description: 'The name of the Config rule that you want to delete.' }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteConfigRuleRequest = z.infer<typeof DeleteConfigRuleRequestSchema>

export const NoSuchConfigRuleExceptionSchema = z.any()

export type NoSuchConfigRuleException = z.infer<typeof NoSuchConfigRuleExceptionSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const DeleteConfigurationAggregatorRequestSchema = z.object({
  ConfigurationAggregatorName: z.intersection(
    ConfigurationAggregatorNameSchema,
    z.any().meta({ description: 'The name of the configuration aggregator.' }),
  ),
})

export type DeleteConfigurationAggregatorRequest = z.infer<
  typeof DeleteConfigurationAggregatorRequestSchema
>

export const RecorderNameSchema = z.string().min(1).max(256)

export type RecorderName = z.infer<typeof RecorderNameSchema>

export const DeleteConfigurationRecorderRequestSchema = z
  .object({
    ConfigurationRecorderName: z.intersection(
      RecorderNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the configuration recorder to be deleted. You can retrieve the name of your configuration recorder by using the <code>DescribeConfigurationRecorders</code> action.',
        }),
    ),
  })
  .meta({
    description: 'The request object for the <code>DeleteConfigurationRecorder</code> action.',
  })

export type DeleteConfigurationRecorderRequest = z.infer<
  typeof DeleteConfigurationRecorderRequestSchema
>

export const NoSuchConfigurationRecorderExceptionSchema = z.any()

export type NoSuchConfigurationRecorderException = z.infer<
  typeof NoSuchConfigurationRecorderExceptionSchema
>

export const ConformancePackNameSchema = z
  .string()
  .regex(/[a-zA-Z][-a-zA-Z0-9]*/)
  .min(1)
  .max(256)

export type ConformancePackName = z.infer<typeof ConformancePackNameSchema>

export const DeleteConformancePackRequestSchema = z.object({
  ConformancePackName: z.intersection(
    ConformancePackNameSchema,
    z.any().meta({ description: 'Name of the conformance pack you want to delete.' }),
  ),
})

export type DeleteConformancePackRequest = z.infer<typeof DeleteConformancePackRequestSchema>

export const NoSuchConformancePackExceptionSchema = z.any()

export type NoSuchConformancePackException = z.infer<typeof NoSuchConformancePackExceptionSchema>

export const ChannelNameSchema = z.string().min(1).max(256)

export type ChannelName = z.infer<typeof ChannelNameSchema>

export const DeleteDeliveryChannelRequestSchema = z
  .object({
    DeliveryChannelName: z.intersection(
      ChannelNameSchema,
      z.any().meta({ description: 'The name of the delivery channel to delete.' }),
    ),
  })
  .meta({
    description:
      'The input for the <a>DeleteDeliveryChannel</a> action. The action accepts the following data, in JSON format. ',
  })

export type DeleteDeliveryChannelRequest = z.infer<typeof DeleteDeliveryChannelRequestSchema>

export const NoSuchDeliveryChannelExceptionSchema = z.any()

export type NoSuchDeliveryChannelException = z.infer<typeof NoSuchDeliveryChannelExceptionSchema>

export const LastDeliveryChannelDeleteFailedExceptionSchema = z.any()

export type LastDeliveryChannelDeleteFailedException = z.infer<
  typeof LastDeliveryChannelDeleteFailedExceptionSchema
>

export const DeleteEvaluationResultsResponseSchema = z
  .object({})
  .meta({
    description: 'The output when you delete the evaluation results for the specified Config rule.',
  })

export type DeleteEvaluationResultsResponse = z.infer<typeof DeleteEvaluationResultsResponseSchema>

export const StringWithCharLimit64Schema = z.string().min(1).max(64)

export type StringWithCharLimit64 = z.infer<typeof StringWithCharLimit64Schema>

export const DeleteEvaluationResultsRequestSchema = z
  .object({
    ConfigRuleName: z.intersection(
      StringWithCharLimit64Schema,
      z
        .any()
        .meta({
          description:
            'The name of the Config rule for which you want to delete the evaluation results.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteEvaluationResultsRequest = z.infer<typeof DeleteEvaluationResultsRequestSchema>

export const OrganizationConfigRuleNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(64)

export type OrganizationConfigRuleName = z.infer<typeof OrganizationConfigRuleNameSchema>

export const DeleteOrganizationConfigRuleRequestSchema = z.object({
  OrganizationConfigRuleName: z.intersection(
    OrganizationConfigRuleNameSchema,
    z.any().meta({ description: 'The name of organization Config rule that you want to delete.' }),
  ),
})

export type DeleteOrganizationConfigRuleRequest = z.infer<
  typeof DeleteOrganizationConfigRuleRequestSchema
>

export const NoSuchOrganizationConfigRuleExceptionSchema = z.any()

export type NoSuchOrganizationConfigRuleException = z.infer<
  typeof NoSuchOrganizationConfigRuleExceptionSchema
>

export const OrganizationAccessDeniedExceptionSchema = z.any()

export type OrganizationAccessDeniedException = z.infer<
  typeof OrganizationAccessDeniedExceptionSchema
>

export const OrganizationConformancePackNameSchema = z
  .string()
  .regex(/[a-zA-Z][-a-zA-Z0-9]*/)
  .min(1)
  .max(128)

export type OrganizationConformancePackName = z.infer<typeof OrganizationConformancePackNameSchema>

export const DeleteOrganizationConformancePackRequestSchema = z.object({
  OrganizationConformancePackName: z.intersection(
    OrganizationConformancePackNameSchema,
    z
      .any()
      .meta({ description: 'The name of organization conformance pack that you want to delete.' }),
  ),
})

export type DeleteOrganizationConformancePackRequest = z.infer<
  typeof DeleteOrganizationConformancePackRequestSchema
>

export const NoSuchOrganizationConformancePackExceptionSchema = z.any()

export type NoSuchOrganizationConformancePackException = z.infer<
  typeof NoSuchOrganizationConformancePackExceptionSchema
>

export const DeletePendingAggregationRequestRequestSchema = z.object({
  RequesterAccountId: z.intersection(
    AccountIdSchema,
    z
      .any()
      .meta({
        description: 'The 12-digit account ID of the account requesting to aggregate data.',
      }),
  ),
  RequesterAwsRegion: z.intersection(
    AwsRegionSchema,
    z.any().meta({ description: 'The region requesting to aggregate data.' }),
  ),
})

export type DeletePendingAggregationRequestRequest = z.infer<
  typeof DeletePendingAggregationRequestRequestSchema
>

export const DeleteRemediationConfigurationResponseSchema = z.object({})

export type DeleteRemediationConfigurationResponse = z.infer<
  typeof DeleteRemediationConfigurationResponseSchema
>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const DeleteRemediationConfigurationRequestSchema = z.object({
  ConfigRuleName: z.intersection(
    ConfigRuleNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the Config rule for which you want to delete remediation configuration.',
      }),
  ),
  ResourceType: z
    .intersection(StringSchema, z.any().meta({ description: 'The type of a resource.' }))
    .exactOptional(),
})

export type DeleteRemediationConfigurationRequest = z.infer<
  typeof DeleteRemediationConfigurationRequestSchema
>

export const NoSuchRemediationConfigurationExceptionSchema = z.any()

export type NoSuchRemediationConfigurationException = z.infer<
  typeof NoSuchRemediationConfigurationExceptionSchema
>

export const RemediationInProgressExceptionSchema = z.any()

export type RemediationInProgressException = z.infer<typeof RemediationInProgressExceptionSchema>

export const InsufficientPermissionsExceptionSchema = z.any()

export type InsufficientPermissionsException = z.infer<
  typeof InsufficientPermissionsExceptionSchema
>

export const StringWithCharLimit256Schema = z.string().min(1).max(256)

export type StringWithCharLimit256 = z.infer<typeof StringWithCharLimit256Schema>

export const StringWithCharLimit1024Schema = z.string().min(1).max(1024)

export type StringWithCharLimit1024 = z.infer<typeof StringWithCharLimit1024Schema>

export const RemediationExceptionResourceKeySchema = z
  .object({
    ResourceType: z
      .intersection(
        StringWithCharLimit256Schema,
        z.any().meta({ description: 'The type of a resource.' }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        StringWithCharLimit1024Schema,
        z.any().meta({ description: 'The ID of the resource (for example., sg-xxxxxx).' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details that identify a resource within Config, including the resource type and resource ID. ',
  })

export type RemediationExceptionResourceKey = z.infer<typeof RemediationExceptionResourceKeySchema>

export const RemediationExceptionResourceKeysSchema = z
  .array(RemediationExceptionResourceKeySchema)
  .min(1)
  .max(100)

export type RemediationExceptionResourceKeys = z.infer<
  typeof RemediationExceptionResourceKeysSchema
>

export const FailedDeleteRemediationExceptionsBatchSchema = z
  .object({
    FailureMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Returns a failure message for delete remediation exception. For example, Config creates an exception due to an internal error.',
          }),
      )
      .exactOptional(),
    FailedItems: z
      .intersection(
        RemediationExceptionResourceKeysSchema,
        z
          .any()
          .meta({
            description: 'Returns remediation exception resource key object of the failed items.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'List of each of the failed delete remediation exceptions with specific reasons.',
  })

export type FailedDeleteRemediationExceptionsBatch = z.infer<
  typeof FailedDeleteRemediationExceptionsBatchSchema
>

export const FailedDeleteRemediationExceptionsBatchesSchema = z.array(
  FailedDeleteRemediationExceptionsBatchSchema,
)

export type FailedDeleteRemediationExceptionsBatches = z.infer<
  typeof FailedDeleteRemediationExceptionsBatchesSchema
>

export const DeleteRemediationExceptionsResponseSchema = z.object({
  FailedBatches: z
    .intersection(
      FailedDeleteRemediationExceptionsBatchesSchema,
      z
        .any()
        .meta({
          description:
            'Returns a list of failed delete remediation exceptions batch objects. Each object in the batch consists of a list of failed items and failure messages.',
        }),
    )
    .exactOptional(),
})

export type DeleteRemediationExceptionsResponse = z.infer<
  typeof DeleteRemediationExceptionsResponseSchema
>

export const DeleteRemediationExceptionsRequestSchema = z.object({
  ConfigRuleName: z.intersection(
    ConfigRuleNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the Config rule for which you want to delete remediation exception configuration.',
      }),
  ),
  ResourceKeys: z.intersection(
    RemediationExceptionResourceKeysSchema,
    z
      .any()
      .meta({
        description:
          'An exception list of resource exception keys to be processed with the current request. Config adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource keys. ',
      }),
  ),
})

export type DeleteRemediationExceptionsRequest = z.infer<
  typeof DeleteRemediationExceptionsRequestSchema
>

export const NoSuchRemediationExceptionExceptionSchema = z.any()

export type NoSuchRemediationExceptionException = z.infer<
  typeof NoSuchRemediationExceptionExceptionSchema
>

export const ResourceTypeStringSchema = z.string().min(1).max(196)

export type ResourceTypeString = z.infer<typeof ResourceTypeStringSchema>

export const DeleteResourceConfigRequestSchema = z.object({
  ResourceType: z.intersection(
    ResourceTypeStringSchema,
    z.any().meta({ description: 'The type of the resource.' }),
  ),
  ResourceId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'Unique identifier of the resource.' }),
  ),
})

export type DeleteResourceConfigRequest = z.infer<typeof DeleteResourceConfigRequestSchema>

export const NoRunningConfigurationRecorderExceptionSchema = z.any()

export type NoRunningConfigurationRecorderException = z.infer<
  typeof NoRunningConfigurationRecorderExceptionSchema
>

export const RetentionConfigurationNameSchema = z
  .string()
  .regex(/[\w\-]+/)
  .min(1)
  .max(256)

export type RetentionConfigurationName = z.infer<typeof RetentionConfigurationNameSchema>

export const DeleteRetentionConfigurationRequestSchema = z.object({
  RetentionConfigurationName: z.intersection(
    RetentionConfigurationNameSchema,
    z.any().meta({ description: 'The name of the retention configuration to delete.' }),
  ),
})

export type DeleteRetentionConfigurationRequest = z.infer<
  typeof DeleteRetentionConfigurationRequestSchema
>

export const NoSuchRetentionConfigurationExceptionSchema = z.any()

export type NoSuchRetentionConfigurationException = z.infer<
  typeof NoSuchRetentionConfigurationExceptionSchema
>

export const DeleteStoredQueryResponseSchema = z.object({})

export type DeleteStoredQueryResponse = z.infer<typeof DeleteStoredQueryResponseSchema>

export const QueryNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]+$/)
  .min(1)
  .max(64)

export type QueryName = z.infer<typeof QueryNameSchema>

export const DeleteStoredQueryRequestSchema = z.object({
  QueryName: z.intersection(
    QueryNameSchema,
    z.any().meta({ description: 'The name of the query that you want to delete.' }),
  ),
})

export type DeleteStoredQueryRequest = z.infer<typeof DeleteStoredQueryRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const DeliverConfigSnapshotResponseSchema = z
  .object({
    configSnapshotId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the snapshot that is being created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for the <a>DeliverConfigSnapshot</a> action, in JSON format.' })

export type DeliverConfigSnapshotResponse = z.infer<typeof DeliverConfigSnapshotResponseSchema>

export const DeliverConfigSnapshotRequestSchema = z
  .object({
    deliveryChannelName: z.intersection(
      ChannelNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the delivery channel through which the snapshot is delivered.',
        }),
    ),
  })
  .meta({ description: 'The input for the <a>DeliverConfigSnapshot</a> action.' })

export type DeliverConfigSnapshotRequest = z.infer<typeof DeliverConfigSnapshotRequestSchema>

export const ComplianceTypeSchema = z.enum([
  'COMPLIANT',
  'NON_COMPLIANT',
  'NOT_APPLICABLE',
  'INSUFFICIENT_DATA',
])

export type ComplianceType = z.infer<typeof ComplianceTypeSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ComplianceContributorCountSchema = z
  .object({
    CappedCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of Amazon Web Services resources or Config rules responsible for the current compliance of the item.',
          }),
      )
      .exactOptional(),
    CapExceeded: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether the maximum count is reached.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The number of Amazon Web Services resources or Config rules responsible for the current compliance of the item, up to a maximum number.',
  })

export type ComplianceContributorCount = z.infer<typeof ComplianceContributorCountSchema>

export const ComplianceSchema = z
  .object({
    ComplianceType: z
      .intersection(
        ComplianceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether an Amazon Web Services resource or Config rule is compliant.</p> <p>A resource is compliant if it complies with all of the Config rules that evaluate it. A resource is noncompliant if it does not comply with one or more of these rules.</p> <p>A rule is compliant if all of the resources that the rule evaluates comply with it. A rule is noncompliant if any of these resources do not comply.</p> <p>Config returns the <code>INSUFFICIENT_DATA</code> value when no evaluation results are available for the Amazon Web Services resource or Config rule.</p> <p>For the <code>Compliance</code> data type, Config supports only <code>COMPLIANT</code>, <code>NON_COMPLIANT</code>, and <code>INSUFFICIENT_DATA</code> values. Config does not support the <code>NOT_APPLICABLE</code> value for the <code>Compliance</code> data type.</p>',
          }),
      )
      .exactOptional(),
    ComplianceContributorCount: z
      .intersection(
        ComplianceContributorCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of Amazon Web Services resources or Config rules that cause a result of <code>NON_COMPLIANT</code>, up to a maximum number.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates whether an Amazon Web Services resource or Config rule is compliant and provides the number of contributors that affect the compliance.',
  })

export type Compliance = z.infer<typeof ComplianceSchema>

export const AggregateComplianceByConfigRuleSchema = z
  .object({
    ConfigRuleName: z
      .intersection(
        ConfigRuleNameSchema,
        z.any().meta({ description: 'The name of the Config rule.' }),
      )
      .exactOptional(),
    Compliance: z
      .intersection(
        ComplianceSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether an Amazon Web Services resource or Config rule is compliant and provides the number of contributors that affect the compliance.',
          }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The 12-digit account ID of the source account.' }),
      )
      .exactOptional(),
    AwsRegion: z
      .intersection(
        AwsRegionSchema,
        z.any().meta({ description: 'The source region from where the data is aggregated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Indicates whether an Config rule is compliant based on account ID, region, compliance, and rule name.</p> <p>A rule is compliant if all of the resources that the rule evaluated comply with it. It is noncompliant if any of these resources do not comply.</p>',
  })

export type AggregateComplianceByConfigRule = z.infer<typeof AggregateComplianceByConfigRuleSchema>

export const AggregateComplianceByConfigRuleListSchema = z.array(
  AggregateComplianceByConfigRuleSchema,
)

export type AggregateComplianceByConfigRuleList = z.infer<
  typeof AggregateComplianceByConfigRuleListSchema
>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeAggregateComplianceByConfigRulesResponseSchema = z.object({
  AggregateComplianceByConfigRules: z
    .intersection(
      AggregateComplianceByConfigRuleListSchema,
      z.any().meta({ description: 'Returns a list of AggregateComplianceByConfigRule object.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeAggregateComplianceByConfigRulesResponse = z.infer<
  typeof DescribeAggregateComplianceByConfigRulesResponseSchema
>

export const ConfigRuleComplianceFiltersSchema = z
  .object({
    ConfigRuleName: z
      .intersection(
        ConfigRuleNameSchema,
        z.any().meta({ description: 'The name of the Config rule.' }),
      )
      .exactOptional(),
    ComplianceType: z
      .intersection(
        ComplianceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The rule compliance status.</p> <p>For the <code>ConfigRuleComplianceFilters</code> data type, Config supports only <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. Config does not support the <code>NOT_APPLICABLE</code> and the <code>INSUFFICIENT_DATA</code> values.</p>',
          }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The 12-digit account ID of the source account. ' }),
      )
      .exactOptional(),
    AwsRegion: z
      .intersection(
        AwsRegionSchema,
        z.any().meta({ description: 'The source region where the data is aggregated. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Filters the compliance results based on account ID, region, compliance type, and rule name.',
  })

export type ConfigRuleComplianceFilters = z.infer<typeof ConfigRuleComplianceFiltersSchema>

export const GroupByAPILimitSchema = z.int().min(0).max(1000)

export type GroupByAPILimit = z.infer<typeof GroupByAPILimitSchema>

export const DescribeAggregateComplianceByConfigRulesRequestSchema = z.object({
  ConfigurationAggregatorName: z.intersection(
    ConfigurationAggregatorNameSchema,
    z.any().meta({ description: 'The name of the configuration aggregator.' }),
  ),
  Filters: z
    .intersection(
      ConfigRuleComplianceFiltersSchema,
      z.any().meta({ description: 'Filters the results by ConfigRuleComplianceFilters object. ' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      GroupByAPILimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of evaluation results returned on each page. The default is maximum. If you specify 0, Config uses the default.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeAggregateComplianceByConfigRulesRequest = z.infer<
  typeof DescribeAggregateComplianceByConfigRulesRequestSchema
>

export const InvalidLimitExceptionSchema = z.any()

export type InvalidLimitException = z.infer<typeof InvalidLimitExceptionSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const ConformancePackComplianceTypeSchema = z.enum([
  'COMPLIANT',
  'NON_COMPLIANT',
  'INSUFFICIENT_DATA',
])

export type ConformancePackComplianceType = z.infer<typeof ConformancePackComplianceTypeSchema>

export const AggregateConformancePackComplianceSchema = z
  .object({
    ComplianceType: z
      .intersection(
        ConformancePackComplianceTypeSchema,
        z.any().meta({ description: 'The compliance status of the conformance pack.' }),
      )
      .exactOptional(),
    CompliantRuleCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of compliant Config Rules.' }),
      )
      .exactOptional(),
    NonCompliantRuleCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of noncompliant Config Rules.' }),
      )
      .exactOptional(),
    TotalRuleCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Total number of compliant rules, noncompliant rules, and the rules that do not have any applicable resources to evaluate upon resulting in insufficient data.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides the number of compliant and noncompliant rules within a conformance pack. Also provides the compliance status of the conformance pack and the total rule count which includes compliant rules, noncompliant rules, and rules that cannot be evaluated due to insufficient data.</p> <p>A conformance pack is compliant if all of the rules in a conformance packs are compliant. It is noncompliant if any of the rules are not compliant. The compliance status of a conformance pack is INSUFFICIENT_DATA only if all rules within a conformance pack cannot be evaluated due to insufficient data. If some of the rules in a conformance pack are compliant but the compliance status of other rules in that same conformance pack is INSUFFICIENT_DATA, the conformance pack shows compliant.</p>',
  })

export type AggregateConformancePackCompliance = z.infer<
  typeof AggregateConformancePackComplianceSchema
>

export const AggregateComplianceByConformancePackSchema = z
  .object({
    ConformancePackName: z
      .intersection(
        ConformancePackNameSchema,
        z.any().meta({ description: 'The name of the conformance pack.' }),
      )
      .exactOptional(),
    Compliance: z
      .intersection(
        AggregateConformancePackComplianceSchema,
        z.any().meta({ description: 'The compliance status of the conformance pack.' }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The 12-digit Amazon Web Services account ID of the source account.',
          }),
      )
      .exactOptional(),
    AwsRegion: z
      .intersection(
        AwsRegionSchema,
        z
          .any()
          .meta({
            description: 'The source Amazon Web Services Region from where the data is aggregated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides aggregate compliance of the conformance pack. Indicates whether a conformance pack is compliant based on the name of the conformance pack, account ID, and region.</p> <p>A conformance pack is compliant if all of the rules in a conformance packs are compliant. It is noncompliant if any of the rules are not compliant. The compliance status of a conformance pack is INSUFFICIENT_DATA only if all rules within a conformance pack cannot be evaluated due to insufficient data. If some of the rules in a conformance pack are compliant but the compliance status of other rules in that same conformance pack is INSUFFICIENT_DATA, the conformance pack shows compliant.</p>',
  })

export type AggregateComplianceByConformancePack = z.infer<
  typeof AggregateComplianceByConformancePackSchema
>

export const AggregateComplianceByConformancePackListSchema = z.array(
  AggregateComplianceByConformancePackSchema,
)

export type AggregateComplianceByConformancePackList = z.infer<
  typeof AggregateComplianceByConformancePackListSchema
>

export const DescribeAggregateComplianceByConformancePacksResponseSchema = z.object({
  AggregateComplianceByConformancePacks: z
    .intersection(
      AggregateComplianceByConformancePackListSchema,
      z
        .any()
        .meta({
          description: 'Returns the <code>AggregateComplianceByConformancePack</code> object.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeAggregateComplianceByConformancePacksResponse = z.infer<
  typeof DescribeAggregateComplianceByConformancePacksResponseSchema
>

export const AggregateConformancePackComplianceFiltersSchema = z
  .object({
    ConformancePackName: z
      .intersection(
        ConformancePackNameSchema,
        z.any().meta({ description: 'The name of the conformance pack.' }),
      )
      .exactOptional(),
    ComplianceType: z
      .intersection(
        ConformancePackComplianceTypeSchema,
        z.any().meta({ description: 'The compliance status of the conformance pack.' }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The 12-digit Amazon Web Services account ID of the source account.',
          }),
      )
      .exactOptional(),
    AwsRegion: z
      .intersection(
        AwsRegionSchema,
        z
          .any()
          .meta({
            description: 'The source Amazon Web Services Region from where the data is aggregated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Filters the conformance packs based on an account ID, region, compliance type, and the name of the conformance pack.',
  })

export type AggregateConformancePackComplianceFilters = z.infer<
  typeof AggregateConformancePackComplianceFiltersSchema
>

export const LimitSchema = z.int().min(0).max(100)

export type Limit = z.infer<typeof LimitSchema>

export const DescribeAggregateComplianceByConformancePacksRequestSchema = z.object({
  ConfigurationAggregatorName: z.intersection(
    ConfigurationAggregatorNameSchema,
    z.any().meta({ description: 'The name of the configuration aggregator.' }),
  ),
  Filters: z
    .intersection(
      AggregateConformancePackComplianceFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Filters the result by <code>AggregateConformancePackComplianceFilters</code> object.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of conformance packs compliance details returned on each page. The default is maximum. If you specify 0, Config uses the default. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeAggregateComplianceByConformancePacksRequest = z.infer<
  typeof DescribeAggregateComplianceByConformancePacksRequestSchema
>

export const DateSchema = z.iso.datetime({ offset: true })

export type Date = z.infer<typeof DateSchema>

export const AggregationAuthorizationSchema = z
  .object({
    AggregationAuthorizationArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the aggregation object.' }),
      )
      .exactOptional(),
    AuthorizedAccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The 12-digit account ID of the account authorized to aggregate data.',
          }),
      )
      .exactOptional(),
    AuthorizedAwsRegion: z
      .intersection(
        AwsRegionSchema,
        z.any().meta({ description: 'The region authorized to collect aggregated data.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The time stamp when the aggregation authorization was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the authorizations granted to aggregator accounts and regions.',
  })

export type AggregationAuthorization = z.infer<typeof AggregationAuthorizationSchema>

export const AggregationAuthorizationListSchema = z.array(AggregationAuthorizationSchema)

export type AggregationAuthorizationList = z.infer<typeof AggregationAuthorizationListSchema>

export const DescribeAggregationAuthorizationsResponseSchema = z.object({
  AggregationAuthorizations: z
    .intersection(
      AggregationAuthorizationListSchema,
      z
        .any()
        .meta({
          description:
            'Returns a list of authorizations granted to various aggregator accounts and regions.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeAggregationAuthorizationsResponse = z.infer<
  typeof DescribeAggregationAuthorizationsResponseSchema
>

export const DescribeAggregationAuthorizationsRequestSchema = z.object({
  Limit: z
    .intersection(
      LimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of AggregationAuthorizations returned on each page. The default is maximum. If you specify 0, Config uses the default.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeAggregationAuthorizationsRequest = z.infer<
  typeof DescribeAggregationAuthorizationsRequestSchema
>

export const ComplianceByConfigRuleSchema = z
  .object({
    ConfigRuleName: z
      .intersection(
        StringWithCharLimit64Schema,
        z.any().meta({ description: 'The name of the Config rule.' }),
      )
      .exactOptional(),
    Compliance: z
      .intersection(
        ComplianceSchema,
        z.any().meta({ description: 'Indicates whether the Config rule is compliant.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates whether an Config rule is compliant. A rule is compliant if all of the resources that the rule evaluated comply with it. A rule is noncompliant if any of these resources do not comply.',
  })

export type ComplianceByConfigRule = z.infer<typeof ComplianceByConfigRuleSchema>

export const ComplianceByConfigRulesSchema = z.array(ComplianceByConfigRuleSchema)

export type ComplianceByConfigRules = z.infer<typeof ComplianceByConfigRulesSchema>

export const DescribeComplianceByConfigRuleResponseSchema = z
  .object({
    ComplianceByConfigRules: z
      .intersection(
        ComplianceByConfigRulesSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether each of the specified Config rules is compliant.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string that you use in a subsequent request to get the next page of results in a paginated response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeComplianceByConfigRuleResponse = z.infer<
  typeof DescribeComplianceByConfigRuleResponseSchema
>

export const ConfigRuleNamesSchema = z.array(ConfigRuleNameSchema).min(0).max(25)

export type ConfigRuleNames = z.infer<typeof ConfigRuleNamesSchema>

export const ComplianceTypesSchema = z.array(ComplianceTypeSchema).min(0).max(3)

export type ComplianceTypes = z.infer<typeof ComplianceTypesSchema>

export const DescribeComplianceByConfigRuleRequestSchema = z
  .object({
    ConfigRuleNames: z
      .intersection(
        ConfigRuleNamesSchema,
        z
          .any()
          .meta({
            description: 'Specify one or more Config rule names to filter the results by rule.',
          }),
      )
      .exactOptional(),
    ComplianceTypes: z
      .intersection(
        ComplianceTypesSchema,
        z.any().meta({ description: 'Filters the results by compliance.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeComplianceByConfigRuleRequest = z.infer<
  typeof DescribeComplianceByConfigRuleRequestSchema
>

export const BaseResourceIdSchema = z.string().min(1).max(768)

export type BaseResourceId = z.infer<typeof BaseResourceIdSchema>

export const ComplianceByResourceSchema = z
  .object({
    ResourceType: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description: 'The type of the Amazon Web Services resource that was evaluated.',
          }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        BaseResourceIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the Amazon Web Services resource that was evaluated.' }),
      )
      .exactOptional(),
    Compliance: z
      .intersection(
        ComplianceSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the Amazon Web Services resource complies with all of the Config rules that evaluated it.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates whether an Amazon Web Services resource that is evaluated according to one or more Config rules is compliant. A resource is compliant if it complies with all of the rules that evaluate it. A resource is noncompliant if it does not comply with one or more of these rules.',
  })

export type ComplianceByResource = z.infer<typeof ComplianceByResourceSchema>

export const ComplianceByResourcesSchema = z.array(ComplianceByResourceSchema)

export type ComplianceByResources = z.infer<typeof ComplianceByResourcesSchema>

export const DescribeComplianceByResourceResponseSchema = z
  .object({
    ComplianceByResources: z
      .intersection(
        ComplianceByResourcesSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the specified Amazon Web Services resource complies with all of the Config rules that evaluate it.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The string that you use in a subsequent request to get the next page of results in a paginated response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeComplianceByResourceResponse = z.infer<
  typeof DescribeComplianceByResourceResponseSchema
>

export const DescribeComplianceByResourceRequestSchema = z
  .object({
    ResourceType: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description:
              'The types of Amazon Web Services resources for which you want compliance information (for example, <code>AWS::EC2::Instance</code>). For this action, you can specify that the resource type is an Amazon Web Services account by specifying <code>AWS::::Account</code>.',
          }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        BaseResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services resource for which you want compliance information. You can specify only one resource ID. If you specify a resource ID, you must also specify a type for <code>ResourceType</code>.',
          }),
      )
      .exactOptional(),
    ComplianceTypes: z
      .intersection(
        ComplianceTypesSchema,
        z.any().meta({ description: 'Filters the results by compliance.' }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        LimitSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of evaluation results returned on each page. The default is 10. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeComplianceByResourceRequest = z.infer<
  typeof DescribeComplianceByResourceRequestSchema
>

export const ConfigRuleEvaluationStatusSchema = z
  .object({
    ConfigRuleName: z
      .intersection(
        ConfigRuleNameSchema,
        z.any().meta({ description: 'The name of the Config rule.' }),
      )
      .exactOptional(),
    ConfigRuleArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Config rule.' }),
      )
      .exactOptional(),
    ConfigRuleId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the Config rule.' }))
      .exactOptional(),
    LastSuccessfulInvocationTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The time that Config last successfully invoked the Config rule to evaluate your Amazon Web Services resources.',
          }),
      )
      .exactOptional(),
    LastFailedInvocationTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The time that Config last failed to invoke the Config rule to evaluate your Amazon Web Services resources.',
          }),
      )
      .exactOptional(),
    LastSuccessfulEvaluationTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The time that Config last successfully evaluated your Amazon Web Services resources against the rule.',
          }),
      )
      .exactOptional(),
    LastFailedEvaluationTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The time that Config last failed to evaluate your Amazon Web Services resources against the rule.',
          }),
      )
      .exactOptional(),
    FirstActivatedTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time that you first activated the Config rule.' }),
      )
      .exactOptional(),
    LastDeactivatedTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time that you last turned off the Config rule.' }),
      )
      .exactOptional(),
    LastErrorCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The error code that Config returned when the rule last failed.' }),
      )
      .exactOptional(),
    LastErrorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The error message that Config returned when the rule last failed.',
          }),
      )
      .exactOptional(),
    FirstEvaluationStarted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether Config has evaluated your resources against the rule at least once.</p> <ul> <li> <p> <code>true</code> - Config has evaluated your Amazon Web Services resources against the rule at least once.</p> </li> <li> <p> <code>false</code> - Config has not finished evaluating your Amazon Web Services resources against the rule at least once.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LastDebugLogDeliveryStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The status of the last attempted delivery of a debug log for your Config Custom Policy rules. Either <code>Successful</code> or <code>Failed</code>.',
          }),
      )
      .exactOptional(),
    LastDebugLogDeliveryStatusReason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The reason Config was not able to deliver a debug log. This is for the last failed attempt to retrieve a debug log for your Config Custom Policy rules.',
          }),
      )
      .exactOptional(),
    LastDebugLogDeliveryTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The time Config last attempted to deliver a debug log for your Config Custom Policy rules.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Status information for your Config Managed rules and Config Custom Policy rules. The status includes information such as the last time the rule ran, the last time it failed, and the related error for the last failure.</p> <p>This action does not return status information about Config Custom Lambda rules.</p>',
  })

export type ConfigRuleEvaluationStatus = z.infer<typeof ConfigRuleEvaluationStatusSchema>

export const ConfigRuleEvaluationStatusListSchema = z.array(ConfigRuleEvaluationStatusSchema)

export type ConfigRuleEvaluationStatusList = z.infer<typeof ConfigRuleEvaluationStatusListSchema>

export const DescribeConfigRuleEvaluationStatusResponseSchema = z
  .object({
    ConfigRulesEvaluationStatus: z
      .intersection(
        ConfigRuleEvaluationStatusListSchema,
        z.any().meta({ description: 'Status information about your Config managed rules.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string that you use in a subsequent request to get the next page of results in a paginated response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeConfigRuleEvaluationStatusResponse = z.infer<
  typeof DescribeConfigRuleEvaluationStatusResponseSchema
>

export const RuleLimitSchema = z.int().min(0).max(50)

export type RuleLimit = z.infer<typeof RuleLimitSchema>

export const DescribeConfigRuleEvaluationStatusRequestSchema = z
  .object({
    ConfigRuleNames: z
      .intersection(
        ConfigRuleNamesSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Config managed rules for which you want status information. If you do not specify any names, Config returns status information for all Config managed rules that you use.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        RuleLimitSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of rule evaluation results that you want returned.</p> <p>This parameter is required if the rule limit for your account is more than the default of 150 rules.</p> <p>For information about requesting a rule limit increase, see <a href="http://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html#limits_config">Config Limits</a> in the <i>Amazon Web Services General Reference Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeConfigRuleEvaluationStatusRequest = z.infer<
  typeof DescribeConfigRuleEvaluationStatusRequestSchema
>

export const EmptiableStringWithCharLimit256Schema = z.string().min(0).max(256)

export type EmptiableStringWithCharLimit256 = z.infer<typeof EmptiableStringWithCharLimit256Schema>

export const ComplianceResourceTypesSchema = z.array(StringWithCharLimit256Schema).min(0).max(100)

export type ComplianceResourceTypes = z.infer<typeof ComplianceResourceTypesSchema>

export const StringWithCharLimit128Schema = z.string().min(1).max(128)

export type StringWithCharLimit128 = z.infer<typeof StringWithCharLimit128Schema>

export const ScopeSchema = z
  .object({
    ComplianceResourceTypes: z
      .intersection(
        ComplianceResourceTypesSchema,
        z
          .any()
          .meta({
            description:
              'The resource types of only those Amazon Web Services resources that you want to trigger an evaluation for the rule. You can only specify one type if you also specify a resource ID for <code>ComplianceResourceId</code>.',
          }),
      )
      .exactOptional(),
    TagKey: z
      .intersection(
        StringWithCharLimit128Schema,
        z
          .any()
          .meta({
            description:
              'The tag key that is applied to only those Amazon Web Services resources that you want to trigger an evaluation for the rule.',
          }),
      )
      .exactOptional(),
    TagValue: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description:
              'The tag value applied to only those Amazon Web Services resources that you want to trigger an evaluation for the rule. If you specify a value for <code>TagValue</code>, you must also specify a value for <code>TagKey</code>.',
          }),
      )
      .exactOptional(),
    ComplianceResourceId: z
      .intersection(
        BaseResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the only Amazon Web Services resource that you want to trigger an evaluation for the rule. If you specify a resource ID, you must specify one resource type for <code>ComplianceResourceTypes</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Defines which resources trigger an evaluation for an Config rule. The scope can include one or more resource types, a combination of a tag key and value, or a combination of one resource type and one resource ID. Specify a scope to constrain which resources trigger an evaluation for a rule. Otherwise, evaluations for the rule are triggered when any resource in your recording group changes in configuration.',
  })

export type Scope = z.infer<typeof ScopeSchema>

export const OwnerSchema = z.enum(['CUSTOM_LAMBDA', 'AWS', 'CUSTOM_POLICY'])

export type Owner = z.infer<typeof OwnerSchema>

export const EventSourceSchema = z.literal('aws.config')

export type EventSource = z.infer<typeof EventSourceSchema>

export const MessageTypeSchema = z.enum([
  'ConfigurationItemChangeNotification',
  'ConfigurationSnapshotDeliveryCompleted',
  'ScheduledNotification',
  'OversizedConfigurationItemChangeNotification',
])

export type MessageType = z.infer<typeof MessageTypeSchema>

export const MaximumExecutionFrequencySchema = z.enum([
  'One_Hour',
  'Three_Hours',
  'Six_Hours',
  'Twelve_Hours',
  'TwentyFour_Hours',
])

export type MaximumExecutionFrequency = z.infer<typeof MaximumExecutionFrequencySchema>

export const SourceDetailSchema = z
  .object({
    EventSource: z
      .intersection(
        EventSourceSchema,
        z
          .any()
          .meta({
            description:
              'The source of the event, such as an Amazon Web Services service, that triggers Config to evaluate your Amazon Web Services resources.',
          }),
      )
      .exactOptional(),
    MessageType: z
      .intersection(
        MessageTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of notification that triggers Config to run an evaluation for a rule. You can specify the following notification types:</p> <ul> <li> <p> <code>ConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers a configuration item as a result of a resource change.</p> </li> <li> <p> <code>OversizedConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers an oversized configuration item. Config may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.</p> </li> <li> <p> <code>ScheduledNotification</code> - Triggers a periodic evaluation at the frequency specified for <code>MaximumExecutionFrequency</code>.</p> </li> <li> <p> <code>ConfigurationSnapshotDeliveryCompleted</code> - Triggers a periodic evaluation when Config delivers a configuration snapshot.</p> </li> </ul> <p>If you want your custom rule to be triggered by configuration changes, specify two SourceDetail objects, one for <code>ConfigurationItemChangeNotification</code> and one for <code>OversizedConfigurationItemChangeNotification</code>.</p>',
          }),
      )
      .exactOptional(),
    MaximumExecutionFrequency: z
      .intersection(
        MaximumExecutionFrequencySchema,
        z
          .any()
          .meta({
            description:
              '<p>The frequency at which you want Config to run evaluations for a custom rule with a periodic trigger. If you specify a value for <code>MaximumExecutionFrequency</code>, then <code>MessageType</code> must use the <code>ScheduledNotification</code> value.</p> <note> <p>By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the <code>MaximumExecutionFrequency</code> parameter.</p> <p>Based on the valid value you choose, Config runs evaluations once for each valid value. For example, if you choose <code>Three_Hours</code>, Config runs evaluations once every three hours. In this case, <code>Three_Hours</code> is the frequency of this rule. </p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the source and the message types that trigger Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic. You can specify the parameter values for <code>SourceDetail</code> only for custom rules. ',
  })

export type SourceDetail = z.infer<typeof SourceDetailSchema>

export const SourceDetailsSchema = z.array(SourceDetailSchema).min(0).max(25)

export type SourceDetails = z.infer<typeof SourceDetailsSchema>

export const PolicyRuntimeSchema = z
  .string()
  .regex(/guard\-2\.x\.x/)
  .min(1)
  .max(64)

export type PolicyRuntime = z.infer<typeof PolicyRuntimeSchema>

export const PolicyTextSchema = z.string().min(0).max(10000)

export type PolicyText = z.infer<typeof PolicyTextSchema>

export const CustomPolicyDetailsSchema = z
  .object({
    PolicyRuntime: z.intersection(
      PolicyRuntimeSchema,
      z
        .any()
        .meta({
          description:
            'The runtime system for your Config Custom Policy rule. Guard is a policy-as-code language that allows you to write policies that are enforced by Config Custom Policy rules. For more information about Guard, see the <a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>.',
        }),
    ),
    PolicyText: z.intersection(
      PolicyTextSchema,
      z
        .any()
        .meta({
          description:
            'The policy definition containing the logic for your Config Custom Policy rule.',
        }),
    ),
    EnableDebugLogDelivery: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The boolean expression for enabling debug logging for your Config Custom Policy rule. The default value is <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the runtime system, policy definition, and whether debug logging enabled. You can specify the following CustomPolicyDetails parameter values only for Config Custom Policy rules.',
  })

export type CustomPolicyDetails = z.infer<typeof CustomPolicyDetailsSchema>

export const SourceSchema = z
  .object({
    Owner: z.intersection(
      OwnerSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether Amazon Web Services or the customer owns and manages the Config rule.</p> <p>Config Managed Rules are predefined rules owned by Amazon Web Services. For more information, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_use-managed-rules.html">Config Managed Rules</a> in the <i>Config developer guide</i>.</p> <p>Config Custom Rules are rules that you can develop either with Guard (<code>CUSTOM_POLICY</code>) or Lambda (<code>CUSTOM_LAMBDA</code>). For more information, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_develop-rules.html">Config Custom Rules </a> in the <i>Config developer guide</i>.</p>',
        }),
    ),
    SourceIdentifier: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description:
              '<p>For Config Managed rules, a predefined identifier from a list. For example, <code>IAM_PASSWORD_POLICY</code> is a managed rule. To reference a managed rule, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html">List of Config Managed Rules</a>.</p> <p>For Config Custom Lambda rules, the identifier is the Amazon Resource Name (ARN) of the rule\'s Lambda function, such as <code>arn:aws:lambda:us-east-2:123456789012:function:custom_rule_name</code>.</p> <p>For Config Custom Policy rules, this field will be ignored.</p>',
          }),
      )
      .exactOptional(),
    SourceDetails: z
      .intersection(
        SourceDetailsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Provides the source and the message types that cause Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.</p> <p>If the owner is set to <code>CUSTOM_POLICY</code>, the only acceptable values for the Config rule trigger message type are <code>ConfigurationItemChangeNotification</code> and <code>OversizedConfigurationItemChangeNotification</code>.</p>',
          }),
      )
      .exactOptional(),
    CustomPolicyDetails: z
      .intersection(
        CustomPolicyDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Provides the runtime system, policy definition, and whether debug logging is enabled. Required when owner is set to <code>CUSTOM_POLICY</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the CustomPolicyDetails, the rule owner (<code>Amazon Web Services</code> for managed rules, <code>CUSTOM_POLICY</code> for Custom Policy rules, and <code>CUSTOM_LAMBDA</code> for Custom Lambda rules), the rule identifier, and the events that cause the evaluation of your Amazon Web Services resources.',
  })

export type Source = z.infer<typeof SourceSchema>

export const ConfigRuleStateSchema = z.enum([
  'ACTIVE',
  'DELETING',
  'DELETING_RESULTS',
  'EVALUATING',
])

export type ConfigRuleState = z.infer<typeof ConfigRuleStateSchema>

export const EvaluationModeSchema = z.enum(['DETECTIVE', 'PROACTIVE'])

export type EvaluationMode = z.infer<typeof EvaluationModeSchema>

export const EvaluationModeConfigurationSchema = z
  .object({
    Mode: z
      .intersection(
        EvaluationModeSchema,
        z
          .any()
          .meta({
            description: 'The mode of an evaluation. The valid values are Detective or Proactive.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration object for Config rule evaluation mode. The Supported valid values are Detective or Proactive.',
  })

export type EvaluationModeConfiguration = z.infer<typeof EvaluationModeConfigurationSchema>

export const EvaluationModesSchema = z.array(EvaluationModeConfigurationSchema)

export type EvaluationModes = z.infer<typeof EvaluationModesSchema>

export const ConfigRuleSchema = z
  .object({
    ConfigRuleName: z
      .intersection(
        ConfigRuleNameSchema,
        z
          .any()
          .meta({
            description:
              'The name that you assign to the Config rule. The name is required if you are adding a new rule.',
          }),
      )
      .exactOptional(),
    ConfigRuleArn: z
      .intersection(
        StringWithCharLimit256Schema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Config rule.' }),
      )
      .exactOptional(),
    ConfigRuleId: z
      .intersection(
        StringWithCharLimit64Schema,
        z.any().meta({ description: 'The ID of the Config rule.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        EmptiableStringWithCharLimit256Schema,
        z.any().meta({ description: 'The description that you provide for the Config rule.' }),
      )
      .exactOptional(),
    Scope: z
      .intersection(
        ScopeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Defines which resources can trigger an evaluation for the rule. The scope can include one or more resource types, a combination of one resource type and one resource ID, or a combination of a tag key and value. Specify a scope to constrain the resources that can trigger an evaluation for the rule. If you do not specify a scope, evaluations are triggered when any resource in the recording group changes.</p> <note> <p>The scope can be empty. </p> </note>',
          }),
      )
      .exactOptional(),
    Source: z.intersection(
      SourceSchema,
      z
        .any()
        .meta({
          description:
            'Provides the rule owner (<code>Amazon Web Services</code> for managed rules, <code>CUSTOM_POLICY</code> for Custom Policy rules, and <code>CUSTOM_LAMBDA</code> for Custom Lambda rules), the rule identifier, and the notifications that cause the function to evaluate your Amazon Web Services resources.',
        }),
    ),
    InputParameters: z
      .intersection(
        StringWithCharLimit1024Schema,
        z
          .any()
          .meta({
            description:
              'A string, in JSON format, that is passed to the Config rule Lambda function.',
          }),
      )
      .exactOptional(),
    MaximumExecutionFrequency: z
      .intersection(
        MaximumExecutionFrequencySchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum frequency with which Config runs evaluations for a rule. You can specify a value for <code>MaximumExecutionFrequency</code> when:</p> <ul> <li> <p>This is for an Config managed rule that is triggered at a periodic frequency.</p> </li> <li> <p>Your custom rule is triggered when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.</p> </li> </ul> <note> <p>By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the <code>MaximumExecutionFrequency</code> parameter.</p> </note>',
          }),
      )
      .exactOptional(),
    ConfigRuleState: z
      .intersection(
        ConfigRuleStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the Config rule is active or is currently being deleted by Config. It can also indicate the evaluation status for the Config rule.</p> <p>Config sets the state of the rule to <code>EVALUATING</code> temporarily after you use the <code>StartConfigRulesEvaluation</code> request to evaluate your resources against the Config rule.</p> <p>Config sets the state of the rule to <code>DELETING_RESULTS</code> temporarily after you use the <code>DeleteEvaluationResults</code> request to delete the current evaluation results for the Config rule.</p> <p>Config temporarily sets the state of a rule to <code>DELETING</code> after you use the <code>DeleteConfigRule</code> request to delete the rule. After Config deletes the rule, the rule and all of its evaluations are erased and are no longer available.</p>',
          }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description:
              '<p>Service principal name of the service that created the rule.</p> <note> <p>The field is populated only if the service-linked rule is created by a service. The field is empty if you create your own rule.</p> </note>',
          }),
      )
      .exactOptional(),
    EvaluationModes: z
      .intersection(
        EvaluationModesSchema,
        z
          .any()
          .meta({
            description:
              'The modes the Config rule can be evaluated in. The valid values are distinct objects. By default, the value is Detective evaluation mode only.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Config rules evaluate the configuration settings of your Amazon Web Services resources. A rule can run when Config detects a configuration change to an Amazon Web Services resource or at a periodic frequency that you choose (for example, every 24 hours). There are two types of rules: <i>Config Managed Rules</i> and <i>Config Custom Rules</i>.</p> <p>Config Managed Rules are predefined, customizable rules created by Config. For a list of managed rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html">List of Config Managed Rules</a>.</p> <p>Config Custom Rules are rules that you create from scratch. There are two ways to create Config custom rules: with Lambda functions (<a href="https://docs.aws.amazon.com/config/latest/developerguide/gettingstarted-concepts.html#gettingstarted-concepts-function"> Lambda Developer Guide</a>) and with Guard (<a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>), a policy-as-code language. Config custom rules created with Lambda are called <i>Config Custom Lambda Rules</i> and Config custom rules created with Guard are called <i>Config Custom Policy Rules</i>.</p> <p>For more information about developing and using Config rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config.html">Evaluating Resource with Config Rules</a> in the <i>Config Developer Guide</i>.</p> <note> <p>You can use the Amazon Web Services CLI and Amazon Web Services SDKs if you want to create a rule that triggers evaluations for your resources when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.</p> </note>',
  })

export type ConfigRule = z.infer<typeof ConfigRuleSchema>

export const ConfigRulesSchema = z.array(ConfigRuleSchema)

export type ConfigRules = z.infer<typeof ConfigRulesSchema>

export const DescribeConfigRulesResponseSchema = z
  .object({
    ConfigRules: z
      .intersection(
        ConfigRulesSchema,
        z.any().meta({ description: 'The details about your Config rules.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string that you use in a subsequent request to get the next page of results in a paginated response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeConfigRulesResponse = z.infer<typeof DescribeConfigRulesResponseSchema>

export const DescribeConfigRulesFiltersSchema = z
  .object({
    EvaluationMode: z
      .intersection(
        EvaluationModeSchema,
        z
          .any()
          .meta({
            description: 'The mode of an evaluation. The valid values are Detective or Proactive.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns a filtered list of Detective or Proactive Config rules. By default, if the filter is not defined, this API returns an unfiltered list. For more information on Detective or Proactive Config rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config-rules.html"> <b>Evaluation Mode</b> </a> in the Config Developer Guide.',
  })

export type DescribeConfigRulesFilters = z.infer<typeof DescribeConfigRulesFiltersSchema>

export const DescribeConfigRulesRequestSchema = z
  .object({
    ConfigRuleNames: z
      .intersection(
        ConfigRuleNamesSchema,
        z
          .any()
          .meta({
            description:
              'The names of the Config rules for which you want details. If you do not specify any names, Config returns details for all your rules.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        DescribeConfigRulesFiltersSchema,
        z
          .any()
          .meta({
            description:
              'Returns a list of Detective or Proactive Config rules. By default, this API returns an unfiltered list. For more information on Detective or Proactive Config rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config-rules.html"> <b>Evaluation Mode</b> </a> in the Config Developer Guide.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeConfigRulesRequest = z.infer<typeof DescribeConfigRulesRequestSchema>

export const AggregatedSourceTypeSchema = z.enum(['ACCOUNT', 'ORGANIZATION'])

export type AggregatedSourceType = z.infer<typeof AggregatedSourceTypeSchema>

export const AggregatedSourceStatusTypeSchema = z.enum(['FAILED', 'SUCCEEDED', 'OUTDATED'])

export type AggregatedSourceStatusType = z.infer<typeof AggregatedSourceStatusTypeSchema>

export const AggregatedSourceStatusSchema = z
  .object({
    SourceId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The source account ID or an organization.' }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        AggregatedSourceTypeSchema,
        z.any().meta({ description: 'The source account or an organization.' }),
      )
      .exactOptional(),
    AwsRegion: z
      .intersection(
        AwsRegionSchema,
        z.any().meta({ description: 'The region authorized to collect aggregated data.' }),
      )
      .exactOptional(),
    LastUpdateStatus: z
      .intersection(
        AggregatedSourceStatusTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters the last updated status type.</p> <ul> <li> <p>Valid value FAILED indicates errors while moving data.</p> </li> <li> <p>Valid value SUCCEEDED indicates the data was successfully moved.</p> </li> <li> <p>Valid value OUTDATED indicates the data is not the most recent.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LastUpdateTime: z
      .intersection(DateSchema, z.any().meta({ description: 'The time of the last update.' }))
      .exactOptional(),
    LastErrorCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The error code that Config returned when the source account aggregation last failed.',
          }),
      )
      .exactOptional(),
    LastErrorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The message indicating that the source account aggregation failed due to an error.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The current sync status between the source and the aggregator account.' })

export type AggregatedSourceStatus = z.infer<typeof AggregatedSourceStatusSchema>

export const AggregatedSourceStatusListSchema = z.array(AggregatedSourceStatusSchema)

export type AggregatedSourceStatusList = z.infer<typeof AggregatedSourceStatusListSchema>

export const DescribeConfigurationAggregatorSourcesStatusResponseSchema = z.object({
  AggregatedSourceStatusList: z
    .intersection(
      AggregatedSourceStatusListSchema,
      z.any().meta({ description: 'Returns an AggregatedSourceStatus object. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeConfigurationAggregatorSourcesStatusResponse = z.infer<
  typeof DescribeConfigurationAggregatorSourcesStatusResponseSchema
>

export const AggregatedSourceStatusTypeListSchema = z.array(AggregatedSourceStatusTypeSchema).min(1)

export type AggregatedSourceStatusTypeList = z.infer<typeof AggregatedSourceStatusTypeListSchema>

export const DescribeConfigurationAggregatorSourcesStatusRequestSchema = z.object({
  ConfigurationAggregatorName: z.intersection(
    ConfigurationAggregatorNameSchema,
    z.any().meta({ description: 'The name of the configuration aggregator.' }),
  ),
  UpdateStatus: z
    .intersection(
      AggregatedSourceStatusTypeListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Filters the status type.</p> <ul> <li> <p>Valid value FAILED indicates errors while moving data.</p> </li> <li> <p>Valid value SUCCEEDED indicates the data was successfully moved.</p> </li> <li> <p>Valid value OUTDATED indicates the data is not the most recent.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of AggregatorSourceStatus returned on each page. The default is maximum. If you specify 0, Config uses the default.',
        }),
    )
    .exactOptional(),
})

export type DescribeConfigurationAggregatorSourcesStatusRequest = z.infer<
  typeof DescribeConfigurationAggregatorSourcesStatusRequestSchema
>

export const ConfigurationAggregatorArnSchema = z
  .string()
  .regex(/arn:aws[a-z\-]*:config:[a-z\-\d]+:\d+:config-aggregator\/config-aggregator-[a-z\d]+/)

export type ConfigurationAggregatorArn = z.infer<typeof ConfigurationAggregatorArnSchema>

export const AccountAggregationSourceAccountListSchema = z.array(AccountIdSchema).min(1)

export type AccountAggregationSourceAccountList = z.infer<
  typeof AccountAggregationSourceAccountListSchema
>

export const AggregatorRegionListSchema = z.array(StringSchema).min(1)

export type AggregatorRegionList = z.infer<typeof AggregatorRegionListSchema>

export const AccountAggregationSourceSchema = z
  .object({
    AccountIds: z.intersection(
      AccountAggregationSourceAccountListSchema,
      z.any().meta({ description: 'The 12-digit account ID of the account being aggregated. ' }),
    ),
    AllAwsRegions: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'If true, aggregate existing Config regions and future regions.' }),
      )
      .exactOptional(),
    AwsRegions: z
      .intersection(
        AggregatorRegionListSchema,
        z.any().meta({ description: 'The source regions being aggregated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A collection of accounts and regions.' })

export type AccountAggregationSource = z.infer<typeof AccountAggregationSourceSchema>

export const AccountAggregationSourceListSchema = z
  .array(AccountAggregationSourceSchema)
  .min(0)
  .max(1)

export type AccountAggregationSourceList = z.infer<typeof AccountAggregationSourceListSchema>

export const OrganizationAggregationSourceSchema = z
  .object({
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'ARN of the IAM role used to retrieve Amazon Web Services Organization details associated with the aggregator account.',
        }),
    ),
    AwsRegions: z
      .intersection(
        AggregatorRegionListSchema,
        z.any().meta({ description: 'The source regions being aggregated.' }),
      )
      .exactOptional(),
    AllAwsRegions: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'If true, aggregate existing Config regions and future regions.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This object contains regions to set up the aggregator and an IAM role to retrieve organization details.',
  })

export type OrganizationAggregationSource = z.infer<typeof OrganizationAggregationSourceSchema>

export const ConfigurationAggregatorSchema = z
  .object({
    ConfigurationAggregatorName: z
      .intersection(
        ConfigurationAggregatorNameSchema,
        z.any().meta({ description: 'The name of the aggregator.' }),
      )
      .exactOptional(),
    ConfigurationAggregatorArn: z
      .intersection(
        ConfigurationAggregatorArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the aggregator.' }),
      )
      .exactOptional(),
    AccountAggregationSources: z
      .intersection(
        AccountAggregationSourceListSchema,
        z
          .any()
          .meta({
            description: 'Provides a list of source accounts and regions to be aggregated.',
          }),
      )
      .exactOptional(),
    OrganizationAggregationSource: z
      .intersection(
        OrganizationAggregationSourceSchema,
        z
          .any()
          .meta({ description: 'Provides an organization and list of regions to be aggregated.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The time stamp when the configuration aggregator was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(DateSchema, z.any().meta({ description: 'The time of the last update.' }))
      .exactOptional(),
    CreatedBy: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description: 'Amazon Web Services service that created the configuration aggregator.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details about the configuration aggregator, including information about source accounts, regions, and metadata of the aggregator. ',
  })

export type ConfigurationAggregator = z.infer<typeof ConfigurationAggregatorSchema>

export const ConfigurationAggregatorListSchema = z.array(ConfigurationAggregatorSchema)

export type ConfigurationAggregatorList = z.infer<typeof ConfigurationAggregatorListSchema>

export const DescribeConfigurationAggregatorsResponseSchema = z.object({
  ConfigurationAggregators: z
    .intersection(
      ConfigurationAggregatorListSchema,
      z.any().meta({ description: 'Returns a ConfigurationAggregators object.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeConfigurationAggregatorsResponse = z.infer<
  typeof DescribeConfigurationAggregatorsResponseSchema
>

export const ConfigurationAggregatorNameListSchema = z
  .array(ConfigurationAggregatorNameSchema)
  .min(0)
  .max(10)

export type ConfigurationAggregatorNameList = z.infer<typeof ConfigurationAggregatorNameListSchema>

export const DescribeConfigurationAggregatorsRequestSchema = z.object({
  ConfigurationAggregatorNames: z
    .intersection(
      ConfigurationAggregatorNameListSchema,
      z.any().meta({ description: 'The name of the configuration aggregators.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of configuration aggregators returned on each page. The default is maximum. If you specify 0, Config uses the default.',
        }),
    )
    .exactOptional(),
})

export type DescribeConfigurationAggregatorsRequest = z.infer<
  typeof DescribeConfigurationAggregatorsRequestSchema
>

export const RecorderStatusSchema = z.enum(['Pending', 'Success', 'Failure'])

export type RecorderStatus = z.infer<typeof RecorderStatusSchema>

export const ConfigurationRecorderStatusSchema = z
  .object({
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the configuration recorder.' }),
      )
      .exactOptional(),
    lastStartTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time the recorder was last started.' }),
      )
      .exactOptional(),
    lastStopTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time the recorder was last stopped.' }),
      )
      .exactOptional(),
    recording: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Specifies whether or not the recorder is currently recording.' }),
      )
      .exactOptional(),
    lastStatus: z
      .intersection(
        RecorderStatusSchema,
        z
          .any()
          .meta({
            description: 'The status of the latest recording event processed by the recorder.',
          }),
      )
      .exactOptional(),
    lastErrorCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The latest error code from when the recorder last failed.' }),
      )
      .exactOptional(),
    lastErrorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The latest error message from when the recorder last failed.' }),
      )
      .exactOptional(),
    lastStatusChangeTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The time of the latest change in status of an recording event processed by the recorder.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The current status of the configuration recorder.</p> <note> <p>For a detailed status of recording events over time, add your Config events to CloudWatch metrics and use CloudWatch metrics.</p> </note>',
  })

export type ConfigurationRecorderStatus = z.infer<typeof ConfigurationRecorderStatusSchema>

export const ConfigurationRecorderStatusListSchema = z.array(ConfigurationRecorderStatusSchema)

export type ConfigurationRecorderStatusList = z.infer<typeof ConfigurationRecorderStatusListSchema>

export const DescribeConfigurationRecorderStatusResponseSchema = z
  .object({
    ConfigurationRecordersStatus: z
      .intersection(
        ConfigurationRecorderStatusListSchema,
        z.any().meta({ description: 'A list that contains status of the specified recorders.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The output for the <a>DescribeConfigurationRecorderStatus</a> action, in JSON format.',
  })

export type DescribeConfigurationRecorderStatusResponse = z.infer<
  typeof DescribeConfigurationRecorderStatusResponseSchema
>

export const ConfigurationRecorderNameListSchema = z.array(RecorderNameSchema)

export type ConfigurationRecorderNameList = z.infer<typeof ConfigurationRecorderNameListSchema>

export const DescribeConfigurationRecorderStatusRequestSchema = z
  .object({
    ConfigurationRecorderNames: z
      .intersection(
        ConfigurationRecorderNameListSchema,
        z
          .any()
          .meta({
            description:
              'The name(s) of the configuration recorder. If the name is not specified, the action returns the current status of all the configuration recorders associated with the account.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <a>DescribeConfigurationRecorderStatus</a> action.' })

export type DescribeConfigurationRecorderStatusRequest = z.infer<
  typeof DescribeConfigurationRecorderStatusRequestSchema
>

export const AllSupportedSchema = z.boolean()

export type AllSupported = z.infer<typeof AllSupportedSchema>

export const IncludeGlobalResourceTypesSchema = z.boolean()

export type IncludeGlobalResourceTypes = z.infer<typeof IncludeGlobalResourceTypesSchema>

export const ResourceTypeListSchema = z.array(ResourceTypeSchema)

export type ResourceTypeList = z.infer<typeof ResourceTypeListSchema>

export const RecordingGroupSchema = z
  .object({
    allSupported: z
      .intersection(
        AllSupportedSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether Config records configuration changes for every supported type of regional resource.</p> <p>If you set this option to <code>true</code>, when Config adds support for a new type of regional resource, it starts recording resources of that type automatically.</p> <p>If you set this option to <code>true</code>, you cannot enumerate a list of <code>resourceTypes</code>.</p>',
          }),
      )
      .exactOptional(),
    includeGlobalResourceTypes: z
      .intersection(
        IncludeGlobalResourceTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether Config includes all supported types of global resources (for example, IAM resources) with the resources that it records.</p> <p>Before you can set this option to <code>true</code>, you must set the <code>allSupported</code> option to <code>true</code>.</p> <p>If you set this option to <code>true</code>, when Config adds support for a new type of global resource, it starts recording resources of that type automatically.</p> <p>The configuration details for any global resource are the same in all regions. To prevent duplicate configuration items, you should consider customizing Config in only one region to record global resources.</p>',
          }),
      )
      .exactOptional(),
    resourceTypes: z
      .intersection(
        ResourceTypeListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A comma-separated list that specifies the types of Amazon Web Services resources for which Config records configuration changes (for example, <code>AWS::EC2::Instance</code> or <code>AWS::CloudTrail::Trail</code>).</p> <p>To record all configuration changes, you must set the <code>allSupported</code> option to <code>true</code>.</p> <p>If you set the <code>AllSupported</code> option to false and populate the <code>ResourceTypes</code> option with values, when Config adds support for a new type of resource, it will not record resources of that type unless you manually add that type to your recording group.</p> <p>For a list of valid <code>resourceTypes</code> values, see the <b>resourceType Value</b> column in <a href="https://docs.aws.amazon.com/config/latest/developerguide/resource-config-reference.html#supported-resources">Supported Amazon Web Services resource Types</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies which Amazon Web Services resource types Config records for configuration changes. In the recording group, you specify whether you want to record all supported resource types or only specific types of resources.</p> <p>By default, Config records the configuration changes for all supported types of <i>regional resources</i> that Config discovers in the region in which it is running. Regional resources are tied to a region and can be used only in that region. Examples of regional resources are EC2 instances and EBS volumes.</p> <p>You can also have Config record supported types of <i>global resources</i>. Global resources are not tied to a specific region and can be used in all regions. The global resource types that Config supports include IAM users, groups, roles, and customer managed policies.</p> <important> <p>Global resource types onboarded to Config recording after February 2022 will only be recorded in the service\'s home region for the commercial partition and Amazon Web Services GovCloud (US) West for the GovCloud partition. You can view the Configuration Items for these new global resource types only in their home region and Amazon Web Services GovCloud (US) West.</p> <p>Supported global resource types onboarded before February 2022 such as <code>AWS::IAM::Group</code>, <code>AWS::IAM::Policy</code>, <code>AWS::IAM::Role</code>, <code>AWS::IAM::User</code> remain unchanged, and they will continue to deliver Configuration Items in all supported regions in Config. The change will only affect new global resource types onboarded after February 2022.</p> <p>To record global resource types onboarded after February 2022, enable All Supported Resource Types in the home region of the global resource type you want to record.</p> </important> <p>If you don\'t want Config to record all resources, you can specify which types of resources it will record with the <code>resourceTypes</code> parameter.</p> <p>For a list of supported resource types, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/resource-config-reference.html#supported-resources">Supported Resource Types</a>.</p> <p>For more information and a table of the Home Regions for Global Resource Types Onboarded after February 2022, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/select-resources.html">Selecting Which Resources Config Records</a>.</p>',
  })

export type RecordingGroup = z.infer<typeof RecordingGroupSchema>

export const ConfigurationRecorderSchema = z
  .object({
    name: z
      .intersection(
        RecorderNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the recorder. By default, Config automatically assigns the name "default" when creating the configuration recorder. You cannot change the assigned name.',
          }),
      )
      .exactOptional(),
    roleARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Amazon Resource Name (ARN) of the IAM role used to describe the Amazon Web Services resources associated with the account.</p> <note> <p>While the API model does not require this field, the server will reject a request without a defined roleARN for the configuration recorder.</p> </note>',
          }),
      )
      .exactOptional(),
    recordingGroup: z
      .intersection(
        RecordingGroupSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the types of Amazon Web Services resources for which Config records configuration changes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the recording of configuration changes of an Amazon Web Services resource.',
  })

export type ConfigurationRecorder = z.infer<typeof ConfigurationRecorderSchema>

export const ConfigurationRecorderListSchema = z.array(ConfigurationRecorderSchema)

export type ConfigurationRecorderList = z.infer<typeof ConfigurationRecorderListSchema>

export const DescribeConfigurationRecordersResponseSchema = z
  .object({
    ConfigurationRecorders: z
      .intersection(
        ConfigurationRecorderListSchema,
        z
          .any()
          .meta({
            description:
              'A list that contains the descriptions of the specified configuration recorders.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for the <a>DescribeConfigurationRecorders</a> action.' })

export type DescribeConfigurationRecordersResponse = z.infer<
  typeof DescribeConfigurationRecordersResponseSchema
>

export const DescribeConfigurationRecordersRequestSchema = z
  .object({
    ConfigurationRecorderNames: z
      .intersection(
        ConfigurationRecorderNameListSchema,
        z.any().meta({ description: 'A list of configuration recorder names.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <a>DescribeConfigurationRecorders</a> action.' })

export type DescribeConfigurationRecordersRequest = z.infer<
  typeof DescribeConfigurationRecordersRequestSchema
>

export const ControlsListSchema = z.array(StringWithCharLimit128Schema).min(0).max(20)

export type ControlsList = z.infer<typeof ControlsListSchema>

export const ConformancePackRuleComplianceSchema = z
  .object({
    ConfigRuleName: z
      .intersection(ConfigRuleNameSchema, z.any().meta({ description: 'Name of the Config rule.' }))
      .exactOptional(),
    ComplianceType: z
      .intersection(
        ConformancePackComplianceTypeSchema,
        z.any().meta({ description: 'Compliance of the Config rule.' }),
      )
      .exactOptional(),
    Controls: z
      .intersection(
        ControlsListSchema,
        z
          .any()
          .meta({
            description:
              'Controls for the conformance pack. A control is a process to prevent or detect problems while meeting objectives. A control can align with a specific compliance regime or map to internal controls defined by an organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Compliance information of one or more Config rules within a conformance pack. You can filter using Config rule names and compliance types.',
  })

export type ConformancePackRuleCompliance = z.infer<typeof ConformancePackRuleComplianceSchema>

export const ConformancePackRuleComplianceListSchema = z
  .array(ConformancePackRuleComplianceSchema)
  .min(0)
  .max(1000)

export type ConformancePackRuleComplianceList = z.infer<
  typeof ConformancePackRuleComplianceListSchema
>

export const DescribeConformancePackComplianceResponseSchema = z.object({
  ConformancePackName: z.intersection(
    ConformancePackNameSchema,
    z.any().meta({ description: 'Name of the conformance pack.' }),
  ),
  ConformancePackRuleComplianceList: z.intersection(
    ConformancePackRuleComplianceListSchema,
    z
      .any()
      .meta({
        description: 'Returns a list of <code>ConformancePackRuleCompliance</code> objects.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeConformancePackComplianceResponse = z.infer<
  typeof DescribeConformancePackComplianceResponseSchema
>

export const ConformancePackConfigRuleNamesSchema = z
  .array(StringWithCharLimit64Schema)
  .min(0)
  .max(10)

export type ConformancePackConfigRuleNames = z.infer<typeof ConformancePackConfigRuleNamesSchema>

export const ConformancePackComplianceFiltersSchema = z
  .object({
    ConfigRuleNames: z
      .intersection(
        ConformancePackConfigRuleNamesSchema,
        z.any().meta({ description: 'Filters the results by Config rule names.' }),
      )
      .exactOptional(),
    ComplianceType: z
      .intersection(
        ConformancePackComplianceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters the results by compliance.</p> <p>The allowed values are <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. <code>INSUFFICIENT_DATA</code> is not supported.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filters the conformance pack by compliance types and Config rule names.' })

export type ConformancePackComplianceFilters = z.infer<
  typeof ConformancePackComplianceFiltersSchema
>

export const DescribeConformancePackComplianceLimitSchema = z.int().min(0).max(1000)

export type DescribeConformancePackComplianceLimit = z.infer<
  typeof DescribeConformancePackComplianceLimitSchema
>

export const DescribeConformancePackComplianceRequestSchema = z.object({
  ConformancePackName: z.intersection(
    ConformancePackNameSchema,
    z.any().meta({ description: 'Name of the conformance pack.' }),
  ),
  Filters: z
    .intersection(
      ConformancePackComplianceFiltersSchema,
      z.any().meta({ description: 'A <code>ConformancePackComplianceFilters</code> object.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      DescribeConformancePackComplianceLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of Config rules within a conformance pack are returned on each page.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeConformancePackComplianceRequest = z.infer<
  typeof DescribeConformancePackComplianceRequestSchema
>

export const NoSuchConfigRuleInConformancePackExceptionSchema = z.any()

export type NoSuchConfigRuleInConformancePackException = z.infer<
  typeof NoSuchConfigRuleInConformancePackExceptionSchema
>

export const ConformancePackIdSchema = z.string().min(1).max(1024)

export type ConformancePackId = z.infer<typeof ConformancePackIdSchema>

export const ConformancePackArnSchema = z.string().min(1).max(2048)

export type ConformancePackArn = z.infer<typeof ConformancePackArnSchema>

export const ConformancePackStateSchema = z.enum([
  'CREATE_IN_PROGRESS',
  'CREATE_COMPLETE',
  'CREATE_FAILED',
  'DELETE_IN_PROGRESS',
  'DELETE_FAILED',
])

export type ConformancePackState = z.infer<typeof ConformancePackStateSchema>

export const StackArnSchema = z.string().min(1).max(2048)

export type StackArn = z.infer<typeof StackArnSchema>

export const ConformancePackStatusReasonSchema = z.string().min(0).max(2000)

export type ConformancePackStatusReason = z.infer<typeof ConformancePackStatusReasonSchema>

export const ConformancePackStatusDetailSchema = z
  .object({
    ConformancePackName: z.intersection(
      ConformancePackNameSchema,
      z.any().meta({ description: 'Name of the conformance pack.' }),
    ),
    ConformancePackId: z.intersection(
      ConformancePackIdSchema,
      z.any().meta({ description: 'ID of the conformance pack.' }),
    ),
    ConformancePackArn: z.intersection(
      ConformancePackArnSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of comformance pack.' }),
    ),
    ConformancePackState: z.intersection(
      ConformancePackStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates deployment status of conformance pack.</p> <p>Config sets the state of the conformance pack to:</p> <ul> <li> <p>CREATE_IN_PROGRESS when a conformance pack creation is in progress for an account.</p> </li> <li> <p>CREATE_COMPLETE when a conformance pack has been successfully created in your account.</p> </li> <li> <p>CREATE_FAILED when a conformance pack creation failed in your account.</p> </li> <li> <p>DELETE_IN_PROGRESS when a conformance pack deletion is in progress. </p> </li> <li> <p>DELETE_FAILED when a conformance pack deletion failed in your account.</p> </li> </ul>',
        }),
    ),
    StackArn: z.intersection(
      StackArnSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of CloudFormation stack. ' }),
    ),
    ConformancePackStatusReason: z
      .intersection(
        ConformancePackStatusReasonSchema,
        z.any().meta({ description: 'The reason of conformance pack creation failure.' }),
      )
      .exactOptional(),
    LastUpdateRequestedTime: z.intersection(
      DateSchema,
      z
        .any()
        .meta({
          description: 'Last time when conformation pack creation and update was requested.',
        }),
    ),
    LastUpdateCompletedTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'Last time when conformation pack creation and update was successful.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Status details of a conformance pack.' })

export type ConformancePackStatusDetail = z.infer<typeof ConformancePackStatusDetailSchema>

export const ConformancePackStatusDetailsListSchema = z
  .array(ConformancePackStatusDetailSchema)
  .min(0)
  .max(25)

export type ConformancePackStatusDetailsList = z.infer<
  typeof ConformancePackStatusDetailsListSchema
>

export const DescribeConformancePackStatusResponseSchema = z.object({
  ConformancePackStatusDetails: z
    .intersection(
      ConformancePackStatusDetailsListSchema,
      z.any().meta({ description: 'A list of <code>ConformancePackStatusDetail</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeConformancePackStatusResponse = z.infer<
  typeof DescribeConformancePackStatusResponseSchema
>

export const ConformancePackNamesListSchema = z.array(ConformancePackNameSchema).min(0).max(25)

export type ConformancePackNamesList = z.infer<typeof ConformancePackNamesListSchema>

export const PageSizeLimitSchema = z.int().min(0).max(20)

export type PageSizeLimit = z.infer<typeof PageSizeLimitSchema>

export const DescribeConformancePackStatusRequestSchema = z.object({
  ConformancePackNames: z
    .intersection(
      ConformancePackNamesListSchema,
      z.any().meta({ description: 'Comma-separated list of conformance pack names.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PageSizeLimitSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of conformance packs status returned on each page.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeConformancePackStatusRequest = z.infer<
  typeof DescribeConformancePackStatusRequestSchema
>

export const DeliveryS3BucketSchema = z.string().min(0).max(63)

export type DeliveryS3Bucket = z.infer<typeof DeliveryS3BucketSchema>

export const DeliveryS3KeyPrefixSchema = z.string().min(0).max(1024)

export type DeliveryS3KeyPrefix = z.infer<typeof DeliveryS3KeyPrefixSchema>

export const ParameterNameSchema = z.string().min(0).max(255)

export type ParameterName = z.infer<typeof ParameterNameSchema>

export const ParameterValueSchema = z.string().min(0).max(4096)

export type ParameterValue = z.infer<typeof ParameterValueSchema>

export const ConformancePackInputParameterSchema = z
  .object({
    ParameterName: z.intersection(
      ParameterNameSchema,
      z.any().meta({ description: 'One part of a key-value pair.' }),
    ),
    ParameterValue: z.intersection(
      ParameterValueSchema,
      z.any().meta({ description: 'Another part of the key-value pair. ' }),
    ),
  })
  .meta({
    description:
      'Input parameters in the form of key-value pairs for the conformance pack, both of which you define. Keys can have a maximum character length of 255 characters, and values can have a maximum length of 4096 characters.',
  })

export type ConformancePackInputParameter = z.infer<typeof ConformancePackInputParameterSchema>

export const ConformancePackInputParametersSchema = z
  .array(ConformancePackInputParameterSchema)
  .min(0)
  .max(60)

export type ConformancePackInputParameters = z.infer<typeof ConformancePackInputParametersSchema>

export const SSMDocumentNameSchema = z.string().regex(/^[a-zA-Z0-9_\-.:\/]{3,200}$/)

export type SSMDocumentName = z.infer<typeof SSMDocumentNameSchema>

export const SSMDocumentVersionSchema = z.string().regex(/([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)/)

export type SSMDocumentVersion = z.infer<typeof SSMDocumentVersionSchema>

export const TemplateSSMDocumentDetailsSchema = z
  .object({
    DocumentName: z.intersection(
      SSMDocumentNameSchema,
      z
        .any()
        .meta({
          description:
            'The name or Amazon Resource Name (ARN) of the SSM document to use to create a conformance pack. If you use the document name, Config checks only your account and Amazon Web Services Region for the SSM document. If you want to use an SSM document from another Region or account, you must provide the ARN.',
        }),
    ),
    DocumentVersion: z
      .intersection(
        SSMDocumentVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version of the SSM document to use to create a conformance pack. By default, Config uses the latest version.</p> <note> <p>This field is optional.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>This API allows you to create a conformance pack template with an Amazon Web Services Systems Manager document (SSM document). To deploy a conformance pack using an SSM document, first create an SSM document with conformance pack content, and then provide the <code>DocumentName</code> in the <a href="https://docs.aws.amazon.com/config/latest/APIReference/API_PutConformancePack.html">PutConformancePack API</a>. You can also provide the <code>DocumentVersion</code>.</p> <p>The <code>TemplateSSMDocumentDetails</code> object contains the name of the SSM document and the version of the SSM document.</p>',
  })

export type TemplateSSMDocumentDetails = z.infer<typeof TemplateSSMDocumentDetailsSchema>

export const ConformancePackDetailSchema = z
  .object({
    ConformancePackName: z.intersection(
      ConformancePackNameSchema,
      z.any().meta({ description: 'Name of the conformance pack.' }),
    ),
    ConformancePackArn: z.intersection(
      ConformancePackArnSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the conformance pack.' }),
    ),
    ConformancePackId: z.intersection(
      ConformancePackIdSchema,
      z.any().meta({ description: 'ID of the conformance pack.' }),
    ),
    DeliveryS3Bucket: z
      .intersection(
        DeliveryS3BucketSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the Amazon S3 bucket where Config stores conformance pack templates. </p> <note> <p>This field is optional.</p> </note>',
          }),
      )
      .exactOptional(),
    DeliveryS3KeyPrefix: z
      .intersection(
        DeliveryS3KeyPrefixSchema,
        z
          .any()
          .meta({
            description:
              '<p>The prefix for the Amazon S3 bucket.</p> <note> <p>This field is optional.</p> </note>',
          }),
      )
      .exactOptional(),
    ConformancePackInputParameters: z
      .intersection(
        ConformancePackInputParametersSchema,
        z
          .any()
          .meta({ description: 'A list of <code>ConformancePackInputParameter</code> objects.' }),
      )
      .exactOptional(),
    LastUpdateRequestedTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The last time a conformation pack update was requested. ' }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services service that created the conformance pack.',
          }),
      )
      .exactOptional(),
    TemplateSSMDocumentDetails: z
      .intersection(
        TemplateSSMDocumentDetailsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains the name or Amazon Resource Name (ARN) of the Amazon Web Services Systems Manager document (SSM document) and the version of the SSM document that is used to create a conformance pack.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns details of a conformance pack. A conformance pack is a collection of Config rules and remediation actions that can be easily deployed in an account and a region.',
  })

export type ConformancePackDetail = z.infer<typeof ConformancePackDetailSchema>

export const ConformancePackDetailListSchema = z.array(ConformancePackDetailSchema).min(0).max(25)

export type ConformancePackDetailList = z.infer<typeof ConformancePackDetailListSchema>

export const DescribeConformancePacksResponseSchema = z.object({
  ConformancePackDetails: z
    .intersection(
      ConformancePackDetailListSchema,
      z
        .any()
        .meta({ description: 'Returns a list of <code>ConformancePackDetail</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeConformancePacksResponse = z.infer<
  typeof DescribeConformancePacksResponseSchema
>

export const DescribeConformancePacksRequestSchema = z.object({
  ConformancePackNames: z
    .intersection(
      ConformancePackNamesListSchema,
      z
        .any()
        .meta({
          description:
            'Comma-separated list of conformance pack names for which you want details. If you do not specify any names, Config returns details for all your conformance packs. ',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PageSizeLimitSchema,
      z
        .any()
        .meta({ description: 'The maximum number of conformance packs returned on each page.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeConformancePacksRequest = z.infer<typeof DescribeConformancePacksRequestSchema>

export const DeliveryStatusSchema = z.enum(['Success', 'Failure', 'Not_Applicable'])

export type DeliveryStatus = z.infer<typeof DeliveryStatusSchema>

export const ConfigExportDeliveryInfoSchema = z
  .object({
    lastStatus: z
      .intersection(
        DeliveryStatusSchema,
        z.any().meta({ description: 'Status of the last attempted delivery.' }),
      )
      .exactOptional(),
    lastErrorCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The error code from the last attempted delivery.' }),
      )
      .exactOptional(),
    lastErrorMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The error message from the last attempted delivery.' }),
      )
      .exactOptional(),
    lastAttemptTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time of the last attempted delivery.' }),
      )
      .exactOptional(),
    lastSuccessfulTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time of the last successful delivery.' }),
      )
      .exactOptional(),
    nextDeliveryTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time that the next delivery occurs.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides status of the delivery of the snapshot or the configuration history to the specified Amazon S3 bucket. Also provides the status of notifications about the Amazon S3 delivery to the specified Amazon SNS topic.',
  })

export type ConfigExportDeliveryInfo = z.infer<typeof ConfigExportDeliveryInfoSchema>

export const ConfigStreamDeliveryInfoSchema = z
  .object({
    lastStatus: z
      .intersection(
        DeliveryStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Status of the last attempted delivery.</p> <p> <b>Note</b> Providing an SNS topic on a <a href="https://docs.aws.amazon.com/config/latest/APIReference/API_DeliveryChannel.html">DeliveryChannel</a> for Config is optional. If the SNS delivery is turned off, the last status will be <b>Not_Applicable</b>.</p>',
          }),
      )
      .exactOptional(),
    lastErrorCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The error code from the last attempted delivery.' }),
      )
      .exactOptional(),
    lastErrorMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The error message from the last attempted delivery.' }),
      )
      .exactOptional(),
    lastStatusChangeTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time from the last status change.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list that contains the status of the delivery of the configuration stream notification to the Amazon SNS topic.',
  })

export type ConfigStreamDeliveryInfo = z.infer<typeof ConfigStreamDeliveryInfoSchema>

export const DeliveryChannelStatusSchema = z
  .object({
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the delivery channel.' }),
      )
      .exactOptional(),
    configSnapshotDeliveryInfo: z
      .intersection(
        ConfigExportDeliveryInfoSchema,
        z
          .any()
          .meta({
            description:
              'A list containing the status of the delivery of the snapshot to the specified Amazon S3 bucket.',
          }),
      )
      .exactOptional(),
    configHistoryDeliveryInfo: z
      .intersection(
        ConfigExportDeliveryInfoSchema,
        z
          .any()
          .meta({
            description:
              'A list that contains the status of the delivery of the configuration history to the specified Amazon S3 bucket.',
          }),
      )
      .exactOptional(),
    configStreamDeliveryInfo: z
      .intersection(
        ConfigStreamDeliveryInfoSchema,
        z
          .any()
          .meta({
            description:
              'A list containing the status of the delivery of the configuration stream notification to the specified Amazon SNS topic.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The status of a specified delivery channel.</p> <p>Valid values: <code>Success</code> | <code>Failure</code> </p>',
  })

export type DeliveryChannelStatus = z.infer<typeof DeliveryChannelStatusSchema>

export const DeliveryChannelStatusListSchema = z.array(DeliveryChannelStatusSchema)

export type DeliveryChannelStatusList = z.infer<typeof DeliveryChannelStatusListSchema>

export const DescribeDeliveryChannelStatusResponseSchema = z
  .object({
    DeliveryChannelsStatus: z
      .intersection(
        DeliveryChannelStatusListSchema,
        z
          .any()
          .meta({
            description: 'A list that contains the status of a specified delivery channel.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for the <a>DescribeDeliveryChannelStatus</a> action.' })

export type DescribeDeliveryChannelStatusResponse = z.infer<
  typeof DescribeDeliveryChannelStatusResponseSchema
>

export const DeliveryChannelNameListSchema = z.array(ChannelNameSchema)

export type DeliveryChannelNameList = z.infer<typeof DeliveryChannelNameListSchema>

export const DescribeDeliveryChannelStatusRequestSchema = z
  .object({
    DeliveryChannelNames: z
      .intersection(
        DeliveryChannelNameListSchema,
        z.any().meta({ description: 'A list of delivery channel names.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <a>DeliveryChannelStatus</a> action.' })

export type DescribeDeliveryChannelStatusRequest = z.infer<
  typeof DescribeDeliveryChannelStatusRequestSchema
>

export const ConfigSnapshotDeliveryPropertiesSchema = z
  .object({
    deliveryFrequency: z
      .intersection(
        MaximumExecutionFrequencySchema,
        z
          .any()
          .meta({
            description: 'The frequency with which Config delivers configuration snapshots.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides options for how often Config delivers configuration snapshots to the Amazon S3 bucket in your delivery channel.</p> <p>The frequency for a rule that triggers evaluations for your resources when Config delivers the configuration snapshot is set by one of two values, depending on which is less frequent:</p> <ul> <li> <p>The value for the <code>deliveryFrequency</code> parameter within the delivery channel configuration, which sets how often Config delivers configuration snapshots. This value also sets how often Config invokes evaluations for Config rules.</p> </li> <li> <p>The value for the <code>MaximumExecutionFrequency</code> parameter, which sets the maximum frequency with which Config invokes evaluations for the rule. For more information, see <a>ConfigRule</a>.</p> </li> </ul> <p>If the <code>deliveryFrequency</code> value is less frequent than the <code>MaximumExecutionFrequency</code> value for a rule, Config invokes the rule only as often as the <code>deliveryFrequency</code> value.</p> <ol> <li> <p>For example, you want your rule to run evaluations when Config delivers the configuration snapshot.</p> </li> <li> <p>You specify the <code>MaximumExecutionFrequency</code> value for <code>Six_Hours</code>. </p> </li> <li> <p>You then specify the delivery channel <code>deliveryFrequency</code> value for <code>TwentyFour_Hours</code>.</p> </li> <li> <p>Because the value for <code>deliveryFrequency</code> is less frequent than <code>MaximumExecutionFrequency</code>, Config invokes evaluations for the rule every 24 hours. </p> </li> </ol> <p>You should set the <code>MaximumExecutionFrequency</code> value to be at least as frequent as the <code>deliveryFrequency</code> value. You can view the <code>deliveryFrequency</code> value by using the <code>DescribeDeliveryChannnels</code> action.</p> <p>To update the <code>deliveryFrequency</code> with which Config delivers your configuration snapshots, use the <code>PutDeliveryChannel</code> action.</p>',
  })

export type ConfigSnapshotDeliveryProperties = z.infer<
  typeof ConfigSnapshotDeliveryPropertiesSchema
>

export const DeliveryChannelSchema = z
  .object({
    name: z
      .intersection(
        ChannelNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the delivery channel. By default, Config assigns the name "default" when creating the delivery channel. To change the delivery channel name, you must use the DeleteDeliveryChannel action to delete your current delivery channel, and then you must use the PutDeliveryChannel command to create a delivery channel that has the desired name.',
          }),
      )
      .exactOptional(),
    s3BucketName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the Amazon S3 bucket to which Config delivers configuration snapshots and configuration history files.</p> <p>If you specify a bucket that belongs to another Amazon Web Services account, that bucket must have policies that grant access permissions to Config. For more information, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/s3-bucket-policy.html">Permissions for the Amazon S3 Bucket</a> in the <i>Config Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    s3KeyPrefix: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The prefix for the specified Amazon S3 bucket.' }),
      )
      .exactOptional(),
    s3KmsKeyArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Key Management Service (KMS ) KMS key (KMS key) used to encrypt objects delivered by Config. Must belong to the same Region as the destination S3 bucket.',
          }),
      )
      .exactOptional(),
    snsTopicARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the Amazon SNS topic to which Config sends notifications about configuration changes.</p> <p>If you choose a topic from another account, the topic must have policies that grant access permissions to Config. For more information, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/sns-topic-policy.html">Permissions for the Amazon SNS Topic</a> in the <i>Config Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    configSnapshotDeliveryProperties: z
      .intersection(
        ConfigSnapshotDeliveryPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The options for how often Config delivers configuration snapshots to the Amazon S3 bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The channel through which Config delivers notifications and updated configuration states.',
  })

export type DeliveryChannel = z.infer<typeof DeliveryChannelSchema>

export const DeliveryChannelListSchema = z.array(DeliveryChannelSchema)

export type DeliveryChannelList = z.infer<typeof DeliveryChannelListSchema>

export const DescribeDeliveryChannelsResponseSchema = z
  .object({
    DeliveryChannels: z
      .intersection(
        DeliveryChannelListSchema,
        z
          .any()
          .meta({
            description: 'A list that contains the descriptions of the specified delivery channel.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for the <a>DescribeDeliveryChannels</a> action.' })

export type DescribeDeliveryChannelsResponse = z.infer<
  typeof DescribeDeliveryChannelsResponseSchema
>

export const DescribeDeliveryChannelsRequestSchema = z
  .object({
    DeliveryChannelNames: z
      .intersection(
        DeliveryChannelNameListSchema,
        z.any().meta({ description: 'A list of delivery channel names.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <a>DescribeDeliveryChannels</a> action.' })

export type DescribeDeliveryChannelsRequest = z.infer<typeof DescribeDeliveryChannelsRequestSchema>

export const OrganizationRuleStatusSchema = z.enum([
  'CREATE_SUCCESSFUL',
  'CREATE_IN_PROGRESS',
  'CREATE_FAILED',
  'DELETE_SUCCESSFUL',
  'DELETE_FAILED',
  'DELETE_IN_PROGRESS',
  'UPDATE_SUCCESSFUL',
  'UPDATE_IN_PROGRESS',
  'UPDATE_FAILED',
])

export type OrganizationRuleStatus = z.infer<typeof OrganizationRuleStatusSchema>

export const OrganizationConfigRuleStatusSchema = z
  .object({
    OrganizationConfigRuleName: z.intersection(
      OrganizationConfigRuleNameSchema,
      z.any().meta({ description: 'The name that you assign to organization Config rule.' }),
    ),
    OrganizationRuleStatus: z.intersection(
      OrganizationRuleStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates deployment status of an organization Config rule. When management account calls PutOrganizationConfigRule action for the first time, Config rule status is created in all the member accounts. When management account calls PutOrganizationConfigRule action for the second time, Config rule status is updated in all the member accounts. Additionally, Config rule status is updated when one or more member accounts join or leave an organization. Config rule status is deleted when the management account deletes OrganizationConfigRule in all the member accounts and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>.</p> <p>Config sets the state of the rule to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when an organization Config rule has been successfully created in all the member accounts. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when an organization Config rule creation is in progress.</p> </li> <li> <p> <code>CREATE_FAILED</code> when an organization Config rule creation failed in one or more member accounts within that organization.</p> </li> <li> <p> <code>DELETE_FAILED</code> when an organization Config rule deletion failed in one or more member accounts within that organization.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when an organization Config rule deletion is in progress.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when an organization Config rule has been successfully deleted from all the member accounts.</p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when an organization Config rule has been successfully updated in all the member accounts.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when an organization Config rule update is in progress.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when an organization Config rule update failed in one or more member accounts within that organization.</p> </li> </ul>',
        }),
    ),
    ErrorCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An error code that is returned when organization Config rule creation or deletion has failed.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An error message indicating that organization Config rule creation or deletion failed due to an error.',
          }),
      )
      .exactOptional(),
    LastUpdateTime: z
      .intersection(DateSchema, z.any().meta({ description: 'The timestamp of the last update.' }))
      .exactOptional(),
  })
  .meta({ description: 'Returns the status for an organization Config rule in an organization.' })

export type OrganizationConfigRuleStatus = z.infer<typeof OrganizationConfigRuleStatusSchema>

export const OrganizationConfigRuleStatusesSchema = z.array(OrganizationConfigRuleStatusSchema)

export type OrganizationConfigRuleStatuses = z.infer<typeof OrganizationConfigRuleStatusesSchema>

export const DescribeOrganizationConfigRuleStatusesResponseSchema = z.object({
  OrganizationConfigRuleStatuses: z
    .intersection(
      OrganizationConfigRuleStatusesSchema,
      z.any().meta({ description: 'A list of <code>OrganizationConfigRuleStatus</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type DescribeOrganizationConfigRuleStatusesResponse = z.infer<
  typeof DescribeOrganizationConfigRuleStatusesResponseSchema
>

export const OrganizationConfigRuleNamesSchema = z.array(StringWithCharLimit64Schema).min(0).max(25)

export type OrganizationConfigRuleNames = z.infer<typeof OrganizationConfigRuleNamesSchema>

export const CosmosPageLimitSchema = z.int().min(0).max(100)

export type CosmosPageLimit = z.infer<typeof CosmosPageLimitSchema>

export const DescribeOrganizationConfigRuleStatusesRequestSchema = z.object({
  OrganizationConfigRuleNames: z
    .intersection(
      OrganizationConfigRuleNamesSchema,
      z
        .any()
        .meta({
          description:
            'The names of organization Config rules for which you want status details. If you do not specify any names, Config returns details for all your organization Config rules.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      CosmosPageLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of <code>OrganizationConfigRuleStatuses</code> returned on each page. If you do no specify a number, Config uses the default. The default is 100.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type DescribeOrganizationConfigRuleStatusesRequest = z.infer<
  typeof DescribeOrganizationConfigRuleStatusesRequestSchema
>

export const StringWithCharLimit256Min0Schema = z.string().min(0).max(256)

export type StringWithCharLimit256Min0 = z.infer<typeof StringWithCharLimit256Min0Schema>

export const StringWithCharLimit2048Schema = z.string().min(1).max(2048)

export type StringWithCharLimit2048 = z.infer<typeof StringWithCharLimit2048Schema>

export const ResourceTypesScopeSchema = z.array(StringWithCharLimit256Schema).min(0).max(100)

export type ResourceTypesScope = z.infer<typeof ResourceTypesScopeSchema>

export const StringWithCharLimit768Schema = z.string().min(1).max(768)

export type StringWithCharLimit768 = z.infer<typeof StringWithCharLimit768Schema>

export const OrganizationManagedRuleMetadataSchema = z
  .object({
    Description: z
      .intersection(
        StringWithCharLimit256Min0Schema,
        z
          .any()
          .meta({
            description: 'The description that you provide for your organization Config rule.',
          }),
      )
      .exactOptional(),
    RuleIdentifier: z.intersection(
      StringWithCharLimit256Schema,
      z
        .any()
        .meta({
          description:
            'For organization config managed rules, a predefined identifier from a list. For example, <code>IAM_PASSWORD_POLICY</code> is a managed rule. To reference a managed rule, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_use-managed-rules.html">Using Config managed rules</a>.',
        }),
    ),
    InputParameters: z
      .intersection(
        StringWithCharLimit2048Schema,
        z
          .any()
          .meta({
            description:
              'A string, in JSON format, that is passed to your organization Config rule Lambda function.',
          }),
      )
      .exactOptional(),
    MaximumExecutionFrequency: z
      .intersection(
        MaximumExecutionFrequencySchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum frequency with which Config runs evaluations for a rule. This is for an Config managed rule that is triggered at a periodic frequency.</p> <note> <p>By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the <code>MaximumExecutionFrequency</code> parameter.</p> </note>',
          }),
      )
      .exactOptional(),
    ResourceTypesScope: z
      .intersection(
        ResourceTypesScopeSchema,
        z
          .any()
          .meta({
            description: 'The type of the Amazon Web Services resource that was evaluated.',
          }),
      )
      .exactOptional(),
    ResourceIdScope: z
      .intersection(
        StringWithCharLimit768Schema,
        z
          .any()
          .meta({ description: 'The ID of the Amazon Web Services resource that was evaluated.' }),
      )
      .exactOptional(),
    TagKeyScope: z
      .intersection(
        StringWithCharLimit128Schema,
        z
          .any()
          .meta({
            description:
              'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values. ',
          }),
      )
      .exactOptional(),
    TagValueScope: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description:
              'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that specifies organization managed rule metadata such as resource type and ID of Amazon Web Services resource along with the rule identifier. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
  })

export type OrganizationManagedRuleMetadata = z.infer<typeof OrganizationManagedRuleMetadataSchema>

export const OrganizationConfigRuleTriggerTypeSchema = z.enum([
  'ConfigurationItemChangeNotification',
  'OversizedConfigurationItemChangeNotification',
  'ScheduledNotification',
])

export type OrganizationConfigRuleTriggerType = z.infer<
  typeof OrganizationConfigRuleTriggerTypeSchema
>

export const OrganizationConfigRuleTriggerTypesSchema = z.array(
  OrganizationConfigRuleTriggerTypeSchema,
)

export type OrganizationConfigRuleTriggerTypes = z.infer<
  typeof OrganizationConfigRuleTriggerTypesSchema
>

export const OrganizationCustomRuleMetadataSchema = z
  .object({
    Description: z
      .intersection(
        StringWithCharLimit256Min0Schema,
        z
          .any()
          .meta({
            description: 'The description that you provide for your organization Config rule.',
          }),
      )
      .exactOptional(),
    LambdaFunctionArn: z.intersection(
      StringWithCharLimit256Schema,
      z.any().meta({ description: 'The lambda function ARN.' }),
    ),
    OrganizationConfigRuleTriggerTypes: z.intersection(
      OrganizationConfigRuleTriggerTypesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of notification that triggers Config to run an evaluation for a rule. You can specify the following notification types:</p> <ul> <li> <p> <code>ConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers a configuration item as a result of a resource change.</p> </li> <li> <p> <code>OversizedConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers an oversized configuration item. Config may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.</p> </li> <li> <p> <code>ScheduledNotification</code> - Triggers a periodic evaluation at the frequency specified for <code>MaximumExecutionFrequency</code>.</p> </li> </ul>',
        }),
    ),
    InputParameters: z
      .intersection(
        StringWithCharLimit2048Schema,
        z
          .any()
          .meta({
            description:
              'A string, in JSON format, that is passed to your organization Config rule Lambda function.',
          }),
      )
      .exactOptional(),
    MaximumExecutionFrequency: z
      .intersection(
        MaximumExecutionFrequencySchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum frequency with which Config runs evaluations for a rule. Your custom rule is triggered when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.</p> <note> <p>By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the <code>MaximumExecutionFrequency</code> parameter.</p> </note>',
          }),
      )
      .exactOptional(),
    ResourceTypesScope: z
      .intersection(
        ResourceTypesScopeSchema,
        z
          .any()
          .meta({
            description: 'The type of the Amazon Web Services resource that was evaluated.',
          }),
      )
      .exactOptional(),
    ResourceIdScope: z
      .intersection(
        StringWithCharLimit768Schema,
        z
          .any()
          .meta({ description: 'The ID of the Amazon Web Services resource that was evaluated.' }),
      )
      .exactOptional(),
    TagKeyScope: z
      .intersection(
        StringWithCharLimit128Schema,
        z
          .any()
          .meta({
            description:
              'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values. ',
          }),
      )
      .exactOptional(),
    TagValueScope: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description:
              'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key). ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that specifies organization custom rule metadata such as resource type, resource ID of Amazon Web Services resource, Lambda function ARN, and organization trigger types that trigger Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
  })

export type OrganizationCustomRuleMetadata = z.infer<typeof OrganizationCustomRuleMetadataSchema>

export const ExcludedAccountsSchema = z.array(AccountIdSchema).min(0).max(1000)

export type ExcludedAccounts = z.infer<typeof ExcludedAccountsSchema>

export const OrganizationConfigRuleTriggerTypeNoSNSchema = z.enum([
  'ConfigurationItemChangeNotification',
  'OversizedConfigurationItemChangeNotification',
])

export type OrganizationConfigRuleTriggerTypeNoSN = z.infer<
  typeof OrganizationConfigRuleTriggerTypeNoSNSchema
>

export const OrganizationConfigRuleTriggerTypeNoSNsSchema = z.array(
  OrganizationConfigRuleTriggerTypeNoSNSchema,
)

export type OrganizationConfigRuleTriggerTypeNoSNs = z.infer<
  typeof OrganizationConfigRuleTriggerTypeNoSNsSchema
>

export const DebugLogDeliveryAccountsSchema = z.array(AccountIdSchema).min(0).max(1000)

export type DebugLogDeliveryAccounts = z.infer<typeof DebugLogDeliveryAccountsSchema>

export const OrganizationCustomPolicyRuleMetadataNoPolicySchema = z
  .object({
    Description: z
      .intersection(
        StringWithCharLimit256Min0Schema,
        z
          .any()
          .meta({
            description:
              'The description that you provide for your organization Config Custom Policy rule.',
          }),
      )
      .exactOptional(),
    OrganizationConfigRuleTriggerTypes: z
      .intersection(
        OrganizationConfigRuleTriggerTypeNoSNsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of notification that triggers Config to run an evaluation for a rule. For Config Custom Policy rules, Config supports change triggered notification types:</p> <ul> <li> <p> <code>ConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers a configuration item as a result of a resource change.</p> </li> <li> <p> <code>OversizedConfigurationItemChangeNotification</code> - Triggers an evaluation when Config delivers an oversized configuration item. Config may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    InputParameters: z
      .intersection(
        StringWithCharLimit2048Schema,
        z
          .any()
          .meta({
            description:
              'A string, in JSON format, that is passed to your organization Config Custom Policy rule.',
          }),
      )
      .exactOptional(),
    MaximumExecutionFrequency: z
      .intersection(
        MaximumExecutionFrequencySchema,
        z
          .any()
          .meta({
            description:
              'The maximum frequency with which Config runs evaluations for a rule. Your Config Custom Policy rule is triggered when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.',
          }),
      )
      .exactOptional(),
    ResourceTypesScope: z
      .intersection(
        ResourceTypesScopeSchema,
        z
          .any()
          .meta({
            description: 'The type of the Amazon Web Services resource that was evaluated.',
          }),
      )
      .exactOptional(),
    ResourceIdScope: z
      .intersection(
        StringWithCharLimit768Schema,
        z
          .any()
          .meta({ description: 'The ID of the Amazon Web Services resource that was evaluated.' }),
      )
      .exactOptional(),
    TagKeyScope: z
      .intersection(
        StringWithCharLimit128Schema,
        z
          .any()
          .meta({
            description:
              'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values.',
          }),
      )
      .exactOptional(),
    TagValueScope: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description:
              'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key).',
          }),
      )
      .exactOptional(),
    PolicyRuntime: z
      .intersection(
        PolicyRuntimeSchema,
        z
          .any()
          .meta({
            description:
              'The runtime system for your organization Config Custom Policy rules. Guard is a policy-as-code language that allows you to write policies that are enforced by Config Custom Policy rules. For more information about Guard, see the <a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>.',
          }),
      )
      .exactOptional(),
    DebugLogDeliveryAccounts: z
      .intersection(
        DebugLogDeliveryAccountsSchema,
        z
          .any()
          .meta({
            description:
              'A list of accounts that you can enable debug logging for your organization Config Custom Policy rule. List is null when debug logging is enabled for all accounts.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that specifies metadata for your organization Config Custom Policy rule including the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that trigger Config to evaluate Amazon Web Services resources against a rule.',
  })

export type OrganizationCustomPolicyRuleMetadataNoPolicy = z.infer<
  typeof OrganizationCustomPolicyRuleMetadataNoPolicySchema
>

export const OrganizationConfigRuleSchema = z
  .object({
    OrganizationConfigRuleName: z.intersection(
      OrganizationConfigRuleNameSchema,
      z.any().meta({ description: 'The name that you assign to organization Config rule.' }),
    ),
    OrganizationConfigRuleArn: z.intersection(
      StringWithCharLimit256Schema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of organization Config rule.' }),
    ),
    OrganizationManagedRuleMetadata: z
      .intersection(
        OrganizationManagedRuleMetadataSchema,
        z.any().meta({ description: 'An <code>OrganizationManagedRuleMetadata</code> object.' }),
      )
      .exactOptional(),
    OrganizationCustomRuleMetadata: z
      .intersection(
        OrganizationCustomRuleMetadataSchema,
        z.any().meta({ description: 'An <code>OrganizationCustomRuleMetadata</code> object.' }),
      )
      .exactOptional(),
    ExcludedAccounts: z
      .intersection(
        ExcludedAccountsSchema,
        z
          .any()
          .meta({
            description:
              'A comma-separated list of accounts excluded from organization Config rule.',
          }),
      )
      .exactOptional(),
    LastUpdateTime: z
      .intersection(DateSchema, z.any().meta({ description: 'The timestamp of the last update.' }))
      .exactOptional(),
    OrganizationCustomPolicyRuleMetadata: z
      .intersection(
        OrganizationCustomPolicyRuleMetadataNoPolicySchema,
        z
          .any()
          .meta({
            description:
              "An object that specifies metadata for your organization's Config Custom Policy rule. The metadata includes the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata, such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that initiate Config to evaluate Amazon Web Services resources against a rule.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An organization Config rule that has information about Config rules that Config creates in member accounts.',
  })

export type OrganizationConfigRule = z.infer<typeof OrganizationConfigRuleSchema>

export const OrganizationConfigRulesSchema = z.array(OrganizationConfigRuleSchema)

export type OrganizationConfigRules = z.infer<typeof OrganizationConfigRulesSchema>

export const DescribeOrganizationConfigRulesResponseSchema = z.object({
  OrganizationConfigRules: z
    .intersection(
      OrganizationConfigRulesSchema,
      z
        .any()
        .meta({ description: 'Returns a list of <code>OrganizationConfigRule</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type DescribeOrganizationConfigRulesResponse = z.infer<
  typeof DescribeOrganizationConfigRulesResponseSchema
>

export const DescribeOrganizationConfigRulesRequestSchema = z.object({
  OrganizationConfigRuleNames: z
    .intersection(
      OrganizationConfigRuleNamesSchema,
      z
        .any()
        .meta({
          description:
            'The names of organization Config rules for which you want details. If you do not specify any names, Config returns details for all your organization Config rules.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      CosmosPageLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of organization Config rules returned on each page. If you do no specify a number, Config uses the default. The default is 100.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type DescribeOrganizationConfigRulesRequest = z.infer<
  typeof DescribeOrganizationConfigRulesRequestSchema
>

export const OrganizationResourceStatusSchema = z.enum([
  'CREATE_SUCCESSFUL',
  'CREATE_IN_PROGRESS',
  'CREATE_FAILED',
  'DELETE_SUCCESSFUL',
  'DELETE_FAILED',
  'DELETE_IN_PROGRESS',
  'UPDATE_SUCCESSFUL',
  'UPDATE_IN_PROGRESS',
  'UPDATE_FAILED',
])

export type OrganizationResourceStatus = z.infer<typeof OrganizationResourceStatusSchema>

export const OrganizationConformancePackStatusSchema = z
  .object({
    OrganizationConformancePackName: z.intersection(
      OrganizationConformancePackNameSchema,
      z.any().meta({ description: 'The name that you assign to organization conformance pack.' }),
    ),
    Status: z.intersection(
      OrganizationResourceStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates deployment status of an organization conformance pack. When management account calls PutOrganizationConformancePack for the first time, conformance pack status is created in all the member accounts. When management account calls PutOrganizationConformancePack for the second time, conformance pack status is updated in all the member accounts. Additionally, conformance pack status is updated when one or more member accounts join or leave an organization. Conformance pack status is deleted when the management account deletes OrganizationConformancePack in all the member accounts and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>.</p> <p>Config sets the state of the conformance pack to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when an organization conformance pack has been successfully created in all the member accounts. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when an organization conformance pack creation is in progress.</p> </li> <li> <p> <code>CREATE_FAILED</code> when an organization conformance pack creation failed in one or more member accounts within that organization.</p> </li> <li> <p> <code>DELETE_FAILED</code> when an organization conformance pack deletion failed in one or more member accounts within that organization.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when an organization conformance pack deletion is in progress.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when an organization conformance pack has been successfully deleted from all the member accounts.</p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when an organization conformance pack has been successfully updated in all the member accounts.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when an organization conformance pack update is in progress.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when an organization conformance pack update failed in one or more member accounts within that organization.</p> </li> </ul>',
        }),
    ),
    ErrorCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An error code that is returned when organization conformance pack creation or deletion has failed in a member account. ',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An error message indicating that organization conformance pack creation or deletion failed due to an error. ',
          }),
      )
      .exactOptional(),
    LastUpdateTime: z
      .intersection(DateSchema, z.any().meta({ description: 'The timestamp of the last update.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Returns the status for an organization conformance pack in an organization.',
  })

export type OrganizationConformancePackStatus = z.infer<
  typeof OrganizationConformancePackStatusSchema
>

export const OrganizationConformancePackStatusesSchema = z.array(
  OrganizationConformancePackStatusSchema,
)

export type OrganizationConformancePackStatuses = z.infer<
  typeof OrganizationConformancePackStatusesSchema
>

export const DescribeOrganizationConformancePackStatusesResponseSchema = z.object({
  OrganizationConformancePackStatuses: z
    .intersection(
      OrganizationConformancePackStatusesSchema,
      z
        .any()
        .meta({
          description: 'A list of <code>OrganizationConformancePackStatus</code> objects. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type DescribeOrganizationConformancePackStatusesResponse = z.infer<
  typeof DescribeOrganizationConformancePackStatusesResponseSchema
>

export const OrganizationConformancePackNamesSchema = z
  .array(OrganizationConformancePackNameSchema)
  .min(0)
  .max(25)

export type OrganizationConformancePackNames = z.infer<
  typeof OrganizationConformancePackNamesSchema
>

export const DescribeOrganizationConformancePackStatusesRequestSchema = z.object({
  OrganizationConformancePackNames: z
    .intersection(
      OrganizationConformancePackNamesSchema,
      z
        .any()
        .meta({
          description:
            'The names of organization conformance packs for which you want status details. If you do not specify any names, Config returns details for all your organization conformance packs. ',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      CosmosPageLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of OrganizationConformancePackStatuses returned on each page. If you do no specify a number, Config uses the default. The default is 100. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type DescribeOrganizationConformancePackStatusesRequest = z.infer<
  typeof DescribeOrganizationConformancePackStatusesRequestSchema
>

export const OrganizationConformancePackSchema = z
  .object({
    OrganizationConformancePackName: z.intersection(
      OrganizationConformancePackNameSchema,
      z.any().meta({ description: 'The name you assign to an organization conformance pack.' }),
    ),
    OrganizationConformancePackArn: z.intersection(
      StringWithCharLimit256Schema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of organization conformance pack.' }),
    ),
    DeliveryS3Bucket: z
      .intersection(
        DeliveryS3BucketSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the Amazon S3 bucket where Config stores conformance pack templates. </p> <note> <p>This field is optional.</p> </note>',
          }),
      )
      .exactOptional(),
    DeliveryS3KeyPrefix: z
      .intersection(
        DeliveryS3KeyPrefixSchema,
        z
          .any()
          .meta({
            description:
              '<p>Any folder structure you want to add to an Amazon S3 bucket.</p> <note> <p>This field is optional.</p> </note>',
          }),
      )
      .exactOptional(),
    ConformancePackInputParameters: z
      .intersection(
        ConformancePackInputParametersSchema,
        z
          .any()
          .meta({ description: 'A list of <code>ConformancePackInputParameter</code> objects.' }),
      )
      .exactOptional(),
    ExcludedAccounts: z
      .intersection(
        ExcludedAccountsSchema,
        z
          .any()
          .meta({
            description:
              'A comma-separated list of accounts excluded from organization conformance pack.',
          }),
      )
      .exactOptional(),
    LastUpdateTime: z.intersection(
      DateSchema,
      z.any().meta({ description: 'Last time when organization conformation pack was updated.' }),
    ),
  })
  .meta({
    description:
      'An organization conformance pack that has information about conformance packs that Config creates in member accounts. ',
  })

export type OrganizationConformancePack = z.infer<typeof OrganizationConformancePackSchema>

export const OrganizationConformancePacksSchema = z.array(OrganizationConformancePackSchema)

export type OrganizationConformancePacks = z.infer<typeof OrganizationConformancePacksSchema>

export const DescribeOrganizationConformancePacksResponseSchema = z.object({
  OrganizationConformancePacks: z
    .intersection(
      OrganizationConformancePacksSchema,
      z.any().meta({ description: 'Returns a list of OrganizationConformancePacks objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeOrganizationConformancePacksResponse = z.infer<
  typeof DescribeOrganizationConformancePacksResponseSchema
>

export const DescribeOrganizationConformancePacksRequestSchema = z.object({
  OrganizationConformancePackNames: z
    .intersection(
      OrganizationConformancePackNamesSchema,
      z
        .any()
        .meta({ description: 'The name that you assign to an organization conformance pack.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      CosmosPageLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of organization config packs returned on each page. If you do no specify a number, Config uses the default. The default is 100.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeOrganizationConformancePacksRequest = z.infer<
  typeof DescribeOrganizationConformancePacksRequestSchema
>

export const PendingAggregationRequestSchema = z
  .object({
    RequesterAccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The 12-digit account ID of the account requesting to aggregate data.',
          }),
      )
      .exactOptional(),
    RequesterAwsRegion: z
      .intersection(
        AwsRegionSchema,
        z.any().meta({ description: 'The region requesting to aggregate data. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the account ID and region of an aggregator account that is requesting authorization but is not yet authorized.',
  })

export type PendingAggregationRequest = z.infer<typeof PendingAggregationRequestSchema>

export const PendingAggregationRequestListSchema = z.array(PendingAggregationRequestSchema)

export type PendingAggregationRequestList = z.infer<typeof PendingAggregationRequestListSchema>

export const DescribePendingAggregationRequestsResponseSchema = z.object({
  PendingAggregationRequests: z
    .intersection(
      PendingAggregationRequestListSchema,
      z.any().meta({ description: 'Returns a PendingAggregationRequests object.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribePendingAggregationRequestsResponse = z.infer<
  typeof DescribePendingAggregationRequestsResponseSchema
>

export const DescribePendingAggregationRequestsLimitSchema = z.int().min(0).max(20)

export type DescribePendingAggregationRequestsLimit = z.infer<
  typeof DescribePendingAggregationRequestsLimitSchema
>

export const DescribePendingAggregationRequestsRequestSchema = z.object({
  Limit: z
    .intersection(
      DescribePendingAggregationRequestsLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of evaluation results returned on each page. The default is maximum. If you specify 0, Config uses the default.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribePendingAggregationRequestsRequest = z.infer<
  typeof DescribePendingAggregationRequestsRequestSchema
>

export const RemediationTargetTypeSchema = z.literal('SSM_DOCUMENT')

export type RemediationTargetType = z.infer<typeof RemediationTargetTypeSchema>

export const ResourceValueTypeSchema = z.literal('RESOURCE_ID')

export type ResourceValueType = z.infer<typeof ResourceValueTypeSchema>

export const ResourceValueSchema = z
  .object({
    Value: z.intersection(
      ResourceValueTypeSchema,
      z.any().meta({ description: 'The value is a resource ID.' }),
    ),
  })
  .meta({ description: 'The dynamic value of the resource.' })

export type ResourceValue = z.infer<typeof ResourceValueSchema>

export const StaticParameterValuesSchema = z.array(StringWithCharLimit256Schema).min(0).max(25)

export type StaticParameterValues = z.infer<typeof StaticParameterValuesSchema>

export const StaticValueSchema = z
  .object({
    Values: z.intersection(
      StaticParameterValuesSchema,
      z.any().meta({ description: 'A list of values. For example, the ARN of the assumed role. ' }),
    ),
  })
  .meta({ description: 'The static value of the resource.' })

export type StaticValue = z.infer<typeof StaticValueSchema>

export const RemediationParameterValueSchema = z
  .object({
    ResourceValue: z
      .intersection(
        ResourceValueSchema,
        z.any().meta({ description: 'The value is dynamic and changes at run-time.' }),
      )
      .exactOptional(),
    StaticValue: z
      .intersection(
        StaticValueSchema,
        z.any().meta({ description: 'The value is static and does not change at run-time.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The value is either a dynamic (resource) value or a static value. You must select either a dynamic value or a static value.',
  })

export type RemediationParameterValue = z.infer<typeof RemediationParameterValueSchema>

export const RemediationParametersSchema = z.record(z.string(), RemediationParameterValueSchema)

export type RemediationParameters = z.infer<typeof RemediationParametersSchema>

export const PercentageSchema = z.int().min(1).max(100)

export type Percentage = z.infer<typeof PercentageSchema>

export const SsmControlsSchema = z
  .object({
    ConcurrentExecutionRatePercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The maximum percentage of remediation actions allowed to run in parallel on the non-compliant resources for that specific rule. You can specify a percentage, such as 10%. The default value is 10. ',
          }),
      )
      .exactOptional(),
    ErrorPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of errors that are allowed before SSM stops running automations on non-compliant resources for that specific rule. You can specify a percentage of errors, for example 10%. If you do not specifiy a percentage, the default is 50%. For example, if you set the ErrorPercentage to 40% for 10 non-compliant resources, then SSM stops running the automations when the fifth error is received. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Amazon Web Services Systems Manager (SSM) specific remediation controls.' })

export type SsmControls = z.infer<typeof SsmControlsSchema>

export const ExecutionControlsSchema = z
  .object({
    SsmControls: z
      .intersection(SsmControlsSchema, z.any().meta({ description: 'A SsmControls object.' }))
      .exactOptional(),
  })
  .meta({ description: 'The controls that Config uses for executing remediations.' })

export type ExecutionControls = z.infer<typeof ExecutionControlsSchema>

export const AutoRemediationAttemptsSchema = z.int().min(1).max(25)

export type AutoRemediationAttempts = z.infer<typeof AutoRemediationAttemptsSchema>

export const AutoRemediationAttemptSecondsSchema = z.int().min(1).max(2678000)

export type AutoRemediationAttemptSeconds = z.infer<typeof AutoRemediationAttemptSecondsSchema>

export const RemediationConfigurationSchema = z
  .object({
    ConfigRuleName: z.intersection(
      ConfigRuleNameSchema,
      z.any().meta({ description: 'The name of the Config rule.' }),
    ),
    TargetType: z.intersection(
      RemediationTargetTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of the target. Target executes remediation. For example, SSM document.',
        }),
    ),
    TargetId: z.intersection(
      StringWithCharLimit256Schema,
      z.any().meta({ description: 'Target ID is the name of the SSM document.' }),
    ),
    TargetVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Version of the target. For example, version of the SSM document.</p> <note> <p>If you make backward incompatible changes to the SSM document, you must call PutRemediationConfiguration API again to ensure the remediations can run.</p> </note>',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        RemediationParametersSchema,
        z.any().meta({ description: 'An object of the RemediationParameterValue.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(StringSchema, z.any().meta({ description: 'The type of a resource. ' }))
      .exactOptional(),
    Automatic: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'The remediation is triggered automatically.' }),
      )
      .exactOptional(),
    ExecutionControls: z
      .intersection(
        ExecutionControlsSchema,
        z.any().meta({ description: 'An ExecutionControls object.' }),
      )
      .exactOptional(),
    MaximumAutomaticAttempts: z
      .intersection(
        AutoRemediationAttemptsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of failed attempts for auto-remediation. If you do not select a number, the default is 5.</p> <p>For example, if you specify MaximumAutomaticAttempts as 5 with RetryAttemptSeconds as 50 seconds, Config will put a RemediationException on your behalf for the failing resource after the 5th failed attempt within 50 seconds.</p>',
          }),
      )
      .exactOptional(),
    RetryAttemptSeconds: z
      .intersection(
        AutoRemediationAttemptSecondsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Maximum time in seconds that Config runs auto-remediation. If you do not select a number, the default is 60 seconds. </p> <p>For example, if you specify RetryAttemptSeconds as 50 seconds and MaximumAutomaticAttempts as 5, Config will run auto-remediations 5 times within 50 seconds before throwing an exception.</p>',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        StringWithCharLimit1024Schema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of remediation configuration.' }),
      )
      .exactOptional(),
    CreatedByService: z
      .intersection(
        StringWithCharLimit1024Schema,
        z
          .any()
          .meta({
            description: 'Name of the service that owns the service-linked rule, if applicable.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the details about the remediation configuration that includes the remediation action, parameters, and data to execute the action.',
  })

export type RemediationConfiguration = z.infer<typeof RemediationConfigurationSchema>

export const RemediationConfigurationsSchema = z
  .array(RemediationConfigurationSchema)
  .min(0)
  .max(25)

export type RemediationConfigurations = z.infer<typeof RemediationConfigurationsSchema>

export const DescribeRemediationConfigurationsResponseSchema = z.object({
  RemediationConfigurations: z
    .intersection(
      RemediationConfigurationsSchema,
      z.any().meta({ description: 'Returns a remediation configuration object.' }),
    )
    .exactOptional(),
})

export type DescribeRemediationConfigurationsResponse = z.infer<
  typeof DescribeRemediationConfigurationsResponseSchema
>

export const DescribeRemediationConfigurationsRequestSchema = z.object({
  ConfigRuleNames: z.intersection(
    ConfigRuleNamesSchema,
    z
      .any()
      .meta({
        description:
          'A list of Config rule names of remediation configurations for which you want details. ',
      }),
  ),
})

export type DescribeRemediationConfigurationsRequest = z.infer<
  typeof DescribeRemediationConfigurationsRequestSchema
>

export const RemediationExceptionSchema = z
  .object({
    ConfigRuleName: z.intersection(
      ConfigRuleNameSchema,
      z.any().meta({ description: 'The name of the Config rule.' }),
    ),
    ResourceType: z.intersection(
      StringWithCharLimit256Schema,
      z.any().meta({ description: 'The type of a resource.' }),
    ),
    ResourceId: z.intersection(
      StringWithCharLimit1024Schema,
      z.any().meta({ description: 'The ID of the resource (for example., sg-xxxxxx).' }),
    ),
    Message: z
      .intersection(
        StringWithCharLimit1024Schema,
        z.any().meta({ description: 'An explanation of an remediation exception.' }),
      )
      .exactOptional(),
    ExpirationTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time when the remediation exception will be deleted.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the details about the remediation exception. The details include the rule name, an explanation of an exception, the time when the exception will be deleted, the resource ID, and resource type. ',
  })

export type RemediationException = z.infer<typeof RemediationExceptionSchema>

export const RemediationExceptionsSchema = z.array(RemediationExceptionSchema).min(0).max(25)

export type RemediationExceptions = z.infer<typeof RemediationExceptionsSchema>

export const DescribeRemediationExceptionsResponseSchema = z.object({
  RemediationExceptions: z
    .intersection(
      RemediationExceptionsSchema,
      z.any().meta({ description: 'Returns a list of remediation exception objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeRemediationExceptionsResponse = z.infer<
  typeof DescribeRemediationExceptionsResponseSchema
>

export const DescribeRemediationExceptionsRequestSchema = z.object({
  ConfigRuleName: z.intersection(
    ConfigRuleNameSchema,
    z.any().meta({ description: 'The name of the Config rule.' }),
  ),
  ResourceKeys: z
    .intersection(
      RemediationExceptionResourceKeysSchema,
      z
        .any()
        .meta({
          description:
            'An exception list of resource exception keys to be processed with the current request. Config adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource keys. ',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of RemediationExceptionResourceKey returned on each page. The default is 25. If you specify 0, Config uses the default.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeRemediationExceptionsRequest = z.infer<
  typeof DescribeRemediationExceptionsRequestSchema
>

export const RemediationExecutionStateSchema = z.enum([
  'QUEUED',
  'IN_PROGRESS',
  'SUCCEEDED',
  'FAILED',
])

export type RemediationExecutionState = z.infer<typeof RemediationExecutionStateSchema>

export const RemediationExecutionStepStateSchema = z.enum(['SUCCEEDED', 'PENDING', 'FAILED'])

export type RemediationExecutionStepState = z.infer<typeof RemediationExecutionStepStateSchema>

export const RemediationExecutionStepSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The details of the step.' }))
      .exactOptional(),
    State: z
      .intersection(
        RemediationExecutionStepStateSchema,
        z.any().meta({ description: 'The valid status of the step.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'An error message if the step was interrupted during execution.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(DateSchema, z.any().meta({ description: 'The time when the step started.' }))
      .exactOptional(),
    StopTime: z
      .intersection(DateSchema, z.any().meta({ description: 'The time when the step stopped.' }))
      .exactOptional(),
  })
  .meta({ description: 'Name of the step from the SSM document.' })

export type RemediationExecutionStep = z.infer<typeof RemediationExecutionStepSchema>

export const RemediationExecutionStepsSchema = z.array(RemediationExecutionStepSchema)

export type RemediationExecutionSteps = z.infer<typeof RemediationExecutionStepsSchema>

export const RemediationExecutionStatusSchema = z
  .object({
    ResourceKey: ResourceKeySchema.exactOptional(),
    State: z
      .intersection(
        RemediationExecutionStateSchema,
        z.any().meta({ description: 'ENUM of the values.' }),
      )
      .exactOptional(),
    StepDetails: z
      .intersection(
        RemediationExecutionStepsSchema,
        z.any().meta({ description: 'Details of every step.' }),
      )
      .exactOptional(),
    InvocationTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'Start time when the remediation was executed.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time when the remediation execution was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides details of the current status of the invoked remediation action for that resource.',
  })

export type RemediationExecutionStatus = z.infer<typeof RemediationExecutionStatusSchema>

export const RemediationExecutionStatusesSchema = z.array(RemediationExecutionStatusSchema)

export type RemediationExecutionStatuses = z.infer<typeof RemediationExecutionStatusesSchema>

export const DescribeRemediationExecutionStatusResponseSchema = z.object({
  RemediationExecutionStatuses: z
    .intersection(
      RemediationExecutionStatusesSchema,
      z.any().meta({ description: 'Returns a list of remediation execution statuses objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeRemediationExecutionStatusResponse = z.infer<
  typeof DescribeRemediationExecutionStatusResponseSchema
>

export const DescribeRemediationExecutionStatusRequestSchema = z.object({
  ConfigRuleName: z.intersection(
    ConfigRuleNameSchema,
    z.any().meta({ description: 'A list of Config rule names.' }),
  ),
  ResourceKeys: z
    .intersection(
      ResourceKeysSchema,
      z
        .any()
        .meta({
          description:
            'A list of resource keys to be processed with the current request. Each element in the list consists of the resource type and resource ID. ',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of RemediationExecutionStatuses returned on each page. The default is maximum. If you specify 0, Config uses the default. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type DescribeRemediationExecutionStatusRequest = z.infer<
  typeof DescribeRemediationExecutionStatusRequestSchema
>

export const RetentionPeriodInDaysSchema = z.int().min(30).max(2557)

export type RetentionPeriodInDays = z.infer<typeof RetentionPeriodInDaysSchema>

export const RetentionConfigurationSchema = z
  .object({
    Name: z.intersection(
      RetentionConfigurationNameSchema,
      z.any().meta({ description: 'The name of the retention configuration object.' }),
    ),
    RetentionPeriodInDays: z.intersection(
      RetentionPeriodInDaysSchema,
      z
        .any()
        .meta({
          description:
            '<p>Number of days Config stores your historical information.</p> <note> <p>Currently, only applicable to the configuration item history.</p> </note>',
        }),
    ),
  })
  .meta({
    description:
      'An object with the name of the retention configuration and the retention period in days. The object stores the configuration for data retention in Config.',
  })

export type RetentionConfiguration = z.infer<typeof RetentionConfigurationSchema>

export const RetentionConfigurationListSchema = z.array(RetentionConfigurationSchema)

export type RetentionConfigurationList = z.infer<typeof RetentionConfigurationListSchema>

export const DescribeRetentionConfigurationsResponseSchema = z.object({
  RetentionConfigurations: z
    .intersection(
      RetentionConfigurationListSchema,
      z.any().meta({ description: 'Returns a retention configuration object.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type DescribeRetentionConfigurationsResponse = z.infer<
  typeof DescribeRetentionConfigurationsResponseSchema
>

export const RetentionConfigurationNameListSchema = z
  .array(RetentionConfigurationNameSchema)
  .min(0)
  .max(1)

export type RetentionConfigurationNameList = z.infer<typeof RetentionConfigurationNameListSchema>

export const DescribeRetentionConfigurationsRequestSchema = z.object({
  RetentionConfigurationNames: z
    .intersection(
      RetentionConfigurationNameListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of names of retention configurations for which you want details. If you do not specify a name, Config returns details for all the retention configurations for that account.</p> <note> <p>Currently, Config supports only one retention configuration per region in your account.</p> </note>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type DescribeRetentionConfigurationsRequest = z.infer<
  typeof DescribeRetentionConfigurationsRequestSchema
>

export const EvaluationResultQualifierSchema = z
  .object({
    ConfigRuleName: z
      .intersection(
        ConfigRuleNameSchema,
        z
          .any()
          .meta({ description: 'The name of the Config rule that was used in the evaluation.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({ description: 'The type of Amazon Web Services resource that was evaluated.' }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        BaseResourceIdSchema,
        z.any().meta({ description: 'The ID of the evaluated Amazon Web Services resource.' }),
      )
      .exactOptional(),
    EvaluationMode: z
      .intersection(
        EvaluationModeSchema,
        z
          .any()
          .meta({
            description: 'The mode of an evaluation. The valid values are Detective or Proactive.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Identifies an Config rule that evaluated an Amazon Web Services resource, and provides the type and ID of the resource that the rule evaluated.',
  })

export type EvaluationResultQualifier = z.infer<typeof EvaluationResultQualifierSchema>

export const ResourceEvaluationIdSchema = z.string().min(1).max(128)

export type ResourceEvaluationId = z.infer<typeof ResourceEvaluationIdSchema>

export const EvaluationResultIdentifierSchema = z
  .object({
    EvaluationResultQualifier: z
      .intersection(
        EvaluationResultQualifierSchema,
        z
          .any()
          .meta({
            description:
              'Identifies an Config rule used to evaluate an Amazon Web Services resource, and provides the type and ID of the evaluated resource.',
          }),
      )
      .exactOptional(),
    OrderingTimestamp: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The time of the event that triggered the evaluation of your Amazon Web Services resources. The time can indicate when Config delivered a configuration item change notification, or it can indicate when Config delivered the configuration snapshot, depending on which event triggered the evaluation.',
          }),
      )
      .exactOptional(),
    ResourceEvaluationId: z
      .intersection(
        ResourceEvaluationIdSchema,
        z.any().meta({ description: 'A Unique ID for an evaluation result.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Uniquely identifies an evaluation result.' })

export type EvaluationResultIdentifier = z.infer<typeof EvaluationResultIdentifierSchema>

export const AggregateEvaluationResultSchema = z
  .object({
    EvaluationResultIdentifier: z
      .intersection(
        EvaluationResultIdentifierSchema,
        z.any().meta({ description: 'Uniquely identifies the evaluation result.' }),
      )
      .exactOptional(),
    ComplianceType: z
      .intersection(
        ComplianceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The resource compliance status.</p> <p>For the <code>AggregationEvaluationResult</code> data type, Config supports only the <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. Config does not support the <code>NOT_APPLICABLE</code> and <code>INSUFFICIENT_DATA</code> value.</p>',
          }),
      )
      .exactOptional(),
    ResultRecordedTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The time when Config recorded the aggregate evaluation result.' }),
      )
      .exactOptional(),
    ConfigRuleInvokedTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The time when the Config rule evaluated the Amazon Web Services resource.',
          }),
      )
      .exactOptional(),
    Annotation: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description:
              'Supplementary information about how the agrregate evaluation determined the compliance.',
          }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The 12-digit account ID of the source account.' }),
      )
      .exactOptional(),
    AwsRegion: z
      .intersection(
        AwsRegionSchema,
        z.any().meta({ description: 'The source region from where the data is aggregated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details of an Config evaluation for an account ID and region in an aggregator. Provides the Amazon Web Services resource that was evaluated, the compliance of the resource, related time stamps, and supplementary information. ',
  })

export type AggregateEvaluationResult = z.infer<typeof AggregateEvaluationResultSchema>

export const AggregateEvaluationResultListSchema = z.array(AggregateEvaluationResultSchema)

export type AggregateEvaluationResultList = z.infer<typeof AggregateEvaluationResultListSchema>

export const GetAggregateComplianceDetailsByConfigRuleResponseSchema = z.object({
  AggregateEvaluationResults: z
    .intersection(
      AggregateEvaluationResultListSchema,
      z.any().meta({ description: 'Returns an AggregateEvaluationResults object.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type GetAggregateComplianceDetailsByConfigRuleResponse = z.infer<
  typeof GetAggregateComplianceDetailsByConfigRuleResponseSchema
>

export const GetAggregateComplianceDetailsByConfigRuleRequestSchema = z.object({
  ConfigurationAggregatorName: z.intersection(
    ConfigurationAggregatorNameSchema,
    z.any().meta({ description: 'The name of the configuration aggregator.' }),
  ),
  ConfigRuleName: z.intersection(
    ConfigRuleNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the Config rule for which you want compliance information.',
      }),
  ),
  AccountId: z.intersection(
    AccountIdSchema,
    z.any().meta({ description: 'The 12-digit account ID of the source account.' }),
  ),
  AwsRegion: z.intersection(
    AwsRegionSchema,
    z.any().meta({ description: 'The source region from where the data is aggregated.' }),
  ),
  ComplianceType: z
    .intersection(
      ComplianceTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The resource compliance status.</p> <note> <p>For the <code>GetAggregateComplianceDetailsByConfigRuleRequest</code> data type, Config supports only the <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. Config does not support the <code>NOT_APPLICABLE</code> and <code>INSUFFICIENT_DATA</code> values.</p> </note>',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of evaluation results returned on each page. The default is 50. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type GetAggregateComplianceDetailsByConfigRuleRequest = z.infer<
  typeof GetAggregateComplianceDetailsByConfigRuleRequestSchema
>

export const ComplianceSummarySchema = z
  .object({
    CompliantResourceCount: z
      .intersection(
        ComplianceContributorCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of Config rules or Amazon Web Services resources that are compliant, up to a maximum of 25 for rules and 100 for resources.',
          }),
      )
      .exactOptional(),
    NonCompliantResourceCount: z
      .intersection(
        ComplianceContributorCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of Config rules or Amazon Web Services resources that are noncompliant, up to a maximum of 25 for rules and 100 for resources.',
          }),
      )
      .exactOptional(),
    ComplianceSummaryTimestamp: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time that Config created the compliance summary.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The number of Config rules or Amazon Web Services resources that are compliant and noncompliant.',
  })

export type ComplianceSummary = z.infer<typeof ComplianceSummarySchema>

export const AggregateComplianceCountSchema = z
  .object({
    GroupName: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description: 'The 12-digit account ID or region based on the GroupByKey value.',
          }),
      )
      .exactOptional(),
    ComplianceSummary: z
      .intersection(
        ComplianceSummarySchema,
        z.any().meta({ description: 'The number of compliant and noncompliant Config rules.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns the number of compliant and noncompliant rules for one or more accounts and regions in an aggregator.',
  })

export type AggregateComplianceCount = z.infer<typeof AggregateComplianceCountSchema>

export const AggregateComplianceCountListSchema = z.array(AggregateComplianceCountSchema)

export type AggregateComplianceCountList = z.infer<typeof AggregateComplianceCountListSchema>

export const GetAggregateConfigRuleComplianceSummaryResponseSchema = z.object({
  GroupByKey: z
    .intersection(
      StringWithCharLimit256Schema,
      z.any().meta({ description: 'Groups the result based on ACCOUNT_ID or AWS_REGION.' }),
    )
    .exactOptional(),
  AggregateComplianceCounts: z
    .intersection(
      AggregateComplianceCountListSchema,
      z.any().meta({ description: 'Returns a list of AggregateComplianceCounts object.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type GetAggregateConfigRuleComplianceSummaryResponse = z.infer<
  typeof GetAggregateConfigRuleComplianceSummaryResponseSchema
>

export const ConfigRuleComplianceSummaryFiltersSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The 12-digit account ID of the source account.' }),
      )
      .exactOptional(),
    AwsRegion: z
      .intersection(
        AwsRegionSchema,
        z.any().meta({ description: 'The source region where the data is aggregated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filters the results based on the account IDs and regions.' })

export type ConfigRuleComplianceSummaryFilters = z.infer<
  typeof ConfigRuleComplianceSummaryFiltersSchema
>

export const ConfigRuleComplianceSummaryGroupKeySchema = z.enum(['ACCOUNT_ID', 'AWS_REGION'])

export type ConfigRuleComplianceSummaryGroupKey = z.infer<
  typeof ConfigRuleComplianceSummaryGroupKeySchema
>

export const GetAggregateConfigRuleComplianceSummaryRequestSchema = z.object({
  ConfigurationAggregatorName: z.intersection(
    ConfigurationAggregatorNameSchema,
    z.any().meta({ description: 'The name of the configuration aggregator.' }),
  ),
  Filters: z
    .intersection(
      ConfigRuleComplianceSummaryFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Filters the results based on the ConfigRuleComplianceSummaryFilters object.',
        }),
    )
    .exactOptional(),
  GroupByKey: z
    .intersection(
      ConfigRuleComplianceSummaryGroupKeySchema,
      z.any().meta({ description: 'Groups the result based on ACCOUNT_ID or AWS_REGION.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      GroupByAPILimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of evaluation results returned on each page. The default is 1000. You cannot specify a number greater than 1000. If you specify 0, Config uses the default.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type GetAggregateConfigRuleComplianceSummaryRequest = z.infer<
  typeof GetAggregateConfigRuleComplianceSummaryRequestSchema
>

export const AggregateConformancePackComplianceCountSchema = z
  .object({
    CompliantConformancePackCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Number of compliant conformance packs.' }),
      )
      .exactOptional(),
    NonCompliantConformancePackCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Number of noncompliant conformance packs.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The number of conformance packs that are compliant and noncompliant.' })

export type AggregateConformancePackComplianceCount = z.infer<
  typeof AggregateConformancePackComplianceCountSchema
>

export const AggregateConformancePackComplianceSummarySchema = z
  .object({
    ComplianceSummary: z
      .intersection(
        AggregateConformancePackComplianceCountSchema,
        z
          .any()
          .meta({
            description: 'Returns an <code>AggregateConformancePackComplianceCount</code> object. ',
          }),
      )
      .exactOptional(),
    GroupName: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description:
              'Groups the result based on Amazon Web Services account ID or Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides a summary of compliance based on either account ID or region. ' })

export type AggregateConformancePackComplianceSummary = z.infer<
  typeof AggregateConformancePackComplianceSummarySchema
>

export const AggregateConformancePackComplianceSummaryListSchema = z.array(
  AggregateConformancePackComplianceSummarySchema,
)

export type AggregateConformancePackComplianceSummaryList = z.infer<
  typeof AggregateConformancePackComplianceSummaryListSchema
>

export const GetAggregateConformancePackComplianceSummaryResponseSchema = z.object({
  AggregateConformancePackComplianceSummaries: z
    .intersection(
      AggregateConformancePackComplianceSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Returns a list of <code>AggregateConformancePackComplianceSummary</code> object.',
        }),
    )
    .exactOptional(),
  GroupByKey: z
    .intersection(
      StringWithCharLimit256Schema,
      z
        .any()
        .meta({
          description:
            'Groups the result based on Amazon Web Services account ID or Amazon Web Services Region.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type GetAggregateConformancePackComplianceSummaryResponse = z.infer<
  typeof GetAggregateConformancePackComplianceSummaryResponseSchema
>

export const AggregateConformancePackComplianceSummaryFiltersSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The 12-digit Amazon Web Services account ID of the source account.',
          }),
      )
      .exactOptional(),
    AwsRegion: z
      .intersection(
        AwsRegionSchema,
        z
          .any()
          .meta({
            description: 'The source Amazon Web Services Region from where the data is aggregated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filters the results based on account ID and region. ' })

export type AggregateConformancePackComplianceSummaryFilters = z.infer<
  typeof AggregateConformancePackComplianceSummaryFiltersSchema
>

export const AggregateConformancePackComplianceSummaryGroupKeySchema = z.enum([
  'ACCOUNT_ID',
  'AWS_REGION',
])

export type AggregateConformancePackComplianceSummaryGroupKey = z.infer<
  typeof AggregateConformancePackComplianceSummaryGroupKeySchema
>

export const GetAggregateConformancePackComplianceSummaryRequestSchema = z.object({
  ConfigurationAggregatorName: z.intersection(
    ConfigurationAggregatorNameSchema,
    z.any().meta({ description: 'The name of the configuration aggregator.' }),
  ),
  Filters: z
    .intersection(
      AggregateConformancePackComplianceSummaryFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Filters the results based on the <code>AggregateConformancePackComplianceSummaryFilters</code> object.',
        }),
    )
    .exactOptional(),
  GroupByKey: z
    .intersection(
      AggregateConformancePackComplianceSummaryGroupKeySchema,
      z
        .any()
        .meta({
          description:
            'Groups the result based on Amazon Web Services account ID or Amazon Web Services Region.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results returned on each page. The default is maximum. If you specify 0, Config uses the default.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type GetAggregateConformancePackComplianceSummaryRequest = z.infer<
  typeof GetAggregateConformancePackComplianceSummaryRequestSchema
>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const GroupedResourceCountSchema = z
  .object({
    GroupName: z.intersection(
      StringWithCharLimit256Schema,
      z
        .any()
        .meta({
          description:
            'The name of the group that can be region, account ID, or resource type. For example, region1, region2 if the region was chosen as <code>GroupByKey</code>.',
        }),
    ),
    ResourceCount: z.intersection(
      LongSchema,
      z.any().meta({ description: 'The number of resources in the group.' }),
    ),
  })
  .meta({ description: 'The count of resources that are grouped by the group name.' })

export type GroupedResourceCount = z.infer<typeof GroupedResourceCountSchema>

export const GroupedResourceCountListSchema = z.array(GroupedResourceCountSchema)

export type GroupedResourceCountList = z.infer<typeof GroupedResourceCountListSchema>

export const GetAggregateDiscoveredResourceCountsResponseSchema = z.object({
  TotalDiscoveredResources: z.intersection(
    LongSchema,
    z
      .any()
      .meta({
        description:
          'The total number of resources that are present in an aggregator with the filters that you provide.',
      }),
  ),
  GroupByKey: z
    .intersection(
      StringWithCharLimit256Schema,
      z
        .any()
        .meta({
          description:
            'The key passed into the request object. If <code>GroupByKey</code> is not provided, the result will be empty.',
        }),
    )
    .exactOptional(),
  GroupedResourceCounts: z
    .intersection(
      GroupedResourceCountListSchema,
      z.any().meta({ description: 'Returns a list of GroupedResourceCount objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type GetAggregateDiscoveredResourceCountsResponse = z.infer<
  typeof GetAggregateDiscoveredResourceCountsResponseSchema
>

export const ResourceCountFiltersSchema = z
  .object({
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The type of the Amazon Web Services resource.' }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The 12-digit ID of the account.' }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        AwsRegionSchema,
        z.any().meta({ description: 'The region where the account is located.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Filters the resource count based on account ID, region, and resource type.',
  })

export type ResourceCountFilters = z.infer<typeof ResourceCountFiltersSchema>

export const ResourceCountGroupKeySchema = z.enum(['RESOURCE_TYPE', 'ACCOUNT_ID', 'AWS_REGION'])

export type ResourceCountGroupKey = z.infer<typeof ResourceCountGroupKeySchema>

export const GetAggregateDiscoveredResourceCountsRequestSchema = z.object({
  ConfigurationAggregatorName: z.intersection(
    ConfigurationAggregatorNameSchema,
    z.any().meta({ description: 'The name of the configuration aggregator.' }),
  ),
  Filters: z
    .intersection(
      ResourceCountFiltersSchema,
      z
        .any()
        .meta({
          description: 'Filters the results based on the <code>ResourceCountFilters</code> object.',
        }),
    )
    .exactOptional(),
  GroupByKey: z
    .intersection(
      ResourceCountGroupKeySchema,
      z.any().meta({ description: 'The key to group the resource counts.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      GroupByAPILimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of <a>GroupedResourceCount</a> objects returned on each page. The default is 1000. You cannot specify a number greater than 1000. If you specify 0, Config uses the default.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type GetAggregateDiscoveredResourceCountsRequest = z.infer<
  typeof GetAggregateDiscoveredResourceCountsRequestSchema
>

export const ConfigurationItemMD5HashSchema = z.string()

export type ConfigurationItemMD5Hash = z.infer<typeof ConfigurationItemMD5HashSchema>

export const ValueSchema = z.string()

export type Value = z.infer<typeof ValueSchema>

export const TagsSchema = z.record(z.string(), ValueSchema)

export type Tags = z.infer<typeof TagsSchema>

export const RelatedEventSchema = z.string()

export type RelatedEvent = z.infer<typeof RelatedEventSchema>

export const RelatedEventListSchema = z.array(RelatedEventSchema)

export type RelatedEventList = z.infer<typeof RelatedEventListSchema>

export const RelationshipNameSchema = z.string()

export type RelationshipName = z.infer<typeof RelationshipNameSchema>

export const RelationshipSchema = z
  .object({
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The resource type of the related resource.' }),
      )
      .exactOptional(),
    resourceId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the related resource (for example, <code>sg-xxxxxx</code>).',
          }),
      )
      .exactOptional(),
    resourceName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The custom name of the related resource, if available.' }),
      )
      .exactOptional(),
    relationshipName: z
      .intersection(
        RelationshipNameSchema,
        z.any().meta({ description: 'The type of relationship with the related resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The relationship of the related resource to the main resource.' })

export type Relationship = z.infer<typeof RelationshipSchema>

export const RelationshipListSchema = z.array(RelationshipSchema)

export type RelationshipList = z.infer<typeof RelationshipListSchema>

export const ConfigurationItemSchema = z
  .object({
    version: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version number of the resource configuration.' }),
      )
      .exactOptional(),
    accountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The 12-digit Amazon Web Services account ID associated with the resource.',
          }),
      )
      .exactOptional(),
    configurationItemCaptureTime: z
      .intersection(
        ConfigurationItemCaptureTimeSchema,
        z.any().meta({ description: 'The time when the configuration recording was initiated.' }),
      )
      .exactOptional(),
    configurationItemStatus: z
      .intersection(
        ConfigurationItemStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The configuration item status. The valid values are:</p> <ul> <li> <p>OK – The resource configuration has been updated</p> </li> <li> <p>ResourceDiscovered – The resource was newly discovered</p> </li> <li> <p>ResourceNotRecorded – The resource was discovered but its configuration was not recorded since the recorder excludes the recording of resources of this type</p> </li> <li> <p>ResourceDeleted – The resource was deleted</p> </li> <li> <p>ResourceDeletedNotRecorded – The resource was deleted but its configuration was not recorded since the recorder excludes the recording of resources of this type</p> </li> </ul> <note> <p>The CIs do not incur any cost.</p> </note>',
          }),
      )
      .exactOptional(),
    configurationStateId: z
      .intersection(
        ConfigurationStateIdSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that indicates the ordering of the configuration items of a resource.',
          }),
      )
      .exactOptional(),
    configurationItemMD5Hash: z
      .intersection(
        ConfigurationItemMD5HashSchema,
        z
          .any()
          .meta({
            description:
              "<p>Unique MD5 hash that represents the configuration item's state.</p> <p>You can use MD5 hash to compare the states of two or more configuration items that are associated with the same resource.</p>",
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) associated with the resource.' }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The type of Amazon Web Services resource.' }),
      )
      .exactOptional(),
    resourceId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the resource (for example, <code>sg-xxxxxx</code>).' }),
      )
      .exactOptional(),
    resourceName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The custom name of the resource, if available.' }),
      )
      .exactOptional(),
    awsRegion: z
      .intersection(
        AwsRegionSchema,
        z.any().meta({ description: 'The region where the resource resides.' }),
      )
      .exactOptional(),
    availabilityZone: z
      .intersection(
        AvailabilityZoneSchema,
        z.any().meta({ description: 'The Availability Zone associated with the resource.' }),
      )
      .exactOptional(),
    resourceCreationTime: z
      .intersection(
        ResourceCreationTimeSchema,
        z.any().meta({ description: 'The time stamp when the resource was created.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'A mapping of key value tags associated with the resource.' }),
      )
      .exactOptional(),
    relatedEvents: z
      .intersection(
        RelatedEventListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of CloudTrail event IDs.</p> <p>A populated field indicates that the current configuration was initiated by the events recorded in the CloudTrail log. For more information about CloudTrail, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/what_is_cloud_trail_top_level.html">What Is CloudTrail</a>.</p> <p>An empty field indicates that the current configuration was not initiated by any event. As of Version 1.3, the relatedEvents field is empty. You can access the <a href="https://docs.aws.amazon.com/awscloudtrail/latest/APIReference/API_LookupEvents.html">LookupEvents API</a> in the <i>CloudTrail API Reference</i> to retrieve the events for the resource.</p>',
          }),
      )
      .exactOptional(),
    relationships: z
      .intersection(
        RelationshipListSchema,
        z.any().meta({ description: 'A list of related Amazon Web Services resources.' }),
      )
      .exactOptional(),
    configuration: z
      .intersection(
        ConfigurationSchema,
        z.any().meta({ description: 'The description of the resource configuration.' }),
      )
      .exactOptional(),
    supplementaryConfiguration: z
      .intersection(
        SupplementaryConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration attributes that Config returns for certain resource types to supplement the information returned for the <code>configuration</code> parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list that contains detailed configurations of a specified resource.' })

export type ConfigurationItem = z.infer<typeof ConfigurationItemSchema>

export const GetAggregateResourceConfigResponseSchema = z.object({
  ConfigurationItem: z
    .intersection(
      ConfigurationItemSchema,
      z.any().meta({ description: 'Returns a <code>ConfigurationItem</code> object.' }),
    )
    .exactOptional(),
})

export type GetAggregateResourceConfigResponse = z.infer<
  typeof GetAggregateResourceConfigResponseSchema
>

export const GetAggregateResourceConfigRequestSchema = z.object({
  ConfigurationAggregatorName: z.intersection(
    ConfigurationAggregatorNameSchema,
    z.any().meta({ description: 'The name of the configuration aggregator.' }),
  ),
  ResourceIdentifier: z.intersection(
    AggregateResourceIdentifierSchema,
    z.any().meta({ description: 'An object that identifies aggregate resource.' }),
  ),
})

export type GetAggregateResourceConfigRequest = z.infer<
  typeof GetAggregateResourceConfigRequestSchema
>

export const OversizedConfigurationItemExceptionSchema = z.any()

export type OversizedConfigurationItemException = z.infer<
  typeof OversizedConfigurationItemExceptionSchema
>

export const ResourceNotDiscoveredExceptionSchema = z.any()

export type ResourceNotDiscoveredException = z.infer<typeof ResourceNotDiscoveredExceptionSchema>

export const EvaluationResultSchema = z
  .object({
    EvaluationResultIdentifier: z
      .intersection(
        EvaluationResultIdentifierSchema,
        z.any().meta({ description: 'Uniquely identifies the evaluation result.' }),
      )
      .exactOptional(),
    ComplianceType: z
      .intersection(
        ComplianceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the Amazon Web Services resource complies with the Config rule that evaluated it.</p> <p>For the <code>EvaluationResult</code> data type, Config supports only the <code>COMPLIANT</code>, <code>NON_COMPLIANT</code>, and <code>NOT_APPLICABLE</code> values. Config does not support the <code>INSUFFICIENT_DATA</code> value for the <code>EvaluationResult</code> data type.</p>',
          }),
      )
      .exactOptional(),
    ResultRecordedTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time when Config recorded the evaluation result.' }),
      )
      .exactOptional(),
    ConfigRuleInvokedTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The time when the Config rule evaluated the Amazon Web Services resource.',
          }),
      )
      .exactOptional(),
    Annotation: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description:
              'Supplementary information about how the evaluation determined the compliance.',
          }),
      )
      .exactOptional(),
    ResultToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An encrypted token that associates an evaluation with an Config rule. The token identifies the rule, the Amazon Web Services resource being evaluated, and the event that triggered the evaluation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details of an Config evaluation. Provides the Amazon Web Services resource that was evaluated, the compliance of the resource, related time stamps, and supplementary information.',
  })

export type EvaluationResult = z.infer<typeof EvaluationResultSchema>

export const EvaluationResultsSchema = z.array(EvaluationResultSchema)

export type EvaluationResults = z.infer<typeof EvaluationResultsSchema>

export const GetComplianceDetailsByConfigRuleResponseSchema = z
  .object({
    EvaluationResults: z
      .intersection(
        EvaluationResultsSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the Amazon Web Services resource complies with the specified Config rule.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The string that you use in a subsequent request to get the next page of results in a paginated response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type GetComplianceDetailsByConfigRuleResponse = z.infer<
  typeof GetComplianceDetailsByConfigRuleResponseSchema
>

export const GetComplianceDetailsByConfigRuleRequestSchema = z
  .object({
    ConfigRuleName: z.intersection(
      StringWithCharLimit64Schema,
      z
        .any()
        .meta({
          description: 'The name of the Config rule for which you want compliance information.',
        }),
    ),
    ComplianceTypes: z
      .intersection(
        ComplianceTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters the results by compliance.</p> <p> <code>INSUFFICIENT_DATA</code> is a valid <code>ComplianceType</code> that is returned when an Config rule cannot be evaluated. However, <code>INSUFFICIENT_DATA</code> cannot be used as a <code>ComplianceType</code> for filtering results.</p>',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        LimitSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of evaluation results returned on each page. The default is 10. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type GetComplianceDetailsByConfigRuleRequest = z.infer<
  typeof GetComplianceDetailsByConfigRuleRequestSchema
>

export const GetComplianceDetailsByResourceResponseSchema = z
  .object({
    EvaluationResults: z
      .intersection(
        EvaluationResultsSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the specified Amazon Web Services resource complies each Config rule.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string that you use in a subsequent request to get the next page of results in a paginated response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type GetComplianceDetailsByResourceResponse = z.infer<
  typeof GetComplianceDetailsByResourceResponseSchema
>

export const GetComplianceDetailsByResourceRequestSchema = z
  .object({
    ResourceType: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description:
              'The type of the Amazon Web Services resource for which you want compliance information.',
          }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        BaseResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services resource for which you want compliance information.',
          }),
      )
      .exactOptional(),
    ComplianceTypes: z
      .intersection(
        ComplianceTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters the results by compliance.</p> <p> <code>INSUFFICIENT_DATA</code> is a valid <code>ComplianceType</code> that is returned when an Config rule cannot be evaluated. However, <code>INSUFFICIENT_DATA</code> cannot be used as a <code>ComplianceType</code> for filtering results.</p>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          }),
      )
      .exactOptional(),
    ResourceEvaluationId: z
      .intersection(
        ResourceEvaluationIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique ID of Amazon Web Services resource execution for which you want to retrieve evaluation results. </p> <note> <p>You need to only provide either a <code>ResourceEvaluationID</code> or a <code>ResourceID </code>and <code>ResourceType</code>.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type GetComplianceDetailsByResourceRequest = z.infer<
  typeof GetComplianceDetailsByResourceRequestSchema
>

export const GetComplianceSummaryByConfigRuleResponseSchema = z
  .object({
    ComplianceSummary: z
      .intersection(
        ComplianceSummarySchema,
        z
          .any()
          .meta({
            description:
              'The number of Config rules that are compliant and the number that are noncompliant, up to a maximum of 25 for each.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type GetComplianceSummaryByConfigRuleResponse = z.infer<
  typeof GetComplianceSummaryByConfigRuleResponseSchema
>

export const ComplianceSummaryByResourceTypeSchema = z
  .object({
    ResourceType: z
      .intersection(
        StringWithCharLimit256Schema,
        z.any().meta({ description: 'The type of Amazon Web Services resource.' }),
      )
      .exactOptional(),
    ComplianceSummary: z
      .intersection(
        ComplianceSummarySchema,
        z
          .any()
          .meta({
            description:
              'The number of Amazon Web Services resources that are compliant or noncompliant, up to a maximum of 100 for each.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The number of Amazon Web Services resources of a specific type that are compliant or noncompliant, up to a maximum of 100 for each.',
  })

export type ComplianceSummaryByResourceType = z.infer<typeof ComplianceSummaryByResourceTypeSchema>

export const ComplianceSummariesByResourceTypeSchema = z.array(
  ComplianceSummaryByResourceTypeSchema,
)

export type ComplianceSummariesByResourceType = z.infer<
  typeof ComplianceSummariesByResourceTypeSchema
>

export const GetComplianceSummaryByResourceTypeResponseSchema = z
  .object({
    ComplianceSummariesByResourceType: z
      .intersection(
        ComplianceSummariesByResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The number of resources that are compliant and the number that are noncompliant. If one or more resource types were provided with the request, the numbers are returned for each resource type. The maximum number returned is 100.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type GetComplianceSummaryByResourceTypeResponse = z.infer<
  typeof GetComplianceSummaryByResourceTypeResponseSchema
>

export const ResourceTypesSchema = z.array(StringWithCharLimit256Schema).min(0).max(20)

export type ResourceTypes = z.infer<typeof ResourceTypesSchema>

export const GetComplianceSummaryByResourceTypeRequestSchema = z
  .object({
    ResourceTypes: z
      .intersection(
        ResourceTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify one or more resource types to get the number of resources that are compliant and the number that are noncompliant for each resource type.</p> <p>For this request, you can specify an Amazon Web Services resource type such as <code>AWS::EC2::Instance</code>. You can specify that the resource type is an Amazon Web Services account by specifying <code>AWS::::Account</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type GetComplianceSummaryByResourceTypeRequest = z.infer<
  typeof GetComplianceSummaryByResourceTypeRequestSchema
>

export const AnnotationSchema = z.string().min(0).max(256)

export type Annotation = z.infer<typeof AnnotationSchema>

export const ConformancePackEvaluationResultSchema = z
  .object({
    ComplianceType: z.intersection(
      ConformancePackComplianceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The compliance type. The allowed values are <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. <code>INSUFFICIENT_DATA</code> is not supported.',
        }),
    ),
    EvaluationResultIdentifier: EvaluationResultIdentifierSchema,
    ConfigRuleInvokedTime: z.intersection(
      DateSchema,
      z
        .any()
        .meta({ description: 'The time when Config rule evaluated Amazon Web Services resource.' }),
    ),
    ResultRecordedTime: z.intersection(
      DateSchema,
      z.any().meta({ description: 'The time when Config recorded the evaluation result. ' }),
    ),
    Annotation: z
      .intersection(
        AnnotationSchema,
        z
          .any()
          .meta({
            description:
              'Supplementary information about how the evaluation determined the compliance. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details of a conformance pack evaluation. Provides Config rule and Amazon Web Services resource type that was evaluated, the compliance of the conformance pack, related time stamps, and supplementary information. ',
  })

export type ConformancePackEvaluationResult = z.infer<typeof ConformancePackEvaluationResultSchema>

export const ConformancePackRuleEvaluationResultsListSchema = z
  .array(ConformancePackEvaluationResultSchema)
  .min(0)
  .max(100)

export type ConformancePackRuleEvaluationResultsList = z.infer<
  typeof ConformancePackRuleEvaluationResultsListSchema
>

export const GetConformancePackComplianceDetailsResponseSchema = z.object({
  ConformancePackName: z.intersection(
    ConformancePackNameSchema,
    z.any().meta({ description: 'Name of the conformance pack.' }),
  ),
  ConformancePackRuleEvaluationResults: z
    .intersection(
      ConformancePackRuleEvaluationResultsListSchema,
      z
        .any()
        .meta({
          description: 'Returns a list of <code>ConformancePackEvaluationResult</code> objects.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type GetConformancePackComplianceDetailsResponse = z.infer<
  typeof GetConformancePackComplianceDetailsResponseSchema
>

export const ConformancePackComplianceResourceIdsSchema = z
  .array(StringWithCharLimit256Schema)
  .min(0)
  .max(5)

export type ConformancePackComplianceResourceIds = z.infer<
  typeof ConformancePackComplianceResourceIdsSchema
>

export const ConformancePackEvaluationFiltersSchema = z
  .object({
    ConfigRuleNames: z
      .intersection(
        ConformancePackConfigRuleNamesSchema,
        z.any().meta({ description: 'Filters the results by Config rule names.' }),
      )
      .exactOptional(),
    ComplianceType: z
      .intersection(
        ConformancePackComplianceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters the results by compliance.</p> <p>The allowed values are <code>COMPLIANT</code> and <code>NON_COMPLIANT</code>. <code>INSUFFICIENT_DATA</code> is not supported.</p>',
          }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description:
              'Filters the results by the resource type (for example, <code>"AWS::EC2::Instance"</code>). ',
          }),
      )
      .exactOptional(),
    ResourceIds: z
      .intersection(
        ConformancePackComplianceResourceIdsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters the results by resource IDs.</p> <note> <p>This is valid only when you provide resource type. If there is no resource type, you will see an error.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Filters a conformance pack by Config rule names, compliance types, Amazon Web Services resource types, and resource IDs.',
  })

export type ConformancePackEvaluationFilters = z.infer<
  typeof ConformancePackEvaluationFiltersSchema
>

export const GetConformancePackComplianceDetailsLimitSchema = z.int().min(0).max(100)

export type GetConformancePackComplianceDetailsLimit = z.infer<
  typeof GetConformancePackComplianceDetailsLimitSchema
>

export const GetConformancePackComplianceDetailsRequestSchema = z.object({
  ConformancePackName: z.intersection(
    ConformancePackNameSchema,
    z.any().meta({ description: 'Name of the conformance pack.' }),
  ),
  Filters: z
    .intersection(
      ConformancePackEvaluationFiltersSchema,
      z.any().meta({ description: 'A <code>ConformancePackEvaluationFilters</code> object.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      GetConformancePackComplianceDetailsLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of evaluation results returned on each page. If you do no specify a number, Config uses the default. The default is 100.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type GetConformancePackComplianceDetailsRequest = z.infer<
  typeof GetConformancePackComplianceDetailsRequestSchema
>

export const ConformancePackComplianceSummarySchema = z
  .object({
    ConformancePackName: z.intersection(
      ConformancePackNameSchema,
      z.any().meta({ description: 'The name of the conformance pack name.' }),
    ),
    ConformancePackComplianceStatus: z.intersection(
      ConformancePackComplianceTypeSchema,
      z.any().meta({ description: 'The status of the conformance pack.' }),
    ),
  })
  .meta({ description: 'Summary includes the name and status of the conformance pack.' })

export type ConformancePackComplianceSummary = z.infer<
  typeof ConformancePackComplianceSummarySchema
>

export const ConformancePackComplianceSummaryListSchema = z
  .array(ConformancePackComplianceSummarySchema)
  .min(1)
  .max(5)

export type ConformancePackComplianceSummaryList = z.infer<
  typeof ConformancePackComplianceSummaryListSchema
>

export const GetConformancePackComplianceSummaryResponseSchema = z.object({
  ConformancePackComplianceSummaryList: z
    .intersection(
      ConformancePackComplianceSummaryListSchema,
      z
        .any()
        .meta({ description: 'A list of <code>ConformancePackComplianceSummary</code> objects. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type GetConformancePackComplianceSummaryResponse = z.infer<
  typeof GetConformancePackComplianceSummaryResponseSchema
>

export const ConformancePackNamesToSummarizeListSchema = z
  .array(ConformancePackNameSchema)
  .min(1)
  .max(5)

export type ConformancePackNamesToSummarizeList = z.infer<
  typeof ConformancePackNamesToSummarizeListSchema
>

export const GetConformancePackComplianceSummaryRequestSchema = z.object({
  ConformancePackNames: z.intersection(
    ConformancePackNamesToSummarizeListSchema,
    z.any().meta({ description: 'Names of conformance packs.' }),
  ),
  Limit: z
    .intersection(
      PageSizeLimitSchema,
      z
        .any()
        .meta({ description: 'The maximum number of conformance packs returned on each page.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type GetConformancePackComplianceSummaryRequest = z.infer<
  typeof GetConformancePackComplianceSummaryRequestSchema
>

export const GetCustomRulePolicyResponseSchema = z.object({
  PolicyText: z
    .intersection(
      PolicyTextSchema,
      z
        .any()
        .meta({
          description:
            'The policy definition containing the logic for your Config Custom Policy rule.',
        }),
    )
    .exactOptional(),
})

export type GetCustomRulePolicyResponse = z.infer<typeof GetCustomRulePolicyResponseSchema>

export const GetCustomRulePolicyRequestSchema = z.object({
  ConfigRuleName: z
    .intersection(
      ConfigRuleNameSchema,
      z.any().meta({ description: 'The name of your Config Custom Policy rule.' }),
    )
    .exactOptional(),
})

export type GetCustomRulePolicyRequest = z.infer<typeof GetCustomRulePolicyRequestSchema>

export const ResourceCountSchema = z
  .object({
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description: 'The resource type (for example, <code>"AWS::EC2::Instance"</code>).',
          }),
      )
      .exactOptional(),
    count: z
      .intersection(LongSchema, z.any().meta({ description: 'The number of resources.' }))
      .exactOptional(),
  })
  .meta({ description: 'An object that contains the resource type and the number of resources.' })

export type ResourceCount = z.infer<typeof ResourceCountSchema>

export const ResourceCountsSchema = z.array(ResourceCountSchema)

export type ResourceCounts = z.infer<typeof ResourceCountsSchema>

export const GetDiscoveredResourceCountsResponseSchema = z.object({
  totalDiscoveredResources: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            '<p>The total number of resources that Config is recording in the region for your account. If you specify resource types in the request, Config returns only the total number of resources for those resource types.</p> <p class="title"> <b>Example</b> </p> <ol> <li> <p>Config is recording three resource types in the US East (Ohio) Region for your account: 25 EC2 instances, 20 IAM users, and 15 S3 buckets, for a total of 60 resources.</p> </li> <li> <p>You make a call to the <code>GetDiscoveredResourceCounts</code> action and specify the resource type, <code>"AWS::EC2::Instances"</code>, in the request.</p> </li> <li> <p>Config returns 25 for <code>totalDiscoveredResources</code>.</p> </li> </ol>',
        }),
    )
    .exactOptional(),
  resourceCounts: z
    .intersection(
      ResourceCountsSchema,
      z
        .any()
        .meta({
          description:
            'The list of <code>ResourceCount</code> objects. Each object is listed in descending order by the number of resources.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The string that you use in a subsequent request to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type GetDiscoveredResourceCountsResponse = z.infer<
  typeof GetDiscoveredResourceCountsResponseSchema
>

export const GetDiscoveredResourceCountsRequestSchema = z.object({
  resourceTypes: z
    .intersection(
      ResourceTypesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The comma-separated list that specifies the resource types that you want Config to return (for example, <code>"AWS::EC2::Instance"</code>, <code>"AWS::IAM::User"</code>).</p> <p>If a value for <code>resourceTypes</code> is not specified, Config returns all resource types that Config is recording in the region for your account.</p> <note> <p>If the configuration recorder is turned off, Config returns an empty list of <a>ResourceCount</a> objects. If the configuration recorder is not recording a specific resource type (for example, S3 buckets), that resource type is not returned in the list of <a>ResourceCount</a> objects.</p> </note>',
        }),
    )
    .exactOptional(),
  limit: z
    .intersection(
      LimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of <a>ResourceCount</a> objects returned on each page. The default is 100. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type GetDiscoveredResourceCountsRequest = z.infer<
  typeof GetDiscoveredResourceCountsRequestSchema
>

export const MemberAccountRuleStatusSchema = z.enum([
  'CREATE_SUCCESSFUL',
  'CREATE_IN_PROGRESS',
  'CREATE_FAILED',
  'DELETE_SUCCESSFUL',
  'DELETE_FAILED',
  'DELETE_IN_PROGRESS',
  'UPDATE_SUCCESSFUL',
  'UPDATE_IN_PROGRESS',
  'UPDATE_FAILED',
])

export type MemberAccountRuleStatus = z.infer<typeof MemberAccountRuleStatusSchema>

export const MemberAccountStatusSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z.any().meta({ description: 'The 12-digit account ID of a member account.' }),
    ),
    ConfigRuleName: z.intersection(
      StringWithCharLimit64Schema,
      z.any().meta({ description: 'The name of Config rule deployed in the member account.' }),
    ),
    MemberAccountRuleStatus: z.intersection(
      MemberAccountRuleStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates deployment status for Config rule in the member account. When management account calls <code>PutOrganizationConfigRule</code> action for the first time, Config rule status is created in the member account. When management account calls <code>PutOrganizationConfigRule</code> action for the second time, Config rule status is updated in the member account. Config rule status is deleted when the management account deletes <code>OrganizationConfigRule</code> and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>. </p> <p> Config sets the state of the rule to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when Config rule has been created in the member account. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when Config rule is being created in the member account.</p> </li> <li> <p> <code>CREATE_FAILED</code> when Config rule creation has failed in the member account.</p> </li> <li> <p> <code>DELETE_FAILED</code> when Config rule deletion has failed in the member account.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when Config rule is being deleted in the member account.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when Config rule has been deleted in the member account. </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when Config rule has been updated in the member account.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when Config rule is being updated in the member account.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when Config rule deletion has failed in the member account.</p> </li> </ul>',
        }),
    ),
    ErrorCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An error code that is returned when Config rule creation or deletion failed in the member account.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An error message indicating that Config rule account creation or deletion has failed due to an error in the member account.',
          }),
      )
      .exactOptional(),
    LastUpdateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The timestamp of the last status update.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Organization Config rule creation or deletion status in each member account. This includes the name of the rule, the status, error code and error message when the rule creation or deletion failed.',
  })

export type MemberAccountStatus = z.infer<typeof MemberAccountStatusSchema>

export const OrganizationConfigRuleDetailedStatusSchema = z.array(MemberAccountStatusSchema)

export type OrganizationConfigRuleDetailedStatus = z.infer<
  typeof OrganizationConfigRuleDetailedStatusSchema
>

export const GetOrganizationConfigRuleDetailedStatusResponseSchema = z.object({
  OrganizationConfigRuleDetailedStatus: z
    .intersection(
      OrganizationConfigRuleDetailedStatusSchema,
      z.any().meta({ description: 'A list of <code>MemberAccountStatus</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type GetOrganizationConfigRuleDetailedStatusResponse = z.infer<
  typeof GetOrganizationConfigRuleDetailedStatusResponseSchema
>

export const StatusDetailFiltersSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The 12-digit account ID of the member account within an organization.',
          }),
      )
      .exactOptional(),
    MemberAccountRuleStatus: z
      .intersection(
        MemberAccountRuleStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates deployment status for Config rule in the member account. When management account calls <code>PutOrganizationConfigRule</code> action for the first time, Config rule status is created in the member account. When management account calls <code>PutOrganizationConfigRule</code> action for the second time, Config rule status is updated in the member account. Config rule status is deleted when the management account deletes <code>OrganizationConfigRule</code> and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>. </p> <p>Config sets the state of the rule to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when Config rule has been created in the member account.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when Config rule is being created in the member account.</p> </li> <li> <p> <code>CREATE_FAILED</code> when Config rule creation has failed in the member account.</p> </li> <li> <p> <code>DELETE_FAILED</code> when Config rule deletion has failed in the member account.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when Config rule is being deleted in the member account.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when Config rule has been deleted in the member account.</p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when Config rule has been updated in the member account.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when Config rule is being updated in the member account.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when Config rule deletion has failed in the member account.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Status filter object to filter results based on specific member account ID or status type for an organization Config rule. ',
  })

export type StatusDetailFilters = z.infer<typeof StatusDetailFiltersSchema>

export const GetOrganizationConfigRuleDetailedStatusRequestSchema = z.object({
  OrganizationConfigRuleName: z.intersection(
    OrganizationConfigRuleNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of your organization Config rule for which you want status details for member accounts.',
      }),
  ),
  Filters: z
    .intersection(
      StatusDetailFiltersSchema,
      z.any().meta({ description: 'A <code>StatusDetailFilters</code> object.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      CosmosPageLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of <code>OrganizationConfigRuleDetailedStatus</code> returned on each page. If you do not specify a number, Config uses the default. The default is 100.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type GetOrganizationConfigRuleDetailedStatusRequest = z.infer<
  typeof GetOrganizationConfigRuleDetailedStatusRequestSchema
>

export const OrganizationResourceDetailedStatusSchema = z.enum([
  'CREATE_SUCCESSFUL',
  'CREATE_IN_PROGRESS',
  'CREATE_FAILED',
  'DELETE_SUCCESSFUL',
  'DELETE_FAILED',
  'DELETE_IN_PROGRESS',
  'UPDATE_SUCCESSFUL',
  'UPDATE_IN_PROGRESS',
  'UPDATE_FAILED',
])

export type OrganizationResourceDetailedStatus = z.infer<
  typeof OrganizationResourceDetailedStatusSchema
>

export const OrganizationConformancePackDetailedStatusSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z.any().meta({ description: 'The 12-digit account ID of a member account.' }),
    ),
    ConformancePackName: z.intersection(
      StringWithCharLimit256Schema,
      z.any().meta({ description: 'The name of conformance pack deployed in the member account.' }),
    ),
    Status: z.intersection(
      OrganizationResourceDetailedStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates deployment status for conformance pack in a member account. When management account calls <code>PutOrganizationConformancePack</code> action for the first time, conformance pack status is created in the member account. When management account calls <code>PutOrganizationConformancePack</code> action for the second time, conformance pack status is updated in the member account. Conformance pack status is deleted when the management account deletes <code>OrganizationConformancePack</code> and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>. </p> <p> Config sets the state of the conformance pack to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when conformance pack has been created in the member account. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when conformance pack is being created in the member account.</p> </li> <li> <p> <code>CREATE_FAILED</code> when conformance pack creation has failed in the member account.</p> </li> <li> <p> <code>DELETE_FAILED</code> when conformance pack deletion has failed in the member account.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when conformance pack is being deleted in the member account.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when conformance pack has been deleted in the member account. </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when conformance pack has been updated in the member account.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when conformance pack is being updated in the member account.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when conformance pack deletion has failed in the member account.</p> </li> </ul>',
        }),
    ),
    ErrorCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An error code that is returned when conformance pack creation or deletion failed in the member account. ',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An error message indicating that conformance pack account creation or deletion has failed due to an error in the member account. ',
          }),
      )
      .exactOptional(),
    LastUpdateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The timestamp of the last status update.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Organization conformance pack creation or deletion status in each member account. This includes the name of the conformance pack, the status, error code and error message when the conformance pack creation or deletion failed. ',
  })

export type OrganizationConformancePackDetailedStatus = z.infer<
  typeof OrganizationConformancePackDetailedStatusSchema
>

export const OrganizationConformancePackDetailedStatusesSchema = z.array(
  OrganizationConformancePackDetailedStatusSchema,
)

export type OrganizationConformancePackDetailedStatuses = z.infer<
  typeof OrganizationConformancePackDetailedStatusesSchema
>

export const GetOrganizationConformancePackDetailedStatusResponseSchema = z.object({
  OrganizationConformancePackDetailedStatuses: z
    .intersection(
      OrganizationConformancePackDetailedStatusesSchema,
      z
        .any()
        .meta({
          description: 'A list of <code>OrganizationConformancePackDetailedStatus</code> objects. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type GetOrganizationConformancePackDetailedStatusResponse = z.infer<
  typeof GetOrganizationConformancePackDetailedStatusResponseSchema
>

export const OrganizationResourceDetailedStatusFiltersSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The 12-digit account ID of the member account within an organization.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        OrganizationResourceDetailedStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates deployment status for conformance pack in a member account. When management account calls <code>PutOrganizationConformancePack</code> action for the first time, conformance pack status is created in the member account. When management account calls <code>PutOrganizationConformancePack</code> action for the second time, conformance pack status is updated in the member account. Conformance pack status is deleted when the management account deletes <code>OrganizationConformancePack</code> and disables service access for <code>config-multiaccountsetup.amazonaws.com</code>. </p> <p> Config sets the state of the conformance pack to:</p> <ul> <li> <p> <code>CREATE_SUCCESSFUL</code> when conformance pack has been created in the member account. </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> when conformance pack is being created in the member account.</p> </li> <li> <p> <code>CREATE_FAILED</code> when conformance pack creation has failed in the member account.</p> </li> <li> <p> <code>DELETE_FAILED</code> when conformance pack deletion has failed in the member account.</p> </li> <li> <p> <code>DELETE_IN_PROGRESS</code> when conformance pack is being deleted in the member account.</p> </li> <li> <p> <code>DELETE_SUCCESSFUL</code> when conformance pack has been deleted in the member account. </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> when conformance pack has been updated in the member account.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> when conformance pack is being updated in the member account.</p> </li> <li> <p> <code>UPDATE_FAILED</code> when conformance pack deletion has failed in the member account.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Status filter object to filter results based on specific member account ID or status type for an organization conformance pack.',
  })

export type OrganizationResourceDetailedStatusFilters = z.infer<
  typeof OrganizationResourceDetailedStatusFiltersSchema
>

export const GetOrganizationConformancePackDetailedStatusRequestSchema = z.object({
  OrganizationConformancePackName: z.intersection(
    OrganizationConformancePackNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of organization conformance pack for which you want status details for member accounts.',
      }),
  ),
  Filters: z
    .intersection(
      OrganizationResourceDetailedStatusFiltersSchema,
      z
        .any()
        .meta({ description: 'An <code>OrganizationResourceDetailedStatusFilters</code> object.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      CosmosPageLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of <code>OrganizationConformancePackDetailedStatuses</code> returned on each page. If you do not specify a number, Config uses the default. The default is 100. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type GetOrganizationConformancePackDetailedStatusRequest = z.infer<
  typeof GetOrganizationConformancePackDetailedStatusRequestSchema
>

export const GetOrganizationCustomRulePolicyResponseSchema = z.object({
  PolicyText: z
    .intersection(
      PolicyTextSchema,
      z
        .any()
        .meta({
          description:
            'The policy definition containing the logic for your organization Config Custom Policy rule.',
        }),
    )
    .exactOptional(),
})

export type GetOrganizationCustomRulePolicyResponse = z.infer<
  typeof GetOrganizationCustomRulePolicyResponseSchema
>

export const GetOrganizationCustomRulePolicyRequestSchema = z.object({
  OrganizationConfigRuleName: z.intersection(
    OrganizationConfigRuleNameSchema,
    z.any().meta({ description: 'The name of your organization Config Custom Policy rule. ' }),
  ),
})

export type GetOrganizationCustomRulePolicyRequest = z.infer<
  typeof GetOrganizationCustomRulePolicyRequestSchema
>

export const ConfigurationItemListSchema = z.array(ConfigurationItemSchema)

export type ConfigurationItemList = z.infer<typeof ConfigurationItemListSchema>

export const GetResourceConfigHistoryResponseSchema = z
  .object({
    configurationItems: z
      .intersection(
        ConfigurationItemListSchema,
        z
          .any()
          .meta({
            description: 'A list that contains the configuration history of one or more resources.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The string that you use in a subsequent request to get the next page of results in a paginated response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for the <a>GetResourceConfigHistory</a> action.' })

export type GetResourceConfigHistoryResponse = z.infer<
  typeof GetResourceConfigHistoryResponseSchema
>

export const LaterTimeSchema = z.iso.datetime({ offset: true })

export type LaterTime = z.infer<typeof LaterTimeSchema>

export const EarlierTimeSchema = z.iso.datetime({ offset: true })

export type EarlierTime = z.infer<typeof EarlierTimeSchema>

export const ChronologicalOrderSchema = z.enum(['Reverse', 'Forward'])

export type ChronologicalOrder = z.infer<typeof ChronologicalOrderSchema>

export const GetResourceConfigHistoryRequestSchema = z
  .object({
    resourceType: z.intersection(
      ResourceTypeSchema,
      z.any().meta({ description: 'The resource type.' }),
    ),
    resourceId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({ description: 'The ID of the resource (for example., <code>sg-xxxxxx</code>).' }),
    ),
    laterTime: z
      .intersection(
        LaterTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time stamp that indicates a later time. If not specified, current time is taken.',
          }),
      )
      .exactOptional(),
    earlierTime: z
      .intersection(
        EarlierTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time stamp that indicates an earlier time. If not specified, the action returns paginated results that contain configuration items that start when the first configuration item was recorded.',
          }),
      )
      .exactOptional(),
    chronologicalOrder: z
      .intersection(
        ChronologicalOrderSchema,
        z
          .any()
          .meta({
            description:
              'The chronological order for configuration items listed. By default, the results are listed in reverse chronological order.',
          }),
      )
      .exactOptional(),
    limit: z
      .intersection(
        LimitSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of configuration items returned on each page. The default is 10. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the <a>GetResourceConfigHistory</a> action.' })

export type GetResourceConfigHistoryRequest = z.infer<typeof GetResourceConfigHistoryRequestSchema>

export const InvalidTimeRangeExceptionSchema = z.any()

export type InvalidTimeRangeException = z.infer<typeof InvalidTimeRangeExceptionSchema>

export const ResourceEvaluationStatusSchema = z.enum(['IN_PROGRESS', 'FAILED', 'SUCCEEDED'])

export type ResourceEvaluationStatus = z.infer<typeof ResourceEvaluationStatusSchema>

export const EvaluationStatusSchema = z
  .object({
    Status: z.intersection(
      ResourceEvaluationStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of an execution. The valid values are In_Progress, Succeeded or Failed. ',
        }),
    ),
    FailureReason: z
      .intersection(
        StringWithCharLimit1024Schema,
        z.any().meta({ description: 'An explanation for failed execution status.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns status details of an evaluation.' })

export type EvaluationStatus = z.infer<typeof EvaluationStatusSchema>

export const EvaluationContextIdentifierSchema = z.string().min(1).max(128)

export type EvaluationContextIdentifier = z.infer<typeof EvaluationContextIdentifierSchema>

export const EvaluationContextSchema = z
  .object({
    EvaluationContextIdentifier: z
      .intersection(
        EvaluationContextIdentifierSchema,
        z
          .any()
          .meta({
            description: 'A unique EvaluationContextIdentifier ID for an EvaluationContext.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use EvaluationContext to group independently initiated proactive resource evaluations. For example, CFN Stack. If you want to check just a resource definition, you do not need to provide evaluation context.',
  })

export type EvaluationContext = z.infer<typeof EvaluationContextSchema>

export const ResourceConfigurationSchema = z.string().min(1).max(51200)

export type ResourceConfiguration = z.infer<typeof ResourceConfigurationSchema>

export const ResourceConfigurationSchemaTypeSchema = z.literal('CFN_RESOURCE_SCHEMA')

export type ResourceConfigurationSchemaType = z.infer<typeof ResourceConfigurationSchemaTypeSchema>

export const ResourceDetailsSchema = z
  .object({
    ResourceId: z.intersection(
      BaseResourceIdSchema,
      z.any().meta({ description: 'A unique resource ID for an evaluation.' }),
    ),
    ResourceType: z.intersection(
      StringWithCharLimit256Schema,
      z.any().meta({ description: 'The type of resource being evaluated.' }),
    ),
    ResourceConfiguration: z.intersection(
      ResourceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The resource definition to be evaluated as per the resource configuration schema type.',
        }),
    ),
    ResourceConfigurationSchemaType: z
      .intersection(
        ResourceConfigurationSchemaTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The schema type of the resource configuration.</p> <note> <p>You can find the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-schema.html">Resource type schema</a>, or <code>CFN_RESOURCE_SCHEMA</code>, in "<i>Amazon Web Services public extensions</i>" within the CloudFormation registry or with the following CLI commmand: <code>aws cloudformation describe-type --type-name "AWS::S3::Bucket" --type RESOURCE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry.html#registry-view">Managing extensions through the CloudFormation registry</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the CloudFormation User Guide.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about the resource being evaluated.' })

export type ResourceDetails = z.infer<typeof ResourceDetailsSchema>

export const GetResourceEvaluationSummaryResponseSchema = z.object({
  ResourceEvaluationId: z
    .intersection(
      ResourceEvaluationIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique <code>ResourceEvaluationId</code> of Amazon Web Services resource execution for which you want to retrieve the evaluation summary.',
        }),
    )
    .exactOptional(),
  EvaluationMode: z
    .intersection(
      EvaluationModeSchema,
      z
        .any()
        .meta({
          description:
            'Lists results of the mode that you requested to retrieve the resource evaluation summary. The valid values are Detective or Proactive.',
        }),
    )
    .exactOptional(),
  EvaluationStatus: z
    .intersection(
      EvaluationStatusSchema,
      z.any().meta({ description: 'Returns an <code>EvaluationStatus</code> object.' }),
    )
    .exactOptional(),
  EvaluationStartTimestamp: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            'The start timestamp when Config rule starts evaluating compliance for the provided resource details.',
        }),
    )
    .exactOptional(),
  Compliance: z
    .intersection(
      ComplianceTypeSchema,
      z.any().meta({ description: 'The compliance status of the resource evaluation summary.' }),
    )
    .exactOptional(),
  EvaluationContext: z
    .intersection(
      EvaluationContextSchema,
      z.any().meta({ description: 'Returns an <code>EvaluationContext</code> object.' }),
    )
    .exactOptional(),
  ResourceDetails: z
    .intersection(
      ResourceDetailsSchema,
      z.any().meta({ description: 'Returns a <code>ResourceDetails</code> object.' }),
    )
    .exactOptional(),
})

export type GetResourceEvaluationSummaryResponse = z.infer<
  typeof GetResourceEvaluationSummaryResponseSchema
>

export const GetResourceEvaluationSummaryRequestSchema = z.object({
  ResourceEvaluationId: z.intersection(
    ResourceEvaluationIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique <code>ResourceEvaluationId</code> of Amazon Web Services resource execution for which you want to retrieve the evaluation summary.',
      }),
  ),
})

export type GetResourceEvaluationSummaryRequest = z.infer<
  typeof GetResourceEvaluationSummaryRequestSchema
>

export const QueryIdSchema = z.string().regex(/^\S+$/).min(1).max(36)

export type QueryId = z.infer<typeof QueryIdSchema>

export const QueryArnSchema = z
  .string()
  .regex(
    /^arn:aws[a-z\-]*:config:[a-z\-\d]+:\d+:stored-query\/[a-zA-Z0-9-_]+\/query-[a-zA-Z\d-_\/]+$/,
  )
  .min(1)
  .max(500)

export type QueryArn = z.infer<typeof QueryArnSchema>

export const QueryDescriptionSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(256)

export type QueryDescription = z.infer<typeof QueryDescriptionSchema>

export const QueryExpressionSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(4096)

export type QueryExpression = z.infer<typeof QueryExpressionSchema>

export const StoredQuerySchema = z
  .object({
    QueryId: z
      .intersection(QueryIdSchema, z.any().meta({ description: 'The ID of the query.' }))
      .exactOptional(),
    QueryArn: z
      .intersection(
        QueryArnSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) of the query. For example, arn:partition:service:region:account-id:resource-type/resource-name/resource-id.',
          }),
      )
      .exactOptional(),
    QueryName: z.intersection(
      QueryNameSchema,
      z.any().meta({ description: 'The name of the query.' }),
    ),
    Description: z
      .intersection(
        QueryDescriptionSchema,
        z.any().meta({ description: 'A unique description for the query.' }),
      )
      .exactOptional(),
    Expression: z
      .intersection(
        QueryExpressionSchema,
        z
          .any()
          .meta({
            description:
              "The expression of the query. For example, <code>SELECT resourceId, resourceType, supplementaryConfiguration.BucketVersioningConfiguration.status WHERE resourceType = 'AWS::S3::Bucket' AND supplementaryConfiguration.BucketVersioningConfiguration.status = 'Off'.</code> ",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the details of a stored query.' })

export type StoredQuery = z.infer<typeof StoredQuerySchema>

export const GetStoredQueryResponseSchema = z.object({
  StoredQuery: z
    .intersection(
      StoredQuerySchema,
      z.any().meta({ description: 'Returns a <code>StoredQuery</code> object.' }),
    )
    .exactOptional(),
})

export type GetStoredQueryResponse = z.infer<typeof GetStoredQueryResponseSchema>

export const GetStoredQueryRequestSchema = z.object({
  QueryName: z.intersection(
    QueryNameSchema,
    z.any().meta({ description: 'The name of the query.' }),
  ),
})

export type GetStoredQueryRequest = z.infer<typeof GetStoredQueryRequestSchema>

export const DiscoveredResourceIdentifierListSchema = z.array(AggregateResourceIdentifierSchema)

export type DiscoveredResourceIdentifierList = z.infer<
  typeof DiscoveredResourceIdentifierListSchema
>

export const ListAggregateDiscoveredResourcesResponseSchema = z.object({
  ResourceIdentifiers: z
    .intersection(
      DiscoveredResourceIdentifierListSchema,
      z.any().meta({ description: 'Returns a list of <code>ResourceIdentifiers</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type ListAggregateDiscoveredResourcesResponse = z.infer<
  typeof ListAggregateDiscoveredResourcesResponseSchema
>

export const ResourceFiltersSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The 12-digit source account ID.' }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The ID of the resource.' }))
      .exactOptional(),
    ResourceName: z
      .intersection(ResourceNameSchema, z.any().meta({ description: 'The name of the resource.' }))
      .exactOptional(),
    Region: z
      .intersection(AwsRegionSchema, z.any().meta({ description: 'The source region.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Filters the results by resource account ID, region, resource ID, and resource name.',
  })

export type ResourceFilters = z.infer<typeof ResourceFiltersSchema>

export const ListAggregateDiscoveredResourcesRequestSchema = z.object({
  ConfigurationAggregatorName: z.intersection(
    ConfigurationAggregatorNameSchema,
    z.any().meta({ description: 'The name of the configuration aggregator. ' }),
  ),
  ResourceType: z.intersection(
    ResourceTypeSchema,
    z
      .any()
      .meta({ description: 'The type of resources that you want Config to list in the response.' }),
  ),
  Filters: z
    .intersection(
      ResourceFiltersSchema,
      z
        .any()
        .meta({
          description: 'Filters the results based on the <code>ResourceFilters</code> object.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of resource identifiers returned on each page. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type ListAggregateDiscoveredResourcesRequest = z.infer<
  typeof ListAggregateDiscoveredResourcesRequestSchema
>

export const ComplianceScoreSchema = z.string()

export type ComplianceScore = z.infer<typeof ComplianceScoreSchema>

export const LastUpdatedTimeSchema = z.iso.datetime({ offset: true })

export type LastUpdatedTime = z.infer<typeof LastUpdatedTimeSchema>

export const ConformancePackComplianceScoreSchema = z
  .object({
    Score: z
      .intersection(
        ComplianceScoreSchema,
        z
          .any()
          .meta({
            description:
              'Compliance score for the conformance pack. Conformance packs with no evaluation results will have a compliance score of <code>INSUFFICIENT_DATA</code>.',
          }),
      )
      .exactOptional(),
    ConformancePackName: z
      .intersection(
        ConformancePackNameSchema,
        z.any().meta({ description: 'The name of the conformance pack.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        LastUpdatedTimeSchema,
        z
          .any()
          .meta({
            description: 'The time that the conformance pack compliance score was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A compliance score is the percentage of the number of compliant rule-resource combinations in a conformance pack compared to the number of total possible rule-resource combinations in the conformance pack. This metric provides you with a high-level view of the compliance state of your conformance packs. You can use it to identify, investigate, and understand the level of compliance in your conformance packs.',
  })

export type ConformancePackComplianceScore = z.infer<typeof ConformancePackComplianceScoreSchema>

export const ConformancePackComplianceScoresSchema = z.array(ConformancePackComplianceScoreSchema)

export type ConformancePackComplianceScores = z.infer<typeof ConformancePackComplianceScoresSchema>

export const ListConformancePackComplianceScoresResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string that you can use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
  ConformancePackComplianceScores: z.intersection(
    ConformancePackComplianceScoresSchema,
    z.any().meta({ description: 'A list of <code>ConformancePackComplianceScore</code> objects.' }),
  ),
})

export type ListConformancePackComplianceScoresResponse = z.infer<
  typeof ListConformancePackComplianceScoresResponseSchema
>

export const ConformancePackNameFilterSchema = z.array(ConformancePackNameSchema).min(1).max(25)

export type ConformancePackNameFilter = z.infer<typeof ConformancePackNameFilterSchema>

export const ConformancePackComplianceScoresFiltersSchema = z
  .object({
    ConformancePackNames: z.intersection(
      ConformancePackNameFilterSchema,
      z
        .any()
        .meta({
          description:
            'The names of the conformance packs whose compliance scores you want to include in the conformance pack compliance score result set. You can include up to 25 conformance packs in the <code>ConformancePackNames</code> array of strings, each with a character limit of 256 characters for the conformance pack name.',
        }),
    ),
  })
  .meta({
    description: 'A list of filters to apply to the conformance pack compliance score result set. ',
  })

export type ConformancePackComplianceScoresFilters = z.infer<
  typeof ConformancePackComplianceScoresFiltersSchema
>

export const SortOrderSchema = z.enum(['ASCENDING', 'DESCENDING'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const SortBySchema = z.literal('SCORE')

export type SortBy = z.infer<typeof SortBySchema>

export const ListConformancePackComplianceScoresRequestSchema = z.object({
  Filters: z
    .intersection(
      ConformancePackComplianceScoresFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Filters the results based on the <code>ConformancePackComplianceScoresFilters</code>.',
        }),
    )
    .exactOptional(),
  SortOrder: z
    .intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description:
            '<p>Determines the order in which conformance pack compliance scores are sorted. Either in ascending or descending order.</p> <p>By default, conformance pack compliance scores are sorted in alphabetical order by name of the conformance pack. Conformance pack compliance scores are sorted in reverse alphabetical order if you enter <code>DESCENDING</code>.</p> <p>You can sort conformance pack compliance scores by the numerical value of the compliance score by entering <code>SCORE</code> in the <code>SortBy</code> action. When compliance scores are sorted by <code>SCORE</code>, conformance packs with a compliance score of <code>INSUFFICIENT_DATA</code> will be last when sorting by ascending order and first when sorting by descending order.</p>',
        }),
    )
    .exactOptional(),
  SortBy: z
    .intersection(
      SortBySchema,
      z
        .any()
        .meta({
          description:
            '<p>Sorts your conformance pack compliance scores in either ascending or descending order, depending on <code>SortOrder</code>.</p> <p>By default, conformance pack compliance scores are sorted in alphabetical order by name of the conformance pack. Enter <code>SCORE</code>, to sort conformance pack compliance scores by the numerical value of the compliance score.</p>',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PageSizeLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of conformance pack compliance scores returned on each page.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string in a prior request that you can use to get the paginated response for the next set of conformance pack compliance scores.',
        }),
    )
    .exactOptional(),
})

export type ListConformancePackComplianceScoresRequest = z.infer<
  typeof ListConformancePackComplianceScoresRequestSchema
>

export const ResourceDeletionTimeSchema = z.iso.datetime({ offset: true })

export type ResourceDeletionTime = z.infer<typeof ResourceDeletionTimeSchema>

export const ResourceIdentifierSchema = z
  .object({
    resourceType: z
      .intersection(ResourceTypeSchema, z.any().meta({ description: 'The type of resource.' }))
      .exactOptional(),
    resourceId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the resource (for example, <code>sg-xxxxxx</code>).' }),
      )
      .exactOptional(),
    resourceName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The custom name of the resource (if available).' }),
      )
      .exactOptional(),
    resourceDeletionTime: z
      .intersection(
        ResourceDeletionTimeSchema,
        z.any().meta({ description: 'The time that the resource was deleted.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details that identify a resource that is discovered by Config, including the resource type, ID, and (if available) the custom resource name.',
  })

export type ResourceIdentifier = z.infer<typeof ResourceIdentifierSchema>

export const ResourceIdentifierListSchema = z.array(ResourceIdentifierSchema)

export type ResourceIdentifierList = z.infer<typeof ResourceIdentifierListSchema>

export const ListDiscoveredResourcesResponseSchema = z
  .object({
    resourceIdentifiers: z
      .intersection(
        ResourceIdentifierListSchema,
        z
          .any()
          .meta({
            description:
              'The details that identify a resource that is discovered by Config, including the resource type, ID, and (if available) the custom resource name.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The string that you use in a subsequent request to get the next page of results in a paginated response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ListDiscoveredResourcesResponse = z.infer<typeof ListDiscoveredResourcesResponseSchema>

export const ResourceIdListSchema = z.array(ResourceIdSchema)

export type ResourceIdList = z.infer<typeof ResourceIdListSchema>

export const ListDiscoveredResourcesRequestSchema = z
  .object({
    resourceType: z.intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of resources that you want Config to list in the response.',
        }),
    ),
    resourceIds: z
      .intersection(
        ResourceIdListSchema,
        z
          .any()
          .meta({
            description:
              'The IDs of only those resources that you want Config to list in the response. If you do not specify this parameter, Config lists all resources of the specified type that it has discovered. You can list a minimum of 1 resourceID and a maximum of 20 resourceIds.',
          }),
      )
      .exactOptional(),
    resourceName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The custom name of only those resources that you want Config to list in the response. If you do not specify this parameter, Config lists all resources of the specified type that it has discovered.',
          }),
      )
      .exactOptional(),
    limit: z
      .intersection(
        LimitSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of resource identifiers returned on each page. The default is 100. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
          }),
      )
      .exactOptional(),
    includeDeletedResources: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether Config includes deleted resources in the results. By default, deleted resources are not included.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ListDiscoveredResourcesRequest = z.infer<typeof ListDiscoveredResourcesRequestSchema>

export const ResourceEvaluationSchema = z
  .object({
    ResourceEvaluationId: z
      .intersection(
        ResourceEvaluationIdSchema,
        z.any().meta({ description: 'The ResourceEvaluationId of a evaluation.' }),
      )
      .exactOptional(),
    EvaluationMode: z
      .intersection(
        EvaluationModeSchema,
        z
          .any()
          .meta({
            description: 'The mode of an evaluation. The valid values are Detective or Proactive.',
          }),
      )
      .exactOptional(),
    EvaluationStartTimestamp: z
      .intersection(DateSchema, z.any().meta({ description: 'The starting time of an execution.' }))
      .exactOptional(),
  })
  .meta({ description: 'Returns details of a resource evaluation.' })

export type ResourceEvaluation = z.infer<typeof ResourceEvaluationSchema>

export const ResourceEvaluationsSchema = z.array(ResourceEvaluationSchema)

export type ResourceEvaluations = z.infer<typeof ResourceEvaluationsSchema>

export const ListResourceEvaluationsResponseSchema = z.object({
  ResourceEvaluations: z
    .intersection(
      ResourceEvaluationsSchema,
      z.any().meta({ description: 'Returns a <code>ResourceEvaluations</code> object.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type ListResourceEvaluationsResponse = z.infer<typeof ListResourceEvaluationsResponseSchema>

export const TimeWindowSchema = z
  .object({
    StartTime: z
      .intersection(DateSchema, z.any().meta({ description: 'The start time of an execution.' }))
      .exactOptional(),
    EndTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The end time of an execution. The end time must be after the start date.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filters evaluation results based on start and end times.' })

export type TimeWindow = z.infer<typeof TimeWindowSchema>

export const ResourceEvaluationFiltersSchema = z
  .object({
    EvaluationMode: z
      .intersection(
        EvaluationModeSchema,
        z
          .any()
          .meta({
            description:
              'Filters all resource evaluations results based on an evaluation mode. the valid value for this API is <code>Proactive</code>.',
          }),
      )
      .exactOptional(),
    TimeWindow: z
      .intersection(
        TimeWindowSchema,
        z.any().meta({ description: 'Returns a <code>TimeWindow</code> object.' }),
      )
      .exactOptional(),
    EvaluationContextIdentifier: z
      .intersection(
        EvaluationContextIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'Filters evaluations for a given infrastructure deployment. For example: CFN Stack.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns details of a resource evaluation based on the selected filter.' })

export type ResourceEvaluationFilters = z.infer<typeof ResourceEvaluationFiltersSchema>

export const ListResourceEvaluationsPageItemLimitSchema = z.int().min(0).max(100)

export type ListResourceEvaluationsPageItemLimit = z.infer<
  typeof ListResourceEvaluationsPageItemLimitSchema
>

export const ListResourceEvaluationsRequestSchema = z.object({
  Filters: z
    .intersection(
      ResourceEvaluationFiltersSchema,
      z.any().meta({ description: 'Returns a <code>ResourceEvaluationFilters</code> object.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      ListResourceEvaluationsPageItemLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of evaluations returned on each page. The default is 10. You cannot specify a number greater than 100. If you specify 0, Config uses the default.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type ListResourceEvaluationsRequest = z.infer<typeof ListResourceEvaluationsRequestSchema>

export const StoredQueryMetadataSchema = z
  .object({
    QueryId: z.intersection(QueryIdSchema, z.any().meta({ description: 'The ID of the query. ' })),
    QueryArn: z.intersection(
      QueryArnSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Resource Name (ARN) of the query. For example, arn:partition:service:region:account-id:resource-type/resource-name/resource-id.',
        }),
    ),
    QueryName: z.intersection(
      QueryNameSchema,
      z.any().meta({ description: 'The name of the query.' }),
    ),
    Description: z
      .intersection(
        QueryDescriptionSchema,
        z.any().meta({ description: 'A unique description for the query.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns details of a specific query. ' })

export type StoredQueryMetadata = z.infer<typeof StoredQueryMetadataSchema>

export const StoredQueryMetadataListSchema = z.array(StoredQueryMetadataSchema)

export type StoredQueryMetadataList = z.infer<typeof StoredQueryMetadataListSchema>

export const ListStoredQueriesResponseSchema = z.object({
  StoredQueryMetadata: z
    .intersection(
      StoredQueryMetadataListSchema,
      z.any().meta({ description: 'A list of <code>StoredQueryMetadata</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>. ",
        }),
    )
    .exactOptional(),
})

export type ListStoredQueriesResponse = z.infer<typeof ListStoredQueriesResponseSchema>

export const ListStoredQueriesRequestSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string returned in a previous request that you use to request the next page of results in a paginated response.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      LimitSchema,
      z
        .any()
        .meta({ description: 'The maximum number of results to be returned with a single call.' }),
    )
    .exactOptional(),
})

export type ListStoredQueriesRequest = z.infer<typeof ListStoredQueriesRequestSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(
        TagKeySchema,
        z
          .any()
          .meta({
            description:
              'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The tags for the resource. The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(1).max(50)

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'The tags for the resource.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = z.string().min(1).max(1000)

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the supported resources are <code>ConfigRule</code>, <code>ConfigurationAggregator</code> and <code>AggregatorAuthorization</code>.',
      }),
  ),
  Limit: z
    .intersection(
      LimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of tags returned on each page. The limit maximum is 50. You cannot specify a number greater than 50. If you specify 0, Config uses the default. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned on a previous page that you use to get the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutAggregationAuthorizationResponseSchema = z.object({
  AggregationAuthorization: z
    .intersection(
      AggregationAuthorizationSchema,
      z.any().meta({ description: 'Returns an AggregationAuthorization object. ' }),
    )
    .exactOptional(),
})

export type PutAggregationAuthorizationResponse = z.infer<
  typeof PutAggregationAuthorizationResponseSchema
>

export const TagsListSchema = z.array(TagSchema).min(0).max(50)

export type TagsList = z.infer<typeof TagsListSchema>

export const PutAggregationAuthorizationRequestSchema = z.object({
  AuthorizedAccountId: z.intersection(
    AccountIdSchema,
    z
      .any()
      .meta({
        description: 'The 12-digit account ID of the account authorized to aggregate data.',
      }),
  ),
  AuthorizedAwsRegion: z.intersection(
    AwsRegionSchema,
    z.any().meta({ description: 'The region authorized to collect aggregated data.' }),
  ),
  Tags: z
    .intersection(TagsListSchema, z.any().meta({ description: 'An array of tag object.' }))
    .exactOptional(),
})

export type PutAggregationAuthorizationRequest = z.infer<
  typeof PutAggregationAuthorizationRequestSchema
>

export const PutConfigRuleRequestSchema = z.object({
  ConfigRule: z.intersection(
    ConfigRuleSchema,
    z.any().meta({ description: 'The rule that you want to add to your account.' }),
  ),
  Tags: z
    .intersection(TagsListSchema, z.any().meta({ description: 'An array of tag object.' }))
    .exactOptional(),
})

export type PutConfigRuleRequest = z.infer<typeof PutConfigRuleRequestSchema>

export const MaxNumberOfConfigRulesExceededExceptionSchema = z.any()

export type MaxNumberOfConfigRulesExceededException = z.infer<
  typeof MaxNumberOfConfigRulesExceededExceptionSchema
>

export const PutConfigurationAggregatorResponseSchema = z.object({
  ConfigurationAggregator: z
    .intersection(
      ConfigurationAggregatorSchema,
      z.any().meta({ description: 'Returns a ConfigurationAggregator object.' }),
    )
    .exactOptional(),
})

export type PutConfigurationAggregatorResponse = z.infer<
  typeof PutConfigurationAggregatorResponseSchema
>

export const PutConfigurationAggregatorRequestSchema = z.object({
  ConfigurationAggregatorName: z.intersection(
    ConfigurationAggregatorNameSchema,
    z.any().meta({ description: 'The name of the configuration aggregator.' }),
  ),
  AccountAggregationSources: z
    .intersection(
      AccountAggregationSourceListSchema,
      z.any().meta({ description: 'A list of AccountAggregationSource object. ' }),
    )
    .exactOptional(),
  OrganizationAggregationSource: z
    .intersection(
      OrganizationAggregationSourceSchema,
      z.any().meta({ description: 'An OrganizationAggregationSource object.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsListSchema, z.any().meta({ description: 'An array of tag object.' }))
    .exactOptional(),
})

export type PutConfigurationAggregatorRequest = z.infer<
  typeof PutConfigurationAggregatorRequestSchema
>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const InvalidRoleExceptionSchema = z.any()

export type InvalidRoleException = z.infer<typeof InvalidRoleExceptionSchema>

export const NoAvailableOrganizationExceptionSchema = z.any()

export type NoAvailableOrganizationException = z.infer<
  typeof NoAvailableOrganizationExceptionSchema
>

export const OrganizationAllFeaturesNotEnabledExceptionSchema = z.any()

export type OrganizationAllFeaturesNotEnabledException = z.infer<
  typeof OrganizationAllFeaturesNotEnabledExceptionSchema
>

export const PutConfigurationRecorderRequestSchema = z
  .object({
    ConfigurationRecorder: z.intersection(
      ConfigurationRecorderSchema,
      z
        .any()
        .meta({
          description:
            'The configuration recorder object that records each configuration change made to the resources.',
        }),
    ),
  })
  .meta({ description: 'The input for the <a>PutConfigurationRecorder</a> action.' })

export type PutConfigurationRecorderRequest = z.infer<typeof PutConfigurationRecorderRequestSchema>

export const MaxNumberOfConfigurationRecordersExceededExceptionSchema = z.any()

export type MaxNumberOfConfigurationRecordersExceededException = z.infer<
  typeof MaxNumberOfConfigurationRecordersExceededExceptionSchema
>

export const InvalidConfigurationRecorderNameExceptionSchema = z.any()

export type InvalidConfigurationRecorderNameException = z.infer<
  typeof InvalidConfigurationRecorderNameExceptionSchema
>

export const InvalidRecordingGroupExceptionSchema = z.any()

export type InvalidRecordingGroupException = z.infer<typeof InvalidRecordingGroupExceptionSchema>

export const PutConformancePackResponseSchema = z.object({
  ConformancePackArn: z
    .intersection(
      ConformancePackArnSchema,
      z.any().meta({ description: 'ARN of the conformance pack.' }),
    )
    .exactOptional(),
})

export type PutConformancePackResponse = z.infer<typeof PutConformancePackResponseSchema>

export const TemplateS3UriSchema = z
  .string()
  .regex(/s3:\/\/.*/)
  .min(1)
  .max(1024)

export type TemplateS3Uri = z.infer<typeof TemplateS3UriSchema>

export const TemplateBodySchema = z.string().min(1).max(51200)

export type TemplateBody = z.infer<typeof TemplateBodySchema>

export const PutConformancePackRequestSchema = z.object({
  ConformancePackName: z.intersection(
    ConformancePackNameSchema,
    z.any().meta({ description: 'The unique name of the conformance pack you want to deploy.' }),
  ),
  TemplateS3Uri: z
    .intersection(
      TemplateS3UriSchema,
      z
        .any()
        .meta({
          description:
            '<p>The location of the file containing the template body (<code>s3://bucketname/prefix</code>). The uri must point to a conformance pack template (max size: 300 KB) that is located in an Amazon S3 bucket in the same Region as the conformance pack. </p> <note> <p>You must have access to read Amazon S3 bucket.</p> </note>',
        }),
    )
    .exactOptional(),
  TemplateBody: z
    .intersection(
      TemplateBodySchema,
      z
        .any()
        .meta({
          description:
            '<p>A string containing the full conformance pack template body. The structure containing the template body has a minimum length of 1 byte and a maximum length of 51,200 bytes.</p> <note> <p>You can use a YAML template with two resource types: Config rule (<code>AWS::Config::ConfigRule</code>) and remediation action (<code>AWS::Config::RemediationConfiguration</code>).</p> </note>',
        }),
    )
    .exactOptional(),
  DeliveryS3Bucket: z
    .intersection(
      DeliveryS3BucketSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the Amazon S3 bucket where Config stores conformance pack templates.</p> <note> <p>This field is optional.</p> </note>',
        }),
    )
    .exactOptional(),
  DeliveryS3KeyPrefix: z
    .intersection(
      DeliveryS3KeyPrefixSchema,
      z
        .any()
        .meta({
          description:
            '<p>The prefix for the Amazon S3 bucket. </p> <note> <p>This field is optional.</p> </note>',
        }),
    )
    .exactOptional(),
  ConformancePackInputParameters: z
    .intersection(
      ConformancePackInputParametersSchema,
      z
        .any()
        .meta({ description: 'A list of <code>ConformancePackInputParameter</code> objects.' }),
    )
    .exactOptional(),
  TemplateSSMDocumentDetails: z
    .intersection(
      TemplateSSMDocumentDetailsSchema,
      z
        .any()
        .meta({
          description:
            'An object of type <code>TemplateSSMDocumentDetails</code>, which contains the name or the Amazon Resource Name (ARN) of the Amazon Web Services Systems Manager document (SSM document) and the version of the SSM document that is used to create a conformance pack.',
        }),
    )
    .exactOptional(),
})

export type PutConformancePackRequest = z.infer<typeof PutConformancePackRequestSchema>

export const ConformancePackTemplateValidationExceptionSchema = z.any()

export type ConformancePackTemplateValidationException = z.infer<
  typeof ConformancePackTemplateValidationExceptionSchema
>

export const MaxNumberOfConformancePacksExceededExceptionSchema = z.any()

export type MaxNumberOfConformancePacksExceededException = z.infer<
  typeof MaxNumberOfConformancePacksExceededExceptionSchema
>

export const PutDeliveryChannelRequestSchema = z
  .object({
    DeliveryChannel: z.intersection(
      DeliveryChannelSchema,
      z
        .any()
        .meta({
          description:
            'The configuration delivery channel object that delivers the configuration information to an Amazon S3 bucket and to an Amazon SNS topic.',
        }),
    ),
  })
  .meta({ description: 'The input for the <a>PutDeliveryChannel</a> action.' })

export type PutDeliveryChannelRequest = z.infer<typeof PutDeliveryChannelRequestSchema>

export const MaxNumberOfDeliveryChannelsExceededExceptionSchema = z.any()

export type MaxNumberOfDeliveryChannelsExceededException = z.infer<
  typeof MaxNumberOfDeliveryChannelsExceededExceptionSchema
>

export const InvalidDeliveryChannelNameExceptionSchema = z.any()

export type InvalidDeliveryChannelNameException = z.infer<
  typeof InvalidDeliveryChannelNameExceptionSchema
>

export const NoSuchBucketExceptionSchema = z.any()

export type NoSuchBucketException = z.infer<typeof NoSuchBucketExceptionSchema>

export const InvalidS3KeyPrefixExceptionSchema = z.any()

export type InvalidS3KeyPrefixException = z.infer<typeof InvalidS3KeyPrefixExceptionSchema>

export const InvalidS3KmsKeyArnExceptionSchema = z.any()

export type InvalidS3KmsKeyArnException = z.infer<typeof InvalidS3KmsKeyArnExceptionSchema>

export const InvalidSNSTopicARNExceptionSchema = z.any()

export type InvalidSNSTopicARNException = z.infer<typeof InvalidSNSTopicARNExceptionSchema>

export const InsufficientDeliveryPolicyExceptionSchema = z.any()

export type InsufficientDeliveryPolicyException = z.infer<
  typeof InsufficientDeliveryPolicyExceptionSchema
>

export const OrderingTimestampSchema = z.iso.datetime({ offset: true })

export type OrderingTimestamp = z.infer<typeof OrderingTimestampSchema>

export const EvaluationSchema = z
  .object({
    ComplianceResourceType: z.intersection(
      StringWithCharLimit256Schema,
      z.any().meta({ description: 'The type of Amazon Web Services resource that was evaluated.' }),
    ),
    ComplianceResourceId: z.intersection(
      BaseResourceIdSchema,
      z
        .any()
        .meta({ description: 'The ID of the Amazon Web Services resource that was evaluated.' }),
    ),
    ComplianceType: z.intersection(
      ComplianceTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether the Amazon Web Services resource complies with the Config rule that it was evaluated against.</p> <p>For the <code>Evaluation</code> data type, Config supports only the <code>COMPLIANT</code>, <code>NON_COMPLIANT</code>, and <code>NOT_APPLICABLE</code> values. Config does not support the <code>INSUFFICIENT_DATA</code> value for this data type.</p> <p>Similarly, Config does not accept <code>INSUFFICIENT_DATA</code> as the value for <code>ComplianceType</code> from a <code>PutEvaluations</code> request. For example, an Lambda function for a custom Config rule cannot pass an <code>INSUFFICIENT_DATA</code> value to Config.</p>',
        }),
    ),
    Annotation: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description:
              'Supplementary information about how the evaluation determined the compliance.',
          }),
      )
      .exactOptional(),
    OrderingTimestamp: z.intersection(
      OrderingTimestampSchema,
      z
        .any()
        .meta({
          description:
            'The time of the event in Config that triggered the evaluation. For event-based evaluations, the time indicates when Config created the configuration item that triggered the evaluation. For periodic evaluations, the time indicates when Config triggered the evaluation at the frequency that you specified (for example, every 24 hours).',
        }),
    ),
  })
  .meta({
    description:
      'Identifies an Amazon Web Services resource and indicates whether it complies with the Config rule that it was evaluated against.',
  })

export type Evaluation = z.infer<typeof EvaluationSchema>

export const EvaluationsSchema = z.array(EvaluationSchema).min(0).max(100)

export type Evaluations = z.infer<typeof EvaluationsSchema>

export const PutEvaluationsResponseSchema = z
  .object({
    FailedEvaluations: z
      .intersection(
        EvaluationsSchema,
        z.any().meta({ description: 'Requests that failed because of a client or server error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type PutEvaluationsResponse = z.infer<typeof PutEvaluationsResponseSchema>

export const PutEvaluationsRequestSchema = z
  .object({
    Evaluations: z
      .intersection(
        EvaluationsSchema,
        z
          .any()
          .meta({
            description:
              'The assessments that the Lambda function performs. Each evaluation identifies an Amazon Web Services resource and indicates whether it complies with the Config rule that invokes the Lambda function.',
          }),
      )
      .exactOptional(),
    ResultToken: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An encrypted token that associates an evaluation with an Config rule. Identifies the rule and the event that triggered the evaluation.',
        }),
    ),
    TestMode: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>Use this parameter to specify a test run for <code>PutEvaluations</code>. You can verify whether your Lambda function will deliver evaluation results to Config. No updates occur to your existing evaluations, and evaluation results are not sent to Config.</p> <note> <p>When <code>TestMode</code> is <code>true</code>, <code>PutEvaluations</code> doesn't require a valid value for the <code>ResultToken</code> parameter, but the value cannot be null.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type PutEvaluationsRequest = z.infer<typeof PutEvaluationsRequestSchema>

export const InvalidResultTokenExceptionSchema = z.any()

export type InvalidResultTokenException = z.infer<typeof InvalidResultTokenExceptionSchema>

export const PutExternalEvaluationResponseSchema = z.object({})

export type PutExternalEvaluationResponse = z.infer<typeof PutExternalEvaluationResponseSchema>

export const ExternalEvaluationSchema = z
  .object({
    ComplianceResourceType: z.intersection(
      StringWithCharLimit256Schema,
      z
        .any()
        .meta({
          description:
            'The evaluated compliance resource type. Config accepts <code>AWS::::Account</code> resource type.',
        }),
    ),
    ComplianceResourceId: z.intersection(
      BaseResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The evaluated compliance resource ID. Config accepts only Amazon Web Services account ID.',
        }),
    ),
    ComplianceType: z.intersection(
      ComplianceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The compliance of the Amazon Web Services resource. The valid values are <code>COMPLIANT, NON_COMPLIANT, </code> and <code>NOT_APPLICABLE</code>.',
        }),
    ),
    Annotation: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description:
              'Supplementary information about the reason of compliance. For example, this task was completed on a specific date.',
          }),
      )
      .exactOptional(),
    OrderingTimestamp: z.intersection(
      OrderingTimestampSchema,
      z.any().meta({ description: 'The time when the compliance was recorded. ' }),
    ),
  })
  .meta({
    description:
      'Identifies an Amazon Web Services resource and indicates whether it complies with the Config rule that it was evaluated against.',
  })

export type ExternalEvaluation = z.infer<typeof ExternalEvaluationSchema>

export const PutExternalEvaluationRequestSchema = z.object({
  ConfigRuleName: z.intersection(
    ConfigRuleNameSchema,
    z.any().meta({ description: 'The name of the Config rule.' }),
  ),
  ExternalEvaluation: z.intersection(
    ExternalEvaluationSchema,
    z
      .any()
      .meta({
        description:
          'An <code>ExternalEvaluation</code> object that provides details about compliance.',
      }),
  ),
})

export type PutExternalEvaluationRequest = z.infer<typeof PutExternalEvaluationRequestSchema>

export const PutOrganizationConfigRuleResponseSchema = z.object({
  OrganizationConfigRuleArn: z
    .intersection(
      StringWithCharLimit256Schema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of an organization Config rule.' }),
    )
    .exactOptional(),
})

export type PutOrganizationConfigRuleResponse = z.infer<
  typeof PutOrganizationConfigRuleResponseSchema
>

export const OrganizationCustomPolicyRuleMetadataSchema = z
  .object({
    Description: z
      .intersection(
        StringWithCharLimit256Min0Schema,
        z
          .any()
          .meta({
            description:
              'The description that you provide for your organization Config Custom Policy rule.',
          }),
      )
      .exactOptional(),
    OrganizationConfigRuleTriggerTypes: z
      .intersection(
        OrganizationConfigRuleTriggerTypeNoSNsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of notification that initiates Config to run an evaluation for a rule. For Config Custom Policy rules, Config supports change-initiated notification types:</p> <ul> <li> <p> <code>ConfigurationItemChangeNotification</code> - Initiates an evaluation when Config delivers a configuration item as a result of a resource change.</p> </li> <li> <p> <code>OversizedConfigurationItemChangeNotification</code> - Initiates an evaluation when Config delivers an oversized configuration item. Config may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    InputParameters: z
      .intersection(
        StringWithCharLimit2048Schema,
        z
          .any()
          .meta({
            description:
              'A string, in JSON format, that is passed to your organization Config Custom Policy rule.',
          }),
      )
      .exactOptional(),
    MaximumExecutionFrequency: z
      .intersection(
        MaximumExecutionFrequencySchema,
        z
          .any()
          .meta({
            description:
              'The maximum frequency with which Config runs evaluations for a rule. Your Config Custom Policy rule is triggered when Config delivers the configuration snapshot. For more information, see <a>ConfigSnapshotDeliveryProperties</a>.',
          }),
      )
      .exactOptional(),
    ResourceTypesScope: z
      .intersection(
        ResourceTypesScopeSchema,
        z
          .any()
          .meta({
            description: 'The type of the Amazon Web Services resource that was evaluated.',
          }),
      )
      .exactOptional(),
    ResourceIdScope: z
      .intersection(
        StringWithCharLimit768Schema,
        z
          .any()
          .meta({ description: 'The ID of the Amazon Web Services resource that was evaluated.' }),
      )
      .exactOptional(),
    TagKeyScope: z
      .intersection(
        StringWithCharLimit128Schema,
        z
          .any()
          .meta({
            description:
              'One part of a key-value pair that make up a tag. A key is a general label that acts like a category for more specific tag values.',
          }),
      )
      .exactOptional(),
    TagValueScope: z
      .intersection(
        StringWithCharLimit256Schema,
        z
          .any()
          .meta({
            description:
              'The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a tag category (key).',
          }),
      )
      .exactOptional(),
    PolicyRuntime: z.intersection(
      PolicyRuntimeSchema,
      z
        .any()
        .meta({
          description:
            'The runtime system for your organization Config Custom Policy rules. Guard is a policy-as-code language that allows you to write policies that are enforced by Config Custom Policy rules. For more information about Guard, see the <a href="https://github.com/aws-cloudformation/cloudformation-guard">Guard GitHub Repository</a>.',
        }),
    ),
    PolicyText: z.intersection(
      PolicyTextSchema,
      z
        .any()
        .meta({
          description:
            'The policy definition containing the logic for your organization Config Custom Policy rule.',
        }),
    ),
    DebugLogDeliveryAccounts: z
      .intersection(
        DebugLogDeliveryAccountsSchema,
        z
          .any()
          .meta({
            description:
              'A list of accounts that you can enable debug logging for your organization Config Custom Policy rule. List is null when debug logging is enabled for all accounts.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An object that specifies metadata for your organization's Config Custom Policy rule. The metadata includes the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata, such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that initiate Config to evaluate Amazon Web Services resources against a rule.",
  })

export type OrganizationCustomPolicyRuleMetadata = z.infer<
  typeof OrganizationCustomPolicyRuleMetadataSchema
>

export const PutOrganizationConfigRuleRequestSchema = z.object({
  OrganizationConfigRuleName: z.intersection(
    OrganizationConfigRuleNameSchema,
    z.any().meta({ description: 'The name that you assign to an organization Config rule.' }),
  ),
  OrganizationManagedRuleMetadata: z
    .intersection(
      OrganizationManagedRuleMetadataSchema,
      z
        .any()
        .meta({
          description:
            'An <code>OrganizationManagedRuleMetadata</code> object. This object specifies organization managed rule metadata such as resource type and ID of Amazon Web Services resource along with the rule identifier. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
        }),
    )
    .exactOptional(),
  OrganizationCustomRuleMetadata: z
    .intersection(
      OrganizationCustomRuleMetadataSchema,
      z
        .any()
        .meta({
          description:
            'An <code>OrganizationCustomRuleMetadata</code> object. This object specifies organization custom rule metadata such as resource type, resource ID of Amazon Web Services resource, Lambda function ARN, and organization trigger types that trigger Config to evaluate your Amazon Web Services resources against a rule. It also provides the frequency with which you want Config to run evaluations for the rule if the trigger type is periodic.',
        }),
    )
    .exactOptional(),
  ExcludedAccounts: z
    .intersection(
      ExcludedAccountsSchema,
      z
        .any()
        .meta({
          description:
            'A comma-separated list of accounts that you want to exclude from an organization Config rule.',
        }),
    )
    .exactOptional(),
  OrganizationCustomPolicyRuleMetadata: z
    .intersection(
      OrganizationCustomPolicyRuleMetadataSchema,
      z
        .any()
        .meta({
          description:
            "An <code>OrganizationCustomPolicyRuleMetadata</code> object. This object specifies metadata for your organization's Config Custom Policy rule. The metadata includes the runtime system in use, which accounts have debug logging enabled, and other custom rule metadata, such as resource type, resource ID of Amazon Web Services resource, and organization trigger types that initiate Config to evaluate Amazon Web Services resources against a rule.",
        }),
    )
    .exactOptional(),
})

export type PutOrganizationConfigRuleRequest = z.infer<
  typeof PutOrganizationConfigRuleRequestSchema
>

export const MaxNumberOfOrganizationConfigRulesExceededExceptionSchema = z.any()

export type MaxNumberOfOrganizationConfigRulesExceededException = z.infer<
  typeof MaxNumberOfOrganizationConfigRulesExceededExceptionSchema
>

export const PutOrganizationConformancePackResponseSchema = z.object({
  OrganizationConformancePackArn: z
    .intersection(
      StringWithCharLimit256Schema,
      z.any().meta({ description: 'ARN of the organization conformance pack.' }),
    )
    .exactOptional(),
})

export type PutOrganizationConformancePackResponse = z.infer<
  typeof PutOrganizationConformancePackResponseSchema
>

export const PutOrganizationConformancePackRequestSchema = z.object({
  OrganizationConformancePackName: z.intersection(
    OrganizationConformancePackNameSchema,
    z.any().meta({ description: 'Name of the organization conformance pack you want to create.' }),
  ),
  TemplateS3Uri: z
    .intersection(
      TemplateS3UriSchema,
      z
        .any()
        .meta({
          description:
            '<p>Location of file containing the template body. The uri must point to the conformance pack template (max size: 300 KB).</p> <note> <p>You must have access to read Amazon S3 bucket.</p> </note>',
        }),
    )
    .exactOptional(),
  TemplateBody: z
    .intersection(
      TemplateBodySchema,
      z
        .any()
        .meta({
          description:
            'A string containing full conformance pack template body. Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes.',
        }),
    )
    .exactOptional(),
  DeliveryS3Bucket: z
    .intersection(
      DeliveryS3BucketSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the Amazon S3 bucket where Config stores conformance pack templates.</p> <note> <p>This field is optional. If used, it must be prefixed with <code>awsconfigconforms</code>.</p> </note>',
        }),
    )
    .exactOptional(),
  DeliveryS3KeyPrefix: z
    .intersection(
      DeliveryS3KeyPrefixSchema,
      z
        .any()
        .meta({
          description:
            '<p>The prefix for the Amazon S3 bucket.</p> <note> <p>This field is optional.</p> </note>',
        }),
    )
    .exactOptional(),
  ConformancePackInputParameters: z
    .intersection(
      ConformancePackInputParametersSchema,
      z
        .any()
        .meta({ description: 'A list of <code>ConformancePackInputParameter</code> objects.' }),
    )
    .exactOptional(),
  ExcludedAccounts: z
    .intersection(
      ExcludedAccountsSchema,
      z
        .any()
        .meta({
          description:
            'A list of Amazon Web Services accounts to be excluded from an organization conformance pack while deploying a conformance pack.',
        }),
    )
    .exactOptional(),
})

export type PutOrganizationConformancePackRequest = z.infer<
  typeof PutOrganizationConformancePackRequestSchema
>

export const MaxNumberOfOrganizationConformancePacksExceededExceptionSchema = z.any()

export type MaxNumberOfOrganizationConformancePacksExceededException = z.infer<
  typeof MaxNumberOfOrganizationConformancePacksExceededExceptionSchema
>

export const OrganizationConformancePackTemplateValidationExceptionSchema = z.any()

export type OrganizationConformancePackTemplateValidationException = z.infer<
  typeof OrganizationConformancePackTemplateValidationExceptionSchema
>

export const FailedRemediationBatchSchema = z
  .object({
    FailureMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Returns a failure message. For example, the resource is already compliant.',
          }),
      )
      .exactOptional(),
    FailedItems: z
      .intersection(
        RemediationConfigurationsSchema,
        z.any().meta({ description: 'Returns remediation configurations of the failed items.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List of each of the failed remediations with specific reasons.' })

export type FailedRemediationBatch = z.infer<typeof FailedRemediationBatchSchema>

export const FailedRemediationBatchesSchema = z.array(FailedRemediationBatchSchema)

export type FailedRemediationBatches = z.infer<typeof FailedRemediationBatchesSchema>

export const PutRemediationConfigurationsResponseSchema = z.object({
  FailedBatches: z
    .intersection(
      FailedRemediationBatchesSchema,
      z.any().meta({ description: 'Returns a list of failed remediation batch objects.' }),
    )
    .exactOptional(),
})

export type PutRemediationConfigurationsResponse = z.infer<
  typeof PutRemediationConfigurationsResponseSchema
>

export const PutRemediationConfigurationsRequestSchema = z.object({
  RemediationConfigurations: z.intersection(
    RemediationConfigurationsSchema,
    z.any().meta({ description: 'A list of remediation configuration objects.' }),
  ),
})

export type PutRemediationConfigurationsRequest = z.infer<
  typeof PutRemediationConfigurationsRequestSchema
>

export const FailedRemediationExceptionBatchSchema = z
  .object({
    FailureMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Returns a failure message. For example, the auto-remediation has failed.',
          }),
      )
      .exactOptional(),
    FailedItems: z
      .intersection(
        RemediationExceptionsSchema,
        z
          .any()
          .meta({
            description: 'Returns remediation exception resource key object of the failed items.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List of each of the failed remediation exceptions with specific reasons.' })

export type FailedRemediationExceptionBatch = z.infer<typeof FailedRemediationExceptionBatchSchema>

export const FailedRemediationExceptionBatchesSchema = z.array(
  FailedRemediationExceptionBatchSchema,
)

export type FailedRemediationExceptionBatches = z.infer<
  typeof FailedRemediationExceptionBatchesSchema
>

export const PutRemediationExceptionsResponseSchema = z.object({
  FailedBatches: z
    .intersection(
      FailedRemediationExceptionBatchesSchema,
      z
        .any()
        .meta({
          description:
            'Returns a list of failed remediation exceptions batch objects. Each object in the batch consists of a list of failed items and failure messages.',
        }),
    )
    .exactOptional(),
})

export type PutRemediationExceptionsResponse = z.infer<
  typeof PutRemediationExceptionsResponseSchema
>

export const PutRemediationExceptionsRequestSchema = z.object({
  ConfigRuleName: z.intersection(
    ConfigRuleNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the Config rule for which you want to create remediation exception.',
      }),
  ),
  ResourceKeys: z.intersection(
    RemediationExceptionResourceKeysSchema,
    z
      .any()
      .meta({
        description:
          'An exception list of resource exception keys to be processed with the current request. Config adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource keys. ',
      }),
  ),
  Message: z
    .intersection(
      StringWithCharLimit1024Schema,
      z.any().meta({ description: 'The message contains an explanation of the exception.' }),
    )
    .exactOptional(),
  ExpirationTime: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({ description: 'The exception is automatically deleted after the expiration date.' }),
    )
    .exactOptional(),
})

export type PutRemediationExceptionsRequest = z.infer<typeof PutRemediationExceptionsRequestSchema>

export const SchemaVersionIdSchema = z
  .string()
  .regex(/[A-Za-z0-9-]+/)
  .min(1)
  .max(128)

export type SchemaVersionId = z.infer<typeof SchemaVersionIdSchema>

export const PutResourceConfigRequestSchema = z.object({
  ResourceType: z.intersection(
    ResourceTypeStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The type of the resource. The custom resource type must be registered with CloudFormation. </p> <note> <p>You cannot use the organization names “amzn”, “amazon”, “alexa”, “custom” with custom resource types. It is the first part of the ResourceType up to the first ::.</p> </note>',
      }),
  ),
  SchemaVersionId: z.intersection(
    SchemaVersionIdSchema,
    z
      .any()
      .meta({
        description: 'Version of the schema registered for the ResourceType in CloudFormation.',
      }),
  ),
  ResourceId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'Unique identifier of the resource.' }),
  ),
  ResourceName: z
    .intersection(ResourceNameSchema, z.any().meta({ description: 'Name of the resource.' }))
    .exactOptional(),
  Configuration: z.intersection(
    ConfigurationSchema,
    z
      .any()
      .meta({
        description:
          '<p>The configuration object of the resource in valid JSON format. It must match the schema registered with CloudFormation.</p> <note> <p>The configuration JSON must not exceed 64 KB.</p> </note>',
      }),
  ),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Tags associated with the resource.</p> <note> <p>This field is not to be confused with the Amazon Web Services-wide tag feature for Amazon Web Services resources. Tags for <code>PutResourceConfig</code> are tags that you supply for the configuration items of your custom resources.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type PutResourceConfigRequest = z.infer<typeof PutResourceConfigRequestSchema>

export const MaxActiveResourcesExceededExceptionSchema = z.any()

export type MaxActiveResourcesExceededException = z.infer<
  typeof MaxActiveResourcesExceededExceptionSchema
>

export const PutRetentionConfigurationResponseSchema = z.object({
  RetentionConfiguration: z
    .intersection(
      RetentionConfigurationSchema,
      z.any().meta({ description: 'Returns a retention configuration object.' }),
    )
    .exactOptional(),
})

export type PutRetentionConfigurationResponse = z.infer<
  typeof PutRetentionConfigurationResponseSchema
>

export const PutRetentionConfigurationRequestSchema = z.object({
  RetentionPeriodInDays: z.intersection(
    RetentionPeriodInDaysSchema,
    z
      .any()
      .meta({
        description:
          '<p>Number of days Config stores your historical information.</p> <note> <p>Currently, only applicable to the configuration item history.</p> </note>',
      }),
  ),
})

export type PutRetentionConfigurationRequest = z.infer<
  typeof PutRetentionConfigurationRequestSchema
>

export const MaxNumberOfRetentionConfigurationsExceededExceptionSchema = z.any()

export type MaxNumberOfRetentionConfigurationsExceededException = z.infer<
  typeof MaxNumberOfRetentionConfigurationsExceededExceptionSchema
>

export const PutStoredQueryResponseSchema = z.object({
  QueryArn: z
    .intersection(
      QueryArnSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Resource Name (ARN) of the query. For example, arn:partition:service:region:account-id:resource-type/resource-name/resource-id.',
        }),
    )
    .exactOptional(),
})

export type PutStoredQueryResponse = z.infer<typeof PutStoredQueryResponseSchema>

export const PutStoredQueryRequestSchema = z.object({
  StoredQuery: z.intersection(
    StoredQuerySchema,
    z
      .any()
      .meta({
        description:
          '<p>A list of <code>StoredQuery</code> objects. The mandatory fields are <code>QueryName</code> and <code>Expression</code>.</p> <note> <p>When you are creating a query, you must provide a query name and an expression. When you are updating a query, you must provide a query name but updating the description is optional.</p> </note>',
      }),
  ),
  Tags: z
    .intersection(
      TagsListSchema,
      z.any().meta({ description: 'A list of <code>Tags</code> object.' }),
    )
    .exactOptional(),
})

export type PutStoredQueryRequest = z.infer<typeof PutStoredQueryRequestSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const ResourceConcurrentModificationExceptionSchema = z.any()

export type ResourceConcurrentModificationException = z.infer<
  typeof ResourceConcurrentModificationExceptionSchema
>

export const ResultsSchema = z.array(StringSchema)

export type Results = z.infer<typeof ResultsSchema>

export const FieldNameSchema = z.string()

export type FieldName = z.infer<typeof FieldNameSchema>

export const FieldInfoSchema = z
  .object({
    Name: z
      .intersection(FieldNameSchema, z.any().meta({ description: 'Name of the field.' }))
      .exactOptional(),
  })
  .meta({ description: 'Details about the fields such as name of the field.' })

export type FieldInfo = z.infer<typeof FieldInfoSchema>

export const FieldInfoListSchema = z.array(FieldInfoSchema)

export type FieldInfoList = z.infer<typeof FieldInfoListSchema>

export const QueryInfoSchema = z
  .object({
    SelectFields: z
      .intersection(
        FieldInfoListSchema,
        z.any().meta({ description: 'Returns a <code>FieldInfo</code> object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the query.' })

export type QueryInfo = z.infer<typeof QueryInfoSchema>

export const SelectAggregateResourceConfigResponseSchema = z.object({
  Results: z
    .intersection(
      ResultsSchema,
      z.any().meta({ description: 'Returns the results for the SQL query.' }),
    )
    .exactOptional(),
  QueryInfo: QueryInfoSchema.exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string returned in a previous request that you use to request the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type SelectAggregateResourceConfigResponse = z.infer<
  typeof SelectAggregateResourceConfigResponseSchema
>

export const ExpressionSchema = z.string().min(1).max(4096)

export type Expression = z.infer<typeof ExpressionSchema>

export const SelectAggregateResourceConfigRequestSchema = z.object({
  Expression: z.intersection(
    ExpressionSchema,
    z.any().meta({ description: 'The SQL query SELECT command. ' }),
  ),
  ConfigurationAggregatorName: z.intersection(
    ConfigurationAggregatorNameSchema,
    z.any().meta({ description: 'The name of the configuration aggregator.' }),
  ),
  Limit: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of query results returned on each page. ' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      LimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of query results returned on each page. Config also allows the Limit request parameter.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string returned in a previous request that you use to request the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type SelectAggregateResourceConfigRequest = z.infer<
  typeof SelectAggregateResourceConfigRequestSchema
>

export const InvalidExpressionExceptionSchema = z.any()

export type InvalidExpressionException = z.infer<typeof InvalidExpressionExceptionSchema>

export const SelectResourceConfigResponseSchema = z.object({
  Results: z
    .intersection(
      ResultsSchema,
      z.any().meta({ description: 'Returns the results for the SQL query.' }),
    )
    .exactOptional(),
  QueryInfo: z
    .intersection(
      QueryInfoSchema,
      z.any().meta({ description: 'Returns the <code>QueryInfo</code> object.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type SelectResourceConfigResponse = z.infer<typeof SelectResourceConfigResponseSchema>

export const SelectResourceConfigRequestSchema = z.object({
  Expression: z.intersection(
    ExpressionSchema,
    z.any().meta({ description: 'The SQL query <code>SELECT</code> command.' }),
  ),
  Limit: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of query results returned on each page. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> string returned in a previous request that you use to request the next page of results in a paginated response. ',
        }),
    )
    .exactOptional(),
})

export type SelectResourceConfigRequest = z.infer<typeof SelectResourceConfigRequestSchema>

export const StartConfigRulesEvaluationResponseSchema = z
  .object({})
  .meta({ description: 'The output when you start the evaluation for the specified Config rule.' })

export type StartConfigRulesEvaluationResponse = z.infer<
  typeof StartConfigRulesEvaluationResponseSchema
>

export const ReevaluateConfigRuleNamesSchema = z.array(ConfigRuleNameSchema).min(1).max(25)

export type ReevaluateConfigRuleNames = z.infer<typeof ReevaluateConfigRuleNamesSchema>

export const StartConfigRulesEvaluationRequestSchema = z
  .object({
    ConfigRuleNames: z
      .intersection(
        ReevaluateConfigRuleNamesSchema,
        z
          .any()
          .meta({
            description: 'The list of names of Config rules that you want to run evaluations for.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type StartConfigRulesEvaluationRequest = z.infer<
  typeof StartConfigRulesEvaluationRequestSchema
>

export const StartConfigurationRecorderRequestSchema = z
  .object({
    ConfigurationRecorderName: z.intersection(
      RecorderNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the recorder object that records each configuration change made to the resources.',
        }),
    ),
  })
  .meta({ description: 'The input for the <a>StartConfigurationRecorder</a> action.' })

export type StartConfigurationRecorderRequest = z.infer<
  typeof StartConfigurationRecorderRequestSchema
>

export const NoAvailableDeliveryChannelExceptionSchema = z.any()

export type NoAvailableDeliveryChannelException = z.infer<
  typeof NoAvailableDeliveryChannelExceptionSchema
>

export const StartRemediationExecutionResponseSchema = z.object({
  FailureMessage: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'Returns a failure message. For example, the resource is already compliant.',
        }),
    )
    .exactOptional(),
  FailedItems: z
    .intersection(
      ResourceKeysSchema,
      z
        .any()
        .meta({
          description:
            'For resources that have failed to start execution, the API returns a resource key object.',
        }),
    )
    .exactOptional(),
})

export type StartRemediationExecutionResponse = z.infer<
  typeof StartRemediationExecutionResponseSchema
>

export const StartRemediationExecutionRequestSchema = z.object({
  ConfigRuleName: z.intersection(
    ConfigRuleNameSchema,
    z
      .any()
      .meta({
        description:
          'The list of names of Config rules that you want to run remediation execution for.',
      }),
  ),
  ResourceKeys: z.intersection(
    ResourceKeysSchema,
    z
      .any()
      .meta({
        description:
          'A list of resource keys to be processed with the current request. Each element in the list consists of the resource type and resource ID. ',
      }),
  ),
})

export type StartRemediationExecutionRequest = z.infer<
  typeof StartRemediationExecutionRequestSchema
>

export const StartResourceEvaluationResponseSchema = z.object({
  ResourceEvaluationId: z
    .intersection(
      ResourceEvaluationIdSchema,
      z
        .any()
        .meta({
          description: 'A unique ResourceEvaluationId that is associated with a single execution.',
        }),
    )
    .exactOptional(),
})

export type StartResourceEvaluationResponse = z.infer<typeof StartResourceEvaluationResponseSchema>

export const EvaluationTimeoutSchema = z.int().min(0).max(3600)

export type EvaluationTimeout = z.infer<typeof EvaluationTimeoutSchema>

export const ClientTokenSchema = z.string().min(64).max(256)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const StartResourceEvaluationRequestSchema = z.object({
  ResourceDetails: z.intersection(
    ResourceDetailsSchema,
    z.any().meta({ description: 'Returns a <code>ResourceDetails</code> object.' }),
  ),
  EvaluationContext: z
    .intersection(
      EvaluationContextSchema,
      z.any().meta({ description: 'Returns an <code>EvaluationContext</code> object.' }),
    )
    .exactOptional(),
  EvaluationMode: z.intersection(
    EvaluationModeSchema,
    z
      .any()
      .meta({
        description:
          'The mode of an evaluation. The valid values for this API are <code>DETECTIVE</code> and <code>PROACTIVE</code>.',
      }),
  ),
  EvaluationTimeout: z
    .intersection(
      EvaluationTimeoutSchema,
      z
        .any()
        .meta({
          description:
            'The timeout for an evaluation. The default is 900 seconds. You cannot specify a number greater than 3600. If you specify 0, Config uses the default.',
        }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>A client token is a unique, case-sensitive string of up to 64 ASCII characters. To make an idempotent API request using one of these actions, specify a client token in the request.</p> <note> <p>Avoid reusing the same client token for other API requests. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, other than the Region or Availability Zone, the retry fails with an IdempotentParameterMismatch error.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type StartResourceEvaluationRequest = z.infer<typeof StartResourceEvaluationRequestSchema>

export const IdempotentParameterMismatchSchema = z.any()

export type IdempotentParameterMismatch = z.infer<typeof IdempotentParameterMismatchSchema>

export const StopConfigurationRecorderRequestSchema = z
  .object({
    ConfigurationRecorderName: z.intersection(
      RecorderNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the recorder object that records each configuration change made to the resources.',
        }),
    ),
  })
  .meta({ description: 'The input for the <a>StopConfigurationRecorder</a> action.' })

export type StopConfigurationRecorderRequest = z.infer<
  typeof StopConfigurationRecorderRequestSchema
>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the supported resources are <code>ConfigRule</code>, <code>ConfigurationAggregator</code> and <code>AggregatorAuthorization</code>.',
      }),
  ),
  Tags: z.intersection(TagListSchema, z.any().meta({ description: 'An array of tag object.' })),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the supported resources are <code>ConfigRule</code>, <code>ConfigurationAggregator</code> and <code>AggregatorAuthorization</code>.',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The keys of the tags to be removed.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const NameSchema = z.string()

export type Name = z.infer<typeof NameSchema>

export const SupplementaryConfigurationNameSchema = z.string()

export type SupplementaryConfigurationName = z.infer<typeof SupplementaryConfigurationNameSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfigHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.BatchGetAggregateResourceConfig'),
    }),
    json: BatchGetAggregateResourceConfigRequestSchema,
    response: BatchGetAggregateResourceConfigResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceBatchGetResourceConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.BatchGetResourceConfig'),
  }),
  json: BatchGetResourceConfigRequestSchema,
  response: BatchGetResourceConfigResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceDeleteAggregationAuthorizationHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DeleteAggregationAuthorization'),
    }),
    json: DeleteAggregationAuthorizationRequestSchema,
  },
)

export const postXAmzTargetStarlingDoveServiceDeleteConfigRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DeleteConfigRule'),
  }),
  json: DeleteConfigRuleRequestSchema,
})

export const postXAmzTargetStarlingDoveServiceDeleteConfigurationAggregatorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DeleteConfigurationAggregator'),
  }),
  json: DeleteConfigurationAggregatorRequestSchema,
})

export const postXAmzTargetStarlingDoveServiceDeleteConfigurationRecorderHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DeleteConfigurationRecorder'),
  }),
  json: DeleteConfigurationRecorderRequestSchema,
})

export const postXAmzTargetStarlingDoveServiceDeleteConformancePackHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DeleteConformancePack'),
  }),
  json: DeleteConformancePackRequestSchema,
})

export const postXAmzTargetStarlingDoveServiceDeleteDeliveryChannelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DeleteDeliveryChannel'),
  }),
  json: DeleteDeliveryChannelRequestSchema,
})

export const postXAmzTargetStarlingDoveServiceDeleteEvaluationResultsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DeleteEvaluationResults'),
  }),
  json: DeleteEvaluationResultsRequestSchema,
  response: DeleteEvaluationResultsResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DeleteOrganizationConfigRule'),
  }),
  json: DeleteOrganizationConfigRuleRequestSchema,
})

export const postXAmzTargetStarlingDoveServiceDeleteOrganizationConformancePackHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DeleteOrganizationConformancePack'),
    }),
    json: DeleteOrganizationConformancePackRequestSchema,
  })

export const postXAmzTargetStarlingDoveServiceDeletePendingAggregationRequestHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DeletePendingAggregationRequest'),
    }),
    json: DeletePendingAggregationRequestRequestSchema,
  })

export const postXAmzTargetStarlingDoveServiceDeleteRemediationConfigurationHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DeleteRemediationConfiguration'),
    }),
    json: DeleteRemediationConfigurationRequestSchema,
    response: DeleteRemediationConfigurationResponseSchema,
  },
)

export const postXAmzTargetStarlingDoveServiceDeleteRemediationExceptionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DeleteRemediationExceptions'),
  }),
  json: DeleteRemediationExceptionsRequestSchema,
  response: DeleteRemediationExceptionsResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceDeleteResourceConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DeleteResourceConfig'),
  }),
  json: DeleteResourceConfigRequestSchema,
})

export const postXAmzTargetStarlingDoveServiceDeleteRetentionConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DeleteRetentionConfiguration'),
  }),
  json: DeleteRetentionConfigurationRequestSchema,
})

export const postXAmzTargetStarlingDoveServiceDeleteStoredQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DeleteStoredQuery'),
  }),
  json: DeleteStoredQueryRequestSchema,
  response: DeleteStoredQueryResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceDeliverConfigSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DeliverConfigSnapshot'),
  }),
  json: DeliverConfigSnapshotRequestSchema,
  response: DeliverConfigSnapshotResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRulesHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeAggregateComplianceByConfigRules'),
    }),
    json: DescribeAggregateComplianceByConfigRulesRequestSchema,
    response: DescribeAggregateComplianceByConfigRulesResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacksHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'StarlingDoveService.DescribeAggregateComplianceByConformancePacks',
      ),
    }),
    json: DescribeAggregateComplianceByConformancePacksRequestSchema,
    response: DescribeAggregateComplianceByConformancePacksResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeAggregationAuthorizations'),
    }),
    json: DescribeAggregationAuthorizationsRequestSchema,
    response: DescribeAggregationAuthorizationsResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceDescribeComplianceByConfigRuleHandler = defineHandler(
  {
    query: z.object({ NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeComplianceByConfigRule'),
    }),
    json: DescribeComplianceByConfigRuleRequestSchema,
    response: DescribeComplianceByConfigRuleResponseSchema,
  },
)

export const postXAmzTargetStarlingDoveServiceDescribeComplianceByResourceHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DescribeComplianceByResource'),
  }),
  json: DescribeComplianceByResourceRequestSchema,
  response: DescribeComplianceByResourceResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeConfigRuleEvaluationStatus'),
    }),
    json: DescribeConfigRuleEvaluationStatusRequestSchema,
    response: DescribeConfigRuleEvaluationStatusResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceDescribeConfigRulesHandler = defineHandler({
  query: z.object({ NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DescribeConfigRules'),
  }),
  json: DescribeConfigRulesRequestSchema,
  response: DescribeConfigRulesResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatusHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus'),
    }),
    json: DescribeConfigurationAggregatorSourcesStatusRequestSchema,
    response: DescribeConfigurationAggregatorSourcesStatusResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorsHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeConfigurationAggregators'),
    }),
    json: DescribeConfigurationAggregatorsRequestSchema,
    response: DescribeConfigurationAggregatorsResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeConfigurationRecorderStatus'),
    }),
    json: DescribeConfigurationRecorderStatusRequestSchema,
    response: DescribeConfigurationRecorderStatusResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceDescribeConfigurationRecordersHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeConfigurationRecorders'),
    }),
    json: DescribeConfigurationRecordersRequestSchema,
    response: DescribeConfigurationRecordersResponseSchema,
  },
)

export const postXAmzTargetStarlingDoveServiceDescribeConformancePackComplianceHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeConformancePackCompliance'),
    }),
    json: DescribeConformancePackComplianceRequestSchema,
    response: DescribeConformancePackComplianceResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceDescribeConformancePackStatusHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DescribeConformancePackStatus'),
  }),
  json: DescribeConformancePackStatusRequestSchema,
  response: DescribeConformancePackStatusResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceDescribeConformancePacksHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DescribeConformancePacks'),
  }),
  json: DescribeConformancePacksRequestSchema,
  response: DescribeConformancePacksResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DescribeDeliveryChannelStatus'),
  }),
  json: DescribeDeliveryChannelStatusRequestSchema,
  response: DescribeDeliveryChannelStatusResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceDescribeDeliveryChannelsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DescribeDeliveryChannels'),
  }),
  json: DescribeDeliveryChannelsRequestSchema,
  response: DescribeDeliveryChannelsResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatusesHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeOrganizationConfigRuleStatuses'),
    }),
    json: DescribeOrganizationConfigRuleStatusesRequestSchema,
    response: DescribeOrganizationConfigRuleStatusesResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRulesHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeOrganizationConfigRules'),
    }),
    json: DescribeOrganizationConfigRulesRequestSchema,
    response: DescribeOrganizationConfigRulesResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeOrganizationConformancePackStatuses'),
    }),
    json: DescribeOrganizationConformancePackStatusesRequestSchema,
    response: DescribeOrganizationConformancePackStatusesResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeOrganizationConformancePacks'),
    }),
    json: DescribeOrganizationConformancePacksRequestSchema,
    response: DescribeOrganizationConformancePacksResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribePendingAggregationRequests'),
    }),
    json: DescribePendingAggregationRequestsRequestSchema,
    response: DescribePendingAggregationRequestsResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceDescribeRemediationConfigurationsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeRemediationConfigurations'),
    }),
    json: DescribeRemediationConfigurationsRequestSchema,
    response: DescribeRemediationConfigurationsResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceDescribeRemediationExceptionsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.DescribeRemediationExceptions'),
  }),
  json: DescribeRemediationExceptionsRequestSchema,
  response: DescribeRemediationExceptionsResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeRemediationExecutionStatus'),
    }),
    json: DescribeRemediationExecutionStatusRequestSchema,
    response: DescribeRemediationExecutionStatusResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceDescribeRetentionConfigurationsHandler =
  defineHandler({
    query: z.object({ NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeRetentionConfigurations'),
    }),
    json: DescribeRetentionConfigurationsRequestSchema,
    response: DescribeRetentionConfigurationsResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRuleHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetAggregateComplianceDetailsByConfigRule'),
    }),
    json: GetAggregateComplianceDetailsByConfigRuleRequestSchema,
    response: GetAggregateComplianceDetailsByConfigRuleResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummaryHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetAggregateConfigRuleComplianceSummary'),
    }),
    json: GetAggregateConfigRuleComplianceSummaryRequestSchema,
    response: GetAggregateConfigRuleComplianceSummaryResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummaryHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetAggregateConformancePackComplianceSummary'),
    }),
    json: GetAggregateConformancePackComplianceSummaryRequestSchema,
    response: GetAggregateConformancePackComplianceSummaryResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCountsHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetAggregateDiscoveredResourceCounts'),
    }),
    json: GetAggregateDiscoveredResourceCountsRequestSchema,
    response: GetAggregateDiscoveredResourceCountsResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceGetAggregateResourceConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.GetAggregateResourceConfig'),
  }),
  json: GetAggregateResourceConfigRequestSchema,
  response: GetAggregateResourceConfigResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRuleHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetComplianceDetailsByConfigRule'),
    }),
    json: GetComplianceDetailsByConfigRuleRequestSchema,
    response: GetComplianceDetailsByConfigRuleResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceGetComplianceDetailsByResourceHandler = defineHandler(
  {
    query: z.object({ NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetComplianceDetailsByResource'),
    }),
    json: GetComplianceDetailsByResourceRequestSchema,
    response: GetComplianceDetailsByResourceResponseSchema,
  },
)

export const postXAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRuleHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetComplianceSummaryByConfigRule'),
    }),
    response: GetComplianceSummaryByConfigRuleResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceTypeHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetComplianceSummaryByResourceType'),
    }),
    json: GetComplianceSummaryByResourceTypeRequestSchema,
    response: GetComplianceSummaryByResourceTypeResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceGetConformancePackComplianceDetailsHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetConformancePackComplianceDetails'),
    }),
    json: GetConformancePackComplianceDetailsRequestSchema,
    response: GetConformancePackComplianceDetailsResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetConformancePackComplianceSummary'),
    }),
    json: GetConformancePackComplianceSummaryRequestSchema,
    response: GetConformancePackComplianceSummaryResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceGetCustomRulePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.GetCustomRulePolicy'),
  }),
  json: GetCustomRulePolicyRequestSchema,
  response: GetCustomRulePolicyResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceGetDiscoveredResourceCountsHandler = defineHandler({
  query: z.object({ limit: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.GetDiscoveredResourceCounts'),
  }),
  json: GetDiscoveredResourceCountsRequestSchema,
  response: GetDiscoveredResourceCountsResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetOrganizationConfigRuleDetailedStatus'),
    }),
    json: GetOrganizationConfigRuleDetailedStatusRequestSchema,
    response: GetOrganizationConfigRuleDetailedStatusResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatusHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetOrganizationConformancePackDetailedStatus'),
    }),
    json: GetOrganizationConformancePackDetailedStatusRequestSchema,
    response: GetOrganizationConformancePackDetailedStatusResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicyHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetOrganizationCustomRulePolicy'),
    }),
    json: GetOrganizationCustomRulePolicyRequestSchema,
    response: GetOrganizationCustomRulePolicyResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceGetResourceConfigHistoryHandler = defineHandler({
  query: z.object({ limit: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.GetResourceConfigHistory'),
  }),
  json: GetResourceConfigHistoryRequestSchema,
  response: GetResourceConfigHistoryResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceGetResourceEvaluationSummaryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.GetResourceEvaluationSummary'),
  }),
  json: GetResourceEvaluationSummaryRequestSchema,
  response: GetResourceEvaluationSummaryResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceGetStoredQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.GetStoredQuery'),
  }),
  json: GetStoredQueryRequestSchema,
  response: GetStoredQueryResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceListAggregateDiscoveredResourcesHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.ListAggregateDiscoveredResources'),
    }),
    json: ListAggregateDiscoveredResourcesRequestSchema,
    response: ListAggregateDiscoveredResourcesResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceListConformancePackComplianceScoresHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.ListConformancePackComplianceScores'),
    }),
    json: ListConformancePackComplianceScoresRequestSchema,
    response: ListConformancePackComplianceScoresResponseSchema,
  })

export const postXAmzTargetStarlingDoveServiceListDiscoveredResourcesHandler = defineHandler({
  query: z.object({ limit: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.ListDiscoveredResources'),
  }),
  json: ListDiscoveredResourcesRequestSchema,
  response: ListDiscoveredResourcesResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceListResourceEvaluationsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.ListResourceEvaluations'),
  }),
  json: ListResourceEvaluationsRequestSchema,
  response: ListResourceEvaluationsResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceListStoredQueriesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.ListStoredQueries'),
  }),
  json: ListStoredQueriesRequestSchema,
  response: ListStoredQueriesResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceListTagsForResourceHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetStarlingDoveServicePutAggregationAuthorizationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.PutAggregationAuthorization'),
  }),
  json: PutAggregationAuthorizationRequestSchema,
  response: PutAggregationAuthorizationResponseSchema,
})

export const postXAmzTargetStarlingDoveServicePutConfigRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.PutConfigRule'),
  }),
  json: PutConfigRuleRequestSchema,
})

export const postXAmzTargetStarlingDoveServicePutConfigurationAggregatorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.PutConfigurationAggregator'),
  }),
  json: PutConfigurationAggregatorRequestSchema,
  response: PutConfigurationAggregatorResponseSchema,
})

export const postXAmzTargetStarlingDoveServicePutConfigurationRecorderHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.PutConfigurationRecorder'),
  }),
  json: PutConfigurationRecorderRequestSchema,
})

export const postXAmzTargetStarlingDoveServicePutConformancePackHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.PutConformancePack'),
  }),
  json: PutConformancePackRequestSchema,
  response: PutConformancePackResponseSchema,
})

export const postXAmzTargetStarlingDoveServicePutDeliveryChannelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.PutDeliveryChannel'),
  }),
  json: PutDeliveryChannelRequestSchema,
})

export const postXAmzTargetStarlingDoveServicePutEvaluationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.PutEvaluations'),
  }),
  json: PutEvaluationsRequestSchema,
  response: PutEvaluationsResponseSchema,
})

export const postXAmzTargetStarlingDoveServicePutExternalEvaluationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.PutExternalEvaluation'),
  }),
  json: PutExternalEvaluationRequestSchema,
  response: PutExternalEvaluationResponseSchema,
})

export const postXAmzTargetStarlingDoveServicePutOrganizationConfigRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.PutOrganizationConfigRule'),
  }),
  json: PutOrganizationConfigRuleRequestSchema,
  response: PutOrganizationConfigRuleResponseSchema,
})

export const postXAmzTargetStarlingDoveServicePutOrganizationConformancePackHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.PutOrganizationConformancePack'),
    }),
    json: PutOrganizationConformancePackRequestSchema,
    response: PutOrganizationConformancePackResponseSchema,
  },
)

export const postXAmzTargetStarlingDoveServicePutRemediationConfigurationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.PutRemediationConfigurations'),
  }),
  json: PutRemediationConfigurationsRequestSchema,
  response: PutRemediationConfigurationsResponseSchema,
})

export const postXAmzTargetStarlingDoveServicePutRemediationExceptionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.PutRemediationExceptions'),
  }),
  json: PutRemediationExceptionsRequestSchema,
  response: PutRemediationExceptionsResponseSchema,
})

export const postXAmzTargetStarlingDoveServicePutResourceConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.PutResourceConfig'),
  }),
  json: PutResourceConfigRequestSchema,
})

export const postXAmzTargetStarlingDoveServicePutRetentionConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.PutRetentionConfiguration'),
  }),
  json: PutRetentionConfigurationRequestSchema,
  response: PutRetentionConfigurationResponseSchema,
})

export const postXAmzTargetStarlingDoveServicePutStoredQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.PutStoredQuery'),
  }),
  json: PutStoredQueryRequestSchema,
  response: PutStoredQueryResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceSelectAggregateResourceConfigHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.SelectAggregateResourceConfig'),
  }),
  json: SelectAggregateResourceConfigRequestSchema,
  response: SelectAggregateResourceConfigResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceSelectResourceConfigHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.SelectResourceConfig'),
  }),
  json: SelectResourceConfigRequestSchema,
  response: SelectResourceConfigResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceStartConfigRulesEvaluationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.StartConfigRulesEvaluation'),
  }),
  json: StartConfigRulesEvaluationRequestSchema,
  response: StartConfigRulesEvaluationResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceStartConfigurationRecorderHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.StartConfigurationRecorder'),
  }),
  json: StartConfigurationRecorderRequestSchema,
})

export const postXAmzTargetStarlingDoveServiceStartRemediationExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.StartRemediationExecution'),
  }),
  json: StartRemediationExecutionRequestSchema,
  response: StartRemediationExecutionResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceStartResourceEvaluationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.StartResourceEvaluation'),
  }),
  json: StartResourceEvaluationRequestSchema,
  response: StartResourceEvaluationResponseSchema,
})

export const postXAmzTargetStarlingDoveServiceStopConfigurationRecorderHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.StopConfigurationRecorder'),
  }),
  json: StopConfigurationRecorderRequestSchema,
})

export const postXAmzTargetStarlingDoveServiceTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.TagResource'),
  }),
  json: TagResourceRequestSchema,
})

export const postXAmzTargetStarlingDoveServiceUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('StarlingDoveService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
})
