import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const AllowedIpRangeSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional. User-provided description. It must contain at most 300 characters.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'IP address or range, defined using CIDR notation, of requests that this rule applies to. Examples: `192.168.1.1` or `192.168.0.0/16` or `2001:db8::/32` or `2001:0db8:0000:0042:0000:8a2e:0370:7334`. IP range prefixes should be properly truncated. For example, `1.2.3.4/24` should be truncated to `1.2.3.0/24`. Similarly, for IPv6, `2001:db8::1/32` should be truncated to `2001:db8::/32`.',
      }),
    ),
  },
  { ref: 'AllowedIpRange', description: 'Allowed IP range with user-provided description.' },
)

export type AllowedIpRange = Static<typeof AllowedIpRangeSchema>

export const CheckUpgradeRequestSchema = Type.Object(
  {
    imageVersion: Type.Optional(
      Type.String({
        description:
          'The version of the software running in the environment. This encapsulates both the version of Cloud Composer functionality and the version of Apache Airflow. It must match the regular expression `composer-([0-9]+(\\.[0-9]+\\.[0-9]+(-preview\\.[0-9]+)?)?|latest)-airflow-([0-9]+(\\.[0-9]+(\\.[0-9]+)?)?)`. When used as input, the server also checks if the provided version is supported and denies the request for an unsupported version. The Cloud Composer portion of the image version is a full [semantic version](https://semver.org), or an alias in the form of major version number or `latest`. When an alias is provided, the server replaces it with the current Cloud Composer version that satisfies the alias. The Apache Airflow portion of the image version is a full semantic version that points to one of the supported Apache Airflow versions, or an alias in the form of only major or major.minor versions specified. When an alias is provided, the server replaces it with the latest Apache Airflow version that satisfies the alias and is supported in the given Cloud Composer version. In all cases, the resolved image version is stored in the same field. See also [version list](/composer/docs/concepts/versioning/composer-versions) and [versioning overview](/composer/docs/concepts/versioning/composer-versioning-overview).',
      }),
    ),
  },
  {
    ref: 'CheckUpgradeRequest',
    description: 'Request to check whether image upgrade will succeed.',
  },
)

export type CheckUpgradeRequest = Static<typeof CheckUpgradeRequestSchema>

export const CheckUpgradeResponseSchema = Type.Object(
  {
    buildLogUri: Type.Optional(
      Type.String({
        description: 'Output only. Url for a docker build log of an upgraded image.',
        readOnly: true,
      }),
    ),
    containsPypiModulesConflict: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONFLICT_RESULT_UNSPECIFIED'),
          Type.Literal('CONFLICT'),
          Type.Literal('NO_CONFLICT'),
        ],
        {
          description: 'Output only. Whether build has succeeded or failed on modules conflicts.',
          readOnly: true,
        },
      ),
    ),
    imageVersion: Type.Optional(
      Type.String({ description: 'Composer image for which the build was happening.' }),
    ),
    pypiConflictBuildLogExtract: Type.Optional(
      Type.String({
        description:
          'Output only. Extract from a docker image build log containing information about pypi modules conflicts.',
        readOnly: true,
      }),
    ),
    pypiDependencies: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Pypi dependencies specified in the environment configuration, at the time when the build was triggered.',
      }),
    ),
  },
  {
    ref: 'CheckUpgradeResponse',
    description: 'Message containing information about the result of an upgrade check operation.',
  },
)

export type CheckUpgradeResponse = Static<typeof CheckUpgradeResponseSchema>

export const CidrBlockSchema = Type.Object(
  {
    cidrBlock: Type.Optional(
      Type.String({ description: 'CIDR block that must be specified in CIDR notation.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'User-defined name that identifies the CIDR block.' }),
    ),
  },
  { ref: 'CidrBlock', description: 'CIDR block with an optional name.' },
)

export type CidrBlock = Static<typeof CidrBlockSchema>

export const CloudDataLineageIntegrationSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Optional. Whether or not Cloud Data Lineage integration is enabled.',
      }),
    ),
  },
  {
    ref: 'CloudDataLineageIntegration',
    description: 'Configuration for Cloud Data Lineage integration.',
  },
)

export type CloudDataLineageIntegration = Static<typeof CloudDataLineageIntegrationSchema>

export const DatabaseConfigSchema = Type.Object(
  {
    machineType: Type.Optional(
      Type.String({
        description:
          'Optional. Cloud SQL machine type used by Airflow database. It has to be one of: db-n1-standard-2, db-n1-standard-4, db-n1-standard-8 or db-n1-standard-16. If not specified, db-n1-standard-2 will be used. Supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
  },
  {
    ref: 'DatabaseConfig',
    description:
      'The configuration of Cloud SQL instance that is used by the Apache Airflow software.',
  },
)

export type DatabaseConfig = Static<typeof DatabaseConfigSchema>

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const EncryptionConfigSchema = Type.Object(
  {
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          "Optional. Customer-managed Encryption Key available through Google's Key Management Service. Cannot be updated. If not specified, Google-managed key will be used.",
      }),
    ),
  },
  {
    ref: 'EncryptionConfig',
    description:
      'The encryption options for the Cloud Composer environment and its dependencies. Supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
  },
)

