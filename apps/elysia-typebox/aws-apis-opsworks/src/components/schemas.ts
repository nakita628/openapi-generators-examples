import { t } from 'elysia'

export const StringSchema = t.String()

export const StringsSchema = t.Array(StringSchema)

export const AssignInstanceRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([StringSchema, t.Unknown()]),
    LayerIds: t.Intersect([StringsSchema, t.Unknown()]),
  },
  { title: 'AssignInstanceRequest' },
)

export const ValidationExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const AssignVolumeRequestSchema = t.Object(
  {
    VolumeId: t.Intersect([StringSchema, t.Unknown()]),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'AssignVolumeRequest' },
)

export const AssociateElasticIpRequestSchema = t.Object(
  {
    ElasticIp: t.Intersect([StringSchema, t.Unknown()]),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'AssociateElasticIpRequest' },
)

export const AttachElasticLoadBalancerRequestSchema = t.Object(
  {
    ElasticLoadBalancerName: t.Intersect([StringSchema, t.Unknown()]),
    LayerId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'AttachElasticLoadBalancerRequest' },
)

export const CloneStackResultSchema = t.Object(
  { StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>CloneStack</code> request.' },
)

export const StackAttributesSchema = t.Record(t.String(), StringSchema)

export const StackConfigurationManagerSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the configuration manager.' },
)

export const BooleanSchema = t.Boolean()

export const ChefConfigurationSchema = t.Object(
  {
    ManageBerkshelf: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    BerkshelfVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the Chef configuration.' },
)

export const SourceTypeSchema = t.UnionEnum(['git', 'svn', 'archive', 's3'], { default: undefined })

export const SourceSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SshKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Revision: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the information required to retrieve an app or cookbook from a repository. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Creating Apps</a> or <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingcookbook.html">Custom Recipes and Cookbooks</a>.',
  },
)

export const RootDeviceTypeSchema = t.UnionEnum(['ebs', 'instance-store'], { default: undefined })

export const CloneStackRequestSchema = t.Object(
  {
    SourceStackId: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([StackAttributesSchema, t.Unknown()])),
    ServiceRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    DefaultInstanceProfileArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultOs: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostnameTheme: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultAvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultSubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomJson: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConfigurationManager: t.Optional(t.Intersect([StackConfigurationManagerSchema, t.Unknown()])),
    ChefConfiguration: t.Optional(t.Intersect([ChefConfigurationSchema, t.Unknown()])),
    UseCustomCookbooks: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UseOpsworksSecurityGroups: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CustomCookbooksSource: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
    DefaultSshKeyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClonePermissions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CloneAppIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    DefaultRootDeviceType: t.Optional(t.Intersect([RootDeviceTypeSchema, t.Unknown()])),
    AgentVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CloneStackRequest' },
)

export const CreateAppResultSchema = t.Object(
  { AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>CreateApp</code> request.' },
)

export const DataSourceSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: "Describes an app's data source." },
)

export const DataSourcesSchema = t.Array(DataSourceSchema)

export const AppTypeSchema = t.UnionEnum(
  ['aws-flow-ruby', 'java', 'rails', 'php', 'nodejs', 'static', 'other'],
  { default: undefined },
)

export const SslConfigurationSchema = t.Object(
  {
    Certificate: t.Intersect([StringSchema, t.Unknown()]),
    PrivateKey: t.Intersect([StringSchema, t.Unknown()]),
    Chain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: "Describes an app's SSL configuration." },
)

export const AppAttributesSchema = t.Record(t.String(), StringSchema)

export const EnvironmentVariableSchema = t.Object(
  {
    Key: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
    Secure: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: "Represents an app's environment variable." },
)

export const EnvironmentVariablesSchema = t.Array(EnvironmentVariableSchema)

export const CreateAppRequestSchema = t.Object(
  {
    StackId: t.Intersect([StringSchema, t.Unknown()]),
    Shortname: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataSources: t.Optional(t.Intersect([DataSourcesSchema, t.Unknown()])),
    Type: t.Intersect([AppTypeSchema, t.Unknown()]),
    AppSource: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
    Domains: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    EnableSsl: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SslConfiguration: t.Optional(t.Intersect([SslConfigurationSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AppAttributesSchema, t.Unknown()])),
    Environment: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
  },
  { title: 'CreateAppRequest' },
)

