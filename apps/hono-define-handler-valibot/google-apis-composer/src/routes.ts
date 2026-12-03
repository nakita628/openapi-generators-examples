import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AllowedIpRangeSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. User-provided description. It must contain at most 300 characters.',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'IP address or range, defined using CIDR notation, of requests that this rule applies to. Examples: `192.168.1.1` or `192.168.0.0/16` or `2001:db8::/32` or `2001:0db8:0000:0042:0000:8a2e:0370:7334`. IP range prefixes should be properly truncated. For example, `1.2.3.4/24` should be truncated to `1.2.3.0/24`. Similarly, for IPv6, `2001:db8::1/32` should be truncated to `2001:db8::/32`.',
        ),
      ),
    }),
  ),
  v.description('Allowed IP range with user-provided description.'),
)

export type AllowedIpRange = v.InferOutput<typeof AllowedIpRangeSchema>

export const CheckUpgradeRequestSchema = v.pipe(
  v.partial(
    v.object({
      imageVersion: v.pipe(
        v.string(),
        v.description(
          'The version of the software running in the environment. This encapsulates both the version of Cloud Composer functionality and the version of Apache Airflow. It must match the regular expression `composer-([0-9]+(\\.[0-9]+\\.[0-9]+(-preview\\.[0-9]+)?)?|latest)-airflow-([0-9]+(\\.[0-9]+(\\.[0-9]+)?)?)`. When used as input, the server also checks if the provided version is supported and denies the request for an unsupported version. The Cloud Composer portion of the image version is a full [semantic version](https://semver.org), or an alias in the form of major version number or `latest`. When an alias is provided, the server replaces it with the current Cloud Composer version that satisfies the alias. The Apache Airflow portion of the image version is a full semantic version that points to one of the supported Apache Airflow versions, or an alias in the form of only major or major.minor versions specified. When an alias is provided, the server replaces it with the latest Apache Airflow version that satisfies the alias and is supported in the given Cloud Composer version. In all cases, the resolved image version is stored in the same field. See also [version list](/composer/docs/concepts/versioning/composer-versions) and [versioning overview](/composer/docs/concepts/versioning/composer-versioning-overview).',
        ),
      ),
    }),
  ),
  v.description('Request to check whether image upgrade will succeed.'),
)

export type CheckUpgradeRequest = v.InferOutput<typeof CheckUpgradeRequestSchema>

export const CheckUpgradeResponseSchema = v.pipe(
  v.partial(
    v.object({
      buildLogUri: v.pipe(
        v.string(),
        v.description('Output only. Url for a docker build log of an upgraded image.'),
        v.metadata({ readOnly: true }),
      ),
      containsPypiModulesConflict: v.pipe(
        v.picklist(['CONFLICT_RESULT_UNSPECIFIED', 'CONFLICT', 'NO_CONFLICT']),
        v.description('Output only. Whether build has succeeded or failed on modules conflicts.'),
        v.metadata({ readOnly: true }),
      ),
      imageVersion: v.pipe(
        v.string(),
        v.description('Composer image for which the build was happening.'),
      ),
      pypiConflictBuildLogExtract: v.pipe(
        v.string(),
        v.description(
          'Output only. Extract from a docker image build log containing information about pypi modules conflicts.',
        ),
        v.metadata({ readOnly: true }),
      ),
      pypiDependencies: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Pypi dependencies specified in the environment configuration, at the time when the build was triggered.',
        ),
      ),
    }),
  ),
  v.description('Message containing information about the result of an upgrade check operation.'),
)

export type CheckUpgradeResponse = v.InferOutput<typeof CheckUpgradeResponseSchema>

export const CidrBlockSchema = v.pipe(
  v.partial(
    v.object({
      cidrBlock: v.pipe(
        v.string(),
        v.description('CIDR block that must be specified in CIDR notation.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('User-defined name that identifies the CIDR block.'),
      ),
    }),
  ),
  v.description('CIDR block with an optional name.'),
)

export type CidrBlock = v.InferOutput<typeof CidrBlockSchema>

export const CloudDataLineageIntegrationSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Optional. Whether or not Cloud Data Lineage integration is enabled.'),
      ),
    }),
  ),
  v.description('Configuration for Cloud Data Lineage integration.'),
)

export type CloudDataLineageIntegration = v.InferOutput<typeof CloudDataLineageIntegrationSchema>

export const DatabaseConfigSchema = v.pipe(
  v.partial(
    v.object({
      machineType: v.pipe(
        v.string(),
        v.description(
          'Optional. Cloud SQL machine type used by Airflow database. It has to be one of: db-n1-standard-2, db-n1-standard-4, db-n1-standard-8 or db-n1-standard-16. If not specified, db-n1-standard-2 will be used. Supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
        ),
      ),
    }),
  ),
  v.description(
    'The configuration of Cloud SQL instance that is used by the Apache Airflow software.',
  ),
)

export type DatabaseConfig = v.InferOutput<typeof DatabaseConfigSchema>

export const DateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const EncryptionConfigSchema = v.pipe(
  v.partial(
    v.object({
      kmsKeyName: v.pipe(
        v.string(),
        v.description(
          "Optional. Customer-managed Encryption Key available through Google's Key Management Service. Cannot be updated. If not specified, Google-managed key will be used.",
        ),
      ),
    }),
  ),
  v.description(
    'The encryption options for the Cloud Composer environment and its dependencies. Supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
  ),
)