export type EncryptionConfig = Static<typeof EncryptionConfigSchema>

export const MaintenanceWindowSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'Required. Maintenance window end time. It is used only to calculate the duration of the maintenance window. The value for end_time must be in the future, relative to `start_time`.',
      }),
    ),
    recurrence: Type.Optional(
      Type.String({
        description:
          'Required. Maintenance window recurrence. Format is a subset of [RFC-5545](https://tools.ietf.org/html/rfc5545) `RRULE`. The only allowed values for `FREQ` field are `FREQ=DAILY` and `FREQ=WEEKLY;BYDAY=...` Example values: `FREQ=WEEKLY;BYDAY=TU,WE`, `FREQ=DAILY`.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description: 'Required. Start time of the first recurrence of the maintenance window.',
      }),
    ),
  },
  {
    ref: 'MaintenanceWindow',
    description:
      'The configuration settings for Cloud Composer maintenance window. The following example: ``` { "startTime":"2019-08-01T01:00:00Z" "endTime":"2019-08-01T07:00:00Z" "recurrence":"FREQ=WEEKLY;BYDAY=TU,WE" } ``` would define a maintenance window between 01 and 07 hours UTC during each Tuesday and Wednesday.',
  },
)

export type MaintenanceWindow = Static<typeof MaintenanceWindowSchema>

export const MasterAuthorizedNetworksConfigSchema = Type.Object(
  {
    cidrBlocks: Type.Optional(
      Type.Array(CidrBlockSchema, {
        description:
          'Up to 50 external networks that could access Kubernetes master through HTTPS.',
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether or not master authorized networks feature is enabled.',
      }),
    ),
  },
  {
    ref: 'MasterAuthorizedNetworksConfig',
    description:
      'Configuration options for the master authorized networks feature. Enabled master authorized networks will disallow all external traffic to access Kubernetes master through HTTPS except traffic from the given CIDR blocks, Google Compute Engine Public IPs and Google Prod IPs.',
  },
)

export type MasterAuthorizedNetworksConfig = Static<typeof MasterAuthorizedNetworksConfigSchema>

export const IPAllocationPolicySchema = Type.Object(
  {
    clusterIpv4CidrBlock: Type.Optional(
      Type.String({
        description:
          'Optional. The IP address range used to allocate IP addresses to pods in the cluster. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true. Set to blank to have GKE choose a range with the default size. Set to /netmask (e.g. `/14`) to have GKE choose a range with a specific netmask. Set to a [CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use. Specify `cluster_secondary_range_name` or `cluster_ipv4_cidr_block` but not both.',
      }),
    ),
    clusterSecondaryRangeName: Type.Optional(
      Type.String({
        description:
          "Optional. The name of the cluster's secondary range used to allocate IP addresses to pods. Specify either `cluster_secondary_range_name` or `cluster_ipv4_cidr_block` but not both. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true.",
      }),
    ),
    servicesIpv4CidrBlock: Type.Optional(
      Type.String({
        description:
          'Optional. The IP address range of the services IP addresses in this cluster. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true. Set to blank to have GKE choose a range with the default size. Set to /netmask (e.g. `/14`) to have GKE choose a range with a specific netmask. Set to a [CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use. Specify `services_secondary_range_name` or `services_ipv4_cidr_block` but not both.',
      }),
    ),
    servicesSecondaryRangeName: Type.Optional(
      Type.String({
        description:
          "Optional. The name of the services' secondary range used to allocate IP addresses to the cluster. Specify either `services_secondary_range_name` or `services_ipv4_cidr_block` but not both. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true.",
      }),
    ),
    useIpAliases: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether or not to enable Alias IPs in the GKE cluster. If `true`, a VPC-native cluster is created. This field is only supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*. Environments in newer versions always use VPC-native GKE clusters.',
      }),
    ),
  },
  {
    ref: 'IPAllocationPolicy',
    description: 'Configuration for controlling how IPs are allocated in the GKE cluster.',
  },
)

export type IPAllocationPolicy = Static<typeof IPAllocationPolicySchema>