export const CreateDeploymentResultSchema = t.Object(
  { DeploymentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>CreateDeployment</code> request.' },
)

export const DeploymentCommandNameSchema = t.UnionEnum(
  [
    'install_dependencies',
    'update_dependencies',
    'update_custom_cookbooks',
    'execute_recipes',
    'configure',
    'setup',
    'deploy',
    'rollback',
    'start',
    'stop',
    'restart',
    'undeploy',
  ],
  { default: undefined },
)

export const DeploymentCommandArgsSchema = t.Record(t.String(), StringsSchema)

export const DeploymentCommandSchema = t.Object(
  {
    Name: t.Intersect([DeploymentCommandNameSchema, t.Unknown()]),
    Args: t.Optional(t.Intersect([DeploymentCommandArgsSchema, t.Unknown()])),
  },
  { description: 'Used to specify a stack or deployment command.' },
)

export const CreateDeploymentRequestSchema = t.Object(
  {
    StackId: t.Intersect([StringSchema, t.Unknown()]),
    AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    LayerIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    Command: t.Intersect([DeploymentCommandSchema, t.Unknown()]),
    Comment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomJson: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateDeploymentRequest' },
)

export const CreateInstanceResultSchema = t.Object(
  { InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>CreateInstance</code> request.' },
)

export const AutoScalingTypeSchema = t.UnionEnum(['load', 'timer'], { default: undefined })

export const ArchitectureSchema = t.UnionEnum(['x86_64', 'i386'], { default: undefined })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const VolumeTypeSchema = t.UnionEnum(['gp2', 'io1', 'standard'], { default: undefined })

export const EbsBlockDeviceSchema = t.Object(
  {
    SnapshotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VolumeSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an Amazon EBS volume. This data type maps directly to the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EbsBlockDevice.html">EbsBlockDevice</a> data type.',
  },
)

export const BlockDeviceMappingSchema = t.Object(
  {
    DeviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NoDevice: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VirtualName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ebs: t.Optional(t.Intersect([EbsBlockDeviceSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a block device mapping. This data type maps directly to the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_BlockDeviceMapping.html">BlockDeviceMapping</a> data type. ',
  },
)

export const BlockDeviceMappingsSchema = t.Array(BlockDeviceMappingSchema)

export const CreateInstanceRequestSchema = t.Object(
  {
    StackId: t.Intersect([StringSchema, t.Unknown()]),
    LayerIds: t.Intersect([StringsSchema, t.Unknown()]),
    InstanceType: t.Intersect([StringSchema, t.Unknown()]),
    AutoScalingType: t.Optional(t.Intersect([AutoScalingTypeSchema, t.Unknown()])),
    Hostname: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Os: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AmiId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SshKeyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VirtualizationType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Architecture: t.Optional(t.Intersect([ArchitectureSchema, t.Unknown()])),
    RootDeviceType: t.Optional(t.Intersect([RootDeviceTypeSchema, t.Unknown()])),
    BlockDeviceMappings: t.Optional(t.Intersect([BlockDeviceMappingsSchema, t.Unknown()])),
    InstallUpdatesOnBoot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AgentVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tenancy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateInstanceRequest' },
)

export const CreateLayerResultSchema = t.Object(
  { LayerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>CreateLayer</code> request.' },
)

export const LayerTypeSchema = t.UnionEnum(
  [
    'aws-flow-ruby',
    'ecs-cluster',
    'java-app',
    'lb',
    'web',
    'php-app',
    'rails-app',
    'nodejs-app',
    'memcached',
    'db-master',
    'monitoring-master',
    'custom',
  ],
  { default: undefined },
)

export const LayerAttributesSchema = t.Record(t.String(), StringSchema)

export const CloudWatchLogsTimeZoneSchema = t.UnionEnum(['LOCAL', 'UTC'], {
  description:
    'The preferred time zone for logs streamed to CloudWatch Logs. Valid values are <code>LOCAL</code> and <code>UTC</code>, for Coordinated Universal Time.',
  default: undefined,
})

export const CloudWatchLogsInitialPositionSchema = t.UnionEnum(['start_of_file', 'end_of_file'], {
  description:
    "Specifies where to start to read data (start_of_file or end_of_file). The default is start_of_file. It's only used if there is no state persisted for that log stream.",
  default: undefined,
})

export const CloudWatchLogsEncodingSchema = t.UnionEnum(
  [
    'ascii',
    'big5',
    'big5hkscs',
    'cp037',
    'cp424',
    'cp437',
    'cp500',
    'cp720',
    'cp737',
    'cp775',
    'cp850',
    'cp852',
    'cp855',
    'cp856',
    'cp857',
    'cp858',
    'cp860',
    'cp861',
    'cp862',
    'cp863',
    'cp864',
    'cp865',
    'cp866',
    'cp869',
    'cp874',
    'cp875',
    'cp932',
    'cp949',
    'cp950',
    'cp1006',
    'cp1026',
    'cp1140',
    'cp1250',
    'cp1251',
    'cp1252',
    'cp1253',
    'cp1254',
    'cp1255',
    'cp1256',
    'cp1257',
    'cp1258',
    'euc_jp',
    'euc_jis_2004',
    'euc_jisx0213',
    'euc_kr',
    'gb2312',
    'gbk',
    'gb18030',
    'hz',
    'iso2022_jp',
    'iso2022_jp_1',
    'iso2022_jp_2',
    'iso2022_jp_2004',
    'iso2022_jp_3',
    'iso2022_jp_ext',
    'iso2022_kr',
    'latin_1',
    'iso8859_2',
    'iso8859_3',
    'iso8859_4',
    'iso8859_5',
    'iso8859_6',
    'iso8859_7',
    'iso8859_8',
    'iso8859_9',
    'iso8859_10',
    'iso8859_13',
    'iso8859_14',
    'iso8859_15',
    'iso8859_16',
    'johab',
    'koi8_r',
    'koi8_u',
    'mac_cyrillic',
    'mac_greek',
    'mac_iceland',
    'mac_latin2',
    'mac_roman',
    'mac_turkish',
    'ptcp154',
    'shift_jis',
    'shift_jis_2004',
    'shift_jisx0213',
    'utf_32',
    'utf_32_be',
    'utf_32_le',
    'utf_16',
    'utf_16_be',
    'utf_16_le',
    'utf_7',
    'utf_8',
    'utf_8_sig',
  ],
  {
    description:
      'Specifies the encoding of the log file so that the file can be read correctly. The default is <code>utf_8</code>. Encodings supported by Python <code>codecs.decode()</code> can be used here.',
    default: undefined,
  },
)

export const CloudWatchLogsLogStreamSchema = t.Object(
  {
    LogGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatetimeFormat: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TimeZone: t.Optional(t.Intersect([CloudWatchLogsTimeZoneSchema, t.Unknown()])),
    File: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FileFingerprintLines: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiLineStartPattern: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InitialPosition: t.Optional(t.Intersect([CloudWatchLogsInitialPositionSchema, t.Unknown()])),
    Encoding: t.Optional(t.Intersect([CloudWatchLogsEncodingSchema, t.Unknown()])),
    BufferDuration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    BatchCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    BatchSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the Amazon CloudWatch logs configuration for a layer. For detailed information about members of this data type, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AgentReference.html">CloudWatch Logs Agent Reference</a>.',
  },
)

export const CloudWatchLogsLogStreamsSchema = t.Array(CloudWatchLogsLogStreamSchema, {
  description: 'Describes the Amazon CloudWatch logs configuration for a layer.',
})

export const CloudWatchLogsConfigurationSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LogStreams: t.Optional(t.Intersect([CloudWatchLogsLogStreamsSchema, t.Unknown()])),
  },
  { description: 'Describes the Amazon CloudWatch logs configuration for a layer.' },
)

export const VolumeConfigurationSchema = t.Object(
  {
    MountPoint: t.Intersect([StringSchema, t.Unknown()]),
    RaidLevel: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NumberOfDisks: t.Intersect([IntegerSchema, t.Unknown()]),
    Size: t.Intersect([IntegerSchema, t.Unknown()]),
    VolumeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon EBS volume configuration.' },
)

export const VolumeConfigurationsSchema = t.Array(VolumeConfigurationSchema)

export const RecipesSchema = t.Object(
  {
    Setup: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    Configure: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    Deploy: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    Undeploy: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    Shutdown: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
  },
  {
    description:
      "<p>AWS OpsWorks Stacks supports five lifecycle events: <b>setup</b>, <b>configuration</b>, <b>deploy</b>, <b>undeploy</b>, and <b>shutdown</b>. For each layer, AWS OpsWorks Stacks runs a set of standard recipes for each event. In addition, you can provide custom recipes for any or all layers and events. AWS OpsWorks Stacks runs custom event recipes after the standard recipes. <code>LayerCustomRecipes</code> specifies the custom recipes for a particular layer to be run in response to each of the five events. </p> <p>To specify a recipe, use the cookbook's directory name in the repository followed by two colons and the recipe name, which is the recipe's file name without the .rb extension. For example: phpapp2::dbsetup specifies the dbsetup.rb recipe in the repository's phpapp2 folder.</p>",
  },
)

export const ShutdownEventConfigurationSchema = t.Object(
  {
    ExecutionTimeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DelayUntilElbConnectionsDrained: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The Shutdown event configuration.' },
)

export const LifecycleEventConfigurationSchema = t.Object(
  { Shutdown: t.Optional(t.Intersect([ShutdownEventConfigurationSchema, t.Unknown()])) },
  { description: 'Specifies the lifecycle event configuration' },
)

export const CreateLayerRequestSchema = t.Object(
  {
    StackId: t.Intersect([StringSchema, t.Unknown()]),
    Type: t.Intersect([LayerTypeSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Shortname: t.Intersect([StringSchema, t.Unknown()]),
    Attributes: t.Optional(t.Intersect([LayerAttributesSchema, t.Unknown()])),
    CloudWatchLogsConfiguration: t.Optional(
      t.Intersect([CloudWatchLogsConfigurationSchema, t.Unknown()]),
    ),
    CustomInstanceProfileArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomJson: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomSecurityGroupIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    Packages: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    VolumeConfigurations: t.Optional(t.Intersect([VolumeConfigurationsSchema, t.Unknown()])),
    EnableAutoHealing: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoAssignElasticIps: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoAssignPublicIps: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CustomRecipes: t.Optional(t.Intersect([RecipesSchema, t.Unknown()])),
    InstallUpdatesOnBoot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UseEbsOptimizedInstances: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LifecycleEventConfiguration: t.Optional(
      t.Intersect([LifecycleEventConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateLayerRequest' },
)

export const CreateStackResultSchema = t.Object(
  { StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>CreateStack</code> request.' },
)

export const CreateStackRequestSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Region: t.Intersect([StringSchema, t.Unknown()]),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([StackAttributesSchema, t.Unknown()])),
    ServiceRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    DefaultInstanceProfileArn: t.Intersect([StringSchema, t.Unknown()]),
    DefaultOs: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostnameTheme: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultAvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultSubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomJson: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConfigurationManager: t.Optional(t.Intersect([StackConfigurationManagerSchema, t.Unknown()])),
    ChefConfiguration: t.Optional(t.Intersect([ChefConfigurationSchema, t.Unknown()])),
    UseCustomCookbooks: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UseOpsworksSecurityGroups: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CustomCookbooksSource: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
    DefaultSshKeyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultRootDeviceType: t.Optional(t.Intersect([RootDeviceTypeSchema, t.Unknown()])),
    AgentVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateStackRequest' },
)

export const CreateUserProfileResultSchema = t.Object(
  { IamUserArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>CreateUserProfile</code> request.' },
)

export const CreateUserProfileRequestSchema = t.Object(
  {
    IamUserArn: t.Intersect([StringSchema, t.Unknown()]),
    SshUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SshPublicKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowSelfManagement: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateUserProfileRequest' },
)

export const DeleteAppRequestSchema = t.Object(
  { AppId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteAppRequest' },
)

export const DeleteInstanceRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([StringSchema, t.Unknown()]),
    DeleteElasticIp: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeleteVolumes: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteInstanceRequest' },
)

export const DeleteLayerRequestSchema = t.Object(
  { LayerId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteLayerRequest' },
)

export const DeleteStackRequestSchema = t.Object(
  { StackId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteStackRequest' },
)

export const DeleteUserProfileRequestSchema = t.Object(
  { IamUserArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteUserProfileRequest' },
)

export const DeregisterEcsClusterRequestSchema = t.Object(
  { EcsClusterArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeregisterEcsClusterRequest' },
)

export const DeregisterElasticIpRequestSchema = t.Object(
  { ElasticIp: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeregisterElasticIpRequest' },
)

export const DeregisterInstanceRequestSchema = t.Object(
  { InstanceId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeregisterInstanceRequest' },
)

export const DeregisterRdsDbInstanceRequestSchema = t.Object(
  { RdsDbInstanceArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeregisterRdsDbInstanceRequest' },
)

export const DeregisterVolumeRequestSchema = t.Object(
  { VolumeId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeregisterVolumeRequest' },
)

export const AgentVersionSchema = t.Object(
  {
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConfigurationManager: t.Optional(t.Intersect([StackConfigurationManagerSchema, t.Unknown()])),
  },
  { description: 'Describes an agent version.' },
)

export const AgentVersionsSchema = t.Array(AgentVersionSchema)

export const DescribeAgentVersionsResultSchema = t.Object(
  { AgentVersions: t.Optional(t.Intersect([AgentVersionsSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribeAgentVersions</code> request.' },
)

export const DescribeAgentVersionsRequestSchema = t.Object(
  {
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConfigurationManager: t.Optional(t.Intersect([StackConfigurationManagerSchema, t.Unknown()])),
  },
  { title: 'DescribeAgentVersionsRequest' },
)

export const AppSchema = t.Object(
  {
    AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Shortname: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataSources: t.Optional(t.Intersect([DataSourcesSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([AppTypeSchema, t.Unknown()])),
    AppSource: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
    Domains: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    EnableSsl: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SslConfiguration: t.Optional(t.Intersect([SslConfigurationSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AppAttributesSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Environment: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
  },
  { description: 'A description of the app.' },
)

export const AppsSchema = t.Array(AppSchema)

export const DescribeAppsResultSchema = t.Object(
  { Apps: t.Optional(t.Intersect([AppsSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribeApps</code> request.' },
)

export const DescribeAppsRequestSchema = t.Object(
  {
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AppIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
  },
  { title: 'DescribeAppsRequest' },
)

export const DateTimeSchema = t.String()

export const CommandSchema = t.Object(
  {
    CommandId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeploymentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    AcknowledgedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    CompletedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExitCode: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LogUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a command.' },
)

export const CommandsSchema = t.Array(CommandSchema)

export const DescribeCommandsResultSchema = t.Object(
  { Commands: t.Optional(t.Intersect([CommandsSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribeCommands</code> request.' },
)

export const DescribeCommandsRequestSchema = t.Object(
  {
    DeploymentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CommandIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
  },
  { title: 'DescribeCommandsRequest' },
)

export const DeploymentSchema = t.Object(
  {
    DeploymentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    CompletedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    IamUserArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Comment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Command: t.Optional(t.Intersect([DeploymentCommandSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomJson: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
  },
  { description: 'Describes a deployment of a stack or app.' },
)

export const DeploymentsSchema = t.Array(DeploymentSchema)

export const DescribeDeploymentsResultSchema = t.Object(
  { Deployments: t.Optional(t.Intersect([DeploymentsSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribeDeployments</code> request.' },
)

export const DescribeDeploymentsRequestSchema = t.Object(
  {
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeploymentIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
  },
  { title: 'DescribeDeploymentsRequest' },
)

export const EcsClusterSchema = t.Object(
  {
    EcsClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EcsClusterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RegisteredAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes a registered Amazon ECS cluster.' },
)

export const EcsClustersSchema = t.Array(EcsClusterSchema)

export const DescribeEcsClustersResultSchema = t.Object(
  {
    EcsClusters: t.Optional(t.Intersect([EcsClustersSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a <code>DescribeEcsClusters</code> request.' },
)

export const DescribeEcsClustersRequestSchema = t.Object(
  {
    EcsClusterArns: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'DescribeEcsClustersRequest' },
)

export const ElasticIpSchema = t.Object(
  {
    Ip: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an Elastic IP address.' },
)

export const ElasticIpsSchema = t.Array(ElasticIpSchema)

export const DescribeElasticIpsResultSchema = t.Object(
  { ElasticIps: t.Optional(t.Intersect([ElasticIpsSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribeElasticIps</code> request.' },
)

export const DescribeElasticIpsRequestSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ips: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
  },
  { title: 'DescribeElasticIpsRequest' },
)

export const ElasticLoadBalancerSchema = t.Object(
  {
    ElasticLoadBalancerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LayerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    Ec2InstanceIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
  },
  { description: 'Describes an Elastic Load Balancing instance.' },
)

export const ElasticLoadBalancersSchema = t.Array(ElasticLoadBalancerSchema)

export const DescribeElasticLoadBalancersResultSchema = t.Object(
  { ElasticLoadBalancers: t.Optional(t.Intersect([ElasticLoadBalancersSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribeElasticLoadBalancers</code> request.' },
)

export const DescribeElasticLoadBalancersRequestSchema = t.Object(
  {
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LayerIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
  },
  { title: 'DescribeElasticLoadBalancersRequest' },
)

export const ReportedOsSchema = t.Object(
  {
    Family: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: "A registered instance's reported operating system." },
)

export const VirtualizationTypeSchema = t.UnionEnum(['paravirtual', 'hvm'], { default: undefined })

export const InstanceSchema = t.Object(
  {
    AgentVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AmiId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Architecture: t.Optional(t.Intersect([ArchitectureSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoScalingType: t.Optional(t.Intersect([AutoScalingTypeSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BlockDeviceMappings: t.Optional(t.Intersect([BlockDeviceMappingsSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Ec2InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EcsClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EcsContainerInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ElasticIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Hostname: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InfrastructureClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstallUpdatesOnBoot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceProfileArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastServiceErrorId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LayerIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    Os: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateDns: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicDns: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RegisteredBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReportedAgentVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReportedOs: t.Optional(t.Intersect([ReportedOsSchema, t.Unknown()])),
    RootDeviceType: t.Optional(t.Intersect([RootDeviceTypeSchema, t.Unknown()])),
    RootDeviceVolumeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    SshHostDsaKeyFingerprint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SshHostRsaKeyFingerprint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SshKeyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tenancy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VirtualizationType: t.Optional(t.Intersect([VirtualizationTypeSchema, t.Unknown()])),
  },
  { description: 'Describes an instance.' },
)

export const InstancesSchema = t.Array(InstanceSchema)

export const DescribeInstancesResultSchema = t.Object(
  { Instances: t.Optional(t.Intersect([InstancesSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribeInstances</code> request.' },
)

export const DescribeInstancesRequestSchema = t.Object(
  {
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LayerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
  },
  { title: 'DescribeInstancesRequest' },
)

export const LayerSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LayerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([LayerTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Shortname: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([LayerAttributesSchema, t.Unknown()])),
    CloudWatchLogsConfiguration: t.Optional(
      t.Intersect([CloudWatchLogsConfigurationSchema, t.Unknown()]),
    ),
    CustomInstanceProfileArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomJson: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomSecurityGroupIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    DefaultSecurityGroupNames: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    Packages: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    VolumeConfigurations: t.Optional(t.Intersect([VolumeConfigurationsSchema, t.Unknown()])),
    EnableAutoHealing: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoAssignElasticIps: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoAssignPublicIps: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DefaultRecipes: t.Optional(t.Intersect([RecipesSchema, t.Unknown()])),
    CustomRecipes: t.Optional(t.Intersect([RecipesSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    InstallUpdatesOnBoot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UseEbsOptimizedInstances: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LifecycleEventConfiguration: t.Optional(
      t.Intersect([LifecycleEventConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a layer.' },
)

export const LayersSchema = t.Array(LayerSchema)

export const DescribeLayersResultSchema = t.Object(
  { Layers: t.Optional(t.Intersect([LayersSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribeLayers</code> request.' },
)

export const DescribeLayersRequestSchema = t.Object(
  {
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LayerIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
  },
  { title: 'DescribeLayersRequest' },
)

export const MinuteSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DoubleSchema = t.Number({ format: 'double' })

export const AutoScalingThresholdsSchema = t.Object(
  {
    InstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ThresholdsWaitTime: t.Optional(t.Intersect([MinuteSchema, t.Unknown()])),
    IgnoreMetricsTime: t.Optional(t.Intersect([MinuteSchema, t.Unknown()])),
    CpuThreshold: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    MemoryThreshold: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    LoadThreshold: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Alarms: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a load-based auto scaling upscaling or downscaling threshold configuration, which specifies when AWS OpsWorks Stacks starts or stops load-based instances.',
  },
)

export const LoadBasedAutoScalingConfigurationSchema = t.Object(
  {
    LayerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UpScaling: t.Optional(t.Intersect([AutoScalingThresholdsSchema, t.Unknown()])),
    DownScaling: t.Optional(t.Intersect([AutoScalingThresholdsSchema, t.Unknown()])),
  },
  { description: "Describes a layer's load-based auto scaling configuration." },
)

export const LoadBasedAutoScalingConfigurationsSchema = t.Array(
  LoadBasedAutoScalingConfigurationSchema,
)

export const DescribeLoadBasedAutoScalingResultSchema = t.Object(
  {
    LoadBasedAutoScalingConfigurations: t.Optional(
      t.Intersect([LoadBasedAutoScalingConfigurationsSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains the response to a <code>DescribeLoadBasedAutoScaling</code> request.' },
)

export const DescribeLoadBasedAutoScalingRequestSchema = t.Object(
  { LayerIds: t.Intersect([StringsSchema, t.Unknown()]) },
  { title: 'DescribeLoadBasedAutoScalingRequest' },
)

export const SelfUserProfileSchema = t.Object(
  {
    IamUserArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SshUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SshPublicKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: "Describes a user's SSH information." },
)

export const DescribeMyUserProfileResultSchema = t.Object(
  { UserProfile: t.Optional(t.Intersect([SelfUserProfileSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribeMyUserProfile</code> request.' },
)

export const OperatingSystemConfigurationManagerSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A block that contains information about the configuration manager (Chef) and the versions of the configuration manager that are supported for an operating system.',
  },
)

export const OperatingSystemConfigurationManagersSchema = t.Array(
  OperatingSystemConfigurationManagerSchema,
)

export const OperatingSystemSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConfigurationManagers: t.Optional(
      t.Intersect([OperatingSystemConfigurationManagersSchema, t.Unknown()]),
    ),
    ReportedName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReportedVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Supported: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes supported operating systems in AWS OpsWorks Stacks.' },
)

export const OperatingSystemsSchema = t.Array(OperatingSystemSchema)

export const DescribeOperatingSystemsResponseSchema = t.Object(
  { OperatingSystems: t.Optional(t.Intersect([OperatingSystemsSchema, t.Unknown()])) },
  { description: 'The response to a <code>DescribeOperatingSystems</code> request.' },
)

export const PermissionSchema = t.Object(
  {
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IamUserArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowSsh: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AllowSudo: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Level: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes stack or user permissions.' },
)

export const PermissionsSchema = t.Array(PermissionSchema)

export const DescribePermissionsResultSchema = t.Object(
  { Permissions: t.Optional(t.Intersect([PermissionsSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribePermissions</code> request.' },
)

export const DescribePermissionsRequestSchema = t.Object(
  {
    IamUserArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribePermissionsRequest' },
)

export const RaidArraySchema = t.Object(
  {
    RaidArrayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RaidLevel: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NumberOfDisks: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Device: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MountPoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: "Describes an instance's RAID array." },
)

export const RaidArraysSchema = t.Array(RaidArraySchema)

export const DescribeRaidArraysResultSchema = t.Object(
  { RaidArrays: t.Optional(t.Intersect([RaidArraysSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribeRaidArrays</code> request.' },
)

export const DescribeRaidArraysRequestSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RaidArrayIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
  },
  { title: 'DescribeRaidArraysRequest' },
)

export const RdsDbInstanceSchema = t.Object(
  {
    RdsDbInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DbInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DbUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DbPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MissingOnRds: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon RDS instance.' },
)

export const RdsDbInstancesSchema = t.Array(RdsDbInstanceSchema)

export const DescribeRdsDbInstancesResultSchema = t.Object(
  { RdsDbInstances: t.Optional(t.Intersect([RdsDbInstancesSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribeRdsDbInstances</code> request.' },
)

export const DescribeRdsDbInstancesRequestSchema = t.Object(
  {
    StackId: t.Intersect([StringSchema, t.Unknown()]),
    RdsDbInstanceArns: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
  },
  { title: 'DescribeRdsDbInstancesRequest' },
)

export const ServiceErrorSchema = t.Object(
  {
    ServiceErrorId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes an AWS OpsWorks Stacks service error.' },
)

export const ServiceErrorsSchema = t.Array(ServiceErrorSchema)

export const DescribeServiceErrorsResultSchema = t.Object(
  { ServiceErrors: t.Optional(t.Intersect([ServiceErrorsSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribeServiceErrors</code> request.' },
)

export const DescribeServiceErrorsRequestSchema = t.Object(
  {
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceErrorIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
  },
  { title: 'DescribeServiceErrorsRequest' },
)

export const ParametersSchema = t.Record(t.String(), StringSchema)

export const DescribeStackProvisioningParametersResultSchema = t.Object(
  {
    AgentInstallerUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the response to a <code>DescribeStackProvisioningParameters</code> request.',
  },
)

export const DescribeStackProvisioningParametersRequestSchema = t.Object(
  { StackId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DescribeStackProvisioningParametersRequest' },
)

export const InstancesCountSchema = t.Object(
  {
    Assigning: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Booting: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ConnectionLost: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Deregistering: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Online: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Pending: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Rebooting: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Registered: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Registering: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Requested: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RunningSetup: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SetupFailed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ShuttingDown: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StartFailed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StopFailed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Stopped: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Stopping: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Terminated: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Terminating: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Unassigning: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes how many instances a stack has for each status.' },
)

export const StackSummarySchema = t.Object(
  {
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LayersCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AppsCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstancesCount: t.Optional(t.Intersect([InstancesCountSchema, t.Unknown()])),
  },
  { description: 'Summarizes the number of layers, instances, and apps in a stack.' },
)

export const DescribeStackSummaryResultSchema = t.Object(
  { StackSummary: t.Optional(t.Intersect([StackSummarySchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribeStackSummary</code> request.' },
)

export const DescribeStackSummaryRequestSchema = t.Object(
  { StackId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DescribeStackSummaryRequest' },
)

export const StackSchema = t.Object(
  {
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([StackAttributesSchema, t.Unknown()])),
    ServiceRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultInstanceProfileArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultOs: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostnameTheme: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultAvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultSubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomJson: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConfigurationManager: t.Optional(t.Intersect([StackConfigurationManagerSchema, t.Unknown()])),
    ChefConfiguration: t.Optional(t.Intersect([ChefConfigurationSchema, t.Unknown()])),
    UseCustomCookbooks: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UseOpsworksSecurityGroups: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CustomCookbooksSource: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
    DefaultSshKeyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    DefaultRootDeviceType: t.Optional(t.Intersect([RootDeviceTypeSchema, t.Unknown()])),
    AgentVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a stack.' },
)

export const StacksSchema = t.Array(StackSchema)

export const DescribeStacksResultSchema = t.Object(
  { Stacks: t.Optional(t.Intersect([StacksSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribeStacks</code> request.' },
)

export const DescribeStacksRequestSchema = t.Object(
  { StackIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])) },
  { title: 'DescribeStacksRequest' },
)

export const SwitchSchema = t.String()

export const DailyAutoScalingScheduleSchema = t.Record(t.String(), SwitchSchema)

export const WeeklyAutoScalingScheduleSchema = t.Object(
  {
    Monday: t.Optional(t.Intersect([DailyAutoScalingScheduleSchema, t.Unknown()])),
    Tuesday: t.Optional(t.Intersect([DailyAutoScalingScheduleSchema, t.Unknown()])),
    Wednesday: t.Optional(t.Intersect([DailyAutoScalingScheduleSchema, t.Unknown()])),
    Thursday: t.Optional(t.Intersect([DailyAutoScalingScheduleSchema, t.Unknown()])),
    Friday: t.Optional(t.Intersect([DailyAutoScalingScheduleSchema, t.Unknown()])),
    Saturday: t.Optional(t.Intersect([DailyAutoScalingScheduleSchema, t.Unknown()])),
    Sunday: t.Optional(t.Intersect([DailyAutoScalingScheduleSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a time-based instance\'s auto scaling schedule. The schedule consists of a set of key-value pairs.</p> <ul> <li> <p>The key is the time period (a UTC hour) and must be an integer from 0 - 23.</p> </li> <li> <p>The value indicates whether the instance should be online or offline for the specified period, and must be set to "on" or "off"</p> </li> </ul> <p>The default setting for all time periods is off, so you use the following parameters primarily to specify the online periods. You don\'t have to explicitly specify offline periods unless you want to change an online period to an offline period.</p> <p>The following example specifies that the instance should be online for four hours, from UTC 1200 - 1600. It will be off for the remainder of the day.</p> <p> <code> { "12":"on", "13":"on", "14":"on", "15":"on" } </code> </p>',
  },
)

export const TimeBasedAutoScalingConfigurationSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoScalingSchedule: t.Optional(t.Intersect([WeeklyAutoScalingScheduleSchema, t.Unknown()])),
  },
  { description: "Describes an instance's time-based auto scaling configuration." },
)

export const TimeBasedAutoScalingConfigurationsSchema = t.Array(
  TimeBasedAutoScalingConfigurationSchema,
)

export const DescribeTimeBasedAutoScalingResultSchema = t.Object(
  {
    TimeBasedAutoScalingConfigurations: t.Optional(
      t.Intersect([TimeBasedAutoScalingConfigurationsSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains the response to a <code>DescribeTimeBasedAutoScaling</code> request.' },
)

export const DescribeTimeBasedAutoScalingRequestSchema = t.Object(
  { InstanceIds: t.Intersect([StringsSchema, t.Unknown()]) },
  { title: 'DescribeTimeBasedAutoScalingRequest' },
)

export const UserProfileSchema = t.Object(
  {
    IamUserArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SshUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SshPublicKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowSelfManagement: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: "Describes a user's SSH information." },
)

export const UserProfilesSchema = t.Array(UserProfileSchema)

export const DescribeUserProfilesResultSchema = t.Object(
  { UserProfiles: t.Optional(t.Intersect([UserProfilesSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribeUserProfiles</code> request.' },
)

export const DescribeUserProfilesRequestSchema = t.Object(
  { IamUserArns: t.Optional(t.Intersect([StringsSchema, t.Unknown()])) },
  { title: 'DescribeUserProfilesRequest' },
)

export const VolumeSchema = t.Object(
  {
    VolumeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ec2VolumeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RaidArrayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Device: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MountPoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: "Describes an instance's Amazon EBS volume." },
)

export const VolumesSchema = t.Array(VolumeSchema)

export const DescribeVolumesResultSchema = t.Object(
  { Volumes: t.Optional(t.Intersect([VolumesSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>DescribeVolumes</code> request.' },
)

export const DescribeVolumesRequestSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RaidArrayId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VolumeIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
  },
  { title: 'DescribeVolumesRequest' },
)

export const DetachElasticLoadBalancerRequestSchema = t.Object(
  {
    ElasticLoadBalancerName: t.Intersect([StringSchema, t.Unknown()]),
    LayerId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'DetachElasticLoadBalancerRequest' },
)

export const DisassociateElasticIpRequestSchema = t.Object(
  { ElasticIp: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DisassociateElasticIpRequest' },
)

export const GetHostnameSuggestionResultSchema = t.Object(
  {
    LayerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Hostname: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a <code>GetHostnameSuggestion</code> request.' },
)

export const GetHostnameSuggestionRequestSchema = t.Object(
  { LayerId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'GetHostnameSuggestionRequest' },
)

export const TemporaryCredentialSchema = t.Object(
  {
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ValidForInMinutes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the data needed by RDP clients such as the Microsoft Remote Desktop Connection to log in to the instance.',
  },
)

export const GrantAccessResultSchema = t.Object(
  { TemporaryCredential: t.Optional(t.Intersect([TemporaryCredentialSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>GrantAccess</code> request.' },
)

export const ValidForInMinutesSchema = t.Integer({ minimum: 60, maximum: 1440 })

export const GrantAccessRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([StringSchema, t.Unknown()]),
    ValidForInMinutes: t.Optional(t.Intersect([ValidForInMinutesSchema, t.Unknown()])),
  },
  { title: 'GrantAccessRequest' },
)

export const TagValueSchema = t.String()

export const TagsSchema = t.Record(t.String(), TagValueSchema)

export const NextTokenSchema = t.String()

export const ListTagsResultSchema = t.Object(
  {
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a <code>ListTags</code> request.' },
)

export const ResourceArnSchema = t.String()

export const MaxResultsSchema = t.Integer({ maximum: 9007199254740991 })

export const ListTagsRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListTagsRequest' },
)

export const RebootInstanceRequestSchema = t.Object(
  { InstanceId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'RebootInstanceRequest' },
)

export const RegisterEcsClusterResultSchema = t.Object(
  { EcsClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>RegisterEcsCluster</code> request.' },
)

export const RegisterEcsClusterRequestSchema = t.Object(
  {
    EcsClusterArn: t.Intersect([StringSchema, t.Unknown()]),
    StackId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'RegisterEcsClusterRequest' },
)

export const RegisterElasticIpResultSchema = t.Object(
  { ElasticIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>RegisterElasticIp</code> request.' },
)

export const RegisterElasticIpRequestSchema = t.Object(
  {
    ElasticIp: t.Intersect([StringSchema, t.Unknown()]),
    StackId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'RegisterElasticIpRequest' },
)

export const RegisterInstanceResultSchema = t.Object(
  { InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>RegisterInstanceResult</code> request.' },
)

export const InstanceIdentitySchema = t.Object(
  {
    Document: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Signature: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains a description of an Amazon EC2 instance from the Amazon EC2 metadata service. For more information, see <a href="https://docs.aws.amazon.com/sdkfornet/latest/apidocs/Index.html">Instance Metadata and User Data</a>.',
  },
)

export const RegisterInstanceRequestSchema = t.Object(
  {
    StackId: t.Intersect([StringSchema, t.Unknown()]),
    Hostname: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RsaPublicKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RsaPublicKeyFingerprint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceIdentity: t.Optional(t.Intersect([InstanceIdentitySchema, t.Unknown()])),
  },
  { title: 'RegisterInstanceRequest' },
)

export const RegisterRdsDbInstanceRequestSchema = t.Object(
  {
    StackId: t.Intersect([StringSchema, t.Unknown()]),
    RdsDbInstanceArn: t.Intersect([StringSchema, t.Unknown()]),
    DbUser: t.Intersect([StringSchema, t.Unknown()]),
    DbPassword: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'RegisterRdsDbInstanceRequest' },
)

export const RegisterVolumeResultSchema = t.Object(
  { VolumeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the response to a <code>RegisterVolume</code> request.' },
)

export const RegisterVolumeRequestSchema = t.Object(
  {
    Ec2VolumeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StackId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'RegisterVolumeRequest' },
)

export const SetLoadBasedAutoScalingRequestSchema = t.Object(
  {
    LayerId: t.Intersect([StringSchema, t.Unknown()]),
    Enable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UpScaling: t.Optional(t.Intersect([AutoScalingThresholdsSchema, t.Unknown()])),
    DownScaling: t.Optional(t.Intersect([AutoScalingThresholdsSchema, t.Unknown()])),
  },
  { title: 'SetLoadBasedAutoScalingRequest' },
)

export const SetPermissionRequestSchema = t.Object(
  {
    StackId: t.Intersect([StringSchema, t.Unknown()]),
    IamUserArn: t.Intersect([StringSchema, t.Unknown()]),
    AllowSsh: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AllowSudo: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Level: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'SetPermissionRequest' },
)

export const SetTimeBasedAutoScalingRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([StringSchema, t.Unknown()]),
    AutoScalingSchedule: t.Optional(t.Intersect([WeeklyAutoScalingScheduleSchema, t.Unknown()])),
  },
  { title: 'SetTimeBasedAutoScalingRequest' },
)

export const StartInstanceRequestSchema = t.Object(
  { InstanceId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'StartInstanceRequest' },
)

export const StartStackRequestSchema = t.Object(
  { StackId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'StartStackRequest' },
)

export const StopInstanceRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([StringSchema, t.Unknown()]),
    Force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'StopInstanceRequest' },
)

export const StopStackRequestSchema = t.Object(
  { StackId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'StopStackRequest' },
)

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UnassignInstanceRequestSchema = t.Object(
  { InstanceId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'UnassignInstanceRequest' },
)

export const UnassignVolumeRequestSchema = t.Object(
  { VolumeId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'UnassignVolumeRequest' },
)

export const TagKeySchema = t.String()

export const TagKeysSchema = t.Array(TagKeySchema)

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeysSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateAppRequestSchema = t.Object(
  {
    AppId: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataSources: t.Optional(t.Intersect([DataSourcesSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([AppTypeSchema, t.Unknown()])),
    AppSource: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
    Domains: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    EnableSsl: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SslConfiguration: t.Optional(t.Intersect([SslConfigurationSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AppAttributesSchema, t.Unknown()])),
    Environment: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
  },
  { title: 'UpdateAppRequest' },
)

export const UpdateElasticIpRequestSchema = t.Object(
  {
    ElasticIp: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateElasticIpRequest' },
)

export const UpdateInstanceRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([StringSchema, t.Unknown()]),
    LayerIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoScalingType: t.Optional(t.Intersect([AutoScalingTypeSchema, t.Unknown()])),
    Hostname: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Os: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AmiId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SshKeyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Architecture: t.Optional(t.Intersect([ArchitectureSchema, t.Unknown()])),
    InstallUpdatesOnBoot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AgentVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateInstanceRequest' },
)

export const UpdateLayerRequestSchema = t.Object(
  {
    LayerId: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Shortname: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([LayerAttributesSchema, t.Unknown()])),
    CloudWatchLogsConfiguration: t.Optional(
      t.Intersect([CloudWatchLogsConfigurationSchema, t.Unknown()]),
    ),
    CustomInstanceProfileArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomJson: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomSecurityGroupIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    Packages: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    VolumeConfigurations: t.Optional(t.Intersect([VolumeConfigurationsSchema, t.Unknown()])),
    EnableAutoHealing: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoAssignElasticIps: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoAssignPublicIps: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CustomRecipes: t.Optional(t.Intersect([RecipesSchema, t.Unknown()])),
    InstallUpdatesOnBoot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UseEbsOptimizedInstances: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LifecycleEventConfiguration: t.Optional(
      t.Intersect([LifecycleEventConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateLayerRequest' },
)

export const UpdateMyUserProfileRequestSchema = t.Object(
  { SshPublicKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'UpdateMyUserProfileRequest' },
)

export const UpdateRdsDbInstanceRequestSchema = t.Object(
  {
    RdsDbInstanceArn: t.Intersect([StringSchema, t.Unknown()]),
    DbUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DbPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateRdsDbInstanceRequest' },
)

export const UpdateStackRequestSchema = t.Object(
  {
    StackId: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([StackAttributesSchema, t.Unknown()])),
    ServiceRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultInstanceProfileArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultOs: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostnameTheme: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultAvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultSubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomJson: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConfigurationManager: t.Optional(t.Intersect([StackConfigurationManagerSchema, t.Unknown()])),
    ChefConfiguration: t.Optional(t.Intersect([ChefConfigurationSchema, t.Unknown()])),
    UseCustomCookbooks: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CustomCookbooksSource: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
    DefaultSshKeyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultRootDeviceType: t.Optional(t.Intersect([RootDeviceTypeSchema, t.Unknown()])),
    UseOpsworksSecurityGroups: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AgentVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateStackRequest' },
)

export const UpdateUserProfileRequestSchema = t.Object(
  {
    IamUserArn: t.Intersect([StringSchema, t.Unknown()]),
    SshUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SshPublicKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowSelfManagement: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateUserProfileRequest' },
)

export const UpdateVolumeRequestSchema = t.Object(
  {
    VolumeId: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MountPoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateVolumeRequest' },
)

export const AppAttributesKeysSchema = t.UnionEnum(
  ['DocumentRoot', 'RailsEnv', 'AutoBundleOnDeploy', 'AwsFlowRubySettings'],
  { default: undefined },
)

export const HourSchema = t.String()

export const LayerAttributesKeysSchema = t.UnionEnum(
  [
    'EcsClusterArn',
    'EnableHaproxyStats',
    'HaproxyStatsUrl',
    'HaproxyStatsUser',
    'HaproxyStatsPassword',
    'HaproxyHealthCheckUrl',
    'HaproxyHealthCheckMethod',
    'MysqlRootPassword',
    'MysqlRootPasswordUbiquitous',
    'GangliaUrl',
    'GangliaUser',
    'GangliaPassword',
    'MemcachedMemory',
    'NodejsVersion',
    'RubyVersion',
    'RubygemsVersion',
    'ManageBundler',
    'BundlerVersion',
    'RailsStack',
    'PassengerVersion',
    'Jvm',
    'JvmVersion',
    'JvmOptions',
    'JavaAppServer',
    'JavaAppServerVersion',
  ],
  { default: undefined },
)

export const StackAttributesKeysSchema = t.Literal('Color')