export type EncryptionConfig = v.InferOutput<typeof EncryptionConfigSchema>

export const MaintenanceWindowSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'Required. Maintenance window end time. It is used only to calculate the duration of the maintenance window. The value for end_time must be in the future, relative to `start_time`.',
        ),
      ),
      recurrence: v.pipe(
        v.string(),
        v.description(
          'Required. Maintenance window recurrence. Format is a subset of [RFC-5545](https://tools.ietf.org/html/rfc5545) `RRULE`. The only allowed values for `FREQ` field are `FREQ=DAILY` and `FREQ=WEEKLY;BYDAY=...` Example values: `FREQ=WEEKLY;BYDAY=TU,WE`, `FREQ=DAILY`.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Required. Start time of the first recurrence of the maintenance window.'),
      ),
    }),
  ),
  v.description(
    'The configuration settings for Cloud Composer maintenance window. The following example: ``` { "startTime":"2019-08-01T01:00:00Z" "endTime":"2019-08-01T07:00:00Z" "recurrence":"FREQ=WEEKLY;BYDAY=TU,WE" } ``` would define a maintenance window between 01 and 07 hours UTC during each Tuesday and Wednesday.',
  ),
)

export type MaintenanceWindow = v.InferOutput<typeof MaintenanceWindowSchema>

export const MasterAuthorizedNetworksConfigSchema = v.pipe(
  v.partial(
    v.object({
      cidrBlocks: v.pipe(
        v.array(CidrBlockSchema),
        v.description(
          'Up to 50 external networks that could access Kubernetes master through HTTPS.',
        ),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether or not master authorized networks feature is enabled.'),
      ),
    }),
  ),
  v.description(
    'Configuration options for the master authorized networks feature. Enabled master authorized networks will disallow all external traffic to access Kubernetes master through HTTPS except traffic from the given CIDR blocks, Google Compute Engine Public IPs and Google Prod IPs.',
  ),
)

export type MasterAuthorizedNetworksConfig = v.InferOutput<
  typeof MasterAuthorizedNetworksConfigSchema
>

export const IPAllocationPolicySchema = v.pipe(
  v.partial(
    v.object({
      clusterIpv4CidrBlock: v.pipe(
        v.string(),
        v.description(
          'Optional. The IP address range used to allocate IP addresses to pods in the cluster. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true. Set to blank to have GKE choose a range with the default size. Set to /netmask (e.g. `/14`) to have GKE choose a range with a specific netmask. Set to a [CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use. Specify `cluster_secondary_range_name` or `cluster_ipv4_cidr_block` but not both.',
        ),
      ),
      clusterSecondaryRangeName: v.pipe(
        v.string(),
        v.description(
          "Optional. The name of the cluster's secondary range used to allocate IP addresses to pods. Specify either `cluster_secondary_range_name` or `cluster_ipv4_cidr_block` but not both. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true.",
        ),
      ),
      servicesIpv4CidrBlock: v.pipe(
        v.string(),
        v.description(
          'Optional. The IP address range of the services IP addresses in this cluster. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true. Set to blank to have GKE choose a range with the default size. Set to /netmask (e.g. `/14`) to have GKE choose a range with a specific netmask. Set to a [CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use. Specify `services_secondary_range_name` or `services_ipv4_cidr_block` but not both.',
        ),
      ),
      servicesSecondaryRangeName: v.pipe(
        v.string(),
        v.description(
          "Optional. The name of the services' secondary range used to allocate IP addresses to the cluster. Specify either `services_secondary_range_name` or `services_ipv4_cidr_block` but not both. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true.",
        ),
      ),
      useIpAliases: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Whether or not to enable Alias IPs in the GKE cluster. If `true`, a VPC-native cluster is created. This field is only supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*. Environments in newer versions always use VPC-native GKE clusters.',
        ),
      ),
    }),
  ),
  v.description('Configuration for controlling how IPs are allocated in the GKE cluster.'),
)

export type IPAllocationPolicy = v.InferOutput<typeof IPAllocationPolicySchema>