export const NodeConfigSchema = Type.Object(
  {
    diskSizeGb: Type.Optional(
      Type.Integer({
        description:
          'Optional. The disk size in GB used for node VMs. Minimum size is 30GB. If unspecified, defaults to 100GB. Cannot be updated. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
    enableIpMasqAgent: Type.Optional(
      Type.Boolean({
        description:
          "Optional. Deploys 'ip-masq-agent' daemon set in the GKE cluster and defines nonMasqueradeCIDRs equals to pod IP range so IP masquerading is used for all destination addresses, except between pods traffic. See: https://cloud.google.com/kubernetes-engine/docs/how-to/ip-masquerade-agent",
      }),
    ),
    ipAllocationPolicy: Type.Optional(IPAllocationPolicySchema),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. The Compute Engine [zone](/compute/docs/regions-zones) in which to deploy the VMs used to run the Apache Airflow software, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/zones/{zoneId}". This `location` must belong to the enclosing environment\'s project and location. If both this field and `nodeConfig.machineType` are specified, `nodeConfig.machineType` must belong to this `location`; if both are unspecified, the service will pick a zone in the Compute Engine region corresponding to the Cloud Composer location, and propagate that choice to both fields. If only one field (`location` or `nodeConfig.machineType`) is specified, the location information from the specified field will be propagated to the unspecified field. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
    machineType: Type.Optional(
      Type.String({
        description:
          'Optional. The Compute Engine [machine type](/compute/docs/machine-types) used for cluster instances, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/zones/{zoneId}/machineTypes/{machineTypeId}". The `machineType` must belong to the enclosing environment\'s project and location. If both this field and `nodeConfig.location` are specified, this `machineType` must belong to the `nodeConfig.location`; if both are unspecified, the service will pick a zone in the Compute Engine region corresponding to the Cloud Composer location, and propagate that choice to both fields. If exactly one of this field and `nodeConfig.location` is specified, the location information from the specified field will be propagated to the unspecified field. The `machineTypeId` must not be a [shared-core machine type](/compute/docs/machine-types#sharedcore). If this field is unspecified, the `machineTypeId` defaults to "n1-standard-1". This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
    maxPodsPerNode: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum number of pods per node in the Cloud Composer GKE cluster. The value must be between 8 and 110 and it can be set only if the environment is VPC-native. The default value is 32. Values of this field will be propagated both to the `default-pool` node pool of the newly created GKE cluster, and to the default "Maximum Pods per Node" value which is used for newly created node pools if their value is not explicitly set during node pool creation. For more information, see [Optimizing IP address allocation] (https://cloud.google.com/kubernetes-engine/docs/how-to/flexible-pod-cidr). Cannot be updated. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
    network: Type.Optional(
      Type.String({
        description:
          'Optional. The Compute Engine network to be used for machine communications, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/global/networks/{networkId}". If unspecified, the default network in the environment\'s project is used. If a [Custom Subnet Network](/vpc/docs/vpc#vpc_networks_and_subnets) is provided, `nodeConfig.subnetwork` must also be provided. For [Shared VPC](/vpc/docs/shared-vpc) subnetwork requirements, see `nodeConfig.subnetwork`.',
      }),
    ),
    oauthScopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The set of Google API scopes to be made available on all node VMs. If `oauth_scopes` is empty, defaults to ["https://www.googleapis.com/auth/cloud-platform"]. Cannot be updated. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'Optional. The Google Cloud Platform Service Account to be used by the workloads. If a service account is not specified, the "default" Compute Engine service account is used. Cannot be updated.',
      }),
    ),
    subnetwork: Type.Optional(
      Type.String({
        description:
          'Optional. The Compute Engine subnetwork to be used for machine communications, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/regions/{regionId}/subnetworks/{subnetworkId}" If a subnetwork is provided, `nodeConfig.network` must also be provided, and the subnetwork must belong to the enclosing environment\'s project and location.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The list of instance tags applied to all node VMs. Tags are used to identify valid sources or targets for network firewalls. Each tag within the list must comply with [RFC1035](https://www.ietf.org/rfc/rfc1035.txt). Cannot be updated.',
      }),
    ),
  },
  {
    ref: 'NodeConfig',
    description:
      'The configuration information for the Kubernetes Engine nodes running the Apache Airflow software.',
  },
)

export type NodeConfig = Static<typeof NodeConfigSchema>

export const NetworkingConfigSchema = Type.Object(
  {
    connectionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONNECTION_TYPE_UNSPECIFIED'),
          Type.Literal('VPC_PEERING'),
          Type.Literal('PRIVATE_SERVICE_CONNECT'),
        ],
        {
          description:
            'Optional. Indicates the user requested specifc connection type between Tenant and Customer projects. You cannot set networking connection type in public IP environment.',
        },
      ),
    ),
  },
  {
    ref: 'NetworkingConfig',
    description: 'Configuration options for networking connections in the Composer 2 environment.',
  },
)

export type NetworkingConfig = Static<typeof NetworkingConfigSchema>

export const PrivateClusterConfigSchema = Type.Object(
  {
    enablePrivateEndpoint: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If `true`, access to the public endpoint of the GKE cluster is denied.',
      }),
    ),
    masterIpv4CidrBlock: Type.Optional(
      Type.String({
        description:
          "Optional. The CIDR block from which IPv4 range for GKE master will be reserved. If left blank, the default value of '172.16.0.0/23' is used.",
      }),
    ),
    masterIpv4ReservedRange: Type.Optional(
      Type.String({
        description:
          "Output only. The IP range in CIDR notation to use for the hosted master network. This range is used for assigning internal IP addresses to the cluster master or set of masters and to the internal load balancer virtual IP. This range must not overlap with any other ranges in use within the cluster's network.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PrivateClusterConfig',
    description:
      'Configuration options for the private GKE cluster in a Cloud Composer environment.',
  },
)

export type PrivateClusterConfig = Static<typeof PrivateClusterConfigSchema>

export const PrivateEnvironmentConfigSchema = Type.Object(
  {
    cloudComposerConnectionSubnetwork: Type.Optional(
      Type.String({
        description:
          'Optional. When specified, the environment will use Private Service Connect instead of VPC peerings to connect to Cloud SQL in the Tenant Project, and the PSC endpoint in the Customer Project will use an IP address from this subnetwork.',
      }),
    ),
    cloudComposerNetworkIpv4CidrBlock: Type.Optional(
      Type.String({
        description:
          'Optional. The CIDR block from which IP range for Cloud Composer Network in tenant project will be reserved. Needs to be disjoint from private_cluster_config.master_ipv4_cidr_block and cloud_sql_ipv4_cidr_block. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
      }),
    ),
    cloudComposerNetworkIpv4ReservedRange: Type.Optional(
      Type.String({
        description:
          "Output only. The IP range reserved for the tenant project's Cloud Composer network. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.",
        readOnly: true,
      }),
    ),
    cloudSqlIpv4CidrBlock: Type.Optional(
      Type.String({
        description:
          'Optional. The CIDR block from which IP range in tenant project will be reserved for Cloud SQL. Needs to be disjoint from web_server_ipv4_cidr_block',
      }),
    ),
    enablePrivateEnvironment: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If `true`, a Private IP Cloud Composer environment is created. If this field is set to true, `IPAllocationPolicy.use_ip_aliases` must be set to true for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
    enablePrivatelyUsedPublicIps: Type.Optional(
      Type.Boolean({
        description:
          'Optional. When enabled, IPs from public (non-RFC1918) ranges can be used for `IPAllocationPolicy.cluster_ipv4_cidr_block` and `IPAllocationPolicy.service_ipv4_cidr_block`.',
      }),
    ),
    networkingConfig: Type.Optional(NetworkingConfigSchema),
    privateClusterConfig: Type.Optional(PrivateClusterConfigSchema),
    webServerIpv4CidrBlock: Type.Optional(
      Type.String({
        description:
          'Optional. The CIDR block from which IP range for web server will be reserved. Needs to be disjoint from private_cluster_config.master_ipv4_cidr_block and cloud_sql_ipv4_cidr_block. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
    webServerIpv4ReservedRange: Type.Optional(
      Type.String({
        description:
          "Output only. The IP range reserved for the tenant project's App Engine VMs. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PrivateEnvironmentConfig',
    description:
      'The configuration information for configuring a Private IP Cloud Composer environment.',
  },
)

export type PrivateEnvironmentConfig = Static<typeof PrivateEnvironmentConfigSchema>

export const ScheduledSnapshotsConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Optional. Whether scheduled snapshots creation is enabled.' }),
    ),
    snapshotCreationSchedule: Type.Optional(
      Type.String({
        description:
          'Optional. The cron expression representing the time when snapshots creation mechanism runs. This field is subject to additional validation around frequency of execution.',
      }),
    ),
    snapshotLocation: Type.Optional(
      Type.String({
        description:
          'Optional. The Cloud Storage location for storing automatically created snapshots.',
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'Optional. Time zone that sets the context to interpret snapshot_creation_schedule.',
      }),
    ),
  },
  {
    ref: 'ScheduledSnapshotsConfig',
    description: 'The configuration for scheduled snapshot creation mechanism.',
  },
)

export type ScheduledSnapshotsConfig = Static<typeof ScheduledSnapshotsConfigSchema>

export const RecoveryConfigSchema = Type.Object(
  { scheduledSnapshotsConfig: Type.Optional(ScheduledSnapshotsConfigSchema) },
  { ref: 'RecoveryConfig', description: 'The Recovery settings of an environment.' },
)

export type RecoveryConfig = Static<typeof RecoveryConfigSchema>

export const SoftwareConfigSchema = Type.Object(
  {
    airflowConfigOverrides: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Apache Airflow configuration properties to override. Property keys contain the section and property names, separated by a hyphen, for example "core-dags_are_paused_at_creation". Section names must not contain hyphens ("-"), opening square brackets ("["), or closing square brackets ("]"). The property name must not be empty and must not contain an equals sign ("=") or semicolon (";"). Section and property names must not contain a period ("."). Apache Airflow configuration property names must be written in [snake_case](https://en.wikipedia.org/wiki/Snake_case). Property values can contain any character, and can be written in any lower/upper case format. Certain Apache Airflow configuration property values are [blocked](/composer/docs/concepts/airflow-configurations), and cannot be overridden.',
      }),
    ),
    cloudDataLineageIntegration: Type.Optional(CloudDataLineageIntegrationSchema),
    envVariables: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Additional environment variables to provide to the Apache Airflow scheduler, worker, and webserver processes. Environment variable names must match the regular expression `a-zA-Z_*`. They cannot specify Apache Airflow software configuration overrides (they cannot match the regular expression `AIRFLOW__[A-Z0-9_]+__[A-Z0-9_]+`), and they cannot match any of the following reserved names: * `AIRFLOW_HOME` * `C_FORCE_ROOT` * `CONTAINER_NAME` * `DAGS_FOLDER` * `GCP_PROJECT` * `GCS_BUCKET` * `GKE_CLUSTER_NAME` * `SQL_DATABASE` * `SQL_INSTANCE` * `SQL_PASSWORD` * `SQL_PROJECT` * `SQL_REGION` * `SQL_USER`',
      }),
    ),
    imageVersion: Type.Optional(
      Type.String({
        description:
          'The version of the software running in the environment. This encapsulates both the version of Cloud Composer functionality and the version of Apache Airflow. It must match the regular expression `composer-([0-9]+(\\.[0-9]+\\.[0-9]+(-preview\\.[0-9]+)?)?|latest)-airflow-([0-9]+(\\.[0-9]+(\\.[0-9]+)?)?)`. When used as input, the server also checks if the provided version is supported and denies the request for an unsupported version. The Cloud Composer portion of the image version is a full [semantic version](https://semver.org), or an alias in the form of major version number or `latest`. When an alias is provided, the server replaces it with the current Cloud Composer version that satisfies the alias. The Apache Airflow portion of the image version is a full semantic version that points to one of the supported Apache Airflow versions, or an alias in the form of only major or major.minor versions specified. When an alias is provided, the server replaces it with the latest Apache Airflow version that satisfies the alias and is supported in the given Cloud Composer version. In all cases, the resolved image version is stored in the same field. See also [version list](/composer/docs/concepts/versioning/composer-versions) and [versioning overview](/composer/docs/concepts/versioning/composer-versioning-overview).',
      }),
    ),
    pypiPackages: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Custom Python Package Index (PyPI) packages to be installed in the environment. Keys refer to the lowercase package name such as "numpy" and values are the lowercase extras and version specifier such as "==1.12.0", "[devel,gcp_api]", or "[devel]>=1.8.2, <1.9.2". To specify a package without pinning it to a version specifier, use the empty string as the value.',
      }),
    ),
    pythonVersion: Type.Optional(
      Type.String({
        description:
          "Optional. The major version of Python used to run the Apache Airflow scheduler, worker, and webserver processes. Can be set to '2' or '3'. If not specified, the default is '3'. Cannot be updated. This field is only supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*. Environments in newer versions always use Python major version 3.",
      }),
    ),
    schedulerCount: Type.Optional(
      Type.Integer({
        description:
          'Optional. The number of schedulers for Airflow. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-2.*.*.',
      }),
    ),
  },
  {
    ref: 'SoftwareConfig',
    description: 'Specifies the selection and configuration of software inside the environment.',
  },
)

export type SoftwareConfig = Static<typeof SoftwareConfigSchema>

export const WebServerConfigSchema = Type.Object(
  {
    machineType: Type.Optional(
      Type.String({
        description:
          'Optional. Machine type on which Airflow web server is running. It has to be one of: composer-n1-webserver-2, composer-n1-webserver-4 or composer-n1-webserver-8. If not specified, composer-n1-webserver-2 will be used. Value custom is returned only in response, if Airflow web server parameters were manually changed to a non-standard values.',
      }),
    ),
  },
  {
    ref: 'WebServerConfig',
    description:
      'The configuration settings for the Airflow web server App Engine instance. Supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
  },
)

export type WebServerConfig = Static<typeof WebServerConfigSchema>

export const WebServerNetworkAccessControlSchema = Type.Object(
  {
    allowedIpRanges: Type.Optional(
      Type.Array(AllowedIpRangeSchema, {
        description: 'A collection of allowed IP ranges with descriptions.',
      }),
    ),
  },
  {
    ref: 'WebServerNetworkAccessControl',
    description: 'Network-level access control policy for the Airflow web server.',
  },
)

export type WebServerNetworkAccessControl = Static<typeof WebServerNetworkAccessControlSchema>

export const SchedulerResourceSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'Optional. The number of schedulers.' })),
    cpu: Type.Optional(
      Type.Number({
        description: 'Optional. CPU request and limit for a single Airflow scheduler replica.',
      }),
    ),
    memoryGb: Type.Optional(
      Type.Number({
        description:
          'Optional. Memory (GB) request and limit for a single Airflow scheduler replica.',
      }),
    ),
    storageGb: Type.Optional(
      Type.Number({
        description:
          'Optional. Storage (GB) request and limit for a single Airflow scheduler replica.',
      }),
    ),
  },
  {
    ref: 'SchedulerResource',
    description: 'Configuration for resources used by Airflow schedulers.',
  },
)