export const NodeConfigSchema = v.pipe(
  v.partial(
    v.object({
      diskSizeGb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The disk size in GB used for node VMs. Minimum size is 30GB. If unspecified, defaults to 100GB. Cannot be updated. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
        ),
      ),
      enableIpMasqAgent: v.pipe(
        v.boolean(),
        v.description(
          "Optional. Deploys 'ip-masq-agent' daemon set in the GKE cluster and defines nonMasqueradeCIDRs equals to pod IP range so IP masquerading is used for all destination addresses, except between pods traffic. See: https://cloud.google.com/kubernetes-engine/docs/how-to/ip-masquerade-agent",
        ),
      ),
      ipAllocationPolicy: v.pipe(
        IPAllocationPolicySchema,
        v.description('Optional. The IPAllocationPolicy fields for the GKE cluster.'),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Optional. The Compute Engine [zone](/compute/docs/regions-zones) in which to deploy the VMs used to run the Apache Airflow software, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/zones/{zoneId}". This `location` must belong to the enclosing environment\'s project and location. If both this field and `nodeConfig.machineType` are specified, `nodeConfig.machineType` must belong to this `location`; if both are unspecified, the service will pick a zone in the Compute Engine region corresponding to the Cloud Composer location, and propagate that choice to both fields. If only one field (`location` or `nodeConfig.machineType`) is specified, the location information from the specified field will be propagated to the unspecified field. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
        ),
      ),
      machineType: v.pipe(
        v.string(),
        v.description(
          'Optional. The Compute Engine [machine type](/compute/docs/machine-types) used for cluster instances, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/zones/{zoneId}/machineTypes/{machineTypeId}". The `machineType` must belong to the enclosing environment\'s project and location. If both this field and `nodeConfig.location` are specified, this `machineType` must belong to the `nodeConfig.location`; if both are unspecified, the service will pick a zone in the Compute Engine region corresponding to the Cloud Composer location, and propagate that choice to both fields. If exactly one of this field and `nodeConfig.location` is specified, the location information from the specified field will be propagated to the unspecified field. The `machineTypeId` must not be a [shared-core machine type](/compute/docs/machine-types#sharedcore). If this field is unspecified, the `machineTypeId` defaults to "n1-standard-1". This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
        ),
      ),
      maxPodsPerNode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The maximum number of pods per node in the Cloud Composer GKE cluster. The value must be between 8 and 110 and it can be set only if the environment is VPC-native. The default value is 32. Values of this field will be propagated both to the `default-pool` node pool of the newly created GKE cluster, and to the default "Maximum Pods per Node" value which is used for newly created node pools if their value is not explicitly set during node pool creation. For more information, see [Optimizing IP address allocation] (https://cloud.google.com/kubernetes-engine/docs/how-to/flexible-pod-cidr). Cannot be updated. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
        ),
      ),
      network: v.pipe(
        v.string(),
        v.description(
          'Optional. The Compute Engine network to be used for machine communications, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/global/networks/{networkId}". If unspecified, the default network in the environment\'s project is used. If a [Custom Subnet Network](/vpc/docs/vpc#vpc_networks_and_subnets) is provided, `nodeConfig.subnetwork` must also be provided. For [Shared VPC](/vpc/docs/shared-vpc) subnetwork requirements, see `nodeConfig.subnetwork`.',
        ),
      ),
      oauthScopes: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The set of Google API scopes to be made available on all node VMs. If `oauth_scopes` is empty, defaults to ["https://www.googleapis.com/auth/cloud-platform"]. Cannot be updated. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
        ),
      ),
      serviceAccount: v.pipe(
        v.string(),
        v.description(
          'Optional. The Google Cloud Platform Service Account to be used by the workloads. If a service account is not specified, the "default" Compute Engine service account is used. Cannot be updated.',
        ),
      ),
      subnetwork: v.pipe(
        v.string(),
        v.description(
          'Optional. The Compute Engine subnetwork to be used for machine communications, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/regions/{regionId}/subnetworks/{subnetworkId}" If a subnetwork is provided, `nodeConfig.network` must also be provided, and the subnetwork must belong to the enclosing environment\'s project and location.',
        ),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The list of instance tags applied to all node VMs. Tags are used to identify valid sources or targets for network firewalls. Each tag within the list must comply with [RFC1035](https://www.ietf.org/rfc/rfc1035.txt). Cannot be updated.',
        ),
      ),
    }),
  ),
  v.description(
    'The configuration information for the Kubernetes Engine nodes running the Apache Airflow software.',
  ),
)

export type NodeConfig = v.InferOutput<typeof NodeConfigSchema>

export const NetworkingConfigSchema = v.pipe(
  v.partial(
    v.object({
      connectionType: v.pipe(
        v.picklist(['CONNECTION_TYPE_UNSPECIFIED', 'VPC_PEERING', 'PRIVATE_SERVICE_CONNECT']),
        v.description(
          'Optional. Indicates the user requested specifc connection type between Tenant and Customer projects. You cannot set networking connection type in public IP environment.',
        ),
      ),
    }),
  ),
  v.description('Configuration options for networking connections in the Composer 2 environment.'),
)

export type NetworkingConfig = v.InferOutput<typeof NetworkingConfigSchema>

export const PrivateClusterConfigSchema = v.pipe(
  v.partial(
    v.object({
      enablePrivateEndpoint: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If `true`, access to the public endpoint of the GKE cluster is denied.',
        ),
      ),
      masterIpv4CidrBlock: v.pipe(
        v.string(),
        v.description(
          "Optional. The CIDR block from which IPv4 range for GKE master will be reserved. If left blank, the default value of '172.16.0.0/23' is used.",
        ),
      ),
      masterIpv4ReservedRange: v.pipe(
        v.string(),
        v.description(
          "Output only. The IP range in CIDR notation to use for the hosted master network. This range is used for assigning internal IP addresses to the cluster master or set of masters and to the internal load balancer virtual IP. This range must not overlap with any other ranges in use within the cluster's network.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Configuration options for the private GKE cluster in a Cloud Composer environment.',
  ),
)

export type PrivateClusterConfig = v.InferOutput<typeof PrivateClusterConfigSchema>

export const PrivateEnvironmentConfigSchema = v.pipe(
  v.partial(
    v.object({
      cloudComposerConnectionSubnetwork: v.pipe(
        v.string(),
        v.description(
          'Optional. When specified, the environment will use Private Service Connect instead of VPC peerings to connect to Cloud SQL in the Tenant Project, and the PSC endpoint in the Customer Project will use an IP address from this subnetwork.',
        ),
      ),
      cloudComposerNetworkIpv4CidrBlock: v.pipe(
        v.string(),
        v.description(
          'Optional. The CIDR block from which IP range for Cloud Composer Network in tenant project will be reserved. Needs to be disjoint from private_cluster_config.master_ipv4_cidr_block and cloud_sql_ipv4_cidr_block. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
        ),
      ),
      cloudComposerNetworkIpv4ReservedRange: v.pipe(
        v.string(),
        v.description(
          "Output only. The IP range reserved for the tenant project's Cloud Composer network. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.",
        ),
        v.metadata({ readOnly: true }),
      ),
      cloudSqlIpv4CidrBlock: v.pipe(
        v.string(),
        v.description(
          'Optional. The CIDR block from which IP range in tenant project will be reserved for Cloud SQL. Needs to be disjoint from web_server_ipv4_cidr_block',
        ),
      ),
      enablePrivateEnvironment: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If `true`, a Private IP Cloud Composer environment is created. If this field is set to true, `IPAllocationPolicy.use_ip_aliases` must be set to true for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
        ),
      ),
      enablePrivatelyUsedPublicIps: v.pipe(
        v.boolean(),
        v.description(
          'Optional. When enabled, IPs from public (non-RFC1918) ranges can be used for `IPAllocationPolicy.cluster_ipv4_cidr_block` and `IPAllocationPolicy.service_ipv4_cidr_block`.',
        ),
      ),
      networkingConfig: v.pipe(
        NetworkingConfigSchema,
        v.description(
          'Optional. Configuration for the network connections configuration in the environment.',
        ),
      ),
      privateClusterConfig: v.pipe(
        PrivateClusterConfigSchema,
        v.description(
          'Optional. Configuration for the private GKE cluster for a Private IP Cloud Composer environment.',
        ),
      ),
      webServerIpv4CidrBlock: v.pipe(
        v.string(),
        v.description(
          'Optional. The CIDR block from which IP range for web server will be reserved. Needs to be disjoint from private_cluster_config.master_ipv4_cidr_block and cloud_sql_ipv4_cidr_block. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
        ),
      ),
      webServerIpv4ReservedRange: v.pipe(
        v.string(),
        v.description(
          "Output only. The IP range reserved for the tenant project's App Engine VMs. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'The configuration information for configuring a Private IP Cloud Composer environment.',
  ),
)

export type PrivateEnvironmentConfig = v.InferOutput<typeof PrivateEnvironmentConfigSchema>

export const ScheduledSnapshotsConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Optional. Whether scheduled snapshots creation is enabled.'),
      ),
      snapshotCreationSchedule: v.pipe(
        v.string(),
        v.description(
          'Optional. The cron expression representing the time when snapshots creation mechanism runs. This field is subject to additional validation around frequency of execution.',
        ),
      ),
      snapshotLocation: v.pipe(
        v.string(),
        v.description(
          'Optional. The Cloud Storage location for storing automatically created snapshots.',
        ),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          'Optional. Time zone that sets the context to interpret snapshot_creation_schedule.',
        ),
      ),
    }),
  ),
  v.description('The configuration for scheduled snapshot creation mechanism.'),
)

export type ScheduledSnapshotsConfig = v.InferOutput<typeof ScheduledSnapshotsConfigSchema>

export const RecoveryConfigSchema = v.pipe(
  v.partial(
    v.object({
      scheduledSnapshotsConfig: v.pipe(
        ScheduledSnapshotsConfigSchema,
        v.description('Optional. The configuration for scheduled snapshot creation mechanism.'),
      ),
    }),
  ),
  v.description('The Recovery settings of an environment.'),
)

export type RecoveryConfig = v.InferOutput<typeof RecoveryConfigSchema>