export type SchedulerResource = Static<typeof SchedulerResourceSchema>

export const TriggererResourceSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'Optional. The number of triggerers.' })),
    cpu: Type.Optional(
      Type.Number({
        description: 'Optional. CPU request and limit for a single Airflow triggerer replica.',
      }),
    ),
    memoryGb: Type.Optional(
      Type.Number({
        description:
          'Optional. Memory (GB) request and limit for a single Airflow triggerer replica.',
      }),
    ),
  },
  {
    ref: 'TriggererResource',
    description: 'Configuration for resources used by Airflow triggerers.',
  },
)

export type TriggererResource = Static<typeof TriggererResourceSchema>

export const WebServerResourceSchema = Type.Object(
  {
    cpu: Type.Optional(
      Type.Number({ description: 'Optional. CPU request and limit for Airflow web server.' }),
    ),
    memoryGb: Type.Optional(
      Type.Number({
        description: 'Optional. Memory (GB) request and limit for Airflow web server.',
      }),
    ),
    storageGb: Type.Optional(
      Type.Number({
        description: 'Optional. Storage (GB) request and limit for Airflow web server.',
      }),
    ),
  },
  {
    ref: 'WebServerResource',
    description: 'Configuration for resources used by Airflow web server.',
  },
)

export type WebServerResource = Static<typeof WebServerResourceSchema>

export const WorkerResourceSchema = Type.Object(
  {
    cpu: Type.Optional(
      Type.Number({
        description: 'Optional. CPU request and limit for a single Airflow worker replica.',
      }),
    ),
    maxCount: Type.Optional(
      Type.Integer({ description: 'Optional. Maximum number of workers for autoscaling.' }),
    ),
    memoryGb: Type.Optional(
      Type.Number({
        description: 'Optional. Memory (GB) request and limit for a single Airflow worker replica.',
      }),
    ),
    minCount: Type.Optional(
      Type.Integer({ description: 'Optional. Minimum number of workers for autoscaling.' }),
    ),
    storageGb: Type.Optional(
      Type.Number({
        description:
          'Optional. Storage (GB) request and limit for a single Airflow worker replica.',
      }),
    ),
  },
  { ref: 'WorkerResource', description: 'Configuration for resources used by Airflow workers.' },
)

export type WorkerResource = Static<typeof WorkerResourceSchema>

export const WorkloadsConfigSchema = Type.Object(
  {
    scheduler: Type.Optional(SchedulerResourceSchema),
    triggerer: Type.Optional(TriggererResourceSchema),
    webServer: Type.Optional(WebServerResourceSchema),
    worker: Type.Optional(WorkerResourceSchema),
  },
  {
    ref: 'WorkloadsConfig',
    description:
      'The Kubernetes workloads configuration for GKE cluster associated with the Cloud Composer environment. Supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
  },
)

export type WorkloadsConfig = Static<typeof WorkloadsConfigSchema>