export const SoftwareConfigSchema = v.pipe(
  v.partial(
    v.object({
      airflowConfigOverrides: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. Apache Airflow configuration properties to override. Property keys contain the section and property names, separated by a hyphen, for example "core-dags_are_paused_at_creation". Section names must not contain hyphens ("-"), opening square brackets ("["), or closing square brackets ("]"). The property name must not be empty and must not contain an equals sign ("=") or semicolon (";"). Section and property names must not contain a period ("."). Apache Airflow configuration property names must be written in [snake_case](https://en.wikipedia.org/wiki/Snake_case). Property values can contain any character, and can be written in any lower/upper case format. Certain Apache Airflow configuration property values are [blocked](/composer/docs/concepts/airflow-configurations), and cannot be overridden.',
        ),
      ),
      cloudDataLineageIntegration: v.pipe(
        CloudDataLineageIntegrationSchema,
        v.description('Optional. The configuration for Cloud Data Lineage integration.'),
      ),
      envVariables: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. Additional environment variables to provide to the Apache Airflow scheduler, worker, and webserver processes. Environment variable names must match the regular expression `a-zA-Z_*`. They cannot specify Apache Airflow software configuration overrides (they cannot match the regular expression `AIRFLOW__[A-Z0-9_]+__[A-Z0-9_]+`), and they cannot match any of the following reserved names: * `AIRFLOW_HOME` * `C_FORCE_ROOT` * `CONTAINER_NAME` * `DAGS_FOLDER` * `GCP_PROJECT` * `GCS_BUCKET` * `GKE_CLUSTER_NAME` * `SQL_DATABASE` * `SQL_INSTANCE` * `SQL_PASSWORD` * `SQL_PROJECT` * `SQL_REGION` * `SQL_USER`',
        ),
      ),
      imageVersion: v.pipe(
        v.string(),
        v.description(
          'The version of the software running in the environment. This encapsulates both the version of Cloud Composer functionality and the version of Apache Airflow. It must match the regular expression `composer-([0-9]+(\\.[0-9]+\\.[0-9]+(-preview\\.[0-9]+)?)?|latest)-airflow-([0-9]+(\\.[0-9]+(\\.[0-9]+)?)?)`. When used as input, the server also checks if the provided version is supported and denies the request for an unsupported version. The Cloud Composer portion of the image version is a full [semantic version](https://semver.org), or an alias in the form of major version number or `latest`. When an alias is provided, the server replaces it with the current Cloud Composer version that satisfies the alias. The Apache Airflow portion of the image version is a full semantic version that points to one of the supported Apache Airflow versions, or an alias in the form of only major or major.minor versions specified. When an alias is provided, the server replaces it with the latest Apache Airflow version that satisfies the alias and is supported in the given Cloud Composer version. In all cases, the resolved image version is stored in the same field. See also [version list](/composer/docs/concepts/versioning/composer-versions) and [versioning overview](/composer/docs/concepts/versioning/composer-versioning-overview).',
        ),
      ),
      pypiPackages: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. Custom Python Package Index (PyPI) packages to be installed in the environment. Keys refer to the lowercase package name such as "numpy" and values are the lowercase extras and version specifier such as "==1.12.0", "[devel,gcp_api]", or "[devel]>=1.8.2, <1.9.2". To specify a package without pinning it to a version specifier, use the empty string as the value.',
        ),
      ),
      pythonVersion: v.pipe(
        v.string(),
        v.description(
          "Optional. The major version of Python used to run the Apache Airflow scheduler, worker, and webserver processes. Can be set to '2' or '3'. If not specified, the default is '3'. Cannot be updated. This field is only supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*. Environments in newer versions always use Python major version 3.",
        ),
      ),
      schedulerCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The number of schedulers for Airflow. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-2.*.*.',
        ),
      ),
    }),
  ),
  v.description('Specifies the selection and configuration of software inside the environment.'),
)

export type SoftwareConfig = v.InferOutput<typeof SoftwareConfigSchema>

export const WebServerConfigSchema = v.pipe(
  v.partial(
    v.object({
      machineType: v.pipe(
        v.string(),
        v.description(
          'Optional. Machine type on which Airflow web server is running. It has to be one of: composer-n1-webserver-2, composer-n1-webserver-4 or composer-n1-webserver-8. If not specified, composer-n1-webserver-2 will be used. Value custom is returned only in response, if Airflow web server parameters were manually changed to a non-standard values.',
        ),
      ),
    }),
  ),
  v.description(
    'The configuration settings for the Airflow web server App Engine instance. Supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
  ),
)

export type WebServerConfig = v.InferOutput<typeof WebServerConfigSchema>

export const WebServerNetworkAccessControlSchema = v.pipe(
  v.partial(
    v.object({
      allowedIpRanges: v.pipe(
        v.array(AllowedIpRangeSchema),
        v.description('A collection of allowed IP ranges with descriptions.'),
      ),
    }),
  ),
  v.description('Network-level access control policy for the Airflow web server.'),
)

export type WebServerNetworkAccessControl = v.InferOutput<
  typeof WebServerNetworkAccessControlSchema
>

export const SchedulerResourceSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Optional. The number of schedulers.'),
      ),
      cpu: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Optional. CPU request and limit for a single Airflow scheduler replica.'),
      ),
      memoryGb: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Optional. Memory (GB) request and limit for a single Airflow scheduler replica.',
        ),
      ),
      storageGb: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Optional. Storage (GB) request and limit for a single Airflow scheduler replica.',
        ),
      ),
    }),
  ),
  v.description('Configuration for resources used by Airflow schedulers.'),
)

export type SchedulerResource = v.InferOutput<typeof SchedulerResourceSchema>

export const TriggererResourceSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Optional. The number of triggerers.'),
      ),
      cpu: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Optional. CPU request and limit for a single Airflow triggerer replica.'),
      ),
      memoryGb: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Optional. Memory (GB) request and limit for a single Airflow triggerer replica.',
        ),
      ),
    }),
  ),
  v.description('Configuration for resources used by Airflow triggerers.'),
)

export type TriggererResource = v.InferOutput<typeof TriggererResourceSchema>

export const WebServerResourceSchema = v.pipe(
  v.partial(
    v.object({
      cpu: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Optional. CPU request and limit for Airflow web server.'),
      ),
      memoryGb: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Optional. Memory (GB) request and limit for Airflow web server.'),
      ),
      storageGb: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Optional. Storage (GB) request and limit for Airflow web server.'),
      ),
    }),
  ),
  v.description('Configuration for resources used by Airflow web server.'),
)

export type WebServerResource = v.InferOutput<typeof WebServerResourceSchema>

export const WorkerResourceSchema = v.pipe(
  v.partial(
    v.object({
      cpu: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Optional. CPU request and limit for a single Airflow worker replica.'),
      ),
      maxCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Optional. Maximum number of workers for autoscaling.'),
      ),
      memoryGb: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Optional. Memory (GB) request and limit for a single Airflow worker replica.',
        ),
      ),
      minCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Optional. Minimum number of workers for autoscaling.'),
      ),
      storageGb: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Optional. Storage (GB) request and limit for a single Airflow worker replica.',
        ),
      ),
    }),
  ),
  v.description('Configuration for resources used by Airflow workers.'),
)

export type WorkerResource = v.InferOutput<typeof WorkerResourceSchema>

export const WorkloadsConfigSchema = v.pipe(
  v.partial(
    v.object({
      scheduler: v.pipe(
        SchedulerResourceSchema,
        v.description('Optional. Resources used by Airflow schedulers.'),
      ),
      triggerer: v.pipe(
        TriggererResourceSchema,
        v.description('Optional. Resources used by Airflow triggerers.'),
      ),
      webServer: v.pipe(
        WebServerResourceSchema,
        v.description('Optional. Resources used by Airflow web server.'),
      ),
      worker: v.pipe(
        WorkerResourceSchema,
        v.description('Optional. Resources used by Airflow workers.'),
      ),
    }),
  ),
  v.description(
    'The Kubernetes workloads configuration for GKE cluster associated with the Cloud Composer environment. Supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
  ),
)

export type WorkloadsConfig = v.InferOutput<typeof WorkloadsConfigSchema>

export const EnvironmentConfigSchema = v.pipe(
  v.partial(
    v.object({
      airflowByoidUri: v.pipe(
        v.string(),
        v.description(
          "Output only. The 'bring your own identity' variant of the URI of the Apache Airflow Web UI hosted within this environment, to be accessed with external identities using workforce identity federation (see [Access environments with workforce identity federation](/composer/docs/composer-2/access-environments-with-workforce-identity-federation)).",
        ),
        v.metadata({ readOnly: true }),
      ),
      airflowUri: v.pipe(
        v.string(),
        v.description(
          'Output only. The URI of the Apache Airflow Web UI hosted within this environment (see [Airflow web interface](/composer/docs/how-to/accessing/airflow-web-interface)).',
        ),
        v.metadata({ readOnly: true }),
      ),
      dagGcsPrefix: v.pipe(
        v.string(),
        v.description(
          'Output only. The Cloud Storage prefix of the DAGs for this environment. Although Cloud Storage objects reside in a flat namespace, a hierarchical file tree can be simulated using "/"-delimited object name prefixes. DAG objects for this environment reside in a simulated directory with the given prefix.',
        ),
        v.metadata({ readOnly: true }),
      ),
      databaseConfig: v.pipe(
        DatabaseConfigSchema,
        v.description(
          'Optional. The configuration settings for Cloud SQL instance used internally by Apache Airflow software.',
        ),
      ),
      encryptionConfig: v.pipe(
        EncryptionConfigSchema,
        v.description(
          'Optional. The encryption options for the Cloud Composer environment and its dependencies. Cannot be updated.',
        ),
      ),
      environmentSize: v.pipe(
        v.picklist([
          'ENVIRONMENT_SIZE_UNSPECIFIED',
          'ENVIRONMENT_SIZE_SMALL',
          'ENVIRONMENT_SIZE_MEDIUM',
          'ENVIRONMENT_SIZE_LARGE',
        ]),
        v.description(
          'Optional. The size of the Cloud Composer environment. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
        ),
      ),
      gkeCluster: v.pipe(
        v.string(),
        v.description('Output only. The Kubernetes Engine cluster used to run this environment.'),
        v.metadata({ readOnly: true }),
      ),
      maintenanceWindow: v.pipe(
        MaintenanceWindowSchema,
        v.description(
          'Optional. The maintenance window is the period when Cloud Composer components may undergo maintenance. It is defined so that maintenance is not executed during peak hours or critical time periods. The system will not be under maintenance for every occurrence of this window, but when maintenance is planned, it will be scheduled during the window. The maintenance window period must encompass at least 12 hours per week. This may be split into multiple chunks, each with a size of at least 4 hours. If this value is omitted, Cloud Composer components may be subject to maintenance at any time.',
        ),
      ),
      masterAuthorizedNetworksConfig: v.pipe(
        MasterAuthorizedNetworksConfigSchema,
        v.description(
          'Optional. The configuration options for GKE cluster master authorized networks. By default master authorized networks feature is: - in case of private environment: enabled with no external networks allowlisted. - in case of public environment: disabled.',
        ),
      ),
      nodeConfig: v.pipe(
        NodeConfigSchema,
        v.description('The configuration used for the Kubernetes Engine cluster.'),
      ),
      nodeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of nodes in the Kubernetes Engine cluster that will be used to run this environment. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
        ),
      ),
      privateEnvironmentConfig: v.pipe(
        PrivateEnvironmentConfigSchema,
        v.description('The configuration used for the Private IP Cloud Composer environment.'),
      ),
      recoveryConfig: v.pipe(
        RecoveryConfigSchema,
        v.description(
          'Optional. The Recovery settings configuration of an environment. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
        ),
      ),
      softwareConfig: v.pipe(
        SoftwareConfigSchema,
        v.description('The configuration settings for software inside the environment.'),
      ),
      webServerConfig: v.pipe(
        WebServerConfigSchema,
        v.description(
          'Optional. The configuration settings for the Airflow web server App Engine instance. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
        ),
      ),
      webServerNetworkAccessControl: v.pipe(
        WebServerNetworkAccessControlSchema,
        v.description(
          'Optional. The network-level access control policy for the Airflow web server. If unspecified, no network-level access restrictions will be applied.',
        ),
      ),
      workloadsConfig: v.pipe(
        WorkloadsConfigSchema,
        v.description(
          'Optional. The workloads configuration settings for the GKE cluster associated with the Cloud Composer environment. The GKE cluster runs Airflow scheduler, web server and workers workloads. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
        ),
      ),
    }),
  ),
  v.description('Configuration information for an environment.'),
)