export const EnvironmentConfigSchema = Type.Object(
  {
    airflowByoidUri: Type.Optional(
      Type.String({
        description:
          "Output only. The 'bring your own identity' variant of the URI of the Apache Airflow Web UI hosted within this environment, to be accessed with external identities using workforce identity federation (see [Access environments with workforce identity federation](/composer/docs/composer-2/access-environments-with-workforce-identity-federation)).",
        readOnly: true,
      }),
    ),
    airflowUri: Type.Optional(
      Type.String({
        description:
          'Output only. The URI of the Apache Airflow Web UI hosted within this environment (see [Airflow web interface](/composer/docs/how-to/accessing/airflow-web-interface)).',
        readOnly: true,
      }),
    ),
    dagGcsPrefix: Type.Optional(
      Type.String({
        description:
          'Output only. The Cloud Storage prefix of the DAGs for this environment. Although Cloud Storage objects reside in a flat namespace, a hierarchical file tree can be simulated using "/"-delimited object name prefixes. DAG objects for this environment reside in a simulated directory with the given prefix.',
        readOnly: true,
      }),
    ),
    databaseConfig: Type.Optional(DatabaseConfigSchema),
    encryptionConfig: Type.Optional(EncryptionConfigSchema),
    environmentSize: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENVIRONMENT_SIZE_UNSPECIFIED'),
          Type.Literal('ENVIRONMENT_SIZE_SMALL'),
          Type.Literal('ENVIRONMENT_SIZE_MEDIUM'),
          Type.Literal('ENVIRONMENT_SIZE_LARGE'),
        ],
        {
          description:
            'Optional. The size of the Cloud Composer environment. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
        },
      ),
    ),
    gkeCluster: Type.Optional(
      Type.String({
        description: 'Output only. The Kubernetes Engine cluster used to run this environment.',
        readOnly: true,
      }),
    ),
    maintenanceWindow: Type.Optional(MaintenanceWindowSchema),
    masterAuthorizedNetworksConfig: Type.Optional(MasterAuthorizedNetworksConfigSchema),
    nodeConfig: Type.Optional(NodeConfigSchema),
    nodeCount: Type.Optional(
      Type.Integer({
        description:
          'The number of nodes in the Kubernetes Engine cluster that will be used to run this environment. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
    privateEnvironmentConfig: Type.Optional(PrivateEnvironmentConfigSchema),
    recoveryConfig: Type.Optional(RecoveryConfigSchema),
    softwareConfig: Type.Optional(SoftwareConfigSchema),
    webServerConfig: Type.Optional(WebServerConfigSchema),
    webServerNetworkAccessControl: Type.Optional(WebServerNetworkAccessControlSchema),
    workloadsConfig: Type.Optional(WorkloadsConfigSchema),
  },
  { ref: 'EnvironmentConfig', description: 'Configuration information for an environment.' },
)

export type EnvironmentConfig = Static<typeof EnvironmentConfigSchema>

export const EnvironmentSchema = Type.Object(
  {
    config: Type.Optional(EnvironmentConfigSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which this environment was created.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. User-defined labels for this environment. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the environment, in the form: "projects/{projectId}/locations/{locationId}/environments/{environmentId}" EnvironmentId must start with a lowercase letter followed by up to 63 lowercase letters, numbers, or hyphens, and cannot end with a hyphen.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('RUNNING'),
          Type.Literal('UPDATING'),
          Type.Literal('DELETING'),
          Type.Literal('ERROR'),
        ],
        { description: 'The current state of the environment.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which this environment was last modified.',
        readOnly: true,
      }),
    ),
    uuid: Type.Optional(
      Type.String({
        description:
          'Output only. The UUID (Universally Unique IDentifier) associated with this environment. This value is generated when the environment is created.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Environment', description: 'An environment for running orchestration tasks.' },
)

export type Environment = Static<typeof EnvironmentSchema>

export const ExecuteAirflowCommandResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error message. Empty if there was no error.' }),
    ),
    executionId: Type.Optional(
      Type.String({ description: 'The unique ID of the command execution for polling.' }),
    ),
    pod: Type.Optional(
      Type.String({ description: 'The name of the pod where the command is executed.' }),
    ),
    podNamespace: Type.Optional(
      Type.String({ description: 'The namespace of the pod where the command is executed.' }),
    ),
  },
  {
    ref: 'ExecuteAirflowCommandResponse',
    description: 'Response to ExecuteAirflowCommandRequest.',
  },
)

export type ExecuteAirflowCommandResponse = Static<typeof ExecuteAirflowCommandResponseSchema>

export const ExitInfoSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error message. Empty if there was no error.' }),
    ),
    exitCode: Type.Optional(
      Type.Integer({ description: 'The exit code from the command execution.' }),
    ),
  },
  { ref: 'ExitInfo', description: 'Information about how a command ended.' },
)

export type ExitInfo = Static<typeof ExitInfoSchema>

export const ImageVersionSchema = Type.Object(
  {
    creationDisabled: Type.Optional(
      Type.Boolean({
        description: 'Whether it is impossible to create an environment with the image version.',
      }),
    ),
    imageVersionId: Type.Optional(
      Type.String({
        description:
          'The string identifier of the ImageVersion, in the form: "composer-x.y.z-airflow-a.b.c"',
      }),
    ),
    isDefault: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is the default ImageVersion used by Composer during environment creation if no input ImageVersion is specified.',
      }),
    ),
    releaseDate: Type.Optional(DateSchema),
    supportedPythonVersions: Type.Optional(
      Type.Array(Type.String(), { description: 'supported python versions' }),
    ),
    upgradeDisabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether it is impossible to upgrade an environment running with the image version.',
      }),
    ),
  },
  { ref: 'ImageVersion', description: 'Image Version information' },
)

export type ImageVersion = Static<typeof ImageVersionSchema>

export const LineSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'Text content of the log line.' })),
    lineNumber: Type.Optional(Type.Integer({ description: 'Number of the line.' })),
  },
  { ref: 'Line', description: 'Contains information about a single line from logs.' },
)

export type Line = Static<typeof LineSchema>

export const ListEnvironmentsResponseSchema = Type.Object(
  {
    environments: Type.Optional(
      Type.Array(EnvironmentSchema, {
        description: 'The list of environments returned by a ListEnvironmentsRequest.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The page token used to query for the next page if one exists.' }),
    ),
  },
  { ref: 'ListEnvironmentsResponse', description: 'The environments in a project and location.' },
)

export type ListEnvironmentsResponse = Static<typeof ListEnvironmentsResponseSchema>