export type EnvironmentConfig = v.InferOutput<typeof EnvironmentConfigSchema>

export const EnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      config: v.pipe(
        EnvironmentConfigSchema,
        v.description('Configuration parameters for this environment.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which this environment was created.'),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. User-defined labels for this environment. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the environment, in the form: "projects/{projectId}/locations/{locationId}/environments/{environmentId}" EnvironmentId must start with a lowercase letter followed by up to 63 lowercase letters, numbers, or hyphens, and cannot end with a hyphen.',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'RUNNING', 'UPDATING', 'DELETING', 'ERROR']),
        v.description('The current state of the environment.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which this environment was last modified.'),
        v.metadata({ readOnly: true }),
      ),
      uuid: v.pipe(
        v.string(),
        v.description(
          'Output only. The UUID (Universally Unique IDentifier) associated with this environment. This value is generated when the environment is created.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An environment for running orchestration tasks.'),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const ExecuteAirflowCommandResponseSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(v.string(), v.description('Error message. Empty if there was no error.')),
      executionId: v.pipe(
        v.string(),
        v.description('The unique ID of the command execution for polling.'),
      ),
      pod: v.pipe(v.string(), v.description('The name of the pod where the command is executed.')),
      podNamespace: v.pipe(
        v.string(),
        v.description('The namespace of the pod where the command is executed.'),
      ),
    }),
  ),
  v.description('Response to ExecuteAirflowCommandRequest.'),
)

export type ExecuteAirflowCommandResponse = v.InferOutput<
  typeof ExecuteAirflowCommandResponseSchema
>

export const ExitInfoSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(v.string(), v.description('Error message. Empty if there was no error.')),
      exitCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The exit code from the command execution.'),
      ),
    }),
  ),
  v.description('Information about how a command ended.'),
)

export type ExitInfo = v.InferOutput<typeof ExitInfoSchema>

export const ImageVersionSchema = v.pipe(
  v.partial(
    v.object({
      creationDisabled: v.pipe(
        v.boolean(),
        v.description('Whether it is impossible to create an environment with the image version.'),
      ),
      imageVersionId: v.pipe(
        v.string(),
        v.description(
          'The string identifier of the ImageVersion, in the form: "composer-x.y.z-airflow-a.b.c"',
        ),
      ),
      isDefault: v.pipe(
        v.boolean(),
        v.description(
          'Whether this is the default ImageVersion used by Composer during environment creation if no input ImageVersion is specified.',
        ),
      ),
      releaseDate: v.pipe(DateSchema, v.description('The date of the version release.')),
      supportedPythonVersions: v.pipe(
        v.array(v.string()),
        v.description('supported python versions'),
      ),
      upgradeDisabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether it is impossible to upgrade an environment running with the image version.',
        ),
      ),
    }),
  ),
  v.description('Image Version information'),
)

export type ImageVersion = v.InferOutput<typeof ImageVersionSchema>

export const LineSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(v.string(), v.description('Text content of the log line.')),
      lineNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of the line.'),
      ),
    }),
  ),
  v.description('Contains information about a single line from logs.'),
)

export type Line = v.InferOutput<typeof LineSchema>

export const ListEnvironmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      environments: v.pipe(
        v.array(EnvironmentSchema),
        v.description('The list of environments returned by a ListEnvironmentsRequest.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The page token used to query for the next page if one exists.'),
      ),
    }),
  ),
  v.description('The environments in a project and location.'),
)

export type ListEnvironmentsResponse = v.InferOutput<typeof ListEnvironmentsResponseSchema>

export const ListImageVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      imageVersions: v.pipe(
        v.array(ImageVersionSchema),
        v.description('The list of supported ImageVersions in a location.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The page token used to query for the next page if one exists.'),
      ),
    }),
  ),
  v.description('The ImageVersions in a project and location.'),
)