export const ListImageVersionsResponseSchema = Type.Object(
  {
    imageVersions: Type.Optional(
      Type.Array(ImageVersionSchema, {
        description: 'The list of supported ImageVersions in a location.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The page token used to query for the next page if one exists.' }),
    ),
  },
  { ref: 'ListImageVersionsResponse', description: 'The ImageVersions in a project and location.' },
)

export type ListImageVersionsResponse = Static<typeof ListImageVersionsResponseSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const LoadSnapshotRequestSchema = Type.Object(
  {
    skipAirflowOverridesSetting: Type.Optional(
      Type.Boolean({
        description:
          "Whether or not to skip setting Airflow overrides when loading the environment's state.",
      }),
    ),
    skipEnvironmentVariablesSetting: Type.Optional(
      Type.Boolean({
        description:
          "Whether or not to skip setting environment variables when loading the environment's state.",
      }),
    ),
    skipGcsDataCopying: Type.Optional(
      Type.Boolean({
        description:
          "Whether or not to skip copying Cloud Storage data when loading the environment's state.",
      }),
    ),
    skipPypiPackagesInstallation: Type.Optional(
      Type.Boolean({
        description:
          "Whether or not to skip installing Pypi packages when loading the environment's state.",
      }),
    ),
    snapshotPath: Type.Optional(
      Type.String({
        description:
          'A Cloud Storage path to a snapshot to load, e.g.: "gs://my-bucket/snapshots/project_location_environment_timestamp".',
      }),
    ),
  },
  {
    ref: 'LoadSnapshotRequest',
    description: 'Request to load a snapshot into a Cloud Composer environment.',
  },
)

export type LoadSnapshotRequest = Static<typeof LoadSnapshotRequestSchema>

export const LoadSnapshotResponseSchema = Type.Object(
  {},
  { ref: 'LoadSnapshotResponse', description: 'Response to LoadSnapshotRequest.' },
)

export type LoadSnapshotResponse = Static<typeof LoadSnapshotResponseSchema>

export const OperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was submitted to the server.',
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when the operation terminated, regardless of its success. This field is unset if the operation is still ongoing.',
      }),
    ),
    operationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('CREATE'),
          Type.Literal('DELETE'),
          Type.Literal('UPDATE'),
          Type.Literal('CHECK'),
          Type.Literal('SAVE_SNAPSHOT'),
          Type.Literal('LOAD_SNAPSHOT'),
        ],
        { description: 'Output only. The type of operation being performed.' },
      ),
    ),
    resource: Type.Optional(
      Type.String({
        description:
          'Output only. The resource being operated on, as a [relative resource name]( /apis/design/resource_names#relative_resource_name).',
      }),
    ),
    resourceUuid: Type.Optional(
      Type.String({ description: 'Output only. The UUID of the resource being operated on.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCESSFUL'),
          Type.Literal('FAILED'),
        ],
        { description: 'Output only. The current operation state.' },
      ),
    ),
  },
  { ref: 'OperationMetadata', description: 'Metadata describing an operation.' },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const PollAirflowCommandResponseSchema = Type.Object(
  {
    exitInfo: Type.Optional(ExitInfoSchema),
    output: Type.Optional(
      Type.Array(LineSchema, {
        description:
          'Output from the command execution. It may not contain the full output and the caller may need to poll for more lines.',
      }),
    ),
    outputEnd: Type.Optional(
      Type.Boolean({
        description: 'Whether the command execution has finished and there is no more output.',
      }),
    ),
  },
  { ref: 'PollAirflowCommandResponse', description: 'Response to PollAirflowCommandRequest.' },
)

export type PollAirflowCommandResponse = Static<typeof PollAirflowCommandResponseSchema>

export const RestartWebServerRequestSchema = Type.Object(
  {},
  { ref: 'RestartWebServerRequest', description: 'Restart Airflow web server.' },
)

export type RestartWebServerRequest = Static<typeof RestartWebServerRequestSchema>

export const SaveSnapshotRequestSchema = Type.Object(
  {
    snapshotLocation: Type.Optional(
      Type.String({
        description:
          'Location in a Cloud Storage where the snapshot is going to be stored, e.g.: "gs://my-bucket/snapshots".',
      }),
    ),
  },
  {
    ref: 'SaveSnapshotRequest',
    description: 'Request to create a snapshot of a Cloud Composer environment.',
  },
)

export type SaveSnapshotRequest = Static<typeof SaveSnapshotRequestSchema>

export const SaveSnapshotResponseSchema = Type.Object(
  {
    snapshotPath: Type.Optional(
      Type.String({
        description:
          'The fully-resolved Cloud Storage path of the created snapshot, e.g.: "gs://my-bucket/snapshots/project_location_environment_timestamp". This field is populated only if the snapshot creation was successful.',
      }),
    ),
  },
  { ref: 'SaveSnapshotResponse', description: 'Response to SaveSnapshotRequest.' },
)

export type SaveSnapshotResponse = Static<typeof SaveSnapshotResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