export type ListImageVersionsResponse = v.InferOutput<typeof ListImageVersionsResponseSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const LoadSnapshotRequestSchema = v.pipe(
  v.partial(
    v.object({
      skipAirflowOverridesSetting: v.pipe(
        v.boolean(),
        v.description(
          "Whether or not to skip setting Airflow overrides when loading the environment's state.",
        ),
      ),
      skipEnvironmentVariablesSetting: v.pipe(
        v.boolean(),
        v.description(
          "Whether or not to skip setting environment variables when loading the environment's state.",
        ),
      ),
      skipGcsDataCopying: v.pipe(
        v.boolean(),
        v.description(
          "Whether or not to skip copying Cloud Storage data when loading the environment's state.",
        ),
      ),
      skipPypiPackagesInstallation: v.pipe(
        v.boolean(),
        v.description(
          "Whether or not to skip installing Pypi packages when loading the environment's state.",
        ),
      ),
      snapshotPath: v.pipe(
        v.string(),
        v.description(
          'A Cloud Storage path to a snapshot to load, e.g.: "gs://my-bucket/snapshots/project_location_environment_timestamp".',
        ),
      ),
    }),
  ),
  v.description('Request to load a snapshot into a Cloud Composer environment.'),
)

export type LoadSnapshotRequest = v.InferOutput<typeof LoadSnapshotRequestSchema>

export const LoadSnapshotResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response to LoadSnapshotRequest.'),
)

export type LoadSnapshotResponse = v.InferOutput<typeof LoadSnapshotResponseSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation was submitted to the server.'),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when the operation terminated, regardless of its success. This field is unset if the operation is still ongoing.',
        ),
      ),
      operationType: v.pipe(
        v.picklist([
          'TYPE_UNSPECIFIED',
          'CREATE',
          'DELETE',
          'UPDATE',
          'CHECK',
          'SAVE_SNAPSHOT',
          'LOAD_SNAPSHOT',
        ]),
        v.description('Output only. The type of operation being performed.'),
      ),
      resource: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource being operated on, as a [relative resource name]( /apis/design/resource_names#relative_resource_name).',
        ),
      ),
      resourceUuid: v.pipe(
        v.string(),
        v.description('Output only. The UUID of the resource being operated on.'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'SUCCESSFUL', 'FAILED']),
        v.description('Output only. The current operation state.'),
      ),
    }),
  ),
  v.description('Metadata describing an operation.'),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const PollAirflowCommandResponseSchema = v.pipe(
  v.partial(
    v.object({
      exitInfo: v.pipe(ExitInfoSchema, v.description('The result exit status of the command.')),
      output: v.pipe(
        v.array(LineSchema),
        v.description(
          'Output from the command execution. It may not contain the full output and the caller may need to poll for more lines.',
        ),
      ),
      outputEnd: v.pipe(
        v.boolean(),
        v.description('Whether the command execution has finished and there is no more output.'),
      ),
    }),
  ),
  v.description('Response to PollAirflowCommandRequest.'),
)

export type PollAirflowCommandResponse = v.InferOutput<typeof PollAirflowCommandResponseSchema>

export const RestartWebServerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Restart Airflow web server.'),
)

export type RestartWebServerRequest = v.InferOutput<typeof RestartWebServerRequestSchema>

export const SaveSnapshotRequestSchema = v.pipe(
  v.partial(
    v.object({
      snapshotLocation: v.pipe(
        v.string(),
        v.description(
          'Location in a Cloud Storage where the snapshot is going to be stored, e.g.: "gs://my-bucket/snapshots".',
        ),
      ),
    }),
  ),
  v.description('Request to create a snapshot of a Cloud Composer environment.'),
)

export type SaveSnapshotRequest = v.InferOutput<typeof SaveSnapshotRequestSchema>

export const SaveSnapshotResponseSchema = v.pipe(
  v.partial(
    v.object({
      snapshotPath: v.pipe(
        v.string(),
        v.description(
          'The fully-resolved Cloud Storage path of the created snapshot, e.g.: "gs://my-bucket/snapshots/project_location_environment_timestamp". This field is populated only if the snapshot creation was successful.',
        ),
      ),
    }),
  ),
  v.description('Response to SaveSnapshotRequest.'),
)

export type SaveSnapshotResponse = v.InferOutput<typeof SaveSnapshotResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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

export const postV1beta1EnvironmentCheckUpgradeHandler = defineHandler({
  param: v.object({ environment: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CheckUpgradeRequestSchema,
  response: OperationSchema,
})

export const postV1beta1EnvironmentLoadSnapshotHandler = defineHandler({
  param: v.object({ environment: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LoadSnapshotRequestSchema,
  response: OperationSchema,
})

export const postV1beta1EnvironmentSaveSnapshotHandler = defineHandler({
  param: v.object({ environment: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SaveSnapshotRequestSchema,
  response: OperationSchema,
})

export const getV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: EnvironmentSchema,
  response: OperationSchema,
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListOperationsResponseSchema,
})

export const postV1beta1NameRestartWebServerHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RestartWebServerRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentEnvironmentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListEnvironmentsResponseSchema,
})

export const postV1beta1ParentEnvironmentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EnvironmentSchema,
  response: OperationSchema,
})

export const getV1beta1ParentImageVersionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      includePastReleases: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListImageVersionsResponseSchema,
})
